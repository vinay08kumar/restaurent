'use strict';

/* ══════════════════════════════════════════════════════════════
    0.  GLOBAL CONFIG
═══════════════════════════════════════════════════════════════ */
const CONFIG = {
  RESTAURANT_WA_NUMBER: '+918919695571',
  TAX_RATE: 0.05,
  DEFAULT_ADDRESS: 'Dine In – Aj Drive In',
  RESTAURANT_NAME: 'Aj Drive In',
  CURRENCY_SYMBOL: '₹',
};

/* ══════════════════════════════════════════════════════════════
    1.  DATA
═══════════════════════════════════════════════════════════════ */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDRSKKj1WeYiwy89K3i4l0_2O1bPtlAvlM",
  authDomain: "restaurent-08.firebaseapp.com",
  projectId: "restaurent-08",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


window.placeOrder = async function () {

  // Example cart (you already have something like this)
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if (!name || !phone || cart.length === 0) {
    alert("Fill details and add items to cart!");
    return;
  }

  await addDoc(collection(db, "orders"), {
    name,
    phone,
    items: cart,   // 🔥 full cart stored
    status: "pending",
    time: new Date()
  });

  localStorage.removeItem("cart"); // clear cart

  alert("Order placed successfully!");
};
const MENU_DATA = [
  { id: 1, name: 'Chilli Gobi (Dry)', cat: 'starters', desc: 'Golden-fried cauliflower florets tossed in a spicy soy-garlic glaze', price: 140, rating: 4.8, reviews: 124, veg: true, img: 'image/img1.png', badge: "Chef's Pick", featured: true },
  { id: 2, name: 'Veg Manchurian (Dry)', cat: 'starters', desc: 'fried vegetable balls coated in a luscious, dark ginger-garlic sauce', price: 250, rating: 4.6, reviews: 89, veg: false, img: 'image/img2.png', badge: 'Popular', featured: false },
  { id: 3, name: 'Chicken Dum Biryani Platter', cat: 'starters', desc: 'aromatic basmati rice layered with succulent pieces of meat. Served alongside a portion of Chilli Chicken, creamy raita, and spicy salan', price: 420, rating: 4.9, reviews: 67, veg: true, img: 'image/img3.png', badge: 'New', featured: false },
  { id: 4, name: 'Spiced Lamb Keema Crostini', cat: 'starters', desc: 'Slow-cooked minced lamb on crispy crostini with pickled onion', price: 490, rating: 4.7, reviews: 102, veg: false, img: 'image/img2.png', badge: '', featured: false },
  { id: 5, name: 'Egg Fried Rice', cat: 'mains', desc: 'high-heat wok-tossed specialty, perfect for those who like their rice savory and filling', price: 250, rating: 3.0, reviews: 201, veg: false, img: 'image/img20.png', badge: "popular", featured: true },
  { id: 6, name: 'Fried Momos / Crispy Dumplings', cat: 'mains', desc: 'golden-brown fried dumplings served in a partitioned plate with a generous swirl of eggless mayonnaise.', price: 980, rating: 4.8, reviews: 156, veg: false, img: 'image/img5.png', badge: "chef's pick", featured: true },
  { id: 7, name: 'Loaded Chicken Pizza', cat: 'mains', desc: 'A thick, fluffy crust acting as a bed for chunky fried chicken bits, rings of red onion, and melted cheese slices draped over the top', price: 480, rating: 4.7, reviews: 134, veg: true, img: 'image/img7.png', badge: 'Veg', featured: true },
  { id: 8, name: 'Slow Braised Short Rib', cat: 'mains', desc: '48-hour braised beef short rib with potato puree & herbs', price: 1380, rating: 4.9, reviews: 88, veg: false, img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80', badge: '', featured: false },
  { id: 9, name: ' Farmhouse Thin Crust Pizza', cat: 'mains', desc: 'topped with a molten layer of mozzarella, sweet corn, red onions, and green capsicum.', price: 680, rating: 4.8, reviews: 245, veg: false, img: 'image/img6.png', badge: 'Bestseller', featured: false },
  { id: 10, name: 'Crispy Veg/Chicken Burger', cat: 'mains', desc: 'A toasted sesame bun housing a thick, breaded patty, layered with fresh green bell pepper rings and a creamy sauce', price: 340, rating: 4.6, reviews: 72, veg: true, img: 'image/img9.png', badge: 'Veg', featured: false },
  { id: 11, name: 'Paneer Tikka  ', cat: 'Starter', desc: 'Thick slabs of fresh cottage cheese marinated in a spiced yogurt blend, skewered with onions and peppers, and charred to perfection in a tandoor. Served with a tangy mint chutney (hari chutney)', price: 380, rating: 4.9, reviews: 189, veg: true, img: 'image/img17.png', badge: 'Popular', featured: true },
  { id: 12, name: 'Hot & Sour Soup / Manchow Soup', cat: 'soup', desc: 'A steaming bowl of spicy and tangy vegetable broth, thickened perfectly and topped with a generous nest of crispy fried noodles', price: 320, rating: 4.7, reviews: 94, veg: true, img: 'image/img19.png', badge: 'New', featured: false },
  { id: 13, name: 'Gulab Jamun Tiramisu', cat: 'desserts', desc: 'East-meets-West fusion with rose-soaked gulab jamun layers', price: 350, rating: 4.8, reviews: 112, veg: true, img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80', badge: 'Fusion', featured: false },
  { id: 14, name: 'Crispy Chilli Chicken (Dry)', cat: 'staterr', desc: 'succulent pieces of fried chicken tossed in a dark, umami-rich gravy of soy sauce, green chillies, and spring onions', price: 350, rating: 4.9, reviews: 203, veg: true, img: 'image/img18.png', badge: 'Signature', featured: false },
  { id: 15, name: 'cold drinks', cat: 'drinks', desc: 'Chilled lychee juice with rose syrup, mint & tonic water', price: 80, rating: 4.6, reviews: 88, veg: true, img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80', badge: '', featured: false },
  { id: 16, name: 'Blue Lagoon Mocktail', cat: 'drinks', desc: 'blue citrus-based cooler served in a tall pilsner glass. Garnished with a lime wedge and fresh mint leaves', price: 120, rating: 4.7, reviews: 76, veg: true, img: 'image/img8.png', badge: 'Unique', featured: false },
];

const TESTIMONIALS = [
  { name: 'Jodmat Vaman Bhat', quote: "I dined at AJ Drive-In Restaurant, and my experience was a mix of highs and lows. The Andhra chicken was absolutely delicious... Despite the sweet naan hiccup, I left the restaurant with a full belly and a happy wallet.", rating: 5, img: 'https://lh3.googleusercontent.com/a-/ALV-UjXRK7PWAj4Ki-ENgneeK6xX_PMjIbwUG4kqqzVET-lPjsvJiyl2=w112-h112-p-rp-mo-ba6-br100' },
  { name: 'Poojith Jay', quote: 'Food tastes delicious, it has great outdoor dining ambience too and i feel there is still room for improvement in servicing.', rating: 5, img: 'https://lh3.googleusercontent.com/a-/ALV-UjV1qzbDsLOYIx9FA4clbCid2QOiH4Aw52bw_rbYh7H_NI6o2Ixucw=w56-h56-p-rp-mo-ba5-br100' },
  { name: 'Adinarayana kuna', quote: "Ordered 3 dishes... Apollo fish it's fine to eat. Mughalai Biryani Worse taste and makeup with Masala.", rating: 1, img: 'https://lh3.googleusercontent.com/a/ACg8ocLa9jUJXFNyYXngDhvjpxrOpnd1WOJv4JsJeSAwR3lsTAjzuwIu=w56-h56-p-rp-mo-ba3-br100' },
  { name: 'Anup kumar', quote: 'Had very bad experience overall. I have been to the restaurant with my family on Sunday there was huge rush. No proper management...', rating: 1, img: 'https://lh3.googleusercontent.com/a-/ALV-UjW3__Jc_jNbtQ0ZchuU13BP5EShS2Tsbar7gAaIkdf1w78EtsNo9w=w56-h56-p-rp-mo-ba3-br100' },
  { name: 'Sri Nivas', quote: 'As a chef myself, I\'m critical. But here, I was just a guest. The butter chicken was nostalgic yet innovative. Chef Arjun is a true artist.', rating: 5, img: 'https://lh3.googleusercontent.com/a-/ALV-UjV3A6KVB7Tpeilp8zN_-7LRTeenq-OSJkoCdZfWVpYrHPw5puqGxg=w56-h56-p-rp-mo-ba4-br100' },
];

const GALLERY_ITEMS = [
  { img: 'image/img17.png', cat: 'ambience', caption: 'Main Dining Hall', wide: true },
  { img: 'image/img12.png', cat: 'food', caption: 'Wood-Fired Lamb Chops', wide: false },
  { img: 'image/img6.png', cat: 'ambience', caption: 'Private Dining Room', wide: false, tall: true },
  { img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80', cat: 'food', caption: 'Chocolate Lava Cake', wide: false },
  { img: 'image/img16.png', cat: 'events', caption: 'Anniversary Gala Night', wide: true },
  { img: 'image/img20.png', cat: 'ambience', caption: 'Ember Bar Lounge', wide: false },
  { img: 'image/img21.png', cat: 'food', caption: "Chef's Tasting Menu", wide: false },
  { img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80', cat: 'events', caption: 'Live Jazz Evenings', wide: false },
  { img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80', cat: 'food', caption: 'Short Rib Perfection', wide: false },
];

const OFFERS_DATA = [
  { icon: '🍽️', discount: '20% OFF', title: 'Weekday Lunch Special', desc: 'Monday–Thursday 12–3 pm. Minimum 2 guests.', code: 'WELCOME' },
  { icon: '💍', discount: 'Free Dessert', title: 'Anniversary Celebration', desc: 'Show your anniversary date for a complimentary dessert.', code: 'ANNIV24' },
  { icon: '👪', discount: 'Kids Eat Free', title: 'Family Sunday Brunch', desc: 'One child under 12 eats free per adult meal on Sundays.', code: 'FAMILY24' },
  { icon: '🎂', discount: 'Birthday Treat', title: 'Birthday Special', desc: 'Dine on your birthday and receive a surprise from the chef.', code: 'BDAY24' },
];

const EVENTS_DATA = [
  { title: 'Wine & Dine Evening', date: '28', month: 'Dec', time: '7:00 PM', seats: 24, price: '₹2,500/person', desc: 'A curated 5-course pairing with wines from around the globe.', img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80' },
  { title: 'Live Jazz & Tapas Night', date: '31', month: 'Dec', time: '8:00 PM', seats: 40, price: '₹1,800/person', desc: 'Ring in the new year with soulful jazz and handcrafted tapas.', img: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=600&q=80' },
  { title: 'Master Chef Workshop', date: '5', month: 'Jan', time: '11:00 AM', seats: 12, price: '₹3,500/person', desc: 'A hands-on cooking class with Chef Arjun Mehta.', img: 'image/img21.png' },
];

const COUPONS = { 'WELCOME': 0.20, 'BDAY24': 0.25, 'FAMILY24': 0.10, 'ANNIV24': 0.15 };

const TRANSLATIONS = {
  en: { 'hero-subtitle': ' Vishakapatnam, India', 'hero-title': 'Where Every Meal Tells a Story', 'hero-desc': 'Handcrafted dishes. Intimate ambience. Memories that last a lifetime.', 'hero-cta1': 'Book a Table', 'hero-cta2': 'Explore Menu', 'stat1': 'Years of Excellence', 'stat2': 'Menu Items', 'stat3': 'Happy Guests', 'stat4': 'Awards Won', 'feat-title': 'Featured Dishes', 'feat-sub': 'Handpicked by our Executive Chef', 'feat-btn': 'View Full Menu', 'about-title': 'A Legacy of Passion & Flavor', 'about-p1': 'Founded in 2009 by Chef Arjun Mehta, Aj Drive In began as a 12-seat bistro.', 'about-p2': "Today we are Vishakapatnam's most celebrated dining destination.", 'vision': 'To redefine Indian fine dining by celebrating heritage ingredients with contemporary technique.', 'menu-title': 'Our Menu', 'menu-sub': 'Every dish crafted with local ingredients and global inspiration', 'search-dishes': 'Search dishes...', 'gal-title': 'Gallery', 'gal-sub': 'A glimpse into our world of flavors', 'test-title': 'What Our Guests Say', 'res-title': 'Book a Table', 'res-sub': 'Reservations recommended for dinner service.', 'ev-title': 'Events & Experiences', 'ev-sub': 'Special evenings worth dressing up for', 'nl-title': 'Get Exclusive Offers', 'nl-sub': 'Subscribe for seasonal menus, events, and offers.', 'nl-btn': 'Subscribe', 'con-title': 'Get In Touch', 'con-sub': "We're here to make your experience perfect" },
};

// 🔥 GLOBAL DATA
let MOCK_ORDERS = JSON.parse(localStorage.getItem("restaurant_orders")) || [];

function saveOrders() {
  localStorage.setItem("restaurant_orders", JSON.stringify(MOCK_ORDERS));
}

function generateOrderId() {
  return "AJ-" + Math.floor(100000 + Math.random() * 900000);
}

function createOrder(orderData, specificId = null) {
  const id = specificId || generateOrderId();
  const order = {
    id,
    ...orderData,
    status: "preparing",
    time: new Date().toLocaleString()
  };
  MOCK_ORDERS.push(order);
  saveOrders();
  return id;
}

/* ══════════════════════════════════════════════════════════════
    2.  STATE MANAGER
═══════════════════════════════════════════════════════════════ */
const StateManager = (() => {
  let _cart = _loadCart();
  let _discountRate = 0;
  let _couponCode = null;
  const _subs = [];

  function _loadCart() {
    try { return JSON.parse(localStorage.getItem('ember_cart') || '[]'); }
    catch { return []; }
  }

  function _save() {
    try { localStorage.setItem('ember_cart', JSON.stringify(_cart)); }
    catch (e) { console.warn('localStorage unavailable', e); }
  }

  function computeBill() {
    const subtotal = _cart.reduce((s, c) => s + c.price * c.qty, 0);
    const discount = Math.round(subtotal * _discountRate);
    const taxable = subtotal - discount;
    const tax = Math.round(taxable * CONFIG.TAX_RATE);
    const grandTotal = taxable + tax;
    return { subtotal, discount, taxable, tax, grandTotal };
  }

  function _commit() {
    _save();
    const state = { cart: _cart, bill: computeBill(), couponCode: _couponCode };
    _subs.forEach(fn => { try { fn(state); } catch (e) { console.error('StateManager subscriber error:', e); } });
  }

  function addItem(id) {
    const product = MENU_DATA.find(d => d.id === id);
    if (!product) return null;
    const existing = _cart.find(c => c.id === id);
    existing ? existing.qty++ : _cart.push({ ...product, qty: 1 });
    _commit();
    return product.name;
  }

  function removeItem(id) { _cart = _cart.filter(c => c.id !== id); _commit(); }

  function updateQty(id, delta) {
    const item = _cart.find(c => c.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    _commit();
  }

  function applyCoupon(code) {
    const rate = COUPONS[code.toUpperCase().trim()];
    if (rate === undefined) return { ok: false };
    _discountRate = rate;
    _couponCode = code.toUpperCase().trim();
    _commit();
    return { ok: true, rate };
  }
  function clearCart() {
    _cart = [];
    _discountRate = 0;
    _couponCode = null;
    _commit();
  }

  function getSnapshot() { return { items: _cart.map(c => ({ ...c })), ...computeBill() }; }
  function subscribe(fn) { _subs.push(fn); }
  function getCart() { return _cart; }
  function getBill() { return computeBill(); }
  function getItemCount() { return _cart.reduce((s, c) => s + c.qty, 0); }
  function isEmpty() { return _cart.length === 0; }
  function getCouponCode() { return _couponCode; }
  function getDiscountRate() { return _discountRate; }

  return { addItem, removeItem, updateQty, applyCoupon, clearCart, getCart, getBill, getItemCount, isEmpty, getSnapshot, getCouponCode, getDiscountRate, subscribe };
})();

/* ══════════════════════════════════════════════════════════════
    3.  DOM UTILITIES
═══════════════════════════════════════════════════════════════ */
const $id = id => document.getElementById(id);
const $q = sel => document.querySelector(sel);
const $qa = sel => document.querySelectorAll(sel);
const val = id => $id(id)?.value?.trim() ?? '';
const setText = (id, txt) => { const el = $id(id); if (el) el.textContent = txt; };

function showToast(msg, type = 'success') {
  const t = $id('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = `toast show ${type}`;
  clearTimeout(t._tid);
  t._tid = setTimeout(() => { t.className = 'toast'; }, 3200);
}

/* ══════════════════════════════════════════════════════════════
    4.  BOOT
═══════════════════════════════════════════════════════════════ */
window.addEventListener('load', () => {
  const loader = $id('loader');
  if (!loader) return;
  setTimeout(() => { loader.classList.add('fade-out'); setTimeout(() => loader.remove(), 700); }, 1800);
});

/* ══════════════════════════════════════════════════════════════
    5.  UI INIT
═══════════════════════════════════════════════════════════════ */
function initUI() {
  initCart();
  initNavbar(); initHamburger(); initSmoothScroll(); initScrollSpy(); initScrollTop();
  initParallax(); initCounters(); initHeroParticles();
  renderFeaturedDishes(); renderMenuGrid(); initMenuFilters();
  renderGallery(); initGalleryFilters(); initLightbox();
  renderTestimonials(); initTestimonialSlider(); initReviewForm();
  renderTableAvailability(); renderOffers(); renderEvents();
  initCoupon(); initOrderTracking(); initNewsletter();
  initContactForm(); initReservationForm(); initDateConstraints();
  initAuthModal(); initAdminDashboard();
  initLangSwitcher();
}

/* ══════════════════════════════════════════════════════════════
    6.  NAVIGATION & PARALLAX (Unchanged)
═══════════════════════════════════════════════════════════════ */
function initNavbar() {
  const nb = $id('navbar');
  if (!nb) return;
  window.addEventListener('scroll', () => nb.classList.toggle('scrolled', window.scrollY > 50), { passive: true });
}

function initHamburger() {
  const b = $id('hamburger');
  const nl = $id('navLinks');
  if (!b || !nl) return;
  b.addEventListener('click', () => { b.classList.toggle('open'); nl.classList.toggle('open'); });
  $qa('.nav-link').forEach(l => l.addEventListener('click', () => { b.classList.remove('open'); nl.classList.remove('open'); }));
}

function initSmoothScroll() {
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-scroll]');
    if (!el) return;
    e.preventDefault();
    document.getElementById(el.dataset.scroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function initScrollSpy() {
  const secs = $qa('section[id]');
  const links = $qa('.nav-link');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.remove('active'));
      $q(`.nav-link[data-scroll="${e.target.id}"]`)?.classList.add('active');
    });
  }, { threshold: 0.3 });
  secs.forEach(s => obs.observe(s));
}

function initScrollTop() {
  const btn = $id('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initParallax() {
  const targets = [
    { wrap: $id('heroParallax'), speed: 0.30 },
    { wrap: $id('reservationParallax'), speed: 0.25 },
    { wrap: $id('offersParallax'), speed: 0.20 },
  ];
  function tick() {
    const sy = window.scrollY;
    targets.forEach(({ wrap, speed }) => {
      if (!wrap) return;
      const img = wrap.querySelector('img');
      const sect = wrap.closest('section');
      if (!img || !sect) return;
      img.style.transform = `translateY(${(sect.getBoundingClientRect().top + sy) * speed * 0.3}px)`;
    });
  }
  window.addEventListener('scroll', tick, { passive: true });
  tick();
}

/* ══════════════════════════════════════════════════════════════
    8-16. VARIOUS RENDER FUNCTIONS (Unchanged)
═══════════════════════════════════════════════════════════════ */
function initHeroParticles() {
  const hero = $q('.hero-section');
  if (!hero) return;
  for (let i = 0; i < 8; i++) {
    const p = document.createElement('div');
    Object.assign(p.style, {
      position: 'absolute', borderRadius: '50%', pointerEvents: 'none', zIndex: '1',
      width: `${Math.random() * 6 + 2}px`, height: `${Math.random() * 6 + 2}px`,
      background: `rgba(245,192,110,${(Math.random() * .4 + .1).toFixed(2)})`,
      left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
      animation: `floatP ${Math.random() * 6 + 4}s ease-in-out ${Math.random() * 3}s infinite alternate`,
    });
    hero.appendChild(p);
  }
  if (!$id('_pStyle')) {
    const s = document.createElement('style'); s.id = '_pStyle';
    s.textContent = '@keyframes floatP{from{transform:translate(0,0)rotate(0deg)}to{transform:translate(20px,-30px)rotate(180deg)}}';
    document.head.appendChild(s);
  }
}

function initCounters() {
  const nums = $qa('.stat-num');
  let fired = false;
  const hero = $q('.hero-section');
  if (!hero) return;
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || fired) return;
    fired = true;
    nums.forEach(el => {
      const target = +el.dataset.target;
      const step = target / (2000 / 16);
      let cur = 0;
      const t = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = Math.floor(cur);
        if (cur >= target) clearInterval(t);
      }, 16);
    });
  }, { threshold: 0.5 }).observe(hero);
}

function renderFeaturedDishes() {
  const grid = $id('featuredGrid');
  if (!grid) return;
  grid.innerHTML = MENU_DATA.filter(d => d.featured).slice(0, 4).map(dishCardHTML).join('');
}

function dishCardHTML(d) {
  const stars = '★'.repeat(Math.round(d.rating)) + '☆'.repeat(5 - Math.round(d.rating));
  return `
<div class="dish-card" data-aos="fade-up">
<div class="dish-card-img">
    <img src="${d.img}" alt="${d.name}" loading="lazy"/>
    ${d.badge ? `<span class="dish-badge ${d.veg ? 'veg' : ''}">${d.badge}</span>` : ''}
</div>
<div class="dish-card-body">
    <h3>${d.name}</h3><p>${d.desc}</p>
    <div class="dish-card-footer">
    <div>
        <div class="dish-price">${CONFIG.CURRENCY_SYMBOL}${d.price}</div>
        <div class="dish-rating">${stars} <span>(${d.reviews})</span></div>
    </div>
    <button class="add-to-cart-btn" data-action="add" data-id="${d.id}">
        <i class="fas fa-plus"></i> Add
    </button>
    </div>
</div>
</div>`;
}

function renderMenuGrid(cat = 'all', query = '', sort = 'default') {
  const grid = $id('menuGrid');
  if (!grid) return;
  let items = MENU_DATA.filter(d =>
    (cat === 'all' || d.cat === cat) &&
    (!query || d.name.toLowerCase().includes(query.toLowerCase()) || d.desc.toLowerCase().includes(query.toLowerCase()))
  );
  if (sort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);
  if (sort === 'rating') items = [...items].sort((a, b) => b.rating - a.rating);
  if (!items.length) { grid.innerHTML = `<p style="text-align:center;color:var(--text-light);grid-column:1/-1;padding:40px">No dishes found.</p>`; return; }
  grid.innerHTML = items.map(d => `
<div class="menu-item" data-aos="fade-up">
    <div class="menu-item-img"><img src="${d.img}" alt="${d.name}" loading="lazy"/></div>
    <div class="menu-item-info">
    <h4>${d.name} <span class="${d.veg ? 'menu-veg-dot' : 'menu-nonveg-dot'}"></span></h4>
    <p>${d.desc}</p>
    <div class="menu-item-footer">
        <span class="menu-item-price">${CONFIG.CURRENCY_SYMBOL}${d.price}</span>
        <button class="menu-add-btn" data-action="add" data-id="${d.id}" title="Add to cart">
        <i class="fas fa-plus"></i>
        </button>
    </div>
    </div>
</div>`).join('');
}

function initMenuFilters() {
  const tabs = $qa('.menu-tab');
  const srch = $id('menuSearch');
  const sort = $id('menuSort');
  let cat = 'all', q = '', s = 'default';
  tabs.forEach(t => t.addEventListener('click', () => { tabs.forEach(x => x.classList.remove('active')); t.classList.add('active'); cat = t.dataset.cat; renderMenuGrid(cat, q, s); }));
  srch?.addEventListener('input', () => { q = srch.value; renderMenuGrid(cat, q, s); });
  sort?.addEventListener('change', () => { s = sort.value; renderMenuGrid(cat, q, s); });
}

let _galleryImages = [];
let _lbIdx = 0;

function renderGallery(cat = 'all') {
  const grid = $id('galleryGrid');
  if (!grid) return;
  const items = cat === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(g => g.cat === cat);
  _galleryImages = items.map(g => ({ src: g.img, caption: g.caption }));
  grid.innerHTML = items.map((g, i) => `
<div class="gallery-item ${g.wide ? 'wide' : ''} ${g.tall ? 'tall' : ''}" data-gidx="${i}">
    <img src="${g.img}" alt="${g.caption}" loading="lazy"/>
    <div class="gallery-overlay"><span class="gallery-caption">${g.caption}</span></div>
    <div class="gallery-zoom"><i class="fas fa-search-plus"></i></div>
</div>`).join('');
}

function initGalleryFilters() {
  $qa('.gallery-tab').forEach(t => t.addEventListener('click', () => {
    $qa('.gallery-tab').forEach(x => x.classList.remove('active')); t.classList.add('active'); renderGallery(t.dataset.gcat);
  }));
  $id('galleryGrid')?.addEventListener('click', e => {
    const item = e.target.closest('.gallery-item');
    if (item) openLightbox(+item.dataset.gidx);
  });
}

function openLightbox(idx) {
  _lbIdx = idx;
  const item = _galleryImages[idx]; if (!item) return;
  const lb = $id('lightbox');
  const img = $id('lightboxImg');
  const cap = $id('lightboxCaption');
  if (!lb || !img) return;
  img.src = item.src;
  if (cap) cap.textContent = item.caption;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function initLightbox() {
  const lb = $id('lightbox'); if (!lb) return;
  const hide = () => { lb.classList.remove('active'); document.body.style.overflow = ''; };
  $id('lightboxClose')?.addEventListener('click', hide);
  lb.addEventListener('click', e => { if (e.target === lb) hide(); });
  $id('lightboxPrev')?.addEventListener('click', () => openLightbox((_lbIdx - 1 + _galleryImages.length) % _galleryImages.length));
  $id('lightboxNext')?.addEventListener('click', () => openLightbox((_lbIdx + 1) % _galleryImages.length));
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('active')) return;
    if (e.key === 'Escape') hide();
    if (e.key === 'ArrowLeft') openLightbox((_lbIdx - 1 + _galleryImages.length) % _galleryImages.length);
    if (e.key === 'ArrowRight') openLightbox((_lbIdx + 1) % _galleryImages.length);
  });
}

