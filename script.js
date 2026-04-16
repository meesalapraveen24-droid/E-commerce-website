/* ═══════════════════════════════════════════════════════════
   LuxeCart — Premium E-Commerce Store
   Complete JavaScript
   ═══════════════════════════════════════════════════════════ */

// ── Product Data ────────────────────────────────────────────
const PRODUCTS = [
  { id: 1,  name: "Wireless Noise-Cancelling Headphones", category: "electronics", price: 4999, originalPrice: 7999, rating: 4.8, reviews: 2340, emoji: "🎧",  badge: "hot",  description: "Premium wireless headphones with active noise cancellation and 30-hour battery life." },
  { id: 2,  name: "Smart Fitness Watch Pro", category: "electronics", price: 3499, originalPrice: 5999, rating: 4.6, reviews: 1820, emoji: "⌚", badge: "sale", description: "Track your health with heart rate monitor, GPS, and 14-day battery in a sleek design." },
  { id: 3,  name: "Ultra-Slim Laptop Stand", category: "electronics", price: 1299, originalPrice: 1999, rating: 4.5, reviews: 890,  emoji: "💻", badge: "new",  description: "Ergonomic aluminium laptop stand with adjustable height for perfect posture." },
  { id: 4,  name: "Premium Leather Jacket", category: "fashion", price: 5999, originalPrice: 9999, rating: 4.7, reviews: 654,  emoji: "🧥", badge: "sale", description: "Handcrafted genuine leather jacket with quilted lining and brass hardware." },
  { id: 5,  name: "Designer Sunglasses UV400", category: "fashion", price: 2499, originalPrice: 3999, rating: 4.4, reviews: 1230, emoji: "🕶️", badge: null,  description: "Polarised UV400 sunglasses with titanium frames and premium case." },
  { id: 6,  name: "Running Shoes – Air Flex", category: "sports", price: 3999, originalPrice: 6499, rating: 4.9, reviews: 3450, emoji: "👟", badge: "hot",  description: "Ultra-lightweight running shoes with responsive cushioning and breathable mesh." },
  { id: 7,  name: "Organic Face Serum Set", category: "beauty", price: 1899, originalPrice: 2999, rating: 4.6, reviews: 982,  emoji: "✨", badge: "new",  description: "3-piece organic serum set with Vitamin C, Hyaluronic Acid, and Retinol." },
  { id: 8,  name: "Minimalist Wall Clock", category: "home", price: 1499, originalPrice: 2499, rating: 4.3, reviews: 567,  emoji: "🕐", badge: null,  description: "Scandinavian-style wall clock with silent quartz movement and wooden frame." },
  { id: 9,  name: "Bluetooth Speaker 360°", category: "electronics", price: 2999, originalPrice: 4999, rating: 4.7, reviews: 1560, emoji: "🔊", badge: "sale", description: "Waterproof portable speaker with 360° surround sound and 24-hour playtime." },
  { id: 10, name: "Ceramic Plant Pot Set", category: "home", price: 999,  originalPrice: 1499, rating: 4.5, reviews: 430,  emoji: "🪴", badge: "new",  description: "Set of 3 handcrafted ceramic pots with drainage holes and bamboo trays." },
  { id: 11, name: "Yoga Mat Premium TPE", category: "sports", price: 1799, originalPrice: 2999, rating: 4.8, reviews: 890,  emoji: "🧘", badge: null,  description: "Non-slip dual-layer yoga mat with alignment lines and carrying strap." },
  { id: 12, name: "Luxury Perfume – Noir", category: "beauty", price: 3499, originalPrice: 5499, rating: 4.9, reviews: 2100, emoji: "🌸", badge: "hot",  description: "Long-lasting eau de parfum with notes of oud, amber, and vanilla." },
  { id: 13, name: "Wireless Charging Pad", category: "electronics", price: 899,  originalPrice: 1499, rating: 4.4, reviews: 1780, emoji: "🔋", badge: null,  description: "15W fast wireless charging pad compatible with all Qi-enabled devices." },
  { id: 14, name: "Cotton Linen Shirt", category: "fashion", price: 1499, originalPrice: 2499, rating: 4.5, reviews: 760,  emoji: "👔", badge: "new",  description: "Breathable cotton-linen blend shirt perfect for summer, available in 6 colours." },
  { id: 15, name: "Stainless Steel Water Bottle", category: "sports", price: 699,  originalPrice: 999, rating: 4.7, reviews: 3210, emoji: "🍶", badge: null,  description: "Double-wall insulated bottle keeps drinks cold 24h or hot 12h. BPA-free." },
  { id: 16, name: "Aromatherapy Candle Set", category: "home", price: 1299, originalPrice: 1999, rating: 4.6, reviews: 540,  emoji: "🕯️", badge: "sale", description: "Set of 4 hand-poured soy candles with essential oils, 50-hour burn time each." },
  { id: 17, name: "Anti-Aging Night Cream", category: "beauty", price: 2199, originalPrice: 3499, rating: 4.5, reviews: 870,  emoji: "🧴", badge: null,  description: "Peptide-infused night cream that reduces fine lines while you sleep." },
  { id: 18, name: "Canvas Tote Bag", category: "fashion", price: 799,  originalPrice: 1299, rating: 4.3, reviews: 920,  emoji: "👜", badge: null,  description: "Heavy-duty organic canvas tote with zip closure and internal pockets." },
  { id: 19, name: "Smart LED Desk Lamp", category: "home", price: 1999, originalPrice: 3499, rating: 4.7, reviews: 1340, emoji: "💡", badge: "hot",  description: "Touch-controlled LED lamp with 5 brightness levels, USB charging port and timer." },
  { id: 20, name: "Resistance Bands Set", category: "sports", price: 599,  originalPrice: 999, rating: 4.4, reviews: 2540, emoji: "💪", badge: "new",  description: "Set of 5 latex resistance bands with door anchor, handles, and carry bag." },
  { id: 21, name: "Mechanical Keyboard RGB", category: "electronics", price: 3999, originalPrice: 5999, rating: 4.8, reviews: 1650, emoji: "⌨️", badge: "hot",  description: "Hot-swappable mechanical keyboard with per-key RGB and PBT keycaps." },
  { id: 22, name: "Velvet Throw Pillow Set", category: "home", price: 1199, originalPrice: 1899, rating: 4.4, reviews: 680,  emoji: "🛋️", badge: null,  description: "Set of 2 plush velvet pillows with hidden zipper, available in 8 colours." },
  { id: 23, name: "Trail Running Backpack", category: "sports", price: 2499, originalPrice: 3999, rating: 4.6, reviews: 410,  emoji: "🎒", badge: "sale", description: "Lightweight 20L hydration-compatible backpack with reflective accents." },
  { id: 24, name: "Hair Styling Tool Kit", category: "beauty", price: 2799, originalPrice: 4499, rating: 4.5, reviews: 720,  emoji: "💇", badge: null,  description: "Professional ceramic straightener, curler and dryer set with heat protection." },
];

