/* Ama shop admin. Signs in with the owner's UniMarkets account; every action
   is a database function that checks the signed-in email is on the Ama admin
   list, so hiding or showing things here is only convenience, not security. */
(() => {
  'use strict';
  const DB_URL = 'https://avrozsavlflppnxubagu.supabase.co';
  const DB_KEY = 'sb_publishable_rP_mG_exVd2st-PAYX_9gA_rdrWurcL';
  const SKEY = 'ama.admin.session';

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rand = (c) => 'R' + (c / 100).toLocaleString('en-ZA', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 });
  const when = (t) => t ? new Date(t).toLocaleString('en-ZA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
  const host = $('[data-admin]');

  const LABEL = {
    pending_payment: 'Waiting for payment', paid: 'Paid', printing: 'Printing', dispatched: 'Dispatched',
    ready_for_collection: 'Ready to collect', delivered: 'Delivered', cancelled: 'Cancelled', refunded: 'Refunded',
  };
  // Next steps offered per status; the database enforces the same rules.
  function nextSteps(o) {
    switch (o.status) {
      case 'pending_payment': return [['cancelled', 'Cancel order']];
      case 'paid': return [['printing', 'Start printing'], ['refunded', 'Mark refunded']];
      case 'printing': return [o.delivery === 'courier' ? ['dispatched', 'Mark dispatched'] : ['ready_for_collection', 'Ready to collect'], ['refunded', 'Mark refunded']];
      case 'dispatched': case 'ready_for_collection': return [['delivered', 'Mark delivered'], ['refunded', 'Mark refunded']];
      case 'delivered': return [['refunded', 'Mark refunded']];
      default: return [];
    }
  }

  // ---- Session ----
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem(SKEY) || 'null'); } catch {}
  const save = (s) => { session = s; try { s ? sessionStorage.setItem(SKEY, JSON.stringify(s)) : sessionStorage.removeItem(SKEY); } catch {} };

  async function auth(grant, body) {
    const r = await fetch(`${DB_URL}/auth/v1/token?grant_type=${grant}`, {
      method: 'POST', headers: { apikey: DB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error_description || d.msg || 'Sign-in failed');
    save({ access: d.access_token, refresh: d.refresh_token, exp: Date.now() + (d.expires_in - 60) * 1000, email: d.user && d.user.email });
  }

  // Google sign-in: Supabase sends the person to Google and back to this page
  // with the session in the part of the address after "#".
  function google() {
    const back = location.origin + location.pathname;
    location.href = `${DB_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(back)}`;
  }
  function fromAddress() {
    if (!location.hash || location.hash.length < 2) return '';
    const h = new URLSearchParams(location.hash.slice(1));
    history.replaceState(null, '', location.pathname + location.search);
    if (h.get('error')) return (h.get('error_description') || 'Google sign-in did not finish').replace(/\+/g, ' ');
    const access = h.get('access_token');
    if (!access) return '';
    let email = '';
    try { email = JSON.parse(atob(access.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).email || ''; } catch {}
    save({ access, refresh: h.get('refresh_token'), exp: Date.now() + ((+h.get('expires_in') || 3600) - 60) * 1000, email });
    return '';
  }
  async function signOut() {
    const s = session;
    save(null);
    if (s) {
      try {
        await fetch(`${DB_URL}/auth/v1/logout`, { method: 'POST', headers: { apikey: DB_KEY, Authorization: `Bearer ${s.access}` } });
      } catch { /* signed out on this device either way */ }
    }
    signIn();
  }

  async function rpc(name, args = {}) {
    if (!session) throw new Error('Signed out');
    if (Date.now() > session.exp) {
      try { await auth('refresh_token', { refresh_token: session.refresh }); } catch { save(null); render(); throw new Error('Please sign in again'); }
    }
    const r = await fetch(`${DB_URL}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { apikey: DB_KEY, Authorization: `Bearer ${session.access}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
    const d = await r.json().catch(() => null);
    if (r.status === 401) { save(null); render(); throw new Error('Please sign in again'); }
    if (!r.ok) throw new Error((d && d.message) === 'not allowed' ? 'This account is not an Ama admin.' : (d && d.message) || 'Something went wrong');
    return d;
  }

  // ---- Sign in ----
  function signIn(msg = '') {
    host.innerHTML = `
      <form class="lookup" data-signin novalidate>
        <h1 class="h1">Shop admin</h1>
        <p class="muted" style="margin:8px 0 16px">Sign in with your UniMarkets account.</p>
        <button class="btn ghost google" type="button" data-google>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"/></svg>
          Continue with Google</button>
        <p class="or"><span>or use your password</span></p>
        <label class="field"><span>Email</span><input name="email" type="email" autocomplete="username" required></label>
        <label class="field"><span>Password</span><input name="password" type="password" autocomplete="current-password" required></label>
        <p class="note err" role="alert">${esc(msg)}</p>
        <button class="btn" type="submit">Sign in</button>
      </form>`;
    $('[data-google]', host).addEventListener('click', google);
    $('form', host).addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      const b = $('button', e.target); b.disabled = true;
      try {
        await auth('password', { email: f.email.trim(), password: f.password });
        if (!(await rpc('ama_is_admin'))) { save(null); signIn('This account is not an Ama admin.'); return; }
        render();
      } catch (x) { b.disabled = false; $('.note', host).textContent = x.message; }
    });
  }

  // ---- Main ----
  let tab = 'orders', filter = '', search = '', ov = null;

  async function render() {
    if (!session) return signIn();
    host.innerHTML = '<p class="muted">Loading&hellip;</p>';
    try { ov = await rpc('ama_admin_overview'); } catch (x) { if (session) host.innerHTML = `<p class="note err">${esc(x.message)}</p>`; return; }
    const c = ov.counts || {};
    const open = (c.paid || 0) + (c.printing || 0);
    host.innerHTML = `
      <div class="adm-head">
        <div><h1 class="h1">Shop admin</h1><p class="muted small">${esc(session.email || '')} &middot; <button class="link-btn" data-out>Sign out</button></p></div>
        <span class="pill ${ov.settings.checkout_open ? 'ok' : ''}">${ov.settings.checkout_open ? 'Checkout open' : 'Checkout closed'}</span>
      </div>
      <div class="stats">
        <div><span class="muted small">To print</span><strong>${open}</strong></div>
        <div><span class="muted small">On the way</span><strong>${(c.dispatched || 0) + (c.ready_for_collection || 0)}</strong></div>
        <div><span class="muted small">Delivered</span><strong>${c.delivered || 0}</strong></div>
        <div><span class="muted small">Paid in total</span><strong>${rand(ov.paid_total_cents || 0)}</strong></div>
      </div>
      ${ov.problems ? `<div class="notice" role="alert"><strong>${ov.problems} payment problem${ov.problems === 1 ? '' : 's'}</strong>A payment did not match its order. <button class="link-btn" data-show-problems>Show</button></div>` : ''}
      <div class="tabs" role="tablist">
        ${[['orders', 'Orders'], ['products', 'Shirts and prices'], ['settings', 'Settings']].map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" data-tab="${k}">${l}</button>`).join('')}
      </div>
      <div data-panel></div>`;
    panel();
  }

  async function panel() {
    const p = $('[data-panel]', host);
    if (tab === 'orders') {
      p.innerHTML = `
        <div class="filters">
          <select data-filter aria-label="Status">
            <option value="">All orders</option>
            ${Object.entries(LABEL).map(([k, l]) => `<option value="${k}" ${filter === k ? 'selected' : ''}>${l}</option>`).join('')}
            <option value="problem" ${filter === 'problem' ? 'selected' : ''}>Payment problems</option>
          </select>
          <input type="search" data-search placeholder="Order number, name, phone or email" value="${esc(search)}" aria-label="Search orders">
        </div>
        <div data-list><p class="muted">Loading&hellip;</p></div>`;
      let orders;
      try { orders = await rpc('ama_admin_orders', { p_status: filter || null, p_search: search || null, p_limit: 200 }); }
      catch (x) { $('[data-list]', p).innerHTML = `<p class="note err">${esc(x.message)}</p>`; return; }
      $('[data-list]', p).innerHTML = orders.length ? `<ul class="orders">${orders.map(orderRow).join('')}</ul>` : '<p class="muted" style="padding:24px 0">No orders here yet.</p>';
    } else if (tab === 'products') {
      p.innerHTML = `
        <p class="muted small" style="margin-bottom:12px">Prices are what Paystack charges. A shirt that is off is hidden from the shop.</p>
        <ul class="orders">${ov.products.map((x) => `
          <li class="prod-row" data-prod="${esc(x.id)}">
            <div><strong>${esc(x.name)}</strong><p class="muted small">${esc(x.colour)} &middot; ${esc(x.variant)}</p></div>
            <label class="field inline"><span>Price (R)</span><input type="number" min="1" max="10000" step="1" value="${x.price_cents / 100}" data-price></label>
            <label class="check"><input type="checkbox" ${x.active ? 'checked' : ''} data-active> On sale</label>
            <button class="btn ghost" data-save-prod>Save</button>
            <p class="note" role="status"></p>
          </li>`).join('')}</ul>`;
    } else {
      const s = ov.settings;
      p.innerHTML = `
        <form class="settings" data-settings novalidate>
          <h2 class="h2">Checkout</h2>
          <label class="check"><input type="checkbox" name="open" ${s.checkout_open ? 'checked' : ''} ${s.connected ? '' : 'disabled'}> Checkout open (buyers can pay)</label>
          ${s.connected ? '' : '<p class="muted small">Connect payments below before opening checkout.</p>'}
          <label class="field inline"><span>Courier fee (R)</span><input type="number" name="courier" min="0" max="1000" step="1" value="${s.courier_cents / 100}"></label>
          <label class="check"><input type="checkbox" name="collect" ${s.collect_enabled ? 'checked' : ''}> Allow free collection</label>
          <p class="note" role="status"></p>
          <button class="btn" type="submit">Save settings</button>
        </form>
        <div class="settings">
          <h2 class="h2">Payment connection</h2>
          <p class="muted small">${s.connected ? 'Connected. Making a new key disconnects the old one until you paste the new key into Vercel.' : 'Not connected.'}</p>
          <ol class="steps small">
            <li>Press <strong>Make connection key</strong> and copy the key. It is shown once.</li>
            <li>In Vercel, open the shop project, Settings, Environment Variables. Add <code>AMA_CONFIRM_SECRET</code> with the key, and <code>PAYSTACK_SECRET_KEY</code> with your Paystack secret key (start with the test key).</li>
            <li>Redeploy the shop, then in Paystack set the webhook URL to <code>${esc(location.origin)}/api/paystack-webhook</code>.</li>
          </ol>
          <button class="btn ghost" data-key>Make connection key</button>
          <div data-key-out></div>
        </div>`;
    }
  }

  function orderRow(o) {
    const items = o.items.map((i) => `${i.qty} &times; ${esc(i.name)} (${esc(i.size)})`).join(', ');
    const addr = o.delivery === 'courier' ? `${esc(o.address)}, ${esc(o.city)}, ${esc(o.postal_code)}` : 'Collect';
    return `
      <li class="order-row" data-ref="${esc(o.ref)}">
        <div class="or-top">
          <div><strong>${esc(o.ref)}</strong> <span class="pill ${['paid', 'printing', 'dispatched', 'ready_for_collection', 'delivered'].includes(o.status) ? 'ok' : ''}">${LABEL[o.status] || esc(o.status)}</span>
            <p class="muted small">${when(o.created_at)}${o.paid_at ? ' &middot; paid ' + when(o.paid_at) : ''}</p></div>
          <strong>${rand(o.total_cents)}</strong>
        </div>
        ${o.payment_problem ? `<p class="note err">Payment problem: ${esc(o.payment_problem)}</p>` : ''}
        <p>${items}</p>
        <p class="small">${esc(o.name)} &middot; <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a> &middot; <a href="mailto:${esc(o.email)}">${esc(o.email)}</a></p>
        <p class="small muted">${addr}${o.tracking ? ' &middot; Tracking ' + esc(o.tracking) : ''}${o.note ? ' &middot; Note: ' + esc(o.note) : ''}</p>
        ${nextSteps(o).length ? `<div class="or-actions">
          ${o.delivery === 'courier' && ['printing'].includes(o.status) ? '<input data-tracking placeholder="Tracking number (optional)" aria-label="Tracking number">' : ''}
          ${nextSteps(o).map(([s, l]) => `<button class="btn ${s === 'refunded' || s === 'cancelled' ? 'ghost' : ''}" data-step="${s}">${l}</button>`).join('')}
        </div>` : ''}
        <p class="note" role="status"></p>
      </li>`;
  }

  // ---- Events ----
  let searchTimer;
  host.addEventListener('click', async (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.hasAttribute('data-out')) { signOut(); return; }
    if (t.dataset.tab) { tab = t.dataset.tab; render(); return; }
    if (t.hasAttribute('data-show-problems')) { tab = 'orders'; filter = 'problem'; render(); return; }
    if (t.dataset.step) {
      const row = t.closest('[data-ref]');
      const step = t.dataset.step;
      if (step === 'refunded' && !confirm('Refund the buyer in Paystack first (Transactions, Refund). Then mark it refunded here. Continue?')) return;
      if (step === 'cancelled' && !confirm('Cancel this unpaid order?')) return;
      const tr = $('[data-tracking]', row);
      t.disabled = true;
      try {
        const o = await rpc('ama_admin_set_status', { p_ref: row.dataset.ref, p_status: step, p_tracking: tr ? tr.value : null, p_note: null });
        row.outerHTML = orderRow(o);
      } catch (x) { t.disabled = false; $('.note', row).className = 'note err'; $('.note', row).textContent = x.message; }
      return;
    }
    if (t.hasAttribute('data-save-prod')) {
      const row = t.closest('[data-prod]');
      const note = $('.note', row);
      t.disabled = true;
      try {
        ov = await rpc('ama_admin_set_product', { p_id: row.dataset.prod, p_price_cents: Math.round(+$('[data-price]', row).value * 100), p_active: $('[data-active]', row).checked });
        note.className = 'note ok'; note.textContent = 'Saved';
      } catch (x) { note.className = 'note err'; note.textContent = x.message; }
      t.disabled = false;
      return;
    }
    if (t.hasAttribute('data-key')) {
      if (ov.settings.connected && !confirm('Make a new key? Payments stop being confirmed until you put the new key in Vercel.')) return;
      t.disabled = true;
      try {
        const k = await rpc('ama_admin_new_connection_key');
        $('[data-key-out]', host).innerHTML = `
          <label class="field"><span>Connection key (copy it now)</span><input readonly value="${esc(k)}" data-keyval></label>
          <button class="btn ghost" data-copy>Copy</button>`;
        ov.settings.connected = true;
      } catch (x) { $('[data-key-out]', host).innerHTML = `<p class="note err">${esc(x.message)}</p>`; }
      t.disabled = false;
      return;
    }
    if (t.hasAttribute('data-copy')) {
      const i = $('[data-keyval]', host); i.select();
      try { await navigator.clipboard.writeText(i.value); t.textContent = 'Copied'; } catch { t.textContent = 'Select and copy'; }
    }
  });
  host.addEventListener('change', (e) => {
    if (e.target.matches('[data-filter]')) { filter = e.target.value; panel(); }
  });
  host.addEventListener('input', (e) => {
    if (!e.target.matches('[data-search]')) return;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(async () => {
      search = e.target.value.trim();
      const pos = e.target.selectionStart;
      await panel();
      const s = $('[data-search]', host); if (s) { s.focus(); s.setSelectionRange(pos, pos); }
    }, 350);
  });
  host.addEventListener('submit', async (e) => {
    if (!e.target.matches('[data-settings]')) return;
    e.preventDefault();
    const f = e.target, note = $('.note', f);
    try {
      ov = await rpc('ama_admin_set_settings', { p_checkout_open: f.open.checked, p_courier_cents: Math.round(+f.courier.value * 100), p_collect_enabled: f.collect.checked });
      note.className = 'note ok'; note.textContent = 'Saved';
      $('.pill', host).className = 'pill ' + (ov.settings.checkout_open ? 'ok' : '');
      $('.pill', host).textContent = ov.settings.checkout_open ? 'Checkout open' : 'Checkout closed';
    } catch (x) { note.className = 'note err'; note.textContent = x.message; }
  });

  document.addEventListener('DOMContentLoaded', async () => {
    const problem = fromAddress();
    if (problem) { save(null); return signIn(problem); }
    if (session) {
      try {
        if (!(await rpc('ama_is_admin'))) { save(null); return signIn('This Google account is not an Ama admin. Use the account that is on the admin list.'); }
      } catch (x) { if (!session) return signIn(x.message); }
    }
    render();
  });
})();
