/* ============================================================
   AL JANNAT SWEETS — Main JavaScript
   Handles: Products, Cart, Smooth Scroll, Reviews Slider,
            Search, Mobile Nav, Navbar scroll effect
   ============================================================ */

'use strict';

/* ---------- Product Data ---------- */
/* High-quality Unsplash images — each matched to the actual mithai item */
const IMG = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;

const products = [
  {
    id: 1,
    name: 'Gulab Jamun',
    description: 'Made with 100% pure Desi Ghee. Soft, syrupy, and melt-in-your-mouth perfection.',
    price: 1800,
    image: IMG('1666190092159-3171cf0fbb12'),
    category: 'traditional',
    badge: 'Bestseller'
  },
  {
    id: 2,
    name: 'Kaju Barfi',
    description: 'Silky cashew fudge crafted with premium Kaju and organic sugar.',
    price: 3200,
    image: IMG('1606313564200-e75d5e30476c'),
    category: 'traditional',
    badge: 'Classic'
  },
  {
    id: 3,
    name: 'Besan Laddu',
    description: 'Roasted gram flour balls with cardamom, almonds, and golden desi ghee.',
    price: 1500,
    image: IMG('1606889466686-9c21aa0c6d28'),
    category: 'traditional',
    badge: null
  },
  {
    id: 4,
    name: 'Motichoor Laddu',
    description: 'Tiny boondi pearls bound with saffron syrup — festive, fragrant, and irresistible.',
    price: 1600,
    image: IMG('1589302168068-dec0890d3f0b'),
    category: 'traditional',
    badge: 'Popular'
  },
  {
    id: 5,
    name: 'Rasgulla',
    description: 'Spongy cottage-cheese balls soaked in light rose-cardamom syrup.',
    price: 1400,
    image: IMG('1593701461250-d7b22dfd3a77'),
    category: 'traditional',
    badge: null
  },
  {
    id: 6,
    name: 'Jalebi',
    description: 'Crispy golden spirals, hot from the tawa, drenched in saffron sugar syrup.',
    price: 1200,
    image: IMG('1628774499462-221cfa35ed4f'),
    category: 'traditional',
    badge: 'Hot & Fresh'
  },
  {
    id: 7,
    name: 'Kaju Katli',
    description: 'Diamond-cut cashew delicacy — our signature premium mithai for gifting.',
    price: 4500,
    image: IMG('1563729787504-689d093bba8f'),
    category: 'premium',
    badge: 'Premium'
  },
  {
    id: 8,
    name: 'Pistachio Baklava',
    description: 'Layers of flaky phyllo filled with pistachios, honey, and rose water.',
    price: 3800,
    image: IMG('1519676860729-90c2f1413e8d'),
    category: 'premium',
    badge: 'Premium'
  },
  {
    id: 9,
    name: 'Assorted Gift Box',
    description: 'Curated selection of 12 premium mithai varieties in elegant packaging.',
    price: 5500,
    image: IMG('1596797038530-2c107229654b'),
    category: 'premium',
    badge: 'Gift'
  },
  {
    id: 10,
    name: 'Milk Peda',
    description: 'Creamy khoya pedas topped with pistachio slivers and edible silver leaf.',
    price: 2400,
    image: IMG('1758910536889-43ce7b3199fd'),
    category: 'premium',
    badge: null
  },
  {
    id: 11,
    name: 'Gajar Halwa',
    description: 'Slow-cooked carrot halwa with khoya, nuts, and aromatic cardamom.',
    price: 2200,
    image: IMG('1633505896978-d754f8806e72'),
    category: 'halwa',
    badge: 'Seasonal'
  },
  {
    id: 12,
    name: 'Sohan Halwa',
    description: 'Multani Sohan Halwa — rich, chewy, and loaded with almonds and pistachios.',
    price: 2800,
    image: IMG('1601050690597-df943bfa9e6f'),
    category: 'halwa',
    badge: null
  },
  {
    id: 13,
    name: 'Rabri',
    description: 'Thickened milk dessert with saffron strands and crushed pistachios.',
    price: 1600,
    image: IMG('1631458145754-b35ff1c44ddb'),
    category: 'halwa',
    badge: null
  },
  {
    id: 14,
    name: 'Kheer',
    description: 'Creamy rice pudding slow-simmered in full-cream milk with cardamom and nuts.',
    price: 1400,
    image: IMG('1571115177098-24ec42ed204d'),
    category: 'halwa',
    badge: null
  }
];