// ── Categories Data ─────────────────────────────────────────
const CATEGORIES = [
  { id: "electronics", name: "Electronics", emoji: "💻", count: PRODUCTS.filter(p => p.category === "electronics").length },
  { id: "fashion",     name: "Fashion",     emoji: "👗", count: PRODUCTS.filter(p => p.category === "fashion").length },
  { id: "home",        name: "Home & Living", emoji: "🏠", count: PRODUCTS.filter(p => p.category === "home").length },
  { id: "beauty",      name: "Beauty",      emoji: "💄", count: PRODUCTS.filter(p => p.category === "beauty").length },
  { id: "sports",      name: "Sports",      emoji: "⚡", count: PRODUCTS.filter(p => p.category === "sports").length },
];

// ── Testimonials Data ───────────────────────────────────────
const TESTIMONIALS = [
  { name: "Priya Sharma",   initials: "PS", role: "Verified Buyer", text: "Absolutely love the quality of products! The leather jacket I ordered exceeded my expectations. Fast delivery and beautiful packaging.", rating: 5 },
  { name: "Rahul Verma",    initials: "RV", role: "Regular Customer", text: "I've been shopping here for 6 months and every single order has been perfect. The customer service team is incredibly responsive.", rating: 5 },
  { name: "Ananya Patel",   initials: "AP", role: "Verified Buyer", text: "The noise-cancelling headphones are a game changer. Crystal clear sound quality and the battery lasts forever. Best purchase this year!", rating: 5 },
  { name: "Vikram Singh",   initials: "VS", role: "Premium Member", text: "The deals section always has amazing offers. Got my running shoes at 40% off and they are phenomenal. Highly recommend!", rating: 4 },
  { name: "Meera Joshi",    initials: "MJ", role: "Verified Buyer", text: "Love the organic skincare range. My skin has never felt better. The serum set is worth every penny!", rating: 5 },
];