let _testIdx = 0;
function renderTestimonials() {
  const track = $id('testimonialsTrack');
  const dots = $id('sliderDots');
  if (!track) return;
  track.innerHTML = TESTIMONIALS.map(t => `
<div class="testimonial-card">
    <p class="test-quote">${t.quote}</p>
    <div class="test-author">
    <div class="test-avatar"><img src="${t.img}" alt="${t.name}" loading="lazy"/></div>
    <div>
        <div class="test-name">${t.name}</div>
        <div class="test-role">${t.role || 'Guest'}</div>
        <div class="test-stars">${'★'.repeat(t.rating)}</div>
    </div>
    </div>
</div>`).join('');
  if (dots) {
    dots.innerHTML = TESTIMONIALS.map((_, i) => `<div class="slider-dot ${i === 0 ? 'active' : ''}" data-dot="${i}"></div>`).join('');
    dots.addEventListener('click', e => { const d = e.target.closest('.slider-dot'); if (d) goToSlide(+d.dataset.dot); });
  }
}

function goToSlide(idx) {
  _testIdx = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
  const t = $id('testimonialsTrack');
  if (t) t.style.transform = `translateX(-${_testIdx * 100}%)`;
  $qa('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === _testIdx));
}

function initTestimonialSlider() {
  $id('testPrev')?.addEventListener('click', () => goToSlide(_testIdx - 1));
  $id('testNext')?.addEventListener('click', () => goToSlide(_testIdx + 1));
  setInterval(() => goToSlide(_testIdx + 1), 5500);
}

function initReviewForm() {
  let uRating = 0;
  const stars = $qa('#starRating i');
  stars.forEach(s => {
    s.addEventListener('mouseover', () => stars.forEach((x, i) => x.classList.toggle('active', i < +s.dataset.val)));
    s.addEventListener('mouseleave', () => stars.forEach((x, i) => x.classList.toggle('active', i < uRating)));
    s.addEventListener('click', () => { uRating = +s.dataset.val; stars.forEach((x, i) => x.classList.toggle('active', i < uRating)); });
  });
  $id('submitReview')?.addEventListener('click', () => {
    const name = val('reviewName'), text = val('reviewText');
    if (!name || !text || uRating === 0) { showToast('Please fill in name, review, and select a rating.', 'error'); return; }
    TESTIMONIALS.unshift({ name, role: 'Verified Guest', quote: text, rating: uRating, img: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=c0392b&color=fff&size=150` });
    renderTestimonials(); initTestimonialSlider();
    const n = $id('reviewName'); if (n) n.value = '';
    const tx = $id('reviewText'); if (tx) tx.value = '';
    uRating = 0; stars.forEach(s => s.classList.remove('active'));
    showToast('🌟 Thank you for your review!');
  });
}

function initReservationForm() {
  const form = $id('reservationForm'); if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateReservation()) return;
    const btn = $id('resSubmitBtn');
    if (btn) { btn.innerHTML = '<span>Processing…</span> <i class="fas fa-spinner fa-spin"></i>'; btn.disabled = true; }
    setTimeout(() => {
      const d = $id('confirmDetails');
      if (d) d.innerHTML = `<strong>Name:</strong> ${val('resName')}<br/>
    <strong>Date:</strong> ${new Date(val('resDate')).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}<br/>
    <strong>Time:</strong> ${val('resTime')}<br/><strong>Guests:</strong> ${val('resGuests')}<br/>
    <strong>Email:</strong> ${val('resEmail')}<br/>
    ${val('resOccasion') ? `<strong>Occasion:</strong> ${val('resOccasion')[0].toUpperCase() + val('resOccasion').slice(1)}<br/>` : ''}
    <br/><em>Confirmation sent to ${val('resEmail')}</em>`;
      form.style.display = 'none';
      const c = $id('reservationConfirmation'); if (c) c.style.display = 'block';
      showToast('🎉 Reservation confirmed!');
    }, 1200);
  });
  $id('newReservationBtn')?.addEventListener('click', () => {
    form.style.display = '';
    const c = $id('reservationConfirmation'); if (c) c.style.display = 'none';
    form.reset();
    const btn = $id('resSubmitBtn');
    if (btn) { btn.innerHTML = '<span>Confirm Reservation</span><i class="fas fa-arrow-right"></i>'; btn.disabled = false; }
  });
}

function validateReservation() {
  const rules = [
    { id: 'resName', err: 'nameErr', ok: v => v.length >= 2, msg: 'Please enter your full name.' },
    { id: 'resPhone', err: 'phoneErr', ok: v => /^[\+\d\s\-]{8,}$/.test(v), msg: 'Please enter a valid phone.' },
    { id: 'resEmail', err: 'emailErr', ok: v => /\S+@\S+\.\S+/.test(v), msg: 'Please enter a valid email.' },
    { id: 'resGuests', err: 'guestsErr', ok: v => v !== '', msg: 'Please select number of guests.' },
    { id: 'resDate', err: 'dateErr', ok: v => v !== '', msg: 'Please select a date.' },
    { id: 'resTime', err: 'timeErr', ok: v => v !== '', msg: 'Please select a time.' },
  ];
  let valid = true;
  rules.forEach(({ id, err, ok, msg }) => {
    const el = $id(id), eEl = $id(err); if (!el || !eEl) return;
    const pass = ok(el.value.trim());
    eEl.textContent = pass ? '' : msg; el.style.borderColor = pass ? '' : '#e74c3c';
    if (!pass) valid = false;
  });
  return valid;
}

function initDateConstraints() {
  const d = $id('resDate'); if (!d) return;
  const tmrw = new Date(); tmrw.setDate(tmrw.getDate() + 1);
  const max = new Date(); max.setMonth(max.getMonth() + 3);
  d.min = tmrw.toISOString().split('T')[0];
  d.max = max.toISOString().split('T')[0];
}

function renderTableAvailability() {
  const grid = $id('tableGrid'); if (!grid) return;
  const statuses = ['available', 'available', 'occupied', 'available', 'reserved', 'occupied', 'available', 'available', 'available', 'reserved'];
  const labels = 'ABCDEFGHIJ'.split('');
  grid.innerHTML = statuses.map((s, i) => `
<div class="table-cell ${s}" title="Table ${labels[i]}: ${s[0].toUpperCase() + s.slice(1)}">
    <span class="table-num">${labels[i]}</span>
    <i class="fas fa-${s === 'available' ? 'check' : s === 'occupied' ? 'times' : 'clock'}"></i>
</div>`).join('');
}

function renderOffers() {
  const grid = $id('offersGrid'); if (!grid) return;
  grid.innerHTML = OFFERS_DATA.map(o => `
<div class="offer-card" data-aos="zoom-in">
    <div class="offer-icon">${o.icon}</div>
    <div class="offer-discount">${o.discount}</div>
    <h4>${o.title}</h4><p>${o.desc}</p>
    <span class="offer-code">${o.code}</span>
</div>`).join('');
}

function initCoupon() {
  function apply(code, msgEl) {
    if (!code) return;
    const res = StateManager.applyCoupon(code);
    if (res.ok) {
      if (msgEl) { msgEl.className = 'coupon-msg success'; msgEl.textContent = `✅ ${(res.rate * 100).toFixed(0)}% discount applied!`; }
      showToast(`🏷️ ${(res.rate * 100).toFixed(0)}% off applied!`);
    } else {
      if (msgEl) { msgEl.className = 'coupon-msg error'; msgEl.textContent = '❌ Invalid code. Try EMBER20 or WELCOME15'; }
      showToast('Invalid coupon code.', 'error');
    }
  }
  $id('applyCoupon')?.addEventListener('click', () => apply($id('couponInput')?.value, $id('couponMsg')));
  $id('cartApplyCoupon')?.addEventListener('click', () => apply($id('cartCouponInput')?.value, null));
}

function renderEvents() {
  const grid = $id('eventsGrid'); if (!grid) return;
  grid.innerHTML = EVENTS_DATA.map(ev => `
<div class="event-card" data-aos="fade-up">
    <div class="event-img">
    <img src="${ev.img}" alt="${ev.title}" loading="lazy"/>
    <div class="event-date-badge"><strong>${ev.date}</strong><span>${ev.month}</span></div>
    </div>
    <div class="event-body">
    <h3>${ev.title}</h3>
    <div class="event-meta">
        <span><i class="fas fa-clock"></i> ${ev.time}</span>
        <span><i class="fas fa-users"></i> ${ev.seats} seats</span>
        <span><i class="fas fa-ticket-alt"></i> ${ev.price}</span>
    </div>
    <p>${ev.desc}</p>
    <button class="btn-primary" data-action="bookEvent" data-title="${ev.title}">
        <i class="fas fa-calendar-check"></i> Book Now
    </button>
    </div>
</div>`).join('');
  grid.addEventListener('click', e => {
    const b = e.target.closest('[data-action="bookEvent"]');
    if (b) showToast(`📅 Booking request sent for "${b.dataset.title}". We'll contact you!`);
  });
}

function initOrderTracking() {
  const lastId = localStorage.getItem("lastOrderId");
  if (lastId && $id('orderIdInput')) {
    $id('orderIdInput').value = lastId;
  }

  $id('trackOrderBtn')?.addEventListener('click', () => {
    const id = ($id('orderIdInput')?.value || '').trim().toUpperCase();
    const res = $id('trackingResult'); if (!res) return;

    if (!id) {
      showToast('Please enter an order ID.', 'error');
      return;
    }

    const order = MOCK_ORDERS.find(o => o.id === id);

    if (!order) {
      showToast('Order not found. Please enter valid Order ID.', 'error');
      return;
    }

    const stepMap = { preparing: 1, ready: 2, served: 3 };
    const curr = stepMap[order.status] ?? 1;

    const icons = ['fas fa-receipt', 'fas fa-fire', 'fas fa-check-circle', 'fas fa-smile-beam'];
    const sc = { preparing: 'status-prep', ready: 'status-ready', served: 'status-done' };
    const sl = { preparing: 'Preparing', ready: 'Ready', served: 'Delivered' };

    res.style.display = 'block';
    res.innerHTML = `
        <div class="tracking-header">
        <div>
            <h4>Order #${id}</h4>
            <p style="color:var(--text-light);font-size:.85rem">
            ${order.items.join(', ')}
            </p>
        </div>
        <div>
            <span class="tracking-status-badge ${sc[order.status] || 'status-prep'}">
            ${sl[order.status] || 'Processing'}
            </span>
            <p style="color:var(--text-light);font-size:.78rem;margin-top:4px">
            ${order.time}
            </p>
        </div>
        </div>

        <div class="tracking-steps">
        ${['Order Placed', 'Being Prepared', 'Ready', 'Served'].map((label, i) => `
            <div class="tracking-step ${i <= curr ? 'completed' : ''} ${i === curr ? 'active' : ''}">
            <div class="step-circle"><i class="${icons[i]}"></i></div>
            <div class="step-label">${label}</div>
            </div>
        `).join('')}
        </div>

        <p style="text-align:center;color:var(--text-light);margin-top:20px;font-size:.85rem">
        Total: <strong style="color:var(--brand-red)">${order.total}</strong>
        </p>`;
  });
}

function initNewsletter() {
  $id('newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const email = val('nlEmail');
    if (!/\S+@\S+\.\S+/.test(email)) { showToast('Please enter a valid email.', 'error'); return; }
    const m = $id('nlMsg'); if (m) m.textContent = "🎉 You're subscribed! Welcome to the family.";
    const i = $id('nlEmail'); if (i) i.value = '';
    showToast('📬 Subscribed successfully!');
  });
}

function initContactForm() {
  const form = $id('contactForm'); if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = val('conName'), email = val('conEmail'), msg = val('conMessage');
    const rules = [[$id('conName'), $id('conNameErr'), name.length >= 2, 'Please enter your name.'], [$id('conEmail'), $id('conEmailErr'), /\S+@\S+\.\S+/.test(email), 'Please enter a valid email.'], [$id('conMessage'), $id('conMsgErr'), msg.length >= 10, 'Please write a message (min 10 chars).']];
    let valid = true;
    rules.forEach(([el, err, ok, errMsg]) => { if (!el || !err) return; err.textContent = ok ? '' : errMsg; el.style.borderColor = ok ? '' : '#e74c3c'; if (!ok) valid = false; });
    if (!valid) return;
    const btn = form.querySelector('button[type=submit]');
    if (btn) { btn.innerHTML = '<span>Sending…</span> <i class="fas fa-spinner fa-spin"></i>'; btn.disabled = true; }
    setTimeout(() => {
      const s = $id('contactSuccessMsg'); if (s) s.style.display = 'block';
      form.reset();
      if (btn) { btn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>'; btn.disabled = false; }
      showToast('✉️ Message sent successfully!');
    }, 1200);
  });
}

/* ══════════════════════════════════════════════════════════════
    19. CART
═══════════════════════════════════════════════════════════════ */
function initCart() {
  $id('cartBtn')?.addEventListener('click', openCart);
  $id('closeCart')?.addEventListener('click', closeCart);
  $id('cartOverlay')?.addEventListener('click', closeCart);

  $id('cartItems')?.addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = +btn.dataset.id;
    if (btn.dataset.action === 'inc') StateManager.updateQty(id, 1);
    if (btn.dataset.action === 'dec') StateManager.updateQty(id, -1);
    if (btn.dataset.action === 'remove') StateManager.removeItem(id);
  });

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action="add"]');
    if (!btn) return;
    const name = StateManager.addItem(+btn.dataset.id);
    if (name) {
      showToast(`🛒 "${name}" added to cart!`);
      const cb = $id('cartBtn');
      if (cb) {
        cb.style.transform = 'scale(1.3)';
        setTimeout(() => cb.style.transform = '', 300);
      }
    }
  });

  StateManager.subscribe(({ cart, bill }) => refreshCartUI(cart, bill));
  refreshCartUI(StateManager.getCart(), StateManager.getBill());
}

