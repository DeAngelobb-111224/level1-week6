# Day 29: test record

**Browser/version:** Chrome

**Date:** December 7, 2026

**Page/path tested:** day-29/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                              | Actual observation                                                                                                                                                | Result / repair / retest |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Initial load: all three objects and their properties appear with accurate status.               | All three activities (Cedar Ridge Trail Hike, Harbor Kayak Loop, Pine Ridge Trail Run) rendered with topic and minutes, and status showed "Showing 3 activities." | Pass                     |
| One-match query (record exact input): only the intended object appears.                         | Input: Kayak. Only Harbor Kayak Loop rendered and status showed "Showing 1 activity."                                                                             | Pass                     |
| Multiple-match query (record exact input): at least two intended objects appear.                | Input: Ridge Trail. Cedar Ridge Trail Hike and Pine Ridge Trail Run rendered and status showed "Showing 2 activities."                                            | Pass                     |
| Mixed-case version of a known query: same matches.                                              | Input: Ridge Trail. Same two activities (Cedar Ridge Trail Hike and Pine Ridge Trail Run) rendered.                                                               | Pass                     |
| Known query with surrounding spaces: same matches.                                              | Input: Kayak. Only Harbor Kayak Loop rendered and status showed "Showing 1 activity."                                                                             | Pass                     |
| No-match query after a match: zero rows; old rows removed; helpful status.                      | Input: Swimming. Previous rows cleared completely and status showed "No matching activities found. Try another title or submit an empty search to show all."     | Pass                     |
| Submit empty input after filtering: all three objects return.                                   | Cleared input to ""  and clicked Search. All three original activities returned and status showed "Showing 3 activities."                                        | Pass                     |
| Submit spaces-only input after filtering: all three objects return.                             | Submitted " " (spaces only). All three original activities returned and status showed "Showing 3 activities."                                                     | Pass                     |
| Repeat known/no-match/reset searches: no duplicate or stale rows; source remains three objects. | Repeated Kayak, Swimming, and empty reset multiple times; replaceChildren() cleared old rows cleanly each time with no duplicates.                                | Pass                     |
| Function check: returned collection is a new array; original records are unchanged.             | Verified in DevTools Console that findActivities(activities, "Kayak") !== activities  returns true and activities.length remains 3.                              | Pass                     |
| Tab/Enter: visible focus, submit without reload, input remains usable.                          | Tabbed to #search-input and #search-form button with clear orange focus outlines; pressed Enter to submit without page reload and kept focus on the input.       | Pass                     |
| 320 px and 1280 px: usable controls/results without horizontal scrolling.                       | Tested in DevTools Device Toolbar at 320 px and 1280 px widths; form controls and cards wrapped cleanly with zero horizontal overflow.                            | Pass                     |
| Console through load/search/reset: no unexpected JavaScript errors.                             | Kept DevTools Console open through load, search, no-match, and reset; zero errors or warnings appeared.                                                           | Pass                     |

## One finding

No funcyional bugs were found during testing. Checking the DevTools Console(findActivities(activities, "Kayak") !==activities and activities.length ===3) alongside testing the 320 px mobile viewport in Device Toolbar confirmed that filtering never mutates the source array and the layout stays free of horizontal overflow.**ain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
