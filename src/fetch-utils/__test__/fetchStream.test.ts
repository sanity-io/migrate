import timers from 'node:timers/promises'

import {HttpError, TimeoutError} from 'get-it'
import {streamBody, streamError, streamStall} from 'get-it/mock'
import {afterEach, expect, test, vi} from 'vitest'

import {fromExportEndpoint} from '../../sources/fromExportEndpoint.js'
import {fetchAsyncIterator, fetchStream} from '../fetchStream.js'

const {mock} = await vi.hoisted(async () => {
  const {createMockFetch} = await import('get-it/mock')
  return {mock: createMockFetch()}
})

vi.mock('get-it/node', () => ({createNodeFetch: () => mock.fetch}))

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
  mock.assertAllConsumed()
  mock.clear()
})

const url = new URL('https://example.com/export')

test('returns chunks without buffering the whole response', async () => {
  const body = streamBody('first chunk', streamStall())
  mock.on('GET', '/export').respond({body})

  const reader = (await fetchStream({init: {}, url})).getReader()
  expect(await reader.read()).toEqual({done: false, value: new TextEncoder().encode('first chunk')})
  await reader.cancel()
  expect(body.cancelCount).toBe(1)
})

test('honors Retry-After without waiting for the error body', async () => {
  const ready = Promise.withResolvers<void>()
  const wait = vi.spyOn(timers, 'setTimeout').mockReturnValueOnce(ready.promise)
  const body = streamBody(streamStall())
  mock
    .on('GET', '/export')
    .respond({body, headers: {'Retry-After': '10'}, status: 429})
    .respond({body: 'recovered'})

  const result = fetchStream({init: {}, url})
  await timers.setImmediate()
  expect(body.cancelCount).toBe(1)
  expect(wait).toHaveBeenCalledWith(10_000, undefined, {signal: undefined})
  expect(mock.getRequests()).toHaveLength(1)
  ready.resolve()
  await expect(new Response(await result).text()).resolves.toBe('recovered')
})

test.each([
  ['Fri, 01 Jan 2027 00:00:04 GMT', 4000],
  ['Thu, 31 Dec 2026 23:59:59 GMT', 0],
  ['0', 0],
  ['invalid', 1500],
  ['-1', 1500],
  ['1.5', 1500],
  ['1, 2', 1500],
  ['9999999999', 1500],
  [undefined, 1500],
] as const)('retries a 429 with Retry-After %s after %i ms', async (value, ms) => {
  const wait = vi.spyOn(timers, 'setTimeout').mockResolvedValue(undefined)
  vi.setSystemTime(new Date('2027-01-01T00:00:00Z'))
  const headers = value === undefined ? undefined : {'Retry-After': value}
  mock.on('GET', '/export').respond({headers, status: 429}).respond({body: 'recovered'})
  const result = await fetchStream({init: {}, url})
  expect(wait).toHaveBeenCalledWith(ms, undefined, {signal: undefined})
  await expect(new Response(result).text()).resolves.toBe('recovered')
})

test('retries the same filtered export with a fresh delay for each response', async () => {
  const wait = vi.spyOn(timers, 'setTimeout').mockResolvedValue(undefined)
  mock
    .on('GET', (path) => path.endsWith('/data/export/source'), {
      headers: {authorization: 'bearer token'},
      query: {tag: 'sanity.migration.export', types: 'article'},
    })
    .respond({status: 502})
    .respond({headers: {'Retry-After': '3'}, status: 503})
    .respond({headers: {'Retry-After': '2'}, status: 429})
    .respond({body: 'recovered'})

  const result = await fromExportEndpoint({
    apiVersion: 'v2025-01-31',
    dataset: 'source',
    documentTypes: ['article'],
    projectId: 'project',
    token: 'token',
  })
  expect(wait.mock.calls.map(([ms]) => ms)).toEqual([1500, 3000, 2000])
  await expect(new Response(result).text()).resolves.toBe('recovered')
})

test('does not replay a consumed streaming request body', async () => {
  mock.on('POST', '/export').respond({headers: {'Retry-After': '0'}, status: 429})
  const body = new ReadableStream({start: (controller) => controller.close()})
  await expect(fetchStream({init: {body, method: 'POST'}, url})).rejects.toMatchObject({
    status: 429,
  })
  expect(mock.getRequests()).toHaveLength(1)
})

test('aborts a rate limit wait before sending another request', async () => {
  const controller = new AbortController()
  mock.on('GET', '/export').respond({headers: {'Retry-After': '60'}, status: 429})
  const result = fetchStream({init: {signal: controller.signal}, url})
  await timers.setImmediate()
  controller.abort()
  await expect(result).rejects.toMatchObject({name: 'AbortError'})
  expect(mock.getRequests()).toHaveLength(1)
})

test('forwards the method, headers, body, and abort signal', async () => {
  const controller = new AbortController()
  const body = streamBody('partial', streamStall())
  mock
    .on('POST', '/export', {
      body: {mutations: []},
      headers: {authorization: 'bearer token'},
    })
    .respond({body})

  const reader = (
    await fetchStream({
      init: {
        body: JSON.stringify({mutations: []}),
        headers: {authorization: 'bearer token', 'content-type': 'application/json'},
        method: 'POST',
        signal: controller.signal,
      },
      url,
    })
  ).getReader()
  await reader.read()
  controller.abort()
  await expect(reader.read()).rejects.toThrow()
  expect(body.abortCount).toBe(1)
})

test('preserves HTTP errors used to classify rejected transactions', async () => {
  mock.on('GET', '/export').respond({body: {error: 'Bad request'}, status: 400})
  await expect(fetchStream({init: {}, url})).rejects.toBeInstanceOf(HttpError)
})

test('returns an empty stream for a response without a body', async () => {
  mock.on('GET', '/export').respond({status: 204})
  const reader = (await fetchStream({init: {}, url})).getReader()
  await expect(reader.read()).resolves.toEqual({done: true, value: undefined})
})

test('propagates failures while consuming the response', async () => {
  const error = new Error('Connection dropped')
  mock.on('GET', '/export').respond({body: streamBody('partial', streamError(error))})
  const iterator = await fetchAsyncIterator({init: {}, url})
  await expect(iterator.next()).resolves.toEqual({
    done: false,
    value: new TextEncoder().encode('partial'),
  })
  await expect(iterator.next()).rejects.toBe(error)
})

test('times out waiting for response headers through get-it', async () => {
  vi.useFakeTimers()
  mock.on('GET', '/export').respond({body: 'late', delay: 120_001})
  const result = expect(fetchStream({init: {}, url})).rejects.toBeInstanceOf(TimeoutError)
  await vi.advanceTimersByTimeAsync(120_000)
  await result
})

test('allows export streams to run beyond the default total timeout', async () => {
  vi.useFakeTimers()
  const body = streamBody('first chunk', streamStall())
  mock.on('GET', '/export').respond({body})
  const reader = (await fetchStream({init: {}, url})).getReader()
  await reader.read()
  await vi.advanceTimersByTimeAsync(120_001)
  expect(body.abortCount).toBe(0)
  await reader.cancel()
})
