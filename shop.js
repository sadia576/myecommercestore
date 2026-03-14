const shopProducts = [

{
name: "Black Plain Cotton Hoodie For Men",
brand: "Adidas",
price: 78,
image: "images/pro1.jpeg"
},

{
name: "Black Leather Puffer Jacket",
brand: "Adidas",
price: 78,
image: "images/pro2.jpeg"
},

{
name: "Face Printed Hoodie For Men",
brand: "Adidas",
price: 78,
image: "images/pro3.jpeg"
},

{
name: "Lilac Printed Hoodie For Girls",
brand: "Adidas",
price: 78,
image: "images/pro4.jpeg"
},

{
name: "High Street Leather Coat",
brand: "Adidas",
price: 78,
image: "images/pro5.jpeg"
},

{
name: "Leather Jacket Coat For Men",
brand: "Adidas",
price: 78,
image: "images/pro6.jpeg"
},

{
name: "Genuine Leather Jacket",
brand: "Adidas",
price: 78,
image: "images/pro7.jpeg"
},

{
name: "Crop Leather Jacket Women",
brand: "Adidas",
price: 78,
image: "images/pro9.jpeg"
},

{
name: "Printed Winter Hoodie Track Suit",
brand: "Adidas",
price: 78,
image: "images/na1.jpg"
},

{
name: "Denim Jacket For Girls",
brand: "Adidas",
price: 78,
image: "images/n2.jpg"
},

{
name: "Winter Track Suit Girls",
brand: "Adidas",
price: 78,
image: "images/n3.jpg"
},

{
name: "Trendy Winter Suit Men",
brand: "Adidas",
price: 78,
image: "images/n4.jpg"
},

{
name: "Winter Hoodie Track Suit",
brand: "Adidas",
price: 78,
image: "images/n5.jpg"
},

{
name: "Stylish Winter Track Suit",
brand: "Adidas",
price: 78,
image: "images/n6.jpg"
},

{
name: "Classic Leather Jacket",
brand: "Adidas",
price: 78,
image: "images/pro7.jpeg"
},

{
name: "New Fashion Leather Jacket",
brand: "Adidas",
price: 78,
image: "images/na8.jpg"
}

];



const shopContainer = document.getElementById("shop-products");

if(shopContainer){

shopProducts.forEach(product => {
const productCard = document.createElement("div");
productCard.classList.add("pro");
productCard.innerHTML = `
<img src="${product.image}" alt="">
<div class="des">
<span>${product.brand}</span>
<h5>${product.name}</h5>

<div class="star">
<i class="fas fa-star"></i>
<i class="fas fa-star"></i>
<i class="fas fa-star"></i>
<i class="fas fa-star"></i>
<i class="fas fa-star"></i>
</div>
<h4>$${product.price}</h4>
</div>
<button class="cart-btn">
<i class="fa-solid fa-cart-shopping"></i>
</button>
`;

const btn = productCard.querySelector(".cart-btn");
btn.addEventListener("click", () => {
addToCart(product);
});

shopContainer.appendChild(productCard);
});
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(product){
cart.push(product);
localStorage.setItem("cart", JSON.stringify(cart));
alert(product.name + " added to cart");

}