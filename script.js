// ================= NAVBAR =================
const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) bar.addEventListener("click", () => nav.classList.add("active"));
if (close) close.addEventListener("click", () => nav.classList.remove("active"));


// ================= HERO BUTTON =================
const heroBtn = document.getElementById("hero-shop-btn");
if (heroBtn) {
  heroBtn.addEventListener("click", () => {
    window.location.href = "shop.html";
  });
}

// explore button
const exploreBtn = document.getElementById("explore");
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    window.location.href = "shop.html";
  });
}


// ================= FEATURES =================
const features = [
  { img: "images/feature1.jpg", title: "Free Shipping" },
  { img: "images/feature2.jpeg", title: "Online Support" },
  { img: "images/feature3.png", title: "Secure Payment" },
  { img: "images/feature4.png", title: "Easy Returns" },
  { img: "images/feature5.jpeg", title: "Best Quality" },
  { img: "images/feature6.png", title: "Support" }
];

const featureContainer = document.querySelector(".feature-container");

if (featureContainer) {
  features.forEach((feat) => {
    const div = document.createElement("div");
    div.classList.add("fe-box");

    div.innerHTML = `
      <img src="${feat.img}">
      <h6>${feat.title}</h6>
    `;

    featureContainer.appendChild(div);
  });
}


// ================= PRODUCTS =================
const products = [

  { name: "Black Plain Cotton Hoodie For Men", id: 1, brand: "Adidas", category: "Sweat-shirt", price: 78, image: "images/sp3.jpg" },
  { name: "Black Leather Puffer Jacket", id: 2, brand: "Adidas", category: "Jacket", price: 78, image: "images/pro2.jpeg" },
  { name: "Face Printed Hoodie For Men", id: 3, brand: "Adidas", category: "Hoodie", price: 78, image: "images/pro3.jpeg" },
  { name: "Lilac Printed Hoodie For Girls", id: 4, brand: "Adidas", category: "Hoodie", price: 78, image: "images/pro4.jpeg" },
  { name: "High Street Leather Coat", id: 5, brand: "Adidas", category: "Jacket", price: 78, image: "images/pro5.jpeg" },
  { name: "Leather Jacket Coat For Men", id: 6, brand: "Adidas", category: "Sweat-shirt", price: 78, image: "images/pro6.jpeg" },
  { name: "Genuine Leather Jacket", id: 7, brand: "Adidas", category: "Jacket", price: 78, image: "images/pro7.jpeg" },
  { name: "Crop Leather Jacket Women", id: 8, brand: "Adidas", category: "Jacket", price: 78, image: "images/pro9.jpeg" },
  { name: "Printed Winter Hoodie Track Suit", id: 9, brand: "Adidas", category: "Track-Suit", price: 78, image: "images/na1.jpg" },
  { name: "Denim Jacket For Girls", id: 10, brand: "Adidas", price: 78, category: "Jacket", image: "images/n2.jpg" },
  { name: "Winter Track Suit Girls", id: 11, brand: "Adidas", price: 78, category: "Track-Suit", image: "images/n3.jpg" },
  { name: "Trendy Winter Suit Men", id: 12, brand: "Adidas", price: 78, category: "Track-Suit", image: "images/n4.jpg" },
  { name: "Winter Hoodie Track Suit", id: 13, brand: "Adidas", category: "Jacket", price: 78, image: "images/n5.jpg" },
  { name: "Stylish Winter Track Suit", id: 14, brand: "Adidas", price: 78, category: "Hoodie", image: "images/n6.jpg" },
  { name: "Classic Leather Jacket", id: 15, brand: "Adidas", category: "Jacket", price: 78, image: "images/pro7.jpeg" },
  { name: "New Fashion Leather Jacket", id: 16, brand: "Adidas", category: "Jacket", price: 78, image: "images/na8.jpg" }

];



function renderProducts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = ""; // clear previous

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("pro");
    card.innerHTML = `
      <a href="sproduct.html?id=${product.id}">
        <img src="${product.image}">
      </a>
      <div class="des">
        <span>${product.brand}</span>
        <h5>${product.name}</h5>
        <h4>$${product.price}</h4>
      </div>
      <button class="cart-btn"><i class="fa-solid fa-cart-shopping"></i></button>
    `;
    card.querySelector(".cart-btn").addEventListener("click", () => addToCart(product));
    container.appendChild(card);
  });
}


// Home featured
renderProducts("pro-container");

// Home arrivals
renderProducts("new-arrivals-container");

// Shop page
renderProducts("shop-products");





let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product) {
  let existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  alert(`${product.name} added to cart!`);
}

function updateCartCount() {
  const badge = document.querySelector(".cart-item-count");
  if (!badge) return;
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  badge.innerText = count;
  badge.style.visibility = count > 0 ? "visible" : "hidden";
}


// ================= INIT =================

updateCartCount();

// testimonals

const people = [

  {
    name: "Laurah Jem",
    role: "Senior Marketing Manager",
    phone: "+92 000 346 234 23",
    email: "contact@example.com",
    image: "images/test1.jpg"
  },

  {
    name: "Gothic John",
    role: "Senior Marketing Manager",
    phone: "+92 000 875 567 44",
    email: "contact@example.com",
    image: "images/test2.jpg"
  },

  {
    name: "Jony Mad",
    role: "Senior Marketing Manager",
    phone: "+92 000 39999 999 33",
    email: "contact@example.com",
    image: "images/test3.jpg"
  }

];

const peopleContainer = document.getElementById("people-container");

