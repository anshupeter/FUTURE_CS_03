# Evidence log • Private working copy

This is the primary record. Never publish this file by default. Replace **Pending** only after the relevant step. Record the time with a time zone or UTC offset. Do not save raw responses, credentials or contact values.

| Session detail | Value |
| --- | --- |
| Operator | Anshu Peter |
| Review date and time zone | 31 December 2026 · IST (UTC+05:30). Evidence review date only. |
| Client and version | E04 captured from Postman for VS Code 1.19.4. E02 displays PostmanRuntime/7.56.3. |
| Source and purpose | [JSONPlaceholder](https://jsonplaceholder.typicode.com/) • public examples |
| Verified request settings | Only visible settings are recorded below. TLS, redirects, cookie settings and complete sent headers remain unverified. |
| Scope deviations or reason to stop | E01 covers the body only. History also shows a trailing-slash variant and two comments entries. The earlier conflicting T03 image remains private. No requests sent during capture review. |

## T01 • GET /posts/1

- Time and UTC offset — Local send time unavailable. E02 server Date 09:26:02 GMT (UTC+00:00).
- HTTP status or client error — E02 shows 200 OK, 283 ms, 1.12 KB. Its response Date reads 31 Dec 2026 09:26:02 GMT. Local send time unconfirmed.
- Sent authorization or cookies, state only — Neither visible in the partial request header view. Sent state unconfirmed. Accept shows */*.
- Response content type and visible object keys — E02 shows application/json; charset=utf-8. E01 shows userId, id, title and body.
- Cache and browser sharing headers — E02 shows Cache-Control max-age=43200 and Access-Control-Allow-Credentials true. Allowed origin not visible.
- Quota hints or retry guidance, with visibility limits — None visible in the displayed subset of 23 response headers. Enforcement unknown.
- What E01 and E02 support — The submitted E01 is the unchanged first T01 attachment. It matches E02 on GET /posts/1, 200 OK, 283 ms and 1.12 KB. These details are consistent with one response. Params is open, so the authorization setting remains unverified for C01 and C03. The unrelated 217 ms /posts/1/ header capture originally named E01 remains private.

## T02 • GET /posts/1/comments

- Time and UTC offset — Unavailable. E03 shows duration only.
- HTTP status or client error — E03 shows 200 OK, 226 ms, 1.57 KB.
- Sent authorization or cookies, state only — Inherit auth from parent, no active inherited helper shown. Sent headers unverified.
- Response content type and visible comment keys — JSON viewer shows postId, id, name, email and body. HTTP content type unverified.
- Relevant headers and limitations — Header contents not shown.
- Fields unnecessary for a fictional public preview — A display name and message would suffice under the assumed scenario.
- What E03 supports and which values were masked — One visible comment with an email key. Its value was covered with an opaque mask and the flattened PNG reopened.

## T03 • GET /posts?userId=1

- Time and UTC offset — Unavailable. E04 shows duration only.
- HTTP status or client error — A fresh capture of the open VS Code Postman panel shows 200 OK, 257 ms, 1.9 KB. No resend.
- Sent authorization or cookies, state only — Unverified.
- Response content type and visible result keys — JSON array with userId, id, title and body in the first visible post. HTTP content type unverified.
- Relevant headers and limitations — Header contents not inspected. Only one complete object visible. No inference about ownership or invalid input.
- Query name, value and visible match, limited to the checked sample — userId=1 enabled. The first visible object shows userId 1.
- What E04 supports — The new capture shows the planned URL, Params, status and matching first post together. The earlier withheld image showed the same visible comment as E03. Its cause is unresolved. The new capture alone supports the observation.

## Evidence approvals

Keep these boxes clear until the files exist and the reviewed copies are safe to share.

- [x] E01 • T01 • `E01-post.png` • reviewed for the visible post body only
- [ ] E01 • T01 • No Auth and Body together in an original capture
- [x] E02 • T01 • `E02-headers.png` • partial request and response Headers
- [x] E03 • T02 • `E03-comments.png` • Body with all visible email values masked
- [x] E04 • T03 • `E04-filter.png` • Params and Body from the open VS Code panel

## Control decisions

States follow the [evidence definitions](../docs/07_RISK_MATRIX.md). The public examples and the hypothetical private product are assessed separately.

| Control | State | Source or captured ID | Narrow observation | What remains unknown |
| --- | --- | --- | --- | --- |
| C01 Public access | Expected | JSONPlaceholder guide, T01 E01–E02 | Public post read returned 200 OK. | No Auth setting and complete sent headers. |
| C02 Response fields | Observed | T02 E03 | A comment includes the email key. | No disclosure of real contact data established. |
| C03 Token handling | N/A | T01 E01–E02 | The example has no login or token flow. | Token handling and session expiry. |
| C04 Object authorization | Unknown | T03 E04 | First post matches the public filter. | Private ownership and tenant enforcement. |
| C05 Rate limits | Unknown | T01 E02 | No quota or retry hints visible in the partial view. | Other headers and enforcement. |
| C06 Input validation | Unknown | T03 E04 | One valid filter with a matching first result. | Other results and handling of malformed inputs. |

## Conditional SaaS scenarios

See [sections 5 and 6 of the report source](REPORT-DRAFT.md) for assumptions, affected parties, proposed owners, mitigations and verification criteria. These are judgments about a fictional support product.

| ID | Scenario | Likelihood × impact | Rating |
| --- | --- | --- | --- |
| S01 | Public access to private tickets | 3 × 3 = 9 | High |
| S02 | Contact details in a public preview | 2 × 2 = 4 | Medium |
| S03 | Expired sessions still work | 2 × 3 = 6 | High |
| S04 | Reads cross organization boundaries | 2 × 3 = 6 | High |
| S05 | Service delays under heavy routine use | 2 × 2 = 4 | Medium |
| S06 | Mistyped filter causes a short delay | 2 × 1 = 2 | Low |

## Final reconciliation

- [x] Every statement about a response matches a visible image or an explicitly identified private note.
- [x] Each public claim has adequate public support. Missing evidence is disclosed.
- [x] All four shared images have been opened and checked separately after redaction.
- [x] The report and README use the same dates, URLs, statuses, evidence IDs and limitations.
