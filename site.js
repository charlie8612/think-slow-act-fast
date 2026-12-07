const teaser = document.querySelector("#teaser-film");
const teaserPicker = document.querySelector(".teaser-picker");
const player = document.querySelector("#demo-film");
const heading = document.querySelector("#demo-heading");
const description = document.querySelector("#demo-description");
const inspect = document.querySelector("#inspect");
const taskLinks = document.querySelectorAll("[data-demo]");
const cameraPicker = document.querySelector(".camera-picker");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const demos = {
  "rolling-ball": {
    title: "Intercepting a rolling ball",
    description: "The gripper meets the green ball as it rolls across the table, closes around it, and lifts it.",
    event: "Inspect contact",
    time: 1.3545
  },
  "basket-catch": {
    title: "Catching a bouncing ball",
    description: "The arm moves a red basket under the bouncing ball. The wrist camera shows the ball entering the basket.",
    event: "Inspect basket entry",
    time: 0.9884
  },
  "cube-toss": {
    title: "Tossing a cube into a moving basket",
    description: "The arm releases a blue cube into a black basket traveling around the tabletop. Watch the release from the wrist camera.",
    event: "Inspect release",
    time: 1.2622
  }
};

let selection = "rolling-ball";

function showEvent() {
  // The seek becomes available once the browser has read this clip's metadata.
  inspect.hidden = player.readyState < HTMLMediaElement.HAVE_METADATA;
  const demo = demos[selection];
  inspect.textContent = demo.event + " · " + demo.time.toFixed(2) + " s";
}

for (const link of taskLinks) {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const slug = link.dataset.demo;
    if (slug === selection) return;
    selection = slug;
    const demo = demos[slug];
    for (const item of taskLinks) {
      const selected = item === link;
      item.classList.toggle("active", selected);
      if (selected) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    }
    heading.textContent = demo.title;
    description.textContent = demo.description;
    player.setAttribute("aria-label", demo.title + " in simulation");
    player.poster = "media/" + slug + ".jpg";
    inspect.hidden = true;
    player.src = link.href;
    player.load();
    if (!reducedMotion.matches) player.play().catch(() => {});
  });
}

player.addEventListener("loadedmetadata", showEvent);
inspect.addEventListener("click", () => {
  player.pause();
  player.currentTime = demos[selection].time;
});

cameraPicker.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-camera]");
  if (!button) return;
  player.dataset.camera = button.dataset.camera;
  for (const option of cameraPicker.querySelectorAll("button")) {
    option.setAttribute("aria-pressed", String(option === button));
  }
});

teaserPicker.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-panel]");
  if (!button) return;
  teaser.dataset.panel = button.dataset.panel;
  for (const option of teaserPicker.querySelectorAll("button")) {
    option.setAttribute("aria-pressed", String(option === button));
  }
});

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

robotGallery.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-recording]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const card = link.closest(".robot-task");
  const video = card.querySelector("video");
  if (video.src !== link.href) {
    video.poster = link.href.replace(/\.mp4$/, ".jpg");
    video.src = link.href;
    for (const other of card.querySelectorAll("[data-recording]")) {
      if (other === link) other.setAttribute("aria-current", "true");
      else other.removeAttribute("aria-current");
    }
  }
  video.play().catch(() => {});
});

// Only one physical recording plays at a time when comparing tasks.
robotGallery.addEventListener("play", (event) => {
  for (const video of robotGallery.querySelectorAll("video")) {
    if (video !== event.target) video.pause();
  }
}, true);

robotPicker.hidden = false;
document.documentElement.classList.add("adapted");
teaserPicker.hidden = false;
cameraPicker.hidden = false;
showEvent();
if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      observer.disconnect();
      teaser.play().catch(() => {});
    }
  }, { threshold: 0.5 });
  observer.observe(teaser);
}
