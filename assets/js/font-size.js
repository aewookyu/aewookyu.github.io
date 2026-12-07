
document.addEventListener("DOMContentLoaded", function () {
  const root = document.documentElement;
  const increaseBtn = document.getElementById("increase-font");
  const decreaseBtn = document.getElementById("decrease-font");

  // Stop if this is not a chapter page.
  if (!increaseBtn || !decreaseBtn) return;

  const MIN_SIZE = 14;
  const MAX_SIZE = 30;
  const STEP = 2;

  let savedSize = parseInt(localStorage.getItem("fontSize"), 10);

  if (!Number.isFinite(savedSize)) {
    savedSize = 18;
  }

  let currentSize = Math.min(MAX_SIZE, Math.max(MIN_SIZE, savedSize));

  function updateFontSize() {
    root.style.setProperty("--base-font-size", currentSize + "px");
    localStorage.setItem("fontSize", currentSize);

    decreaseBtn.disabled = currentSize <= MIN_SIZE;
    increaseBtn.disabled = currentSize >= MAX_SIZE;
  }

  increaseBtn.addEventListener("click", function () {
    currentSize = Math.min(MAX_SIZE, currentSize + STEP);
    updateFontSize();
  });

  decreaseBtn.addEventListener("click", function () {
    currentSize = Math.max(MIN_SIZE, currentSize - STEP);
    updateFontSize();
  });

  updateFontSize();
});
