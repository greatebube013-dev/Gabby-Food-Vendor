// Food menu data
const foods = [
  { id: 1, name: "Jollof Rice + Chicken", price: 2500, img: "https://source.unsplash.com/300x200/?jollof" },
  { id: 2, name: "Beans + Plantain", price: 1800, img: "https://source.unsplash.com/300x200/?beans" },
  { id: 3, name: "Yam + Egg Sauce", price: 2000, img: "https://source.unsplash.com/300x200/?yam" },
  { id: 4, name: "Garri + Egusi Soup", price: 2200, img: "https://source.unsplash.com/300x200/?egusi" },
  { id: 5, name: "Fried Rice + Fish", price: 2700, img: "https://source.unsplash.com/300x200/?friedrice" },
  { id: 6, name: "Potatoes + Sauce", price: 1500, img: "https://source.unsplash.com/300x200/?potatoes" }
];

let cart = [];
const menuDiv = document.getElementById("menu");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

// Display menu
function showMenu(){
  foods.forEach(food => {
    menuDiv.innerHTML += `
      <div class="card">
        <img src="${food.img}" alt="${food.name}">
        <h3>${food.name}</h3>
        <p>₦${food.price.toLocaleString()}</p>
        <button onclick="addToCart(${food.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Add item to cart
function addToCart(id){
  const item = foods.find(f => f.id === id);
  cart.push(item);
  updateCart();
}

// Update cart count and total
function updateCart(){
  cartCount.innerText = cart.length;
  let total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.innerText = total.toLocaleString();
}

showMenu();