function openCart() {
  $id('cartSidebar')?.classList.add('open');
  $id('cartOverlay')?.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  $id('cartSidebar')?.classList.remove('open');
  $id('cartOverlay')?.classList.remove('show');
  document.body.style.overflow = '';
}

function refreshCartUI(cart, bill) {
  const count = StateManager.getItemCount();
  const badge = $id('cartCount');
  if (badge) { badge.textContent = count; badge.classList.toggle('show', count > 0); }

  const itemsEl = $id('cartItems');
  const emptyEl = $id('cartEmpty');
  const footerEl = $id('cartFooter');
  if (!itemsEl) return;

  if (!cart.length) {
    if (emptyEl) emptyEl.style.display = '';
    if (footerEl) footerEl.style.display = 'none';
    [...itemsEl.children].forEach(c => { if (c !== emptyEl) c.remove(); });
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (footerEl) footerEl.style.display = '';

  const existing = new Map();
  itemsEl.querySelectorAll('.cart-item[data-cid]').forEach(el => existing.set(+el.dataset.cid, el));
  const seen = new Set();

  cart.forEach(c => {
    seen.add(c.id);
    if (existing.has(c.id)) {
      const el = existing.get(c.id);
      const qn = el.querySelector('.qty-num'); if (qn) qn.textContent = c.qty;
      const pr = el.querySelector('.cart-isub'); if (pr) pr.textContent = `${CONFIG.CURRENCY_SYMBOL}${c.price * c.qty}`;
    } else {
      itemsEl.insertAdjacentHTML('beforeend', cartItemHTML(c));
    }
  });
  existing.forEach((el, id) => { if (!seen.has(id)) el.remove(); });

  const { subtotal, discount, tax, grandTotal } = bill;
  const C = CONFIG.CURRENCY_SYMBOL;
  setText('cartSubtotal', `${C}${subtotal}`);
  setText('cartTax', `${C}${tax}`);
  setText('cartTotal', `${C}${grandTotal}`);
  const dr = $id('discountRow');
  if (dr) dr.style.display = discount > 0 ? '' : 'none';
  setText('cartDiscount', `-${C}${discount}`);
}

function cartItemHTML(c) {
  const C = CONFIG.CURRENCY_SYMBOL;
  return `
    <div class="cart-item" data-cid="${c.id}">
    <div class="cart-item-img"><img src="${c.img}" alt="${c.name}" loading="lazy"/></div>
    <div class="cart-item-info">
        <h4>${c.name}</h4>
        <p class="cart-isub">${C}${c.price * c.qty}</p>
    </div>
    <div class="cart-item-qty">
        <button class="qty-btn" data-action="dec" data-id="${c.id}"><i class="fas fa-minus"></i></button>
        <span class="qty-num">${c.qty}</span>
        <button class="qty-btn" data-action="inc" data-id="${c.id}"><i class="fas fa-plus"></i></button>
    </div>
    <button class="cart-remove" data-action="remove" data-id="${c.id}" title="Remove">
        <i class="fas fa-trash"></i>
    </button>
    </div>`;
}

/* ══════════════════════════════════════════════════════════════
    20. CHECKOUT FLOW
═══════════════════════════════════════════════════════════════ */
let _coStep = 0;
const _INP = 'background:var(--brand-cream);border:2px solid rgba(174, 104, 39, 0.12);border-radius:8px;padding:10px 14px;width:100%;font-size:.9rem;outline:none;font-family:var(--ff-body); background-color: rgb(81, 134, 177)';

StateManager.subscribe(() => { if (_coStep === 1) _refreshCoBill(); });

function _refreshCoBill() {
  const { subtotal, discount, tax, grandTotal } = StateManager.getBill();
  const C = CONFIG.CURRENCY_SYMBOL;
  setText('co_subtotal', `${C}${subtotal}`);
  setText('co_discount', discount > 0 ? `-${C}${discount}` : '—');
  setText('co_tax', `${C}${tax}`);
  setText('co_total', `${C}${grandTotal}`);
  const dr = $id('co_discountRow');
  if (dr) dr.style.display = discount > 0 ? '' : 'none';
  const list = $id('co_itemList');
  if (list) list.innerHTML = StateManager.getCart().map(c => `
<div class="co-row"><span>${c.name} <span class="co-qty">×${c.qty}</span></span>
<span>${C}${c.price * c.qty}</span></div>`).join('');
}

function _buildBill(orderId, name, addr, note, snap) {
  const C = CONFIG.CURRENCY_SYMBOL;
  let txt = `Hello ${CONFIG.RESTAURANT_NAME}!\n\n`;
  txt += `Order #${orderId}\n`;
  txt += `Customer: ${name}\n`;
  txt += `Address / Table: ${addr}\n\n`;
  txt += `ITEMS:\n`;
  snap.items.forEach(item => {
    txt += `• ${item.name} ×${item.qty} = ${C}${item.price * item.qty}\n`;
  });
  txt += `\nSubtotal: ${C}${snap.subtotal}\n`;
  if (snap.discount > 0) txt += `Discount: -${C}${snap.discount}\n`;
  txt += `Tax (${(CONFIG.TAX_RATE * 100).toFixed(0)}%): ${C}${snap.tax}\n`;
  txt += `GRAND TOTAL: ${C}${snap.grandTotal}\n\n`;
  if (note) txt += `Note: ${note}\n`;
  txt += `\nThank you! 🙏`;
  return txt;
}

function renderCheckoutStep(step) {
  $id('checkoutModal')?.classList.add('active');
  _coStep = step;
  const content = $id('checkoutContent');
  const steps = $qa('.checkout-steps .step');
  if (!content) return;
  steps.forEach(s => s.classList.toggle('active', +s.dataset.step === step));

  if (step === 1 && StateManager.isEmpty()) {
    content.innerHTML = `<p style="text-align:center;padding:40px;color:var(--text-light)">Your cart is empty. Add items first!</p>`;
    return;
  }

  if (step === 1) {
    const { subtotal, discount, tax, grandTotal } = StateManager.getBill();
    const C = CONFIG.CURRENCY_SYMBOL;
    content.innerHTML = `
    <div class="form-group">
    <label for="co_name">Your Name *</label>
    <input id="co_name" type="text" placeholder="Full name" style="${_INP}"/>
    <span id="co_nameErr" class="error-msg"></span>
    </div>
    <div class="form-group">
    <label for="co_phone">WhatsApp Number *</label>
    <input id="co_phone" type="tel" placeholder="+918919695571" style="${_INP}"/>
    <span id="co_phoneErr" class="error-msg"></span>
    </div>
    <div class="form-group">
    <label for="co_addr">Table / Address</label>
    <input id="co_addr" type="text" value="${CONFIG.DEFAULT_ADDRESS}" style="${_INP}"/>
    </div>

    <div class="co-preview">
    <p class="co-preview-title">🧾 Bill Preview</p>
    <div id="co_itemList">
        ${StateManager.getCart().map(c => `<div class="co-row"><span>${c.name} <span class="co-qty">×${c.qty}</span></span><span>${C}${c.price * c.qty}</span></div>`).join('')}
    </div>
    <hr class="co-hr"/>
    <div class="co-row" style="color:var(--text-light)"><span>Subtotal</span><span id="co_subtotal">${C}${subtotal}</span></div>
    <div class="co-row" id="co_discountRow" style="color:#27ae60;${discount === 0 ? 'display:none' : ''}">
        <span>Discount</span><span id="co_discount">-${C}${discount}</span>
    </div>
    <div class="co-row" style="color:var(--text-light)">
        <span>Tax (${(CONFIG.TAX_RATE * 100).toFixed(0)}%)</span><span id="co_tax">${C}${tax}</span>
    </div>
    <div class="co-row co-total"><span>Grand Total</span><span id="co_total">${C}${grandTotal}</span></div>
    </div>
    <button id="co_next1" class="btn-primary btn-full" style="margin-top:16px">
    Review & Confirm <i class="fas fa-arrow-right"></i>
    </button>`;

    $id('co_next1')?.addEventListener('click', () => { if (_validateCo1()) renderCheckoutStep(2); });

  } else if (step === 2) {
    const snap = StateManager.getSnapshot();
    const name = val('co_name') || 'Guest';
    const addr = val('co_addr') || CONFIG.DEFAULT_ADDRESS;
    const note = '';

    const tempOrderId = "AJ-" + Math.floor(100000 + Math.random() * 900000);
    const billTxt = _buildBill(tempOrderId, name, addr, note, snap);

    content.innerHTML = `
        <div class="co-receipt-box">
        <p class="co-receipt-lbl">✅ Confirm & Send to Restaurant</p>
        <pre class="co-bill-pre">${billTxt}</pre>
        </div>
        <p class="co-wa-hint"><i class="fab fa-whatsapp" style="color:#25d366"></i>
        Clicking <strong>"Send to Restaurant"</strong> opens WhatsApp with this bill pre-filled.
        </p>
        <button id="co_sendWA" class="btn-primary btn-full co-wa-btn">
        <i class="fab fa-whatsapp"></i> Send Bill to Restaurant on WhatsApp
        </button>
        <button id="co_back2" class="co-back-btn">← Go Back & Edit</button>`;

    $id('co_sendWA')?.addEventListener('click', () => {
      const phoneNum = CONFIG.RESTAURANT_WA_NUMBER.replace(/\+/g, '');
      const waUrl = `https://wa.me/${phoneNum}?text=${encodeURIComponent(billTxt)}`;

      window.open(waUrl, '_blank');
      _finalise(tempOrderId);
    });

    $id('co_back2')?.addEventListener('click', () => {
      renderCheckoutStep(1);
    });

  } else if (step === 3) {
    const snap = window._lastSnap || {};
    const C = CONFIG.CURRENCY_SYMBOL;
    content.innerHTML = `
    <div class="co-confirm">
    <div class="co-confirm-emoji">🎉</div>
    <h3 class="co-confirm-title">Order Confirmed!</h3>
    <p class="co-confirm-sub">Your bill has been sent to the restaurant via WhatsApp. We'll start preparing right away!</p>
    <div class="co-receipt-mini">
        <div class="co-rid-row">
        <span>Order ID</span>
        <span class="co-order-badge">${snap.orderId || '—'}</span>
        </div>
        ${(snap.items || []).map(c => `<div class="co-row"><span>${c.name} <span class="co-qty">×${c.qty}</span></span><span>${C}${c.price * c.qty}</span></div>`).join('')}
        <hr class="co-hr"/>
        <div class="co-row co-total"><span>Total Charged</span><span>${C}${snap.grandTotal || 0}</span></div>
    </div>
    <div class="co-wa-confirm"><i class="fab fa-whatsapp"></i> Bill sent to restaurant ✓</div>
    <button id="co_done" class="btn-primary">Done <i class="fas fa-check"></i></button>
    </div>`;
    $id('co_done')?.addEventListener('click', _finish);
  }
}
function _finalise(specificId) {
  const snap = StateManager.getSnapshot();
  
  if (!snap || snap.items.length === 0) {
    showToast('Cart is empty!', 'error');
    return;
  }

  // 1. Save the perfectly structured order right here.
  // Passing the full object array for items so the Chef UI can read .name and .qty
  const orderId = createOrder({
    customer: val('co_name') || 'Online Customer',
    table: val('co_addr') || CONFIG.DEFAULT_ADDRESS,
    grandTotal: snap.grandTotal,
    items: snap.items.map(c => ({
        id: c.id,
        name: c.name,
        qty: c.qty,
        price: c.price
    }))
  }, specificId);

  localStorage.setItem("lastOrderId", orderId);

  window._lastSnap = {
    orderId,
    items: snap.items,
    grandTotal: snap.grandTotal
  };

  renderCheckoutStep(3);
}

function _finish() {

  const snap = window._lastSnap;

  // SAFETY CHECK
  if (!snap) {
    showToast("Something went wrong. Please try again.", "error");
    return;
  }

  // SAVE ORDER ID FOR TRACKING
  localStorage.setItem("current_order_id", snap.orderId);

  // GET EXISTING ORDERS
  const existingOrders =
    JSON.parse(localStorage.getItem("restaurant_orders")) || [];

  // CREATE ORDER
  const order = {
    id: snap.orderId,

    items: snap.items.map(item => ({
      name: item.name || item.title || item.itemName || "Unknown Item",
      qty: item.qty || item.quantity || 1
    })),

    grandTotal: snap.grandTotal,

    customer: snap.customer || { name: "Online Customer" },

    status: "pending",

    createdAt: new Date().toISOString()
  };

  // SAVE ORDER
  existingOrders.push(order);

  localStorage.setItem(
    "restaurant_orders",
    JSON.stringify(existingOrders)
  );

  // CLOSE MODAL
  $id('checkoutModal')?.classList.remove('open');

  // RESET STATE
  window._lastSnap = null;
  _coStep = 0;

  // CLEAR CART
  StateManager.clearCart();

  // SUCCESS MESSAGE
  showToast("🍽️ Order sent! We'll start preparing it shortly.");

  // REDIRECT (ONLY AFTER SUCCESS)
  window.location.href = "track.html";
}
function _validateCo1() {
  const name = val('co_name'), phone = val('co_phone');
  let ok = true;
  const nameOk = name.length >= 2;
  const ne = $id('co_nameErr');
  if (ne) ne.textContent = nameOk ? '' : 'Please enter your full name.';
  if ($id('co_name')) $id('co_name').style.borderColor = nameOk ? '' : '#e74c3c';
  if (!nameOk) ok = false;
  const phoneOk = /^[\+\d\s\-]{8,}$/.test(phone);
  const pe = $id('co_phoneErr');
  if (pe) pe.textContent = phoneOk ? '' : 'Please enter a valid WhatsApp number.';
  if ($id('co_phone')) $id('co_phone').style.borderColor = phoneOk ? '' : '#e74c3c';
  if (!phoneOk) ok = false;
  return ok;
}

function initCheckoutModal() {
  const modal = $id('checkoutModal');
  const close = $id('checkoutModalClose');
  close?.addEventListener('click', () => { modal?.classList.remove('open'); _coStep = 0; });
  modal?.addEventListener('click', e => { if (e.target === modal) { modal.classList.remove('open'); _coStep = 0; } });
  $id('checkoutBtn')?.addEventListener('click', () => {
    if (StateManager.isEmpty()) { showToast('Your cart is empty!', 'error'); return; }
    closeCart(); // Close the sidebar cart when opening the modal
    modal?.classList.add('open');
    renderCheckoutStep(1);
  });
}

function injectCheckoutStyles() {
  if ($id('_coCSS')) return;
  const s = document.createElement('style'); s.id = '_coCSS';
  s.textContent = `
    .co-preview{background:var(--brand-cream);border-radius:12px;padding:16px;margin:14px 0;border:1px solid rgba(93,58,26,.1)}
    .co-preview-title{font-weight:700;font-family:var(--ff-display);font-size:.95rem;margin-bottom:10px}
    .co-row{display:flex;justify-content:space-between;font-size:.85rem;padding:4px 0;border-bottom:1px solid rgba(93,58,26,.06)}
    .co-qty{color:var(--text-light)}
    .co-hr{border:none;border-top:1px dashed rgba(93,58,26,.15);margin:10px 0}
    .co-total{font-size:1rem;font-weight:700;padding-top:8px;margin-top:4px;border-top:2px solid rgba(93,58,26,.15);border-bottom:none}
    .co-total span:last-child{color:var(--brand-red)}
    .co-receipt-box{background:#f0fdf4;border:2px solid #86efac;border-radius:12px;padding:20px;margin-bottom:16px}
    .co-receipt-lbl{font-size:.78rem;font-weight:700;color:#16a34a;letter-spacing:.08em;text-transform:uppercase;margin-bottom:10px}
    .co-bill-pre{white-space:pre-wrap;word-break:break-word;font-family:monospace;font-size:.75rem;color:#1a3a1a;line-height:1.7;max-height:240px;overflow-y:auto;background:#fff;border-radius:8px;padding:12px;border:1px solid #bbf7d0}
    .co-wa-hint{text-align:center;font-size:.82rem;color:var(--text-light);margin-bottom:12px}
    .co-wa-btn{background:linear-gradient(135deg,#25d366,#128c7e)!important;margin-bottom:10px}
    .co-back-btn{width:100%;padding:11px;border:2px solid rgba(93,58,26,.2);border-radius:8px;font-size:.88rem;font-weight:600;color:var(--text-mid);background:none;cursor:pointer}
    .co-confirm{text-align:center;padding:12px 0}
    .co-confirm-emoji{font-size:3.5rem;margin-bottom:12px}
    .co-confirm-title{font-family:var(--ff-display);font-size:1.6rem;color:var(--text-dark);margin-bottom:6px}
    .co-confirm-sub{color:var(--text-light);font-size:.9rem;margin-bottom:20px}
    .co-receipt-mini{background:var(--brand-cream);border-radius:12px;padding:18px;text-align:left;margin-bottom:16px;border:1px solid rgba(93,58,26,.1)}
    .co-rid-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
    .co-rid-row span:first-child{font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--text-light)}
    .co-order-badge{background:var(--brand-red);color:#fff;font-size:.72rem;font-weight:700;padding:3px 10px;border-radius:99px}
    .co-wa-confirm{display:flex;align-items:center;justify-content:center;gap:8px;font-size:.85rem;color:#16a34a;font-weight:600;margin-bottom:20px}
    .co-wa-confirm i{font-size:1.2rem}`;
  document.head.appendChild(s);
}

/* ══════════════════════════════════════════════════════════════
    21. AUTH MODAL & OTHER SYSTEMS (Unchanged)
═══════════════════════════════════════════════════════════════ */
function initAuthModal() {
  const modal = $id('authModal'); if (!modal) return;
  const tabs = $qa('.auth-tab');
  function sw(type) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.auth === type));
    const lf = $id('loginForm'); if (lf) lf.style.display = type === 'login' ? '' : 'none';
    const sf = $id('signupForm'); if (sf) sf.style.display = type === 'signup' ? '' : 'none';
  }
  tabs.forEach(t => t.addEventListener('click', () => sw(t.dataset.auth)));
  modal.addEventListener('click', e => {
    const a = e.target.closest('a[data-auth]');
    if (a) { e.preventDefault(); sw(a.dataset.auth); }
    if (e.target === modal) modal.classList.remove('open');
  });
  $id('authModalClose')?.addEventListener('click', () => modal.classList.remove('open'));
  $id('loginSubmit')?.addEventListener('click', () => {
    const email = val('loginEmail'), pass = val('loginPassword');
    if (!email || !pass) { showToast('Please fill in all fields.', 'error'); return; }
    showToast(`👋 Welcome back, ${email.split('@')[0]}!`); modal.classList.remove('open');
  });
  $id('signupSubmit')?.addEventListener('click', () => {
    const name = val('signupName'), email = val('signupEmail'), pass = val('signupPassword');
    if (!name || !email || !pass) { showToast('Please fill in all fields.', 'error'); return; }
    showToast(`✅ Account created! Welcome, ${name}!`); modal.classList.remove('open');
  });
  window.openAuthModal = type => { modal.classList.add('open'); sw(type || 'login'); };
}

