/* JUXAR website interactions and embedded product artwork. */

var productImages = [
    "https://images.unsplash.com/photo-1789110854055-fc924935fd09?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1523124006244-a37848c6002c?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1773848090642-0a61807e9846?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1579725854926-dbeab39780bc?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1761167474127-1c6e596ecea6?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1566098094535-9ce28ab8bfd0?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1633002710901-0b614ae8cb84?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1677052088400-9d88145befc4?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1523124006244-a37848c6002c?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1579725854926-dbeab39780bc?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1761167474127-1c6e596ecea6?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1633002710901-0b614ae8cb84?auto=format&fit=crop&w=900&q=85"
];

var products = [
 {name:"Oversized Graphic Tee", category:"T-Shirts", price:1499, tag:"NEW"},
 {name:"Urban Core Hoodie", category:"Hoodies", price:2499, tag:"BESTSELLER"},
 {name:"Utility Cargo Pants", category:"Pants", price:1999, tag:"NEW"},
 {name:"Street Symbol Tee", category:"T-Shirts", price:1499, tag:""},
 {name:"Racing Track Jacket", category:"Jackets", price:3499, tag:"LIMITED"},
 {name:"JUXAR Signature Cap", category:"Accessories", price:999, tag:""},
 {name:"Monochrome Graphic Tee", category:"T-Shirts", price:1599, tag:""},
 {name:"Logo Pullover Hoodie", category:"Hoodies", price:2499, tag:"BESTSELLER"},
 {name:"Distressed Print Tee", category:"T-Shirts", price:1699, tag:"NEW"},
 {name:"Relaxed Cargo Trousers", category:"Pants", price:2199, tag:""},
 {name:"JUXAR Utility Tote", category:"Accessories", price:1099, tag:""},
 {name:"Steel Chain Necklace", category:"Accessories", price:1299, tag:""}
];

var cartCount = 0;
var cartTotal = 0;
var productGrid = document.getElementById("product-grid");
var cartNumber = document.getElementById("cart-count");
var cartCountInline = document.getElementById("cart-count-inline");
var cartTotalText = document.getElementById("cart-total");
var searchBox = document.getElementById("product-search");
var filterButtons = document.querySelectorAll(".filter-button");
var activeCategory = "All";

function showProducts() {
    if (!productGrid) { return; }
    productGrid.textContent = "";
    var searchTerm = searchBox ? searchBox.value.toLowerCase() : "";
    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        var matchesCategory = activeCategory === "All" || product.category === activeCategory;
        var matchesSearch = product.name.toLowerCase().indexOf(searchTerm) !== -1;
        if (matchesCategory && matchesSearch) {
            var card = document.createElement("article");
            card.className = "product-card";
            var image = document.createElement("img");
            image.className = "product-photo";
            image.src = productImages[i];
            image.alt = product.name;
            var tag = document.createElement("span");
            tag.className = "product-tag";
            tag.textContent = product.tag;
            var name = document.createElement("h3");
            name.textContent = product.name;
            var category = document.createElement("p");
            category.className = "product-category";
            category.textContent = product.category;
            var price = document.createElement("p");
            price.className = "product-price";
            price.textContent = "₹" + product.price.toLocaleString("en-IN");
            var addButton = document.createElement("button");
            addButton.className = "add-button";
            addButton.textContent = "ADD TO BAG  +";
            addButton.setAttribute("data-index", i);
            addButton.addEventListener("click", addToCart);
            card.appendChild(image);
            if (product.tag !== "") { card.appendChild(tag); }
            card.appendChild(name);
            card.appendChild(category);
            card.appendChild(price);
            card.appendChild(addButton);
            productGrid.appendChild(card);
        }
    }
}

function addToCart() {
    var index = Number(this.getAttribute("data-index"));
    cartCount = cartCount + 1;
    cartTotal = cartTotal + products[index].price;
    if (cartNumber) { cartNumber.textContent = cartCount; }
    if (cartCountInline) { cartCountInline.textContent = cartCount; }
    if (cartTotalText) { cartTotalText.textContent = "₹" + cartTotal.toLocaleString("en-IN"); }
    var message = document.getElementById("cart-message");
    if (message) { message.textContent = products[index].name + " added to your demo bag."; }
}

if (searchBox) { searchBox.addEventListener("input", showProducts); }
for (var j = 0; j < filterButtons.length; j++) {
    filterButtons[j].addEventListener("click", function () {
        activeCategory = this.getAttribute("data-category");
        for (var k = 0; k < filterButtons.length; k++) { filterButtons[k].classList.remove("active"); }
        this.classList.add("active");
        showProducts();
    });
}

var menuButton = document.getElementById("menu-button");
var mainNav = document.getElementById("main-nav");
if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () { mainNav.classList.toggle("nav-open"); });
}

var year = document.getElementById("year");
if (year) { year.textContent = new Date().getFullYear(); }
showProducts();
