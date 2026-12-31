# 07 • Risk rating method

Rate a specific consequence under stated assumptions. The six topics are questions to investigate. They do not imply six defects.

## First classify the evidence

| State | Use when | Example wording |
| --- | --- | --- |
| Pending | No review has been performed | “The capture is pending.” |
| Expected | The guide or an approved observation supports intended demo behavior | “The provider documents public use without an API key.” |
| Observed | A screenshot supports a narrow descriptive fact | “The captured object includes the field name …” |
| Unknown | Current evidence cannot settle the control | “The sample does not establish quota enforcement.” |
| N/A | The control has no applicable flow in this review | “No login or token exchange is part of these examples.” |

An observed fact becomes a security finding only when a requirement, evidence of deviation and plausible adverse consequence are established. For this public demo, expected behavior, unknowns and inapplicable flows have **no confirmed demo severity**. Do not turn an unanswered question into a Low rating.

## Then describe the hypothetical SaaS scenario

Use a fictional product in which signed-in staff work on private customer tickets. Each organization should see only its own records. A public comment preview needs a display name and message, while contact details remain private. These assumptions are for teaching. They are separate from JSONPlaceholder's intended behavior.

Choose likelihood after assuming the stated design gap exists. Choose impact for the stated consequence. These are analyst judgments, independent of the OWASP category number.

| Value | Likelihood | Impact |
| --- | --- | --- |
| 1 | Rare. Several unusual conditions must coincide. | Limited. A few users experience brief confusion or a minor delay. |
| 2 | Plausible. Ordinary use could encounter the condition. | Material. A group loses service temporarily or contact details reach an unintended audience. |
| 3 | Likely. Routine use frequently encounters the condition. | Severe. Private records across accounts could be disclosed or core service could be lost. |

## Calculate the rating

Multiply likelihood by impact. A score of 1–2 is **Low**, 3–4 is **Medium** and 6–9 is **High**. Only 1, 2, 3, 4, 6 and 9 can occur with these inputs.

| Likelihood ↓ / Impact → | 1 Limited | 2 Material | 3 Severe |
| --- | --- | --- | --- |
| 1 Rare | 1 Low | 2 Low | 3 Medium |
| 2 Plausible | 2 Low | 4 Medium | 6 High |
| 3 Likely | 3 Medium | 6 High | 9 High |

**Worked case S02**  
A public comment widget in the fictional product returns a private contact field to its readers. If an unintended audience could plausibly view it (2), and the result is exposure of contact details for a limited group (2), the score is 4, Medium. An API response model that omits the field would reduce the risk. A reviewer can verify that decision against an approved field list.

**Quality check**  
Change the scenario or assumptions if the impact differs. Explain any changed rating. Never add the six scores into a single “security score.” C01, C03 and C04 may describe overlapping consequences. This matrix is a project convention, separate from CVSS and OWASP's category ordering.
