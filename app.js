/* Crumb & Co. — shared site script. Edit BUSINESS and PRODUCTS to make it yours. */
const BUSINESS = {
  name: 'Crumb & Co.', city: 'Lahore', whatsapp: '923001234567', /* TODO: your WhatsApp number, country code first */
  phone: '+92 300 1234567', email: 'hello@crumbandco.pk', address: '14-C Main Boulevard, Gulberg III, Lahore',
  freeShip: 3000, deliveryFee: 250,
};
const MEDIA = 'https://studio.codeaibc.commandercity.org/tpl-media/';
const img = (n, s = 960) => MEDIA + n + '-' + s + '.jpg';
const PHOTOS = { cake: 'bakery-1', slice: 'bakery-2', muffin: 'bakery-3', olive: 'home-kitchen-1', dough: 'home-kitchen-2', sour: 'home-kitchen-3', brunch: 'caterer-2', counter: 'restaurant-3', yogurt: 'dairy-2' };
const PRODUCTS = [
  { id: 'naked-rose', name: 'Naked Rose Cake', cat: 'Cakes', price: 4800, old: 5400, pic: 'cake', rating: 4.9, reviews: 128, tags: ['Bestseller'], diet: ['Eggless option'], desc: 'Two tiers of vanilla sponge, light cream cheese frosting and fresh roses. Our most-ordered celebration cake.' },
  { id: 'carrot-slice', name: 'Carrot Walnut Slice', cat: 'Cakes', price: 450, pic: 'slice', rating: 4.8, reviews: 96, tags: ['New'], diet: [], desc: 'Spiced carrot cake with toasted walnuts and a thick cream cheese top. Best with a hot cup of chai.' },
  { id: 'pumpkin-muffin', name: 'Pumpkin Seed Muffins (6)', cat: 'Muffins', price: 1350, pic: 'muffin', rating: 4.7, reviews: 74, tags: [], diet: ['Whole wheat'], desc: 'Soft whole-wheat muffins topped with roasted pumpkin seeds. Lightly sweet, great for lunch boxes.' },
  { id: 'olive-loaf', name: 'Olive & Herb Loaf', cat: 'Breads', price: 950, pic: 'olive', rating: 4.8, reviews: 61, tags: ['Chef pick'], diet: ['Vegan'], desc: 'A crusty loaf folded with black and green olives, rosemary and olive oil. Baked fresh every morning.' },
  { id: 'country-sour', name: 'Country Sourdough', cat: 'Breads', price: 1100, pic: 'sour', rating: 4.9, reviews: 143, tags: ['Bestseller'], diet: ['Vegan'], desc: 'Slow 36-hour sourdough with a deep crust and open crumb. Made only from flour, water and salt.' },
  { id: 'pizza-dough', name: 'Fresh Pizza Dough (2)', cat: 'Breads', price: 600, pic: 'dough', rating: 4.6, reviews: 38, tags: [], diet: ['Vegan'], desc: 'Two balls of ready-to-stretch dough, rested for 48 hours. Pick up and bake at home.' },
  { id: 'cinnamon-rolls', name: 'Cinnamon Rolls (4)', cat: 'Pastries', price: 1400, old: 1600, pic: 'brunch', rating: 4.9, reviews: 112, tags: ['Sale'], diet: [], desc: 'Buttery spirals of brioche with brown-sugar cinnamon and a vanilla glaze. Warm them for ten seconds.' },
  { id: 'brunch-box', name: 'Weekend Brunch Box', cat: 'Boxes', price: 3900, pic: 'brunch', rating: 4.8, reviews: 54, tags: ['Limited'], diet: [], desc: 'Waffles, two cinnamon rolls, fresh berries, honey yogurt and a loaf of the day. Serves two to three.' },
  { id: 'yogurt-pot', name: 'Honey Berry Yogurt Pot', cat: 'Café', price: 550, pic: 'yogurt', rating: 4.5, reviews: 29, tags: [], diet: ['Sugar-free'], desc: 'Thick hung yogurt with blueberries and local honey. Made each morning in small batches.' },
  { id: 'chai-cake', name: 'Chai Tea Cake', cat: 'Cakes', price: 2600, pic: 'slice', rating: 4.7, reviews: 47, tags: [], diet: ['Eggless option'], desc: 'Cardamom, cinnamon and black tea in a soft loaf cake. A small taste of an afternoon at home.' },
  { id: 'family-bread', name: 'Family Bread Box', cat: 'Boxes', price: 2700, old: 3000, pic: 'counter', rating: 4.6, reviews: 33, tags: ['Sale'], diet: [], desc: 'Sourdough, olive loaf, six muffins and a jar of house butter. Delivered every Friday if you like.' },
  { id: 'banana-muffin', name: 'Banana Oat Muffins (6)', cat: 'Muffins', price: 1200, pic: 'muffin', rating: 4.6, reviews: 41, tags: [], diet: ['Sugar-free', 'Whole wheat'], desc: 'Ripe bananas, rolled oats and no added sugar. A muffin you can feel good about.' },
];
const CATS = [
  { name: 'Cakes', pic: 'cake' }, { name: 'Breads', pic: 'sour' }, { name: 'Pastries', pic: 'brunch' },
  { name: 'Muffins', pic: 'muffin' }, { name: 'Boxes', pic: 'counter' }, { name: 'Café', pic: 'yogurt' },
];
const pkr = n => 'Rs ' + Math.round(n).toLocaleString('en-PK');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);
const store = (() => { try { localStorage.setItem('t', '1'); return localStorage; } catch { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; } })();
const load = (k, d) => { try { return JSON.parse(store.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => store.setItem(k, JSON.stringify(v));

/* ---------- icons ---------- */
const I = {
  logo: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 24c0-8 6-14 14-14s14 6 14 14v4H6z"/><path d="M14 16v12M20 14v14M26 16v12"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  left: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>',
  right: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>',
  up: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 15l6-6 6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12l5 5 9-10"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
  wheat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22V8M12 8c-3-1-4-4-3-6 3 1 4 4 3 6zm0 0c3-1 4-4 3-6-3 1-4 4-3 6zM12 14c-3-1-5-3-4-6 3 0 4 3 4 6zm0 0c3-1 5-3 4-6-3 0-4 3-4 6z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7s-1-4-4-4-2 4 4 4zm0 0s1-4 4-4 2 4-4 4z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1a15 15 0 0 1-6.3-5.6c-.5-.8-.9-1.9-.9-2.9 0-1 .6-1.6.8-1.8.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.2.5.1.6 0l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9V7c0-1 .5-1.5 1.5-1.5H17V2h-3c-3 0-4 2-4 4.5V9H7.5v3.5H10V22h4v-9.5h2.7L17 9z"/></svg>',
};

/* ---------- shared header, drawers and footer ---------- */
const PAGE = document.body.dataset.page || 'home';
function chrome() {
  const nav = [['index.html', 'Home', 'home'], ['shop.html', 'Shop', 'shop'], ['about.html', 'Our story', 'about'], ['blog.html', 'Journal', 'blog'], ['contact.html', 'Contact', 'contact']];
  const head = document.createElement('div');
  head.innerHTML = `
  <div class="announce">Free delivery in ${BUSINESS.city} on orders over <b>${pkr(BUSINESS.freeShip)}</b> · Order by 4 pm for same-day cakes</div>
  <header class="header" id="hdr"><div class="wrap nav">
    <button class="icon-btn burger" data-open="menuDrawer" aria-label="Open menu">${I.menu}</button>
    <a class="brand" href="index.html">${I.logo}${BUSINESS.name}</a>
    <ul class="menu">${nav.map(([h, t, k]) => k === 'shop' ? `<li><a class="lnk ${PAGE === k ? 'on' : ''}" href="${h}">${t}</a>
      <div class="mega"><div><h4>Bakery</h4>${CATS.slice(0, 3).map(c => `<a href="shop.html?cat=${encodeURIComponent(c.name)}">${c.name}</a>`).join('')}</div>
      <div><h4>More</h4>${CATS.slice(3).map(c => `<a href="shop.html?cat=${encodeURIComponent(c.name)}">${c.name}</a>`).join('')}<a href="shop.html?sale=1">On sale</a></div>
      <a class="promo" href="product.html?id=naked-rose"><img src="${img(PHOTOS.cake, 480)}" alt=""><span>Celebration cakes, made to order</span></a></div></li>`
      : `<li><a class="lnk ${PAGE === k ? 'on' : ''}" href="${h}">${t}</a></li>`).join('')}</ul>
    <div class="tools">
      <button class="icon-btn" data-open="searchPanel" aria-label="Search">${I.search}</button>
      <a class="icon-btn hide-sm" href="shop.html?wish=1" aria-label="Wishlist">${I.heart}<span class="badge" data-wish-count hidden></span></a>
      <button class="icon-btn" data-open="cartDrawer" aria-label="Cart">${I.bag}<span class="badge" data-cart-count hidden></span></button>
    </div></div></header>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer left" id="menuDrawer" aria-label="Menu"><header><span class="brand">${I.logo}${BUSINESS.name}</span><button class="icon-btn" data-close aria-label="Close">${I.x}</button></header>
    <div class="body mobile-links">${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="cart.html">Cart and checkout</a></div>
    <footer><a class="btn" href="https://wa.me/${BUSINESS.whatsapp}">Order on WhatsApp</a></footer></aside>
  <aside class="drawer" id="cartDrawer" aria-label="Cart"><header><h3>Your bag</h3><button class="icon-btn" data-close aria-label="Close">${I.x}</button></header>
    <div class="body"><div class="free-ship" id="shipNote"></div><div class="bar"><i id="shipBar"></i></div><div id="cartLines"></div></div>
    <footer><div class="sumrow"><span>Subtotal</span><b id="cartSub"></b></div><a class="btn block" href="cart.html">Checkout</a><button class="btn ghost block" data-close>Keep shopping</button></footer></aside>
  <div class="search-panel" id="searchPanel"><div class="wrap"><div style="display:flex;gap:16px;align-items:center"><input id="q" placeholder="Search cakes, breads, boxes…" autocomplete="off"><button class="icon-btn" data-close aria-label="Close search">${I.x}</button></div>
    <div class="search-results" id="qres"></div></div></div>
  <div class="modal" id="quick" role="dialog" aria-modal="true"><div class="box" id="quickBox"></div></div>
  <div class="toast-wrap" id="toasts"></div>
  <a class="wa-float" href="https://wa.me/${BUSINESS.whatsapp}" aria-label="Chat on WhatsApp">${I.wa}</a>
  <button class="to-top" id="toTop" aria-label="Back to top">${I.up}</button>`;
  document.body.prepend(...head.childNodes);

  const foot = document.createElement('footer');
  foot.className = 'footer';
  foot.innerHTML = `<div class="wrap"><div class="cols">
    <div><a class="brand" href="index.html">${I.logo}${BUSINESS.name}</a><p>A neighbourhood bakery in ${BUSINESS.city}. Slow sourdough, honest cakes and a warm counter since 2014.</p>
      <div class="social"><a href="#" aria-label="Instagram">${I.ig}</a><a href="#" aria-label="Facebook">${I.fb}</a><a href="https://wa.me/${BUSINESS.whatsapp}" aria-label="WhatsApp">${I.wa}</a></div></div>
    <div><h4>Shop</h4>${CATS.map(c => `<a href="shop.html?cat=${encodeURIComponent(c.name)}">${c.name}</a>`).join('')}</div>
    <div><h4>Help</h4><a href="contact.html">Contact</a><a href="index.html#faq">Delivery and FAQ</a><a href="cart.html">Your order</a><a href="about.html">Our story</a><a href="blog.html">Journal</a></div>
    <div><h4>Visit us</h4><p>${BUSINESS.address}</p><a href="tel:${BUSINESS.phone.replace(/\s/g, '')}">${BUSINESS.phone}</a><a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a><p>Open daily · 8 am to 10 pm</p></div>
  </div><div class="legal"><span>© ${new Date().getFullYear()} ${BUSINESS.name}. All rights reserved.</span><div class="pay"><span>Cash</span><span>JazzCash</span><span>Easypaisa</span><span>Card</span></div></div></div>`;
  document.body.append(foot);
}

/* ---------- overlays ---------- */
let openEl = null;
function open(id) { close(); openEl = $('#' + id); openEl.classList.add('on'); if (id !== 'searchPanel') $('#scrim').classList.add('on'); document.body.style.overflow = 'hidden'; if (id === 'searchPanel') setTimeout(() => $('#q').focus(), 200); if (id === 'cartDrawer') renderCart(); }
function close() { if (openEl) openEl.classList.remove('on'); openEl = null; $('#scrim')?.classList.remove('on'); $('.filters')?.classList.remove('on'); document.body.style.overflow = ''; }
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('#toasts').append(t); setTimeout(() => t.remove(), 2600); }

/* ---------- cart + wishlist ---------- */
let cart = load('crumb-cart', []), wish = load('crumb-wish', []);
const cartTotal = () => cart.reduce((s, l) => s + byId(l.id).price * l.qty + (l.extra || 0) * l.qty, 0);
function addToCart(id, qty = 1, opt = '', extra = 0) {
  const k = id + '|' + opt; const l = cart.find(x => x.k === k);
  l ? l.qty += qty : cart.push({ k, id, qty, opt, extra });
  save('crumb-cart', cart); syncCounts(); toast(byId(id).name + ' added to your bag');
}
function setQty(k, q) { const l = cart.find(x => x.k === k); if (!l) return; l.qty = Math.max(0, q); cart = cart.filter(x => x.qty > 0); save('crumb-cart', cart); syncCounts(); renderCart(); document.dispatchEvent(new Event('cart')); }
function toggleWish(id) { wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id]; save('crumb-wish', wish); syncCounts(); toast(wish.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist'); $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle('on', wish.includes(id))); }
function syncCounts() {
  const n = cart.reduce((s, l) => s + l.qty, 0);
  $$('[data-cart-count]').forEach(b => { b.textContent = n; b.hidden = !n; });
  $$('[data-wish-count]').forEach(b => { b.textContent = wish.length; b.hidden = !wish.length; });
}
function lineHTML(l) {
  const p = byId(l.id);
  return `<div class="line-item"><img src="${img(PHOTOS[p.pic], 480)}" alt=""><div><h4>${p.name}</h4>${l.opt ? `<small class="muted">${l.opt}</small><br>` : ''}
    <div class="qty" style="margin-top:6px"><button data-q="${l.k}" data-d="-1" aria-label="Less">−</button><input value="${l.qty}" aria-label="Quantity" readonly><button data-q="${l.k}" data-d="1" aria-label="More">+</button></div></div>
    <b>${pkr((p.price + (l.extra || 0)) * l.qty)}</b></div>`;
}
function renderCart() {
  const box = $('#cartLines'); if (!box) return;
  const t = cartTotal(), left = BUSINESS.freeShip - t;
  box.innerHTML = cart.length ? cart.map(lineHTML).join('') : `<div class="empty">${I.bag.replace('<svg', '<svg width="56" height="56"')}<p>Your bag is empty.</p><a class="btn sm" href="shop.html">Browse the shop</a></div>`;
  $('#cartSub').textContent = pkr(t);
  $('#shipNote').innerHTML = left > 0 ? `Add <b>${pkr(left)}</b> more for free delivery` : '<b>You have free delivery.</b>';
  $('#shipBar').style.width = Math.min(100, t / BUSINESS.freeShip * 100) + '%';
}

/* ---------- product card ---------- */
function stars(r) { return '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r)); }
function cardHTML(p, list = false) {
  const flag = t => `<span class="tag ${t === 'Sale' ? 'red' : t === 'New' ? 'green' : ''}">${t}</span>`;
  return `<article class="card ${list ? 'list' : ''} rv">
    <div class="pic"><a href="product.html?id=${p.id}"><img src="${img(PHOTOS[p.pic], 480)}" alt="${p.name}" loading="lazy"></a>
      <div class="flags">${p.tags.map(flag).join('')}</div>
      <div class="acts"><button data-wish="${p.id}" class="${wish.includes(p.id) ? 'on' : ''}" aria-label="Save">${I.heart}</button><button data-quick="${p.id}" aria-label="Quick view">${I.eye}</button></div>
      <button class="btn add" data-add="${p.id}">Add to bag</button></div>
    <div class="info"><small>${p.cat}${p.diet.length ? ' · ' + p.diet.join(', ') : ''}</small><h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="stars">${stars(p.rating)}<span>${p.rating} (${p.reviews})</span></div>
      <div class="price">${pkr(p.price)}${p.old ? `<s>${pkr(p.old)}</s>` : ''}</div>
      ${list ? `<p class="muted">${p.desc}</p><div><button class="btn sm" data-add="${p.id}">Add to bag</button></div>` : ''}</div></article>`;
}
function quickView(id) {
  const p = byId(id);
  $('#quickBox').innerHTML = `<button class="icon-btn x" data-close aria-label="Close">${I.x}</button><img src="${img(PHOTOS[p.pic])}" alt="${p.name}">
  <div class="inner"><small class="muted">${p.cat}</small><h2>${p.name}</h2><div class="stars">${stars(p.rating)}<span>${p.rating} · ${p.reviews} reviews</span></div>
  <div class="price" style="font-size:1.4rem">${pkr(p.price)}${p.old ? `<s>${pkr(p.old)}</s>` : ''}</div><p class="muted">${p.desc}</p>
  <div class="buy-row"><div class="qty"><button data-step="-1" aria-label="Less">−</button><input id="qvq" value="1" aria-label="Quantity"><button data-step="1" aria-label="More">+</button></div>
  <button class="btn" id="qvAdd">Add to bag</button></div><a href="product.html?id=${p.id}" style="text-decoration:underline">See full details</a></div>`;
  open('quick');
  $('#qvAdd').onclick = () => { addToCart(id, +$('#qvq').value || 1); close(); };
}

/* ---------- global events ---------- */
function wire() {
  document.addEventListener('click', e => {
    const t = e.target.closest('button,a,[data-close]'); if (!t) { if (e.target.id === 'quick' || e.target.id === 'scrim') close(); return; }
    if (t.dataset.open) { e.preventDefault(); open(t.dataset.open); }
    else if (t.hasAttribute('data-close')) close();
    else if (t.dataset.add) addToCart(t.dataset.add);
    else if (t.dataset.wish) toggleWish(t.dataset.wish);
    else if (t.dataset.quick) quickView(t.dataset.quick);
    else if (t.dataset.q) { const l = cart.find(x => x.k === t.dataset.q); setQty(t.dataset.q, l.qty + +t.dataset.d); }
    else if (t.dataset.step) { const i = t.parentElement.querySelector('input'); i.value = Math.max(1, (+i.value || 1) + +t.dataset.step); i.dispatchEvent(new Event('input', { bubbles: true })); }
  });
  $('#scrim').onclick = close;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); open('searchPanel'); } });
  $('#q').addEventListener('input', e => {
    const v = e.target.value.trim().toLowerCase();
    const r = v ? PRODUCTS.filter(p => (p.name + p.cat + p.desc).toLowerCase().includes(v)) : [];
    $('#qres').innerHTML = v ? (r.length ? r.map(p => `<a href="product.html?id=${p.id}"><img src="${img(PHOTOS[p.pic], 480)}" alt=""><span><b>${p.name}</b><br><small class="muted">${pkr(p.price)}</small></span></a>`).join('') : '<p class="muted">Nothing found. Try “bread” or “cake”.</p>') : '';
  });
  const hdr = $('#hdr'), top = $('#toTop');
  addEventListener('scroll', () => { hdr.classList.toggle('scrolled', scrollY > 10); top.classList.toggle('on', scrollY > 700); }, { passive: true });
  top.onclick = () => scrollTo({ top: 0 });
}
function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv:not(.in)').forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight) { el.classList.add('in'); return; } el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });
  clearTimeout(reveal.t); reveal.t = setTimeout(() => $$('.rv:not(.in)').forEach(el => { if (el.getBoundingClientRect().top < innerHeight * 1.5) el.classList.add('in'); }), 1500);
}
const waLink = text => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;

