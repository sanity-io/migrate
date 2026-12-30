# @sanity/migrate

Content migration toolkit for Sanity.io

## Request retries

The migration runner makes up to 5 attempts when an export or mutation returns HTTP 429.
It honors `Retry-After` in seconds or as an HTTP date. If the header is missing or invalid,
it waits 1.5 seconds.

Export requests also retry HTTP 5xx responses. Mutations retry only on HTTP 429 and reuse
the same transaction ID. A timeout or 5xx can leave the outcome of a write unknown.
