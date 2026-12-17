/* ========================================
   Techora - Main JavaScript
======================================== */


/* ========================================
   START: 1. Select Elements
======================================== */

let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

let navCart = document.getElementById("navCart");
let navSearch = document.getElementById("navSearch");

let productCards = document.querySelectorAll(".featured-card");
let categoryItems = document.querySelectorAll(".category-item");
let addCartButtons = document.querySelectorAll(".featured-add-cart");

let newsletterForm = document.getElementById("newsletterForm");

let searchInput = document.getElementById("searchInput");
let priceRange = document.getElementById("priceRange");
let priceValue = document.getElementById("priceValue");

let sortSelect = document.getElementById("sortSelect");
let productsGrid = document.getElementById("productsGrid");
let productsCount = document.getElementById("productsCount");

let emptyState = document.getElementById("emptyState");
let resetFilters = document.getElementById("resetFilters");

let cartCount = document.getElementById("cartCount");

/* END: 1. Select Elements */


/* ========================================
   START: 2. Toast Message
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

/* END: 2. Toast Message */


/* ========================================
   START: 3. Mobile Menu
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

/* END: 3. Mobile Menu */


/* ========================================
   START: 4. Navbar Actions
======================================== */

// Search icon opens the Shop search field.
if (navSearch) {

    navSearch.addEventListener("click", function () {

        if (searchInput) {

            searchInput.focus();

            window.scrollTo({
                top: document.querySelector(".shop-section").offsetTop,
                behavior: "smooth"
            });

        } else {

            window.location.href = "shop.html";

        }

    });

}


// Shopping bag opens the Checkout page.
if (navCart) {

    navCart.addEventListener("click", function () {

        window.location.href = "checkout.html";

    });

}


// Logo returns to the homepage.
let navLogo = document.getElementById("navLogo");

if (navLogo) {

    navLogo.addEventListener("click", function () {

        window.location.href = "index.html";

    });

}

/* END: 4. Navbar Actions */


/* ========================================
   START: 5. Shared Cart System
======================================== */

// Keep the same localStorage key used by the homepage.
function getCart() {

    try {

        let cart = JSON.parse(
            localStorage.getItem("techoraCart")
        );

        return Array.isArray(cart) ? cart : [];

    } catch (error) {

        return [];

    }

}


// Update the cart count using total quantities.
function updateCartCount() {

    let cart = getCart();

    let totalQuantity = cart.reduce(function (total, item) {

        return total + Number(item.quantity || 0);

    }, 0);

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }

}


// Add product to the shared cart.
function addToCart(product) {

    if (!product || !product.name) {
        showToast("Product information is missing.");
        return;
    }

    let cart = getCart();

    // Match products using their names, as in the homepage cart.
    let existingProduct = cart.find(function (item) {

        return item.name === product.name;

    });


    if (existingProduct) {

        existingProduct.quantity =
            Number(existingProduct.quantity || 0) + 1;

    } else {

        cart.push({

            name: product.name,

            price: Number(product.price),

            image: product.image,

            quantity: 1

        });

    }


    localStorage.setItem(
        "techoraCart",
        JSON.stringify(cart)
    );

    updateCartCount();

    showToast(product.name + " added to cart");

}

/* END: 5. Shared Cart System */


/* ========================================
   START: 6. Shop Page Elements
======================================== */

let shopPage = document.getElementById("productsGrid");

let shopCards = shopPage
    ? Array.from(shopPage.querySelectorAll(".product-card"))
    : [];

let activeCategory = "all";

let maxPrice = priceRange ? Number(priceRange.value) : 900;

let searchTerm = "";

/* END: 6. Shop Page Elements */


/* ========================================
   START: 7. Dynamic Category Counts
======================================== */

function updateCategoryCounts() {

    categoryItems.forEach(function (item) {

        let category = item.dataset.category;

        // Read the product categories directly from HTML datasets.
        let count = category === "all"

            ? shopCards.length

            : shopCards.filter(function (card) {

                return card.dataset.category === category;

            }).length;


        let badge = item.querySelector(".category-count");

        if (badge) {
            badge.textContent = count;
        }

    });

}

/* END: 7. Dynamic Category Counts */


/* ========================================
   START: 8. Product Sorting
======================================== */