/* ---------- page: home ---------- */
function home() {
  // hero slider
  const slides = $$('.slide'), dots = $('.dots'); let i = 0, timer;
  dots.innerHTML = slides.map((_, n) => `<button aria-label="Slide ${n + 1}"><i></i></button>`).join('');
  const go = n => { i = (n + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle('on', k === i)); $$('button', dots).forEach((d, k) => { d.classList.remove('on'); void d.offsetWidth; d.classList.toggle('on', k === i); }); clearTimeout(timer); timer = setTimeout(() => go(i + 1), 6000); };
  $$('button', dots).forEach((d, k) => d.onclick = () => go(k));
  $('#prev').onclick = () => go(i - 1); $('#next').onclick = () => go(i + 1); go(0);
  // categories
  $('#cats').innerHTML = CATS.map(c => `<a class="cat rv" href="shop.html?cat=${encodeURIComponent(c.name)}"><span class="ring"><img src="${img(PHOTOS[c.pic], 480)}" alt="" loading="lazy"></span><span><b>${c.name}</b><small>${PRODUCTS.filter(p => p.cat === c.name).length} items</small></span></a>`).join('');
  // tabbed products
  const tabs = { Bestsellers: p => p.rating >= 4.8, 'New in': p => p.tags.includes('New') || p.tags.includes('Limited') || p.cat === 'Café', 'On sale': p => p.old };
  $('#ptabs').innerHTML = Object.keys(tabs).map((t, n) => `<button class="${n ? '' : 'on'}">${t}</button>`).join('');
  const show = t => { $('#pgrid').innerHTML = PRODUCTS.filter(tabs[t]).slice(0, 8).map(p => cardHTML(p)).join(''); reveal(); };
  $$('#ptabs button').forEach(b => b.onclick = () => { $$('#ptabs button').forEach(x => x.classList.toggle('on', x === b)); show(b.textContent); });
  show('Bestsellers');
  // countdown to midnight
  const tick = () => { const now = new Date(), end = new Date(now); end.setHours(23, 59, 59, 999); let s = Math.floor((end - now) / 1000); const v = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60]; $$('#count b').forEach((b, k) => b.textContent = String(v[k]).padStart(2, '0')); };
  tick(); setInterval(tick, 1000);
  // testimonials
  const tr = $('.quotes .track'), qn = $('.qnav'), qs = $$('.quote'); let q = 0;
  qn.innerHTML = qs.map((_, n) => `<button aria-label="Review ${n + 1}"></button>`).join('');
  const qgo = n => { q = (n + qs.length) % qs.length; tr.style.transform = `translateX(-${q * 100}%)`; $$('button', qn).forEach((b, k) => b.classList.toggle('on', k === q)); };
  $$('button', qn).forEach((b, k) => b.onclick = () => qgo(k)); qgo(0); setInterval(() => qgo(q + 1), 7000);
  // gallery lightbox
  const pics = $$('.gallery img').map(x => x.src.replace('-480', '-960')); let g = 0; const lb = $('#lb');
  const lshow = n => { g = (n + pics.length) % pics.length; $('img', lb).src = pics[g]; };
  $$('.gallery button').forEach((b, k) => b.onclick = () => { lshow(k); lb.classList.add('on'); });
  $('.lx', lb).onclick = () => lb.classList.remove('on'); $('.lp', lb).onclick = () => lshow(g - 1); $('.ln', lb).onclick = () => lshow(g + 1);
  lb.onclick = e => { if (e.target === lb) lb.classList.remove('on'); };
  // newsletter
  $('#news').onsubmit = e => { e.preventDefault(); const v = $('#news input').value; if (!/^\S+@\S+\.\S+$/.test(v)) return toast('Please enter a valid email'); e.target.reset(); toast('Thanks! Your 10% code is CRUMB10'); };
}

