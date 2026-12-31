# API Security Risk Analysis

**Future Interns — Cyber Security Task 3 (2026)**  
**Author:** Anshu Peter · **Evidence reviewed:** 31 December 2026 · IST (UTC+05:30)

## Executive summary

This publication contains the report and redacted evidence for a focused review of three public JSONPlaceholder `GET` examples.

- All three documented requests returned **200 OK**.
- The comments response contained `postId`, `id`, `name`, `email` and `body` fields.
- JSONPlaceholder uses fictional data; there is no evidence of a real-world privacy breach.
- In a fictional private support product, a public preview should expose only the fields needed to render the comment.
- A matching filter or single successful response is not sufficient evidence of tenant isolation, quota enforcement or authorization controls.

[Download or read the four-page API security risk report (PDF)](report/API-Security-Risk-Analysis.pdf)

## Scope and tools

- **API** — [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a public service that provides fictional examples.
- **Tools used** — Postman for manual requests, including the E04 view in Postman for VS Code 1.19.4. Python 3.14.6 checked local files. Playwright and Chrome exported the PDF from the Markdown report.
- **Scope** — All three request definitions were checked offline. The captures support a partial review of T01–T03.
- **Limits** — The plan excludes production targets, credential testing, changes to records, identifier changes, automated probing and load tests.

## Method

The review compared the three documented GET definitions with four Postman images. The supplied collection specifies No Auth and contains no request bodies, scripts, variables or saved responses. The captures do not establish every runtime setting or the complete sent headers. No requests were replayed to prepare the report.

The report covers six control questions (C01–C06). The likelihood and impact ratings apply only to the fictional private-product scenarios (S01–S06). No confirmed demo severity was assigned.

## Evidence index

| Request | Outcome | Evidence |
| --- | --- | --- |
| T01 · `GET /posts/1` | 200 OK. E01 shows `userId`, `id`, `title` and `body`. E02 shows the JSON content type. Neither view confirms No Auth. | [E01 · Post body (partial)](screenshots/E01-post.png) and [E02 · Headers](screenshots/E02-headers.png) |
| T02 · `GET /posts/1/comments` | E03 shows 200 OK and a comment with an email field. Its value is masked. | [E03 · Comment fields](screenshots/E03-comments.png) |
| T03 · `GET /posts?userId=1` | 200 OK. The first visible post shows `userId` equal to 1. Only that object was checked. | [E04 · Filter](screenshots/E04-filter.png) |

## What the evidence shows

E02 shows a cache lifetime of 43,200 seconds. Only part of the header list is visible. E03 shows the keys `postId`, `id`, `name`, `email` and `body` in one comment. The fictional email field alone does not establish a disclosure of private data.

**Evidence limits.** E01 has Params open. E03 shows inherited authorization with no active helper indicated. The original send times were unavailable. E02 shows a server date of 31 December 2026 at 09:26:02 GMT. An earlier T03 image showed comment data and was excluded. E04 shows the later view of the open panel. Its first post matches the filter, which cannot establish tenant isolation or rejection of invalid inputs.

## Implications for a private SaaS product

In a fictional support product, suppose a public comment preview returns private contact details. Ordinary readers could plausibly see them (likelihood 2), exposing a group of customers to unwanted contact (impact 2). This scenario rates **Medium** (2 × 2 = 4). The backend team should limit the preview to display name and message and verify the response keys against that list.

The report separates intentionally public sample behavior from risks in a fictional private product. A single response cannot establish quota enforcement. Public records provide no authenticated tenant boundary to evaluate.

## References

[Future Interns assignment](https://futureinterns.com/cyber-security-task-3-2026/) · [JSONPlaceholder guide](https://jsonplaceholder.typicode.com/) · [OWASP API Security Top 10, 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)
