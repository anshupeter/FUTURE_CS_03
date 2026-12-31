# Future Interns • Cyber Security Task 3

**API Security Risk Analysis**  
Anshu Peter · 2026 · Suggested project folder and repository name `FUTURE_CS_03`

Build a small, read-only case study for a SaaS team. The final repository should let a reviewer open the report, see the original Postman evidence and understand which questions remain open.

**Start with the evidence.** The [assignment](https://futureinterns.com/cyber-security-task-3-2026/) asks for a report, screenshots and a README in a public repository. A dashboard is useful for the LinkedIn showcase. You can finish the assessment without building an app.

## 1. Open the project

1. Extract `FUTURE_CS_03_Starter.zip`. In VS Code, choose **File → Open Folder** and select `FUTURE_CS_03`. Keep the whole folder private while you work.
2. Use [Postman Desktop](https://www.postman.com/downloads/), a Markdown editor, Word or Google Docs, and a GitHub account. A PDF reader helps with the optional worksheet. No API key, database or server is needed.
3. If using Codex, open it in that folder and paste the first prompt in `MASTER_PROMPT.md`. The agent can prepare the project and use accessible design tools. You control the Postman requests.
4. Read the [JSONPlaceholder guide](https://jsonplaceholder.typicode.com/) and `docs/02_SCOPE_AND_RULES.md`. The service supplies fictional examples for public use. Treat every private SaaS risk in this pack as a scenario.

## 2. Import the three requests

In Postman, open a clean private workspace. Select **Import**, choose `postman/JSONPlaceholder.postman_collection.json` and confirm that three GET requests appear. Do not run the collection as a batch.

For each request, verify **No Auth**, no request body, no credentials or cookies, SSL certificate verification on, cookie jar disabled and automatic redirects off. If the collection cannot be imported, create the same three GET requests manually. Use only `https://jsonplaceholder.typicode.com` with the paths below.

| Order | Request | Inspect | PNG filenames |
| --- | --- | --- | --- |
| T01 | `GET /posts/1` | Public read, body structure, request and response headers | `E01-post.png` and `E02-headers.png` |
| T02 | `GET /posts/1/comments` | Which comment fields would a public feed need? | `E03-comments.png` |
| T03 | `GET /posts?userId=1` | Documented filter and returned field names | `E04-filter.png` |

Select **Send** once per example. For T01, switch tabs on the same response to take the second screenshot. Keep the URL, method and status visible. Stop on a redirect, challenge, rate limit, unexpected private data or error. Record the limitation. Never vary IDs or try to force an error.

## 3. Record what you see

Use `working/EVIDENCE_LOG.md` as your record. For guided notes, open `working/Evidence-Worksheet.pdf` in a PDF reader that supports forms, fill it in and save a new local copy. The ratings are entered manually. Reopen the saved file to check the entries and transfer the notes to the log before asking Codex to help.

- Record the time with time zone, HTTP status, sent authentication state, content type, visible quota information and **field names only**.
- Save only reviewed PNG copies in `submission/screenshots/`. Hide personal details, cookies, keys, email values and unrelated tabs. Keep original captures outside `submission/`.
- Use `docs/05_POSTMAN_GUIDE.md` for the exact views. Use `docs/06_TEST_PLAN.md` to connect each image to a question.

## 4. Assess all six controls

Use `docs/07_RISK_MATRIX.md` and `docs/08_CONTROL_REVIEW.md`. Cover public access, data exposure, token handling, object authorization, rate limits and input validation. For each, give the evidence, a limit on what it proves, a business consequence and an action.

For example, a public comments example may contain the field `email`. In a private support system, showing that field to unrelated readers could expose contact details. Recommend a smaller public response. Keep this conditional. A fictional email field alone does not establish a data leak.

## 5. Finish the report

1. Copy `templates/API-Risk-Report.docx` into your private working folder. Alternatively, use `templates/REPORT.md` in a Markdown editor and transfer the finished text to Word or Google Docs.
2. Replace every `{{...}}` instruction with verified notes. Keep the review of the demo separate from the conditional Low, Medium and High ratings. Remove unused example text.
3. Use **Save As → PDF** in Word or **File → Download → PDF** in Google Docs. Save as `submission/report/API-Security-Risk-Analysis.pdf`. Open the PDF and check every page.
4. Complete `submission/README.md` using the same observations. The expected report and screenshot links become active after you add the files.

## 6. Check and submit

From the extracted project root, optionally run the included local check with Python 3.9 or later.

```powershell
python tools/check_submission.py
```

On macOS or Linux, use `python3 tools/check_submission.py`. A fresh pack should report missing evidence. The check cannot judge the truth of the report or see redactions. Review both yourself.

Create a public GitHub repository after the privacy review. Upload **the contents of `submission/`** so `README.md` sits at the repository root alongside `report/` and `screenshots/`. Open the repository in a signed-out window and follow all five links. Submit the repository URL according to the internship instructions.

## 7. Optional portfolio version

Use the dashboard prompt in `MASTER_PROMPT.md` with `docs/10_DESIGN.md` and `docs/11_DASHBOARD.md`. It specifies a local evidence review screen with a printable summary. The second page of the fillable worksheet also works as a compact manual review board. Share only a sanitized view. A LinkedIn draft is in `docs/15_LINKEDIN.md`.

## Where to find everything

| You need | Open |
| --- | --- |
| Goals, scope and workflow | `docs/01_PRD.md` through `docs/04_IMPLEMENTATION_PLAN.md` |
| Postman and evidence | `docs/05_POSTMAN_GUIDE.md`, `docs/06_TEST_PLAN.md`, `working/` |
| Risk analysis and report | `docs/07_RISK_MATRIX.md` through `docs/09_REPORT_GUIDE.md`, `templates/` |
| Optional design and code plan | `docs/10_DESIGN.md` and `docs/11_DASHBOARD.md` |
| Checklist and project history | `docs/12_TASKS.md` and `docs/13_MEMORY.md` |
| GitHub, LinkedIn and sources | `docs/14_GITHUB.md` through `docs/16_REFERENCES.md` |
| Agent workflow | `AGENTS.md` and `MASTER_PROMPT.md` |

This starter contains no measured status codes, live screenshots or completed audit. The suggested four screenshots and repository name are project conventions. Follow any additional instructions in your internship portal.