/* ---------- page: shop ---------- */
function shop() {
  const u = new URLSearchParams(location.search);
  const st = { cats: u.get('cat') ? [u.get('cat')] : [], diet: [], max: 6000, sort: 'pop', view: 'grid', page: 1, sale: u.has('sale'), wish: u.has('wish'), q: '' };
  const per = 9;
  $('#fcats').innerHTML = CATS.map(c => `<label><span><input type="checkbox" value="${c.name}" ${st.cats.includes(c.name) ? 'checked' : ''}>${c.name}</span><small>${PRODUCTS.filter(p => p.cat === c.name).length}</small></label>`).join('');
  const diets = [...new Set(PRODUCTS.flatMap(p => p.diet))];
  $('#fdiet').innerHTML = diets.map(d => `<label><span><input type="checkbox" value="${d}">${d}</span><small>${PRODUCTS.filter(p => p.diet.includes(d)).length}</small></label>`).join('');
  $('#fsale').checked = st.sale;
  const draw = () => {
    let r = PRODUCTS.filter(p => (!st.cats.length || st.cats.includes(p.cat)) && st.diet.every(d => p.diet.includes(d)) && p.price <= st.max && (!st.sale || p.old) && (!st.wish || wish.includes(p.id)) && (!st.q || (p.name + p.desc).toLowerCase().includes(st.q)));
    r.sort({ pop: (a, b) => b.reviews - a.reviews, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rate: (a, b) => b.rating - a.rating, az: (a, b) => a.name.localeCompare(b.name) }[st.sort]);
    const pages = Math.max(1, Math.ceil(r.length / per)); st.page = Math.min(st.page, pages);
    $('#count').textContent = `Showing ${r.length ? (st.page - 1) * per + 1 : 0}–${Math.min(r.length, st.page * per)} of ${r.length} products`;
    const g = $('#sgrid'); g.classList.toggle('as-list', st.view === 'list');
    g.innerHTML = r.length ? r.slice((st.page - 1) * per, st.page * per).map(p => cardHTML(p, st.view === 'list')).join('') : `<div class="empty" style="grid-column:1/-1"><p>No products match these filters.</p><button class="btn sm" id="clearAll">Clear filters</button></div>`;
    $('#pager').innerHTML = pages > 1 ? Array.from({ length: pages }, (_, n) => `<button class="${n + 1 === st.page ? 'on' : ''}">${n + 1}</button>`).join('') : '';
    $$('#pager button').forEach(b => b.onclick = () => { st.page = +b.textContent; draw(); scrollTo({ top: 0, behavior: 'smooth' }); });
    const chips = [...st.cats.map(c => ['cat', c]), ...st.diet.map(d => ['diet', d]), ...(st.sale ? [['sale', 'On sale']] : []), ...(st.wish ? [['wish', 'Wishlist']] : []), ...(st.max < 6000 ? [['max', 'Under ' + pkr(st.max)]] : [])];
    $('#chips').innerHTML = chips.map(([k, v]) => `<button data-k="${k}" data-v="${v}">${v} ✕</button>`).join('');
    $$('#chips button').forEach(b => b.onclick = () => { const { k, v } = b.dataset; if (k === 'cat') st.cats = st.cats.filter(x => x !== v); if (k === 'diet') st.diet = st.diet.filter(x => x !== v); if (k === 'sale') st.sale = false; if (k === 'wish') st.wish = false; if (k === 'max') st.max = 6000; sync(); });
    $('#clearAll')?.addEventListener('click', () => { Object.assign(st, { cats: [], diet: [], sale: false, wish: false, max: 6000, q: '' }); sync(); });
    reveal();
  };
  const sync = () => { $$('#fcats input').forEach(i => i.checked = st.cats.includes(i.value)); $$('#fdiet input').forEach(i => i.checked = st.diet.includes(i.value)); $('#fsale').checked = st.sale; $('#fmax').value = st.max; $('#fmaxv').textContent = pkr(st.max); $('#sq').value = st.q; st.page = 1; draw(); };
  $('#fcats').onchange = () => { st.cats = $$('#fcats input:checked').map(i => i.value); st.page = 1; draw(); };
  $('#fdiet').onchange = () => { st.diet = $$('#fdiet input:checked').map(i => i.value); st.page = 1; draw(); };
  $('#fsale').onchange = e => { st.sale = e.target.checked; draw(); };
  $('#fmax').oninput = e => { st.max = +e.target.value; $('#fmaxv').textContent = pkr(st.max); st.page = 1; draw(); };
  $('#sort').onchange = e => { st.sort = e.target.value; draw(); };
  $('#sq').oninput = e => { st.q = e.target.value.toLowerCase(); st.page = 1; draw(); };
  $$('.view-toggle button').forEach(b => b.onclick = () => { st.view = b.dataset.view; $$('.view-toggle button').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  $('#openFilters').onclick = () => { $('.filters').classList.add('on'); $('#scrim').classList.add('on'); };
  $('#resetF').onclick = () => { Object.assign(st, { cats: [], diet: [], sale: false, wish: false, max: 6000, q: '' }); sync(); };
  if (st.wish) $('#title').textContent = 'Your wishlist'; else if (st.cats.length === 1) $('#title').textContent = st.cats[0];
  sync();
}

/* ---------- page: product ---------- */
function product() {
  const p = byId(new URLSearchParams(location.search).get('id')) || PRODUCTS[0];
  document.title = p.name + ' · ' + BUSINESS.name;
  $('#crumbCat').textContent = p.cat; $('#crumbCat').href = 'shop.html?cat=' + encodeURIComponent(p.cat); $('#crumbName').textContent = p.name;
  const pics = [p.pic, ...Object.keys(PHOTOS).filter(k => k !== p.pic && ['cake', 'slice', 'muffin', 'sour', 'brunch', 'counter'].includes(k)).slice(0, 3)];
  const main = $('#mainPic img');
  $('#thumbs').innerHTML = pics.map((k, n) => `<button class="${n ? '' : 'on'}" aria-label="Photo ${n + 1}"><img src="${img(PHOTOS[k], 480)}" alt=""></button>`).join('');
  main.src = img(PHOTOS[p.pic]); main.alt = p.name;
  $$('#thumbs button').forEach((b, n) => b.onclick = () => { main.src = img(PHOTOS[pics[n]]); $$('#thumbs button').forEach(x => x.classList.toggle('on', x === b)); });
  const mp = $('#mainPic');
  mp.onmousemove = e => { const r = mp.getBoundingClientRect(); main.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; main.style.transform = 'scale(1.8)'; };
  mp.onmouseleave = () => main.style.transform = '';
  $('#pcat').textContent = p.cat + (p.diet.length ? ' · ' + p.diet.join(', ') : '');
  $('#pname').textContent = p.name; $('#pdesc').textContent = p.desc;
  $('#pstars').innerHTML = `${stars(p.rating)}<span>${p.rating} · <a href="#reviews" style="text-decoration:underline">${p.reviews} reviews</a></span>`;
  const cake = p.cat === 'Cakes' && p.price > 1000;
  const sizes = cake ? [['1 kg', 0], ['2 kg', 2200], ['3 kg', 4200]] : [['Regular', 0], ['Gift boxed', 300]];
  const flav = cake ? ['Vanilla', 'Chocolate', 'Red velvet', 'Lotus'] : null;
  let size = 0, fl = 0;
  $('#opts').innerHTML = `<div class="opt"><h4>Size</h4><div class="opts" id="osize">${sizes.map(([s, x], n) => `<button class="${n ? '' : 'on'}">${s}${x ? ' (+' + pkr(x) + ')' : ''}</button>`).join('')}</div></div>
    ${flav ? `<div class="opt"><h4>Flavour</h4><div class="opts" id="oflav">${flav.map((f, n) => `<button class="${n ? '' : 'on'}">${f}</button>`).join('')}</div></div>
    <div class="opt"><h4>Message on cake <small class="muted">(free, up to 30 letters)</small></h4><input class="field" id="omsg" maxlength="30" placeholder="Happy birthday, Ayesha"></div>` : ''}`;
  const price = () => { $('#pprice').innerHTML = pkr(p.price + sizes[size][1]) + (p.old && !size ? `<s>${pkr(p.old)}</s>` : ''); };
  $$('#osize button').forEach((b, n) => b.onclick = () => { size = n; $$('#osize button').forEach(x => x.classList.toggle('on', x === b)); price(); });
  $$('#oflav button').forEach((b, n) => b.onclick = () => { fl = n; $$('#oflav button').forEach(x => x.classList.toggle('on', x === b)); });
  price();
  const opt = () => [sizes[size][0], flav?.[fl], $('#omsg')?.value && '“' + $('#omsg').value + '”'].filter(Boolean).join(' · ');
  $('#padd').onclick = () => addToCart(p.id, +$('#pq').value || 1, opt(), sizes[size][1]);
  $('#pwa').onclick = () => open_(waLink(`Hi ${BUSINESS.name}, I'd like to order ${$('#pq').value} × ${p.name} (${opt()}).`));
  const wb = $('#pwish'); wb.dataset.wish = p.id; wb.classList.toggle('on', wish.includes(p.id));
  // delivery date
  const d = new Date(); d.setDate(d.getDate() + (d.getHours() >= 16 ? 1 : 0));
  $('#pdeliver').textContent = d.toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'long' });
  // tabs
  $$('.ptabs .tabs button').forEach((b, n) => b.onclick = () => { $$('.ptabs .tabs button').forEach(x => x.classList.toggle('on', x === b)); $$('.ptabs .panel').forEach((x, k) => x.classList.toggle('on', k === n)); });
  if (location.hash === '#reviews') $$('.ptabs .tabs button')[2].click();
  $('#rsum').innerHTML = `<div><div class="big">${p.rating}</div><div class="stars">${stars(p.rating)}</div><small class="muted">${p.reviews} reviews</small></div>
    <div style="display:grid;gap:8px">${[5, 4, 3, 2, 1].map((s, n) => { const w = [78, 15, 5, 1, 1][n]; return `<div class="rbar"><span>${s} ★</span><div class="bar" style="margin:0"><i style="width:${w}%;background:var(--honey)"></i></div><span>${w}%</span></div>`; }).join('')}</div>`;
  $('#rform').onsubmit = e => { e.preventDefault(); const f = e.target; if (!f.name.value.trim() || !f.text.value.trim()) return toast('Please add your name and review'); $('#rlist').insertAdjacentHTML('afterbegin', `<div class="review"><div class="avatar">${f.name.value.trim()[0].toUpperCase()}</div><div><b>${f.name.value}</b> <span class="stars">${stars(+f.stars.value)}</span><p>${f.text.value.replace(/</g, '&lt;')}</p><small class="muted">Just now</small></div></div>`); f.reset(); toast('Thanks for your review'); };
  $('#related').innerHTML = PRODUCTS.filter(x => x.id !== p.id && (x.cat === p.cat || x.rating >= 4.8)).slice(0, 4).map(x => cardHTML(x)).join('');
  $('#recent').innerHTML = load('crumb-seen', []).filter(id => id !== p.id).slice(0, 4).map(id => byId(id)).filter(Boolean).map(x => cardHTML(x)).join('') || '<p class="muted">Products you view will appear here.</p>';
  save('crumb-seen', [p.id, ...load('crumb-seen', []).filter(x => x !== p.id)].slice(0, 8));
  // sticky mobile bar handled via CSS-less: keep simple
}
const open_ = u => window.open(u, '_blank', 'noopener');

