/* Bopedi Bapedi Technical High School: site behaviour. All content lives in content.js */
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S = window.SITE || {}, P = window.PHOTOS || {}, ALT = window.ALT || {};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), {threshold: .12, rootMargin: '0px 0px -40px 0px'})
  : null;
const observe = () => $$('.rv:not(.in),.reveal-img:not(.in)').forEach(el => io && !reduce ? io.observe(el) : el.classList.add('in'));

/* ---------- Loader: short emblem reveal, first visit of a session only ---------- */
const loader = $('.loader');
if (loader) {
  let seen = false;
  try { seen = sessionStorage.getItem('bb-seen') === '1'; sessionStorage.setItem('bb-seen', '1'); } catch {}
  if (seen || reduce) loader.remove();
  else {
    const hide = () => { loader.classList.add('done'); setTimeout(() => loader.remove(), 600); };
    addEventListener('load', () => setTimeout(hide, 350));
    setTimeout(hide, 1800); // never hold the page on slow connections
  }
}

/* ---------- Photos ---------- */
const PH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.2"/></g></svg>';
const srcOf = k => (P[k] !== undefined ? P[k] : k) || '';
function photoBox(key, label = '', cls = '', alt = '') {
  const src = srcOf(key), ok = src && /[./]/.test(src);
  return `<div class="photo${ok ? '' : ' ph'} ${cls}">${ok
    ? `<img src="${esc(src)}" alt="${esc(alt || ALT[src] || label)}" loading="lazy" decoding="async">`
    : `<span class="phl">${PH_ICON}${esc(label || 'Photograph coming soon')}</span>`}</div>`;
}
$$('[data-photo]').forEach(el => {
  const k = el.dataset.photo, src = srcOf(k), ok = src && /[./]/.test(src);
  el.classList.add('photo'); if (!ok) el.classList.add('ph');
  el.innerHTML = ok
    ? `<img src="${esc(src)}" alt="${esc(el.dataset.alt ?? ALT[src] ?? '')}" ${el.dataset.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
    : `<span class="phl">${PH_ICON}${esc(el.dataset.label || 'Photograph coming soon')}</span>`;
});

/* ---------- Site details ---------- */
$$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
if (S.officeHours) $$('[data-hours]').forEach(e => e.textContent = S.officeHours);
if (S.whatsapp) {
  const a = document.createElement('a');
  a.className = 'wa'; a.href = 'https://wa.me/' + S.whatsapp; a.target = '_blank'; a.rel = 'noopener';
  a.setAttribute('aria-label', 'Chat with the school on WhatsApp');
  a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  document.body.appendChild(a);
}

/* ---------- Floating navigation ---------- */
const shell = $('.nav-shell');
const onScroll = () => shell && shell.classList.toggle('scrolled', scrollY > 24);
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const burger = $('#burger'), mnav = $('#mnav');
function setMenu(open) {
  if (open && shell) document.documentElement.style.setProperty('--mtop', Math.max(0, shell.getBoundingClientRect().bottom) + 'px');
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mnav.setAttribute('aria-hidden', !open);
  $$('a.m', mnav).forEach((a, i) => a.style.transitionDelay = open ? (60 + i * 40) + 'ms' : '0ms');
  if (open) $('a', mnav)?.focus({preventScroll: true});
}
if (burger && mnav) {
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('a', mnav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); burger.focus(); } });
  addEventListener('resize', () => { if (innerWidth >= 1200) setMenu(false); });
}

/* ---------- Programmes ---------- */
const PR = window.PROGRAMMES || [];
const subjList = arr => `<ul class="subj">${arr.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
const progCard = (p, href) => `<a class="card rv" href="${href}">${photoBox(p.photo, p.title)}<div class="body"><span class="kind">Subject area</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>${subjList(p.subjects)}<span class="link">Learn more</span></div></a>`;
$$('[data-programmes]').forEach(el => el.innerHTML = PR.map(p => progCard(p, `academics.html#${esc(p.id)}`)).join(''));
const progFull = $('#prog-full');
if (progFull) progFull.innerHTML = PR.map((p, i) => `
  <section class="split" id="${esc(p.id)}" style="margin-bottom:clamp(64px,8vw,110px)">
    <div class="rv" style="order:${i % 2 ? 2 : 0}">${photoBox(p.photo, p.title, 'reveal-img').replace('class="photo', 'style="aspect-ratio:4/3;border-radius:20px" class="photo')}</div>
    <div class="rv"><p class="label">Subject area ${i + 1}</p><h2>${esc(p.title)}</h2><p class="lede">${esc(p.text)}</p><h4>Subjects</h4>${subjList(p.subjects)}${p.careers ? `<p class="careers"><b>Possible pathways:</b> ${esc(p.careers)}</p>` : ''}</div>
  </section>`).join('');
$$('[data-core]').forEach(el => el.innerHTML = (window.CORE_SUBJECTS || []).map(s => `<li>${esc(s)}</li>`).join(''));

/* ---------- Departments (subject areas) ---------- */
const depts = $('#depts');
if (depts) depts.innerHTML = (window.DEPARTMENTS || []).map(d =>
  `<a class="ntile rv" href="contact.html"><div><h3>${esc(d.name)}</h3><p>${esc(d.subjects)}</p></div><span class="go" aria-hidden="true">→</span></a>`).join('');

/* ---------- Facilities: only confirmed facilities are shown publicly ---------- */
const FA = (window.FACILITIES || []).filter(f => f.confirmed);
$$('[data-facilities]').forEach(el => el.innerHTML = FA.map(f =>
  `<article class="card rv">${photoBox(f.photo, f.title)}<div class="body"><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div></article>`).join(''));

/* ---------- Values (only if the school has supplied them) ---------- */
$$('[data-values]').forEach(el => {
  const v = window.VALUES || [];
  if (v.length) el.innerHTML = `<ul class="subj">${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  else el.closest('[data-values-wrap]')?.remove();
});

/* ---------- Documents ---------- */
$$('[data-docs]').forEach(el => el.innerHTML = (window.DOCUMENTS || []).map(d =>
  `<li><div><b>${esc(d.title)}</b><span>${esc(d.note)}</span></div>${d.file
    ? `<a class="dl" href="${esc(d.file)}" download>Download PDF</a>`
    : `<span class="na">Available at the<br>school office</span>`}</li>`).join(''));

/* ---------- News ---------- */
const fmtDate = d => {
  if (!d) return '';
  const dt = new Date(d + 'T00:00:00');
  return isNaN(dt) ? esc(d) : dt.toLocaleDateString('en-ZA', {day: 'numeric', month: 'long', year: 'numeric'});
};
const NEWS = (window.NEWS || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
const story = (n, cls = '') => `<a class="story ${cls} rv" href="article.html#${esc(n.id)}">${photoBox(n.photo, n.category)}<div><div class="meta"><span class="cat">${esc(n.category)}</span>${n.date ? `<time datetime="${esc(n.date)}">${fmtDate(n.date)}</time>` : ''}</div><h3>${esc(n.title)}</h3><p>${esc(n.intro)}</p><span class="link">Read more</span></div></a>`;
const emptyNews = () => `<div class="empty-news glass-light rv"><div><h3>News and announcements</h3><p>Official school news will be published here. For the latest updates, follow the school on Facebook or contact the office.</p></div><div class="acts"><a class="btn" href="${esc(S.facebook)}" target="_blank" rel="noopener">Follow on Facebook</a><a class="btn btn-line" href="contact.html">Contact the office</a></div></div>`;
const newsHome = $('#news-home');
if (newsHome) {
  if (!NEWS.length) newsHome.innerHTML = emptyNews();
  else { const [f, ...r] = NEWS; newsHome.innerHTML = `<div class="news-mag">${story(f, 'lead')}<div class="side">${r.slice(0, 3).map(n => story(n)).join('')}</div></div>`; }
}
const idx = $('#news-index');
if (idx) {
  if (!NEWS.length) { $('#news-tools')?.remove(); idx.outerHTML = emptyNews(); }
  else {
    const cats = ['All', ...new Set(NEWS.map(n => n.category))];
    const chips = $('#news-cats'), q = $('#news-q'), count = $('#news-count');
    let cat = 'All';
    chips.innerHTML = cats.map(c => `<button class="chip" type="button" aria-pressed="${c === 'All'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
    const draw = () => {
      const t = q.value.trim().toLowerCase();
      const list = NEWS.filter(n => (cat === 'All' || n.category === cat) && (!t || [n.title, n.intro, n.category, ...(n.body || [])].join(' ').toLowerCase().includes(t)));
      idx.innerHTML = list.length ? list.map(n => story(n)).join('') : '<p class="pending" style="grid-column:1/-1">No articles match your search.</p>';
      count.textContent = `${list.length} article${list.length === 1 ? '' : 's'}`;
      observe();
    };
    chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.c; $$('.chip', chips).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    q.addEventListener('input', draw); draw();
  }
}
const art = $('#article');
if (art) {
  const render = () => {
    const id = decodeURIComponent(location.hash.slice(1)), i = NEWS.findIndex(n => n.id === id), n = NEWS[i];
    if (!n) {
      $('#art-title').textContent = 'Article not found';
      art.innerHTML = `<div class="pending" style="text-align:center;padding:40px">This article may have moved or is no longer available.<p style="margin:20px 0 0"><a class="btn btn-navy" href="news.html">Back to news</a></p></div>`;
      document.title = 'Article not found | Bopedi Bapedi Technical High School'; return;
    }
    $('#art-title').textContent = n.title; $('#art-crumb').textContent = n.title;
    $('#art-meta').innerHTML = `<span style="color:var(--gold)">${esc(n.category)}</span>${n.date ? ' · ' + fmtDate(n.date) : ''}`;
    document.title = n.title + ' | Bopedi Bapedi Technical High School';
    const prev = NEWS[i + 1], next = NEWS[i - 1];
    art.innerHTML = photoBox(n.photo, n.category) + `<p class="lede" style="color:var(--ink)">${esc(n.intro)}</p>` + (n.body || []).map(p => `<p>${esc(p)}</p>`).join('') +
      `<p style="margin-top:30px"><button class="btn btn-line" type="button" id="copy-link">Copy link</button> <span id="copy-msg" class="small muted" role="status"></span></p>` +
      `<nav class="art-nav" aria-label="More articles">${prev ? `<a href="article.html#${esc(prev.id)}"><small>← Older</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="article.html#${esc(next.id)}" style="text-align:right"><small>Newer →</small>${esc(next.title)}</a>` : ''}</nav>`;
    $('#copy-link').addEventListener('click', async () => { try { await navigator.clipboard.writeText(location.href); $('#copy-msg').textContent = 'Link copied.'; } catch { $('#copy-msg').textContent = location.href; } });
    scrollTo(0, 0);
  };
  addEventListener('hashchange', render); render();
}

/* ---------- Gallery mosaic + frosted lightbox (home + gallery page) ---------- */
const G = window.GALLERY || [], GC = window.GALLERY_CATS || {};
const lb = $('#lb');
let cur = 0, pool = [], lastFocus = null;
const shapes = [''];
function showLb(i) {
  cur = i; const g = G[i];
  $('#lb-photo').innerHTML = `<img src="${esc(g.src)}" alt="${esc(g.alt || g.caption)}">`;
  $('#lb-cap').textContent = g.caption;
}
function openLb(i, list) {
  if (!lb) return; pool = list; lastFocus = document.activeElement; showLb(i);
  lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('.x', lb).focus();
}
function closeLb() { if (!lb?.classList.contains('open')) return; lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; lastFocus?.focus(); }
const stepLb = d => { const p = pool.indexOf(cur); showLb(pool[(p + d + pool.length) % pool.length]); };
if (lb) {
  $('.x', lb).addEventListener('click', closeLb);
  $('#lb-prev').addEventListener('click', () => stepLb(-1));
  $('#lb-next').addEventListener('click', () => stepLb(1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') stepLb(1); if (e.key === 'ArrowLeft') stepLb(-1);
    if (e.key === 'Tab') { const f = $$('button', lb); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } } });
}
$$('[data-gallery]').forEach(grid => {
  const limit = +grid.dataset.gallery || G.length;
  const items = G.map((g, i) => ({...g, i})).slice(0, limit);
  grid.innerHTML = items.map((g, n) => `<button type="button" class="tile ${shapes[n % shapes.length]}" data-i="${g.i}" data-cat="${esc(g.cat)}" aria-label="View photo: ${esc(g.caption)}">${photoBox(g.src, g.caption, '', g.alt)}<span class="cap"><small>${esc(GC[g.cat] || '')}</small><b>${esc(g.caption)}</b></span></button>`).join('');
  const visible = () => $$('.tile:not(.hide)', grid).map(b => +b.dataset.i);
  grid.addEventListener('click', e => { const b = e.target.closest('.tile'); if (b) openLb(+b.dataset.i, visible()); });
  const chips = grid.previousElementSibling?.classList.contains('chips') ? grid.previousElementSibling : null;
  if (chips) {
    const used = [...new Set(items.map(g => g.cat))];
    chips.innerHTML = `<button class="chip" type="button" aria-pressed="true" data-c="all">All</button>` + used.map(c => `<button class="chip" type="button" aria-pressed="false" data-c="${esc(c)}">${esc(GC[c] || c)}</button>`).join('');
    chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('.chip', chips).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.tile', grid).forEach(t => t.classList.toggle('hide', b.dataset.c !== 'all' && t.dataset.cat !== b.dataset.c)); });
  }
});

/* ---------- Contact form with validation ---------- */
const form = $('#contact-form');
if (form) {
  if (location.hash === '#alumni') { form.topic.value = 'Alumni'; }
  const status = $('#form-status');
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your full name.',
    email: v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.',
    phone: v => !v.trim() || /^[+\d][\d\s()-]{8,}$/.test(v.trim()) || 'Please enter a valid phone number.',
    message: v => v.trim().length >= 10 || 'Please write a message of at least 10 characters.'
  };
  const check = el => {
    const r = rules[el.name]; if (!r) return true;
    const res = r(el.value), f = el.closest('.field');
    f.classList.toggle('err', res !== true); $('.msg', f).textContent = res === true ? '' : res;
    el.setAttribute('aria-invalid', res !== true); return res === true;
  };
  $$('input,textarea', form).forEach(el => el.addEventListener('blur', () => check(el)));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.website.value) return; // honeypot
    let ok = $$('input,textarea', form).map(check).every(Boolean);
    if (!form.email.value.trim() && !form.phone.value.trim()) { const f = form.phone.closest('.field'); f.classList.add('err'); $('.msg', f).textContent = 'Please give a phone number or an email address so the school can reply.'; ok = false; }
    form.consent.closest('.check').style.color = form.consent.checked ? '' : '#B42318';
    if (!form.consent.checked) ok = false;
    if (!ok) { status.className = 'status show bad'; status.textContent = 'Please correct the highlighted fields.'; $('.err input,.err textarea', form)?.focus(); return; }
    const data = {name: form.name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(), topic: form.topic.value, message: form.message.value.trim()};
    const btn = $('button[type=submit]', form); btn.disabled = true; btn.textContent = 'Sending…';
    if (S.formEndpoint) {
      try {
        const r = await fetch(S.formEndpoint, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(data)});
        if (!r.ok) throw new Error();
        status.className = 'status show'; status.innerHTML = '<b>Thank you.</b> Your message has been sent to the school office.'; form.reset();
      } catch { status.className = 'status show bad'; status.innerHTML = `Your message could not be sent. Please call ${esc(S.phone)} or email ${esc(S.email)}.`; }
    } else {
      const href = `mailto:${S.email}?subject=${encodeURIComponent('Website enquiry: ' + data.topic)}&body=${encodeURIComponent(`Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nTopic: ${data.topic}\n\n${data.message}`)}`;
      status.className = 'status show';
      status.innerHTML = `<b>Your message is ready.</b> It has not been sent yet. <a href="${esc(href)}">Open it in your email app</a> to send it to <b>${esc(S.email)}</b>, or call the school on <b>${esc(S.phone)}</b>.`;
    }
    btn.disabled = false; btn.textContent = 'Send message';
  });
}

observe();
}
