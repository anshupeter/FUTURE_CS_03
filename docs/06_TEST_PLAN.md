# 06 • Test plan and evidence map

**Target**  
`https://jsonplaceholder.typicode.com` is a public demonstration service. This is a small, manual review of [documented behavior](https://jsonplaceholder.typicode.com/). Expectations below are preparation notes. They do not establish a successful run.

## What each request answers

| Test | Documented example | What to record | What remains outside the evidence |
| --- | --- | --- | --- |
| T01 • `GET /posts/1` | One post object | Actual status, auth settings and headers, visible object keys, content type, cache and quota hints | Whether private routes exist, token lifetime, account permissions and enforced quotas |
| T02 • `GET /posts/1/comments` | A list of sample comments | Actual status, response type and field names such as `email` if visible | Whether contact data is real or a private disclosure occurred |
| T03 • `GET /posts?userId=1` | A list filtered by the documented ID | Status, query name, result shape, whether visible items match the example | Ownership checks and rejection of unsupported or invalid values |

## Four recommended views

| Evidence | Request | Required visible details | Supports |
| --- | --- | --- | --- |
| E01 • `E01-post.png` | T01 | Method, URL, status, No Auth, Body | C01, C03 |
| E02 • `E02-headers.png` | T01 | Same request and status, request Headers, response Headers, safe metadata | C01, C03, C05 |
| E03 • `E03-comments.png` | T02 | Method, URL, status, field names, masked email values | C02 |
| E04 • `E04-filter.png` | T03 | Method, full URL, status, Params, visible output structure | C04, C06 |

A reference to an image only supports visible information. E04 can demonstrate filter behavior. It cannot prove a cross-account access decision.

## How to describe outcomes

| Outcome | Log entry |
| --- | --- |
| Response arrived as documented | Describe the part you saw. Include actual status and evidence ID. |
| Response differs from the illustration | State the observed difference in neutral terms, keeping the exact path and date. |
| No HTTP response | Record the client error in general terms and leave the status unavailable. |
| Request was never sent | Record “not run” and the reason. Do not count it as a failure or a pass. |
| Capture was withheld | State that the claim lacks shareable evidence. Keep the reason private if necessary. |

Follow the [stop rules](02_SCOPE_AND_RULES.md) after any error, redirect, limit, challenge or sensitive response. The supplied submission check expects the four standard views. If the review stops early, keep the report clearly marked as a partial draft and explain the gap.