/* ---------- page: cart / checkout ---------- */
function checkout() {
  const coupons = { CRUMB10: .10, WELCOME: .05 };
  let disc = 0, code = '', slot = '';
  const draw = () => {
    $('#lines').innerHTML = cart.length ? cart.map(lineHTML).join('') : `<div class="empty"><p>Your bag is empty.</p><a class="btn sm" href="shop.html">Browse the shop</a></div>`;
    const sub = cartTotal(), ship = !sub || sub >= BUSINESS.freeShip ? 0 : BUSINESS.deliveryFee, d = sub * disc;
    $('#sSub').textContent = pkr(sub); $('#sShip').textContent = ship ? pkr(ship) : 'Free'; $('#sDisc').textContent = d ? '− ' + pkr(d) : '—'; $('#sTot').textContent = pkr(sub - d + ship);
    $('#place').disabled = !cart.length;
    return { sub, ship, d, total: sub - d + ship };
  };
  document.addEventListener('cart', draw);
  $('#lines').addEventListener('click', () => setTimeout(draw));
  $('#coupon').onsubmit = e => { e.preventDefault(); const c = $('#code').value.trim().toUpperCase(); if (coupons[c]) { disc = coupons[c]; code = c; toast(`Code ${c} applied: ${disc * 100}% off`); } else toast('That code is not valid'); draw(); };
  // delivery days + slots
  const days = Array.from({ length: 5 }, (_, n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; });
  let day = 0;
  $('#days').innerHTML = days.map((d, n) => `<button type="button" class="${n ? '' : 'on'}">${n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : d.toLocaleDateString('en-PK', { weekday: 'short', day: 'numeric' })}</button>`).join('');
  const slotsFor = () => { const h = new Date().getHours(); $('#slots').innerHTML = ['10–12', '12–2', '2–4', '4–6', '6–8', '8–10'].map(s => { const start = +s.split('–')[0]; const H = start < 10 ? start + 12 : start; const past = day === 0 && H <= h + 1; return `<button type="button" ${past ? 'disabled' : ''}>${s}${start < 10 || start === 12 ? ' pm' : ' am'}</button>`; }).join(''); $$('#slots button').forEach(b => b.onclick = () => { slot = b.textContent; $$('#slots button').forEach(x => x.classList.toggle('on', x === b)); }); };
  $$('#days button').forEach((b, n) => b.onclick = () => { day = n; slot = ''; $$('#days button').forEach(x => x.classList.toggle('on', x === b)); slotsFor(); });
  slotsFor();
  $('#place').onclick = () => {
    const f = $('#addr'); let ok = true;
    $$('[data-req]', f).forEach(l => { const i = $('input,select,textarea', l); const bad = !i.value.trim() || (i.type === 'tel' && !/^[0-9+\s-]{10,}$/.test(i.value)); l.classList.toggle('bad', bad); if (bad) ok = false; });
    if (!slot) { toast('Please pick a delivery time'); ok = false; }
    if (!ok) { toast('Please complete the highlighted fields'); return; }
    const t = draw(), pay = $('input[name=pay]:checked').value;
    const msg = [`New order for ${BUSINESS.name}`, '', ...cart.map(l => `• ${l.qty} × ${byId(l.id).name}${l.opt ? ' (' + l.opt + ')' : ''} = ${pkr((byId(l.id).price + (l.extra || 0)) * l.qty)}`), '',
      `Subtotal: ${pkr(t.sub)}`, code ? `Discount (${code}): −${pkr(t.d)}` : '', `Delivery: ${t.ship ? pkr(t.ship) : 'Free'}`, `Total: ${pkr(t.total)}`, '',
      `Name: ${f.name.value}`, `Phone: ${f.phone.value}`, `Address: ${f.street.value}, ${f.area.value}, ${BUSINESS.city}`, `Delivery: ${$('#days .on').textContent}, ${slot}`, `Payment: ${pay}`, f.note.value ? `Note: ${f.note.value}` : ''].filter(x => x !== '').join('\n');
    open_(waLink(msg));
    $('#done').hidden = false; $('#done').scrollIntoView({ behavior: 'smooth' });
    $$('.stepper span')[2].classList.add('on');
  };
  draw();
}

