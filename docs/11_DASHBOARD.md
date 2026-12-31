# 11 • Optional local React dashboard

Use this only for the portfolio extension. The assignment can be completed using the report, screenshots and README. The pack supplies the build specification, a starter JSON file and a prompt. The React project is created during this step.

## Start in VS Code

Use prompt 3 in [MASTER_PROMPT.md](../MASTER_PROMPT.md) to have your coding agent build the UI. If you prefer to scaffold it yourself, install a supported Node.js LTS release compatible with [Vite](https://vite.dev/guide/), open the extracted root in a terminal and run the commands below once. Skip scaffolding if `dashboard/` already exists.

```powershell
node --version
npm --version
npm create vite@latest dashboard -- --template react-ts
cd dashboard
npm install
npm run dev -- --host 127.0.0.1
```

Open the local address Vite prints. The initial scaffold is a starter screen. Apply the build prompt or implement the steps below to replace it. The first package installation needs registry access. The finished interface should read only bundled or user-selected local data.

## Build sequence

1. Copy [the empty example](../working/review.example.json) to `dashboard/src/data/review.example.json`. Keep the original intact. Use it for the initial view and reset.
2. Create `src/model.ts` for the data types, field checks, ID relationships and score function. Keep calculations separate from UI code.
3. Create `src/components/ReviewHeader.tsx`, `ControlList.tsx`, `EvidencePanel.tsx` and `ScenarioSummary.tsx`. Wire selection and filter state in `App.tsx`. Follow [the design specification](10_DESIGN.md).
4. Read a local JSON file with a file picker and `File.text()`. Validate before replacing the current view. Keep state in memory. Do not fetch, upload, cache or interpret imported text as markup. Reject files larger than 100 KB for this small data model.
5. Add print styles. Print all six controls with evidence IDs, limitations, assumptions, ratings and actions. Keep the output separate from the assessed report.
6. Run `npm run build` and `npm run lint` from `dashboard/`. Preview the production build with `npm run preview -- --host 127.0.0.1`. Record actual test results.

## Data contract

Start with a copy named `working/review.json`. Transfer only approved, short summaries. No HTML, response bodies, tokens, cookie strings, images, remote asset links or user-supplied file paths.

| Field | Rule |
| --- | --- |
| `version`, `api` | Exactly `1` and `JSONPlaceholder` |
| `mode` | `template` for the untouched example or `review` for a manual entry |
| `evidence` | Array of unique strings selected from `E01` through `E04`. Each means a reviewed image exists in the submission folder. |
| `controls` | Exactly six objects. IDs and labels match the supplied template. |
| `state` | `pending`, `expected`, `observed`, `unknown` or `na`. Use readable labels in the interface. |
| `evidenceIds` | Unique approved E IDs already in `evidence`. Only cite the relevant views from the test plan. |
| `observation`, `limitation` | Plain strings, each at most 500 characters. An observed state needs at least one E ID and a nonempty observation. Unknown needs an explanation. Expected or N/A must include a basis. |
| `scenario`, `action` | Short plain strings, each at most 500 characters. State the assumption and consequence in the scenario. |
| `likelihood`, `impact` | Both null or both integers 1–3. Scoring needs a scenario and an action. Show “Unrated” when both are null. |

Reject unknown fields, duplicate IDs, mixed template/evidence states and inconsistent values. The template must contain no evidence or scores. Use the same pairing as [the evidence map](06_TEST_PLAN.md). A pending row does not count as reviewed. Evidence counts are user declarations and do not verify files automatically.

## Calculation and interaction checks

| Test | Expected result |
| --- | --- |
| Open or reset | Template, 0/4 images, 0/6 reviewed, no rating. |
| Enter a documented unknown with a limitation | Review count increases, no confirmed severity appears. |
| Score all nine input pairs in an isolated test | Matrix rows read Low/Low/Medium, Low/Medium/High and Medium/High/High. |
| Import malformed JSON or a reference to a missing E ID | Clear in-page error. Keep previous valid data intact. |
| Select a filter with no matching rows | Explain the empty result and provide Clear filters. |
| Change selection using the keyboard | The details heading identifies the selected control and focus remains visible. |
| Print while filtered | All six controls print. Buttons disappear. Template status remains visible for example data. |
| Check browser activity | No remote API calls, third-party fonts, analytics or uploads. Only local app resources are needed. |

Run tests against clearly labeled synthetic fixtures kept outside `submission/`. Do not turn fixtures or UI screenshots into evidence for Postman.
