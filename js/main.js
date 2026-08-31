document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
    });
  }

  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  var contactForm = document.querySelector("#contact-form");
  var subject = document.querySelector("#asunto");
  var product = new URLSearchParams(window.location.search).get("producto");
  if (contactForm && subject && product) {
    subject.value = "Información sobre " + product;
    subject.focus();
  }
});