/* ---------- page: contact ---------- */
function contact() {
  const today = (new Date().getDay() + 6) % 7;
  $$('.hours tr')[today]?.classList.add('today');
  const h = new Date().getHours(); $('#openNow').textContent = h >= 8 && h < 22 ? 'Open now' : 'Closed now · opens 8 am'; $('#openNow').className = 'tag ' + (h >= 8 && h < 22 ? 'green' : 'red');
  $('#cform').onsubmit = e => {
    e.preventDefault(); const f = e.target; let ok = true;
    $$('[data-req]', f).forEach(l => { const i = $('input,select,textarea', l); const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); l.classList.toggle('bad', bad); if (bad) ok = false; });
    if (!ok) return toast('Please complete the highlighted fields');
    open_(waLink(`Hi ${BUSINESS.name}, this is ${f.name.value} (${f.email.value}). Topic: ${f.topic.value}.\n\n${f.msg.value}`));
    f.reset(); toast('Message ready in WhatsApp. We reply within an hour.');
  };
}

/* ---------- page: blog ---------- */
function blog() {
  $$('.tagcloud button').forEach(b => b.onclick = () => { const t = b.textContent; $$('.tagcloud button').forEach(x => x.classList.toggle('on', x === b)); $$('.post').forEach(p => p.hidden = t !== 'All' && p.dataset.tag !== t); });
  $('#bq').oninput = e => { const v = e.target.value.toLowerCase(); $$('.post').forEach(p => p.hidden = !p.textContent.toLowerCase().includes(v)); };
}

/* ---------- about: counters ---------- */
function about() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target, end = +el.dataset.to; let n = 0; const step = () => { n += Math.ceil(end / 40); el.textContent = Math.min(n, end).toLocaleString(); if (n < end) requestAnimationFrame(step); }; step(); io.unobserve(el); }));
  $$('[data-to]').forEach(el => io.observe(el));
}

chrome(); wire(); syncCounts();
({ home, shop, product, checkout, contact, blog, about })[PAGE]?.();
reveal();
