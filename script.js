document.addEventListener("DOMContentLoaded", function () {
  // Display the current year in the footer.
  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // Mobile navigation menu.
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "✕" : "☰";
    });
  }

  // Print the resume or save it as a PDF using the browser print dialog.
  const printButton = document.getElementById("print-resume");
  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }
});