/* ---------- State ---------- */
let cart = [];
let currentReviewIndex = 0;

/* ---------- DOM References ---------- */
const menuGrid          = document.getElementById('menuGrid');
const cartCount         = document.getElementById('cartCount');
const cartBtn           = document.getElementById('cartBtn');
const cartSidebar       = document.getElementById('cartSidebar');
const cartOverlay       = document.getElementById('cartOverlay');
const cartClose         = document.getElementById('cartClose');
const cartItems         = document.getElementById('cartItems');
const cartTotal         = document.getElementById('cartTotal');
const checkoutBtn       = document.getElementById('checkoutBtn');
const toast             = document.getElementById('toast');
const navbar            = document.getElementById('navbar');
const navToggle         = document.getElementById('navToggle');
const navMenu           = document.getElementById('navMenu');
const searchInput       = document.getElementById('searchInput');
const searchBtn         = document.getElementById('searchBtn');
const menuFilters       = document.getElementById('menuFilters');
const reviewsTrack      = document.getElementById('reviewsTrack');
const reviewDots        = document.getElementById('reviewDots');
const prevReview        = document.getElementById('prevReview');
const nextReview        = document.getElementById('nextReview');

/* ============================================================
   PRODUCT RENDERING
   ============================================================ */

/**
 * Formats price in Pakistani Rupees
 */
function formatPrice(amount) {
  return 'Rs. ' + amount.toLocaleString('en-PK');
}

/**
 * Renders all product cards into the menu grid
 */
function renderProducts(filter = 'all', searchQuery = '') {
  const query = searchQuery.toLowerCase().trim();

  const filtered = products.filter((product) => {
    const matchesCategory = filter === 'all' || product.category === filter;
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 2rem;">
        No mithai found. Try a different search or filter.
      </p>`;
    return;
  }

  menuGrid.innerHTML = filtered.map((product) => `
    <article class="product-card" data-id="${product.id}" data-category="${product.category}">
      <div class="product-card__image">
        <img
          src="${product.image}"
          alt="${product.name} — Al Jannat Sweets"
          loading="lazy"
          decoding="async"
          width="400"
          height="300"
        >
        ${product.badge ? `<span class="product-card__badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${product.name}</h3>
        <p class="product-card__desc">${product.description}</p>
        <div class="product-card__footer">
          <div class="product-card__price">
            ${formatPrice(product.price)} <small>/ kg</small>
          </div>
          <button class="product-card__btn add-to-cart" data-id="${product.id}">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `).join('');

  // Attach add-to-cart listeners
  menuGrid.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.id)));
  });
}

/* ============================================================
   CART FUNCTIONALITY
   ============================================================ */

