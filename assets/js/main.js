/* Bopedi Bapedi Technical High School: site behaviour. Content lives in content.js */
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S = window.SITE || {}, P = window.PHOTOS || {};
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), {threshold: .12, rootMargin: '0px 0px -40px 0px'}) : null;

/* ---------- Photos: real image if supplied, otherwise a labelled placeholder ---------- */
function photoHTML(keyOrSrc, label, alt) {
  const src = (P[keyOrSrc] !== undefined ? P[keyOrSrc] : keyOrSrc) || '';
  if (src && /[./]/.test(src)) return `<img src="${esc(src)}" alt="${esc(alt || label || '')}" loading="lazy" decoding="async">`;
  return `<span class="phl">${esc(label || 'Photograph')}<span>Photo to be supplied</span></span>`;
}
function photoBox(keyOrSrc, label, cls = '', alt = '') {
  const src = (P[keyOrSrc] !== undefined ? P[keyOrSrc] : keyOrSrc) || '';
  const ph = !(src && /[./]/.test(src));
  return `<div class="photo${ph ? ' ph' : ''} ${cls}">${photoHTML(keyOrSrc, label, alt)}</div>`;
}
$$('[data-photo]').forEach(el => {
  const k = el.dataset.photo, src = P[k] || '';
  el.classList.add('photo');
  if (!src) el.classList.add('ph');
  el.innerHTML = photoHTML(k, el.dataset.label, el.dataset.alt);
});

/* ---------- Emblem + site details ---------- */
if (S.emblem) $$('img.emblem').forEach(i => { i.src = S.emblem; });
$$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
if (S.officeHours) $$('[data-hours]').forEach(e => { e.textContent = S.officeHours; e.classList.remove('tbc'); });
if (S.whatsapp) {
  const a = document.createElement('a');
  a.className = 'wa'; a.href = 'https://wa.me/' + S.whatsapp; a.target = '_blank'; a.rel = 'noopener';
  a.setAttribute('aria-label', 'Chat with the school on WhatsApp');
  a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  document.body.appendChild(a);
}

/* ---------- Header + mobile navigation ---------- */
const header = $('.header');
addEventListener('scroll', () => header && header.classList.toggle('scrolled', scrollY > 8), {passive: true});
const mnav = $('#mnav'), burger = $('#burger');
function setMenu(open) {
  if (!mnav) return;
  mnav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) $('.close', mnav).focus(); else burger.focus({preventScroll: true});
}
burger && burger.addEventListener('click', () => setMenu(true));
mnav && $('.close', mnav).addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && mnav && mnav.classList.contains('open')) setMenu(false); });

