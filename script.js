
// JSON DATA STRUCTURE — Menu Items

const menuData = [
  // --- BURGERS ---
  {
    id: 1, name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium",
    price: 23.10, type: "burgers",
    image: "assets/Rectangle 46 (3).png"
  },
  {
    id: 2, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "burgers",
    image: "assets/Rectangle 46 (3).png"
  },
  {
    id: 3, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "burgers",
    image: "assets/Rectangle 46 (3).png"
  },
  {
    id: 4, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "burgers",
    image: "assets/Rectangle 46 (2).png"
  },
  {
    id: 5, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "burgers",
    image: "assets/Rectangle 46 (3).png"
  },
  {
    id: 6, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "burgers",
    image: "assets/Rectangle 46 (1).png"
  },

  // --- FRIES ---
  {
    id: 7, name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium",
    price: 23.10, type: "fries",
    image: "assets/Rectangle 46 (4).png"
  },
  {
    id: 8, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "fries",
    image: "assets/Rectangle 46 (6).png"
  },
  {
    id: 9, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "fries",
    image: "assets/Rectangle 46 (5).png"
  },
  {
    id: 10, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "fries",
    image: "assets/Rectangle 46 (7).png"
  },
  {
    id: 11, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "fries",
    image: "assets/Rectangle 46 (8).png"
  },
  {
    id: 12, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "fries",
    image: "assets/Rectangle 46 (9).png"
  },

  // --- COLD DRINKS ---
  {
    id: 18, name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium",
    price: 23.10, type: "colddrinks",
    image: "assets/Rectangle 46 (10).png"
  },
  {
    id: 19, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "colddrinks",
    image: "assets/Rectangle 46 (11).png"
  },
  {
    id: 20, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "colddrinks",
    image: "assets/Rectangle 46 (12).png"
  },
  {
    id: 21, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "colddrinks",
    image: "assets/Rectangle 46 (13).png"
  },
  {
    id: 22, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "colddrinks",
    image: "assets/Rectangle 46 (14).png"
  },
  {
    id: 23, name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10, type: "colddrinks",
    image: "assets/Rectangle 46 (15).png"
  },

];


const similarRestaurants = [
  { id: 1, name: "McDonald's London", bg: "#DA291C", logo: "assets/Rectangle 13 (4).png" },
  { id: 2, name: "Papa Johns",        bg: "#006847", logo: "assets/Rectangle 13.png" },
  { id: 3, name: "KFC West London",   bg: "#F40027", logo: "assets/Rectangle 13 (5).png" },
  { id: 4, name: "Texas Chicken",     bg: "#f5f0e8", logo: "assets/Rectangle 13 (1).png" },
  { id: 5, name: "Burger King",       bg: "#F5821F", logo: "assets/Rectangle 13 (2).png" },
];

// CUSTOMER REVIEWS DATA

const reviews = [
  {
    name: "St Glx", location: "South London", date: "24th September, 2023", rating: 5,
    text: "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
    avatar: "assets/Ellipse 3.png"
  },
  {
    name: "Alex M", location: "East London", date: "12th October, 2023", rating: 4,
    text: "Really enjoyed the meal! The burgers were fresh and the fries were crispy. Delivery was on time and packaging was neat. Will definitely order again soon.",
    avatar: "assets/Ellipse 3 (1).png"
  },
  {
    name: "Sarah K", location: "North London", date: "5th November, 2023", rating: 5,
    text: "Absolutely love this place. The app is easy to use and the food arrives hot every single time. Customer service is also top notch. Highly recommended!",
    avatar: "assets/Ellipse 3.png"
  },
  {
    name: "James P", location: "West London", date: "18th November, 2023", rating: 4,
    text: "Good food quality and fast delivery. The order was accurate and well packaged. Only minor issue was the drink was slightly warm, but everything else was perfect.",
    avatar: "assets/Ellipse 3.png"
  },
  {
    name: "Priya R", location: "South London", date: "2nd December, 2023", rating: 5,
    text: "Best McDonald's experience I've had through delivery! Everything arrived fresh, hot and exactly as ordered. The driver was very polite too. 5 stars!",
    avatar: "assets/Ellipse 3.png"
  }
];


// CART STATE

let cart = [];

// RENDER MENU

const categoryLabels = {
  burgers: "Burgers",
  fries: "Fries",
  snacks: "Snacks",
  salads: "Salads",
  colddrinks: "Cold Drinks",
  happymeal: "Happy Meal®",
  desserts: "Desserts",
  hotdrinks: "Hot drinks",
  sauces: "Sauces",
  orbit: "Orbit®"
};

const orangeCategories = ["fries", "colddrinks", "snacks", "salads", "happymeal", "desserts", "hotdrinks", "sauces", "orbit"];

