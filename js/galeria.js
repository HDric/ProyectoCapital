document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".filter-button");
  const cards = document.querySelectorAll(".gallery-card");

  function applyFilter(category) {
    cards.forEach((card) => {
      const matches = category === "todos" || card.dataset.category === category;
      card.hidden = !matches;
    });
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