/* ---------- Helpers ---------- */
const fmtDate = d => {
  if (!d) return 'Date to be added';
  const dt = new Date(d + 'T00:00:00');
  return isNaN(dt) ? esc(d) : dt.toLocaleDateString('en-ZA', {day: 'numeric', month: 'long', year: 'numeric'});
};
const NEWS = (window.NEWS || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
const sampleNote = n => n.sample ? '<p class="sample">Sample article: replace with official school news.</p>' : '';
const newsCard = n => `<article class="card-n rv"><a href="article.html#${esc(n.id)}">${photoBox(n.photo, n.category + ' photograph')}<div class="meta"><span class="cat">${esc(n.category)}</span><time>${fmtDate(n.date)}</time></div><h3>${esc(n.title)}</h3><p>${esc(n.intro)}</p></a>${sampleNote(n)}</article>`;

/* ---------- Home: programmes ---------- */
const PR = window.PROGRAMMES || [];
const subjList = arr => `<ul class="subj">${arr.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
const progHome = $('#prog-home');
if (progHome && PR.length) {
  const [f, ...rest] = PR;
  progHome.innerHTML =
    `<article class="prog-feature rv">${photoBox(f.photo, f.title)}<div class="txt"><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p>${subjList(f.subjects)}<a class="link" href="academics.html#${esc(f.id)}">Learn more</a></div></article>` +
    `<div class="prog-row">${rest.map(p => `<article class="prog rv">${photoBox(p.photo, p.title)}<div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>${subjList(p.subjects)}<a class="link" href="academics.html#${esc(p.id)}">Learn more</a></div></article>`).join('')}</div>`;
}

/* ---------- Academics page ---------- */
const progFull = $('#prog-full');
if (progFull) progFull.innerHTML = PR.map((p, i) =>
  `<section class="split ${i % 2 ? 'rev' : ''} rv" id="${esc(p.id)}" style="margin-bottom:clamp(56px,7vw,96px)">
    ${i % 2 ? '' : photoBox(p.photo, p.title, '', p.title).replace('class="photo', 'style="aspect-ratio:4/3" class="photo')}
    <div><p class="kicker">Programme ${i + 1}</p><h2>${esc(p.title)}</h2><p class="lede">${esc(p.text)}</p><h4>Subjects</h4>${subjList(p.subjects)}<p class="small muted">Subjects as publicly listed. <span class="tbc">School to confirm stream combinations and entry requirements.</span></p></div>
    ${i % 2 ? photoBox(p.photo, p.title, '', p.title).replace('class="photo', 'style="aspect-ratio:4/3" class="photo') : ''}
  </section>`).join('');
$$('[data-core]').forEach(el => el.innerHTML = (window.CORE_SUBJECTS || []).map(s => `<li>${esc(s)}</li>`).join(''));

/* ---------- Departments ---------- */
const depts = $('#depts');
if (depts) depts.innerHTML = (window.DEPARTMENTS || []).map(d =>
  `<div class="row rv"><h3>${esc(d.name)}</h3><p>${esc(d.subjects)}<br><span class="small">Head of Department: <span class="tbc">to be supplied</span></span></p><a class="link" href="contact.html">Enquire</a></div>`).join('');

/* ---------- Facilities ---------- */
const FA = window.FACILITIES || [];
const tile = (f, i) => `<article class="tile ${i === 0 ? 'feat' : ''} rv">${photoBox(f.photo, f.title)}${f.confirmed ? '' : '<span class="flag">Awaiting confirmation</span>'}<div class="cap"><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div></article>`;
$$('[data-facilities]').forEach(el => el.innerHTML = FA.slice(0, el.dataset.facilities === 'home' ? 5 : FA.length).map(tile).join(''));

/* ---------- Values ---------- */
$$('[data-values]').forEach(el => el.innerHTML = (window.VALUES || []).map(v => `<span>${esc(v)}</span>`).join(''));

/* ---------- Home: news ---------- */
const newsHome = $('#news-home');
if (newsHome) {
  if (!NEWS.length) newsHome.innerHTML = '<p class="empty">News will appear here soon.</p>';
  else {
    const [f, ...rest] = NEWS;
    newsHome.innerHTML =
      `<article class="n-feat rv"><a href="article.html#${esc(f.id)}">${photoBox(f.photo, f.category + ' photograph')}<div class="meta"><span class="cat">${esc(f.category)}</span><time>${fmtDate(f.date)}</time></div><h3>${esc(f.title)}</h3><p class="muted">${esc(f.intro)}</p><span class="link">Read article</span></a>${sampleNote(f)}</article>` +
      `<ul class="n-list rv">${rest.slice(0, 3).map(n => `<li><a href="article.html#${esc(n.id)}">${photoBox(n.photo, n.category)}<div><div class="meta"><span class="cat">${esc(n.category)}</span><time>${fmtDate(n.date)}</time></div><h3>${esc(n.title)}</h3></div></a></li>`).join('')}</ul>`;
  }
}

/* ---------- School life scroller ---------- */
const life = $('#life');
if (life) {
  life.innerHTML = (window.LIFE || []).map(l => `<article>${photoBox(l.photo, l.title)}<h3>${esc(l.title)}</h3><p>${esc(l.text)}</p></article>`).join('');
  const step = d => life.scrollBy({left: d * (life.firstElementChild?.offsetWidth + 16 || 320), behavior: 'smooth'});
  $('#life-prev')?.addEventListener('click', () => step(-1));
  $('#life-next')?.addEventListener('click', () => step(1));
  life.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
}

/* ---------- Highlights (only verified values are shown) ---------- */
$$('[data-highlights]').forEach(el => el.innerHTML = (window.HIGHLIGHTS || []).map(h =>
  `<div><b>${h.value == null ? '—' : esc(h.value)}</b><span>${esc(h.label)}${h.year ? ' · ' + esc(h.year) : ''}</span>${h.value == null ? '<small>Verified figure to be supplied by the school</small>' : ''}</div>`).join(''));

/* ---------- Documents ---------- */
$$('[data-docs]').forEach(el => el.innerHTML = (window.DOCUMENTS || []).map(d =>
  `<li><div><b>${esc(d.title)}</b><span>${esc(d.note)}</span></div>${d.file
    ? `<a class="dl" href="${esc(d.file)}" download>Download PDF</a>`
    : `<span class="dl na" title="Not yet uploaded">From school office</span>`}</li>`).join(''));

/* ---------- News index: search + filter ---------- */
const idx = $('#news-index');
if (idx) {
  const cats = ['All', ...new Set(NEWS.map(n => n.category))];
  const chips = $('#news-cats'), q = $('#news-q'), count = $('#news-count');
  let cat = 'All';
  chips.innerHTML = cats.map(c => `<button class="chip" type="button" aria-pressed="${c === 'All'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  const draw = () => {
    const term = q.value.trim().toLowerCase();
    const list = NEWS.filter(n => (cat === 'All' || n.category === cat) && (!term || (n.title + ' ' + n.intro + ' ' + n.category + ' ' + n.body.join(' ')).toLowerCase().includes(term)));
    idx.innerHTML = list.length ? list.map(newsCard).join('') : '<p class="empty" style="grid-column:1/-1">No articles match your search.</p>';
    count.textContent = `${list.length} article${list.length === 1 ? '' : 's'}`;
    observeAll();
  };
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.c; $$('.chip', chips).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  q.addEventListener('input', draw);
  draw();
}

