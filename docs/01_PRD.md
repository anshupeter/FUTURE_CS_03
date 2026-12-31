# 01 • Project requirements

**Question for the reviewer**  
Which design choices make sense for a public example API, and which controls would a private SaaS product need before it handled real customer conversations?

**Audience**  
An internship evaluator needs reproducible evidence. A SaaS product owner needs to know the potential harm and which decisions to make. A developer needs a concrete change and an acceptance criterion.

## What counts as complete

| Requirement | Deliverable | Acceptance criterion |
| --- | --- | --- |
| Select a demo API | Report overview | Name JSONPlaceholder, its public purpose, host, paths, review date and limitations. |
| Review documentation and responses | Evidence register and PNGs | Each recorded observation has a timestamp, method, exact URL, outcome and image reference. |
| Evaluate six risk areas | Control review | Each C ID has an evidence basis and a statement of what remains unknown. |
| Classify potential harm | Scenario table | Each Low, Medium or High label has a stated context, likelihood and impact. |
| Recommend changes | Action plan | Every action has a proposed responsible role and a check a product team could perform internally. |
| Submit a public repository | README, report and screenshots | A signed-out reviewer can follow the links, read the report and examine the images. |
| Optional showcase | Review board or local dashboard | A viewer can distinguish captured evidence, open questions and hypothetical scenarios. |

## Scope decision

The [brief](https://futureinterns.com/cyber-security-task-3-2026/) allows several API choices. This plan uses only the [JSONPlaceholder examples](https://jsonplaceholder.typicode.com/) for a coherent post, its comments and a filtered list. The small sample keeps individual screenshots easy to follow. It cannot support an assurance statement about an entire API.

## What to build first

Write the evidence log, assessment and public README first. Add the optional dashboard if it improves the explanation. The required workflow has no runtime dependency on Node.js, a database, a hosted application or a paid API.

## Boundaries

No live scanner, general-purpose URL box, account login, secret management system, active validation testing or production data. The internship is an educational context. Never imply a client engagement or an endorsement from the API provider.
