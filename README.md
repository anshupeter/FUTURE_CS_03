# API Security Risk Analysis

**Future Interns — Cyber Security Task 3**  
**Author:** Anshu Peter · **Review date:** 31 December 2026

[Read the report](submission/report/API-Security-Risk-Analysis.pdf) · [Review evidence](submission/README.md) · [Public submission](https://github.com/anshupeter/FUTURE_CS_03-submission)

## Overview

This project contains a structured API security review of three public `GET` examples from [JSONPlaceholder](https://jsonplaceholder.typicode.com/). The review evaluates six security controls, separates confirmed observations from limitations, and applies risk ratings only to clearly identified fictional SaaS scenarios.

The central finding is a data-minimization question: a public comment preview may not need to return a contact field. JSONPlaceholder provides fictional data, so this review found **no evidence of a real privacy breach**. For a private customer-support product, the recommendation is to expose only display name and message fields and to test the response contract.

## Key outcomes

| Area | Outcome |
| --- | --- |
| Requests reviewed | 3 public `GET` examples |
| Controls reviewed | 6: exposure, data minimization, authentication context, tenant isolation, quotas and filter behavior |
| Public API response | 3 endpoints returned `200 OK` |
| Main design concern | A comment response included an `email` field |
| Risk assessment | Ratings apply to fictional support-product scenarios, not to JSONPlaceholder |

## Repository contents

| Path | Purpose |
| --- | --- |
| [`submission/`](submission/) | Redacted, publication-ready evidence and report |
| [`submission/report/`](submission/report/) | Four-page PDF risk report |
| [`submission/screenshots/`](submission/screenshots/) | Redacted Postman evidence |
| [`submission/README.md`](submission/README.md) | Evidence index, methodology and limitations |
| [`postman/`](postman/) | JSONPlaceholder collection and Postman workspace files |
| [`dashboard/`](dashboard/) | Offline React, TypeScript and Vite review dashboard |
| [`tools/check_submission.py`](tools/check_submission.py) | Submission filename, format and README-link check |
| [`templates/`](templates/) | Editable report template |

## Evidence boundaries

- JSONPlaceholder is a public test API containing fictional example data.
- The Postman collection specifies `No Auth`; captured images do not prove every runtime setting or complete sent-header set.
- No destructive requests, credential testing, record changes or automated load testing were performed.
- A successful `200 OK` response does not by itself prove tenant isolation, quota enforcement or authorization behavior.
- The screenshots and report include redactions and clearly state what each piece of evidence can—and cannot—establish.

## Offline dashboard

The dashboard provides a local, template-first interface for reviewing each control and its supporting evidence.

**Requirements:** Node.js and npm

```powershell
Set-Location dashboard
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite. The dashboard starts with an empty template; import only sanitized JSON created from the supplied example structure.

Run the complete local checks from the `dashboard` directory:

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
```

## Postman collection

Open `postman/JSONPlaceholder.postman_collection.json` in Postman to use the three documented requests:

1. `GET /posts/1`
2. `GET /posts/1/comments`
3. `GET /posts?userId=1`

Keep the collection in a clean workspace. The review plan uses manually captured, redacted screenshots and does not contain saved responses or scripts.

## Validate the submission

Run this check from the project root:

```powershell
python tools/check_submission.py
```

The check verifies the expected submission filenames, PDF/PNG format markers and README evidence links. It is an integrity check only: manually review every screenshot, redaction and report statement before sharing.

## Skills demonstrated

- API request testing with Postman
- Evidence-based security assessment
- OWASP API risk framing
- Response data minimization analysis
- Limitations and uncertainty reporting
- Redacted evidence preparation
- React, TypeScript and Vite dashboard development
- Reproducible submission validation
