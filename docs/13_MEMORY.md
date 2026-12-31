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
