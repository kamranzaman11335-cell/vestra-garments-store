/* ==========================================================================
   Vestra Garments Store — app.js
   Products, filters, search, sort, product detail, wishlist and cart (demo).
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Data ---------- */
  const PRODUCTS = [
    {
      id: 'overshirt', name: 'Riviera Linen Overshirt', category: 'Men', price: 89, oldPrice: 118,
      badge: 'Sale', rating: 4.8, reviews: 124, size: 'Relaxed fit',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Sand', hex: '#d8c3a0' },
        { name: 'Sage', hex: '#a9b4a0' },
        { name: 'Charcoal', hex: '#2b2b2b' }
      ],
      desc: 'A breezy linen overshirt with a relaxed cut, button front and chest pocket. Layer it over a tee or wear it on its own — made for warm days and cool evenings.',
      image: 'assets/overshirt.jpg',
      alt: 'Sand-beige linen overshirt with button front and chest pocket'
    },
    {
      id: 'dress', name: 'Aurelia Silk Wrap Dress', category: 'Women', price: 149, oldPrice: null,
      badge: 'Bestseller', rating: 4.9, reviews: 210, size: 'Midi length',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Champagne', hex: '#e3cfb4' },
        { name: 'Noir', hex: '#1b1917' },
        { name: 'Olive', hex: '#5c6650' }
      ],
      desc: 'A soft silk-blend wrap dress with a flattering V-neck and a flowing midi skirt. Elegant enough for evenings, easy enough for every day.',
      image: 'assets/dress.jpg',
      alt: 'Champagne silk wrap midi dress with soft draping'
    },
    {
      id: 'tee', name: 'Everyday Organic Tee', category: 'Men', price: 34, oldPrice: 42,
      badge: 'Sale', rating: 4.7, reviews: 318, size: 'Oversized',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Off White', hex: '#f2ede2' },
        { name: 'Ink', hex: '#1b1917' },
        { name: 'Terracotta', hex: '#b96a3d' }
      ],
      desc: 'The tee you reach for every day. Heavy organic cotton, a clean crew neck and a relaxed oversized fit that holds its shape wash after wash.',
      image: 'assets/tee.jpg',
      alt: 'Off-white organic cotton oversized t-shirt with crew neck'
    },
    {
      id: 'sweater', name: 'Cloud Knit Turtleneck', category: 'Women', price: 98, oldPrice: null,
      badge: 'New', rating: 4.8, reviews: 96, size: 'Cozy knit',
      sizes: ['S', 'M', 'L'],
      colors: [
        { name: 'Oatmeal', hex: '#e8dcc8' },
        { name: 'Taupe', hex: '#8a7a66' },
        { name: 'Ink', hex: '#1b1917' }
      ],
      desc: 'A chunky ribbed turtleneck knit in a soft wool blend. Warm without the weight, with a cozy fit that layers perfectly under coats.',
      image: 'assets/sweater.jpg',
      alt: 'Oatmeal chunky knit turtleneck sweater with ribbed texture'
    },
    {
      id: 'jacket', name: 'Heritage Denim Jacket', category: 'Men', price: 129, oldPrice: 159,
      badge: 'Sale', rating: 4.8, reviews: 142, size: 'Classic fit',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Indigo', hex: '#3a506b' },
        { name: 'Washed Black', hex: '#1b1917' }
      ],
      desc: 'A timeless denim jacket in sturdy cotton with a classic collar, button front and two chest pockets. It only gets better with age.',
      image: 'assets/jacket.jpg',
      alt: 'Indigo denim jacket with button front and chest pockets'
    },
    {
      id: 'hoodie', name: 'Mini Sage Fleece Hoodie', category: 'Kids', price: 45, oldPrice: null,
      badge: 'New', rating: 4.9, reviews: 61, size: 'Kids 2–8 yrs',
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8Y'],
      colors: [
        { name: 'Sage', hex: '#9aa88a' },
        { name: 'Sand', hex: '#d9c7b0' },
        { name: 'Ink', hex: '#1b1917' }
      ],
      desc: 'A soft fleece hoodie made for playground days. Kangaroo pocket, cozy hood and easy machine wash — parent approved.',
      image: 'assets/hoodie.jpg',
      alt: 'Kids sage-green fleece hoodie with kangaroo pocket'
    },
    {
      id: 'trousers', name: 'Tailored Wide-Leg Trousers', category: 'Women', price: 92, oldPrice: 115,
      badge: 'Sale', rating: 4.7, reviews: 88, size: 'High waist',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Taupe', hex: '#b3a08c' },
        { name: 'Ink', hex: '#1b1917' },
        { name: 'Olive', hex: '#5c6650' }
      ],
      desc: 'Tailored wide-leg trousers with a high waist and clean front pleats. Smart enough for work, comfortable enough for the weekend.',
      image: 'assets/trousers.jpg',
      alt: 'Warm taupe wide-leg trousers with high waist and front pleats'
    },
    {
      id: 'tote', name: 'Milano Leather Tote', category: 'Accessories', price: 139, oldPrice: null,
      badge: 'Bestseller', rating: 4.9, reviews: 156, size: 'One size',
      sizes: ['One Size'],
      colors: [
        { name: 'Tan', hex: '#b2763f' },
        { name: 'Noir', hex: '#1b1917' }
      ],
      desc: 'A roomy everyday tote in full-grain leather with gold hardware. Fits a laptop, a water bottle and everything in between.',
      image: 'assets/tote.jpg',
      alt: 'Tan leather tote bag with gold hardware'
    },
    {
      id: 'coat', name: 'Ashford Wool Overcoat', category: 'Men', price: 219, oldPrice: 279,
      badge: 'Sale', rating: 4.9, reviews: 73, size: 'Regular fit',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Charcoal', hex: '#3b3b3f' },
        { name: 'Ink', hex: '#1b1917' }
      ],
      desc: 'A tailored wool-blend overcoat with notch lapels and a clean single-breasted front. The statement piece of the winter wardrobe.',
      image: 'assets/coat.jpg',
      alt: 'Charcoal wool overcoat with tailored lapels'
    },
    {
      id: 'blazer', name: 'Bianca Structured Blazer', category: 'Women', price: 165, oldPrice: null,
      badge: 'New', rating: 4.8, reviews: 54, size: 'Tailored',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Ivory', hex: '#efe8da' },
        { name: 'Noir', hex: '#1b1917' },
        { name: 'Clay', hex: '#b96a3d' }
      ],
      desc: 'A sharp structured blazer with padded shoulders and gold buttons. Wear it with trousers for work, or over a dress for evenings.',
      image: 'assets/blazer.jpg',
      alt: 'Ivory structured blazer with gold buttons and tailored shoulders'
    },
    {
      id: 'kids-tee', name: 'Riviera Striped Tee', category: 'Kids', price: 26, oldPrice: 32,
      badge: 'Sale', rating: 4.7, reviews: 40, size: 'Kids 2–8 yrs',
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8Y'],
      colors: [
        { name: 'Navy', hex: '#2e3a59' },
        { name: 'Cream', hex: '#efe8da' }
      ],
      desc: 'A soft cotton tee with classic stripes and a comfy crew neck. Easy to wash, easy to love, made for busy little ones.',
      image: 'assets/kids-tee.jpg',
      alt: 'Kids navy and cream striped cotton t-shirt'
    },
    {
      id: 'cap', name: 'Classic Cotton Cap', category: 'Accessories', price: 29, oldPrice: null,
      badge: null, rating: 4.6, reviews: 67, size: 'One size',
      sizes: ['One Size'],
      colors: [
        { name: 'Cream', hex: '#e8dcc8' },
        { name: 'Ink', hex: '#1b1917' },
        { name: 'Clay', hex: '#b96a3d' }
      ],
      desc: 'A washed cotton twill cap with an adjustable strap and a small stitched emblem. A simple finish to any outfit.',
      image: 'assets/cap.jpg',
      alt: 'Cream cotton twill baseball cap with small stitched emblem'
    }
  ];

  const SHIPPING_FLAT = 10;
  const FREE_SHIPPING_FROM = 100;
  const STORE_KEYS = { cart: 'vestra_cart_v1', wish: 'vestra_wishlist_v1' };
  const STORE_EMAIL = 'hello@vestra.style';

  // Order confirmation email (EmailJS — https://www.emailjs.com).
  // Paste your three EmailJS values here to switch on real email sending.
  // Step-by-step guide (Roman Urdu): email-setup-guide.md
  const EMAIL_CONFIG = {
    serviceId: '',   // EmailJS → Email Services → Service ID
    templateId: '',  // EmailJS → Email Templates → Template ID
    publicKey: ''    // EmailJS → Account → General → Public Key
  };

  // Colour families used by the colour filter. Each product matches when one of its colour names is in the family.
  const COLOR_GROUPS = {
    black: { label: 'Black', names: ['Noir', 'Ink', 'Charcoal', 'Washed Black'] },
    cream: { label: 'White / Cream', names: ['Off White', 'Ivory', 'Cream'] },
    beige: { label: 'Beige / Tan', names: ['Sand', 'Champagne', 'Oatmeal', 'Taupe', 'Tan'] },
    green: { label: 'Green', names: ['Sage', 'Olive'] },
    blue: { label: 'Blue', names: ['Indigo', 'Navy'] },
    rust: { label: 'Rust', names: ['Terracotta', 'Clay'] }
  };
  const PRICE_RANGES = {
    all: { label: 'Any price', min: 0, max: Infinity },
    '0-50': { label: 'Under $50', min: 0, max: 50 },
    '50-100': { label: '$50 – $100', min: 50, max: 100 },
    '100-150': { label: '$100 – $150', min: 100, max: 150 },
    '150-9999': { label: 'Over $150', min: 150, max: Infinity }
  };

  // Colour previews. A colour with its own photo swaps the product photo in the detail view.
  // Colours without a photo use a CSS filter on the main photo as a close colour preview.
  const COLOR_VARIANTS = {
    'overshirt|Sage': { img: 'assets/variants/overshirt-sage.jpg', filter: 'sepia(1) hue-rotate(48deg) saturate(0.5) brightness(0.9)' },
    'overshirt|Charcoal': { img: 'assets/variants/overshirt-charcoal.jpg', filter: 'grayscale(1) brightness(0.34) contrast(1.2)' },
    'dress|Noir': { img: 'assets/variants/dress-noir.jpg', filter: 'grayscale(1) brightness(0.3) contrast(1.2)' },
    'dress|Olive': { img: 'assets/variants/dress-olive.jpg', filter: 'sepia(1) hue-rotate(45deg) saturate(0.55) brightness(0.85)' },
    'tee|Ink': { img: 'assets/variants/tee-ink.jpg', filter: 'grayscale(1) brightness(0.26) contrast(1.3)' },
    'tee|Terracotta': { img: 'assets/variants/tee-terracotta.jpg', filter: 'sepia(1) hue-rotate(-28deg) saturate(1.9) brightness(0.9)' },
    'sweater|Taupe': { img: 'assets/variants/sweater-taupe.jpg', filter: 'sepia(0.45) saturate(0.75) brightness(0.8)' },
    'sweater|Ink': { img: 'assets/variants/sweater-ink.jpg', filter: 'grayscale(1) brightness(0.3) contrast(1.25)' },
    'jacket|Washed Black': { img: 'assets/variants/jacket-washed-black.jpg', filter: 'grayscale(1) brightness(0.6) contrast(1.15)' },
    'hoodie|Sand': { img: 'assets/variants/hoodie-sand.jpg', filter: 'grayscale(0.9) sepia(0.55) saturate(0.9) brightness(1.12)' },
    'hoodie|Ink': { img: 'assets/variants/hoodie-ink.jpg', filter: 'grayscale(1) brightness(0.3) contrast(1.25)' },
    'trousers|Ink': { img: 'assets/variants/trousers-ink.jpg', filter: 'grayscale(1) brightness(0.28) contrast(1.25)' },
    'trousers|Olive': { img: 'assets/variants/trousers-olive.jpg', filter: 'sepia(1) hue-rotate(45deg) saturate(0.55) brightness(0.62) contrast(1.05)' },
    'tote|Noir': { img: 'assets/variants/tote-noir.jpg', filter: 'grayscale(1) brightness(0.3) contrast(1.25)' },
    'coat|Ink': { img: 'assets/variants/coat-ink.jpg', filter: 'brightness(0.7) contrast(1.05)' },
    'blazer|Noir': { img: 'assets/variants/blazer-noir.jpg', filter: 'grayscale(1) brightness(0.32) contrast(1.2)' },
    'blazer|Clay': { img: 'assets/variants/blazer-clay.jpg', filter: 'sepia(1) hue-rotate(-28deg) saturate(1.6) brightness(0.9)' },
    'kids-tee|Cream': { img: 'assets/variants/kids-tee-cream.jpg', filter: 'grayscale(1) brightness(2.3) contrast(0.78) sepia(0.28)' },
    'cap|Ink': { img: 'assets/variants/cap-ink.jpg', filter: 'grayscale(1) brightness(0.3) contrast(1.25)' },
    'cap|Clay': { img: 'assets/variants/cap-clay.jpg', filter: 'sepia(1) hue-rotate(-28deg) saturate(1.7) brightness(0.85)' }
  };
  function colorVariant(product, color) {
    return COLOR_VARIANTS[product.id + '|' + color.name] || {};
  }
  function colorImage(product, color) {
    const v = colorVariant(product, color);
    return v.img || product.image;
  }
  function colorFilter(product, color) {
    const v = colorVariant(product, color);
    return v.img ? '' : (v.filter || '');
  }

  /* ---------- State ---------- */
  const state = {
    filter: 'All',
    color: 'all',
    price: 'all',
    search: '',
    sort: 'featured',
    trackQuery: null,                       // order number being tracked, or null for the search form
    cart: loadJSON(STORE_KEYS.cart, {}),   // { "productId|size|colorHex": qty }
    wish: loadJSON(STORE_KEYS.wish, []),   // [productId]
    drawerTab: 'bag',
    qv: null,                              // quick view: { id, size, colorHex, qty }
    checkoutStep: 'form',                  // 'form' or 'done'
    lastOrder: null,
    emailStatus: null,                     // { state: 'sending' | 'sent' | 'failed' | 'off', to }
    infoPage: null                         // key of the open info page (shipping, returns, ...)
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const money = (n) => '$' + Number(n).toFixed(2);
  const byId = (id) => PRODUCTS.find((p) => p.id === id);

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      const val = raw ? JSON.parse(raw) : fallback;
      return val && typeof val === 'object' ? val : fallback;
    } catch (err) {
      return fallback;
    }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* storage full or blocked */ }
  }

  /* ---------- DOM refs ---------- */
  const grid = $('#productGrid');
  const shopEmpty = $('#shopEmpty');
  const resultCount = $('#resultCount');
  const searchInput = $('#searchInput');
  const sortSelect = $('#sortSelect');
  const filters = $('#filters');
  const colorFilters = $('#colorFilters');
  const priceFilter = $('#priceFilter');
  const resetFilters = $('#resetFilters');
  const cartCount = $('#cartCount');
  const wishCount = $('#wishCount');
  const drawer = $('#drawer');
  const overlay = $('#overlay');
  const drawerBody = $('#drawerBody');
  const drawerFoot = $('#drawerFoot');
  const bagTabCount = $('#bagTabCount');
  const savedTabCount = $('#savedTabCount');
  const qvRoot = $('#qvRoot');
  const qvContent = $('#qvContent');
  const qvDialog = $('#qvDialog');
  const coRoot = $('#coRoot');
  const coContent = $('#coContent');
  const coDialog = $('#coDialog');
  const trkRoot = $('#trkRoot');
  const trkContent = $('#trkContent');
  const trkDialog = $('#trkDialog');
  const infoRoot = $('#infoRoot');
  const infoContent = $('#infoContent');
  const infoDialog = $('#infoDialog');

  /* ---------- Rendering: products ---------- */
  function getVisibleProducts() {
    let list = PRODUCTS.slice();
    if (state.filter === 'Sale') {
      list = list.filter((p) => p.oldPrice);
    } else if (state.filter !== 'All') {
      list = list.filter((p) => p.category === state.filter);
    }
    if (state.color !== 'all' && COLOR_GROUPS[state.color]) {
      const names = COLOR_GROUPS[state.color].names;
      list = list.filter((p) => p.colors.some((c) => names.includes(c.name)));
    }
    if (state.price !== 'all' && PRICE_RANGES[state.price]) {
      const range = PRICE_RANGES[state.price];
      // The lower bound is inclusive and the upper bound is exclusive, so a $100 item belongs to $100 – $150.
      list = list.filter((p) => p.price >= range.min && p.price < range.max);
    }
    const q = state.search.trim().toLowerCase();
    if (q) {
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.alt.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    }
    switch (state.sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews); break;
      case 'popular': list.sort((a, b) => b.reviews - a.reviews || b.rating - a.rating); break;
      default: break; // featured = data order
    }
    return list;
  }

  function productCard(p, index) {
    const saved = state.wish.includes(p.id);
    const badgeClass = p.badge === 'Sale' ? 'sale' : p.badge === 'New' ? 'new' : '';
    return `
      <article class="product-card" style="animation-delay:${Math.min(index * 45, 360)}ms" data-id="${p.id}">
        <div class="card-media">
          ${p.badge ? `<span class="badge ${badgeClass}">${p.badge}</span>` : ''}
          <button class="wish-btn ${saved ? 'active' : ''}" data-action="wish" data-id="${p.id}" aria-pressed="${saved}" aria-label="${saved ? 'Remove' : 'Save'} ${p.name} ${saved ? 'from' : 'to'} wishlist">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg>
          </button>
          <img src="${p.image}" alt="${p.alt}" width="640" height="861" loading="lazy">
          <button class="card-view" data-action="view" data-id="${p.id}" aria-label="View details of ${p.name}"></button>
          <button class="card-add" data-action="add" data-id="${p.id}" aria-label="Add ${p.name} to bag">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>
            <span>Add to bag</span>
          </button>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span>${p.category}</span>
            <span class="card-rating"><span class="star">&#9733;</span>${p.rating.toFixed(1)} <span>(${p.reviews})</span></span>
          </div>
          <h3 class="card-name"><button class="name-btn" data-action="view" data-id="${p.id}">${p.name}</button></h3>
          <div class="card-colors" aria-hidden="true">
            ${p.colors.map((c) => `<span class="swatch" style="background:${c.hex}"></span>`).join('')}
          </div>
          <div class="card-foot">
            <div class="price">
              <span class="price-now">${money(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>` : ''}
            </div>
            <span class="card-size">${p.size}</span>
          </div>
        </div>
      </article>`;
  }

  function renderProducts() {
    const list = getVisibleProducts();
    grid.innerHTML = list.map(productCard).join('');
    shopEmpty.hidden = list.length > 0;
    grid.hidden = list.length === 0;

    const active = [];
    if (state.filter !== 'All') active.push(state.filter === 'Sale' ? 'sale items' : state.filter.toLowerCase());
    if (state.color !== 'all' && COLOR_GROUPS[state.color]) active.push(COLOR_GROUPS[state.color].label);
    if (state.price !== 'all' && PRICE_RANGES[state.price]) active.push(PRICE_RANGES[state.price].label);
    const searchNote = state.search.trim() ? ` matching “${escapeHTML(state.search.trim())}”` : '';
    const summary = active.length ? ` — ${active.join(' · ')}` : '';
    resultCount.innerHTML = list.length
      ? `Showing <strong>${list.length}</strong> of ${PRODUCTS.length} products${summary}${searchNote}`
      : 'No products match your filters.';

    const hasFilter = state.filter !== 'All' || state.color !== 'all' || state.price !== 'all' || state.search.trim() !== '';
    resetFilters.hidden = !hasFilter;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  /* ---------- Product detail (quick view) ---------- */
  let lastQvFocus = null;
  let qvCloseTimer = null;

  function openQuickView(id) {
    const p = byId(id);
    if (!p) return;
    lastQvFocus = document.activeElement;
    state.qv = { id: p.id, size: p.sizes[0], colorHex: p.colors[0].hex, qty: 1 };
    renderQuickView();
    if (qvCloseTimer) { clearTimeout(qvCloseTimer); qvCloseTimer = null; }
    qvRoot.hidden = false;
    requestAnimationFrame(() => qvRoot.classList.add('open'));
    document.body.classList.add('no-scroll');
    setTimeout(() => { $('#qvClose').focus(); }, 80);
  }

  function closeQuickView() {
    if (qvRoot.hidden) return;
    if (qvDialog.contains(document.activeElement) && lastQvFocus && typeof lastQvFocus.focus === 'function') {
      lastQvFocus.focus();
    }
    qvRoot.classList.remove('open');
    refreshScrollLock();
    qvCloseTimer = setTimeout(() => { qvRoot.hidden = true; qvCloseTimer = null; }, 300);
  }

  function renderQuickView() {
    const q = state.qv;
    if (!q) return;
    const p = byId(q.id);
    if (!p) return;
    const col = p.colors.find((c) => c.hex === q.colorHex) || p.colors[0];
    const saved = state.wish.includes(p.id);
    const badgeClass = p.badge === 'Sale' ? 'sale' : p.badge === 'New' ? 'new' : '';
    const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const imgSrc = colorImage(p, col);
    const imgFilter = colorFilter(p, col);

    qvContent.innerHTML = `
      <div class="qv-media">
        <img src="${imgSrc}" alt="${p.name} in ${col.name}" width="640" height="861"${imgFilter ? ` style="filter:${imgFilter}"` : ''}>
        ${p.badge ? `<span class="badge ${badgeClass}">${p.badge}</span>` : ''}
      </div>
      <div class="qv-info">
        <p class="qv-cat">${p.category}
          <span class="card-rating"><span class="star">&#9733;</span>${p.rating.toFixed(1)} <span>(${p.reviews} reviews)</span></span>
        </p>
        <h2 class="qv-name" id="qvName">${p.name}</h2>
        <div class="price qv-price">
          <span class="price-now">${money(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span><span class="qv-off">Save ${off}%</span>` : ''}
        </div>
        <p class="qv-desc">${p.desc}</p>

        <div class="qv-field">
          <p class="qv-label">Colour: <strong>${col.name}</strong></p>
          <div class="qv-colors" role="group" aria-label="Choose colour">
            ${p.colors.map((c) => `
              <button class="qv-swatch ${c.hex === q.colorHex ? 'selected' : ''}" data-action="qv-color" data-hex="${c.hex}"
                style="--c:${c.hex}" aria-label="${c.name}" aria-pressed="${c.hex === q.colorHex}" title="${c.name}"></button>`).join('')}
          </div>
        </div>

        <div class="qv-field">
          <p class="qv-label qv-label-row"><span>Size: <strong>${q.size}</strong></span>
            <button class="link-btn" type="button" data-action="qv-info" data-info="size-guide">Size guide</button>
          </p>
          <div class="qv-sizes" role="group" aria-label="Choose size">
            ${p.sizes.map((s) => `
              <button class="qv-size ${s === q.size ? 'selected' : ''}" data-action="qv-size" data-size="${s}" aria-pressed="${s === q.size}">${s}</button>`).join('')}
          </div>
        </div>

        <div class="qv-field">
          <p class="qv-label">Quantity: <strong>${q.qty}</strong></p>
          <div class="qty qv-qty" role="group" aria-label="Choose quantity">
            <button type="button" data-action="qv-dec" aria-label="Decrease quantity"${q.qty <= 1 ? ' disabled' : ''}>&minus;</button>
            <span aria-live="polite">${q.qty}</span>
            <button type="button" data-action="qv-inc" aria-label="Increase quantity"${q.qty >= 10 ? ' disabled' : ''}>+</button>
          </div>
        </div>

        <div class="qv-actions">
          <button class="btn btn-primary qv-add" data-action="qv-add" aria-label="Add ${q.qty} × ${p.name} to bag">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>
            <span>Add to bag &middot; ${money(p.price * q.qty)}</span>
          </button>
          <button class="qv-wish ${saved ? 'active' : ''}" data-action="qv-wish" aria-pressed="${saved}"
            aria-label="${saved ? 'Remove' : 'Save'} ${p.name} ${saved ? 'from' : 'to'} wishlist">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg>
          </button>
        </div>

        <ul class="qv-perks">
          <li>Free shipping on orders over $100</li>
          <li>30-day easy returns</li>
          <li>Quality checked by hand</li>
        </ul>
      </div>`;
  }

  /* ---------- Cart logic ---------- */
  // Cart keys look like "productId|size|colorHex". Old plain-id keys still work.
  function parseKey(key) {
    const parts = String(key).split('|');
    const p = byId(parts[0]);
    if (!p) return null;
    const size = p.sizes.includes(parts[1]) ? parts[1] : p.sizes[0];
    const color = p.colors.find((c) => c.hex === parts[2]) || p.colors[0];
    return { key: key, product: p, size: size, color: color, image: colorImage(p, color) };
  }
  function cartItems() {
    return Object.keys(state.cart)
      .map((key) => {
        const item = parseKey(key);
        return item ? Object.assign(item, { qty: state.cart[key] }) : null;
      })
      .filter((item) => item && item.qty > 0);
  }
  function cartCountTotal() {
    return cartItems().reduce((sum, item) => sum + item.qty, 0);
  }
  function cartSubtotal() {
    return cartItems().reduce((sum, item) => sum + item.product.price * item.qty, 0);
  }
  function shippingCost() {
    const sub = cartSubtotal();
    if (sub === 0) return 0;
    return sub >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FLAT;
  }

  function addToCart(id, qty, opts) {
    const p = byId(id);
    if (!p) return;
    opts = opts || {};
    const size = p.sizes.includes(opts.size) ? opts.size : p.sizes[0];
    const color = p.colors.find((c) => c.hex === opts.colorHex) || p.colors[0];
    const key = p.id + '|' + size + '|' + color.hex;
    state.cart[key] = Math.min((state.cart[key] || 0) + (qty || 1), 99);
    save(STORE_KEYS.cart, state.cart);
    syncUI();
    renderDrawer();
    if (opts.toast === false) return;
    toast(`${p.name} (${size}) added to bag`);
    bumpEl(cartCount);
  }

  function setQty(key, qty) {
    if (qty <= 0) { delete state.cart[key]; }
    else { state.cart[key] = Math.min(qty, 99); }
    save(STORE_KEYS.cart, state.cart);
    syncUI();
    renderDrawer();
  }

  function removeFromCart(key) {
    const item = parseKey(key);
    delete state.cart[key];
    save(STORE_KEYS.cart, state.cart);
    syncUI();
    renderDrawer();
    if (item) toast(`${item.product.name} removed from bag`);
  }

  function toggleWish(id, btn) {
    const p = byId(id);
    if (!p) return;
    const i = state.wish.indexOf(id);
    if (i === -1) {
      state.wish.push(id);
      toast(`${p.name} saved to wishlist`);
    } else {
      state.wish.splice(i, 1);
      toast(`${p.name} removed from wishlist`);
    }
    save(STORE_KEYS.wish, state.wish);
    syncUI();
    renderDrawer();

    // update matching heart buttons in the grid without a full re-render
    $$('.wish-btn[data-id="' + id + '"]').forEach((el) => {
      const active = state.wish.includes(id);
      el.classList.toggle('active', active);
      el.setAttribute('aria-pressed', String(active));
      el.setAttribute('aria-label', (active ? 'Remove ' : 'Save ') + p.name + (active ? ' from' : ' to') + ' wishlist');
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
    });
    if (btn) bumpEl(wishCount);
  }

  function bumpEl(el) {
    if (!el) return;
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  }

  /* ---------- Drawer ---------- */
  let lastFocus = null;

  function openDrawer(tab) {
    lastFocus = document.activeElement;
    state.drawerTab = tab || 'bag';
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
    document.body.classList.add('no-scroll');
    renderDrawer();
    setTimeout(() => { $('#closeDrawer').focus(); }, 80);
  }

  function closeDrawer() {
    // move focus out of the drawer before hiding it from assistive tech
    if (drawer.contains(document.activeElement) && lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
    refreshScrollLock();
    if (lastFocus && typeof lastFocus.focus === 'function' && !drawer.contains(document.activeElement)) {
      lastFocus.focus();
    }
  }

  function renderDrawer() {
    bagTabCount.textContent = cartCountTotal();
    savedTabCount.textContent = state.wish.length;
    $$('.drawer-tab').forEach((tab) => {
      const on = tab.dataset.tab === state.drawerTab;
      tab.classList.toggle('active', on);
      tab.setAttribute('aria-selected', String(on));
    });

    if (state.drawerTab === 'bag') {
      renderBag();
    } else {
      renderSaved();
    }
  }

  function renderBag() {
    const items = cartItems();
    if (!items.length) {
      drawerBody.innerHTML = `
        <div class="drawer-empty">
          <div class="empty-icon" aria-hidden="true">&#128717;</div>
          <h3>Your bag is empty</h3>
          <p>Looks like you haven’t added anything yet. Explore the collection and find something you love.</p>
          <button class="btn btn-primary" data-action="continue">Continue shopping</button>
        </div>`;
      drawerFoot.hidden = false;
      updateTotals();
      $('#checkoutBtn').disabled = true;
      return;
    }

    drawerFoot.hidden = false;
    $('#checkoutBtn').disabled = false;

    drawerBody.innerHTML = items.map((item) => {
      const p = item.product;
      return `
      <div class="cart-line" data-key="${escapeHTML(item.key)}">
        <img src="${item.image}" alt="${p.alt}" width="76" height="96" loading="lazy">
        <div>
          <div class="cart-line-top">
            <div>
              <h4>${p.name}</h4>
              <p class="line-size">${p.category} &middot; ${item.size} &middot; ${item.color.name}</p>
            </div>
            <span class="line-price">${money(p.price * item.qty)}</span>
          </div>
          <div class="cart-line-bot">
            <div class="qty" role="group" aria-label="Quantity for ${p.name}, ${item.color.name}, size ${item.size}">
              <button data-action="dec" data-key="${escapeHTML(item.key)}" aria-label="Decrease quantity of ${p.name}">&minus;</button>
              <span aria-live="polite">${item.qty}</span>
              <button data-action="inc" data-key="${escapeHTML(item.key)}" aria-label="Increase quantity of ${p.name}">+</button>
            </div>
            <button class="remove-btn" data-action="remove" data-key="${escapeHTML(item.key)}" aria-label="Remove ${p.name} from bag">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V5h6v2M7 7l1 12h8l1-12"/></svg>
              Remove
            </button>
          </div>
        </div>
      </div>`;
    }).join('');
    updateTotals();
  }

  function updateTotals() {
    const sub = cartSubtotal();
    const ship = shippingCost();
    $('#sumSubtotal').textContent = money(sub);
    $('#sumShipping').textContent = ship === 0 ? 'Free' : money(ship);
    $('#sumTotal').textContent = money(sub + ship);
    const note = $('#shipNote');
    const bar = $('#shipBar');
    const fill = $('#shipBarFill');
    if (sub === 0) {
      note.textContent = '';
      if (bar) bar.hidden = true;
    } else {
      if (bar && fill) {
        bar.hidden = false;
        bar.classList.toggle('full', ship === 0);
        fill.style.width = Math.min(100, Math.round((sub / FREE_SHIPPING_FROM) * 100)) + '%';
      }
      if (ship === 0) note.textContent = 'You unlocked free shipping.';
      else note.textContent = `Add ${money(FREE_SHIPPING_FROM - sub)} more for free shipping.`;
    }
  }

  function renderSaved() {
    const items = state.wish.map(byId).filter(Boolean);
    drawerFoot.hidden = true;
    if (!items.length) {
      drawerBody.innerHTML = `
        <div class="drawer-empty">
          <div class="empty-icon" aria-hidden="true">&#9825;</div>
          <h3>No saved items yet</h3>
          <p>Tap the heart on any product to keep it here for later.</p>
          <button class="btn btn-primary" data-action="continue">Browse products</button>
        </div>`;
      return;
    }
    drawerBody.innerHTML = items.map((p) => `
      <div class="saved-line" data-id="${p.id}">
        <img src="${p.image}" alt="${p.alt}" width="64" height="80" loading="lazy">
        <div class="saved-info">
          <h4>${p.name}</h4>
          <p>${money(p.price)}</p>
        </div>
        <div class="saved-actions">
          <button class="mini-btn" data-action="move-to-bag" data-id="${p.id}">Move to bag</button>
          <button class="remove-btn" data-action="unwish" data-id="${p.id}">Remove</button>
        </div>
      </div>`).join('');
  }

  /* ---------- Checkout ---------- */
  let lastCoFocus = null;
  let coCloseTimer = null;
  const CO_COUNTRIES = ['Pakistan', 'United Kingdom', 'United States', 'United Arab Emirates', 'Canada', 'Saudi Arabia', 'Other'];
  const PHONE_PLACEHOLDERS = {
    Pakistan: '0300 1234567', 'United Kingdom': '07123 456789', 'United States': '212 555 0134',
    'United Arab Emirates': '050 123 4567', Canada: '416 555 0134', 'Saudi Arabia': '050 123 4567', Other: 'Phone number'
  };
  const POSTAL_PLACEHOLDERS = {
    Pakistan: '54000', 'United Kingdom': 'SW1A 1AA', 'United States': '10001',
    'United Arab Emirates': 'P.O. Box 12345', Canada: 'K1A 0B1', 'Saudi Arabia': '11564', Other: 'Postal code'
  };
  // Major Pakistani cities and the postal code prefixes they use. This catches a valid-looking code from the wrong city.

  const PK_POSTAL_BY_CITY = {
    rawalpindi: { prefix: '46', example: '46000' }, islamabad: { prefix: '44', example: '44000' },
    lahore: { prefix: '54', example: '54000' }, karachi: { prefix: '74', example: '74200' },
    faisalabad: { prefix: '38', example: '38000' }, multan: { prefix: '60', example: '60000' },
    peshawar: { prefix: '25', example: '25000' }, quetta: { prefix: '87', example: '87300' },
    gujranwala: { prefix: '52', example: '52250' }, sialkot: { prefix: '51', example: '51310' },
    hyderabad: { prefix: '71', example: '71000' }, bahawalpur: { prefix: '63', example: '63100' },
    sargodha: { prefix: '40', example: '40100' }, abbottabad: { prefix: '22', example: '22010' },
    murree: { prefix: '47', example: '47180' }, kasur: { prefix: '55', example: '55000' },
    sahiwal: { prefix: '57', example: '57000' }, okara: { prefix: '56', example: '56300' },
    jhelum: { prefix: '49', example: '49600' }, chakwal: { prefix: '48', example: '48800' },
    attock: { prefix: '43', example: '43600' }, gilgit: { prefix: '15', example: '15100' },
    skardu: { prefix: '16', example: '16100' }, sukkur: { prefix: '65', example: '65200' },
    larkana: { prefix: '77', example: '77100' }, 'rahim yar khan': { prefix: '64', example: '64200' },
    'dera ghazi khan': { prefix: '32', example: '32200' }, mardan: { prefix: '23', example: '23200' },
    mansehra: { prefix: '21', example: '21300' }, mingora: { prefix: '19', example: '19100' },
    muzaffarabad: { prefix: '13', example: '13100' }, mirpur: { prefix: '10', example: '10250' }
  };

  function openCheckout() {
    if (!cartItems().length) return;
    lastCoFocus = document.activeElement;
    closeDrawer();
    state.checkoutStep = 'form';
    renderCheckout();
    if (coCloseTimer) { clearTimeout(coCloseTimer); coCloseTimer = null; }
    coRoot.hidden = false;
    requestAnimationFrame(() => coRoot.classList.add('open'));
    document.body.classList.add('no-scroll');
    setTimeout(() => { const first = $('#coName'); if (first) first.focus(); }, 90);
  }

  function closeCheckout() {
    if (coRoot.hidden) return;
    if (coDialog.contains(document.activeElement) && lastCoFocus && typeof lastCoFocus.focus === 'function') {
      lastCoFocus.focus();
    }
    coRoot.classList.remove('open');
    refreshScrollLock();
    coCloseTimer = setTimeout(() => { coRoot.hidden = true; coCloseTimer = null; }, 300);
  }

  function renderCheckout() {
    if (state.checkoutStep === 'done' && state.lastOrder) { renderOrderDone(); return; }
    const items = cartItems();
    const sub = cartSubtotal();
    const ship = shippingCost();
    coContent.innerHTML = `
      <div class="co-grid">
        <form class="co-form" id="coForm" novalidate>
          <p class="eyebrow"><span class="dot"></span>Checkout</p>
          <h2 id="coTitle">Your details</h2>
          <p class="co-sub">Enter your contact and delivery address to place the order.</p>

          <fieldset class="co-section">
            <legend>Contact</legend>
            <div class="co-fields">
              <div class="field full">
                <label for="coName">Full name</label>
                <input class="co-input" id="coName" name="name" autocomplete="name" placeholder="e.g. Sara Ahmed" required>
                <span class="field-error" data-error="name"></span>
              </div>
              <div class="field">
                <label for="coEmail">Email</label>
                <input class="co-input" id="coEmail" name="email" type="email" autocomplete="email" placeholder="name@example.com" required>
                <span class="field-error" data-error="email"></span>
              </div>
              <div class="field">
                <label for="coPhone">Phone</label>
                <input class="co-input" id="coPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Phone number" required>
                <span class="field-error" data-error="phone"></span>
              </div>
            </div>
          </fieldset>

          <fieldset class="co-section">
            <legend>Delivery address</legend>
            <div class="co-fields">
              <div class="field full">
                <label for="coAddr1">Address line 1</label>
                <input class="co-input" id="coAddr1" name="addr1" autocomplete="address-line1" placeholder="House 12, Street 5" required>
                <span class="field-error" data-error="addr1"></span>
              </div>
              <div class="field full">
                <label for="coAddr2">Address line 2 <span>(optional)</span></label>
                <input class="co-input" id="coAddr2" name="addr2" autocomplete="address-line2" placeholder="Area, landmark">
              </div>
              <div class="field full">
                <label for="coCountry">Country</label>
                <select class="co-input" id="coCountry" name="country" autocomplete="country-name" required>
                  <option value="">Select country</option>
                  ${CO_COUNTRIES.map((c) => `<option value="${c}">${c}</option>`).join('')}
                </select>
                <span class="field-error" data-error="country"></span>
              </div>
              <div class="field">
                <label for="coCity">City</label>
                <input class="co-input" id="coCity" name="city" autocomplete="address-level2" placeholder="City" required>
                <span class="field-error" data-error="city"></span>
              </div>
              <div class="field">
                <label for="coPostal">Postal code</label>
                <input class="co-input" id="coPostal" name="postal" autocomplete="postal-code" placeholder="Postal code" required>
                <span class="field-error" data-error="postal"></span>
              </div>
            </div>
          </fieldset>

          <fieldset class="co-section">
            <legend>Payment method</legend>
            <div class="co-pay">
              <label class="pay-opt">
                <input type="radio" name="payment" value="Cash on Delivery" checked>
                <span class="pay-dot"></span>
                <span><strong>Cash on Delivery</strong><small>Pay when your order arrives</small></span>
              </label>
              <label class="pay-opt">
                <input type="radio" name="payment" value="Card (demo)">
                <span class="pay-dot"></span>
                <span><strong>Card</strong><small>Demo only — no real charge</small></span>
              </label>
            </div>
          </fieldset>

          <button type="submit" class="btn btn-primary btn-block co-submit">Place order &middot; ${money(sub + ship)}</button>
          <p class="demo-note">Demo store — no real payment or delivery takes place.</p>
        </form>

        <aside class="co-summary" aria-label="Order summary">
          <h3>Order summary</h3>
          <ul class="co-items">
            ${items.map((it) => `
              <li>
                <img src="${it.image}" alt="" width="54" height="68">
                <div>
                  <strong>${it.product.name}</strong>
                  <small>${it.size} &middot; ${it.color.name} &middot; Qty ${it.qty}</small>
                </div>
                <span>${money(it.product.price * it.qty)}</span>
              </li>`).join('')}
          </ul>
          <div class="co-totals">
            <div class="sum-row"><span>Subtotal</span><span>${money(sub)}</span></div>
            <div class="sum-row"><span>Shipping</span><span>${ship === 0 ? 'Free' : money(ship)}</span></div>
            <div class="sum-row total"><span>Total</span><span>${money(sub + ship)}</span></div>
          </div>
          <p class="co-note">Free shipping on orders over $100 &middot; 30-day easy returns</p>
        </aside>
      </div>`;
  }

  function readOrderForm(form) {
    const fd = new FormData(form);
    return {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      addr1: String(fd.get('addr1') || '').trim(),
      addr2: String(fd.get('addr2') || '').trim(),
      city: String(fd.get('city') || '').trim(),
      postal: String(fd.get('postal') || '').trim(),
      country: String(fd.get('country') || '').trim(),
      payment: String(fd.get('payment') || 'Cash on Delivery')
    };
  }

  /* Each validator returns an empty string when the value is valid, or a clear error message. */
  function validateName(raw) {
    const v = String(raw || '').trim().replace(/\s+/g, ' ');
    if (!v) return 'Please enter your full name.';
    if (!/^[\p{L}][\p{L}\p{M}'’.-]*(?:\s+[\p{L}][\p{L}\p{M}'’.-]*)+$/u.test(v)) {
      return 'Enter your first and last name using letters only.';
    }
    if (v.split(' ').some((part) => part.replace(/['’.-]/g, '').length < 2)) {
      return 'Each part of your name must have at least 2 letters.';
    }
    return '';
  }

  function validateEmail(raw) {
    const v = String(raw || '').trim();
    if (!v) return 'Please enter your email address.';
    const ok = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(v)
      && !/^\.|\.\.|\.@/.test(v);
    return ok ? '' : 'Enter a valid email, e.g. name@example.com.';
  }

  function validatePhone(raw, country) {
    const v = String(raw || '').trim();
    if (!v) return 'Please enter your phone number.';
    if (!/^\+?[\d\s().-]+$/.test(v)) return 'Phone number can only contain digits, spaces and +.';
    const digits = v.replace(/\D/g, '');
    if (!country) return digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a valid phone number (7 to 15 digits).';
    let n = digits;
    if (country === 'Pakistan') {
      if (n.startsWith('92') && n.length === 12) n = n.slice(2);
      else if (n.startsWith('0')) n = n.slice(1);
      return /^3\d{9}$/.test(n) ? '' : 'Enter a valid Pakistani mobile number: 03XX XXXXXXX (11 digits).';
    }
    if (country === 'United Kingdom') {
      if (n.startsWith('44') && n.length >= 11) n = n.slice(2);
      else if (n.startsWith('0')) n = n.slice(1);
      return /^(?:7\d{9}|[1-3]\d{8,9})$/.test(n) ? '' : 'Enter a valid UK number, e.g. 07123 456789.';
    }
    if (country === 'United States' || country === 'Canada') {
      if (n.length === 11 && n.startsWith('1')) n = n.slice(1);
      const ok = /^[2-9]\d{2}[2-9]\d{6}$/.test(n);
      return ok ? '' : (country === 'Canada' ? 'Enter a valid 10-digit Canadian number, e.g. 416 555 0134.' : 'Enter a valid 10-digit US number, e.g. 212 555 0134.');
    }
    if (country === 'United Arab Emirates') {
      if (n.startsWith('971') && n.length === 12) n = n.slice(3);
      else if (n.startsWith('0')) n = n.slice(1);
      return /^5[024568]\d{7}$/.test(n) ? '' : 'Enter a valid UAE mobile number, e.g. 050 123 4567.';
    }
    if (country === 'Saudi Arabia') {
      if (n.startsWith('966') && n.length === 12) n = n.slice(3);
      else if (n.startsWith('0')) n = n.slice(1);
      return /^5\d{8}$/.test(n) ? '' : 'Enter a valid Saudi mobile number, e.g. 050 123 4567.';
    }
    return digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a valid phone number (7 to 15 digits).';
  }

  function validateAddress(raw) {
    const v = String(raw || '').trim().replace(/\s+/g, ' ');
    if (!v) return 'Please enter your street address.';
    if (v.length < 8 || v.split(' ').length < 2) return 'Enter your full street address, e.g. House 12, Street 5.';
    if (!/\d/.test(v)) return 'Add a house or building number, e.g. House 12, Street 5.';
    if (!/\p{L}/u.test(v)) return 'Enter a valid street address.';
    return '';
  }

  function validateCity(raw) {
    const v = String(raw || '').trim().replace(/\s+/g, ' ');
    if (!v) return 'Please enter your city.';
    if (v.length < 2 || !/^[\p{L}][\p{L}\p{M}\s.'’-]*$/u.test(v)) return 'Enter a valid city name using letters only.';
    return '';
  }

  function validatePostal(raw, country, city) {
    const v = String(raw || '').trim();
    if (!v) return 'Please enter your postal code.';
    if (!country) return 'Select your country first, then enter the postal code.';
    switch (country) {
      case 'Pakistan': {
        if (!/^\d{5}$/.test(v)) return 'Enter a valid 5-digit Pakistani postal code, e.g. 54000.';
        const cityKey = String(city || '').trim().toLowerCase().replace(/\s+/g, ' ');
        const rule = PK_POSTAL_BY_CITY[cityKey];
        if (rule && !v.startsWith(rule.prefix)) {
          const cityName = cityKey.replace(/\b\w/g, (ch) => ch.toUpperCase());
          return `Postal code ${v} does not match ${cityName}. ${cityName} codes start with ${rule.prefix}, e.g. ${rule.example}.`;
        }
        return '';
      }
      case 'United States':
        return /^\d{5}(?:-\d{4})?$/.test(v) ? '' : 'Enter a valid 5-digit US ZIP code, e.g. 10001.';
      case 'United Kingdom':
        return /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i.test(v) ? '' : 'Enter a valid UK postcode, e.g. SW1A 1AA.';
      case 'Canada':
        return /^[A-Z]\d[A-Z]\s?\d[A-Z]\d$/i.test(v) ? '' : 'Enter a valid Canadian postal code, e.g. K1A 0B1.';
      case 'Saudi Arabia':
        return /^\d{5}(?:-\d{4})?$/.test(v) ? '' : 'Enter a valid 5-digit Saudi postal code, e.g. 11564.';
      case 'United Arab Emirates':
        return /^(?:\d{4,6}|P\.?\s?O\.?\s?Box\s?\d{1,6})$/i.test(v) ? '' : 'Enter a P.O. Box or 4–6 digit postal code, e.g. P.O. Box 12345.';
      default:
        return /^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/.test(v) ? '' : 'Enter a valid postal code (3–10 letters or digits).';
    }
  }

  function validateField(field, data) {
    switch (field) {
      case 'name': return validateName(data.name);
      case 'email': return validateEmail(data.email);
      case 'phone': return validatePhone(data.phone, data.country);
      case 'addr1': return validateAddress(data.addr1);
      case 'city': return validateCity(data.city);
      case 'country': return CO_COUNTRIES.includes(data.country) ? '' : 'Please select your country.';
      case 'postal': return validatePostal(data.postal, data.country, data.city);
      default: return '';
    }
  }

  const ORDER_FIELDS = ['name', 'email', 'phone', 'addr1', 'city', 'postal', 'country'];

  function validateOrder(data) {
    const errors = {};
    ORDER_FIELDS.forEach((field) => {
      const msg = validateField(field, data);
      if (msg) errors[field] = msg;
    });
    return errors;
  }

  function setFieldState(name, error, valid) {
    const field = coContent.querySelector(`[name="${name}"]`);
    const msg = coContent.querySelector(`[data-error="${name}"]`);
    if (!field) return;
    field.classList.toggle('invalid', !!error);
    field.classList.toggle('valid', !error && !!valid);
    field.setAttribute('aria-invalid', error ? 'true' : 'false');
    if (msg) msg.textContent = error || '';
  }

  function showOrderErrors(errors) {
    ORDER_FIELDS.forEach((field) => setFieldState(field, errors[field] || '', false));
  }

  function updateCountryHints(country) {
    const phone = coContent.querySelector('#coPhone');
    const postal = coContent.querySelector('#coPostal');
    if (phone) phone.placeholder = PHONE_PLACEHOLDERS[country] || 'Phone number';
    if (postal) postal.placeholder = POSTAL_PLACEHOLDERS[country] || 'Postal code';
  }

  function placeOrder(data) {
    const items = cartItems();
    const sub = cartSubtotal();
    const ship = shippingCost();
    const now = new Date();
    const order = {
      number: 'VST-' + now.getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000)),
      placedAt: now.toISOString(),
      items: items.map((it) => ({
        name: it.product.name, size: it.size, color: it.color.name,
        qty: it.qty, price: it.product.price, image: it.image
      })),
      subtotal: sub, shipping: ship, total: sub + ship,
      customer: { name: data.name, email: data.email, phone: data.phone },
      address: { line1: data.addr1, line2: data.addr2, city: data.city, postal: data.postal, country: data.country },
      payment: data.payment
    };
    const savedOrders = loadJSON('vestra_orders_v1', []);
    const orders = Array.isArray(savedOrders) ? savedOrders : [];
    orders.unshift(order);
    save('vestra_orders_v1', orders.slice(0, 10));

    state.lastOrder = order;
    state.emailStatus = { state: emailConfigured() ? 'sending' : 'off', to: order.customer.email };
    state.cart = {};
    save(STORE_KEYS.cart, state.cart);
    state.checkoutStep = 'done';
    syncUI();
    renderDrawer();
    renderCheckout();
    toast('Order confirmed — thank you!');
    if (emailConfigured()) deliverOrderEmail(order);
  }

  function formatDate(d) {
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function renderOrderDone() {
    const o = state.lastOrder;
    const placed = new Date(o.placedAt);
    const prog = orderProgress(o);
    const totalQty = o.items.reduce((sum, it) => sum + it.qty, 0);
    const first = escapeHTML(o.customer.name.split(' ')[0]);
    coContent.innerHTML = `
      <div class="co-done">
        <div class="ok-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
        </div>
        <p class="eyebrow"><span class="dot"></span>Order confirmed</p>
        <h2 id="coTitle">Thank you, ${first}!</h2>
        <p class="co-done-sub">Your order is confirmed. Keep your order number safe — use it to track this order at any time.</p>
        <div class="co-mail" id="coMailStatus" role="status" aria-live="polite"></div>

        <div class="co-meta">
          <div><small>Order number</small><strong>${o.number}</strong></div>
          <div><small>Order date</small><strong>${formatDate(placed)}</strong></div>
          <div><small>Est. delivery</small><strong>${formatDate(prog.eta)}</strong></div>
          <div><small>Payment</small><strong>${escapeHTML(o.payment)}</strong></div>
        </div>

        <div class="co-track-strip">
          <span class="trk-status">${ORDER_STEPS[prog.index].label}</span>
          <span>Watch your order move forward. Keep your order number <strong>${o.number}</strong> to track it any time.</span>
        </div>

        <div class="co-done-grid">
          <div class="co-block">
            <h3>Delivery address</h3>
            <p>${escapeHTML(o.customer.name)}<br>
            ${escapeHTML(o.address.line1)}<br>
            ${o.address.line2 ? escapeHTML(o.address.line2) + '<br>' : ''}
            ${escapeHTML(o.address.city)}, ${escapeHTML(o.address.postal)}<br>
            ${escapeHTML(o.address.country)}<br>
            ${escapeHTML(o.customer.phone)}</p>
          </div>
          <div class="co-block">
            <h3>Items (${totalQty})</h3>
            <ul class="co-items">
              ${o.items.map((it) => `
                <li>
                  <img src="${it.image}" alt="" width="44" height="56">
                  <div><strong>${escapeHTML(it.name)}</strong><small>${escapeHTML(it.size)} &middot; ${escapeHTML(it.color)} &middot; Qty ${it.qty}</small></div>
                  <span>${money(it.price * it.qty)}</span>
                </li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="co-totals done">
          <div class="sum-row"><span>Subtotal</span><span>${money(o.subtotal)}</span></div>
          <div class="sum-row"><span>Shipping</span><span>${o.shipping === 0 ? 'Free' : money(o.shipping)}</span></div>
          <div class="sum-row total"><span>Total</span><span>${money(o.total)}</span></div>
        </div>

        <div class="co-done-actions">
          <button class="btn btn-primary" type="button" data-action="track-this" data-number="${o.number}">Track this order</button>
          <button class="btn btn-ghost" type="button" data-action="co-continue">Continue shopping</button>
        </div>
        <div class="co-mail-tools">
          ${emailConfigured() ? '<button class="link-btn" type="button" data-action="resend-email">Resend email</button>' : ''}
          <a class="link-btn" href="${escapeHTML(orderMailto(o))}">Open in email app</a>
          <button class="link-btn" type="button" data-action="download-copy">Download order copy</button>
        </div>
        <p class="demo-note">Demo store — no real payment or delivery takes place. Tracking status is a sample.</p>
      </div>`;
    paintEmailStatus(o);
  }

  /* ---------- Order tracking (demo) ---------- */
  // Sample delivery steps. The current step grows with the time since the order was placed.
  const ORDER_STEPS = [
    { label: 'Order confirmed', desc: 'We received your order.', hours: 0 },
    { label: 'Packed', desc: 'Your items are packed and ready.', hours: 4 },
    { label: 'Shipped', desc: 'Handed over to our delivery partner.', hours: 24 },
    { label: 'Out for delivery', desc: 'On the way to your address.', hours: 72 },
    { label: 'Delivered', desc: 'Delivered at your address.', hours: 96 }
  ];
  const ORDER_HOUR = 3600000;

  function savedOrders() {
    const list = loadJSON('vestra_orders_v1', []);
    return Array.isArray(list) ? list.filter((o) => o && o.number) : [];
  }

  function orderProgress(order) {
    const placed = new Date(order.placedAt).getTime();
    const elapsed = (Date.now() - placed) / ORDER_HOUR;
    let index = 0;
    ORDER_STEPS.forEach((s, i) => { if (elapsed >= s.hours) index = i; });
    const last = ORDER_STEPS.length - 1;
    return {
      index: index,
      delivered: index === last,
      stepTime: (i) => new Date(placed + ORDER_STEPS[i].hours * ORDER_HOUR),
      eta: new Date(placed + ORDER_STEPS[last].hours * ORDER_HOUR)
    };
  }

  function findOrder(query) {
    const q = String(query || '').toUpperCase().replace(/\s+/g, '');
    if (!q) return null;
    return savedOrders().find((o) => {
      const num = String(o.number).toUpperCase();
      return num === q || num.endsWith('-' + q);
    }) || null;
  }

  function formatDateTime(d) {
    return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  }

  let lastTrkFocus = null;
  let trkCloseTimer = null;

  function openTracking(number) {
    lastTrkFocus = document.activeElement;
    state.trackQuery = number || null;
    renderTracking();
    if (trkCloseTimer) { clearTimeout(trkCloseTimer); trkCloseTimer = null; }
    trkRoot.hidden = false;
    requestAnimationFrame(() => trkRoot.classList.add('open'));
    document.body.classList.add('no-scroll');
    setTimeout(() => {
      const target = trkContent.querySelector('#trkInput') || trkContent.querySelector('[data-action="trk-back"]');
      if (target) target.focus();
    }, 90);
  }

  function closeTracking() {
    if (trkRoot.hidden) return;
    trkRoot.classList.remove('open');
    refreshScrollLock();
    trkCloseTimer = setTimeout(() => { trkRoot.hidden = true; trkCloseTimer = null; }, 300);
    if (lastTrkFocus && lastTrkFocus.isConnected && typeof lastTrkFocus.focus === 'function') lastTrkFocus.focus();
  }

  function trackingSearchView(notFound) {
    const recent = savedOrders();
    return `
      <p class="eyebrow"><span class="dot"></span>Order tracking</p>
      <h2 id="trkTitle" class="trk-title">Track your order</h2>
      <p class="trk-sub">Enter your order number to see where your order has reached.</p>
      <form class="trk-form" id="trkForm" novalidate>
        <label class="sr-only" for="trkInput">Order number</label>
        <input class="co-input" id="trkInput" name="order" placeholder="e.g. VST-2026-1234" autocomplete="off" value="${state.trackQuery ? escapeHTML(state.trackQuery) : ''}" required>
        <button class="btn btn-primary" type="submit">Track order</button>
      </form>
      ${notFound ? `<p class="trk-error" role="alert">No order found with this number. Check the number, or use the device you ordered from.</p>` : ''}
      ${recent.length ? `
        <div class="trk-recent">
          <h3>Recent orders on this device</h3>
          <ul>
            ${recent.slice(0, 5).map((o) => {
              const p = orderProgress(o);
              return `<li><button type="button" class="trk-recent-btn" data-action="trk-open" data-number="${escapeHTML(o.number)}">
                <span><strong>${escapeHTML(o.number)}</strong><small>${formatDate(new Date(o.placedAt))} &middot; ${money(o.total)}</small></span>
                <span class="trk-status${p.delivered ? ' done' : ''}">${ORDER_STEPS[p.index].label}</span>
              </button></li>`;
            }).join('')}
          </ul>
        </div>` : `<p class="trk-hint">Orders placed in this browser appear here and can be tracked with the order number.</p>`}
      <p class="demo-note">Demo tracking — sample status only. No real delivery takes place.</p>`;
  }

  function trackingOrderView(o) {
    const prog = orderProgress(o);
    const totalQty = o.items.reduce((sum, it) => sum + it.qty, 0);
    return `
      <p class="eyebrow"><span class="dot"></span>Order tracking</p>
      <h2 id="trkTitle" class="trk-title">Order ${escapeHTML(o.number)}</h2>
      <div class="trk-head">
        <span class="trk-status${prog.delivered ? ' done' : ''}">${ORDER_STEPS[prog.index].label}</span>
        <span class="trk-eta">${prog.delivered ? `Delivered on ${formatDate(prog.eta)}` : `Estimated delivery: ${formatDate(prog.eta)}`}</span>
      </div>
      <ol class="trk-steps">
        ${ORDER_STEPS.map((s, i) => {
          const state_ = i < prog.index ? 'done' : i === prog.index ? 'current' : 'todo';
          const when = i <= prog.index ? formatDateTime(prog.stepTime(i)) : `Expected ${formatDate(prog.stepTime(i))}`;
          return `<li class="trk-step ${state_}">
            <span class="trk-dot" aria-hidden="true">${i < prog.index ? '&#10003;' : ''}</span>
            <span class="trk-step-body"><strong>${s.label}</strong><small>${s.desc}</small><small class="trk-when">${when}</small></span>
          </li>`;
        }).join('')}
      </ol>
      <div class="trk-details">
        <div class="co-block">
          <h3>Items (${totalQty})</h3>
          <ul class="co-items">
            ${o.items.map((it) => `
              <li>
                <img src="${it.image || ''}" alt="" width="44" height="56">
                <div><strong>${escapeHTML(it.name)}</strong><small>${escapeHTML(it.size)} &middot; ${escapeHTML(it.color)} &middot; Qty ${it.qty}</small></div>
                <span>${money(it.price * it.qty)}</span>
              </li>`).join('')}
          </ul>
        </div>
        <div class="co-block">
          <h3>Delivery address</h3>
          <p>${escapeHTML(o.customer.name)}<br>
          ${escapeHTML(o.address.line1)}<br>
          ${o.address.line2 ? escapeHTML(o.address.line2) + '<br>' : ''}
          ${escapeHTML(o.address.city)}, ${escapeHTML(o.address.postal)}<br>
          ${escapeHTML(o.address.country)}<br>
          ${escapeHTML(o.customer.phone)}</p>
          <div class="co-totals done trk-total">
            <div class="sum-row total"><span>Total</span><span>${money(o.total)}</span></div>
          </div>
        </div>
      </div>
      <div class="co-done-actions">
        <button class="btn btn-ghost" type="button" data-action="trk-back">Track another order</button>
        <button class="btn btn-primary" type="button" data-action="trk-done">Close</button>
      </div>
      <p class="demo-note">Demo tracking — sample status only. No real delivery takes place.</p>`;
  }

  function renderTracking() {
    if (!trkContent) return;
    if (state.trackQuery) {
      const order = findOrder(state.trackQuery);
      trkContent.innerHTML = order ? trackingOrderView(order) : trackingSearchView(true);
    } else {
      trkContent.innerHTML = trackingSearchView(false);
    }
  }

  /* ---------- Order confirmation email ---------- */
  // Sends the order summary with EmailJS when the keys above are filled in.
  // Without keys, the order screen still offers a ready-made email (mailto) and a downloadable copy.
  function emailConfigured() {
    return !!(EMAIL_CONFIG.serviceId && EMAIL_CONFIG.templateId && EMAIL_CONFIG.publicKey);
  }

  function orderDateText(order) {
    return new Date(order.placedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function orderAddressLines(order) {
    return [
      order.customer.name,
      order.address.line1,
      order.address.line2,
      order.address.city + ', ' + order.address.postal,
      order.address.country,
      order.customer.phone
    ].filter(Boolean);
  }

  function emailTemplateParams(order) {
    const itemsHtml = order.items.map((it) =>
      `<tr><td style="padding:8px 12px 8px 0;border-bottom:1px solid #e7e0d5;">${escapeHTML(it.name)}<br><span style="color:#6f675c;font-size:13px;">${escapeHTML(it.size)} &middot; ${escapeHTML(it.color)} &middot; Qty ${it.qty}</span></td><td style="padding:8px 0;border-bottom:1px solid #e7e0d5;text-align:right;white-space:nowrap;font-weight:600;">${money(it.price * it.qty)}</td></tr>`
    ).join('');
    return {
      to_email: order.customer.email,
      to_name: order.customer.name,
      from_name: 'Vestra',
      reply_to: STORE_EMAIL,
      subject: 'Your Vestra order ' + order.number + ' is confirmed',
      order_number: order.number,
      order_date: orderDateText(order),
      payment_method: order.payment,
      order_items: itemsHtml,
      order_items_text: order.items.map((it) => `${it.qty} x ${it.name} (${it.size}, ${it.color}) - ${money(it.price * it.qty)}`).join('\n'),
      order_subtotal: money(order.subtotal),
      order_shipping: order.shipping === 0 ? 'Free' : money(order.shipping),
      order_total: money(order.total),
      order_address: orderAddressLines(order).map(escapeHTML).join('<br>'),
      order_address_text: orderAddressLines(order).join('\n'),
      track_note: 'Keep your order number ' + order.number + ' to track your order on the website.',
      store_email: STORE_EMAIL,
      store_name: 'Vestra'
    };
  }

  async function sendOrderEmail(order) {
    if (!emailConfigured()) return { ok: false, reason: 'not-configured' };
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAIL_CONFIG.serviceId,
          template_id: EMAIL_CONFIG.templateId,
          user_id: EMAIL_CONFIG.publicKey,
          template_params: emailTemplateParams(order)
        }),
        signal: controller.signal
      });
      return { ok: res.ok, reason: res.ok ? '' : 'http-' + res.status };
    } catch (err) {
      return { ok: false, reason: 'network' };
    } finally {
      clearTimeout(timer);
    }
  }

  async function deliverOrderEmail(order) {
    if (!emailConfigured()) return;
    state.emailStatus = { state: 'sending', to: order.customer.email };
    paintEmailStatus(order);
    const result = await sendOrderEmail(order);
    if (!state.lastOrder || state.lastOrder.number !== order.number) return;
    state.emailStatus = { state: result.ok ? 'sent' : 'failed', to: order.customer.email };
    paintEmailStatus(order);
    toast(result.ok ? 'Order confirmation email sent' : 'Email not sent — you can download a copy');
  }

  const MAIL_ICON_ON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const MAIL_ICON_ENVELOPE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>';
  const MAIL_ICON_ALERT = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 7.5v5.5"/><circle cx="12" cy="16.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="9"/></svg>';

  function orderEmailStatusHTML(order) {
    const st = state.emailStatus || { state: 'off' };
    const to = escapeHTML(order.customer.email);
    let icon = MAIL_ICON_ENVELOPE;
    let title = '';
    let text = '';
    if (st.state === 'sending') {
      title = 'Sending your confirmation email…';
      text = `To <strong>${to}</strong>`;
    } else if (st.state === 'sent') {
      icon = MAIL_ICON_ON;
      title = 'Confirmation email sent';
      text = `A copy of this order summary was sent to <strong>${to}</strong>.`;
    } else if (st.state === 'failed') {
      icon = MAIL_ICON_ALERT;
      title = 'We could not send the email';
      text = 'The email service did not answer. Tap “Resend email”, or open the summary in your email app or download a copy below.';
    } else {
      title = 'Keep a copy of your order';
      text = 'No email was sent automatically. Open this order in your email app or download a copy below to keep it.';
    }
    return `<span class="co-mail-icon" aria-hidden="true">${icon}</span><span class="co-mail-text"><strong>${title}</strong><small>${text}</small></span>`;
  }

  function paintEmailStatus(order) {
    if (!order) return;
    const box = coContent.querySelector('#coMailStatus');
    const state_ = state.emailStatus ? state.emailStatus.state : 'off';
    if (box) {
      box.className = 'co-mail ' + state_;
      box.innerHTML = orderEmailStatusHTML(order);
    }
    const resend = coContent.querySelector('[data-action="resend-email"]');
    if (resend) {
      resend.disabled = state_ === 'sending';
      resend.textContent = state_ === 'sending' ? 'Sending…' : 'Resend email';
    }
  }

  function orderTextCopy(order) {
    return [
      'VESTRA — ORDER CONFIRMED',
      '',
      'Order number: ' + order.number,
      'Order date: ' + orderDateText(order),
      'Payment: ' + order.payment,
      '',
      'ITEMS',
      ...order.items.map((it) => `  ${it.qty} x ${it.name} (${it.size}, ${it.color}) — ${money(it.price * it.qty)}`),
      '',
      'Subtotal: ' + money(order.subtotal),
      'Shipping: ' + (order.shipping === 0 ? 'Free' : money(order.shipping)),
      'Total: ' + money(order.total),
      '',
      'DELIVERY ADDRESS',
      ...orderAddressLines(order).map((line) => '  ' + line),
      '',
      'Track your order with order number ' + order.number + '.',
      'Questions? Write to ' + STORE_EMAIL,
      '',
      'Demo store — no real payment or delivery takes place. Tracking status is a sample.'
    ].join('\n');
  }

  function orderMailto(order) {
    const subject = 'Your Vestra order ' + order.number + ' is confirmed';
    return 'mailto:' + encodeURIComponent(order.customer.email) + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(orderTextCopy(order));
  }

  function orderCopyHTML(order) {
    const rows = order.items.map((it) => `
      <tr>
        <td style="padding:10px 12px 10px 0;border-bottom:1px solid #e7e0d5;"><strong>${escapeHTML(it.name)}</strong><br><span style="color:#6f675c;font-size:13px;">${escapeHTML(it.size)} &middot; ${escapeHTML(it.color)} &middot; Qty ${it.qty}</span></td>
        <td style="padding:10px 0;border-bottom:1px solid #e7e0d5;text-align:right;white-space:nowrap;">${money(it.price * it.qty)}</td>
      </tr>`).join('');
    return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Vestra order ${escapeHTML(order.number)}</title></head>
<body style="margin:0;padding:24px;background:#f7f2ea;color:#1b1917;font-family:Arial,Helvetica,sans-serif;line-height:1.55;">
  <div style="max-width:640px;margin:0 auto;background:#fffdf9;border:1px solid #e7e0d5;border-radius:16px;padding:32px;">
    <p style="margin:0 0 4px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#b96a3d;font-weight:700;">Vestra &middot; Order confirmed</p>
    <h1 style="margin:0 0 6px;font-family:Georgia,serif;font-size:28px;">Thank you, ${escapeHTML(order.customer.name.split(' ')[0])}!</h1>
    <p style="margin:0 0 20px;color:#6f675c;">This is a copy of your order. Keep this file or print it for your records.</p>
    <table style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
      <tr><td style="padding:6px 0;color:#6f675c;">Order number</td><td style="padding:6px 0;text-align:right;font-weight:700;">${escapeHTML(order.number)}</td></tr>
      <tr><td style="padding:6px 0;color:#6f675c;">Order date</td><td style="padding:6px 0;text-align:right;">${orderDateText(order)}</td></tr>
      <tr><td style="padding:6px 0;color:#6f675c;">Payment</td><td style="padding:6px 0;text-align:right;">${escapeHTML(order.payment)}</td></tr>
    </table>
    <h2 style="font-family:Georgia,serif;font-size:18px;margin:0 0 8px;">Items</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:14px;">${rows}</table>
    <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:22px;">
      <tr><td style="padding:4px 0;color:#6f675c;">Subtotal</td><td style="padding:4px 0;text-align:right;">${money(order.subtotal)}</td></tr>
      <tr><td style="padding:4px 0;color:#6f675c;">Shipping</td><td style="padding:4px 0;text-align:right;">${order.shipping === 0 ? 'Free' : money(order.shipping)}</td></tr>
      <tr><td style="padding:10px 0 0;border-top:1px dashed #d8cfc1;font-size:16px;font-weight:700;">Total</td><td style="padding:10px 0 0;border-top:1px dashed #d8cfc1;text-align:right;font-size:16px;font-weight:700;">${money(order.total)}</td></tr>
    </table>
    <h2 style="font-family:Georgia,serif;font-size:18px;margin:0 0 8px;">Delivery address</h2>
    <p style="margin:0 0 22px;font-size:14px;color:#2c2824;">${orderAddressLines(order).map(escapeHTML).join('<br>')}</p>
    <p style="margin:0 0 6px;font-size:14px;">Track your order with order number <strong>${escapeHTML(order.number)}</strong>.</p>
    <p style="margin:0 0 18px;font-size:14px;color:#6f675c;">Questions? Write to <a href="mailto:${STORE_EMAIL}" style="color:#9a5530;">${STORE_EMAIL}</a>.</p>
    <p style="margin:0;padding-top:14px;border-top:1px solid #e7e0d5;font-size:12px;color:#6f675c;">Demo store — no real payment or delivery takes place. Tracking status is a sample.</p>
  </div>
</body></html>`;
  }

  function downloadOrderCopy(order) {
    const blob = new Blob([orderCopyHTML(order)], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Vestra-Order-' + order.number + '.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  /* ---------- Store information pages ---------- */
  const INFO_PAGES = {
    shipping: {
      eyebrow: 'Help',
      title: 'Shipping & delivery',
      body: `
        <p>We pack every order with care and hand it to our delivery partner within 24 hours, Monday to Saturday.</p>
        <h3>Shipping rates</h3>
        <ul>
          <li><strong>Free shipping</strong> on all orders of $100 or more.</li>
          <li><strong>Flat rate $10</strong> on orders under $100.</li>
        </ul>
        <h3>Delivery time</h3>
        <ul>
          <li>Standard delivery: 3–5 working days after dispatch.</li>
          <li>Remote areas may take 1–2 days longer.</li>
        </ul>
        <h3>Tracking</h3>
        <p>Every order gets an order number, for example VST-2026-1234. Open <strong>Track order</strong> from the menu and enter it to see the latest status.</p>
        <p class="info-note">Demo store: no real parcels are sent. Delivery times and tracking statuses are samples for this demo.</p>`
    },
    returns: {
      eyebrow: 'Help',
      title: 'Returns & exchanges',
      body: `
        <p>Changed your mind? You have 30 days from the day your order arrives to return or exchange any item.</p>
        <h3>How to return</h3>
        <ol>
          <li>Email ${STORE_EMAIL} with your order number and the item you want to return.</li>
          <li>We will reply with the return address and simple instructions.</li>
          <li>Send the item back unworn, with its tags attached and in the original packaging.</li>
        </ol>
        <h3>Refunds & exchanges</h3>
        <ul>
          <li>Refunds go back to the original payment method within 5–7 working days after we receive the item.</li>
          <li>Exchanges are free. We send your new size or colour as soon as the return arrives.</li>
          <li>Sale items can be returned or exchanged like any other item.</li>
        </ul>
        <h3>Items we cannot accept</h3>
        <p>For hygiene reasons we cannot accept worn or washed items, or accessories without their tags.</p>
        <p class="info-note">Demo store: returns and refunds are not processed for real.</p>`
    },
    'size-guide': {
      eyebrow: 'Help',
      title: 'Size guide',
      body: `
        <p>All measurements are in inches. If you are between two sizes, choose the larger size for a relaxed fit.</p>
        <h3>Women</h3>
        <div class="size-wrap"><table class="size-table">
          <thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hips</th></tr></thead>
          <tbody>
            <tr><td>XS</td><td>31–32</td><td>24–25</td><td>34–35</td></tr>
            <tr><td>S</td><td>33–34</td><td>26–27</td><td>36–37</td></tr>
            <tr><td>M</td><td>35–36</td><td>28–29</td><td>38–39</td></tr>
            <tr><td>L</td><td>37–39</td><td>30–32</td><td>40–42</td></tr>
            <tr><td>XL</td><td>40–42</td><td>33–35</td><td>43–45</td></tr>
          </tbody>
        </table></div>
        <h3>Men</h3>
        <div class="size-wrap"><table class="size-table">
          <thead><tr><th>Size</th><th>Chest</th><th>Waist</th></tr></thead>
          <tbody>
            <tr><td>S</td><td>35–37</td><td>29–31</td></tr>
            <tr><td>M</td><td>38–40</td><td>32–34</td></tr>
            <tr><td>L</td><td>41–43</td><td>35–37</td></tr>
            <tr><td>XL</td><td>44–46</td><td>38–40</td></tr>
          </tbody>
        </table></div>
        <h3>Kids</h3>
        <div class="size-wrap"><table class="size-table">
          <thead><tr><th>Size</th><th>Age</th><th>Height</th></tr></thead>
          <tbody>
            <tr><td>2-3Y</td><td>2–3 years</td><td>36–38</td></tr>
            <tr><td>4-5Y</td><td>4–5 years</td><td>39–44</td></tr>
            <tr><td>6-7Y</td><td>6–7 years</td><td>45–49</td></tr>
            <tr><td>8Y</td><td>8 years</td><td>50–53</td></tr>
          </tbody>
        </table></div>
        <h3>Accessories</h3>
        <p>Totes and caps are one size and fit most adults.</p>
        <h3>How to measure</h3>
        <ul>
          <li><strong>Bust or chest:</strong> measure around the fullest part, keeping the tape level.</li>
          <li><strong>Waist:</strong> measure around the narrowest part of your middle.</li>
          <li><strong>Hips:</strong> measure around the fullest part of your hips.</li>
        </ul>
        <p class="info-note">Still unsure? Email ${STORE_EMAIL} with your measurements and we will help you pick.</p>`
    },
    faq: {
      eyebrow: 'Help',
      title: 'Frequently asked questions',
      body: `
        <div class="info-faq"><h3>How do I know my order went through?</h3><p>You will see an order confirmed screen with your order number, for example VST-2026-1234. You can also download a copy of the order summary there.</p></div>
        <div class="info-faq"><h3>Can I change or cancel my order?</h3><p>Email ${STORE_EMAIL} within 2 hours of ordering with your order number and tell us what you want to change.</p></div>
        <div class="info-faq"><h3>How do I track my order?</h3><p>Open <strong>Track order</strong> from the menu and enter your order number. You can also type the last 4 digits of the number.</p></div>
        <div class="info-faq"><h3>Which payment methods can I use?</h3><p>Cash on Delivery and card are shown at checkout. In this demo store no real payment is taken.</p></div>
        <div class="info-faq"><h3>Do you ship to other countries?</h3><p>Checkout accepts addresses in Pakistan, the United Kingdom, the United States, the United Arab Emirates, Canada and Saudi Arabia.</p></div>
        <div class="info-faq"><h3>How do I contact you?</h3><p>Email ${STORE_EMAIL} or call +1 (555) 013-2470, Monday to Saturday, 9am to 6pm.</p></div>
        <p class="info-note">Demo store: answers describe how a real Vestra store would work. No real orders, payments or deliveries take place.</p>`
    },
    privacy: {
      eyebrow: 'Legal',
      title: 'Privacy policy',
      body: `
        <p>This demo store respects your privacy. Here is what happens to your information.</p>
        <h3>What we store</h3>
        <ul>
          <li>Your bag, saved items and recent orders are kept in your own browser (local storage) on this device.</li>
          <li>Your name, email, phone and address from checkout are used only to show your order summary and tracking on this device.</li>
          <li>When order email is switched on, the order summary is passed to our email provider only to send you that email.</li>
        </ul>
        <h3>What we do not do</h3>
        <ul>
          <li>We do not sell your data.</li>
          <li>We do not take or store card details. Card payment is a demo only.</li>
          <li>We do not send marketing email unless you ask us to.</li>
        </ul>
        <h3>Your choices</h3>
        <p>Clear your browser data at any time to remove the bag, saved items and order history kept on this device. For any question, write to ${STORE_EMAIL}.</p>
        <p class="info-note">Demo store — this policy is sample text for the demo.</p>`
    },
    terms: {
      eyebrow: 'Legal',
      title: 'Terms of service',
      body: `
        <p>By using this Vestra demo store you agree to these simple terms.</p>
        <h3>Demo store</h3>
        <ul>
          <li>No real payment is taken and no real products are shipped.</li>
          <li>Tracking statuses and delivery dates are samples.</li>
          <li>Prices are shown in US dollars and are for demonstration only.</li>
        </ul>
        <h3>Orders</h3>
        <p>An order is confirmed when you see the order confirmation screen with an order number. Keep that number to track the order.</p>
        <h3>Content</h3>
        <p>Product photos, descriptions and the Vestra name belong to this demo project. Please do not reuse them as your own.</p>
        <h3>Contact</h3>
        <p>Questions about these terms? Email ${STORE_EMAIL}.</p>
        <p class="info-note">Demo store — these terms are sample text for the demo.</p>`
    }
  };

  let lastInfoFocus = null;
  let infoCloseTimer = null;

  function renderInfo() {
    const page = INFO_PAGES[state.infoPage];
    if (!page || !infoContent) return;
    infoContent.innerHTML = `
      <p class="eyebrow"><span class="dot"></span>${page.eyebrow}</p>
      <h2 id="infoTitle" class="trk-title">${page.title}</h2>
      <div class="info-body">${page.body}</div>
      <div class="co-done-actions info-actions">
        <button class="btn btn-primary" type="button" data-action="info-close">Close</button>
      </div>`;
  }

  function openInfo(key) {
    const page = INFO_PAGES[key];
    if (!page || !infoRoot) return;
    if (infoRoot.hidden) lastInfoFocus = document.activeElement;
    state.infoPage = key;
    renderInfo();
    if (infoCloseTimer) { clearTimeout(infoCloseTimer); infoCloseTimer = null; }
    infoRoot.hidden = false;
    requestAnimationFrame(() => infoRoot.classList.add('open'));
    document.body.classList.add('no-scroll');
    setTimeout(() => { const closBtn = $('#infoClose'); if (closBtn) closBtn.focus(); }, 90);
  }

  function closeInfo() {
    if (!infoRoot || infoRoot.hidden) return;
    infoRoot.classList.remove('open');
    refreshScrollLock();
    infoCloseTimer = setTimeout(() => { infoRoot.hidden = true; infoCloseTimer = null; }, 300);
    if (lastInfoFocus && lastInfoFocus.isConnected && typeof lastInfoFocus.focus === 'function') {
      lastInfoFocus.focus({ preventScroll: true });
    }
  }

  // One place decides if the page must stay locked, so stacked modals never release the scroll too early.
  function refreshScrollLock() {
    const anyOpen = drawer.classList.contains('open') || qvRoot.classList.contains('open') ||
      coRoot.classList.contains('open') || trkRoot.classList.contains('open') ||
      (infoRoot && infoRoot.classList.contains('open'));
    document.body.classList.toggle('no-scroll', anyOpen);
  }

  /* ---------- UI sync ---------- */
  function syncUI() {
    const c = cartCountTotal();
    cartCount.textContent = c;
    cartCount.hidden = c === 0;
    const w = state.wish.length;
    wishCount.textContent = w;
    wishCount.hidden = w === 0;
    bagTabCount.textContent = c;
    savedTabCount.textContent = w;
  }

  /* ---------- Toast ---------- */
  function toast(message) {
    const wrap = $('#toastWrap');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="tick" aria-hidden="true">&#10003;</span><span>${escapeHTML(message)}</span>`;
    wrap.appendChild(el);
    // keep at most 2 toasts on screen
    while (wrap.children.length > 2) wrap.removeChild(wrap.firstElementChild);
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 320);
    }, 2400);
  }

  /* ---------- Events ---------- */
  // Product grid (event delegation)
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    if (action === 'add') {
      addToCart(id, 1);
      btn.classList.add('added');
      const label = btn.querySelector('span');
      if (label) label.textContent = 'Added ✓';
      setTimeout(() => { btn.classList.remove('added'); if (label) label.textContent = 'Add to bag'; }, 1300);
    } else if (action === 'wish') {
      toggleWish(id, btn);
    } else if (action === 'view') {
      openQuickView(id);
    }
  });

  // Quick view events
  qvContent.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn || !state.qv) return;
    const action = btn.dataset.action;
    if (action === 'qv-color') {
      state.qv.colorHex = btn.dataset.hex;
      renderQuickView();
      const next = qvContent.querySelector('.qv-swatch[data-hex="' + btn.dataset.hex + '"]');
      if (next) next.focus();
    } else if (action === 'qv-size') {
      state.qv.size = btn.dataset.size;
      renderQuickView();
      const next = qvContent.querySelector('.qv-size[data-size="' + btn.dataset.size + '"]');
      if (next) next.focus();
    } else if (action === 'qv-dec' || action === 'qv-inc') {
      const qty = action === 'qv-inc' ? Math.min(state.qv.qty + 1, 10) : Math.max(state.qv.qty - 1, 1);
      if (qty === state.qv.qty) return;
      state.qv.qty = qty;
      renderQuickView();
      const next = qvContent.querySelector('.qv-qty [data-action="' + action + '"]');
      if (next) next.focus();
    } else if (action === 'qv-info') {
      openInfo(btn.dataset.info);
    } else if (action === 'qv-add') {
      addToCart(state.qv.id, state.qv.qty, { size: state.qv.size, colorHex: state.qv.colorHex });
      btn.classList.add('added');
      const label = btn.querySelector('span');
      if (label) label.textContent = 'Added to bag ✓';
      setTimeout(() => {
        if (!btn.isConnected || !state.qv) return;
        btn.classList.remove('added');
        const cur = byId(state.qv.id);
        if (label && cur) label.textContent = 'Add to bag · ' + money(cur.price * state.qv.qty);
      }, 1400);
    } else if (action === 'qv-wish') {
      toggleWish(state.qv.id);
      renderQuickView();
      const next = qvContent.querySelector('.qv-wish');
      if (next) {
        next.classList.remove('pop');
        void next.offsetWidth;
        next.classList.add('pop');
        next.focus();
      }
    }
  });

  $('#qvClose').addEventListener('click', closeQuickView);
  $('#qvBackdrop').addEventListener('click', closeQuickView);
  qvRoot.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    e.stopPropagation();
    closeQuickView();
  });

  // Filters
  filters.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    state.filter = pill.dataset.filter;
    $$('.pill', filters).forEach((p) => p.classList.toggle('active', p === pill));
    renderProducts();
  });

  // Colour filter
  colorFilters.addEventListener('click', (e) => {
    const chip = e.target.closest('.color-chip');
    if (!chip) return;
    state.color = chip.dataset.color;
    $$('.color-chip', colorFilters).forEach((c) => {
      const on = c === chip;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    renderProducts();
  });

  // Price range filter
  priceFilter.addEventListener('change', () => {
    state.price = priceFilter.value;
    renderProducts();
  });

  // Search
  searchInput.addEventListener('input', () => {
    state.search = searchInput.value;
    renderProducts();
  });

  // Sort
  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderProducts();
  });

  // Clear all filters (category, colour, price, search and sort)
  function resetAllFilters() {
    state.filter = 'All';
    state.color = 'all';
    state.price = 'all';
    state.search = '';
    state.sort = 'featured';
    searchInput.value = '';
    priceFilter.value = 'all';
    sortSelect.value = 'featured';
    $$('.pill', filters).forEach((p) => p.classList.toggle('active', p.dataset.filter === 'All'));
    $$('.color-chip', colorFilters).forEach((c) => {
      const on = c.dataset.color === 'all';
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    renderProducts();
  }
  $('#clearFilters').addEventListener('click', resetAllFilters);
  resetFilters.addEventListener('click', resetAllFilters);

  // Header search button → scroll to shop and focus search
  $('#searchToggle').addEventListener('click', () => {
    $('#shop').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => searchInput.focus({ preventScroll: true }), 450);
  });

  // Cart / wishlist buttons
  $('#cartBtn').addEventListener('click', () => openDrawer('bag'));
  $('#wishlistBtn').addEventListener('click', () => openDrawer('saved'));
  $('#closeDrawer').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  // Drawer tabs + body events
  $$('.drawer-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.drawerTab = tab.dataset.tab;
      renderDrawer();
    });
  });

  drawer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const key = btn.dataset.key;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    if (action === 'inc') setQty(key, (state.cart[key] || 0) + 1);
    else if (action === 'dec') setQty(key, (state.cart[key] || 0) - 1);
    else if (action === 'remove') removeFromCart(key);
    else if (action === 'move-to-bag') {
      const p = byId(id);
      addToCart(id, 1, { toast: false });
      state.wish = state.wish.filter((w) => w !== id);
      save(STORE_KEYS.wish, state.wish);
      syncUI();
      state.drawerTab = 'bag';
      renderDrawer();
      updateWishButtons();
      if (p) toast(`${p.name} moved to bag`);
    } else if (action === 'unwish') {
      toggleWish(id);
    } else if (action === 'continue') {
      closeDrawer();
      $('#shop').scrollIntoView({ behavior: 'smooth' });
    }
  });

  $('#checkoutBtn').addEventListener('click', openCheckout);

  // Checkout modal events
  // Live feedback: once a field shows an error, it clears as soon as the value becomes valid.
  coContent.addEventListener('input', (e) => {
    const input = e.target.closest('.co-input');
    if (!input || input.tagName === 'SELECT') return;
    const form = coContent.querySelector('#coForm');
    if (!form) return;
    const data = readOrderForm(form);
    const value = String(data[input.name] || '').trim();
    if (input.classList.contains('invalid')) {
      const msg = validateField(input.name, data);
      setFieldState(input.name, value ? msg : '', !msg && !!value);
    } else {
      input.classList.remove('valid');
      const err = coContent.querySelector(`[data-error="${input.name}"]`);
      if (err) err.textContent = '';
    }
    // The city also decides the Pakistani postal code rule, so re-check the postal code when the city changes.
    if (input.name === 'city') {
      const postal = coContent.querySelector('[name="postal"]');
      if (postal && (postal.classList.contains('invalid') || postal.classList.contains('valid'))) {
        const pval = String(data.postal || '').trim();
        const pmsg = validateField('postal', data);
        setFieldState('postal', pval ? pmsg : '', !pmsg && !!pval);
      }
    }
  });

  // Check a field when the customer leaves it, so mistakes are visible before submitting.
  coContent.addEventListener('focusout', (e) => {
    const input = e.target.closest('.co-input');
    if (!input) return;
    const form = coContent.querySelector('#coForm');
    if (!form) return;
    const data = readOrderForm(form);
    const value = String(data[input.name] || '').trim();
    if (!value && !input.classList.contains('invalid')) return;
    const msg = validateField(input.name, data);
    setFieldState(input.name, msg, !msg && !!value);
    if (input.name === 'city') {
      const postal = coContent.querySelector('[name="postal"]');
      if (postal) {
        const pval = String(data.postal || '').trim();
        if (pval || postal.classList.contains('invalid')) {
          const pmsg = validateField('postal', data);
          setFieldState('postal', pval ? pmsg : '', !pmsg && !!pval);
        }
      }
    }
  });

  // Country changes the phone and postal rules, so re-check those fields straight away.
  coContent.addEventListener('change', (e) => {
    const input = e.target.closest('.co-input');
    if (!input || input.name !== 'country') return;
    const form = coContent.querySelector('#coForm');
    if (!form) return;
    const data = readOrderForm(form);
    const countryMsg = validateField('country', data);
    setFieldState('country', countryMsg, !countryMsg && !!data.country);
    updateCountryHints(data.country);
    ['phone', 'postal'].forEach((name) => {
      const field = coContent.querySelector(`[name="${name}"]`);
      if (!field) return;
      const value = String(data[name] || '').trim();
      if (!value && !field.classList.contains('invalid')) return;
      const msg = validateField(name, data);
      setFieldState(name, msg, !msg && !!value);
    });
  });

  coContent.addEventListener('submit', (e) => {
    if (e.target.id !== 'coForm') return;
    e.preventDefault();
    const data = readOrderForm(e.target);
    const errors = validateOrder(data);
    showOrderErrors(errors);
    if (Object.keys(errors).length) {
      const firstField = coContent.querySelector('.co-input.invalid');
      if (firstField) firstField.focus();
      toast('Please check the highlighted fields');
      return;
    }
    placeOrder(data);
    setTimeout(() => {
      const btn = coContent.querySelector('[data-action="co-continue"]');
      if (btn) btn.focus();
    }, 120);
  });

  coContent.addEventListener('click', (e) => {
    const trackBtn = e.target.closest('[data-action="track-this"]');
    if (trackBtn) {
      openTracking(trackBtn.dataset.number);
      return;
    }
    const resendBtn = e.target.closest('[data-action="resend-email"]');
    if (resendBtn) {
      if (!state.lastOrder || (state.emailStatus && state.emailStatus.state === 'sending')) return;
      deliverOrderEmail(state.lastOrder);
      return;
    }
    const copyBtn = e.target.closest('[data-action="download-copy"]');
    if (copyBtn && state.lastOrder) {
      downloadOrderCopy(state.lastOrder);
      toast('Order copy downloaded');
      return;
    }
    const btn = e.target.closest('[data-action="co-continue"]');
    if (!btn) return;
    closeCheckout();
    $('#shop').scrollIntoView({ behavior: 'smooth' });
  });

  // Order tracking modal events
  trkContent.addEventListener('submit', (e) => {
    if (e.target.id !== 'trkForm') return;
    e.preventDefault();
    const input = trkContent.querySelector('#trkInput');
    const value = input ? input.value.trim() : '';
    state.trackQuery = value || null;
    renderTracking();
    const next = trkContent.querySelector('[data-action="trk-back"]') || trkContent.querySelector('#trkInput');
    if (next) next.focus();
  });

  trkContent.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'trk-open') {
      state.trackQuery = btn.dataset.number || null;
      renderTracking();
      const next = trkContent.querySelector('[data-action="trk-back"]');
      if (next) next.focus();
    } else if (action === 'trk-back') {
      state.trackQuery = null;
      renderTracking();
      const input = trkContent.querySelector('#trkInput');
      if (input) input.focus();
    } else if (action === 'trk-done') {
      closeTracking();
    }
  });

  $('#trkClose').addEventListener('click', closeTracking);
  $('#trkBackdrop').addEventListener('click', closeTracking);
  trkRoot.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); closeTracking(); }
    else if (!trkRoot.hidden) trapFocus(trkRoot, e);
  });

  // "Track order" links (header menu and footer)
  $$('[data-open-track]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      closeMenu();
      openTracking();
    });
  });

  // Store information links (footer help, policies and the size guide in product details)
  $$('[data-open-info]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      closeMenu();
      openInfo(link.dataset.openInfo);
    });
  });

  infoContent.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="info-close"]');
    if (btn) closeInfo();
  });
  $('#infoClose').addEventListener('click', closeInfo);
  $('#infoBackdrop').addEventListener('click', closeInfo);
  infoRoot.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); closeInfo(); }
    else if (!infoRoot.hidden) trapFocus(infoRoot, e);
  });

  $('#coClose').addEventListener('click', closeCheckout);
  $('#coBackdrop').addEventListener('click', closeCheckout);
  coRoot.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); closeCheckout(); }
    else if (!coRoot.hidden) trapFocus(coRoot, e);
  });

  function updateWishButtons() {
    $$('.wish-btn').forEach((el) => {
      const active = state.wish.includes(el.dataset.id);
      el.classList.toggle('active', active);
      el.setAttribute('aria-pressed', String(active));
      const p = byId(el.dataset.id);
      if (p) el.setAttribute('aria-label', (active ? 'Remove ' : 'Save ') + p.name + (active ? ' from' : ' to') + ' wishlist');
    });
  }

  // Escape closes quick view, tracking, drawer and mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (infoRoot && !infoRoot.hidden) closeInfo();
      else if (!trkRoot.hidden) closeTracking();
      else if (!coRoot.hidden) closeCheckout();
      else if (!qvRoot.hidden) closeQuickView();
      else if (drawer.classList.contains('open')) closeDrawer();
      closeMenu();
    }
  });

  // Focus trap inside drawer
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    const focusable = $$('button:not(:disabled), a[href], input, select', container)
      .filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  drawer.addEventListener('keydown', (e) => {
    if (drawer.classList.contains('open')) trapFocus(drawer, e);
  });
  qvRoot.addEventListener('keydown', (e) => {
    if (!qvRoot.hidden) trapFocus(qvRoot, e);
  });

  // Category cards → filter shop and scroll
  function goToCategory(cat) {
    state.filter = cat;
    state.color = 'all';
    state.price = 'all';
    state.search = '';
    searchInput.value = '';
    priceFilter.value = 'all';
    $$('.pill', filters).forEach((p) => p.classList.toggle('active', p.dataset.filter === cat));
    $$('.color-chip', colorFilters).forEach((c) => {
      const on = c.dataset.color === 'all';
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    renderProducts();
    $('#shop').scrollIntoView({ behavior: 'smooth' });
  }
  $$('.cat-card').forEach((card) => {
    card.addEventListener('click', () => goToCategory(card.dataset.cat));
  });
  // Footer category links
  $$('.footer-col a[data-cat]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      goToCategory(link.dataset.cat);
    });
  });

  // Sale button in promo
  $('#saleBtn').addEventListener('click', () => goToCategory('Sale'));

  // Mobile menu
  const menuBtn = $('#menuBtn');
  const mainNav = $('#mainNav');
  function closeMenu() {
    mainNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  menuBtn.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('a', mainNav).forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('click', (e) => {
    if (mainNav.classList.contains('open') && !e.target.closest('.site-header')) closeMenu();
  });

  // Header shadow on scroll + back to top
  const header = $('#siteHeader');
  const toTop = $('#toTop');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 10);
      toTop.hidden = y < 600;
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Newsletter
  $('#newsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#newsEmail');
    const msg = $('#newsMsg');
    const value = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    input.classList.remove('invalid');
    msg.classList.remove('ok', 'err');
    if (!valid) {
      void input.offsetWidth;
      input.classList.add('invalid');
      msg.classList.add('err');
      msg.textContent = 'Please enter a valid email address, for example name@example.com';
      input.focus();
      return;
    }
    msg.classList.add('ok');
    msg.textContent = 'You are on the list! We will send you new drops and offers.';
    input.value = '';
    toast('Welcome to the Vestra list');
  });

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const els = $$('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const groups = new Map();
    els.forEach((el) => {
      const parent = el.parentElement;
      if (!groups.has(parent)) groups.set(parent, 0);
      const idx = groups.get(parent);
      groups.set(parent, idx + 1);
      el.style.setProperty('--delay', Math.min(idx * 80, 400) + 'ms');
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => {
      // elements already in the first viewport show immediately
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) el.classList.add('in-view');
      else io.observe(el);
    });
  }

  /* ---------- Init ---------- */
  function init() {
    // sanitise stored cart/wishlist
    Object.keys(state.cart).forEach((key) => {
      const item = parseKey(key);
      if (!item || !(state.cart[key] > 0)) delete state.cart[key];
      else if (item.key !== key) {
        // migrate old plain-id keys to the full key with default size and colour
        state.cart[item.key] = (state.cart[item.key] || 0) + state.cart[key];
        delete state.cart[key];
      }
    });
    state.wish = Array.isArray(state.wish) ? state.wish.filter((id) => byId(id)) : [];
    save(STORE_KEYS.cart, state.cart);

    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderProducts();
    syncUI();
    renderDrawer();
    initReveal();
  }

  init();
})();
