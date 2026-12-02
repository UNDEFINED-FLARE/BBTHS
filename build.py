#!/usr/bin/env python3
"""Builds the static pages of the Bopedi Bapedi Technical High School website.
Shared header, footer and metadata live here; repeatable content (news, photos,
programmes, documents, gallery) lives in assets/js/content.js.
Run:  python3 build.py
"""
from pathlib import Path

DOMAIN = "https://bbths.vercel.app"   # TODO: replace with the real domain once registered
NAME = "Bopedi Bapedi Technical High School"
PHONE, PHONE_INTL = "013 219 0004", "+27132190004"
CELL, CELL_INTL = "082 394 9715", "+27823949715"
EMAIL = "bopedibapedi@gmail.com"
ADDRESS = "Stand 84, Makgophong Section, Ga-Marishane, Sekhukhune, Limpopo, 1064"
FACEBOOK = "https://www.facebook.com/people/Bopedi-Bapedi-Technical-High-School-BB/100083206876856/"
OUT = Path(__file__).parent

# pages that belong under a nav item for the active indicator
PARENT = {"history.html": "about.html", "vision.html": "about.html", "facilities.html": "about.html",
          "article.html": "news.html"}

NAV = [("index.html", "Home"), ("about.html", "About Us"), ("academics.html", "Academics"),
       ("departments.html", "Departments"), ("school-life.html", "School Life"),
       ("news.html", "News"), ("alumni.html", "Alumni"), ("contact.html", "Contact")]

I = {  # inline icons (stroke, currentColor)
 "grades": '<path d="M3 9l9-5 9 5-9 5-9-5z"/><path d="M7 11.5V16c0 1.3 2.2 3 5 3s5-1.7 5-3v-4.5"/>',
 "tech":   '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
 "pin":    '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
 "quill":  '<path d="M20 4C11 5 6 11 5 19"/><path d="M20 4c-1 6-5 10-11 11"/><path d="M4 21l2-2"/>',
 "phone":  '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
 "mail":   '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
 "post":   '<path d="M4 4h16v16H4z"/><path d="M4 9h16"/>',
 "clock":  '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 "fb":     '<path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.3 2 10 3.5 10 6v2H8v3h2v11h4V11h2.6L17 8z" fill="currentColor" stroke="none"/>',
 "search": '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
}
def icon(k): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{I[k]}</svg>'

def emblem(cls="", size=46, alt=None):
    a = f"{NAME} emblem" if alt is None else alt
    return f'<img class="{cls}" src="images/emblem.png" alt="{a}" width="{size}" height="{size}">'

def brand():
    return f'<a class="brand" href="index.html" aria-label="{NAME}, home">{emblem(alt="")}<span><b>BOPEDI BAPEDI</b><small>TECHNICAL HIGH SCHOOL</small></span></a>'

def head(slug, title, desc):
    full = NAME if slug == "index.html" else f"{title} | {NAME}"
    url = DOMAIN + "/" + ("" if slug == "index.html" else slug)
    return f'''<!DOCTYPE html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{full}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#0F2747">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{NAME}">
<meta property="og:title" content="{full}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{DOMAIN}/images/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="images/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="images/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>'''

def header(slug, loader=False):
    active = PARENT.get(slug, slug)
    cur = lambda h: ' aria-current="page"' if h == active else ''
    links = "".join(f'<a href="{h}"{cur(h)}>{t}</a>' for h, t in NAV)
    mlinks = "".join(f'<a class="m" href="{h}"{cur(h)}>{t}</a>' for h, t in NAV + [("admissions.html", "Admissions")])
    return f'''
<div class="topbar"><div class="wrap"><div class="tb-l"><a href="tel:{PHONE_INTL}">Tel: {PHONE}</a><a href="mailto:{EMAIL}">{EMAIL}</a></div><span class="tb-r">Credo ut intelligam</span></div></div>
<header class="nav-shell"><div class="wrap nav-bar">{brand()}
<nav class="links" aria-label="Main navigation">{links}<a class="btn btn-gold" href="admissions.html"{' aria-current="page"' if active=="admissions.html" else ''}>Admissions</a></nav>
<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span><span></span></button>
</div></header>
<nav class="mnav" id="mnav" aria-label="Mobile navigation" aria-hidden="true">
{mlinks}
<a class="btn" href="contact.html">Contact the school</a>
<div class="meta">{ADDRESS}<br><a href="tel:{PHONE_INTL}">{PHONE}</a></div>
</nav>'''