// ═══════════════════════════════════════════════════════════
// APP STATE
// ═══════════════════════════════════════════════════════════
let cart = JSON.parse(localStorage.getItem("luxecart_cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("luxecart_wishlist") || "[]");
let currentCategory = "all";
let displayedCount = 8;
let currentTheme = localStorage.getItem("luxecart_theme") || "dark";

// ═══════════════════════════════════════════════════════════
// DOM ELEMENTS
// ═══════════════════════════════════════════════════════════
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ═══════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  renderCategories();
  renderProducts();
  renderDeals();
  renderTestimonials();
  updateCartUI();
  updateWishlistUI();
  startCountdown();
  initAnimations();
  initEventListeners();

  // Page loader
  setTimeout(() => {
    $("#page-loader").classList.add("hidden");
  }, 800);
});

// ═══════════════════════════════════════════════════════════
// THEME
// ═══════════════════════════════════════════════════════════
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  currentTheme = theme;
  localStorage.setItem("luxecart_theme", theme);
  const icon = $("#theme-toggle i");
  icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
}

// ═══════════════════════════════════════════════════════════
// RENDER CATEGORIES
// ═══════════════════════════════════════════════════════════
function renderCategories() {
  const grid = $("#categories-grid");
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card reveal" data-category="${cat.id}" onclick="filterByCategory('${cat.id}')">
      <span class="cat-emoji">${cat.emoji}</span>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-count">${cat.count} Products</div>
    </div>
  `).join("");
}

// ═══════════════════════════════════════════════════════════
// RENDER PRODUCTS
// ═══════════════════════════════════════════════════════════
function getFilteredProducts() {
  let products = [...PRODUCTS];

  // Category filter
  if (currentCategory !== "all") {
    products = products.filter(p => p.category === currentCategory);
  }

  // Search filter
  const searchTerm = ($("#search-input")?.value || "").toLowerCase().trim();
  if (searchTerm) {
    products = products.filter(p =>
      p.name.toLowerCase().includes(searchTerm) ||
      p.category.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm)
    );
  }

  // Price filter
  const priceFilter = $("#price-filter")?.value;
  if (priceFilter && priceFilter !== "all") {
    const [min, max] = priceFilter.split("-").map(Number);
    products = products.filter(p => p.price >= min && p.price <= max);
  }

  // Rating filter
  const ratingFilter = $("#rating-filter")?.value;
  if (ratingFilter && ratingFilter !== "all") {
    products = products.filter(p => p.rating >= Number(ratingFilter));
  }

  // Sort
  const sortBy = $("#sort-select")?.value || "default";
  switch (sortBy) {
    case "price-low":  products.sort((a, b) => a.price - b.price); break;
    case "price-high": products.sort((a, b) => b.price - a.price); break;
    case "rating":     products.sort((a, b) => b.rating - a.rating); break;
    case "name":       products.sort((a, b) => a.name.localeCompare(b.name)); break;
  }

  return products;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const toShow = filtered.slice(0, displayedCount);
  const grid = $("#products-grid");

  grid.innerHTML = toShow.map(p => createProductCard(p)).join("");

  // Results count
  const countEl = $("#results-count");
  if (countEl) {
    countEl.textContent = `Showing ${toShow.length} of ${filtered.length} products`;
  }

  // Load more button
  const loadMoreBtn = $("#load-more-btn");
  if (loadMoreBtn) {
    loadMoreBtn.style.display = displayedCount >= filtered.length ? "none" : "inline-flex";
  }

  // Trigger reveal animation
  requestAnimationFrame(() => {
    $$(".products-grid .product-card").forEach((card, i) => {
      setTimeout(() => card.classList.add("revealed"), i * 60);
    });
  });
}

function createProductCard(p) {
  const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  const isWishlisted = wishlist.includes(p.id);
  const isInCart = cart.find(item => item.id === p.id);
  const stars = generateStars(p.rating);

  let badgeHTML = "";
  if (p.badge === "sale") badgeHTML = `<span class="product-badge sale">${discount}% OFF</span>`;
  else if (p.badge === "new") badgeHTML = `<span class="product-badge new">New</span>`;
  else if (p.badge === "hot") badgeHTML = `<span class="product-badge hot">🔥 Hot</span>`;

  return `
    <div class="product-card reveal" data-id="${p.id}">
      <div class="product-image">
        <span class="product-emoji">${p.emoji}</span>
        <div class="product-badges">${badgeHTML}</div>
        <div class="product-actions-overlay">
          <button class="overlay-btn ${isWishlisted ? "wishlisted" : ""}" onclick="toggleWishlist(${p.id})" aria-label="Wishlist">
            <i class="fas fa-heart"></i>
          </button>
          <button class="overlay-btn" onclick="openQuickView(${p.id})" aria-label="Quick view">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <div class="rating-stars">${stars}</div>
          <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price-row">
          <div class="product-price">
            <span class="current-price">₹${p.price.toLocaleString()}</span>
            <span class="original-price">₹${p.originalPrice.toLocaleString()}</span>
            <span class="discount-tag">${discount}% off</span>
          </div>
          <button class="add-to-cart-btn ${isInCart ? "added" : ""}" onclick="addToCart(${p.id})" id="atc-${p.id}">
            <i class="fas ${isInCart ? "fa-check" : "fa-shopping-bag"}"></i>
            ${isInCart ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </div>
  `;
}

function generateStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars += '<i class="fas fa-star"></i>';
    else if (i - rating < 1) stars += '<i class="fas fa-star-half-alt"></i>';
    else stars += '<i class="far fa-star"></i>';
  }
  return stars;
}

// ═══════════════════════════════════════════════════════════
// RENDER DEALS
// ═══════════════════════════════════════════════════════════
function renderDeals() {
  const dealProducts = PRODUCTS.filter(p => p.badge === "sale" || p.badge === "hot").slice(0, 4);
  const grid = $("#deals-grid");
  grid.innerHTML = dealProducts.map(p => createProductCard(p)).join("");

  requestAnimationFrame(() => {
    $$(".deals-grid .product-card").forEach((card, i) => {
      setTimeout(() => card.classList.add("revealed"), i * 80);
    });
  });
}

// ═══════════════════════════════════════════════════════════
// RENDER TESTIMONIALS
// ═══════════════════════════════════════════════════════════
function renderTestimonials() {
  const slider = $("#testimonials-slider");
  const dots = $("#slider-dots");

  slider.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="testimonial-card">
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.initials}</div>
        <div class="author-info">
          <strong>${t.name}</strong>
          <span>${t.role}</span>
        </div>
        <div class="author-rating">${"★".repeat(t.rating)}${"☆".repeat(5 - t.rating)}</div>
      </div>
    </div>
  `).join("");

  dots.innerHTML = TESTIMONIALS.map((_, i) => `
    <div class="slider-dot ${i === 0 ? "active" : ""}" data-index="${i}"></div>
  `).join("");

  // Auto-slide
  let currentSlide = 0;
  setInterval(() => {
    currentSlide = (currentSlide + 1) % TESTIMONIALS.length;
    const card = slider.children[currentSlide];
    if (card) {
      card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      $$(".slider-dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
    }
  }, 4000);

  // Dot click
  dots.addEventListener("click", (e) => {
    const dot = e.target.closest(".slider-dot");
    if (!dot) return;
    const index = Number(dot.dataset.index);
    currentSlide = index;
    slider.children[index].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    $$(".slider-dot").forEach((d, i) => d.classList.toggle("active", i === index));
  });
}

// ═══════════════════════════════════════════════════════════
// CART LOGIC
// ═══════════════════════════════════════════════════════════
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  saveCart();
  updateCartUI();
  renderProducts();
  renderDeals();
  showToast(`${product.name} added to cart!`, "success");
  bumpBadge("cart-count");
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
  renderProducts();
  renderDeals();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem("luxecart_cart", JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const countEl = $("#cart-count");
  countEl.textContent = count;

  const itemsContainer = $("#cart-items");
  const emptyEl = $("#cart-empty");
  const footerEl = $("#cart-footer");

  if (cart.length === 0) {
    itemsContainer.style.display = "none";
    emptyEl.style.display = "flex";
    footerEl.style.display = "none";
    return;
  }

  itemsContainer.style.display = "block";
  emptyEl.style.display = "none";
  footerEl.style.display = "block";

  let subtotal = 0;

  itemsContainer.innerHTML = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return "";
    const itemTotal = product.price * item.qty;
    subtotal += itemTotal;

    return `
      <div class="cart-item">
        <div class="cart-item-image">${product.emoji}</div>
        <div class="cart-item-details">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">₹${product.price.toLocaleString()}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
      </div>
    `;
  }).join("");

  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  $("#cart-subtotal").textContent = `₹${subtotal.toLocaleString()}`;
  $("#cart-shipping").textContent = shipping === 0 ? "Free" : `₹${shipping}`;
  $("#cart-total").textContent = `₹${total.toLocaleString()}`;
}

