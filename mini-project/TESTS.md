# Workshop finder — local: test record

Use your own planned query strings. Run both local and deployed checks; do not copy one set of observations into the other without testing.

**Browser/version:** Google Chrome

**Date:** December 14, 2026

**Page/path tested:** mini-project/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                                    | Actual observation                                                                                                                                                                                    | Result / repair / retest |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | All 3 workshop cards ( Retro Console Soldering Basics, Arcade Cabinet Screen Repair, Cartridge Battery Repair Lab ) render with title, topic, and duration; status shows "Showing 3 of 3 workshops." | Pass                     |
| One-match title fragment (record exact input): exactly the intended workshop.                         | Only Retro Console Soldering Basics renders; status updates to "Showing 1 of 3 workshops."                                                                                                           | Pass                     |
| Multiple-match title fragment (record exact input): at least two intended workshops.                  | Submit "repair"  <br />Both Arcade Cabinet Screen Repair and Cartridge Battery Repair Lab render; status updates to " Showing 2 of 3 workshops.                                                     | Pass                     |
| Mixed-case known query: same intended results.                                                        | Submit "SoLdErInG"<br />Matches Retro Console Soldering Basics; status shows "Showing 1 of 3 workshops."                                                                                             | Pass                     |
| Known query with leading/trailing spaces: same intended results.                                      | Submit "repair"<br />Matches the 2 repair workshops; status shows `"Showing 2 of 3 workshops."                                                                                                        | Pass                     |
| No-match query after matching: no stale rows; helpful zero-result status.                             | Submit "pottery"<br />Previous cards clear; status shows "No workshops matched your search. Try a different title or submit an empty search to view all."                                             | Pass                     |
| Empty submit after filtering: all workshops return.                                                   | Clear input ("") and submit <br />All 3 original workshops return; status resets to `"Showing 3 of 3 workshops."                                                                                   | Pass                     |
| Spaces-only submit after filtering: all workshops return.                                             | Enter " " and submit<br />All 3 original workshops return; status resets to "Showing 3 of 3 workshops."                                                                                              | Pass                     |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged.         | Run "soldering" -> "pottery" -> ""<br />Children replace cleanly with zero duplicates; original 3-object array stays intact.                                                                          | Pass                     |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update.         | Tab to input/button, press Enter<br />Visible gold focus outline appears; pressing Enter submits without page reload and preserves focus.                                                             | Pass                     |
| Accessibility inspection: visible associated label and polite status are present.                     | Inspect label & status region<br />Visable <label for="search-input"  > links to input; status-message has role=status and aria-live=polite".                                                        | Pass                     |
| 320 px: readable usable form/results; no horizontal scrolling.                                        | Resize viewport to 320px<br />Form controls and cards wrap cleanly without horizontal scrolling.                                                                                                      | Pass                     |
| 1280 px: readable usable form/results; no horizontal scrolling.                                       | Resize viewport to 1280px<br />Layout centers cleanly at p 800px max-width with zero horizontal scrolling.                                                                                           | Pass                     |
| Browser Console through load/search/reset: no unexpected errors.                                      | Check DevTools Console<br />Zero errors or warnings across load, search, and reset actions.                                                                                                           | Pass                     |

## One finding

No functional or layout bugs were found during local testing. The 320px responsive check confirmed  that flex-wrap: wrap on .search-controls prevents input/button overflow.

## Deployed Pages checks — separate observations

**Actual live URL:** https://deangelobb-111224.github.io/level1-week6/mini-project/

**Browser/version and date:** Google Chrome/December 14, 2026

**Source-code commit deployed and tested (hash or URL):** 4a5ba6c

**Pages source verified:** main, / (root) 

**Root landing → mini-project link works:** https://deangelobb-111224.github.io/level1-week6/

Test the actual live `/level1-week6/mini-project/` app after Pages succeeds. A local pass or successful push does not prove the live copy works. Record actual observations below. If code changes later, redeploy and rerun affected checks. Commit/push this record; documentation may create a later commit than the source-code deployment you tested.

| Deployed input/check and expected result                                                              | Actual deployed observation                                                                                        | Result / repair / retest |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | Open live mini-project URL<br />CSS and JS load properly; all 3 cards and "Showing 3 of 3 workshops." render      | Pass                     |
| One-match title fragment (record exact input): exactly the intended workshop.                         | Submit "soldering"<br />Renders Retro Console Soldering Basics and updates count to 1 of 3.                       | Pass                     |
| Multiple-match title fragment (record exact input): at least two intended workshops.                  | Submit "repair"<br />Renders Arcade Cabinet Screen Repair and Cartridge Battery Repair Lab (2 of 3).              | Pass                     |
| Mixed-case known query: same intended results.                                                        | Submit "SoLdErInG" - -> Matches Retro Console Soldering Basics ( 1 of 3 ).                                         | Pass                     |
| Known query with leading/trailing spaces: same intended results.                                      | Submit " repair " -> Matches both repair workshops ( 2 of 3 ).                                                     | Pass                     |
| No-match query after matching: no stale rows; helpful zero-result status.                             | Submit "potter"-> Previous cards clear; displays no-match status message.                                          | Pass                     |
| Empty submit after filtering: all workshops return.                                                   | Clear input ( "" ) and submit -> All 3 workshops return ( 3 of 3 ).                                               | Pass                     |
| Spaces-only submit after filtering: all workshops return.                                             | Submit " "-> All 3 workshops return ( 3 of 3).                                                                     | Pass                     |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged.         | Run "soldering" -> "pottery"  -> ""-> Updates cleanly with zero duplicate cards.                                 | Pass                     |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update.         | Tab to input/button and press Enter -> Gold focus ring shows; submits without page reload.                         | Pass                     |
| Accessibility inspection: visible associated label and polite status are present.                     | Inspect label & status region -> Visible <label for="search-input"></label> and aria-live="polite" status present. | Pass                     |
| 320 px: readable usable form/results; no horizontal scrolling.                                        | Resize to 320px -> Form controls and cards wrap cleanly with zero horizontal scroll.                               | Pass                     |
| 1280 px: readable usable form/results; no horizontal scrolling.                                       | Resize to 1280px -> Centered 800px layout with readable text and zero horizontal scroll.                         | Pass                     |
| Browser Console through load/search/reset: no unexpected errors.                                      | Check DevTools Console -> Zero console errors or missing asset warnings.                                           | Pass                     |

### Deployment follow-through

- Deployment failure and repair, or no deployment issue observed: No deployment issues observed; relative CSS and JS paths loaded properly on GitHub Pages.
- Final documentation pushed and latest Pages status/site checked: Yes, test records committed and live Pages site verified.
- Known remaining issue, or “no known remaining issue”: No known remaining issue.
