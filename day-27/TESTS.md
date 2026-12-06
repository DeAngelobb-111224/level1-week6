# Day 27: test record

**Browser/version:** Microsoft Edge

**Date:** December 5, 2026

**Page/path tested:** day-27/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                        | Actual observation                                                                            | Result / repair / retest |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------ |
| Before push: array has exactly three own fictional title strings.                         | Titles starts with 3 fictional book titles in script.js.                                      | Pass                     |
| Index `0`: first title and starting length are observed and recorded.                   | Console logged Starting length: 3 and First title (index 0) : THe Clockwork Garden.           | Pass                     |
| After one push: source array has four titles; observed length is four.                    | Console logged Length after push: 4 after pushing "Whispers in the Library".                  | Pass                     |
| Initial render: four rows match the array titles and count.                               | Page rendered all 4 bulleted titles and Showing 4 titles (First title: The Clockwork Garden). | Pass                     |
| Call renderTitles again with same array: still four rows, no duplicates or source growth. | Calling renderTitles(titles) a second time kept exactly 4 list items with no duplicates.     | Pass                     |
| 320 px and 1280 px: readable list/status without horizontal scrolling.                    | List and status text wrapped cleanly at both 320 px and 1280 px with no horizontal scroll.    | Pass                     |
| Console through load/repeat render: no unexpected JavaScript errors.                      | DevTools Console displayed the 3 expected logs and zero JavaScript errors.                    | Pass                     |

## One finding

No functional or layout issues were found during testing. Calling renderTitles(titles) twice and checkingthe rendered list confirmed that .replaceChildren() clears old items before re-rendering so duplicates never appear.
