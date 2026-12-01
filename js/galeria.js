document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".filter-button");
  const cards = document.querySelectorAll(".gallery-card");
  const status = document.querySelector("#gallery-status");

  function applyFilter(category) {
    let visibleCount = 0;
    cards.forEach((card) => {
      const matches = category === "todos" || card.dataset.category === category;
      card.hidden = !matches;
      if (matches) visibleCount++;
    });
    if (status) {
      const filterLabel = category === "todos"
        ? "todos los lugares"
        : `la categoría ${category}`;
      status.textContent = `Mostrando ${visibleCount} imágenes de ${filterLabel}.`;
    }
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      applyFilter(button.dataset.filter);
    });
  });
});