def footer():
    return f'''
<footer class="footer"><div class="wrap">
<div class="fgrid">
  <div>{brand()}<p class="f-motto">Credo ut intelligam</p><p class="small">“I believe that I may understand.”</p></div>
  <div><h4>Quick links</h4><ul><li><a href="index.html">Home</a></li><li><a href="about.html">About us</a></li><li><a href="academics.html">Academics</a></li><li><a href="admissions.html">Admissions</a></li><li><a href="gallery.html">Gallery</a></li><li><a href="alumni.html">Alumni</a></li><li><a href="contact.html">Contact</a></li></ul></div>
  <div><h4>The school</h4><ul><li><a href="history.html">History &amp; leadership</a></li><li><a href="vision.html">Vision &amp; mission</a></li><li><a href="departments.html">Departments</a></li><li><a href="facilities.html">Facilities</a></li><li><a href="news.html">News</a></li><li><a href="privacy.html">Privacy notice</a></li></ul></div>
  <div><h4>Contact</h4><ul><li>{ADDRESS}</li><li>P.O. Box 61, Marishane, 1064</li><li><a href="mailto:{EMAIL}">{EMAIL}</a></li></ul>
    <div class="f-btns"><a class="btn btn-gold" href="tel:{PHONE_INTL}">Call {PHONE}</a><a class="btn btn-light" href="{FACEBOOK}" target="_blank" rel="noopener">Facebook</a></div></div>
</div>
<div class="fbase"><span>© <span data-year></span> {NAME} · EMIS 924640064</span><span>Website by <a href="https://www.webbex.co.za" target="_blank" rel="noopener">WEBBEX Solutions</a></span></div>
</div></footer>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" aria-hidden="true"><button type="button" class="ibtn x" aria-label="Close photo viewer">✕</button><div class="in"><div class="photo" id="lb-photo"></div><div class="bar"><button type="button" class="ibtn" id="lb-prev" aria-label="Previous photo">←</button><span id="lb-cap"></span><button type="button" class="ibtn" id="lb-next" aria-label="Next photo">→</button></div></div></div>
<script src="assets/js/content.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>'''

def phero(title, intro, crumbs, photos, ticks=None, cta=True):
    c = '<li><a href="index.html">Home</a></li>' + "".join(
        f'<li><a href="{h}">{t}</a></li>' if h else f'<li aria-current="page">{t}</li>' for h, t in crumbs)
    if isinstance(photos, str): photos = [photos]
    col = ''
    if len(photos) >= 3:
        col = '<div class="collage">' + ''.join(f'<div data-photo="{p}"{" data-eager=1" if k==0 else ""}></div>' for k, p in enumerate(photos[:3])) + '</div>'
    tk = ('<ul class="ticks">' + ''.join(f'<li>{t}</li>' for t in ticks) + '</ul>') if ticks else ''
    btn = '<a class="btn btn-gold" href="contact.html">Get in touch</a>' if cta else ''
    return f'''<section class="phero"><div class="wrap">{col}<div class="phero-grid"><div><nav aria-label="Breadcrumb"><ol class="crumbs">{c}</ol></nav><h1>{title}</h1></div><div><p>{intro}</p>{tk}{btn}</div></div></div></section>'''

def ph(key, label="", cls="", style=""):
    st = f' style="{style}"' if style else ''
    return f'<div class="{cls}" data-photo="{key}" data-label="{label}"{st}></div>'

def write(slug, title, desc, body, loader=False):
    (OUT / slug).write_text(head(slug, title, desc) + header(slug, loader) + '\n<main id="main">\n' + body + '\n</main>' + footer(), encoding="utf-8")

def contact_list(light=False):
    return f'''<ul class="clist">
  <li>{icon("phone")}<div><small>Telephone</small><a href="tel:{PHONE_INTL}">{PHONE}</a></div></li>
  <li>{icon("mail")}<div><small>Email</small><a href="mailto:{EMAIL}">{EMAIL}</a></div></li>
  <li>{icon("pin")}<div><small>Visit</small>{ADDRESS}</div></li>
</ul>'''

