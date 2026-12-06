# Day 26: test record

**Browser/version:** Microsoft Edge

**Date:** December 5, 2026

**Page/path tested:** day-26/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation                                                                  | Result / repair / retest |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------ |
| Initial page: visible input label and instructions; no unexpected error.               | Heading, Nickname label, input box, and Join button are visible with no errors.     | Pass                     |
| Submit empty input: helpful feedback, no page reload.                                  | Displayed "Please type a nickname first." below the button without reloading.       | Pass                     |
| Submit only spaces: helpful feedback, no page reload.                                  | Displayed "Please type a nickname first." below the button without reloading.       | Pass                     |
| Submit `Sky`: greeting uses `Sky` without surrounding spaces.                      | Displayed "Welcome to the Book Club, Sky!" with extra spaces trimmed.               | Pass                     |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation.                   | Displayed "Welcome to the Book Club, Sky!" as plain text, not bold.                 | Pass                     |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable.    | Blue focus outline appeared when pressing Tab; pressing Enter submitted the form.   | Pass                     |
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | Text and form wrapped cleanly at both 320 px and 1280 px with no horizontal scroll. | Pass                     |
| Console through load/submissions: no unexpected JavaScript errors.                     | Edge DevTools Console showed no issues during load and form submissions.            | Pass                     |

## One finding

No layout or funtional issues were found during testing.
