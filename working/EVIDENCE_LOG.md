# Evidence log • Private working copy

This is the primary record. Never publish this file by default. Replace **Pending** only after the relevant step. Record the time with a time zone or UTC offset. Do not save raw responses, credentials or contact values.

| Session detail | Value |
| --- | --- |
| Operator | Anshu Peter |
| Review date and time zone | Pending |
| Client and version | Postman interface. E02 displays PostmanRuntime/7.56.3. Client version unconfirmed. |
| Source and purpose | [JSONPlaceholder](https://jsonplaceholder.typicode.com/) • public examples |
| Verified request settings | Only visible settings are recorded below. TLS, redirects, cookie settings and complete sent headers remain unverified. |
| Scope deviations or reason to stop | E01 differs from the planned view. E04 shows comment data under the post query. Both withheld. No retry. |

## T01 • GET /posts/1

- Time and UTC offset — Pending
- HTTP status or client error — E02 shows 200 OK, 283 ms, 1.12 KB. Its response Date reads 31 Dec 2026 09:26:02 GMT. Local send time unconfirmed.
- Sent authorization or cookies, state only — Neither visible in the partial request header view. Sent state unconfirmed. Accept shows */*.
- Response content type and visible object keys — E02 shows application/json; charset=utf-8. The separately supplied private T01 body view shows userId, id, title and body.
- Cache and browser sharing headers — E02 shows Cache-Control max-age=43200 and Access-Control-Allow-Credentials true. Allowed origin not visible.
- Quota hints or retry guidance, with visibility limits — None visible in the displayed subset of 23 response headers. Enforcement unknown.
- What E01 and E02 support — Withhold the original E01. It shows /posts/1/ with a trailing slash, inherited auth and response headers at 217 ms. The separate T01 body view matches E02's path, status, timing and size but shows Params. Neither establishes the requested No Auth and Body view.

## T02 • GET /posts/1/comments

- Time and UTC offset — Pending
- HTTP status or client error — E03 shows 200 OK, 226 ms, 1.57 KB.
- Sent authorization or cookies, state only — Inherit auth from parent, no active inherited helper shown. Sent headers unverified.
- Response content type and visible comment keys — JSON viewer shows postId, id, name, email and body. HTTP content type unverified.
- Relevant headers and limitations — Header contents not shown.
- Fields unnecessary for a fictional public preview — A display name and message would suffice under the assumed scenario.
- What E03 supports and which values were masked — One visible comment with an email key. Its value was covered with an opaque mask and the flattened PNG reopened.

## T03 • GET /posts?userId=1

- Time and UTC offset — Pending
- HTTP status or client error — Withheld image shows 200 OK, 257 ms, 1.9 KB. Attribution to T03 unconfirmed.
- Sent authorization or cookies, state only — Unverified.
- Response content type and visible result keys — JSON viewer shows postId, id, name, email and body. HTTP content type unverified.
- Relevant headers and limitations — Header contents and a request history binding the response to the URL are unavailable.
- Query name, value and visible match, limited to the checked sample — userId=1 enabled. No userId key visible in the displayed comment.
- What E04 supports — The visible first comment matches E03 pixel for pixel after alignment. Different timing and size prevent assuming the same response. No conclusion on filter behavior. Masked copy private, pending independent evidence from the existing session.

## Evidence approvals

Keep these boxes clear until the files exist and the reviewed copies are safe to share.

- [ ] E01 • T01 • `E01-post.png` • Authorization and Body
- [x] E02 • T01 • `E02-headers.png` • partial request and response Headers
- [x] E03 • T02 • `E03-comments.png` • Body with all visible email values masked
- [ ] E04 • T03 • `E04-filter.png` • Params and Body

## Control decisions

Choose Expected, Observed, Unknown or N/A using [the evidence definitions](../docs/07_RISK_MATRIX.md). Name the public source when a conclusion relies on documentation. Do not list a planned E ID as evidence until its image exists.

| Control | State | Source or captured ID | Narrow observation | What remains unknown |
| --- | --- | --- | --- | --- |
| C01 Public access | Pending | — | — | — |
| C02 Response fields | Pending | — | — | — |
| C03 Token handling | Pending | — | — | — |
| C04 Object authorization | Pending | — | — | — |
| C05 Rate limits | Pending | — | — | — |
| C06 Input validation | Pending | — | — | — |

## Conditional SaaS scenarios

Duplicate the lines for each scenario retained. Keep these judgments separate from evidence about the demonstration API.

- Scenario ID and assumed private feature —
- Assumed gap and reason for likelihood (1–3) —
- Affected party, business consequence and impact (1–3) —
- Product of both values and Low, Medium or High band —
- Proposed action, responsible role and acceptance criterion —

## Final reconciliation

- [ ] Every statement about a response matches a visible image or an explicitly identified private note.
- [ ] Each public claim has adequate public support. Missing evidence is disclosed.
- [ ] All four shared images have been opened and checked separately after redaction.
- [ ] The report and README use the same dates, URLs, statuses, evidence IDs and limitations.