function renderMenu(items) {
  const main = document.getElementById("menuMain");
  main.innerHTML = "";

  const grouped = {};
  items.forEach(item => {
    if (!grouped[item.type]) grouped[item.type] = [];
    grouped[item.type].push(item);
  });

  Object.keys(grouped).forEach(cat => {
    const section = document.createElement("div");
    section.className = "menu-section";

    const isOrange = orangeCategories.includes(cat);
    section.innerHTML = `<h2 class="section-title ${isOrange ? 'orange' : ''}">${categoryLabels[cat] || cat}</h2>`;

    const grid = document.createElement("div");
    grid.className = "product-grid";

    grouped[cat].forEach(item => {
      grid.innerHTML += `
        <div class="product-card">
          <div class="product-card-info">
            <h4>${item.name}</h4>
            <p>${item.description}</p>
            <div class="product-price">GBP ${item.price.toFixed(2)}</div>
          </div>
          <div class="product-img-wrap">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/110x90?text=Food'"/>
            <button class="add-btn" onclick="addToCart(${item.id})">+</button>
          </div>
        </div>
      `;
    });

    section.appendChild(grid);
    main.appendChild(section);
  });

  if (items.length === 0) {
    main.innerHTML = `<p style="padding:40px;color:#aaa;text-align:center;">No items found.</p>`;
  }
}


// CATEGORY FILTER

function filterCategory(type, btn) {
  document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  if (type === "all") {
    renderMenu(menuData);
  } else {
    renderMenu(menuData.filter(i => i.type === type));
  }
}


// SEARCH FILTER

function filterBySearch() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  if (!q) { renderMenu(menuData); return; }
  renderMenu(menuData.filter(i =>
    i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
  ));
}


// CART FUNCTIONS

function addToCart(id) {
  const item = menuData.find(i => i.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartBadge();
  // small animation feedback
  animateCartBtn();
}

function updateCartBadge() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cartBadge").textContent = total;
}

function animateCartBtn() {
  const btn = document.getElementById("cartBtn");
  btn.style.transform = "scale(1.15)";
  setTimeout(() => btn.style.transform = "scale(1)", 200);
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  updateCartBadge();
  renderCartModal();
}


// CART MODAL

document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("modalOverlay").classList.add("open");
  renderCartModal();
});

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
}

function closeCartModal(e) {
  if (e.target === document.getElementById("modalOverlay")) closeModal();
}

function renderCartModal() {
  const list = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");

  if (cart.length === 0) {
    list.innerHTML = `<div class="empty-cart">🛒 Your cart is empty.<br>Add some items to get started!</div>`;
    totalEl.textContent = "£0.00";
    return;
  }

  list.innerHTML = "";
  let total = 0;

  cart.forEach((item, idx) => {
    total += item.price * item.qty;
    const isHighlight = item.qty >= 2;
    const div = document.createElement("div");
    div.className = `cart-item ${isHighlight ? 'highlight' : ''}`;
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/40?text=🍔'"/>
      <span class="cart-item-name">${item.name}</span>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    `;
    list.appendChild(div);
  });

  totalEl.textContent = `£${total.toFixed(2)}`;
}


// REVIEWS SLIDER

let reviewIndex = 0;

function renderReviews() {
  const track = document.getElementById("reviewsTrack");
  track.innerHTML = "";
  reviews.forEach(r => {
    track.innerHTML += `
      <div class="review-card">
        <div class="review-top">
          <div class="reviewer">
            <div class="reviewer-avatar">
              <img src="${r.avatar}" alt="${r.name}" onerror="this.style.display='none'"/>
              ${r.name[0]}
            </div>
            <div>
              <div class="reviewer-name">${r.name}</div>
              <div class="reviewer-loc">${r.location}</div>
            </div>
          </div>
          <div>
            <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
            <div class="review-date">🕐 ${r.date}</div>
          </div>
        </div>
        <div class="review-text">${r.text}</div>
      </div>
    `;
  });
}

function slideReviews(dir) {
  const track = document.getElementById("reviewsTrack");
  const cardWidth = 340;
  const maxIndex = reviews.length - 3;
  reviewIndex = Math.max(0, Math.min(reviewIndex + dir, maxIndex));
  track.style.transform = `translateX(-${reviewIndex * cardWidth}px)`;
}

// Auto slide every 4 seconds
setInterval(() => {
  reviewIndex = reviewIndex >= reviews.length - 3 ? 0 : reviewIndex + 1;
  const track = document.getElementById("reviewsTrack");
  const cardWidth = 340;
  track.style.transform = `translateX(-${reviewIndex * cardWidth}px)`;
}, 4000);


// SIMILAR RESTAURANTS

function renderSimilarRestaurants() {
  const list = document.getElementById("similarList");
  similarRestaurants.forEach(r => {
    const card = document.createElement("div");
    card.className = "similar-card";
    card.innerHTML = `
      <div class="similar-logo" style="background:${r.color};">
        ${r.logo
          ? `<img src="${r.logo}" alt="${r.name}" onerror="this.style.display='none'; this.parentElement.innerHTML+='<span style=\\'font-size:2rem\\'>${r.emoji}</span>'">`
          : `<span style="font-size:2rem">${r.emoji}</span>`
        }
      </div>
      <div class="similar-name">${r.name}</div>
    `;
    list.appendChild(card);
  });
}

// FAQ TAB SWITCHER

function showFaq(id, btn) {
  document.querySelectorAll(".faq-tab").forEach(b => b.classList.remove("active-faq"));
  btn.classList.add("active-faq");
}

// INIT
renderMenu(menuData);
renderReviews();
renderSimilarRestaurants();