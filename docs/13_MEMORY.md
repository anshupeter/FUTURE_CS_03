# 13 • Project decisions and session history

Use this page to resume without guessing which actions were performed. Do not keep raw evidence, secrets or account details here.

## Starting decisions

| Decision | Why | Effect |
| --- | --- | --- |
| JSONPlaceholder public guide | Includes three short, related examples with fictional data. | T01–T03 are fixed. |
| Manual Postman workflow | The reviewer needs actual request screenshots. | No automated requests or synthetic proof. |
| Two T01 views | Body and header evidence can come from one response. | Four suggested screenshots from three sends. |
| Conditional severity | A public demo does not model private customer access. | C rows describe evidence. S rows describe the fictional product. |
| Separate submission folder | Working documents may contain private information. | Only approved contents go to GitHub. |
| Optional dashboard | The brief mentions a showcase. | Keep the assessment independently usable. |

## Current state at handoff

Documentation and starter files are prepared. The collection was validated against the published Postman v2.1 schema. Manual sends, screenshots, control decisions, final report export and publication remain open. No local editor plugin invocation is assumed.

## Session record

Duplicate this entry after a milestone.

- Date, time zone and operator —
- Milestone and files changed —
- Inputs actually reviewed —
- Tool or installed plugin actually used —
- Output, design decision or test result —
- Evidence limitations or fallback —
- Next action —

Keep progress synchronized with [the checklist](12_TASKS.md).

## 2026-12-31 · IST (UTC+05:30) · Offline preparation

Codex prepared the handoff for Anshu Peter. Only this log and the [checklist](12_TASKS.md) changed. The private log and both submission folders already existed. The assignment summary and scope came from the supplied files. Operator review and Postman settings remain open.

| Tool and input | Result |
| --- | --- |
| Context Mode `ctx_resume` and `ctx_execute`, PowerShell and Git | Checked session context, working tree and file inventory. Read the master prompt, project instructions, starter guide, docs 01–09 and 12–13, evidence log, collection and offline checker. |
| Plugin-management skill, exposed tool list, PowerShell command lookup, Python module lookup and VS Code `--list-extensions` | Found Markdown Preview Enhanced 0.8.44. No dedicated local accessibility or UI review tool surfaced. Connected document and design services were left unused to keep the project local. |
| VS Code `--locate-extension`, PowerShell and Node module lookup | Found the preview extension's editor entry point but no standalone preview command. No editor preview was run. |
| Python JSON parser and assertions against the [test plan](06_TEST_PLAN.md) | T01–T03 passed. Exactly three HTTPS GETs with matching raw and structured URLs, one fixed T03 query, No Auth at both levels and only the Accept header. No bodies, scripts, variables or saved responses. Cookies and redirects disabled in the file. |
| Python Markdown checks and manual structure review | E01–E04 map to the correct tests in the log and plan. Names match the guide and README. All six control rows exist. Checked heading order and local links in the log, checklist and history. Visual accessibility remains unchecked. |
| `python tools/check_submission.py` | Exit 1. Four PNGs and the report PDF are missing. README draft markers remain. Repeat before sharing. |
| `apply_patch` | Recorded the offline check here and in section A. Left the publication gate open. |

**Next action** — Anshu reviews the scope and verifies the [private Postman settings](05_POSTMAN_GUIDE.md) before T01. Capture E01 and E02 from the same response. No requests were sent. All observations and C01–C06 decisions remain pending.

## 2026-12-31 · IST · Preparation recheck

Context Mode resume and local PowerShell reads confirmed the prior handoff. Python 3.14.6 repeated the JSON and Markdown checks against the test plan. All three definitions and four filename mappings passed. The checklist already records this work. The private log still has 32 Pending entries and no approvals. Only README.md exists in the submission. No manual gate changed.

VS Code extension listing found Markdown Preview Enhanced and ecmel.vscode-html-css (editor completion). Neither offers the requested headless layout or accessibility review. PowerShell command discovery and npm cache inspection found Node, local browsers and cached frontend and Playwright packages. No design or accessibility plugin was invoked. Use the written design and local browser checks with empty or synthetic data.

