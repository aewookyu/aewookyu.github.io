
document.addEventListener("DOMContentLoaded", function () {
  const progressBar = document.querySelector(".reading-progress");
  const progressFill = document.querySelector(".reading-progress-fill");

  if (!progressBar || !progressFill) return;

  function updateProgress() {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    let progress = 0;

    if (scrollableHeight > 0) {
      progress = (window.scrollY / scrollableHeight) * 100;
    }

    progress = Math.min(100, Math.max(0, progress));

    progressFill.style.width = progress + "%";
    progressBar.setAttribute("aria-valuenow", Math.round(progress));
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  window.addEventListener("load", updateProgress);

  updateProgress();
});