/* ---------- Single article (article.html#id) ---------- */
const art = $('#article');
if (art) {
  const render = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const i = NEWS.findIndex(n => n.id === id);
    const n = NEWS[i];
    if (!n) {
      art.innerHTML = `<div class="empty"><h2>Article not found</h2><p>The article may have been moved or removed.</p><a class="btn btn-navy" href="news.html">Back to all news</a></div>`;
      $('#art-title').textContent = 'Article not found';
      document.title = 'Article not found | Bopedi Bapedi Technical High School';
      return;
    }
    $('#art-title').textContent = n.title;
    $('#art-crumb').textContent = n.title;
    $('#art-meta').innerHTML = `<span class="cat" style="color:var(--gold)">${esc(n.category)}</span> · <time>${fmtDate(n.date)}</time>`;
    document.title = n.title + ' | Bopedi Bapedi Technical High School';
    const prev = NEWS[i + 1], next = NEWS[i - 1];
    art.innerHTML = photoBox(n.photo, n.category + ' photograph') + `<p class="lede" style="color:var(--ink)">${esc(n.intro)}</p>` + n.body.map(p => `<p>${esc(p)}</p>`).join('') + sampleNote(n) +
      `<p style="margin-top:30px"><button class="btn btn-line" type="button" id="copy-link">Copy link to this article</button> <span id="copy-msg" class="small muted" role="status"></span></p>` +
      `<nav class="art-nav" aria-label="More articles">${prev ? `<a href="article.html#${esc(prev.id)}"><small>← Older</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="article.html#${esc(next.id)}" style="text-align:right"><small>Newer →</small>${esc(next.title)}</a>` : ''}</nav>`;
    $('#copy-link').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(location.href); $('#copy-msg').textContent = 'Link copied.'; }
      catch { $('#copy-msg').textContent = location.href; }
    });
    scrollTo(0, 0);
  };
  addEventListener('hashchange', render);
  render();
}

