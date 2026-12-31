# API Security Risk Analysis

**JSONPlaceholder · Anshu Peter · Future Interns Cyber Security Task 3 (2026)**

**Evidence review · 31 December 2026 · IST (UTC+05:30)**

## 1. Executive summary

All three public examples show 200 OK. The comment in E03 includes an email field. JSONPlaceholder provides fictional examples, so the field alone gives no evidence of a privacy breach. In a private support product, the same design could expose real contact details.

First restrict ticket reads to authorized members of the customer organization. Then limit public previews to the fields readers need. The captures establish no confirmed vulnerability in the demo.

## 2. Scope and method

Host — `https://jsonplaceholder.typicode.com`

The review compared four Postman images with three GET definitions checked offline using Python 3.14.6. The collection specifies No Auth and no body. The captures do not establish all sent headers, cookies or runtime settings. E04 came from Postman for VS Code 1.19.4.

The review covers public reads only. It excludes writes, account comparisons, malformed inputs, token tests and load tests. No requests were replayed to prepare this report.

## 3. Request evidence

Local send times were unavailable. Times in milliseconds are displayed durations. E02 shows a server Date of 31 December 2026, 09:26:02 GMT.

| Request | Result | Visible evidence |
| --- | --- | --- |
| T01 · `GET /posts/1` | 200 OK · 283 ms · 1.12 KB | E01 shows userId, id, title and body. E02 matches the URL, status, duration and size. |
| T02 · `GET /posts/1/comments` | 200 OK · 226 ms · 1.57 KB | E03 shows postId, id, name, email and body. The visible email value is masked. |
| T03 · `GET /posts?userId=1` | 200 OK · 257 ms · 1.9 KB | E04 shows an enabled userId=1 filter. The first visible post has userId 1, id, title and body. |

**Header evidence.** E02 shows `application/json; charset=utf-8`, `Cache-Control: max-age=43200` and `Access-Control-Allow-Credentials: true`. The allowed origin is outside the visible evidence. E03 and E04 show JSON views without HTTP content types.

## 4. Control conclusions for the demo

Each decision describes the scope of the evidence. Expected means consistent with the public guide. Observed records a visible fact. Unknown means the capture cannot settle the question. N/A indicates no relevant flow.

| Control | State and evidence | Limit |
| --- | --- | --- |
| C01 Public access | Expected · T01, E01–E02. A successful post read fits the JSONPlaceholder guide. | E01 shows Params. E02 shows partial headers. Neither confirms the original No Auth setting. |
| C02 Response fields | Observed · T02, E03. One comment includes an email key alongside name and body. | The value is masked. A public name-and-message preview would not need the contact field. |
| C03 Token handling | N/A · T01, E01–E02. No login or token exchange forms part of this example. | Token lifetime, issuer checks and session handling cannot be assessed. |
| C04 Object authorization | Unknown · T03, E04. The first visible post matches the public userId filter. | A public identifier does not establish ownership or access rights between organizations. |
| C05 Rate limits | Unknown · T01, E02. No quota or retry guidance is visible in the displayed header subset. | More headers exist outside the view. One response cannot establish enforcement. |
| C06 Input validation | Unknown · T03, E04. The image shows one documented query and a matching first result. | The rest of the list and handling of invalid names, types or ranges remain unverified. |

**Evidence limits.** E03 shows inherited authorization with no active helper indicated. It does not establish which headers were sent. E04 uses the later view of the open panel. An earlier image displayed a comment under the filter URL and was excluded. The reason for the mismatch remains unknown.

**Conclusion.** The sample supports no confirmed demo severity. It cannot establish the security of private routes or the entire service.

## 5. Conditional risks for a private SaaS product

Assume private customer tickets across organizations and a public comment preview. For each assumed gap, likelihood runs from rare (1) through plausible (2) to likely (3). Impact runs from limited (1) through material (2) to severe (3). Products of 1–2 are Low, 3–4 Medium and 6–9 High.

| Scenario | Assumption and likelihood basis | Business impact | Likelihood × impact | Rating |
| --- | --- | --- | --- | --- |
| S01 | A private feed is public. Routine visits repeatedly reveal tickets. | Confidential cases across accounts reach visitors. | 3 × 3 = 9 | High |
| S02 | A public preview returns real contact details. Readers could encounter them during normal use. | A group of customers could face unsolicited contact. | 2 × 2 = 4 | Medium |
| S03 | Expired sessions still work. A former user could retain a session. | Private customer histories could remain accessible. | 2 × 3 = 6 | High |
| S04 | A lookup trusts a filter alone. A routine selection error could cross organizations. | Another customer could see confidential correspondence. | 2 × 3 = 6 | High |
| S05 | A costly integration has no budget. A busy period could consume shared capacity. | Other teams face temporary delays and higher hosting costs. | 2 × 2 = 4 | Medium |
| S06 | A mistyped filter silently returns an empty list. Ordinary typing errors are plausible. | Staff lose a few minutes with no disclosure. | 2 × 1 = 2 | Low |

## 6. Recommended actions

| Scenario and proposed owner | Action | Verification criterion |
| --- | --- | --- |
| S01 · API owner | Classify routes and require identity on private reads. | Every private route has an approved authentication policy. |
| S02 · Backend team | Return only approved preview fields on the server. | A local preview fixture contains only display name and message. |
| S03 · Identity team | Enforce signature, issuer, audience and expiry with a supported library. | Internal test results show expired sessions lose access. |
| S04 · Application team | Check tenant membership and object permissions on every lookup. | Internal tests deny all cross-tenant reads in the approved access table. |
| S05 · Platform team | Set client budgets, page limits and alerts. | Gateway and alert rules cover every costly route. |
| S06 · API team | Validate filter formats and return clear errors. | Local contract tests match the schema for unsupported formats. |

Prioritize S01 and S04 together. A verified user also needs permission to read each ticket.

## 7. Evidence index and references

The README links to these files in the screenshots folder.

- `E01-post.png` — T01 post body with Params open. Authorization unverified.
- `E02-headers.png` — T01 request and response headers, partial view.
- `E03-comments.png` — T02 comment keys with the visible email value masked.
- `E04-filter.png` — T03 enabled query and the first visible post.

[JSONPlaceholder guide](https://jsonplaceholder.typicode.com/) · [OWASP API Security Top 10 (2023)](https://owasp.org/API-Security/editions/2023/en/0x11-t10/) · [REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) · [Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