function sortProducts(products) {

    let sortedProducts = [...products];

    let sortType = sortSelect.value;

    switch (sortType) {

        case "rating":

            sortedProducts.sort(function (a, b) {

                return Number(b.dataset.rate) -
                    Number(a.dataset.rate);

            });

            break;


        case "reviews":

            sortedProducts.sort(function (a, b) {

                return Number(b.dataset.reviews) -
                    Number(a.dataset.reviews);

            });

            break;


        case "price-low":

            sortedProducts.sort(function (a, b) {

                return Number(a.dataset.price) -
                    Number(b.dataset.price);

            });

            break;


        case "price-high":

            sortedProducts.sort(function (a, b) {

                return Number(b.dataset.price) -
                    Number(a.dataset.price);

            });

            break;


        case "featured":

        default:

            // Original HTML position determines featured order.
            sortedProducts.sort(function (a, b) {

                return shopCards.indexOf(a) -
                    shopCards.indexOf(b);

            });

            break;

    }


    // Reinsert products in their sorted order.
    sortedProducts.forEach(function (card) {

        productsGrid.appendChild(card);

    });

}

/* END: 8. Product Sorting */


/* ========================================
   START: 9. Product Filtering
======================================== */

function filterProducts() {

    if (!shopPage) return;

    let visibleProducts = [];

    shopCards.forEach(function (card) {

        let name = card.dataset.name.toLowerCase();

        let category = card.dataset.category;

        let price = Number(card.dataset.price);


        // Filter by the currently selected category.
        let matchesCategory =
            activeCategory === "all" ||
            category === activeCategory;


        // Filter by the minimum and maximum price.
        let matchesPrice =
            price >= 20 && price <= maxPrice;


        // includes() matches any character position in the name.
        let matchesSearch =
            name.includes(searchTerm);


        // All filters must match simultaneously.
        let isVisible =
            matchesCategory &&
            matchesPrice &&
            matchesSearch;


        card.style.display = isVisible ? "flex" : "none";


        if (isVisible) {

            visibleProducts.push(card);

        }

    });


    // Update the number of displayed products.
    productsCount.textContent =
        `Showing ${visibleProducts.length} products`;


    // Show the empty state when no products match.
    if (visibleProducts.length === 0) {

        emptyState.classList.add("show");

    } else {

        emptyState.classList.remove("show");

    }


    // Sort only the products that passed all filters.
    sortProducts(visibleProducts);

}

/* END: 9. Product Filtering */


/* ========================================
   START: 10. Category Filter
======================================== */

categoryItems.forEach(function (item) {

    item.addEventListener("click", function () {

        categoryItems.forEach(function (category) {

            category.classList.remove("active");

        });

        item.classList.add("active");

        activeCategory = item.dataset.category;

        filterProducts();

    });

});

/* END: 10. Category Filter */


/* ========================================
   START: 11. Price Filter
======================================== */

if (priceRange) {

    priceRange.addEventListener("input", function () {

        maxPrice = Number(priceRange.value);

        priceValue.textContent = "$" + maxPrice;

        filterProducts();

    });

}

/* END: 11. Price Filter */


/* ========================================
   START: 12. Live Search
======================================== */

if (searchInput) {

    searchInput.addEventListener("input", function () {

        searchTerm = searchInput.value.trim().toLowerCase();

        // Search never resets or bypasses category and price filters.
        filterProducts();

    });

}

/* END: 12. Live Search */


/* ========================================
   START: 13. Sort Event
======================================== */

if (sortSelect) {

    sortSelect.addEventListener("change", function () {

        filterProducts();

    });

}

/* END: 13. Sort Event */


/* ========================================
   START: 14. Reset Filters
======================================== */

if (resetFilters) {

    resetFilters.addEventListener("click", function () {

        activeCategory = "all";

        maxPrice = 900;

        searchTerm = "";


        searchInput.value = "";

        priceRange.value = 900;

        priceValue.textContent = "$900";

        sortSelect.value = "featured";


        categoryItems.forEach(function (item) {

            item.classList.remove("active");

            if (item.dataset.category === "all") {

                item.classList.add("active");

            }

        });


        filterProducts();

    });

}

/* END: 14. Reset Filters */


/* ========================================
   START: 15. Add To Cart - Shop
======================================== */

