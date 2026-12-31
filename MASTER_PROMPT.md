# Prompts for VS Code and Codex

Open the extracted `FUTURE_CS_03` folder first. Copy one block at a time. Prompt 1 starts the review, prompt 2 uses your captured evidence, and prompt 3 builds an optional dashboard. Prompt 4 checks the submission.

## 1. Prepare the review

```text
Act as my project assistant for Future Interns Cyber Security Task 3, API Security Risk Analysis. I am Anshu Peter. Read START_HERE.md and AGENTS.md, then docs/01 through docs/09, docs/12_TASKS.md and docs/13_MEMORY.md. Inspect existing files before changing them.

Work locally. Discover installed tools and plugins actually exposed to you for Markdown, document editing, accessibility and UI/UX. Use the relevant ones for their intended jobs. Record each real invocation and its result in docs/13_MEMORY.md. Do not install plugins, infer their names or send evidence to external tools.

Check that postman/JSONPlaceholder.postman_collection.json has exactly the three fixed HTTPS GET examples specified in docs/06_TEST_PLAN.md. Verify No Auth, no payload, no scripts, no variables and no saved responses. Parse the JSON locally. Do not send or automate requests. Keep originals and existing notes intact.

Prepare the working log and submission folders if missing. Give me the three exact manual Postman steps, the four image filenames and the fields to record. Tell me what is still pending, update the checklist for completed work only and stop before the manual capture. Never invent an observation, severity, screenshot or tool run. Do not publish or push anything.
```

## 2. Turn the evidence into a report

```text
Read AGENTS.md, the approved scope, the test plan, the rating guide, the control review and the report guide. Review my sanitized working/EVIDENCE_LOG.md and the approved images in submission/screenshots/. Never inspect unrelated private files. Identify missing or contradictory evidence by T, E and C IDs. Keep gaps visible and do not generate replacement evidence. Do not send requests or upload any data.

Draft working/REPORT-DRAFT.md from templates/REPORT.md. Use concise professional English. Distinguish documented behavior, actual observations, unanswered questions and hypothetical SaaS scenarios. Include all six controls, evidence references, business impact, conditional likelihood and impact, the resulting Low/Medium/High rating where justified, a specific mitigation, a proposed owner and one verification criterion. No confirmed severity for an unknown control. Reconcile every statement with the log.

Complete only supported fields in submission/README.md. If a local document tool is available, create an editable copy of templates/API-Risk-Report.docx in working/ with matching content. Once every required item is evidenced and no draft markers remain, export the reviewed version to submission/report/API-Security-Risk-Analysis.pdf, inspect all pages and verify the relative links. Otherwise report exactly which fields still need attention. Preserve source templates and user edits. Update docs/12_TASKS.md and docs/13_MEMORY.md with work actually done. Do not commit or publish.
```

## 3. Build the optional offline review dashboard

```text
Build the optional local dashboard described in docs/10_DESIGN.md and docs/11_DASHBOARD.md. Read AGENTS.md, docs/03_ARCHITECTURE.md, docs/07_RISK_MATRIX.md and working/review.example.json. Work inside dashboard/ and keep submission/ unchanged. Respect any existing project files.

First discover the actual installed UI/UX, frontend, accessibility and browser testing plugins for this workspace. Use applicable available plugins to review the layout, implement a distinct evidence-centered interface, and check it at mobile and desktop widths. Document the plugin name, input type, actual result and design decision in docs/13_MEMORY.md. Never claim plugin use without a result. If unavailable, apply the written design brief and record the fallback. Keep screenshots and notes local.

Use React, Vite and TypeScript with local CSS. Build a split view with six control rows, a selected evidence panel, a visible distinction between review status and conditional SaaS risk, a local JSON importer, status filters, reset to the bundled example, and print styling. The initial view must say "Template" and display zero captured images. Validate the file structure and all cross-references. Render plain text only. No backend, API client, target field, network testing, trackers, remote assets or automatic upload. No invented findings or professional client claims.

Implement one milestone at a time. Run available build, lint, keyboard, responsive, empty-state and invalid-file checks. Inspect the print preview. Record actual outcomes, remaining limitations and the exact local launch command. No public hosting, Git push or external sharing.
```

## 4. Review before submission

```text
Perform an offline submission review. Follow AGENTS.md and docs/14_GITHUB.md. Run tools/check_submission.py if Python is available. Inspect submission/README.md, the final report and the four approved PNGs for consistency, legibility, unsupported statements and privacy issues. Check that the report distinguishes public demonstration data from private SaaS scenarios. Check each screenshot ID against the correct method, URL, status and claim. List blockers first, then any optional improvements. Do not modify screenshots, generate proof, contact the demo, commit, push, upload or post. Report what you checked and what you could not verify.
```