// ═══════════════════════════════════════════════════════════
// WISHLIST LOGIC
// ═══════════════════════════════════════════════════════════
function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`Removed from wishlist`, "info");
  } else {
    wishlist.push(productId);
    showToast(`${product.name} added to wishlist!`, "success");
  }
  localStorage.setItem("luxecart_wishlist", JSON.stringify(wishlist));
  updateWishlistUI();
  renderProducts();
  renderDeals();
  bumpBadge("wishlist-count");
}

function updateWishlistUI() {
  const countEl = $("#wishlist-count");
  countEl.textContent = wishlist.length;

  const itemsContainer = $("#wishlist-items");
  const emptyEl = $("#wishlist-empty");

  if (wishlist.length === 0) {
    itemsContainer.style.display = "none";
    emptyEl.style.display = "flex";
    return;
  }

  itemsContainer.style.display = "block";
  emptyEl.style.display = "none";

  itemsContainer.innerHTML = wishlist.map(id => {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return "";
    return `
      <div class="cart-item">
        <div class="cart-item-image">${product.emoji}</div>
        <div class="cart-item-details">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">₹${product.price.toLocaleString()}</div>
        </div>
        <button class="cart-item-remove" onclick="toggleWishlist(${product.id})"><i class="fas fa-times"></i></button>
      </div>
    `;
  }).join("");
}