/* ---------- Gallery + lightbox ---------- */
const gal = $('#gallery');
if (gal) {
  const G = window.GALLERY || [];
  gal.innerHTML = G.map((g, i) => `<button type="button" data-i="${i}" data-cat="${esc(g.cat)}" aria-label="View ${esc(g.caption)}">${photoBox(g.src, g.caption)}<span class="gc">${esc(g.caption)}</span></button>`).join('');
  const chips = $('#gal-cats');
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('.chip', chips).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('button', gal).forEach(el => el.classList.toggle('hide', b.dataset.c !== 'all' && el.dataset.cat !== b.dataset.c)); });
  const lb = $('#lb'); let cur = 0, last = null;
  const vis = () => $$('button:not(.hide)', gal).map(b => +b.dataset.i);
  const show = i => { cur = i; const g = G[i]; $('#lb-photo').outerHTML = photoBox(g.src, g.caption).replace('class="photo', 'id="lb-photo" class="photo'); $('#lb-cap').textContent = g.caption; };
  const open = i => { last = document.activeElement; show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('#lb-close').focus(); };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; last && last.focus(); };
  const move = d => { const v = vis(); show(v[(v.indexOf(cur) + d + v.length) % v.length]); };
  gal.addEventListener('click', e => { const b = e.target.closest('button'); if (b) open(+b.dataset.i); });
  $('#lb-close').addEventListener('click', close);
  $('#lb-prev').addEventListener('click', () => move(-1));
  $('#lb-next').addEventListener('click', () => move(1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); });
}

/* ---------- Contact form with validation ---------- */
const form = $('#contact-form');
if (form) {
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
    f.classList.toggle('err', res !== true);
    $('.msg', f).textContent = res === true ? '' : res;
    el.setAttribute('aria-invalid', res !== true);
    return res === true;
  };
  $$('input,textarea', form).forEach(el => el.addEventListener('blur', () => check(el)));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.website.value) return; // honeypot
    let ok = $$('input,textarea', form).map(check).every(Boolean);
    if (!form.email.value.trim() && !form.phone.value.trim()) {
      const f = form.phone.closest('.field'); f.classList.add('err'); $('.msg', f).textContent = 'Please give a phone number or an email address so the school can reply.'; ok = false;
    }
    const consent = form.consent;
    consent.closest('.check').style.color = consent.checked ? '' : '#B42318';
    if (!consent.checked) ok = false;
    if (!ok) { status.className = 'status show bad'; status.textContent = 'Please correct the highlighted fields.'; $('.err input,.err textarea', form)?.focus(); return; }
    const data = {name: form.name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(), topic: form.topic.value, message: form.message.value.trim()};
    const btn = $('button[type=submit]', form); btn.disabled = true; btn.textContent = 'Sending…';
    if (S.formEndpoint) {
      try {
        const r = await fetch(S.formEndpoint, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(data)});
        if (!r.ok) throw new Error();
        status.className = 'status show'; status.innerHTML = '<b>Thank you.</b> Your message has been sent to the school office.'; form.reset();
      } catch {
        status.className = 'status show bad'; status.innerHTML = `Your message could not be sent. Please call ${esc(S.phone)} or email ${esc(S.email)}.`;
      }
    } else {
      const body = `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nTopic: ${data.topic}\n\n${data.message}`;
      const href = `mailto:${S.email}?subject=${encodeURIComponent('Website enquiry: ' + data.topic)}&body=${encodeURIComponent(body)}`;
      status.className = 'status show';
      status.innerHTML = `<b>Your message is ready.</b> It has not been sent yet. <a href="${esc(href)}">Open it in your email app</a> to send it to <b>${esc(S.email)}</b>, or call the school on <b>${esc(S.phone)}</b>.`;
    }
    btn.disabled = false; btn.textContent = 'Send message';
  });
}

/* ---------- Reveal on scroll ---------- */
function observeAll() { $$('.rv:not(.in), .reveal-img:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in')); }
observeAll();
}
