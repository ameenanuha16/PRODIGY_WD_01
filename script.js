const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Change navbar style while scrolling
window.addEventListener("scroll", function () {
    navbar.classList.toggle("scrolled", window.scrollY > 50);

    // Highlight the current section
    let currentSection = "home";

    document.querySelectorAll("section[id]").forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
});

// Change style when hovering over menu items
navLinks.forEach(link => {
    link.addEventListener("mouseenter", function () {
        this.style.transform = "translateY(-3px)";
    });

    link.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0)";
    });
});

// Mobile menu
menuToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after clicking a link
navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navMenu.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});
// Contact form demonstration

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const status = document.getElementById("formStatus");

    status.textContent =
        "Thank you, " + name + "! Your message has been recorded in this demo.";

    contactForm.reset();
});