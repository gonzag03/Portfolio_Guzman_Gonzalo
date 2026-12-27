const menuButton = document.querySelector("#menuButton");
const navigationMenu = document.querySelector("#navigationMenu");

// Esta función centraliza el estado para que el botón y el menú siempre coincidan.
function setMenuState(isMenuOpen) {
  navigationMenu.classList.toggle("isOpen", isMenuOpen);
  menuButton.setAttribute("aria-expanded", String(isMenuOpen));
  menuButton.setAttribute(
    "aria-label",
    isMenuOpen ? "Cerrar menú" : "Abrir menú"
  );
}

// El usuario puede abrir o cerrar el menú con el botón.
menuButton.addEventListener("click", () => {
  const isMenuOpen = menuButton.getAttribute("aria-expanded") === "true";
  setMenuState(!isMenuOpen);
});

// Al elegir una sección, se cierra el menú para que el contenido quede visible.
navigationMenu.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    setMenuState(false);
  }
});

// Escape ofrece una salida rápida y accesible desde el teclado.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuState(false);
  }
});

// Si la pantalla pasa a escritorio, se elimina cualquier estado móvil pendiente.
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    setMenuState(false);
  }
});