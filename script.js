(() => {
  const root = document.documentElement;
  const button = document.querySelector(".theme-toggle");
  let saved;
  try { saved = localStorage.getItem("portfolio-theme"); } catch (_) {}
  const apply = theme => {
    root.dataset.theme = theme;
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    button.querySelector("span").textContent = theme === "dark" ? "Light" : "Dark";
  };
  apply(saved === "light" ? "light" : "dark");
  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("portfolio-theme", next); } catch (_) {}
  });
})();
