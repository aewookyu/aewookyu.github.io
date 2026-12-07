document.addEventListener("DOMContentLoaded", function () {
  const themeSelect = document.getElementById("theme-select");
  const validThemes = ["light", "dark", "sepia", "softnight", "paper"];

  let savedTheme = localStorage.getItem("theme") || "light";

  if (!validThemes.includes(savedTheme)) {
    savedTheme = "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    if (themeSelect) {
      themeSelect.value = theme;
    }
  }

  applyTheme(savedTheme);

  if (themeSelect) {
    themeSelect.addEventListener("change", function () {
      applyTheme(this.value);
    });
  }
});
