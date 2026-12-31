"""Read-only, offline checks for the six files in the default PDF/PNG submission."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1] / "submission"
REPORT = "report/API-Security-Risk-Analysis.pdf"
SHOTS = ["screenshots/" + name for name in
         ("E01-post.png", "E02-headers.png", "E03-comments.png", "E04-filter.png")]
EXPECTED = {"README.md", REPORT, *SHOTS}


def check(root):
    issues = []
    if not root.is_dir() or root.is_symlink():
        return ["The local submission folder is missing or linked elsewhere."]
    files = {}
    for p in root.rglob("*"):
        rel = p.relative_to(root).as_posix()
        if ".git" in p.relative_to(root).parts:
            continue
        if p.is_symlink():
            issues.append("Remove the link from the publication set: " + rel)
        elif p.is_file():
            files[rel] = p
    for name in sorted(EXPECTED - files.keys()):
        issues.append("Missing " + name)
    for name in sorted(files.keys() - EXPECTED):
        issues.append("Review extra file before sharing: " + name)
    if "README.md" in files:
        readme = files["README.md"].read_text(encoding="utf-8-sig")
        if not readme.strip() or "{{" in readme or "}}" in readme:
            issues.append("Complete README.md and replace all {{...}} instructions.")
        links = set(re.findall(r"\]\(([^)]+)\)", readme))
        for name in [REPORT, *SHOTS]:
            if name not in links:
                issues.append("Check the README link for " + name)
    if REPORT in files:
        with files[REPORT].open("rb") as f:
            if f.read(5) != b"%PDF-":
                issues.append("Open and export the report as an actual PDF.")
    for name in SHOTS:
        if name not in files:
            continue
        with files[name].open("rb") as f:
            header = f.read(24)
        if (len(header) != 24 or header[:8] != bytes.fromhex("89504e470d0a1a0a")
                or header[12:16] != b"IHDR"
                or not int.from_bytes(header[16:20], "big")
                or not int.from_bytes(header[20:24], "big")):
            issues.append("Check the PNG format of " + name)
    return issues


if __name__ == "__main__":
    try:
        problems = check(ROOT)
    except (OSError, UnicodeError) as error:
        print("Unable to read an expected local file:", error)
        sys.exit(2)
    if problems:
        print("Review the following items before sharing.")
        for issue in problems:
            print(" -", issue)
        sys.exit(1)
    print("Expected filenames, format markers and README links passed.")
    print("Manually check every image, report statement and redaction before publication.")
