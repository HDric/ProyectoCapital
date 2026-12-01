document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#main-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      const label = menuButton.querySelector(".sr-only");
      if (label) label.textContent = isOpen ? "Cerrar menú" : "Abrir menú";
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation.classList.contains("open")) {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        const label = menuButton.querySelector(".sr-only");
        if (label) label.textContent = "Abrir menú";
        menuButton.focus();
      }
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        const label = menuButton.querySelector(".sr-only");
        if (label) label.textContent = "Abrir menú";
        menuButton.focus();
      });
    });
  }

  const yearElement = document.querySelector("#year");
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());
});
