function setupReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupNavbar() {
  const navbarCollapse = document.getElementById("navbarMaker");
  const collapseInstance = navbarCollapse
    ? bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false })
    : null;

  document.querySelectorAll(".navbar .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992 && navbarCollapse?.classList.contains("show")) {
        collapseInstance?.hide();
      }
    });
  });
}

function setupTopButton() {
  const button = document.getElementById("btnTop");
  if (!button) return;

  const toggleVisibility = () => {
    button.classList.toggle("show", window.scrollY > 420);
  };

  toggleVisibility();
  window.addEventListener("scroll", toggleVisibility, { passive: true });
  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupUtilityActions() {
  const yearNode = document.getElementById("currentYear");
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupReveal();
  setupNavbar();
  setupTopButton();
  setupUtilityActions();
});
