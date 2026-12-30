import {text} from 'node:stream/consumers'
import timers from 'node:timers/promises'

import {createRequester, type FetchInit, HttpError} from 'get-it'
import {createNodeFetch} from 'get-it/node'

import baseDebug from '../debug.js'
import {streamToAsyncIterator} from '../utils/streamToAsyncIterator.js'

const debug = baseDebug.extend('fetchStream')
const MAX_ATTEMPTS = 5
const DEFAULT_RETRY_DELAY_MS = 1500
// Node reduces larger timeouts to 1 ms.
const MAX_TIMER_MS = 2 ** 31 - 1

const request = createRequester({
  as: 'stream',
  fetch: createNodeFetch(),
  // Inspect Retry-After before get-it buffers a potentially stalled error body.
  httpErrors: false,
  // Large exports may take longer than the default two-minute total timeout.
  timeout: {headers: 120_000, total: false},
})

/**
 * @public
 */
export interface FetchOptions {
  init: FetchInit
  url: string | URL
}

interface StreamOptions extends FetchOptions {
  onRequest?: () => void
  onResponse?: (status: number) => void
}

interface ErrorResponse {
  error?:
    | string
    | {
        description?: string
        type?: string
      }
  message?: string
}

function errorMessage(status: number, statusText: string, body: string): string {
  let response: ErrorResponse | null = null
  try {
    response = JSON.parse(body)
  } catch {
    // Non-JSON errors use the HTTP status message.
  }

  if (response?.error) {
    if (typeof response.error === 'object') {
      return `${response.error.type || status}: ${
        response.error.description || response.message || 'Unknown error'
      }`
    }
    return `${response.error}: ${response.message || ''}`
  }
  return `HTTP Error ${status}: ${response?.message || statusText}`
}

function parseRetryAfter(value: string | null): number | undefined {
  if (!value) return undefined

  let ms: number
  if (/^\d+$/.test(value)) {
    ms = Number(value) * 1000
  } else if (/^[a-z]{3}/i.test(value)) {
    // HTTP dates start with a weekday. Date.parse also accepts "-1" and "1, 2".
    ms = Math.max(0, Date.parse(value) - Date.now())
  } else {
    return undefined
  }
  return ms <= MAX_TIMER_MS ? ms : undefined
}

export async function fetchStream({init, onRequest, onResponse, url}: StreamOptions) {
  const method = init.method?.toUpperCase() ?? (init.body == null ? 'GET' : 'POST')
  const options = {...init, method, url: String(url)}
  for (let attempt = 1; ; attempt++) {
    init.signal?.throwIfAborted()
    onRequest?.()
    const response = await request(options)
    const {headers, status, statusText} = response
    onResponse?.(status)
    if (status < 400) return response.body

    // A 429 rejects the mutation. A 5xx can arrive after it has already committed.
    const retryable = status === 429 || (method === 'GET' && status >= 500)
    if (!retryable || attempt === MAX_ATTEMPTS || init.body instanceof ReadableStream) {
      const failure = {...response, body: await text(response.body)}
      const error = new HttpError({...failure, method, response: failure, url: options.url})
      error.message = errorMessage(status, statusText, failure.body)
      throw error
    }

    await response.body.cancel().catch((err) => debug('Failed to cancel error response', err))
    const retryAfterMs = parseRetryAfter(headers.get('Retry-After'))
    const ms = retryAfterMs ?? DEFAULT_RETRY_DELAY_MS
    debug(
      'Retrying %s %s after HTTP %d, attempt %d/%d in %d ms (%s)',
      method,
      URL.parse(options.url)?.pathname ?? 'request',
      status,
      attempt + 1,
      MAX_ATTEMPTS,
      ms,
      retryAfterMs === undefined ? 'fallback' : 'Retry-After',
    )
    await timers.setTimeout(ms, undefined, {signal: init.signal})
  }
}

export async function fetchAsyncIterator(options: StreamOptions) {
  return streamToAsyncIterator(await fetchStream(options))
}
