const workshops = [
  {
    title: "Retro Console Soldering Basics",
    topic: "Hardware",
    minutes: 90
  },
  {
    title: "Arcade Cabinet Screen Repair",
    topic: "Display",
    minutes: 120
  },
  {
    title: "Cartridge Battery Repair Lab",
    topic: "Hardware",
    minutes: 60
  }
];

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const statusMessage = document.querySelector("#status-message");
const resultsContainer = document.querySelector("#results-container");

function findWorkshops(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const item of items) {
    if (normalizedQuery === "" || item.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(item);
    }
  }

  return matches;
}

function renderWorkshops(collection) {
  resultsContainer.replaceChildren();

  if (collection.length === 0) {
    statusMessage.textContent = "No workshops matched your search. Try a different title or submit an empty search to view all.";
    return;
  }

  statusMessage.textContent = `Showing ${collection.length} of ${workshops.length} workshops.`;

  for (const workshop of collection) {
    const card = document.createElement("article");
    card.className = "workshop-card";

    const titleEl = document.createElement("h2");
    titleEl.textContent = workshop.title;

    const topicEl = document.createElement("p");
    topicEl.textContent = `Topic: ${workshop.topic}`;

    const durationEl = document.createElement("p");
    durationEl.textContent = `Duration: ${workshop.minutes} minutes`;

    card.append(titleEl, topicEl, durationEl);
    resultsContainer.append(card);
  }
}

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const currentQuery = searchInput.value;
  const filteredWorkshops = findWorkshops(workshops, currentQuery);
  renderWorkshops(filteredWorkshops);
});

// Initial render on page load
renderWorkshops(workshops);

