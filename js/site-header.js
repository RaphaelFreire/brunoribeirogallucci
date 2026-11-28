document.addEventListener("DOMContentLoaded", () => {
  const siteHeader = document.querySelector(".site-header");
  const menuToggle = siteHeader.querySelector(".menu-toggle");
  const menuLinks = document.getElementById(menuToggle.getAttribute("aria-controls"));
  const compactHeader = window.matchMedia("(max-width: 44rem)");

  function isMenuOpen() {
    return menuToggle.getAttribute("aria-expanded") === "true";
  }

  function setMenuOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  function closeMenuOutside(event) {
    if (isMenuOpen() && !menuToggle.contains(event.target) && !menuLinks.contains(event.target)) {
      setMenuOpen(false);
    }
  }

  menuToggle.addEventListener("click", () => setMenuOpen(!isMenuOpen()));

  menuLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  document.addEventListener("click", closeMenuOutside);
  document.addEventListener("focusin", closeMenuOutside);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  compactHeader.addEventListener("change", () => setMenuOpen(false));
}, { once: true });
