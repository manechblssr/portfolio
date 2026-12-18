const html = document.documentElement;
html.dataset.bsTheme = localStorage.getItem("theme") || "light";

document.addEventListener("DOMContentLoaded", () => {
  const bouton = document.getElementById("bouton-theme");
  const icone = bouton.querySelector("i");
  icone.className = html.dataset.bsTheme === "dark" ? "bi bi-sun" : "bi bi-moon";

  bouton.addEventListener("click", () => {
    const theme = html.dataset.bsTheme === "dark" ? "light" : "dark";
    html.dataset.bsTheme = theme;
    localStorage.setItem("theme", theme);
    icone.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon";
  });
});
