const DESKTOP_IMG_MEDIA = "(pointer: fine)";
const IMG_MODE_KEY = "userImageMode";

function imageSourceMedia(mode = effectiveImageMode()) {
  return mode === "mobile" ? "not all" : DESKTOP_IMG_MEDIA;
}

function applyImageMode(mode = effectiveImageMode()) {
  const media = imageSourceMedia(mode);

  document.body.setAttribute("data-image-mode", mode);

  document.querySelectorAll("picture > source[media]").forEach((source) => {
    if (source.media !== media) source.media = media;
  });

  document.querySelectorAll('[onclick*="toggleSpeed"]').forEach((button) => {
    button.classList.toggle("active", mode === "mobile");
  });
}

function getSystemImageMode() {
  return "auto";
}

function effectiveImageMode() {
  const saved = localStorage.getItem(IMG_MODE_KEY);
  if (saved) return saved;
  return getSystemImageMode();
}

function toggleSpeed() {
  const next = effectiveImageMode() === "mobile" ? "auto" : "mobile";
  applyImageMode(next);
  localStorage.setItem(IMG_MODE_KEY, next);
}

(function () {
  const saved = localStorage.getItem(IMG_MODE_KEY);

  if (saved) {
    applyImageMode(saved);
  } else {
    applyImageMode(getSystemImageMode());
  }
})();