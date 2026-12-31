# 09 • From evidence to a professional report

Choose [the editable Word draft](../templates/API-Risk-Report.docx) or [the Markdown draft](../templates/REPORT.md). Use one working copy as the source for your final report. Keep the other as a backup template.

## Fill the sections in this order

1. **Scope and method.** Give the host, review date, exact paths actually used, tools used and any deviations. State the operator's limitations. Omit unused tools.
2. **Evidence.** Transfer timestamps, status, field names, request authentication state and relevant header facts from the log. Use E IDs. If no response arrived, write that plainly.
3. **Control conclusions.** Cover C01–C06. Distinguish intended public behavior, observed facts, unknown controls and inapplicable flows. Identify any requirement that would make the behavior unsafe in a different product.
4. **Business scenarios.** Use the [matrix](07_RISK_MATRIX.md). Name the assumption behind each rating. Include who could be affected and what they could lose. Only carry across scenarios you can explain.
5. **Action plan.** Attach a proposed responsible role and a verification criterion. Prioritize the private data boundary, then information minimization and service resilience. Verify these in an owned development environment or through owner-supplied evidence.
6. **Executive summary.** Write it last. State what was reviewed, one supported observation, one important unknown and the first action for a team adapting this design. Do not claim the demo is secure or compromised.

## Example paragraph based on documentation

> The JSONPlaceholder guide illustrates an email field in a public comment example. The field contains demonstration data. If a customer support product returned real contact details in a public comments widget, readers could contact customers outside the service. The product owner should approve a minimal set of public fields and the API team should enforce that list in its response model.

A real capture could support a separate sentence about exactly what appeared in E03. Do not cite E03 until you have reviewed the image.

## Final export

- Replace all `{{...}}` fields, remove the draft notice, and remove any instructions intended for the writer. Check dates, names, actual tools and evidence IDs.
- Keep screenshot files in the repository. Include an image index in the report so readers can find them even when the PDF is downloaded separately.
- For Word, choose **File → Save As** or **Export** and select PDF. In Google Docs, use **File → Download → PDF Document**. If you use Markdown, preview the tables first and export through your editor or transfer to Word.
- Use `submission/report/API-Security-Risk-Analysis.pdf` for this pack. The assignment also accepts a Word document. If using DOCX alone, change the README link and use the manual checks in [the GitHub guide](14_GITHUB.md).
- Open the exported file in another viewer. Review every page, including headers, comments, metadata, clipped tables and clickable links. Ensure no original captures, raw values or account information are embedded.