ADMISSION_STEPS = '''<ol class="steps">
  <li><b>Contact the school office</b><span>Ask when applications open for the grade you need.</span></li>
  <li><b>Collect the application form</b><span>From the office, or download it here once published.</span></li>
  <li><b>Prepare the documents</b><span>The office will confirm exactly what is required.</span></li>
  <li><b>Submit your application</b><span>Hand it in at the school office.</span></li>
</ol>'''


ARROW = '<span class="go" aria-hidden="true">→</span>'
def ntile(href, h, p): return f'<a class="ntile rv" href="{href}"><div><h3>{h}</h3><p>{p}</p></div>{ARROW}</a>'
def pcard(href, photo, kind, title, text, more="Learn more"):
    return f'<a class="card rv" href="{href}"><div data-photo="{photo}"></div><div class="body"><span class="kind">{kind}</span><h3>{title}</h3><p>{text}</p><span class="link">{more}</span></div></a>'

# ================================================================ HOME
write("index.html", "Home",
  "Bopedi Bapedi Technical High School is a public technical high school for Grades 8 to 12 in Ga-Marishane, Sekhukhune, Limpopo.",
f'''
<section class="hero">
  <div class="hero-bg"><div data-photo="hero" data-eager="1"></div></div>
  <div class="wrap">
    <p class="label">Ga-Marishane · Grades&nbsp;8–12</p>
    <h1>Building Knowledge. Developing Skills. Shaping Futures.</h1>
    <p class="sub">A public technical high school in Ga-Marishane offering engineering, technical sciences, commerce and agriculture, with 70 years of educating the Sekhukhune community.</p>
    <div class="actions"><a class="btn btn-gold" href="about.html">View our school <span class="arr">→</span></a><a class="btn btn-light" href="admissions.html">Admissions</a><a class="call" href="tel:{PHONE_INTL}">Call {PHONE}</a></div>
    <ul class="hero-glass" aria-label="School at a glance">
      <li><b>Grades 8–12</b><span>Senior &amp; FET phases</span></li>
      <li><b>Engineering</b><span>Mechanical, electrical &amp; civil</span></li>
      <li><b>70 years</b><span>Celebrated in October 2026</span></li>
      <li><b>Credo ut intelligam</b><span>Our motto</span></li>
    </ul>
  </div>
</section>

<section class="band"><div class="wrap split">
  <div class="rv"><div class="main-photo" data-photo="welcome"></div></div>
  <div class="rv">
    <p class="label">Welcome</p>
    <h2>Welcome to Bopedi Bapedi Technical High School</h2>
    <p>For 70 years, Bopedi Bapedi has served learners from Ga-Marishane and the wider Sekhukhune community. Today it is a technical high school preparing learners for engineering, technical and commercial careers. Our motto is <b>Credo ut intelligam</b>: “I believe that I may understand.”</p>
    <ul class="mini">
      <li><b>Engineering</b><span>Mechanical, electrical &amp; civil</span></li>
      <li><b>Technical sciences</b><span>Technical maths &amp; physics</span></li>
      <li><b>70 years</b><span>Generations of learners</span></li>
      <li><b>No-fee school</b><span>Public, Grades 8–12</span></li>
    </ul>
    <div class="principal-line"><img src="images/principal-portrait.jpg" alt="" width="52" height="52" loading="lazy"><div><b>M.G. Kgetjepe</b><span>Principal</span></div><a class="btn" href="about.html#principal">Read more</a></div>
  </div>
</div></section>

<section class="band grey"><div class="wrap">
  <div class="intro rv"><div><p class="label">Find your way</p><h2>Explore Bopedi Bapedi</h2></div></div>
  <div class="cards four compact">
    {pcard("about.html", "about", "About", "Our school", "Who we are, our motto and school information.")}
    {pcard("academics.html", "prog-science", "Academics", "Technical subjects", "Engineering, technical sciences, commerce and agriculture.")}
    {pcard("admissions.html", "admissions", "Admissions", "Apply to join", "The application process and enquiries.")}
    {pcard("gallery.html", "life-sport", "Gallery", "School life", "Majorettes, events and achievements.")}
  </div>
</div></section>

<section class="alumni-band"><div class="wrap alumni-inner rv">
  <div><p class="label">70 years of Bopedi Bapedi</p><h2>Are you a former learner?</h2><p class="muted">Help us build the school’s history. Share your photographs and memories, and reconnect with the BB family.</p></div>
  <div class="row"><a class="btn" href="alumni.html">Alumni</a><a class="btn btn-line" href="history.html">Our history</a></div>
</div></section>

<section class="band"><div class="wrap duo">
  <div class="rv"><div class="intro"><div><p class="label">Notice board</p><h2>News</h2></div></div><div id="news-home"></div></div>
  <div class="rv cta-box"><p class="label">Admissions</p><h2>Interested in a place?</h2><p class="muted">Contact the school office to find out when Grade 8 and Grade 10 applications open.</p><div class="row"><a class="btn" href="admissions.html">Admissions information</a><a class="btn btn-line" href="tel:{PHONE_INTL}">Call the school</a></div></div>
</div></section>''')

