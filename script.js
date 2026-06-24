document.querySelectorAll("[data-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.toggle);
    if (!target) return;

    const isOpen = target.classList.toggle("is-open");
    button.classList.toggle("is-open", isOpen);
  });
});