shopCards.forEach(function (card) {

    let addButton = card.querySelector(".add-cart");

    addButton.addEventListener("click", function () {

        // Build the cart product from its HTML dataset.
        let product = {

            name: card.dataset.name,

            price: Number(card.dataset.price),

            image: card.dataset.image

        };

        addToCart(product);

    });

});

/* END: 15. Add To Cart - Shop */


/* ========================================
   START: 16. Product Details Navigation
======================================== */

shopCards.forEach(function (card) {

    let viewButton = card.querySelector(".view-button");

    viewButton.addEventListener("click", function () {

        // Collect every product detail from its HTML dataset.
        let product = {

            name: card.dataset.name,

            image: card.dataset.image,

            price: card.dataset.price,

            category: card.dataset.category,

            rate: card.dataset.rate,

            reviews: card.dataset.reviews

        };


        // Save a copy in sessionStorage as an additional data source.
        sessionStorage.setItem(
            "selectedTechoraProduct",
            JSON.stringify(product)
        );


        // Send all six fields through the URL.
        let params = new URLSearchParams(product);


        // Open the separate product details page.
        window.location.href =
            "product.html?" + params.toString();

    });

});

/* END: 16. Product Details Navigation */


/* ========================================
   START: 17. URL Category Navigation
======================================== */

function applyURLCategory() {

    let params = new URLSearchParams(window.location.search);

    let requestedCategory = params.get("category");

    if (!requestedCategory) return;


    let matchingCategory = Array.from(categoryItems).find(
        function (item) {

            return item.dataset.category.toLowerCase() ===
                requestedCategory.toLowerCase();

        }
    );


    if (matchingCategory) {

        matchingCategory.click();

    }

}

/* END: 17. URL Category Navigation */


/* ========================================
   START: 18. Product Details Page
======================================== */

function loadProductDetails() {

    let detailsContainer =
        document.getElementById("productDetails");

    // Run this function only on product.html.
    if (!detailsContainer) return;


    let params = new URLSearchParams(window.location.search);


    // Read the product information from the URL.
    let product = {

        name: params.get("name"),

        image: params.get("image"),

        price: params.get("price"),

        category: params.get("category"),

        rate: params.get("rate"),

        reviews: params.get("reviews")

    };


    // Fallback to sessionStorage if the URL data is incomplete.
    if (!product.name || !product.image || !product.price) {

        try {

            let savedProduct = JSON.parse(
                sessionStorage.getItem("selectedTechoraProduct")
            );

            if (savedProduct) {
                product = savedProduct;
            }

        } catch (error) {

            console.error("Could not read saved product.", error);

        }

    }


    let invalidProduct =
        document.getElementById("invalidProduct");


    // Validate the product before displaying it.
    if (
        !product.name ||
        !product.image ||
        !product.price ||
        !product.category
    ) {

        detailsContainer.style.display = "none";

        invalidProduct.classList.add("show");

        return;

    }


    // Insert the selected product's data into the details page.
    let detailsImage = document.getElementById("detailsImage");

    detailsImage.src = product.image;

    detailsImage.alt = product.name;


    document.getElementById("detailsName").textContent =
        product.name;


    document.getElementById("detailsCategory").textContent =
        product.category;


    document.getElementById("detailsPrice").textContent =
        "$" + product.price;


    document.getElementById("detailsRate").textContent =
        product.rate;


    document.getElementById("detailsReviews").textContent =
        "(" + product.reviews + " reviews)";


    // Update the browser tab title.
    document.title = product.name + " | Techora";


    // Connect the details page Add to Cart button.
    let detailsAddCart =
        document.getElementById("detailsAddCart");


    detailsAddCart.addEventListener("click", function () {

        addToCart({

            name: product.name,

            price: Number(product.price),

            image: product.image

        });

    });

}

/* END: 18. Product Details Page */


/* ========================================
   START: 19. Initialization
======================================== */

function initializeShop() {

    // Update the shared cart counter on both pages.
    updateCartCount();


    // Only initialize filters when the Shop exists.
    if (shopPage) {

        updateCategoryCounts();

        applyURLCategory();

        filterProducts();

    }


    // Load product information when product.html is opened.
    loadProductDetails();

}


// Initialize the complete website functionality.
initializeShop();

/* END: 19. Initialization */