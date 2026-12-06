
const form = document.querySelector("#club-form");
const input = document.querySelector("#reader-name");
const statusText = document.querySelector("#status-text");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const cleanName = input.value.trim();

  if (cleanName === "") {
    statusText.textContent = "Please type a nickname first.";
  } else {
    statusText.textContent = `Welcome to the Book Club, ${cleanName}!`;
  }
});