// ═══════════════════════════════════════════════════════════
// QUICK VIEW
// ═══════════════════════════════════════════════════════════
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const stars = generateStars(product.rating);
  const isWishlisted = wishlist.includes(product.id);

  const body = $("#quickview-body");
  body.innerHTML = `
    <div class="qv-image">${product.emoji}</div>
    <div class="qv-info">
      <div class="qv-category">${product.category}</div>
      <h2 class="qv-name">${product.name}</h2>
      <div class="qv-rating">
        <span class="stars">${stars}</span>
        <span>${product.rating} (${product.reviews.toLocaleString()} reviews)</span>
      </div>
      <p class="qv-description">${product.description}</p>
      <div class="qv-price">
        <span class="qv-current">₹${product.price.toLocaleString()}</span>
        <span class="qv-original">₹${product.originalPrice.toLocaleString()}</span>
        <span class="qv-discount">${discount}% off</span>
      </div>
      <div class="qv-actions">
        <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}); closeQuickView();">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
        <button class="btn btn-outline ${isWishlisted ? "btn-danger" : ""}" onclick="toggleWishlist(${product.id}); openQuickView(${product.id});">
          <i class="fas fa-heart"></i> ${isWishlisted ? "Wishlisted" : "Wishlist"}
        </button>
      </div>
    </div>
  `;

  $("#quickview-overlay").classList.add("active");
  $("#quickview-modal").classList.add("active");
}

function closeQuickView() {
  $("#quickview-overlay").classList.remove("active");
  $("#quickview-modal").classList.remove("active");
}