let adminOrders = [...Array(8)].map((_, i) => ({
  id: `AJ-2024-${String(i + 1).padStart(3, '0')}`,
  guest: `Guest ${i + 1}`,
  items: MENU_DATA[i % MENU_DATA.length].name,
  total: `${CONFIG.CURRENCY_SYMBOL}${Math.floor(Math.random() * 2000) + 500}`,
  status: ['pending', 'preparing', 'ready', 'served'][i % 4],
  time: new Date(Date.now() - i * 3600000).toLocaleTimeString(),
}));

let adminReservations = ['Priya S.', 'Rahul M.', 'Aditi R.', 'Vikram N.', 'Sneha P.'].map((n, i) => ({
  name: n, date: `2024-12-2${i + 5}`, time: ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'][i], guests: i + 2, status: ['confirmed', 'pending', 'confirmed', 'confirmed', 'pending'][i],
}));

function initAdminDashboard() {
  const modal = $id('adminModal'); if (!modal) return;
  $id('adminModalClose')?.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', e => {
    if (e.target === modal) { modal.classList.remove('open'); return; }
    const t = e.target.closest('.admin-tab'); if (!t) return;
    $qa('.admin-tab').forEach(x => x.classList.remove('active')); t.classList.add('active');
    renderAdminContent(t.dataset.admin);
  });
  window.openAdminDashboard = () => {
    modal.classList.add('open');
    $qa('.admin-tab').forEach((x, i) => x.classList.toggle('active', i === 0));
    renderAdminContent('orders');
  };
}

