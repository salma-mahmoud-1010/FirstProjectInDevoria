
// Select Elements
let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

// Toggle Mobile Menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    let isOpen = navLinks.classList.contains("show");

    // Update Accessibility State
    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change Menu Icon
    let icon = menuToggle.querySelector(".material-symbols-outlined");

    icon.textContent = isOpen ? "close" : "menu";

});

// Close Menu After Clicking a Link
let navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.querySelector(".material-symbols-outlined")
            .textContent = "menu";

    });

});
