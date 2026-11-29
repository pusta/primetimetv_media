const schedule = document.querySelector(".schedule");
const showcase = document.querySelector(".showcase");
const showStatus = document.querySelector("#show-status");
const showChannel = document.querySelector("#show-channel");
const showTitle = document.querySelector("#show-title");
const showTime = document.querySelector("#show-time");
const showDescription = document.querySelector("#show-description");

schedule.addEventListener("click", (event) => {
  const program = event.target.closest("button.program");
  if (!program || program.getAttribute("aria-pressed") === "true") return;

  schedule.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
  program.setAttribute("aria-pressed", "true");

  const row = program.closest(".schedule-row");
  showcase.dataset.theme = row.dataset.theme;
  showcase.dataset.art = program.dataset.art ?? "";
  showStatus.textContent = program.classList.contains("current") ? "On now" : "Up next";
  showChannel.textContent = row.dataset.channel;
  showTitle.textContent = program.textContent;
  showTime.textContent = program.dataset.time;
  showDescription.textContent = program.dataset.description;
});
