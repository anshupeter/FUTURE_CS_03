# 02 • Scope and rules of engagement

## Approved activity for this plan

Read the public documentation, then inspect the three fixed examples below in a clean Postman workspace. Use HTTPS with certificate verification enabled. The operator sends each example manually once.

| ID | Method | Full URL |
| --- | --- | --- |
| T01 | GET | `https://jsonplaceholder.typicode.com/posts/1` |
| T02 | GET | `https://jsonplaceholder.typicode.com/posts/1/comments` |
| T03 | GET | `https://jsonplaceholder.typicode.com/posts?userId=1` |

These are ordinary uses shown in the [provider's documentation](https://jsonplaceholder.typicode.com/). Limit the exercise to reading the returned status, field names, headers and visible authorization settings. No request needs a body or a credential.

## Keep out of scope

- Additional hosts, private APIs, production applications, alternate identifiers, account comparisons and discovery of undocumented paths.
- Modified tokens, login attempts, boundary or malformed inputs, payloads, bypasses, writes, automation, monitoring, repeated sends and load testing.
- Inferences about additional users, data ownership or quota enforcement based on a normal public response.
- Storing credentials, full response exports, browser histories or private workspace screenshots in the public project.

## When something differs from the guide

| Situation | Action |
| --- | --- |
| Redirect, warning, authentication challenge or access denial | Stop the session. Note the outcome and time without following the redirect or supplying credentials. |
| Rate-limit response, service error or connection failure | Stop. Record the status if one exists. A connection failure has no HTTP status. Do not retry in a loop. |
| Real-looking private information or a credential | Stop. Do not copy or publish the value. Keep only a high-level private note and use an appropriate reporting channel if needed. |
| Fictional contact fields in the documented comments example | Record the field name only. Mask visible values in a separate, flattened PNG for sharing. |
| A missing or unusable image | Mark that claim unverified. Use a saved original if available. Never reconstruct a screenshot. |

These request counts and names are choices for this pack. They keep the exercise narrow. The assignment does not prescribe a number of screenshots.

## Evidence privacy

Protect both sides of a request. Request headers can include cookies, API keys or other identifiers. Response headers can include `Set-Cookie` or tracking values. Crop menus and avatars, use an opaque fill over sensitive values, export a new flat PNG, then reopen and inspect it. Keep URL, method, status and relevant labels readable. A screenshot should support only what it shows.
