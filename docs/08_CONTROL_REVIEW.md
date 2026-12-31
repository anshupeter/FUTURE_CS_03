# 08 • Six security questions

Keep the evidence from the demo and the business scenarios in different columns. The examples below show how to reason about a fictional private support product. Replace a suggested description if your own capture differs. See [the scoring guide](07_RISK_MATRIX.md) and [OWASP's 2023 categories](https://owasp.org/API-Security/editions/2023/en/0x11-t10/).

## C01. Who can read the endpoint?

**Basis.** The provider offers public examples without an API key. Use T01 and E01–E02 to record what the client actually sent and whether a post was returned. A public read fits the documented purpose.

**Scenario S01 · High, 3 × 3 = 9.** If a private ticket feed were open to every visitor, ordinary visits would repeatedly expose confidential cases. Customers could lose trust and staff would need to investigate what was visible.

**Action.** The API owner should classify routes by audience and require a verified identity for private routes. Check that the approved route inventory records an authentication policy for every private operation. This relates to OWASP API2:2023.

## C02. Does a response include more than the feature needs?

**Basis.** The guide illustrates a comment object with an `email` field. Use T02 and E03 to describe visible keys without publishing values. Fictional data in a demo does not establish a privacy incident.

**Scenario S02 · Medium, 2 × 2 = 4.** If a public widget returned private contact fields, a reader could plausibly receive contact details for a group of customers. This could lead to unwanted contact and complaints.

**Action.** A backend developer and product owner should agree on an explicit list of public fields and omit everything else on the server. Verify a local response fixture contains only those approved keys. Hiding a field in the browser still leaves it in the response. This relates to OWASP API3:2023.

## C03. What can be said about tokens?

**Basis.** T01 has no login step. Check E01 and E02 for the visible request state. If no token flow applies, use N/A for token quality. A request sent without credentials cannot establish token expiry, issuer checks or resistance to misuse.

**Scenario S03 · High, 2 × 3 = 6.** If a private service continued to accept expired access tokens, someone who retained an old session might still read customer history. The scenario assumes access to a prior token and severe confidentiality impact.

**Action.** The identity team should use a supported authentication library and enforce expiry, integrity, intended issuer and audience where applicable. Verify the approved policy and the team's existing automated results for expired sessions. This relates to OWASP API2:2023.

## C04. Is each object restricted to its owner?

**Basis.** T03 and E04 illustrate a filter on public sample data. A user ID in a response is a relationship between records. There is no authenticated owner or tenant boundary here. Record object authorization as unknown for a private use case.

**Scenario S04 · High, 2 × 3 = 6.** If a ticket system relied only on a client-supplied filter, a routine selection error could bring another organization's private case into view. This could expose contracts or support correspondence.

**Action.** The application team should bind every record lookup to the verified user's tenant and permissions. Ask the team for an internal authorization decision table and passing tests using fictional tenants in its own environment. This relates to OWASP API1:2023.

## C05. Is resource consumption controlled?

**Basis.** Use only T01 and E02. Record quota-related header names and safe values exactly as shown. If absent, say “No quota headers were visible in the captured view.” A single response cannot establish the presence or absence of enforced limits.

**Scenario S05 · Medium, 2 × 2 = 4.** If a costly endpoint had no usage budget, a busy integration could plausibly delay work for other customers and increase hosting bills. This example assumes a temporary slowdown.

**Action.** The platform team should define per-client budgets, pagination caps, monitoring and predictable retry guidance. Verify the approved gateway configuration and internal monitoring policy. No traffic test is needed. This relates to OWASP API4:2023.

## C06. How are inputs validated?

**Basis.** T03 and E04 show one documented valid query. Record what was visible about the filter. The review cannot establish how the server handles unsupported names, types or ranges.

**Scenario S06 · Low, 2 × 1 = 2.** Suppose an invalid date or filter format in a private support tool produces a confusing empty list. Ordinary input mistakes are plausible, but the assumed impact is a short delay with no disclosure. A broader consequence would need its own analysis.

**Action.** The API developer should document accepted query fields, types, ranges and consistent error responses. Check a schema and existing local validation tests. Use the [OWASP Input Validation guidance](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html). There is no universal one-to-one 2023 Top 10 category for input validation.

## Write an accurate conclusion

| Avoid claiming | More precise wording |
| --- | --- |
| “The API has broken authentication.” | “The provider documents public access. Private authentication controls were outside this sample.” |
| “We leaked customer email addresses.” | “The example contains a contact field. A private product should justify returning it.” |
| “The token was weak.” | “These examples did not require a token exchange. Token quality was outside scope.” |
| “The ID proves another account is accessible.” | “The query filters public records. We could not assess tenant isolation.” |
| “Unlimited requests are possible.” | “The observed headers alone cannot establish enforcement.” |
| “Input validation passed.” | “The evidence covers the documented valid query only.” |

Use past tense about live requests only after capture. For implementation guidance, consult [OWASP REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html).