# ================================================================ ABOUT
write("about.html", "About Us",
  "About Bopedi Bapedi Technical High School: a public technical high school in Ga-Marishane, Sekhukhune, Limpopo.",
phero("About Bopedi Bapedi", "Bopedi Bapedi Technical High School serves learners from Grade 8 to Grade 12 in Ga-Marishane, in the Makhuduthamaga Local Municipality of the Sekhukhune District.",
  [(None, "About Us")], ["about", "welcome", "hero"],
  ["70 years of education in Ga-Marishane", "Public technical high school, Grades 8–12", "Engineering, technical sciences, commerce and agriculture", "Motto: Credo ut intelligam"]) + f'''
<section class="band"><div class="wrap split">
  <div class="rv"><p class="label">Our name</p><h2>Rooted in Bopedi</h2>
    <p>Our name honours Bopedi, the traditional land of the Bapedi people between the Olifants and Steelpoort rivers.</p>
    <div class="motto-line"><b>Credo ut intelligam</b><span>“I believe that I may understand.”</span></div></div>
  <dl class="info rv">
    <div><dt>School</dt><dd>{NAME}</dd></div><div><dt>Formerly</dt><dd>Bopedi Bapedi High School</dd></div><div><dt>Grades</dt><dd>8 to 12</dd></div><div><dt>Type</dt><dd>Public technical school · Quintile 2, no-fee</dd></div><div><dt>District</dt><dd>Sekhukhune South, Limpopo</dd></div>
    <div><dt>EMIS number</dt><dd>924640064</dd></div><div><dt>Physical address</dt><dd>{ADDRESS}</dd></div>
    <div><dt>Postal address</dt><dd>P.O. Box 61, Marishane, 1064</dd></div>
    <div><dt>Telephone</dt><dd><a href="tel:{PHONE_INTL}">{PHONE}</a></dd></div><div><dt>Email</dt><dd><a href="mailto:{EMAIL}">{EMAIL}</a></dd></div>
  </dl>
</div></section>
<section class="band grey" id="principal"><div class="wrap split">
  <div class="rv"><div class="main-photo principal-photo" data-photo="principal"></div></div>
  <div class="rv"><p class="label">Leadership</p><h2>Meet our principal</h2>
    <div class="principal-line big"><img src="images/principal-portrait.jpg" alt="" width="64" height="64" loading="lazy"><div><b>M.G. Kgetjepe</b><span>Principal, Bopedi Bapedi Technical High School</span></div></div>
    <p>Principal Kgetjepe leads the school’s management team, working with educators, the School Governing Body and parents to support every learner from Grade 8 to matric.</p>
    <a class="btn btn-line" href="history.html">History &amp; leadership</a></div>
</div></section>
<section class="band"><div class="wrap tiles">
  {ntile("history.html", "History &amp; leadership", "The story of the school and the people who lead it.")}
  {ntile("vision.html", "Vision &amp; mission", "What the school stands for.")}
  {ntile("facilities.html", "Facilities", "Where our learners learn and practise.")}
  {ntile("gallery.html", "Gallery", "Photographs of school life.")}
</div></section>''')