function renderAdminContent(view) {
  const c = $id('adminContent'); if (!c) return;
  const C = CONFIG.CURRENCY_SYMBOL;
  if (view === 'orders') c.innerHTML = `<h4 style="margin-bottom:12px;font-family:var(--ff-display)">Recent Orders</h4><div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>Order ID</th><th>Guest</th><th>Items</th><th>Total</th><th>Status</th><th>Time</th></tr></thead><tbody>${adminOrders.map(o => `<tr><td>${o.id}</td><td>${o.guest}</td><td>${o.items}</td><td>${o.total}</td><td><span style="color:${o.status === 'served' ? '#27ae60' : o.status === 'ready' ? '#2980b9' : '#e67e22'};font-weight:600">${o.status}</span></td><td>${o.time}</td></tr>`).join('')}</tbody></table></div>`;
  else if (view === 'reservations') c.innerHTML = `<h4 style="margin-bottom:12px;font-family:var(--ff-display)">Upcoming Reservations</h4><div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>Guest</th><th>Date</th><th>Time</th><th>Guests</th><th>Status</th></tr></thead><tbody>${adminReservations.map(r => `<tr><td>${r.name}</td><td>${r.date}</td><td>${r.time}</td><td>${r.guests}</td><td><span style="color:${r.status === 'confirmed' ? '#27ae60' : '#e67e22'};font-weight:600">${r.status}</span></td></tr>`).join('')}</tbody></table></div>`;
  else if (view === 'menu-mgmt') c.innerHTML = `<h4 style="margin-bottom:12px;font-family:var(--ff-display)">Menu Items (${MENU_DATA.length})</h4><div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Rating</th><th>Veg</th></tr></thead><tbody>${MENU_DATA.map(d => `<tr><td>${d.name}</td><td style="text-transform:capitalize">${d.cat}</td><td>${C}${d.price}</td><td>${d.rating}★</td><td>${d.veg ? '🟢' : '🔴'}</td></tr>`).join('')}</tbody></table></div>`;
}

function initLangSwitcher() {
  const btn = $id('langBtn'), dd = $id('langDropdown'), lbl = $id('currentLang');
  if (!btn || !dd) return;
  btn.addEventListener('click', e => { e.stopPropagation(); dd.classList.toggle('open'); });
  document.addEventListener('click', () => dd.classList.remove('open'));
  dd.addEventListener('click', e => {
    const opt = e.target.closest('.lang-option'); if (!opt) return;
    if (lbl) lbl.textContent = opt.dataset.langCode.toUpperCase();
    dd.classList.remove('open');
    applyTranslation(opt.dataset.langCode);
    showToast(`🌐 Language: ${opt.textContent.trim()}`);
  });
}

function applyTranslation(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  $qa('[data-lang]').forEach(el => { if (dict[el.dataset.lang]) el.textContent = dict[el.dataset.lang]; });
  $qa('[data-lang-placeholder]').forEach(el => { if (dict[el.dataset.langPlaceholder]) el.placeholder = dict[el.dataset.langPlaceholder]; });
}

/* ══════════════════════════════════════════════════════════════
    FINAL BOOT
═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
  injectCheckoutStyles();
  initUI();
  initCheckoutModal();
  document.getElementById("checkoutBtn").addEventListener("click", placeOrder);
});
