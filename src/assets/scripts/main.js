// Identifica el enlace de la página abierta en cada menú.
const currentPage = document.body.dataset.page;
document.querySelectorAll("[data-nav]").forEach((link) => {
  if (link.dataset.nav === currentPage) link.setAttribute("aria-current", "page");
});

const toggle = document.querySelector("[data-menu-toggle]");
const menu = document.getElementById(toggle.getAttribute("aria-controls"));
const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("hidden", !open);
}

toggle.addEventListener("click", () => setMenu(!isOpen()));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isOpen()) {
    setMenu(false);
    toggle.focus();
  }
});

// Al cambiar de vista, el menú plegable vuelve a su estado inicial.
window.matchMedia("(min-width: 62rem)").addEventListener("change", () => setMenu(false));