# ================================================================ HISTORY
write("history.html", "History and Leadership",
  "The history and leadership of Bopedi Bapedi Technical High School.",
phero("History &amp; Leadership", "Bopedi Bapedi carries the name of Bopedi, the homeland of the Bapedi people, and serves the community of Ga-Marishane.", [("about.html", "About Us"), (None, "History &amp; Leadership")], ["page-news", "principal", "about"], cta=False) + '''
<section class="band"><div class="wrap split" style="align-items:start">
  <div class="rv"><p class="label">Our story</p><h2>70 years in Ga-Marishane</h2>
    <ol class="timeline">
      <li><b>1956</b><span>The school’s 70th anniversary in 2026 places its founding around 1956. The exact date is being confirmed from school records.</span></li>
      <li><b>Earlier decades</b><span>Known as Bopedi Bapedi High School, it drew learners from Sekhukhune and from other parts of South Africa.</span></li>
      <li><b>Today</b><span>Bopedi Bapedi Technical High School, offering engineering, technical sciences, commerce, agriculture and consumer studies.</span></li>
      <li><b>February 2024</b><span>About 1,000 learners from local high schools attended an anti-drug campaign hosted under the school at the Marishane Sports Complex.</span></li>
      <li><b>10 October 2026</b><span>70th anniversary, celebrated with alumni, former educators and principals, traditional leaders and the community.</span></li>
    </ol>
    <a class="link" href="alumni.html">Share your memories</a></div>
  <div class="rv"><p class="label">Leadership</p><h2>School leadership</h2>
    <div class="leader card"><div class="photo-wrap" data-photo="principal"></div><div class="body"><span class="kind">Principal</span><h3>M.G. Kgetjepe</h3><p>Leads the school’s management team together with educators, the School Governing Body and the Representative Council of Learners.</p></div></div>
    <span class="pending" style="margin-top:16px">The principal’s message and other leadership profiles will be published here.</span></div>
</div></section>''')

# ================================================================ VISION
write("vision.html", "Vision and Mission",
  "The vision, mission and motto of Bopedi Bapedi Technical High School.",
phero("Vision &amp; Mission", "What the school stands for, and the motto that guides every learner.", [("about.html", "About Us"), (None, "Vision &amp; Mission")], [], cta=False) + f'''
<section class="band grey motto-band" style="background:var(--bg)"><div class="wrap rv">{emblem("mb-seal", 110, "")}<blockquote style="color:var(--navy)">Credo ut intelligam</blockquote><p style="color:var(--gold-dark)">I believe that I may understand.</p></div></section>
<section class="band"><div class="wrap split" style="align-items:start">
  <div class="rv"><p class="label">Vision &amp; mission</p><h2>Our statements</h2><span class="pending">The school’s official vision and mission statements will be published here.</span></div>
  <div class="rv" data-values-wrap><p class="label">Values</p><h2>What we stand for</h2><div data-values></div></div>
</div></section>''')

# ================================================================ ACADEMICS
write("academics.html", "Academics",
  "Academic programmes and subjects at Bopedi Bapedi Technical High School, Grades 8 to 12.",
phero("Academics", "A technical high school: learners combine engineering and technical sciences with commerce, agriculture and languages on the way to the National Senior Certificate.", [(None, "Academics")], ["prog-science", "prog-commerce", "prog-humanities"],
  ["Engineering & Technology", "Technical Mathematics & Sciences", "Commerce, Agriculture & Consumer Studies"]) + '''
<section class="band grey"><div class="wrap phases">
  <div class="phase rv"><div class="n">Grades 8–9</div><h3>Senior Phase</h3><p class="muted">Learners study across all learning areas, including Technology, Economic and Management Sciences and Social Sciences, before choosing a stream for Grade 10.</p></div>
  <div class="phase rv"><div class="n">Grades 10–12</div><h3>FET Phase</h3><p class="muted">Learners follow a technical or commercial subject stream leading to the National Senior Certificate (NSC), preparing them for university, TVET college, apprenticeships or the workplace.</p></div>
</div></section>
<section class="band"><div class="wrap"><div id="prog-full"></div>
  <div class="core rv"><b>Compulsory for every learner:</b><ul class="subj" data-core></ul></div>
</div></section>
''')