### Draft report

PowerShell reads and Python ZIP/XML inspection identified two intact report templates. Applied Markdown edits to create working/REPORT-DRAFT.md and fill supported README fields. Python standard library ZIP and XML tools populated the editable working/REPORT-DRAFT.docx from the Word template. A comparison caught a separator encoding issue. Corrected it and checked the table content, products, XML and archive integrity. No Word layout preview was available.

All C decisions remain pending in the private log. The six S examples follow guides 07–08 and are provisional. No approved PNGs exist to compare. Next, record T01–T03 and check E01–E04 before reconciling the drafts and exporting any PDF.

### Optional dashboard · 2026-12-31 IST

- PowerShell and file patches created dashboard/ and copied the original empty JSON. Python confirmed byte equality. No submission changes in this milestone.
- npm offline install initially lacked accessible metadata, then a cached transitive version. Retried with cached versions and scripts disabled. React, Vite, TypeScript and ESLint installed locally. Playwright 1.62.0 was installed from cache under the ignored dashboard/.local-checks/ directory for browser checks only.
- Applied guide 10 manually using empty data. Split columns keep the selected evidence beside the controls on desktop. A single column below 851 px leaves space for labels and adds keyboard access to the details and return link. No external design service, editor extension or accessibility plugin processed any data.
- Node model tests passed all nine rating pairs and valid and invalid synthetic inputs. ESLint initially flagged control characters in a pattern. Switched to a Unicode character class. After tightening checks for private values, `npm.cmd run test`, `npm.cmd run lint` and `npm.cmd run build` all passed again.
- The sandbox blocked the initial localhost navigation. With local access, `node .local-checks/check.mjs` ran Playwright against Vite production preview on 127.0.0.1 in headless Chrome. Both successful runs checked the template, keyboard selection and return, focus outline, filter with no results, valid synthetic import, malformed JSON, oversized input, missing evidence reference, retention after errors, long text, reset and print while filtered. No external page requests were seen.
- Checked widths of 320, 390, 768 and 1440 px for overflow. Viewed local screenshots at 390, 768 and 1440 px and the print media preview. The template printed all six controls without buttons and generated three A4 pages in memory. These tests used no Postman evidence. Screen reader behavior, actual 200% browser zoom and physical printing were not tested. Import checks cannot certify privacy or image existence.
- Launch from the project root with `Set-Location dashboard` then `npm.cmd run preview -- --host 127.0.0.1` after a build, or `npm.cmd run dev -- --host 127.0.0.1` for development. Use only a sanitized copy of the example with mode set to review. Reset clears in-memory entries.

### Offline submission review · 2026-12-31 IST

PowerShell and Python checked guide 14, the draft README, log, relative paths and file inventory. The five planned links match the expected names. The README separates the fictional S02 rating from public behavior. No raw credentials or contact values were apparent in the README. Six placeholders remain for date and zone, tools, three results and supported observations with a limitation.

`python tools/check_submission.py` exited 1 again. The report PDF and all four PNGs are absent. No status, claim, image legibility, redaction or final PDF page could be verified. T01 lacks E01/E02 for C01 and C03 and E02 for C05. T02 lacks E03 for C02. T03 lacks E04 for C04 and C06. No contradictory recorded outcomes were available.

Read-only Git status, log, tracked-file and tree checks found that the local origin/main reference includes working/ and draft files. Remote visibility was not checked. Keep originals outside the repository and verify privacy before recording notes or syncing. Only approved submission contents belong in the public handoff. Next, check the workspace settings with Anshu and follow guide 05. No demo requests, commits or pushes by Codex.

### 2026-12-31 IST · Screenshot review and local redaction

Inspected the four supplied PNGs and the earlier T01 body attachment locally. PowerShell and System.Drawing compared the E03 body region (68,452) to E04 (63,449), width 1152 and height 166. All 191,232 pixels matched. E03 displays 226 ms and 1.57 KB while E04 displays 257 ms and 1.9 KB. The images establish identical visible content but cannot identify the source request. Withhold E04 for C04/C06. No requests sent.