// ═══════════════════════════════════════════════════════════
// CHECKOUT
// ═══════════════════════════════════════════════════════════
function openCheckout() {
  if (cart.length === 0) {
    showToast("Your cart is empty!", "error");
    return;
  }

  const subtotal = cart.reduce((sum, item) => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  $("#checkout-total-amount").textContent = `₹${total.toLocaleString()}`;
  closeSidebar("cart");
  setTimeout(() => {
    $("#checkout-overlay").classList.add("active");
    $("#checkout-modal").classList.add("active");
  }, 300);
}

function closeCheckout() {
  $("#checkout-overlay").classList.remove("active");
  $("#checkout-modal").classList.remove("active");
}

function placeOrder(e) {
  e.preventDefault();
  closeCheckout();

  const orderId = "LXC" + Math.random().toString(36).substring(2, 8).toUpperCase();
  $("#order-id").textContent = `#${orderId}`;

  setTimeout(() => {
    $("#success-overlay").classList.add("active");
    $("#success-modal").classList.add("active");
  }, 300);

  // Clear cart
  cart = [];
  saveCart();
  updateCartUI();
  renderProducts();
  renderDeals();
}

function closeSuccess() {
  $("#success-overlay").classList.remove("active");
  $("#success-modal").classList.remove("active");
}

// ═══════════════════════════════════════════════════════════
// SIDEBAR / MODAL CONTROL
// ═══════════════════════════════════════════════════════════
function openSidebar(type) {
  $(`#${type}-overlay`).classList.add("active");
  $(`#${type}-sidebar`).classList.add("active");
}

function closeSidebar(type) {
  $(`#${type}-overlay`).classList.remove("active");
  $(`#${type}-sidebar`).classList.remove("active");
}

// ═══════════════════════════════════════════════════════════
// CATEGORY FILTER
// ═══════════════════════════════════════════════════════════
function filterByCategory(category) {
  currentCategory = category;
  displayedCount = 8;

  // Update active state in nav
  $$(".cat-link").forEach(el => {
    el.classList.toggle("active", el.dataset.category === category);
  });

  renderProducts();

  // Scroll to products
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// ═══════════════════════════════════════════════════════════
// SEARCH
// ═══════════════════════════════════════════════════════════
function handleSearch(e) {
  const term = e.target.value.toLowerCase().trim();
  displayedCount = 24;
  renderProducts();

  // Search suggestions
  const suggestions = $("#search-suggestions");
  if (term.length < 2) {
    suggestions.classList.remove("active");
    return;
  }

  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(term) ||
    p.category.toLowerCase().includes(term)
  ).slice(0, 5);

  if (matches.length === 0) {
    suggestions.classList.remove("active");
    return;
  }

  suggestions.innerHTML = matches.map(p => `
    <div class="suggestion-item" onclick="openQuickView(${p.id}); $('#search-suggestions').classList.remove('active');">
      <div class="sugg-emoji">${p.emoji}</div>
      <div class="sugg-info">
        <div class="sugg-name">${p.name}</div>
        <div class="sugg-price">₹${p.price.toLocaleString()}</div>
      </div>
    </div>
  `).join("");
  suggestions.classList.add("active");
}

// ═══════════════════════════════════════════════════════════
// COUNTDOWN TIMER
// ═══════════════════════════════════════════════════════════
function startCountdown() {
  // Count down 8 hours from now
  let totalSeconds = 8 * 3600;

  function update() {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const hEl = $("#cd-hours");
    const mEl = $("#cd-minutes");
    const sEl = $("#cd-seconds");
    if (hEl) hEl.textContent = String(hrs).padStart(2, "0");
    if (mEl) mEl.textContent = String(mins).padStart(2, "0");
    if (sEl) sEl.textContent = String(secs).padStart(2, "0");

    if (totalSeconds > 0) totalSeconds--;
  }

  update();
  setInterval(update, 1000);
}

// ═══════════════════════════════════════════════════════════
// TOAST NOTIFICATIONS
// ═══════════════════════════════════════════════════════════
function showToast(message, type = "success") {
  const container = $("#toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  const icons = { success: "fa-check", error: "fa-exclamation", info: "fa-info" };

  toast.innerHTML = `
    <div class="toast-icon"><i class="fas ${icons[type] || icons.success}"></i></div>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.classList.add('removing'); setTimeout(() => this.parentElement.remove(), 350);">
      <i class="fas fa-times"></i>
    </button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("removing");
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

// ═══════════════════════════════════════════════════════════
// BADGE BUMP ANIMATION
// ═══════════════════════════════════════════════════════════
function bumpBadge(id) {
  const el = $(`#${id}`);
  el.classList.add("bump");
  setTimeout(() => el.classList.remove("bump"), 300);
}

// ═══════════════════════════════════════════════════════════
// SCROLL ANIMATIONS
// ═══════════════════════════════════════════════════════════
function initAnimations() {
  // Intersection observer for reveal animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  $$(".reveal").forEach(el => observer.observe(el));

  // Header scroll
  window.addEventListener("scroll", () => {
    const header = $("#site-header");
    header.classList.toggle("scrolled", window.scrollY > 60);

    // Scroll to top button
    const scrollBtn = $("#scroll-top");
    scrollBtn.classList.toggle("visible", window.scrollY > 400);
  });

  // Hero stat counter animation
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector(".hero-stats");
  if (heroStats) statObserver.observe(heroStats);
}

function animateCounters() {
  $$(".stat-number").forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  });
}

