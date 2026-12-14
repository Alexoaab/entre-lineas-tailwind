// El HTML conserva los identificadores de navegación, sin depender de Bootstrap.
const currentPage = document.body.dataset.page;
document.querySelectorAll("[data-nav]").forEach((link) => {
  if (link.dataset.nav === currentPage) link.setAttribute("aria-current", "page");
});

// Conserva el menú móvil con JavaScript nativo.
const toggle = document.querySelector("[data-menu-toggle]");
const menu = document.getElementById("menu-principal");
toggle.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  menu.classList.toggle("hidden", expanded);
});
