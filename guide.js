const schedule = document.querySelector(".schedule");
const showcase = document.querySelector(".showcase");
const showStatus = document.querySelector("#show-status");
const showChannel = document.querySelector("#show-channel");
const showTitle = document.querySelector("#show-title");
const showTime = document.querySelector("#show-time");
const showDescription = document.querySelector("#show-description");
const samplePlay = document.querySelector(".sample-play");
const samplePlayer = document.querySelector("#sample-player");
const sampleClose = samplePlayer.querySelector(".sample-close");
const sampleVideo = samplePlayer.querySelector("video");
const sampleError = samplePlayer.querySelector(".sample-error");

samplePlay.hidden = false;

function closeSample() {
  if (samplePlayer.hidden) return;

  sampleVideo.pause();
  sampleVideo.currentTime = 0;
  samplePlayer.hidden = true;
  showcase.hidden = false;
}

samplePlay.addEventListener("click", () => {
  showcase.hidden = true;
  samplePlayer.hidden = false;
  sampleClose.focus();
  // If playback is blocked, the browser's video controls remain available.
  sampleVideo.play().catch(() => {});
});

sampleClose.addEventListener("click", () => {
  closeSample();
  samplePlay.focus();
});

sampleVideo.addEventListener("error", () => {
  sampleError.textContent = "The sample video couldn’t load.";
});

schedule.addEventListener("click", (event) => {
  const program = event.target.closest("button.program");
  if (!program || program.getAttribute("aria-pressed") === "true") return;

  closeSample();
  samplePlay.hidden = !program.hasAttribute("data-sample");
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

const appMenu = document.querySelector(".app-menu");

document.addEventListener("click", (event) => {
  if (!appMenu.contains(event.target)) appMenu.open = false;
});

appMenu.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !appMenu.open) return;

  appMenu.open = false;
  appMenu.querySelector("summary").focus();
});
