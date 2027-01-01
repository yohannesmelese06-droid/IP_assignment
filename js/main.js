/* Mobile menu and FAQ. Nothing moves while scrolling. */
const menuToggle = document.getElementById("menuToggle");
menuToggle.addEventListener("click", () => {
  const open = document.getElementById("navMenu").classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});

// Close the menu after choosing a link
document.getElementById("navMenu").addEventListener("click", event => {
  if (!event.target.closest("a")) return;
  event.currentTarget.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
});

document.querySelectorAll(".faq button").forEach(button => {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", open);
    document.getElementById(button.getAttribute("aria-controls")).classList.toggle("open", open);
  });
});
