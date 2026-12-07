
document.addEventListener("DOMContentLoaded", function () {
  const scrollBtn = document.getElementById("scroll-toggle");
  const chapter = document.querySelector(".chapter-content");

  if (!scrollBtn || !chapter) return;

  function updateButton() {
    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;

    const chapterBottom =
      chapter.getBoundingClientRect().bottom + window.scrollY;

    if (scrollPosition < 150) {
      scrollBtn.style.opacity = "0";
      scrollBtn.style.pointerEvents = "none";
    } else {
      scrollBtn.style.opacity = "0.85";
      scrollBtn.style.pointerEvents = "auto";
    }

    if (scrollPosition + windowHeight >= chapterBottom - 100) {
      scrollBtn.textContent = "↑";
      scrollBtn.dataset.direction = "up";
      scrollBtn.setAttribute("aria-label", "Scroll to top");
    } else {
      scrollBtn.textContent = "↓";
      scrollBtn.dataset.direction = "down";
      scrollBtn.setAttribute("aria-label", "Scroll to chapter bottom");
    }
  }

  scrollBtn.addEventListener("click", function () {
    if (scrollBtn.dataset.direction === "up") {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    } else {
      const chapterBottom =
        chapter.getBoundingClientRect().bottom + window.scrollY;

      window.scrollTo({
        top: chapterBottom,
        behavior: "smooth"
      });
    }
  });

  window.addEventListener("scroll", updateButton, { passive: true });
  window.addEventListener("resize", updateButton);
  window.addEventListener("load", updateButton);

  updateButton();
});
