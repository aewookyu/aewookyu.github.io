document.addEventListener("DOMContentLoaded", function () {
  const chapterList = document.getElementById("project-chapter-list");
  const searchInput = document.getElementById("toc-search");
  const resultsText = document.getElementById("toc-results");
  const previousButton = document.getElementById("toc-prev");
  const nextButton = document.getElementById("toc-next");
  const pageInfo = document.getElementById("toc-page-info");

  if (
    !chapterList ||
    !searchInput ||
    !resultsText ||
    !previousButton ||
    !nextButton ||
    !pageInfo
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

    chapters.forEach(function (chapter) {
      chapter.hidden = !visibleChapters.has(chapter);
    });

    if (totalChapters === 0) {
      resultsText.textContent = "No chapters found.";
    } else {
      const firstResult = startIndex + 1;
      const lastResult = Math.min(endIndex, totalChapters);

      resultsText.textContent =
        `Showing ${firstResult}–${lastResult} of ${totalChapters} chapters`;
    }

    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

    previousButton.disabled = currentPage <= 1;
    nextButton.disabled = currentPage >= totalPages;
  }

  searchInput.addEventListener("input", function () {
    const query = this.value.trim().toLowerCase();

    filteredChapters = chapters.filter(function (chapter) {
      return chapter.textContent.toLowerCase().includes(query);
    });

    currentPage = 1;
    renderTOC();
  });

  previousButton.addEventListener("click", function () {
    if (currentPage > 1) {
      currentPage--;
      renderTOC();
    }
  });

  nextButton.addEventListener("click", function () {
    const totalPages = Math.ceil(
      filteredChapters.length / chaptersPerPage
    );

    if (currentPage < totalPages) {
      currentPage++;
      renderTOC();
    }
  });

  renderTOC();
});
