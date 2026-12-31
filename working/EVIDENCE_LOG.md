# Evidence log • Private working copy

This is the primary record. Never publish this file by default. Replace **Pending** only after the relevant step. Record the time with a time zone or UTC offset. Do not save raw responses, credentials or contact values.

| Session detail | Value |
| --- | --- |
| Operator | Anshu Peter |
| Review date and time zone | Pending |
| Client and version | Pending |
| Source and purpose | [JSONPlaceholder](https://jsonplaceholder.typicode.com/) • public examples |
| Verified request settings | Pending |
| Scope deviations or reason to stop | Pending |

## T01 • GET /posts/1

- Time and UTC offset — Pending
- HTTP status or client error — Pending
- Sent authorization or cookies, state only — Pending
- Response content type and visible object keys — Pending
- Cache and browser sharing headers — Pending
- Quota hints or retry guidance, with visibility limits — Pending
- What E01 and E02 support — Pending

## T02 • GET /posts/1/comments

- Time and UTC offset — Pending
- HTTP status or client error — Pending
- Sent authorization or cookies, state only — Pending
- Response content type and visible comment keys — Pending
- Relevant headers and limitations — Pending
- Fields unnecessary for a fictional public preview — Pending
- What E03 supports and which values were masked — Pending

## T03 • GET /posts?userId=1

- Time and UTC offset — Pending
- HTTP status or client error — Pending
- Sent authorization or cookies, state only — Pending
- Response content type and visible result keys — Pending
- Relevant headers and limitations — Pending
- Query name, value and visible match, limited to the checked sample — Pending
- What E04 supports — Pending

## Evidence approvals

Keep these boxes clear until the files exist and the reviewed copies are safe to share.

- [ ] E01 • T01 • `E01-post.png` • Authorization and Body
- [ ] E02 • T01 • `E02-headers.png` • request and response Headers
- [ ] E03 • T02 • `E03-comments.png` • Body with all email values masked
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
