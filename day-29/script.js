const activities = [
  {
    title: "Cedar Ridge Trail Hike",
    topic: "Hiking",
    minutes: 90
  },
  {
    title: "Harbor Kayak Loop",
    topic: "Water Sports",
    minutes: 60
  },
  {
    title: "Pine Ridge Trail Run",
    topic: "Running",
    minutes: 45
  }
];

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const statusMessage = document.getElementById("status-message");
const resultsList = document.getElementById("results-list");

function findActivities(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const item of items) {
    const normalizedTitle = item.title.toLowerCase();
    if (normalizedTitle.includes(normalizedQuery)) {
      matches.push(item);
    }
  }

  return matches;
}

function renderActivities(items) {
  resultsList.replaceChildren();

  if (items.length === 0) {
    statusMessage.textContent = "No matching activities found. Try another title or submit an empty search to show all.";
    return;
  }

  for (const activity of items) {
    const listItem = document.createElement("li");
    listItem.className = "activity-card";

    const heading = document.createElement("h2");
    heading.textContent = activity.title;

    const details = document.createElement("p");
    details.textContent = `Topic: ${activity.topic} • Duration: ${activity.minutes} minutes`;

    listItem.append(heading, details);
    resultsList.append(listItem);
  }

  const label = items.length === 1 ? "activity" : "activities";
  statusMessage.textContent = `Showing ${items.length} ${label}.`;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const rawQuery = searchInput.value;
  const matchingActivities = findActivities(activities, rawQuery);
  renderActivities(matchingActivities);
  searchInput.focus();
});

renderActivities(activities);
