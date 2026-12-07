document.addEventListener("DOMContentLoaded", function () {
  const chapterList = document.getElementById("project-chapter-list");
  const searchInput = document.getElementById("toc-search");
  const resultsText = document.getElementById("toc-results");

  const previousButtons = document.querySelectorAll(".toc-prev");
  const nextButtons = document.querySelectorAll(".toc-next");
  const pageInfos = document.querySelectorAll(".toc-page-info");

  if (
    !chapterList ||
    !searchInput ||
    !resultsText ||
    !previousButtons.length ||
    !nextButtons.length ||
    !pageInfos.length
  ) {
    return;
  }

  const chapters = Array.from(
    chapterList.querySelectorAll("[data-toc-item]")
  );

  const chaptersPerPage = 30;

  let currentPage = 1;
  let filteredChapters = chapters;

  function renderTOC() {
    const totalChapters = filteredChapters.length;

    const totalPages = Math.max(
      1,
      Math.ceil(totalChapters / chaptersPerPage)
    );

    currentPage = Math.min(currentPage, totalPages);

    const startIndex = (currentPage - 1) * chaptersPerPage;
    const endIndex = startIndex + chaptersPerPage;

    const visibleChapters = new Set(
      filteredChapters.slice(startIndex, endIndex)
    );

    // Show and hide chapters
    chapters.forEach(function (chapter) {
      chapter.hidden = !visibleChapters.has(chapter);
    });

    // Update search results counter
    if (totalChapters === 0) {
      resultsText.textContent = "No chapters found.";
    } else {
      const firstResult = startIndex + 1;
      const lastResult = Math.min(endIndex, totalChapters);

      resultsText.textContent =
        `Showing ${firstResult}–${lastResult} of ${totalChapters} chapters`;
    }

    // Synchronise BOTH pagination bars
    pageInfos.forEach(function (pageInfo) {
      pageInfo.textContent =
        `Page ${currentPage} of ${totalPages}`;
    });

    previousButtons.forEach(function (button) {
      button.disabled = currentPage <= 1;
    });

    nextButtons.forEach(function (button) {
      button.disabled = currentPage >= totalPages;
    });
  }

  // Chapter search
  searchInput.addEventListener("input", function () {
    const query = this.value.trim().toLowerCase();

    filteredChapters = chapters.filter(function (chapter) {
      return chapter.textContent.toLowerCase().includes(query);
    });

    currentPage = 1;
    renderTOC();
  });

  // Previous buttons (top and bottom)
  previousButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      if (currentPage > 1) {
        currentPage--;
        renderTOC();
      }
    });
  });

  // Next buttons (top and bottom)
  nextButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const totalPages = Math.ceil(
        filteredChapters.length / chaptersPerPage
      );

      if (currentPage < totalPages) {
        currentPage++;
        renderTOC();
      }
    });
  });

  // Initial render
  renderTOC();
});
