const robotGallery = document.querySelector("#hardware");
const robotPicker = robotGallery.querySelector(".robot-picker");
const robotCards = robotGallery.querySelectorAll(".robot-task");

robotPicker.addEventListener("click", (event) => {
  const choice = event.target.closest("button[data-target]");
  if (!choice) return;
  for (const card of robotCards) {
    const active = card.id === choice.dataset.target;
    card.dataset.featured = String(active);
    if (!active) card.querySelector("video").pause();
  }
  for (const button of robotPicker.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === choice));
  }
});

// Only one physical recording plays at a time when comparing tasks.
robotGallery.addEventListener("play", (event) => {
  for (const video of robotGallery.querySelectorAll("video")) {
    if (video !== event.target) video.pause();
  }
}, true);

const trialSpeedTemplate = document.querySelector("#trial-speed-control");
for (const video of document.querySelectorAll("#trial-videos video")) {
  const caption = video.closest("figure").querySelector("figcaption");
  const control = trialSpeedTemplate.content.cloneNode(true);
  const speed = control.querySelector("select");
  speed.setAttribute("aria-label", caption.querySelector("h4").textContent + " playback speed");
  speed.addEventListener("change", () => {
    video.playbackRate = Number(speed.value);
  });
  video.addEventListener("ratechange", () => {
    speed.value = String(video.playbackRate);
  });
  caption.append(control);
}

const rolloutPicker = document.querySelector("#demos .rollout-picker");
const rolloutTask = rolloutPicker.querySelector("select");
const rollouts = document.querySelectorAll("#demos [data-rollout]");

function showRollout() {
  for (const rollout of rollouts) {
    rollout.hidden = rollout.dataset.rollout !== rolloutTask.value;
    if (rollout.hidden) {
      for (const video of rollout.querySelectorAll("video")) video.pause();
    }
  }
}

rolloutTask.addEventListener("change", showRollout);
showRollout();
rolloutPicker.hidden = false;
robotPicker.hidden = false;
document.documentElement.classList.add("adapted");

const refinement = document.querySelector("#refinement-video");
const comparison = refinement.querySelector(".camera-comparison");
const camera = refinement.querySelector(".checkpoint-info select");
const film = refinement.querySelector("video");
const reconstructionTask = refinement.querySelector("#reconstruction-task");
const statusLine = refinement.querySelector("[aria-live]");

function setCamera() {
  comparison.dataset.view = camera.value;
}
if (matchMedia("(max-width: 40rem)").matches) camera.value = "overhead";
setCamera();
camera.addEventListener("change", setCamera);
camera.parentElement.hidden = false;

function showCheckpoint(choice, newTask = false) {
  const {step, score} = choice.dataset;
  const iteration = choice.querySelector("small").textContent;
  const label = choice.querySelector("span").textContent;
  const task = reconstructionTask.selectedOptions[0].textContent;
  const prefix = reconstructionTask.value;
  const title = `${iteration} · ${label}` + (score ? ` · Mean SSIM\u00a0${score}` : "");
  statusLine.textContent = title;
  film.setAttribute("aria-label", `${task}, ${title}, real cameras above simulation`);
  // Hold the same moment across stages. Each task has a different timeline.
  const time = newTask ? 0 : film.currentTime;
  const resume = !film.paused;
  film.defaultPlaybackRate = film.playbackRate;
  film.poster = `media/${prefix}-${step}.jpg`;
  film.preload = "auto";
  film.src = `media/${prefix}-${step}.mp4`;
  film.onloadedmetadata = () => { if (time) film.currentTime = time; };
  if (resume) film.play().catch(() => {});
}

function selectReconstruction() {
  for (const element of refinement.querySelectorAll("[data-comparison]")) {
    element.hidden = element.dataset.comparison !== reconstructionTask.value;
  }
}

refinement.addEventListener("click", event => {
  const choice = event.target.closest("button[data-step]");
  if (!choice || choice.getAttribute("aria-pressed") === "true") return;
  for (const button of choice.parentElement.children) {
    button.setAttribute("aria-pressed", String(button === choice));
  }
  showCheckpoint(choice);
});
reconstructionTask.addEventListener("change", () => {
  selectReconstruction();
  showCheckpoint(refinement.querySelector('.checkpoints:not([hidden]) [aria-pressed="true"]'), true);
});
selectReconstruction();
reconstructionTask.parentElement.hidden = false;
