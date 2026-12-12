# Day 30: test record

Review the existing Day 29 app. These are regression/workflow observations; Assignment 2 separately records the deployed mini-project checks.

**Browser/version:** Google Chrome

**Date:** December 11, 2026

**Page/path tested:**  day-29/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                                  | Actual observation                                                                                                                                                                                                                                                                     | Result / repair / retest |
| --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Day 29 initial page: all three activities display with an accurate count.                           | Loaded day-29/index.html; all 3 activities ("Cedar Ridge Trail Hike", "Harbor Kayak Loop", "Pine Ridge Trail Run") displayed with "Showing 3 activities."                                                                                                                              | Pass                     |
| Known match → no match → spaces reset: correct rows/status each time; no stale/duplicate rows.    | Searching "Ced" showed 1 card ("Cedar Ridge Trail Hike") and "Showing 1 activity."; searching "zzzzz" showed "No matching activities found. Try another title or submit an empty search to show all."; submitting spaces reset cleanly to all 3 activities and "Showing 3 activities." | Pass                     |
| Keyboard Enter: no reload; input focus remains usable.                                              | Pressing Enter submitted the search without reloading the page and kept the input field usable.                                                                                                                                                                                        | Pass                     |
| Console through the regression sequence: no unexpected JavaScript errors.                           | Chrome DevTools Console stayed completely clear with zero JavaScript errors across all steps.                                                                                                                                                                                          | Pass                     |
| Root landing links: exercise navigation and mini-project open; four daily links open correct pages. | Originally failed because root index.html linked to daily-exercises/index.html. Updated root index.html to link directly to day-26/index.html through day-29/index.html and retested all links; all 4 daily links and they now open properly.                                       | Fixed/retested           |
| GitHub review: intended source/notes are pushed; verified commit is identified in README.           | Committed and pushed all Day 30 notes and updated index.html to main on GitHub and recorded the verified commit hash in day-30/README.md.                                                                                                                                              | Pass                     |
| Signed-out repository: root URL is public and current files are readable.                           | Opened https://github.com in an incognito window; confirmed public read access and latest files.                                                                                                                                                                                      | Pass                     |

## One finding

When checking the root landing page( index.html ), and clicking "Assignment 1: Daily exercises" failed. because it pointed to daily-exercises/index.html. While day-26 through day-30 are located directly in the repository root. I repaired root  index.html by adding direct links to day-26/index.html, day-27/index.html, day-28/index.html, and day-29/index.html , saved the file, and retested every navigation link to confirm they all open properly.
