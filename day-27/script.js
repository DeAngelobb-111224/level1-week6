const titles = [
  "The Clockwork Garden",
  "Echoes of Starlight",
  "Midnight at Harbor View"
];

console.log("Starting length:", titles.length);
console.log("First title (index 0):", titles[0]);

titles.push("Whispers in the Library");
console.log("Length after push:", titles.length);

const listElement = document.querySelector("#title-list");
const statusText = document.querySelector("#status-text");

function renderTitles(items) {
  listElement.replaceChildren();

  for (const title of items) {
    const li = document.createElement("li");
    li.textContent = title;
    listElement.append(li);
  }

  statusText.textContent = `Showing ${items.length} titles (First title: ${items[0]}).`;
}

renderTitles(titles);
renderTitles(titles);
