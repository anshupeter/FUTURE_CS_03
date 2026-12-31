# 10 • Optional dashboard design

## The first screen

Design an analyst's review sheet. The reader should see which control is under review, the evidence behind it and which conclusion still needs support. Keep the review status visually separate from a hypothetical private SaaS rating.

**Working title**  
API review desk

**Default state**  
Show JSONPlaceholder, a clear **Template** label, “0 of 4 images recorded” and “0 of 6 controls reviewed.” Derive the counts from the local data. The initial view should explain how to choose a sanitized JSON file. Do not display any invented chart, score, finding or screenshot.

## Layout and interaction

| Region | Desktop | Small screen |
| --- | --- | --- |
| Header | Case name on left. Import, reset and print on right. | Title above a wrapping row of buttons. |
| Status strip | Two short progress lines with numeric text and a six-segment bar. | Stack the two lines. Announce updates in a polite live region. |
| Control list | Left column, approximately 40% width. Six compact rows with C IDs, names and state text. | Stack cards above details. A selected row links to the selected details heading. |
| Evidence panel | Right column. Show the selected question, actual observation, E IDs and limitations first. | Expand in normal page flow. Include “Back to controls.” |
| Scenario | A clearly labeled block below the observation, with calculation, business effect and proposed action. | Keep the label and score together. Wrap long words. |
| Print layout | Include every control regardless of filters. Omit buttons, menus and off-screen content. | Use the same print stylesheet. |

## Visual system

- Use a warm paper background `#F7F8F5`, white content, near-black ink `#152C36` and muted copy `#445D68`. Apply deep teal `#00675B` to the selected control and links.
- Use dark amber `#805000` for a question and brick `#912F2D` for High in the **SaaS scenario** section only. Write the state next to each color. Avoid unlabeled warning icons.
- Use the local system sans font, a 28–32 px title, 16 px body and 14 px minimum metadata. Use a monospace face only for short IDs and API paths.
- Set the content width around 1180 px with a 24 px column gap. Align key labels. Use thin rules and modest corners. Omit decorative KPI tiles, fake activity traces, neon effects, stock hacker art and looping animation.
- For a long field, wrap text without forcing page overflow. Keep controls usable by keyboard, add a visible focus outline and ensure long labels work at 200% zoom.

## Plugin workflow for a local coding agent

1. Check what UI/UX, design, accessibility and browser testing plugins are actually available in the editor or agent.
2. Give a relevant design plugin the layout and **empty** example data only. Ask it to compare a split view with a vertically stacked review and identify which view keeps evidence and limitations visible together.
3. Apply useful suggestions within the privacy and accessibility rules. Run available local accessibility and responsive checks at 390, 768 and 1440 px. Use keyboard-only navigation as a separate check.
4. Record the plugin used, what it returned, what changed and what remains unchecked in [the decision log](13_MEMORY.md). If no suitable plugin is exposed, follow the written design and record the manual review.
5. Never pass live responses, account information, private notes or unredacted captures to an external plugin.

## Ready-to-use alternative

Page 2 of [the fillable worksheet](../working/Evidence-Worksheet.pdf) provides a manual six-control review board. Update it from the evidence log. For a portfolio image, crop to the sanitized review board and describe it as a worksheet. Claim an interactive application only if you built one.
