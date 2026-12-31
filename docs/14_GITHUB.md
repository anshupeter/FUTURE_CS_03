# 14 • GitHub submission

Use a clean repository. `FUTURE_CS_03` is a suggested name consistent with the task number. Use the name in your internship portal if it specifies one. Choose a short description such as “Read-only JSONPlaceholder API review with Postman evidence and SaaS security recommendations.”

## Files a reviewer should see

| Path relative to the repository root | Content |
| --- | --- |
| `README.md` | Completed scope, tools, method, supported results and relative links |
| `report/API-Security-Risk-Analysis.pdf` | Final reviewed report |
| `screenshots/E01-post.png` | T01 settings and Body |
| `screenshots/E02-headers.png` | T01 headers |
| `screenshots/E03-comments.png` | T02 redacted field view |
| `screenshots/E04-filter.png` | T03 query and Body |

Only the contents of `submission/` belong in this proposed public repository. Exclude the outer ZIP, working log, form, drafts, raw captures, plugins, prompts and personal workspace files.

## Local review

From the extracted root run `python tools/check_submission.py` on Windows or `python3 tools/check_submission.py` on macOS/Linux. It checks the six expected files, simple format markers, README links and unresolved template markers. It reads local files only. It cannot verify the truth of a screenshot, PDF content or privacy. The starter should fail until completed.

Review the report and each image at full size. Confirm the README has no bracketed instructions. Check for personal details, account identifiers, cookies, authorization values and private notes. The checker assumes the PDF and PNG names above. If you choose DOCX, update the README link and perform the equivalent checks manually.

## Option A. Browser upload

1. On [GitHub](https://github.com/new), create a new repository after deciding the files are safe to publish. Select **Public** and avoid generating a second README.
2. Use **uploading an existing file** for an empty repository or **Add file → Upload files** for an existing one. Drag the README and both subfolders **from inside** `submission/`.
3. Check that the preview shows `README.md` at the top level, `report/` and `screenshots/`. Review all six items. Commit the approved files.
4. Open the result in a signed-out browser. Follow all five file links in the rendered README. Confirm the report opens and all images are readable. Copy the repository URL for the internship portal.

## Option B. Git terminal

Use this only for a new, empty remote and a clean `submission/` folder. Replace `YOUR_USERNAME` and the repository name if needed. Never embed a token in the URL.

```powershell
cd submission
git init -b main
git add README.md report/API-Security-Risk-Analysis.pdf screenshots/E01-post.png screenshots/E02-headers.png screenshots/E03-comments.png screenshots/E04-filter.png
git status --short
git diff --cached --stat
```

Review the staged list and open every file before publishing. If anything is unexpected, stop and correct the staged content. When ready, run the remaining commands.

```powershell
git commit -m "Document the JSONPlaceholder API review and supporting evidence"
git remote add origin https://github.com/YOUR_USERNAME/FUTURE_CS_03.git
git push -u origin main
```

Complete the same signed-out checks as Option A. If the repository already contains work, integrate through its normal review process. Avoid forcing a push or replacing someone else's history.

[GitHub file upload guide](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
