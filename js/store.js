/* Shop: product list, product page and bag.
   Prices here are for display only. When card checkout is added, the server
   must look prices up itself from its own copy of this list and never trust
   amounts sent by the browser. */
(() => {
  'use strict';

  // Payment status. Set to true only once a payment account in the seller's
  // own name is approved and the server-side checkout is built and tested.
  const CHECKOUT_OPEN = false;

  const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
  const PRODUCTS = [
    {
      id: 'heritage-circle-black', name: 'Heritage Circle Tee', colour: 'Black', price: 300,
      variant: 'Circle print with quote',
      images: ['circle-black-back', 'circle-black-front', 'circle-black-detail'],
      desc: 'White print on black cotton. The logo mark on the chest; on the back, the woman carrying her ideas to market inside a patterned circle, with the quote underneath.',
      print: 'Small chest print, large back print',
    },
    {
      id: 'heritage-circle-white', name: 'Heritage Circle Tee', colour: 'White', price: 300,
      variant: 'Circle print with quote',
      images: ['circle-white-back', 'circle-white-front'],
      desc: 'Black print on white cotton. The mark on the chest; the full circle print and quote on the back.',
      print: 'Small chest print, large back print',
    },
    {
      id: 'heritage-circle-white-plain', name: 'Heritage Circle Tee', colour: 'White', price: 300,
      variant: 'Circle print, no quote',
      images: ['circle-white-plain-back', 'circle-white-plain-front'],
      desc: 'The same circle print on white, without the words. For when the drawing says enough.',
      print: 'Small chest print, large back print',
    },
    {
      id: 'heritage-line-black', name: 'Heritage Line Tee', colour: 'Black', price: 300,
      variant: 'Line drawing with quote',
      images: ['line-black-front'],
      desc: 'The figure drawn in fine white line straight onto black cotton, no circle, with the quote below.',
      print: 'One large print',
    },
  ];

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rand = (n) => 'R' + n.toLocaleString('en-ZA', { minimumFractionDigits: 0 });
  const img = (k) => `/img/${k}.webp`;
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const title = (p) => `${p.name}, ${p.colour}`;

  // ---- Bag (kept in this browser only) ----
  const KEY = 'shop.bag.v1';
  function readBag() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v.filter((l) => byId(l.id) && SIZES.includes(l.size) && l.qty > 0) : [];
    } catch { return []; }
  }
  function writeBag(bag) {
    try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch { /* private mode: bag lasts this page only */ }
    paintCount(bag);
  }
  function paintCount(bag = readBag()) {
    const n = bag.reduce((s, l) => s + l.qty, 0);
    document.querySelectorAll('[data-bag-count]').forEach((el) => { el.textContent = n; el.hidden = n === 0; });
    const link = $('.bag-link');
    if (link) link.setAttribute('aria-label', n ? `Your bag, ${n} item${n === 1 ? '' : 's'}` : 'Your bag');
  }
  function add(id, size, qty) {
    const bag = readBag();
    const line = bag.find((l) => l.id === id && l.size === size);
    if (line) line.qty = Math.min(10, line.qty + qty); else bag.push({ id, size, qty });
    writeBag(bag);
  }

  // ---- Home: product grid ----
  function grid() {
    const host = $('[data-grid]');
    if (!host) return;
    host.innerHTML = PRODUCTS.map((p) => `
      <li class="card"><a href="/product.html?id=${p.id}">
        <div class="ph">
          <img src="${img(p.images[0])}" alt="${esc(title(p))}, ${esc(p.variant.toLowerCase())}" width="960" height="1280" loading="lazy">
          ${p.images[1] ? `<img class="alt" src="${img(p.images[1])}" alt="" width="960" height="1280" loading="lazy">` : ''}
        </div>
        <h3>${esc(p.name)}</h3>
        <p class="sub"><span class="swatch ${p.colour.toLowerCase()}"></span>${esc(p.colour)} &middot; ${esc(p.variant)}</p>
        <p class="price">${rand(p.price)}</p>
      </a></li>`).join('');
    const c = $('[data-count]');
    if (c) c.textContent = `${PRODUCTS.length} shirts`;
  }

  // ---- Product page ----
  function product() {
    const host = $('[data-product]');
    if (!host) return;
    const p = byId(new URLSearchParams(location.search).get('id'));
    if (!p) {
      host.innerHTML = '<h1 class="h1">Shirt not found</h1><p class="muted" style="margin-top:12px">That shirt is not in the shop. <a href="/#shop">See all shirts</a></p>';
      return;
    }
    document.title = `${title(p)} | ${document.title.split(' | ').pop()}`;
    let size = '', qty = 1, shown = 0;
    host.innerHTML = `
      <div class="pdp">
        <div class="gallery">
          <div class="main"><img data-main src="${img(p.images[0])}" alt="${esc(title(p))}" width="960" height="1280"></div>
          ${p.images.length > 1 ? `<div class="thumbs" role="group" aria-label="Photos">${p.images.map((k, i) => `
            <button type="button" data-thumb="${i}" aria-pressed="${i === 0}" aria-label="Photo ${i + 1} of ${p.images.length}"><img src="${img(k)}" alt="" width="960" height="1280" loading="lazy"></button>`).join('')}</div>` : ''}
        </div>
        <div class="buy">
          <p class="crumbs"><a href="/#shop">Shop</a> / ${esc(p.name)}</p>
          <h1 class="h1">${esc(p.name)}</h1>
          <p class="sub muted" style="margin-top:6px"><span class="swatch ${p.colour.toLowerCase()}"></span>${esc(p.colour)} &middot; ${esc(p.variant)}</p>
          <p class="price">${rand(p.price)}</p>
          <p class="desc">${esc(p.desc)}</p>
          <div class="opt-label"><span id="size-l">Size</span><a href="/help.html#sizes">Size guide</a></div>
          <div class="sizes" role="group" aria-labelledby="size-l">${SIZES.map((s) => `<button type="button" data-size="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
          <div class="add-row">
            <div class="qty" role="group" aria-label="Quantity">
              <button type="button" data-q="-1" aria-label="One fewer">&minus;</button><output data-qty aria-live="polite">1</output><button type="button" data-q="1" aria-label="One more">+</button>
            </div>
            <button type="button" class="btn" data-add>Add to bag</button>
          </div>
          <p class="note" data-note role="status"></p>
          <ul class="specs">
            <li><span>Print</span><span>${esc(p.print)}</span></li>
            <li><span>Made</span><span>Printed on demand after you order</span></li>
            <li><span>Fit</span><span>Regular, unisex</span></li>
            <li><span>Delivery</span><span><a href="/help.html#delivery">South Africa</a></span></li>
            <li><span>Returns</span><span><a href="/returns.html">7 days</a></span></li>
          </ul>
        </div>
      </div>`;
    const note = $('[data-note]', host);
    host.addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      if (t.dataset.thumb != null) {
        shown = +t.dataset.thumb;
        $('[data-main]', host).src = img(p.images[shown]);
        host.querySelectorAll('[data-thumb]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.thumb === shown)));
      } else if (t.dataset.size) {
        size = t.dataset.size;
        host.querySelectorAll('[data-size]').forEach((b) => b.setAttribute('aria-pressed', String(b === t)));
        note.textContent = ''; note.className = 'note';
      } else if (t.dataset.q) {
        qty = Math.max(1, Math.min(10, qty + +t.dataset.q));
        $('[data-qty]', host).textContent = qty;
      } else if (t.hasAttribute('data-add')) {
        if (!size) { note.textContent = 'Choose a size first.'; note.className = 'note err'; return; }
        add(p.id, size, qty);
        note.innerHTML = `Added ${qty} &times; size ${size}. <a href="/bag.html">View bag</a>`;
        note.className = 'note ok';
      }
    });
  }

  // ---- Bag page ----
  function bag() {
    const host = $('[data-bag]');
    if (!host) return;
    const paint = () => {
      const lines = readBag();
      if (!lines.length) {
        host.innerHTML = '<div class="empty"><p>Your bag is empty.</p><a class="btn" href="/#shop">Shop the collection</a></div>';
        return;
      }
      const sub = lines.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
      host.innerHTML = `
        <ul class="bag-list">${lines.map((l, i) => { const p = byId(l.id); return `
          <li class="bag-item">
            <img src="${img(p.images[0])}" alt="" width="960" height="1280">
            <div><h3><a href="/product.html?id=${p.id}">${esc(title(p))}</a></h3><p class="sub">${esc(p.variant)} &middot; Size ${l.size}</p>
              <div class="qty" role="group" aria-label="Quantity of ${esc(title(p))}, size ${l.size}" style="margin-top:8px">
                <button type="button" data-line="${i}" data-q="-1" aria-label="One fewer">&minus;</button><output>${l.qty}</output><button type="button" data-line="${i}" data-q="1" aria-label="One more">+</button>
              </div></div>
            <div class="right"><strong>${rand(p.price * l.qty)}</strong><button type="button" class="link-btn" data-remove="${i}">Remove</button></div>
          </li>`; }).join('')}</ul>
        <div class="totals">
          <div><span>Subtotal</span><span>${rand(sub)}</span></div>
          <div class="muted"><span>Delivery</span><span>Shown at checkout</span></div>
          <div class="grand"><span>Total before delivery</span><span>${rand(sub)}</span></div>
        </div>
        ${CHECKOUT_OPEN ? '<a class="btn block" style="margin-top:20px" href="/checkout.html">Checkout</a>' : `
        <div class="notice" role="note"><strong>Online payment opens soon</strong>
          Card payment is being set up with our payment provider, so orders cannot be paid on the site yet. Your bag is saved on this device. See <a href="/contact.html">Contact</a> for how to reach us in the meantime.</div>`}`;
    };
    host.addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      const lines = readBag();
      if (t.dataset.remove != null) lines.splice(+t.dataset.remove, 1);
      else if (t.dataset.line != null) {
        const l = lines[+t.dataset.line];
        if (!l) return;
        l.qty = Math.max(0, Math.min(10, l.qty + +t.dataset.q));
        if (!l.qty) lines.splice(+t.dataset.line, 1);
      } else return;
      writeBag(lines);
      paint();
    });
    paint();
  }

  document.addEventListener('DOMContentLoaded', () => { paintCount(); grid(); product(); bag(); });
  window.addEventListener('storage', (e) => { if (e.key === KEY) paintCount(); });
})();
