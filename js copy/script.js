const menuBtn = document.getElementById("menu-btn");
const mobileNav = document.getElementById("mobile-nav");

if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", function () {
    const isOpen = mobileNav.classList.toggle("open");
    menuBtn.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
}

const dropdown = document.querySelector(".dropdown");

if (dropdown) {
  const toggle = dropdown.querySelector(".dropdown-toggle");

  function setOpen(isOpen) {
    dropdown.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen);
  }

  dropdown.addEventListener("mouseenter", function () {
    setOpen(true);
  });

  dropdown.addEventListener("mouseleave", function () {
    setOpen(false);
  });

  toggle.addEventListener("click", function () {
    setOpen(!dropdown.classList.contains("open"));
  });

  dropdown.addEventListener("focusout", function (event) {
    if (!dropdown.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setOpen(false);
    }
  });
}

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const form = document.getElementById("contact-form");
const toast = document.getElementById("toast");

if (form && toast) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    toast.classList.add("show");
    form.reset();
    setTimeout(function () {
      toast.classList.remove("show");
    }, 3000);
  });
}