if (peopleContainer) {

  people.forEach(person => {

    const div = document.createElement("div");

    div.innerHTML = `
<img src="${person.image}">
<p>
<span>${person.name}</span> ${person.role}<br>
Phone: ${person.phone}<br>
E-mail: ${person.email}
</p>
`;

    peopleContainer.appendChild(div);

  });

}
// contact form
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("form-msg");

    if (name === "" || email === "" || subject === "" || message === "") {
      msg.innerText = "Please fill all fields";
      msg.style.color = "red";
      return;

    }
    msg.innerText = "Message sent successfully!";
    msg.style.color = "green";
    form.reset();
  });
}

// cart 
const cartItemsContainer = document.getElementById("cart-items");
const subtotalElement = document.getElementById("cart-subtotal");
const totalElement = document.getElementById("cart-total");


/* RENDER CART */

function renderCart() {
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = "";

  let subtotal = 0;
  cart.forEach((item, index) => {
    const row = document.createElement("tr");
    const itemSubtotal = item.price * item.quantity;
    subtotal += itemSubtotal;
    row.innerHTML = `
<td><a href="#" class="remove-item" data-index="${index}">
<i class="fa fa-times-circle"></i>
</a></td>
<td><img src="${item.image}" width="70"></td>
<td>${item.name}</td>
<td>$${item.price}</td>
<td>
<input type="number" value="${item.quantity}" min="1"
class="qty" data-index="${index}">
</td>
<td>$${itemSubtotal}</td>
`;
    cartItemsContainer.appendChild(row);
  });

  if (subtotalElement) subtotalElement.innerText = "$" + subtotal;
  if (totalElement) totalElement.innerText = "$" + subtotal;
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* REMOVE ITEM */
if (cartItemsContainer) {
  cartItemsContainer.addEventListener("click", (e) => {
    if (e.target.closest(".remove-item")) {
      const index = e.target.closest(".remove-item").dataset.index;
      cart.splice(index, 1);
      renderCart();
      updateCartCount();
    }
  });
}


/* UPDATE QUANTITY */
if (cartItemsContainer) {
  cartItemsContainer.addEventListener("change", (e) => {
    if (e.target.classList.contains("qty")) {
      const index = e.target.dataset.index;
      cart[index].quantity = parseInt(e.target.value);
      renderCart();
      updateCartCount();
    }

  });
}

/* COUPON */
const couponBtn = document.getElementById("apply-coupon");
if (couponBtn) {
  couponBtn.addEventListener("click", () => {
    const code = document.getElementById("coupon-input").value.trim();
    const msg = document.getElementById("coupon-msg");
    let subtotal = parseFloat(subtotalElement.innerText.replace("$", ""));

    if (code === "SALE10") {

      let discount = subtotal * 0.1;
      let newTotal = subtotal - discount;
      totalElement.innerText = "$" + newTotal.toFixed(2);
      msg.innerText = "Coupon Applied (10% OFF)";
      msg.style.color = "green";
    }
    else {
      msg.innerText = "Invalid Coupon";
      msg.style.color = "red";
    }
  });
}

// checkout Btn
const checkoutBtn = document.querySelector("#subtotal button");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    else {
      alert("Your order has been placed successfully!");
      cart = [];
      localStorage.removeItem("cart");
      renderCart();
      updateCartCount();
    }
  });
}


//  init
renderCart();
updateCartCount();




// Add to Cart Functionality
const addToCartBtn = document.getElementById("add-to-cart");
if (addToCartBtn) {
  addToCartBtn.addEventListener("click", function () {
    const size = document.getElementById("size").value;
    const quantity = parseInt(document.getElementById("quantity").value);

    if (!size) {
      alert("Please select a size!");
      return;
    }
    if (quantity < 1) {
      alert("Quantity must be at least 1");
      return;
    }
    alert(`Added ${quantity} item(s) of size ${size} to cart!`);
  });
}


// product description 
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
if (productId) {
  const product = products.find(p => p.id == productId);
  if (product) {
    // Product info
    document.querySelector(".single-pro-details h4").innerText = product.name;
    document.querySelector(".single-pro-details h2").innerText = "$" + product.price;
    document.querySelector(".single-pro-details h6").innerText = product.brand;
    // Main image
    const mainImg = document.getElementById("main-img");
    mainImg.src = product.image;
    // Small images remain static (just thumbnail click to swap main image)
    const smallImgs = document.querySelectorAll(".small-img");
    smallImgs.forEach(img => {
      img.addEventListener("click", () => {
        mainImg.src = img.src;
      });
    });
  }
}


// FILTER BUTTONS
const filterButtons = document.querySelectorAll(".shop-filter button");
const shopContainer = document.getElementById("shop-products");

// normalize category to lowercase
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category.toLowerCase();
    shopContainer.innerHTML = ""; // clear current products

    const filtered = category === "all"
      ? products
      : products.filter(p => p.category.toLowerCase() === category);
    filtered.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("pro");
      card.innerHTML = `
          <a href="sproduct.html?id=${product.id}">
            <img src="${product.image}"></a>
            <div class="des">
                <span>${product.brand}</span>
                <h5>${product.name}</h5>
                <div class="star">
                    <i class="fas fa-star"></i><i class="fas fa-star"></i>
                    <i class="fas fa-star"></i><i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                </div>
                <h4>$${product.price}</h4>
            </div>
            <button class="cart-btn"><i class="fa-solid fa-cart-shopping"></i></button>
            `;
      card.querySelector(".cart-btn").addEventListener("click", () => addToCart(product));
      shopContainer.appendChild(card);
    });
  });
});