// ═══════════════════════════════════════════════════════════
// EVENT LISTENERS
// ═══════════════════════════════════════════════════════════
function initEventListeners() {
  // Theme toggle
  $("#theme-toggle").addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  // Cart sidebar
  $("#cart-toggle").addEventListener("click", () => openSidebar("cart"));
  $("#cart-close").addEventListener("click", () => closeSidebar("cart"));
  $("#cart-overlay").addEventListener("click", () => closeSidebar("cart"));

  // Wishlist sidebar
  $("#wishlist-toggle").addEventListener("click", () => openSidebar("wishlist"));
  $("#wishlist-close").addEventListener("click", () => closeSidebar("wishlist"));
  $("#wishlist-overlay").addEventListener("click", () => closeSidebar("wishlist"));

  // Quick view
  $("#quickview-close").addEventListener("click", closeQuickView);
  $("#quickview-overlay").addEventListener("click", closeQuickView);

  // Checkout
  $("#checkout-btn").addEventListener("click", openCheckout);
  $("#checkout-close").addEventListener("click", closeCheckout);
  $("#checkout-overlay").addEventListener("click", closeCheckout);
  $("#checkout-form").addEventListener("submit", placeOrder);

  // Success modal
  $("#success-close-btn").addEventListener("click", closeSuccess);
  $("#success-overlay").addEventListener("click", closeSuccess);

  // Payment option active state
  $$(".payment-option input").forEach(input => {
    input.addEventListener("change", () => {
      $$(".payment-option").forEach(opt => opt.classList.remove("active"));
      input.closest(".payment-option").classList.add("active");
    });
  });

  // Search
  $("#search-input").addEventListener("input", handleSearch);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-bar")) {
      $("#search-suggestions").classList.remove("active");
    }
  });

  // Category nav links
  $$(".cat-link").forEach(btn => {
    btn.addEventListener("click", () => filterByCategory(btn.dataset.category));
  });

  // Mobile menu
  $("#mobile-menu-btn").addEventListener("click", () => {
    $("#mobile-menu").classList.add("active");
    $("#mobile-menu-overlay").classList.add("active");
  });

  $("#mobile-menu-close").addEventListener("click", () => {
    $("#mobile-menu").classList.remove("active");
    $("#mobile-menu-overlay").classList.remove("active");
  });

  $("#mobile-menu-overlay").addEventListener("click", () => {
    $("#mobile-menu").classList.remove("active");
    $("#mobile-menu-overlay").classList.remove("active");
  });

  // Mobile nav links
  $$(".mobile-nav-links a").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      filterByCategory(link.dataset.category);
      $("#mobile-menu").classList.remove("active");
      $("#mobile-menu-overlay").classList.remove("active");
    });
  });

  // Mobile search
  $("#mobile-search").addEventListener("input", (e) => {
    $("#search-input").value = e.target.value;
    displayedCount = 24;
    renderProducts();
  });

  // Filters
  $("#sort-select").addEventListener("change", renderProducts);
  $("#price-filter").addEventListener("change", () => { displayedCount = 24; renderProducts(); });
  $("#rating-filter").addEventListener("change", () => { displayedCount = 24; renderProducts(); });

  // Load more
  $("#load-more-btn").addEventListener("click", () => {
    displayedCount += 8;
    renderProducts();
  });

  // Scroll to top
  $("#scroll-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Newsletter
  $("#newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#newsletter-email").value;
    if (email) {
      showToast("Subscribed successfully! Check your inbox for 20% off coupon.", "success");
      $("#newsletter-email").value = "";
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSidebar("cart");
      closeSidebar("wishlist");
      closeQuickView();
      closeCheckout();
      closeSuccess();
      $("#mobile-menu").classList.remove("active");
      $("#mobile-menu-overlay").classList.remove("active");
    }
  });
}
