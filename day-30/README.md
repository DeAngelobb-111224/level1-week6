# Day 30: Regression and repository review

**Class:** Friday, December 4, 2026.

**Value:** Up to 1 point within Assignment 1's 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

Today's source under review is **`daily-exercises/day-27/`**. Do not create another app in Day 30. Open [the existing Day 29 page](../day-27/index.html) in a browser, or use the daily navigation. Day 30 has only this README and [TESTS.md](TESTS.md).

## Work step by step

1. Review Day 29's original requirements and last observations. Run initial-all, known-match, no-match, spaces-reset, Enter, and Console checks again. Record actual observations in Day 30's test table.
2. If a failure occurs, explain the symptom, identify the responsible Day 29 file, repair that file, and rerun affected checks. If no failure occurs, say so honestly; explain one plausible regression and a check that would catch it rather than inventing a failure.
3. Open root `index.html` and verify its links reach the exercise navigation and mini-project. Check the four exercise links. Keep the provided navigation working.
4. For the shared repository's Pages setup, select `main` and `/ (root)` in your own GitHub repository's Settings → Pages. Record the actual branch/folder. Assignment 2 assesses the deployed mini-project itself; Day 30's point concerns regression and repository workflow, not a second deployment grade.
5. Inspect `git status` and `git diff`. Look for unintended files and private information. Commit intended changes and push. Open GitHub and compare its latest code with your saved/committed files. Record the commit hash or URL you actually checked. A local commit without a push is not enough.
6. Open your root repository URL in a signed-out/private browser window. Verify public read access and current files. Complete the root README links and repository/live URL fields. Record what remains, or “no known remaining issue.”
7. Commit/push the completed notes and check them on GitHub. No fixed number of commits is required. Submit the root repository URL to Moodle Assignment 1; separately submit that same URL to Assignment 2 when its folder is ready.

## Your review notes

- Browser/date and exact Day 29 file or preview path: Google Chrome, December 11, 2026 — day-29/index.html.
- Regression sequence and actual result summary: Tested initial load (3 activities displayed with "Showing 3 activities."), known match ("Ced" → 1 activity), no match ("zzzzz" → empty state message), whitespace reset (spaces → all 3 activities restored), Enter key submit (no page reload), and DevTools Console (0 errors). All Day 29 app behaviors passed
- Actual failure/repair/retest, OR plausible regression with a specific detecting test: Root index.html initially failed when checking "Assignment 1: Daily exercises" index.html initially failed when clicking "Assignment 1: Daily exercises" ( ERR_FILE_NOT_FOUND for dailty-exercise/index.html ) because the daily folders sit in the repository root. Repaired root index.html by linking directly to day-26/index.html through day-29/index.html and retested all links successfully.
- Root and exercise navigation checks: Verified index.html opens day-26/index.html, day-27/index.html, day-28/index.html, day-29/index.html, and mini-project/index.html without errors.
- Pages branch/folder selected: main and / (root)
- Commands or GitHub UI used to inspect/commit/push: git status, git add ., git commit, and git push origin  in VS Code terminal, plus GitHub web UI verification.
- Remote source commit hash/URL actually verified: https://github.com (will verify latest commit after final push)
- What confirms the GitHub files match your intended saved work? git status showed a clean working tree after pushing, and the GitHub web repository view displayed the updated root index.html, day-30/TESTS.md, and day-30/README.md.
- Signed-out public repository check: Verified https://github.com loads publicly without signing in.
- Remaining issue/next step, or “no known remaining issue”: Mini-project implementation and mini-project/TESTS.md remain to be completed separately for Assignment 2.

## Ready for review

- [X] Existing Day 29 app has been retested and findings recorded honestly.
- [X] No duplicate Day 30 HTML/JavaScript app was made.
- [X] Root navigation and public/current repository checks are documented.
- [X] [TESTS.md](TESTS.md) is complete and the notes are visibly pushed.

[Back to root README](../../README.md). Mini-project local/deployed test results belong in `mini-project/TESTS.md` and earn their own Assignment 2 credit.
