# API Security Risk Analysis

**JSONPlaceholder · Anshu Peter · Future Interns Cyber Security Task 3 (2026)**

**Draft for review.** Manual review date, time zone, Postman version and session settings are pending.

## 1. Executive summary

JSONPlaceholder illustrates public access to fictional posts and comments. The local collection matches the three planned examples. No response is recorded, so this review cannot establish what the client sent or the service returned.

For a private support product, first classify private routes and require a verified identity. Otherwise ordinary visits could expose customer tickets. All ratings below apply only to the fictional product.

## 2. Scope and method

Host — `https://jsonplaceholder.typicode.com`

Python 3.14.6 parsed the collection offline. All three definitions specify GET, No Auth, no body and only an Accept header. There are no scripts, variables or saved responses. The definitions disable cookies and redirects. Actual client settings, sent headers and deviations remain unverified.

Scope excludes writes, account comparisons, alternate inputs, token tests, probing and load tests.

## 3. Request evidence

Each row is a plan. Times, offsets, HTTP status or client errors, sent credentials or cookie state, content type and returned keys remain unrecorded for all three.

| Planned request | Local time | Missing evidence |
| --- | --- | --- |
| T01 · `GET /posts/1` | Pending | E01 authorization and post body. E02 headers from the same response. |
| T02 · `GET /posts/1/comments` | Pending | E03 comment keys and confirmation that any email values were masked. |
| T03 · `GET /posts?userId=1` | Pending | E04 unchanged Params, result shape and whether the visible sample matches. |

**Headers.** No captured headers were available for inspection. Record T01 content type, cache directives, browser sharing, quota or retry hints and any visibility limits. Distinguish an unchecked header from one absent in a checked view.

## 4. Control conclusions for the demo

All six log decisions are pending. These notes use the supplied test plan and control guide. E IDs identify missing views.

| Control | Basis and missing view | Limit |
| --- | --- | --- |
| C01 Public access | Public use is intended. T01 lacks E01 and E02. | The actual request and outcome are unknown. Private routes are outside scope. |
| C02 Response fields | The guide illustrates an email key. T02 lacks E03. | Returned fields are unverified. A fictional contact key alone shows no disclosure. |
| C03 Token handling | No login flow is planned. T01 lacks E01 and E02. | Client settings cannot establish token integrity or expiry. |
| C04 Object authorization | T03 specifies a public filter. E04 is missing. | A public identifier cannot establish ownership checks or access across tenants. |
| C05 Rate limits | T01 lacks E02. Quota hints are unverified. | Even a view with no visible quota headers cannot establish enforcement. |
| C06 Input validation | T03 uses one documented query. E04 is missing. | Its result is unknown. A valid example cannot assess rejection of invalid inputs. |

**Confirmed demo findings.** No deviation is established. The sample has no recorded responses and supports no demo severity or assurance conclusion.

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

No approved images are available. The four planned views in section 3 cannot support observations until checked. Add approved filenames, visible facts and redactions after review.

- Local basis — JSONPlaceholder.postman_collection.json, EVIDENCE_LOG.md and guides 06–08 (test plan, risk matrix and control review).
- [JSONPlaceholder guide](https://jsonplaceholder.typicode.com/) for public examples as summarized in the supplied material.
- [OWASP API Security Top 10 (2023)](https://owasp.org/API-Security/editions/2023/en/0x11-t10/), [REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) and [Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) are further reading from the template.
