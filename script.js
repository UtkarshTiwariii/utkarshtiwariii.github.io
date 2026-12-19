(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  let saved;
  try { saved = localStorage.getItem("portfolio-theme"); } catch (_) {}
  const applyTheme = theme => {
    root.dataset.theme = theme;
    themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    themeButton.querySelector("span").textContent = theme === "dark" ? "☀" : "☾";
  };
  applyTheme(saved === "light" ? "light" : "dark");
  themeButton.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch (_) {}
  });
  const closeMenu = () => { nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); };
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menuButton.focus(); } });
  window.matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);
})();
