// El diseño muestra Menú en móvil; se completa con una interacción nativa.
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("workshop-menu");
function closeMenu() {
  menu.hidden = true;
  toggle.setAttribute("aria-expanded", "false");
}
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  menu.hidden = open;
  toggle.setAttribute("aria-expanded", String(!open));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    toggle.focus();
  }
});
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

// Identificación de la página actual en el pie compartido.
document.querySelectorAll('[data-nav="talleres"]').forEach((link) => {
  link.setAttribute("aria-current", "page");
});