Created opaque flattened masks for the visible email values in E03 and E04 and the trace identifier in the private E01 copy. Reopened all three, visually inspected them and verified every masked pixel was black and all other pixels unchanged. Checked hashes before and after archiving the four originals outside Git. Git ignores working/private/ and root capture filenames. Only the partial headers in E02 and redacted comment in E03 were copied into submission/screenshots/. The E01 file shows a different path and view. The separate T01 body attachment lacks the authorization view.

Updated the evidence log, draft README and checklist. The earlier working report drafts predate this review. The offline checker still flags E01, E04, the PDF and unfinished README fields. Next, reconcile only with existing session records if available. Leave unsupported claims open and avoid retries.

### 2026-12-31 IST · Existing Postman session

VS Code extension inventory identified postman.postman-for-vscode 1.19.4. Windows UI Automation located the Postman workbench after the editor accessibility tree loaded. A first lookup found no active document. On retry, PrintWindow captured the open T03 panel. Only the panel was saved. Reopened both local copies, verified matching hashes and checked for visible identifiers. E04 shows the enabled userId=1 query, 200 OK and the first post with userId 1. The conflicting earlier capture remains private. E04 does not settle C04 ownership or C06 invalid input handling.

The Postman Console yielded no matching response. After retrying the sidebar lookup, History showed the exact T01 entry plus a separate trailing-slash variant, two comments entries and the filter entry. Selecting the exact T01 history item displayed Send Request with no retained body. Its history item had no child response. No request was sent and no authorization setting changed. The prior body-only attachment cannot establish No Auth. Leave E01 open unless another original view is available.

Updated the checklist, log and submission README. The local Python checker now flags only E01, the PDF and README placeholders. The earlier report drafts still require reconciliation before export.

### 2026-12-31 IST · E01 partial recovery

The local file inventory and Windows accessibility check of two open VS Code request tabs found no additional T01 response. The exact route showed Send Request. No replay occurred. Used the earlier operator-supplied GET /posts/1 body attachment as partial E01. Checked PNG chunks, copied the image unchanged, verified its hash and reopened the submission copy. Its method, URL, 200 OK status, 283 ms and 1.12 KB match E02. The separate trailing-slash view remains excluded.

The evidence log, checklist and README record the remaining limitation. E01 shows Params. Only an existing original showing No Auth alongside that body can close the authorization check. The offline checker accepts all four image files and flags the missing PDF and README placeholders. It cannot verify the missing authorization evidence.

### 31 December 2026 · IST · Report and offline handoff

Reconciled the four reviewed PNGs with the private evidence log, control states and six hypothetical scenarios. Updated the Markdown source and README. The review date refers to the evidence review. Only E02 shows a server Date. The operator's local send times, exact T01 authorization state and complete runtime settings remain unverified. The report discloses those limits and assigns no demo severity.

Python ZIP and XML tools updated the working Word file and checked its text and tables against the Markdown. No Word pagination review was performed. Playwright rendered the local report through headless Chrome with page requests blocked. Windows.Data.Pdf independently reopened the PDF. Visually inspected all four rendered pages, including header values, query, control and scenario tables, actions and image index. Checked the export against the inspected copy.

PowerShell, Python, Pillow and pdftotext checked the six-file inventory, all five local links, image metadata and E03 mask, PDF text, reference destinations and scenario scores. Text extraction omitted some spaces around multiplication signs. Comparing normalized equations by scenario confirmed all six. The local submission checker passed. External references were not opened. No credentials, private workspace links or raw email values were visible in the submission.

Next, keep sharing limited to the six reviewed files. The outer project includes tracked working material. No Git publication, portal submission or external sharing was performed.

### Local handoff archive · 31 December 2026

The offline submission check passed again. Python zipfile packaged the six reviewed files in `working/private/FUTURE_CS_03-submission.zip` with README.md at the root. Reopened the archive and verified its integrity, exact file contents and five relative links. Git confirmed the archive is ignored. The existing origin/main reference includes working files. Keep the archive separate from that history and confirm the intended destination before publication.
