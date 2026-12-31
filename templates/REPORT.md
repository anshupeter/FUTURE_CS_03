# API Security Risk Analysis

**JSONPlaceholder**  
Anshu Peter · Future Interns Cyber Security Task 3 (2026)  
Review date and time zone — {{date and time zone}}  
Status — {{Draft. Replace after verifying evidence.}}

## 1. Executive summary

[JSONPlaceholder](https://jsonplaceholder.typicode.com/) supplies fictional data for public examples. The review asks how its documented design would translate to a private customer support product.

{{Describe what you personally reviewed. Give one supported observation and its E ID. State an important limitation and the recommended first action for a team handling real customer records.}}

The business scenarios below assume a fictional private product. Their ratings do not describe confirmed vulnerabilities in the demo service.

## 2. Scope and method

| Item | Record |
| --- | --- |
| Host | `https://jsonplaceholder.typicode.com` |
| Tools and versions | {{actual tools}} |
| Method | {{summarize the steps actually completed}} |
| Review boundaries | Public examples only. Excludes writes, account comparisons, active token manipulation, probing and load testing. |
| Deviations and limitations | {{state deviations or none, plus what could not be established}} |

## 3. Request evidence

| ID and method | Time with offset | Actual result and visible facts | Image references |
| --- | --- | --- | --- |
| T01 · `GET /posts/1` | {{time}} | {{status, auth state, content type, post keys}} | {{E01, E02 if captured}} |
| T02 · `GET /posts/1/comments` | {{time}} | {{status, comment keys, relevant redactions}} | {{E03 if captured}} |
| T03 · `GET /posts?userId=1` | {{time}} | {{status, query and visible result shape}} | {{E04 if captured}} |

**Headers.** {{Identify the request and describe which relevant headers were visible. Distinguish “not inspected” from “not visible.” Include no credential or contact values.}}

## 4. Control conclusions for the demo

| Control | Evidence and status | What remains unresolved |
| --- | --- | --- |
| C01 Public access | {{source or E01–E02, state, observation}} | Access patterns for private records are outside this example. |
| C02 Response fields | {{source or E03, state, visible keys}} | The purpose of each field in a private feature would need confirmation. |
| C03 Token handling | {{source or E01–E02, state, visible authorization}} | These examples offer no token lifecycle to evaluate. |
| C04 Object authorization | {{source or E04, state, filter behavior}} | A public filter cannot establish access rights between organizations. |
| C05 Rate limits | {{source or E02, state, safe header facts}} | An isolated response cannot establish quota enforcement. |
| C06 Input validation | {{source or E04, state, documented query}} | Handling of invalid or unsupported inputs remains untested. |

**Confirmed demo findings.** {{State what the evidence supports. If no unintended exposure or policy breach was established, say so and explain the limited coverage. Do not assert overall security.}}

## 5. Conditional risks for a private SaaS product

Assume a private support service with separate customer organizations and a public comment preview. The example ratings assume each stated gap exists. Likelihood and impact both run from 1 to 3. Multiplication gives Low at 1–2, Medium at 3–4 and High at 6–9.

{{Verify each example and the assumptions. Adjust or remove scenarios you cannot justify.}}

| Scenario | Assumption and business impact | Likelihood × impact | Rating |
| --- | --- | --- | --- |
| S01 Public access | A private feed is publicly readable. Routine visits expose confidential tickets. | 3 × 3 = 9 | High |
| S02 Response fields | A public preview includes real contact data. A group could face unsolicited contact. | 2 × 2 = 4 | Medium |
| S03 Token handling | Old sessions retain access after expiry. Customer history could remain visible to former users. | 2 × 3 = 6 | High |
| S04 Object authorization | The product trusts a filter without checking organization membership. One customer's case could reach another. | 2 × 3 = 6 | High |
| S05 Rate limits | An expensive integration has no usage cap. Other customers could face a temporary slowdown and operating costs may rise. | 2 × 2 = 4 | Medium |
| S06 Input validation | A format mistake produces an empty list. The user loses a few minutes with no exposure of private data. | 2 × 1 = 2 | Low |

## 6. Recommended actions

| Scenario | Proposed owner and action | How the product team could verify it |
| --- | --- | --- |
| S01 | API owner — identify private routes and require a verified identity. | Each private route has an approved access policy. |
| S02 | Backend team — define the smallest safe set of public fields. | Local response fixtures contain only approved public keys. |
| S03 | Identity team — enforce token validity and expiry using a supported library. | Existing internal tests confirm expired sessions lose access. |
| S04 | Application team — check organization membership and object permissions on every read. | Internal tenant policy tests match the approved access table. |
| S05 | Platform team — set client budgets, response limits and alerts. | Gateway configuration and monitoring rules cover costly operations. |
| S06 | API team — enforce allowed formats and give clear validation errors. | The schema and local contract tests agree on accepted values. |

**First decision.** {{Name the first action and explain why it matters for this scenario.}}

## 7. Evidence index and references

{{List only approved filenames, what each view shows and which values were redacted. Include the repository link if it is already available.}}

- [JSONPlaceholder documentation](https://jsonplaceholder.typicode.com/) for intended public behavior.
- [OWASP API Security Top 10 (2023)](https://owasp.org/API-Security/editions/2023/en/0x11-t10/) for the risk categories.
- [OWASP REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) and [Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) for mitigation principles.
