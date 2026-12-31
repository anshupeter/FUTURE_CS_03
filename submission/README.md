# API Security Risk Analysis

**Future Interns Cyber Security Task 3 (2026)**  
Anshu Peter · Review date {{date and time zone}}

**Draft.** E02 and E03 are available. The report, E01 and E04 links reserve planned filenames.

This case study examines how a public demonstration API presents posts and comments, and what safeguards a private SaaS support product would need for similar data.

[Read the API security risk report](report/API-Security-Risk-Analysis.pdf)

## Scope and tools

- **API** — [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a public service that provides fictional examples.
- **Tools used** — Python 3.14.6 for offline collection checks. {{Confirm client, version and final report tools}}.
- **Scope** — All three request definitions were checked offline. The available captures support a partial review of T01 and T02.
- **Limits** — The plan excludes production targets, credential testing, changes to records, identifier changes, automated probing and load tests.

## Method

The collection contains three fixed GET examples with No Auth, no body, no scripts, no variables and no saved responses. These are file settings. The following steps describe the planned manual review.

1. Read the provider's documentation and select public examples.
2. Inspect the request settings, response status, headers and visible field names in Postman.
3. Save redacted evidence and identify what each image can establish.
4. Review public access, data exposure, token handling, object authorization, rate limits and input validation.
5. Rate conditional private-product scenarios using likelihood and impact. Record actions and verification criteria.

## Evidence index

| Request | Outcome | Planned views |
| --- | --- | --- |
| T01 · `GET /posts/1` | E02 shows 200 OK and JSON content. The planned authorization and body view is missing. | [E01 · Post (withheld)](screenshots/E01-post.png) and [E02 · Headers](screenshots/E02-headers.png) |
| T02 · `GET /posts/1/comments` | E03 shows 200 OK and a comment with an email field. Its value is masked. | [E03 · Comment fields](screenshots/E03-comments.png) |
| T03 · `GET /posts?userId=1` | Unverified. The displayed response could not be attributed to this request. | [E04 · Filter (withheld)](screenshots/E04-filter.png) |

## What the evidence shows

E02 shows a cache lifetime of 43,200 seconds. Only part of the header list is visible. E03 shows the keys `postId`, `id`, `name`, `email` and `body` in one comment. The fictional email field alone does not establish a disclosure of private data.

## Implications for a private SaaS product

In a fictional support product, suppose a public comment preview returns private contact details. Ordinary readers could plausibly see them (likelihood 2), exposing a group of customers to unwanted contact (impact 2). This scenario rates **Medium** (2 × 2 = 4). The backend team should limit the preview to display name and message and verify the response keys against that list.

The report separates intentionally public sample behavior from risks in a fictional private product. A single response cannot establish quota enforcement. Public records provide no authenticated tenant boundary to evaluate.

## References

[Future Interns assignment](https://futureinterns.com/cyber-security-task-3-2026/) · [JSONPlaceholder guide](https://jsonplaceholder.typicode.com/) · [OWASP API Security Top 10, 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)
