/* =============================================
   MUZO MARKET — home.js
   Homepage-specific logic: countdown, products
   ============================================= */

'use strict';

/* ================================================
   PRODUCT DATA — cu imagini reale locale
   ================================================ */

const PRODUCTS = [
  {
    id: 'p001',
    name: 'Chitară Electrică Fender Stratocaster',
    price: '2,499',
    rating: 5,
    imageUrl: 'images/fender-stratocaster.webp',
    badge: 'Popular',
    category: 'chitare',
    brand: 'Fender'
  },
  {
    id: 'p002',
    name: 'Pian Digital Yamaha P-125',
    price: '5,999',
    rating: 5,
    imageUrl: 'images/yamaha-p125.jpg',
    badge: null,
    category: 'piane',
    brand: 'Yamaha'
  },
  {
    id: 'p003',
    name: 'Set Tobe Ludwig Classic Maple',
    price: '4,499',
    rating: 4,
    imageUrl: 'images/ludwig-drums.jpg',
    badge: null,
    category: 'tobe',
    brand: 'Ludwig'
  },
  {
    id: 'p004',
    name: 'Microfon Studio Neumann U87',
    price: '1,199',
    rating: 5,
    imageUrl: 'images/neumann-u87.jpg',
    badge: 'Nou',
    category: 'microfoane',
    brand: 'Neumann'
  },
  {
    id: 'p005',
    name: 'Vioară Profesională Stradivari 4/4',
    price: '1,799',
    rating: 5,
    imageUrl: 'images/vioara-stradivari.jpg',
    badge: null,
    category: 'viori',
    brand: 'Stradivari'
  },
  {
    id: 'p006',
    name: 'Căști Audio-Technica ATH-M50x',
    price: '899',
    rating: 5,
    imageUrl: 'images/audio-technica-m50x.jpg',
    badge: '-15%',
    category: 'accesorii',
    brand: 'Audio-Technica'
  },
  {
    id: 'p007',
    name: 'Chitară Gibson Les Paul Standard',
    price: '2,199',
    rating: 5,
    imageUrl: 'images/gibson-les-paul.jpg',
    badge: null,
    category: 'chitare',
    brand: 'Gibson'
  },
  {
    id: 'p008',
    name: 'Chitară Acustică Martin D-28',
    price: '1,699',
    rating: 4,
    imageUrl: 'images/martin-d28.jpg',
    badge: null,
    category: 'chitare',
    brand: 'Martin'
  }
];

window.PRODUCTS = PRODUCTS;


/* ================================================
   RENDER STARS
   ================================================ */

function renderStars(rating, max = 5) {
  let html = '<div class="stars">';
  for (let i = 1; i <= max; i++) {
    html += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="${i <= rating ? 'star-on' : 'star-off'}">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>`;
  }
  html += `<span class="stars-count">(${rating}.0)</span></div>`;
  return html;
}


/* ================================================
   RENDER PRODUCT CARD
   ================================================ */

function renderProductCard(product) {
  // From index.html, images are at images/...
  // From pages/, images are at ../images/...
  const isInPages = window.location.pathname.includes('/pages/');
  const imgPrefix = isInPages ? '../' : '';
  const imgSrc = imgPrefix + product.imageUrl;

  return `
    <div class="product-card">
      <div class="product-img-wrap">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <button class="product-wishlist" aria-label="Favorite" onclick="toggleWishlist('${product.id}', this)">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <img class="product-img"
             src="${imgSrc}"
             alt="${product.name}"
             loading="lazy">
      </div>
      <div class="product-body">
        <div class="product-name">${product.name}</div>
        ${renderStars(product.rating)}
        <div class="product-footer">
          <div class="product-price">${product.price} MDL</div>
          <button class="add-to-cart-btn"
            aria-label="Adaugă în coș"
            onclick='Cart.add(${JSON.stringify({...product, imageUrl: imgSrc})})'>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          </button>
        </div>
      </div>
    </div>`;
}

window.renderProductCard = renderProductCard;
window.renderStars = renderStars;


/* ================================================
   WISHLIST TOGGLE
   ================================================ */

function toggleWishlist(id, btn) {
  const icon = btn.querySelector('svg');
  const isSaved = btn.classList.toggle('saved');
  if (isSaved) {
    icon.style.fill = '#ef4444';
    icon.style.stroke = '#ef4444';
    Toast.show('Adăugat la favorite! ❤️');
  } else {
    icon.style.fill = 'none';
    icon.style.stroke = 'currentColor';
  }
}

window.toggleWishlist = toggleWishlist;


/* ================================================
   COUNTDOWN TIMER
   ================================================ */

function initCountdown() {
  const dEl = document.getElementById('cd-d');
  const hEl = document.getElementById('cd-h');
  const mEl = document.getElementById('cd-m');
  const sEl = document.getElementById('cd-s');
  if (!dEl) return;

  const target = new Date();
  target.setDate(target.getDate() + 3);
  target.setHours(23, 59, 59, 0);

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) return;
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    dEl.textContent = String(d).padStart(2, '0');
    hEl.textContent = String(h).padStart(2, '0');
    mEl.textContent = String(m).padStart(2, '0');
    sEl.textContent = String(s).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
}


/* ================================================
   HOMEPAGE PRODUCTS RENDER
   ================================================ */

function initProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(renderProductCard).join('');
}


/* ================================================
   CATEGORY LINKS
   ================================================ */

function initCategoryLinks() {
  document.querySelectorAll('.cat-card[data-cat]').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.cat;
      const isInPages = window.location.pathname.includes('/pages/');
      const base = isInPages ? 'produse.html' : 'pages/produse.html';
      window.location.href = `${base}?cat=${cat}`;
    });
  });
}


/* ================================================
   HERO CTA scroll
   ================================================ */

function initHeroCTA() {
  document.querySelectorAll('[data-scroll-to]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.scrollTo);
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}


/* ================================================
   INIT
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initProducts();
  initCountdown();
  initCategoryLinks();
  initHeroCTA();
});