# ================================================================ DEPARTMENTS
write("departments.html", "Departments",
  "Subject departments at Bopedi Bapedi Technical High School.",
phero("Departments", "Bopedi Bapedi’s departments bring together engineering, technical sciences, commerce, agriculture, consumer studies and languages.", [("academics.html", "Academics"), (None, "Departments")], ["fac-workshops", "fac-classrooms", "prog-commerce"]) + '''
<section class="band"><div class="wrap">
  <div class="intro rv"><div><p class="label">Subject areas</p><h2>Our departments</h2></div></div>
  <div class="tiles" id="depts"></div>
</div></section>
<section class="band grey"><div class="wrap">
  <div class="intro rv"><div><p class="label">Hands-on learning</p><h2>Where theory meets practice</h2></div></div>
  <div class="cards" data-facilities></div>
</div></section>''')

# ================================================================ ADMISSIONS
write("admissions.html", "Admissions",
  "How to apply to Bopedi Bapedi Technical High School: process, documents and enquiries.",
phero("Admissions", "Your future starts here. Everything parents and learners need to begin an application at Bopedi Bapedi.", [(None, "Admissions")], ["admissions", "hero", "life-events"],
  ["Applications are handled by the school office", "Grade 8 and Grade 10 intakes", "Admission follows Limpopo Department of Education policy"]) + f'''
<section class="band"><div class="wrap split" style="align-items:start">
  <div class="rv"><p class="label">How to apply</p><h2>The application process</h2>{ADMISSION_STEPS}</div>
  <div class="rv"><p class="label">Typical requirements</p><h2>Documents to prepare</h2>
    <p class="muted">Documents usually requested by public schools in Limpopo. The school office will confirm the final list.</p>
    <ul class="ruled"><li>Learner’s birth certificate or ID</li><li>Latest school report</li><li>Parent or guardian ID</li><li>Proof of residence</li><li>Transfer card, if moving from another school</li><li>Immunisation record (Grade 8)</li></ul></div>
</div></section>
<section class="band grey" id="downloads"><div class="wrap adm-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))">
  <div class="adm-panel rv"><h3>Forms &amp; documents</h3><ul class="docs" data-docs></ul></div>
  <div class="adm-panel rv"><h3>Admissions enquiries</h3>{contact_list()}</div>
</div></section>
<section class="band"><div class="wrap split" style="align-items:start">
  <div class="rv"><p class="label">Questions</p><h2>Frequently asked</h2></div>
  <div class="rv">
    <details><summary>When do applications open?</summary><p>Application dates are set each year. Contact the school office on <a href="tel:{PHONE_INTL}">{PHONE}</a>, and check the News page.</p></details>
    <details><summary>Are there school fees?</summary><p>Please ask the school office about any fees or costs for the year.</p></details>
    <details><summary>How are Grade 10 streams chosen?</summary><p>Stream choices are discussed with learners towards the end of Grade 9. The school office can explain the options.</p></details>
    <details><summary>Where do I hand in the application?</summary><p>At the school office: {ADDRESS}.</p></details>
  </div>
</div></section>''')

# ================================================================ FACILITIES
write("facilities.html", "Facilities",
  "Facilities at Bopedi Bapedi Technical High School.",
phero("Facilities", "The spaces where our learners learn and practise.", [("about.html", "About Us"), (None, "Facilities")], ["fac-workshops", "fac-classrooms", "prog-commerce"], cta=False) + '''
<section class="band"><div class="wrap">
  <div class="cards" data-facilities></div>
  <p class="pending rv" style="margin-top:24px">More facilities will be added as photographs become available.</p>
</div></section>''')

# ================================================================ SCHOOL LIFE
write("school-life.html", "School Life",
  "Culture, majorettes, technical learning, achievements and community at Bopedi Bapedi Technical High School.",
phero("School Life", "Learning at Bopedi Bapedi goes beyond the classroom.", [(None, "School Life")], ["page-life", "life-culture", "life-sport"],
  ["Majorettes and parades", "School choir", "Competitions and community"], cta=False) + '''
<section class="band"><div class="wrap">
  <div class="intro rv"><div><p class="label">Gallery</p><h2>Photos from the school year</h2></div></div>
  <div class="chips" role="group" aria-label="Filter photos"></div>
  <div class="mosaic" data-gallery></div>
</div></section>''')

