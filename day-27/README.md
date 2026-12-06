# Day 27: Render an array of fictional titles

**Class:** Tuesday, December 1, 2026

**Assignment:** Part of Assignment 1; this day earns up to 1 of its 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

## Files and run instructions

From the repository root, edit `daily-exercises/day-27/index.html`, `style.css`, and `script.js`. This README and `TESTS.md` stay beside those files. Save everything. Open this folder's `index.html` in a browser from Finder/File Explorer, or follow [the exercise navigation](../index.html). Refresh after edits and use the browser Console. Do not run the DOM script with Node.

## Build it step by step

1. Edit `index.html` to add a meaningful heading, short introduction, empty list, and polite count/status paragraph with useful IDs. Keep this folder's external CSS and deferred script links.
2. In `script.js`, declare three fictional activity titles in an array. Read `.length` and the title at index `0`; show them in labeled Console output or status text so you can record real observations.
3. `.push()` one fourth fictional title onto the array and read `.length` again. Keep the push outside the render function so rendering does not grow the data.
4. Define `renderTitles(items)`. Clear the list first with `.replaceChildren()`, then use `for...of`, `document.createElement`, `.textContent`, and `.append()` for each list item. Update the visible count from `items.length`. Do not use `innerHTML`.
5. Render the array. Call the function again with the same array as a deliberate test: four rows must stay four. Remove unnecessary debugging after recording it.
6. Save, open this day's `index.html` in a browser, complete `TESTS.md`, repair/retest, then commit/push and inspect GitHub.

## Explain your own work

- Your starting three titles: "The Clockwork Garden", Echoes of Starlight", and Midnight at Harbor View".
- Observed starting `.length` and index `0` value: Starting .length was 3 and titles[0] was "The Clockwork Garden".
- Fourth title added with `.push()` and observed new length: Added "Whispers in the Library" with titles.push(), and the new .length was 4.
- Explain how an array string becomes a DOM list item: Inside renderTitles, a for ...of loop creates a < with document.createElement("li"), sets li.textContent=title, and adds it to #title-list using listElement.append(li).
- Explain why the clear operation is before the loop: Placing listElement.replaceChildren() before the loop empties any existing < elements once per render; if it were inside the loop, it would erase each item right after adding it.
- Repeat-render observation and any issue/repair: Calling renderTitles(titles)twice kept exactly 4 rows on screen with no duplicates, and no issues or repairs were needed.

## Ready for review

- [X] Required behavior works in this day's own page.
- [X] [TESTS.md](TESTS.md) contains actual observations, not prefilled claims.
- [X] These explanations match your own element/function names and data.
- [X] Intended changes are committed, pushed, and visible in your public repository.

[Back to root README](../../README.md). Submit only the root public repository URL to Moodle Assignment 1; do not submit a day-folder or live URL. Submit the same root URL separately to Assignment 2. See the complete assignment in the Week 6 student pack for the rubric.
