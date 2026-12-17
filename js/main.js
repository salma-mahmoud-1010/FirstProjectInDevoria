
/* ========================================
   Techora - Main JavaScript
======================================== */


/* ========================================
   1. Select Elements
======================================== */

let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

let navCart = document.getElementById("navCart");
let navSearch = document.getElementById("navSearch");

let productCards = document.querySelectorAll(".featured-card");
let categoryItems = document.querySelectorAll(".category-item");
let addCartButtons = document.querySelectorAll(".featured-add-cart");

let newsletterForm = document.getElementById("newsletterForm");


/* ========================================
   2. Toast Message
======================================== */

function showToast(message) {

    let oldToast = document.querySelector(".toast-message");

    if (oldToast) {
        oldToast.remove();
    }

    let toast = document.createElement("div");

    toast.className = "toast-message";
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(function () {
        toast.remove();
    }, 2500);

}


/* ========================================
   3. Mobile Menu
======================================== */

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    let isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    let menuIcon = menuToggle.querySelector("span");

    menuIcon.textContent = isOpen ? "close" : "menu";

});


// Close menu when clicking outside

document.addEventListener("click", function (event) {

    let clickedInsideMenu = navLinks.contains(event.target);
    let clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.querySelector("span").textContent = "menu";

    }

});


// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.querySelector("span").textContent = "menu";

    });

});


/* ========================================
   4. Shopping Cart
======================================== */

// Get saved cart from localStorage

let cart = JSON.parse(localStorage.getItem("techoraCart")) || [];


// Create cart counter

let cartCounter = document.createElement("span");

cartCounter.className = "cart-counter";

navCart.appendChild(cartCounter);


// Update cart counter

function updateCartCounter() {

    let totalItems = cart.reduce(function (total, item) {

        return total + item.quantity;

    }, 0);

    cartCounter.textContent = totalItems;

    cartCounter.style.display = totalItems > 0 ? "flex" : "none";

}


// Save cart

function saveCart() {

    localStorage.setItem("techoraCart", JSON.stringify(cart));

    updateCartCounter();

}


// Add product to cart

addCartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let productCard = button.closest(".featured-card");

        let productName = productCard.querySelector("h3").textContent;

        let productPrice = productCard.querySelector(".featured-info strong").textContent;

        let productImage = productCard.querySelector("img").src;

        let existingProduct = cart.find(function (item) {

            return item.name === productName;

        });


        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({

                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1

            });

        }


        saveCart();

        showToast(productName + " added to cart!");

    });

});


// Show cart contents

function showCart() {

    if (cart.length === 0) {

        showToast("Your cart is empty!");

        return;

    }

    let cartDetails = cart.map(function (item) {

        return item.name + " x " + item.quantity + " - " + item.price;

    }).join("\n");


    let totalProducts = cart.reduce(function (total, item) {

        return total + item.quantity;

    }, 0);


    alert(
        "Your Shopping Cart\n\n" +
        cartDetails +
        "\n\nTotal Products: " + totalProducts
    );

}


// Open cart

navCart.addEventListener("click", showCart);


// Initial cart counter

updateCartCounter();


/* ========================================
   5. Category Filtering
======================================== */

function filterProducts(category) {

    productCards.forEach(function (card) {

        let productCategory = card.querySelector(".featured-category").textContent.trim();

        if (category === "All" || productCategory === category) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });


    // Scroll to products section

    document.querySelector(".featured-products").scrollIntoView({

        behavior: "smooth"

    });

}


// Category images

categoryItems.forEach(function (item) {

    item.addEventListener("click", function (event) {

        event.preventDefault();

        let categoryName = item.querySelector("h3").textContent.trim();

        filterProducts(categoryName);

    });

});


// Navigation category links

document.getElementById("navWatches").addEventListener("click", function (event) {

    event.preventDefault();

    filterProducts("Watches");

});


document.getElementById("navAudio").addEventListener("click", function (event) {

    event.preventDefault();

    filterProducts("Audio");

});


// Shop all products

document.getElementById("navShop").addEventListener("click", function (event) {

    event.preventDefault();

    filterProducts("All");

});


/* ========================================
   6. View All Products
======================================== */

document.querySelector(".featured-view-all").addEventListener("click", function (event) {

    event.preventDefault();

    filterProducts("All");

});


/* ========================================
   7. Search Products
======================================== */

navSearch.addEventListener("click", function () {

    let searchValue = prompt("Search for a product:");

    if (searchValue === null) {
        return;
    }

    searchValue = searchValue.trim().toLowerCase();

    if (searchValue === "") {

        showToast("Please enter a product name.");

        return;

    }


    let foundProducts = 0;

    productCards.forEach(function (card) {

        let productName = card.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {

            card.style.display = "";

            foundProducts++;

        } else {

            card.style.display = "none";

        }

    });


    document.querySelector(".featured-products").scrollIntoView({

        behavior: "smooth"

    });


    if (foundProducts === 0) {

        showToast("No products found!");

    }

});


/* ========================================
   8. View Product
======================================== */

let viewButtons = document.querySelectorAll(".featured-view-product");

viewButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        let productCard = button.closest(".featured-card");

        let productName = productCard.querySelector("h3").textContent;

        let productPrice = productCard.querySelector(".featured-info strong").textContent;

        let productRating = productCard.querySelector(".featured-rating").textContent.trim();

        alert(
            "Product Details\n\n" +
            "Name: " + productName + "\n" +
            "Price: " + productPrice + "\n" +
            "Rating: " + productRating
        );

    });

});


/* ========================================
   9. Hero & Promotional Buttons
======================================== */

// Hero Shop Now

document.querySelector(".btn-primary").addEventListener("click", function (event) {

    event.preventDefault();

    filterProducts("All");

});


// Hero Explore Watches

document.querySelector(".btn-secondary").addEventListener("click", function (event) {

    event.preventDefault();

    filterProducts("Watches");

});


// Promotional buttons

document.querySelector(".watch-promo .promo-btn").addEventListener("click", function (event) {

    event.preventDefault();

    filterProducts("Watches");

});


document.querySelector(".audio-promo .promo-btn").addEventListener("click", function (event) {

    event.preventDefault();

    filterProducts("Audio");

});


// Sale button

document.querySelector(".sale-btn").addEventListener("click", function (event) {

    event.preventDefault();

    filterProducts("All");

});


/* ========================================
   10. Newsletter
======================================== */

newsletterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let emailInput = newsletterForm.querySelector("input");

    let email = emailInput.value.trim();


    if (email === "") {

        showToast("Please enter your email.");

        return;

    }


    showToast("Thanks for subscribing!");

    newsletterForm.reset();

});


/* ========================================
   11. Smooth Navigation
======================================== */

// Home navigation

document.getElementById("navHome").addEventListener("click", function (event) {

    event.preventDefault();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// Logo click

document.getElementById("navLogo").addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ========================================
   12. Initial Setup
======================================== */

showToast("Welcome to Techora!");