/**
 * Adds a product to the cart (or increments quantity)
 */
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.name} added to cart!`);
}

/**
 * Updates quantity of a cart item
 */
function updateQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }

  updateCartUI();
}

/**
 * Removes an item from the cart entirely
 */
function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  updateCartUI();
}

/**
 * Calculates total items in cart
 */
function getCartItemCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/**
 * Calculates cart total price
 */
function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

/**
 * Refreshes cart badge, sidebar list, and total
 */
function updateCartUI() {
  const count = getCartItemCount();
  cartCount.textContent = count;
  cartCount.style.display = count > 0 ? 'flex' : 'none';

  if (cart.length === 0) {
    cartItems.innerHTML = '<li class="cart-sidebar__empty">Your cart is empty. Add some mithai!</li>';
  } else {
    cartItems.innerHTML = cart.map((item) => `
      <li class="cart-item" data-id="${item.id}">
        <img class="cart-item__img" src="${item.image}" alt="${item.name}">
        <div class="cart-item__info">
          <strong>${item.name}</strong>
          <span>${formatPrice(item.price)} / kg</span>
        </div>
        <div class="cart-item__qty">
          <button class="qty-minus" data-id="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.qty}</span>
          <button class="qty-plus" data-id="${item.id}" aria-label="Increase quantity">+</button>
        </div>
        <button class="cart-item__remove" data-id="${item.id}" aria-label="Remove item">&times;</button>
      </li>
    `).join('');

    // Quantity & remove listeners
    cartItems.querySelectorAll('.qty-minus').forEach((btn) => {
      btn.addEventListener('click', () => updateQty(Number(btn.dataset.id), -1));
    });
    cartItems.querySelectorAll('.qty-plus').forEach((btn) => {
      btn.addEventListener('click', () => updateQty(Number(btn.dataset.id), 1));
    });
    cartItems.querySelectorAll('.cart-item__remove').forEach((btn) => {
      btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)));
    });
  }

  cartTotal.textContent = formatPrice(getCartTotal());
}

/**
 * Opens the cart sidebar
 */
function openCart() {
  cartSidebar.classList.add('open');
  cartSidebar.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

/**
 * Closes the cart sidebar
 */
function closeCart() {
  cartSidebar.classList.remove('open');
  cartSidebar.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */

let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

/* ============================================================
   SMOOTH SCROLLING & ACTIVE NAV LINK
   ============================================================ */

/**
 * Smooth scroll to section on nav link click
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });

      // Close mobile nav if open
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * Highlights the active nav link based on scroll position
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Navbar shadow on scroll
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
}

/* ============================================================
   MOBILE NAVIGATION
   ============================================================ */

function initMobileNav() {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

/* ============================================================
   MENU FILTERS & SEARCH
   ============================================================ */

function initFilters() {
  let activeFilter = 'all';

  menuFilters.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      menuFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProducts(activeFilter, searchInput.value);
    });
  });

  function handleSearch() {
    renderProducts(activeFilter, searchInput.value);
    // Scroll to menu section when searching
    if (searchInput.value.trim()) {
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    }
  }

  searchBtn.addEventListener('click', handleSearch);
  searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') handleSearch();
  });
}

/* ============================================================
   REVIEWS SLIDER
   ============================================================ */

function initReviewsSlider() {
  const cards = reviewsTrack.querySelectorAll('.review-card');
  const totalCards = cards.length;
  let cardsPerView = getCardsPerView();

  // Build dot indicators
  function buildDots() {
    reviewDots.innerHTML = '';
    const dotCount = Math.ceil(totalCards / cardsPerView);
    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement('button');
      dot.classList.add('reviews__dot');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to review group ${i + 1}`);
      dot.addEventListener('click', () => {
        currentReviewIndex = i * cardsPerView;
        updateSlider();
      });
      reviewDots.appendChild(dot);
    }
  }

  function getCardsPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function updateSlider() {
    cardsPerView = getCardsPerView();
    const cardWidth = cards[0].offsetWidth + 24; // gap = 1.5rem
    const maxIndex = Math.max(0, totalCards - cardsPerView);

    if (currentReviewIndex > maxIndex) currentReviewIndex = 0;
    if (currentReviewIndex < 0) currentReviewIndex = maxIndex;

    reviewsTrack.style.transform = `translateX(-${currentReviewIndex * cardWidth}px)`;

    // Update dots
    const dots = reviewDots.querySelectorAll('.reviews__dot');
    const activeDot = Math.floor(currentReviewIndex / cardsPerView);
    dots.forEach((dot, i) => dot.classList.toggle('active', i === activeDot));
  }

  prevReview.addEventListener('click', () => {
    currentReviewIndex -= cardsPerView;
    updateSlider();
  });

  nextReview.addEventListener('click', () => {
    currentReviewIndex += cardsPerView;
    updateSlider();
  });

  // Auto-advance every 5 seconds
  setInterval(() => {
    currentReviewIndex += cardsPerView;
    updateSlider();
  }, 5000);

  // Rebuild on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildDots();
      currentReviewIndex = 0;
      updateSlider();
    }, 250);
  });

  buildDots();
  updateSlider();
}

/* ============================================================
   CART SIDEBAR EVENTS
   ============================================================ */

function initCartEvents() {
  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your cart is empty — add some mithai first!');
      return;
    }
    showToast('Thank you! Your order has been placed. 🪷');
    cart = [];
    updateCartUI();
    closeCart();
  });

  // Close cart on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });
}

/* ============================================================
   INITIALIZE
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  initSmoothScroll();
  initScrollSpy();
  initMobileNav();
  initFilters();
  initReviewsSlider();
  initCartEvents();
});
