(function () {
  const windowEl = document.querySelector(".window");
  if (!windowEl) return;

  const ASPECTS = ["ar16x9", "ar4x3", "ar21x9"];
  const DEFAULT_ASPECT = "ar4x3";

  function getButtonAspect(btn) {
    if (btn.dataset.aspect) return btn.dataset.aspect;
    const match = (btn.getAttribute("onclick") || "").match(
      /setAspect\(\s*['"]([^'"]+)['"]/
    );
    return match ? match[1] : null;
  }

  function updateButtons(aspectClass) {
    document
      .querySelectorAll("[data-aspect], [onclick*='setAspect']")
      .forEach((btn) => {
        btn.classList.toggle("active", getButtonAspect(btn) === aspectClass);
      });
  }

  window.setAspect = function (aspectClass) {
    if (!ASPECTS.includes(aspectClass)) aspectClass = DEFAULT_ASPECT;
    windowEl.classList.remove(...ASPECTS);
    windowEl.classList.add(aspectClass);
    localStorage.setItem("windowAspectRatio", aspectClass);
    updateButtons(aspectClass);
  };

  const savedAspect = localStorage.getItem("windowAspectRatio");

  setAspect(ASPECTS.includes(savedAspect) ? savedAspect : DEFAULT_ASPECT);
})();