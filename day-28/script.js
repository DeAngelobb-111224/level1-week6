const activities = [
  { title: "Morning Reading Sprint", topic: "Fantasy Novels", minutes: 30 },
  { title: "Character Sketch Workshop", topic: "Creative Writing", minutes: 45 },
  { title: "Mystery Chapter Discussion", topic: "Book Club", minutes: 60 }
];

console.log("Object at index 0:", activities[0]);
console.log("Title at index 0:", activities[0].title);

const activityList = document.querySelector("#activity-list");
const statusCount = document.querySelector("#status-count");

function renderActivities(items) {
  activityList.replaceChildren();

  for (const activity of items) {
    const li = document.createElement("li");
    li.textContent = `${activity.title} — Topic: ${activity.topic} (${activity.minutes} mins)`;
    activityList.append(li);
  }

  statusCount.textContent = `Showing ${items.length} activities.`;
}

// Initial render
renderActivities(activities);

// Test repeat render and empty array, then restore full list
renderActivities(activities);
renderActivities([]);
renderActivities(activities);
