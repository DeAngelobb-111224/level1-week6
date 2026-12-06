# Day 28: test record

**Browser/version:** Microsoft Edge

**Date:** December 5, 2026

**Page/path tested:** day-28/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation                                                                                     | Result / repair / retest |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------ |
| Object inspection: three records use title/topic strings and numeric minutes.          | Activities contains 3 objects with title (string), topic (string), and minutes(number).                | Passed                   |
| Initial display: exactly three rows, each with title, topic, and labeled duration.     | Page displayed 3 list items showing title, topic, and duration in mins.                                | Pass                     |
| Property read: index `0` object and its `.title` value are distinguished in notes. | Console logged the full activities[0] object separately from the activities[0].title string.           | Pass                     |
| Repeat render: still three rows, no stale/duplicate rows.                              | Calling renderActivities(activities) twice kept 3 rows with no duplicates.                            | Pass                     |
| Render empty array: zero rows and an accurate zero status.                             | ``Calling renderActivities([])  cleared the list to 0 rows and set status to `Showing 0 activities.``` | Pass                     |
| Restore full array: initial three rows return.                                         | Calling renderActivities(activities) restored all 3 rows and showing 3 activities.                    | Pass                     |
| 320 px and 1280 px: all properties readable without horizontal scrolling.              | All activity rows wrapped cleanly at both 320 px and 1280 px with no horizontal scroll.                | Pass                     |
| Console through normal/empty/repeat checks: no unexpected JavaScript errors.           | DevTools Console logged index 0 object/title with zero JavaScript errors.                              | Pass                     |

## One finding

No functional or layout issues were found during testing. Testing renderActivities([]) and re-rendering activities confirmed that .replaceChildren() clears old rows properly and restores the full list cleanly.
