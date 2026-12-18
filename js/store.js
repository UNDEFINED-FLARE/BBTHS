/* Shop: product list, product page, bag, checkout and order status.
   Photos and words live here. Prices, which shirts are on sale and whether
   checkout is open come from the shop database (ama_catalogue), and the
   server charges only what the database says, never an amount from here. */
(() => {
  'use strict';

  const DB_URL = 'https://avrozsavlflppnxubagu.supabase.co';
  const DB_KEY = 'sb_publishable_rP_mG_exVd2st-PAYX_9gA_rdrWurcL';
  // Filled from the database; until it answers, checkout stays closed.
  const LIVE = { loaded: false, checkout_open: false, courier: 0, collect: false };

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
  const rand = (n) => 'R' + n.toLocaleString('en-ZA', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  const img = (k) => `/img/${k}.webp`;
  const byId = (id) => PRODUCTS.find((p) => p.id === id && !p.off);

  async function rpc(name, args = {}) {
    const r = await fetch(`${DB_URL}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { apikey: DB_KEY, Authorization: `Bearer ${DB_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
    const data = await r.json().catch(() => null);
    if (!r.ok) throw new Error((data && data.message) || 'Request failed');
    return data;
  }

  // Live prices and availability. If the database cannot be reached the shop
  // still shows the shirts, with checkout closed.
  async function loadCatalogue() {
    try {
      const c = await rpc('ama_catalogue');
      const live = new Map((c.products || []).map((p) => [p.id, p]));
      PRODUCTS.forEach((p) => {
        const l = live.get(p.id);
        if (l) p.price = l.price_cents / 100; else p.off = true;
      });
      Object.assign(LIVE, { loaded: true, checkout_open: !!c.checkout_open, courier: (c.courier_cents || 0) / 100, collect: !!c.collect_enabled });
    } catch { /* keep the built-in list, checkout closed */ }
  }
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
    host.innerHTML = PRODUCTS.filter((p) => !p.off).map((p) => `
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
    if (c) c.textContent = `${PRODUCTS.filter((p) => !p.off).length} shirts`;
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
          <div class="muted"><span>Delivery</span><span>Chosen at checkout</span></div>
          <div class="grand"><span>Total before delivery</span><span>${rand(sub)}</span></div>
        </div>
        ${LIVE.checkout_open ? '<a class="btn block" style="margin-top:20px" href="/checkout.html">Checkout</a>' : `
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

  // ---- Checkout ----
  function checkout() {
    const host = $('[data-checkout]');
    if (!host) return;
    const lines = readBag();
    if (!lines.length) { host.innerHTML = '<div class="empty"><p>Your bag is empty.</p><a class="btn" href="/#shop">Shop the collection</a></div>'; return; }
    if (!LIVE.checkout_open) {
      host.innerHTML = '<div class="notice" role="note"><strong>Online payment is not open right now</strong>Your bag is saved on this device. <a href="/bag.html">Back to your bag</a></div>';
      return;
    }
    const sub = lines.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
    const field = (name, label, type = 'text', extra = '') => `
      <label class="field"><span>${label}</span><input name="${name}" type="${type}" ${extra}></label>`;
    host.innerHTML = `
      <form class="checkout" novalidate>
        <div class="co-main">
          <h2 class="h2">Your details</h2>
          ${field('name', 'Full name', 'text', 'autocomplete="name" required maxlength="80"')}
          ${field('phone', 'Phone number', 'tel', 'autocomplete="tel" required placeholder="060 123 4567" inputmode="tel"')}
          ${field('email', 'Email (for your receipt)', 'email', 'autocomplete="email" required maxlength="120"')}
          <h2 class="h2" style="margin-top:28px">Delivery</h2>
          <div class="choice" role="radiogroup" aria-label="Delivery">
            <label><input type="radio" name="delivery" value="courier" checked><span><strong>Courier to your door</strong><small>${rand(LIVE.courier)} &middot; South Africa</small></span></label>
            ${LIVE.collect ? `<label><input type="radio" name="delivery" value="collect"><span><strong>Collect</strong><small>Free &middot; we arrange a time with you</small></span></label>` : ''}
          </div>
          <div data-address>
            ${field('address', 'Street address', 'text', 'autocomplete="street-address" maxlength="200"')}
            <div class="two">
              ${field('city', 'Town or city', 'text', 'autocomplete="address-level2" maxlength="60"')}
              ${field('postal_code', 'Postal code', 'text', 'autocomplete="postal-code" inputmode="numeric" maxlength="4"')}
            </div>
          </div>
        </div>
        <aside class="co-side">
          <h2 class="h2">Order</h2>
          <ul class="mini">${lines.map((l) => { const p = byId(l.id); return `<li><span>${l.qty} &times; ${esc(title(p))}, ${l.size}</span><span>${rand(p.price * l.qty)}</span></li>`; }).join('')}</ul>
          <div class="totals">
            <div><span>Subtotal</span><span>${rand(sub)}</span></div>
            <div><span>Delivery</span><span data-del></span></div>
            <div class="grand"><span>Total</span><span data-total></span></div>
          </div>
          <p class="note err" data-err role="alert"></p>
          <button class="btn block" type="submit" data-pay>Pay with Paystack</button>
          <p class="muted small">You pay on Paystack's secure page. We never see your card details. Every shirt is printed after you order and dispatched within 5 working days.</p>
        </aside>
      </form>`;
    const form = $('form', host);
    const err = $('[data-err]', host);
    const paintTotal = () => {
      const courier = form.delivery.value === 'courier';
      $('[data-address]', host).hidden = !courier;
      const del = courier ? LIVE.courier : 0;
      $('[data-del]', host).textContent = courier ? rand(del) : 'Free';
      $('[data-total]', host).textContent = rand(sub + del);
    };
    form.addEventListener('change', paintTotal);
    paintTotal();
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      err.textContent = '';
      const f = Object.fromEntries(new FormData(form));
      const courier = f.delivery === 'courier';
      const problem = f.name.trim().length < 2 ? 'Enter your full name'
        : !/^(\+27|0)[0-9]{9}$/.test(f.phone.replace(/[^0-9+]/g, '')) ? 'Enter a South African phone number, for example 060 123 4567'
        : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim()) ? 'Enter a valid email address'
        : courier && f.address.trim().length < 5 ? 'Enter your street address'
        : courier && f.city.trim().length < 2 ? 'Enter your town or city'
        : courier && !/^[0-9]{4}$/.test(f.postal_code.trim()) ? 'Enter a 4-digit postal code' : '';
      if (problem) { err.textContent = problem; return; }
      const btn = $('[data-pay]', host);
      btn.disabled = true; btn.textContent = 'Opening Paystack…';
      try {
        const r = await fetch('/api/checkout', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items: lines, delivery: f.delivery, customer: courier ? f : { name: f.name, phone: f.phone, email: f.email } }),
        });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || !d.url) throw new Error(d.error || 'Could not start payment. Please try again.');
        try { sessionStorage.setItem('ama.last', JSON.stringify({ ref: d.ref, phone: f.phone })); } catch {}
        location.href = d.url;
      } catch (x) {
        err.textContent = x.message;
        btn.disabled = false; btn.textContent = 'Pay with Paystack';
      }
    });
  }

  // ---- Order status (return from Paystack, or look up an order) ----
  const STATUS = {
    pending_payment: ['Waiting for payment', 'We have not received payment for this order.'],
    paid: ['Paid', 'Payment received. We will start printing your shirts.'],
    printing: ['Printing', 'Your shirts are being printed.'],
    dispatched: ['On its way', 'Your order is with the courier.'],
    ready_for_collection: ['Ready to collect', 'Your order is ready. We will contact you to arrange collection.'],
    delivered: ['Delivered', 'Your order has been delivered. Enjoy your shirts.'],
    cancelled: ['Cancelled', 'This order was cancelled.'],
    refunded: ['Refunded', 'This order was refunded to the card or account you paid with.'],
  };
  function orderCard(o) {
    const [label, text] = STATUS[o.status] || [o.status, ''];
    const good = ['paid', 'printing', 'dispatched', 'ready_for_collection', 'delivered'].includes(o.status);
    return `
      <div class="order-card">
        <p class="muted small">Order ${esc(o.ref)}</p>
        <h2 class="h1 ${good ? 'ok' : ''}">${esc(label)}</h2>
        <p style="margin-top:8px">${esc(text)}</p>
        ${o.tracking ? `<p style="margin-top:8px">Tracking: <strong>${esc(o.tracking)}</strong></p>` : ''}
        <ul class="mini" style="margin-top:18px">${(o.items || []).map((i) => `<li><span>${i.qty} &times; ${esc(i.name)}, ${esc(i.size)}</span><span>${rand(i.unit_cents * i.qty / 100)}</span></li>`).join('')}
          <li><span>Delivery</span><span>${o.delivery === 'collect' ? 'Collect' : rand(o.delivery_cents / 100)}</span></li>
          <li class="grand"><span>Total</span><span>${rand(o.total_cents / 100)}</span></li></ul>
        <p class="muted small" style="margin-top:14px">Keep your order number. Questions? <a href="/contact.html">Contact us</a>.</p>
      </div>`;
  }
  function order() {
    const host = $('[data-order]');
    if (!host) return;
    const q = new URLSearchParams(location.search);
    let last = {};
    try { last = JSON.parse(sessionStorage.getItem('ama.last') || '{}'); } catch {}
    const lookupForm = (ref = '', msg = '') => `
      <form class="lookup" novalidate>
        <h2 class="h2">Check an order</h2>
        <label class="field"><span>Order number</span><input name="ref" value="${esc(ref)}" placeholder="AMA-1A2B3C4D" required></label>
        <label class="field"><span>Phone number used on the order</span><input name="phone" type="tel" required></label>
        <p class="note err" role="alert">${esc(msg)}</p>
        <button class="btn" type="submit">Check order</button>
      </form>`;
    const lookup = async (ref, phone) => {
      const o = await rpc('ama_order_lookup', { p_ref: ref, p_phone: phone });
      if (!o) throw new Error('No order matches that number and phone.');
      host.innerHTML = orderCard(o);
    };
    host.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      try { await lookup(f.ref, f.phone); } catch (x) { $('.note', host).textContent = x.message; }
    });
    const ref = (q.get('ref') || '').toUpperCase();
    const reference = q.get('reference') || q.get('trxref');
    if (!reference) { host.innerHTML = lookupForm(ref); return; }
    host.innerHTML = '<p class="muted">Checking your payment with Paystack&hellip;</p>';
    fetch('/api/verify?reference=' + encodeURIComponent(reference))
      .then((r) => r.json()).catch(() => ({ state: 'error' }))
      .then(async (v) => {
        if (v.state === 'paid' || v.state === 'already') {
          try { localStorage.removeItem(KEY); } catch {}
          paintCount([]);
        }
        const msg = v.state === 'paid' ? '' : v.state === 'abandoned' || v.state === 'failed'
          ? 'The payment did not go through. You were not charged. You can try again from your bag.'
          : v.state === 'amount_mismatch' ? 'Something was wrong with this payment. We will contact you.'
          : 'We could not confirm the payment yet. If you paid, it will show here within a few minutes.';
        if (last.ref === v.ref && last.phone) {
          try { await lookup(v.ref, last.phone); if (msg) host.insertAdjacentHTML('afterbegin', `<div class="notice" role="note">${esc(msg)}</div>`); return; } catch {}
        }
        host.innerHTML = (msg ? `<div class="notice" role="note">${esc(msg)}</div>` : `<div class="order-card"><p class="muted small">Order ${esc(v.ref || ref)}</p><h2 class="h1 ok">Paid</h2><p style="margin-top:8px">${STATUS.paid[1]} A receipt is on its way from Paystack.</p></div>`)
          + lookupForm(v.ref || ref);
      });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    // The grid has no listeners, so it can be drawn twice; the product page is
    // drawn once, with live prices, so its buttons are bound only once.
    paintCount(); grid();
    await loadCatalogue();
    paintCount(); grid(); product(); bag(); checkout(); order();
  });
  window.addEventListener('storage', (e) => { if (e.key === KEY) paintCount(); });
})();
