# 03 • How the evidence moves

The only connection to the demo is the operator's manual Postman session. All writing, review and optional visualization can happen locally.

```mermaid
flowchart TD
  A[Provider guide] --> B[Three approved examples]
  B --> C[Manual Postman session]
  C --> D[Private notes and captures]
  D --> E{"Safe to share?"}
  E -->|No| F[Redact a copy]
  F --> E
  E -->|Yes| G[Reviewed evidence]
  G --> H[Six control decisions]
  H --> I[Report and README]
  H --> J[Optional local dashboard]
  I --> K[Manual publication review]
  G --> K
```

## Record types

| Type | ID system | Meaning |
| --- | --- | --- |
| Request | T01–T03 | One documented method and URL. A planned request has no measured outcome. |
| Evidence | E01–E04 | An approved screenshot of a particular view. T01 can support two views. |
| Control | C01–C06 | A review question. A control can cite several screenshots or only a public source. |
| Scenario | S01–S06 | A separate example involving a fictional private support product. Each S number corresponds to the same C number. |
| Action | C ID and proposed role | A recommended change with a criterion that would demonstrate implementation. |

## Which file to edit

| Location | Purpose | Public by default in this workflow? |
| --- | --- | --- |
| `postman/` | Fixed request descriptions, no saved results | No |
| `working/EVIDENCE_LOG.md` | Main record of observations and limitations | No |
| `working/Evidence-Worksheet.pdf` | Optional fillable notes and review board | No |
| `working/review.example.json` | Empty input example for the optional UI | No |
| `templates/` | Editable originals for the report | No |
| `submission/` | Final report, four approved images and README | Only after review |
| `dashboard/` | Optional local code, created if requested | No |

Keep unredacted originals outside the project folder. Copy only sanitized facts into the log. Use an evidence ID each time a report claim refers to a capture. If two sources disagree, preserve the difference and narrow the claim.

## Consistency rule

A statement such as “the response included a contact field” must have either a named documentation source or an approved image showing the field. Write “the guide illustrates” for the former and “the captured response contained” only for the latter. Documented behavior can inform a control even when no capture is available.
