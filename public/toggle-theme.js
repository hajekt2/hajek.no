// Dark is the Panorama default. Keep an explicit reading preference for 24 hours.
(() => {
  const savedAt = Number(localStorage.getItem("themeSetTimestamp"));
  const useLight = localStorage.getItem("theme") === "light" && Date.now() - savedAt < 86400000;
  let theme = useLight ? "light" : "dark";

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.content = theme === "light" ? "#ffffff" : "#000000";
  }

  applyTheme();
  document.addEventListener("astro:after-swap", applyTheme);
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#theme-btn")) return;
    theme = theme === "light" ? "dark" : "light";
    applyTheme();
    localStorage.setItem("theme", theme);
    localStorage.setItem("themeSetTimestamp", Date.now().toString());
  });
})();