# ================================================================ GALLERY
write("gallery.html", "Gallery",
  "Photographs of school life at Bopedi Bapedi Technical High School.",
phero("Gallery", "Moments from the school year. Photographs of learners are published with permission.", [(None, "Gallery")], [], cta=False) + '''
<section class="band"><div class="wrap">
  <div class="chips" role="group" aria-label="Filter photos"></div>
  <div class="mosaic" data-gallery></div>
</div></section>''')

# ================================================================ NEWS
write("news.html", "News",
  "News, announcements, events and examination notices from Bopedi Bapedi Technical High School.",
phero("News &amp; Announcements", "Announcements, events, examination notices and achievements from the school.", [(None, "News")], [], cta=False) + f'''
<section class="band"><div class="wrap">
  <div id="news-tools"><div class="tools"><label class="search"><span class="sr">Search news</span>{icon("search")}<input id="news-q" type="search" placeholder="Search news" autocomplete="off"></label><span id="news-count" class="small muted" role="status"></span></div>
  <div class="chips" id="news-cats" role="group" aria-label="Filter by category"></div></div>
  <div class="grid-n" id="news-index"></div>
</div></section>''')

# ================================================================ ARTICLE
write("article.html", "News Article",
  "News from Bopedi Bapedi Technical High School.",
'''<section class="phero"><div class="wrap"><nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="index.html">Home</a></li><li><a href="news.html">News</a></li><li aria-current="page" id="art-crumb">Article</li></ol></nav><h1 id="art-title">Loading…</h1><p id="art-meta" style="margin-top:12px"></p></div></section>
<section class="band"><div class="wrap"><article class="article" id="article"></article></div></section>''')

# ================================================================ CONTACT
write("contact.html", "Contact Us",
  "Contact Bopedi Bapedi Technical High School in Ga-Marishane: telephone, email, address and enquiry form.",
phero("Contact Us", "Parents, learners, alumni and partners are welcome to contact the school office.", [(None, "Contact")], [], cta=False) + f'''
<section class="band"><div class="wrap split" style="align-items:start">
  <div class="rv">
    <p class="label">School office</p><h2>Get in touch</h2>
    <ul class="clist">
      <li>{icon("phone")}<div><small>Telephone</small><a href="tel:{PHONE_INTL}">{PHONE}</a></div></li>
      <li>{icon("phone")}<div><small>Cellphone (from the school’s Facebook page)</small><a href="tel:{CELL_INTL}">{CELL}</a></div></li>
      <li>{icon("mail")}<div><small>Email</small><a href="mailto:{EMAIL}">{EMAIL}</a></div></li>
      <li>{icon("post")}<div><small>Postal address</small>P.O. Box 61, Marishane, 1064</div></li>
      <li>{icon("clock")}<div><small>Office hours</small><span data-hours>Please phone ahead before visiting.</span></div></li>
      <li>{icon("fb")}<div><small>Social media</small><a href="{FACEBOOK}" target="_blank" rel="noopener">Facebook</a></div></li>
    </ul>
    <div class="map-card"><div><b>Visit the school</b><span>{ADDRESS}</span></div><a class="btn btn-gold" href="https://maps.google.com/?q=-24.7271,29.7535" target="_blank" rel="noopener">Directions</a></div>
  </div>
  <div class="form-card glass-light rv">
    <h3>Send an enquiry</h3>
    <form id="contact-form" novalidate>
      <div class="hpot" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
      <div class="field"><label for="f-name">Full name *</label><input id="f-name" name="name" autocomplete="name" required><p class="msg" role="alert"></p></div>
      <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel"><p class="msg" role="alert"></p></div>
      <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email"><p class="msg" role="alert"></p></div>
      <div class="field"><label for="f-topic">Enquiry about</label><select id="f-topic" name="topic"><option>Admissions</option><option>Academic matters</option><option>General enquiry</option><option>Alumni</option><option>Partnerships &amp; donations</option></select></div>
      <div class="field"><label for="f-msg">Message *</label><textarea id="f-msg" name="message" required></textarea><p class="msg" role="alert"></p></div>
      <label class="check"><input type="checkbox" name="consent"> <span>I agree that the school may use these details only to respond to my enquiry. See the <a href="privacy.html">privacy notice</a>. *</span></label>
      <p style="margin-top:20px"><button class="btn" type="submit" style="width:100%">Send message</button></p>
      <p class="small muted">Please do not include learners’ ID numbers or medical information.</p>
      <div class="status" id="form-status" role="status" aria-live="polite"></div>
    </form>
  </div>
</div></section>''')

# ================================================================ ALUMNI
write("alumni.html", "Alumni",
  "Former learners of Bopedi Bapedi Technical High School: reconnect and help build the school's 70-year history.",
phero("Alumni", "For 70 years, Bopedi Bapedi has educated generations of learners from Ga-Marishane and beyond. Former learners are part of the BB family.", [(None, "Alumni")], ["life-events", "page-news", "welcome"],
  ["Reconnect with the school", "Share photographs and memories", "Support current learners"], cta=False) + f'''
<section class="band"><div class="wrap split" style="align-items:start">
  <div class="rv"><p class="label">70-year archive</p><h2>Help us tell our story</h2>
    <p>The school is gathering its history: the founding years, former principals and educators, old photographs and the stories of former learners.</p>
    <ul class="ticks"><li>Old school photographs and class photos</li><li>Names of former principals and educators</li><li>Your memories of Bopedi Bapedi</li><li>Where your education took you</li></ul>
    <a class="btn" href="contact.html#alumni">Contact the school</a></div>
  <div class="rv"><p class="label">Get involved</p><h2>Ways to support</h2>
    <div class="tiles" style="grid-template-columns:1fr">
      {ntile("contact.html#alumni", "Share your story", "Tell us your class year and what you do today.")}
      {ntile("contact.html#alumni", "Mentor learners", "Talk to learners about careers in engineering, trades and business.")}
      {ntile("contact.html#alumni", "Support the school", "Contribute to resources, equipment or events.")}
    </div></div>
</div></section>''')

# ================================================================ PRIVACY
write("privacy.html", "Privacy Notice",
  "How Bopedi Bapedi Technical High School handles personal information on this website (POPIA).",
phero("Privacy Notice", "How this website handles personal information, in line with the Protection of Personal Information Act (POPIA).", [(None, "Privacy")], [], cta=False) + f'''
<section class="band"><div class="wrap prose">
<h2>What we collect</h2><p>When you use the contact form, we collect your name, contact details and message so that the school can respond to your enquiry. We do not collect personal information about learners through this website.</p>
<h2>How we use it</h2><p>Your information is used only to respond to your enquiry. It is not sold or shared for marketing.</p>
<h2>Photographs of learners</h2><p>Photographs of learners are published only with the consent of a parent or guardian. To ask for a photograph to be removed, contact the school office.</p>
<h2>Your rights</h2><p>You may ask to see, correct or delete the personal information the school holds about you from this website.</p>
<h2>Contact</h2><p>Email <a href="mailto:{EMAIL}">{EMAIL}</a> or telephone <a href="tel:{PHONE_INTL}">{PHONE}</a>.</p>
</div></section>''')

# ================================================================ 404
write("404.html", "Page not found",
  "The page you were looking for could not be found.",
'''<section class="band"><div class="wrap nf"><div><b>404</b><h1 style="font-size:clamp(1.8rem,4vw,2.4rem)">Page not found</h1><p class="lede" style="margin-inline:auto">The page may have moved or no longer exists.</p><p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:24px"><a class="btn" href="index.html">Go to the homepage</a><a class="btn btn-line" href="contact.html">Contact the school</a></p></div></div></section>''')

pages = ["index.html", "about.html", "history.html", "vision.html", "academics.html", "departments.html",
         "admissions.html", "facilities.html", "school-life.html", "news.html", "gallery.html", "alumni.html", "contact.html", "privacy.html"]
(OUT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "".join(f"  <url><loc>{DOMAIN}/{'' if p == 'index.html' else p}</loc></url>\n" for p in pages) + "</urlset>\n")
(OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nDisallow: /404.html\nSitemap: {DOMAIN}/sitemap.xml\n")
print("Built", len(pages) + 2, "pages")
