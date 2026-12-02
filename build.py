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
          "article.html": "news.html", "gallery.html": "school-life.html"}

NAV = [("index.html", "Home"), ("about.html", "About"), ("academics.html", "Academics"),
       ("departments.html", "Departments"), ("school-life.html", "School Life"),
       ("news.html", "News"), ("contact.html", "Contact")]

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
<meta name="theme-color" content="#101F36">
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
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>'''

def header(slug, loader=False):
    active = PARENT.get(slug, slug)
    cur = lambda h: ' aria-current="page"' if h == active else ''
    links = "".join(f'<a href="{h}"{cur(h)}>{t}</a>' for h, t in NAV)
    mlinks = "".join(f'<a class="m" href="{h}"{cur(h)}>{t}</a>' for h, t in NAV + [("admissions.html", "Admissions")])
    ld = f'<div class="loader" aria-hidden="true"><div>{emblem(size=96, alt="")}<span>Credo ut intelligam</span></div></div>' if loader else ''
    return f'''
{ld}<div class="nav-shell"><div class="wrap"><div class="nav-bar">{brand()}
<nav class="links" aria-label="Main navigation">{links}<a class="btn btn-gold" href="admissions.html"{' aria-current="page"' if active=="admissions.html" else ''}>Admissions</a></nav>
<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span><span></span></button>
</div></div></div>
<nav class="mnav" id="mnav" aria-label="Mobile navigation" aria-hidden="true">
{mlinks}
<a class="btn btn-gold" href="contact.html">Contact the school <span class="arr">→</span></a>
<div class="meta">{ADDRESS}<br><a href="tel:{PHONE_INTL}">{PHONE}</a> · <a href="mailto:{EMAIL}">{EMAIL}</a></div>
</nav>'''

def footer():
    return f'''
<footer class="footer"><div class="wrap">
<div class="fgrid">
  <div class="f-brand">{brand()}<p class="f-motto">Credo ut intelligam</p><p class="small">I believe that I may understand.</p>
    <div class="social"><a href="{FACEBOOK}" target="_blank" rel="noopener" aria-label="Bopedi Bapedi on Facebook">{icon("fb")}</a></div></div>
  <div><h4>THE SCHOOL</h4><ul><li><a href="about.html">About us</a></li><li><a href="history.html">History &amp; leadership</a></li><li><a href="vision.html">Vision &amp; mission</a></li><li><a href="facilities.html">Facilities</a></li><li><a href="gallery.html">Gallery</a></li></ul></div>
  <div><h4>LEARNING</h4><ul><li><a href="academics.html">Academics</a></li><li><a href="departments.html">Departments</a></li><li><a href="admissions.html">Admissions</a></li><li><a href="admissions.html#downloads">Downloads</a></li><li><a href="news.html">News</a></li></ul></div>
  <div><h4>VISIT &amp; CONTACT</h4><ul><li>{ADDRESS}</li><li>P.O. Box 61, Marishane, 1064</li><li><a href="tel:{PHONE_INTL}">{PHONE}</a></li><li><a href="mailto:{EMAIL}">{EMAIL}</a></li></ul></div>
</div>
<div class="fbase"><span>© <span data-year></span> {NAME} · EMIS 924640064</span><span><a href="privacy.html">Privacy notice (POPIA)</a> · Website by <a href="https://www.webbex.co.za" target="_blank" rel="noopener">WEBBEX Solutions</a></span></div>
</div></footer>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" aria-hidden="true"><button type="button" class="ibtn x" aria-label="Close photo viewer">✕</button><div class="in glass-dark"><div class="photo" id="lb-photo"></div><div class="bar"><button type="button" class="ibtn" id="lb-prev" aria-label="Previous photo">←</button><span id="lb-cap"></span><button type="button" class="ibtn" id="lb-next" aria-label="Next photo">→</button></div></div></div>
<script src="assets/js/content.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>'''

def phero(title, intro, crumbs, photo):
    c = '<li><a href="index.html">Home</a></li>' + "".join(
        f'<li><a href="{h}">{t}</a></li>' if h else f'<li aria-current="page">{t}</li>' for h, t in crumbs)
    return f'''<section class="phero"><div data-photo="{photo}" data-eager="1"></div><div class="wrap"><nav aria-label="Breadcrumb"><ol class="crumbs glass">{c}</ol></nav><h1>{title}</h1><p>{intro}</p></div></section>'''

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

# ================================================================ HOME
write("index.html", "Home",
  "Bopedi Bapedi Technical High School is a public technical high school for Grades 8 to 12 in Ga-Marishane, Sekhukhune, Limpopo.",
f'''
<section class="hero">
  <div class="hero-bg"><div data-photo="hero" data-eager="1"></div></div>
  <div class="wrap">
    <div>
      <p class="label">Public Technical High School · Ga&#8209;Marishane</p>
      <h1><span class="ln"><span>Building Knowledge.</span></span><span class="ln"><span>Developing Skills.</span></span><span class="ln"><span>Shaping Futures.</span></span></h1>
      <p class="sub">Empowering learners through quality education, technical excellence and opportunities for a brighter future.</p>
      <div class="actions"><a class="btn btn-gold" href="about.html">Discover Our School <span class="arr">→</span></a><a class="btn btn-glass" href="admissions.html">Admissions Information</a></div>
    </div>
    <aside class="hero-panels" aria-label="School at a glance">
      <div class="hp glass-dark hp-seal">{emblem(size=68, alt="")}<div><em>Credo ut intelligam</em><small>I believe that I may understand.</small></div></div>
      <div class="hp glass-dark"><dl><div><dt>GRADES</dt><dd>8 to 12</dd></div><div><dt>TYPE</dt><dd>Public technical</dd></div><div><dt>DISTRICT</dt><dd>Sekhukhune</dd></div><div><dt>PROVINCE</dt><dd>Limpopo</dd></div></dl></div>
    </aside>
  </div>
  <a class="scroll-cue" href="#highlights" aria-label="Scroll to content"><i></i>SCROLL</a>
</section>

<section class="highlights" id="highlights" aria-label="School highlights"><div class="wrap hl-grid stagger">
  <div class="hl-card glass-info rv">{icon("grades")}<b>Grades 8–12</b><span>Senior Phase through to the National Senior Certificate.</span></div>
  <div class="hl-card glass-info rv">{icon("tech")}<b>Technical education</b><span>Mathematics, science and technology at the core.</span></div>
  <div class="hl-card glass-info rv">{icon("pin")}<b>Ga-Marishane</b><span>Makhuduthamaga, Sekhukhune District, Limpopo.</span></div>
  <div class="hl-card glass-info rv">{icon("quill")}<b><i>Credo ut intelligam</i></b><span>Our motto: “I believe that I may understand.”</span></div>
</div></section>

<section class="band"><div class="wrap split">
  <div class="layers rv">
    {ph("welcome", "", "l1 reveal-img")}
    {ph("about", "", "l2")}
    <div class="badge glass-light">{emblem(size=40, alt="")}<div><b>Proudly BB</b><small>Ga-Marishane, Sekhukhune</small></div></div>
  </div>
  <div class="rv">
    <p class="label">Welcome</p>
    <h2>Welcome to Bopedi Bapedi Technical High School</h2>
    <p class="lede">A public technical high school serving learners and families of Ga-Marishane and the wider Sekhukhune community, from Grade 8 through to the National Senior Certificate.</p>
    <p>The school takes its name from Bopedi, the traditional homeland of the Bapedi people. Learners build strong foundations in mathematics, science and technology alongside commerce and the humanities.</p>
    <div class="quote"><p>Credo ut intelligam</p><small>“I believe that I may understand”: the school motto</small></div>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-navy" href="about.html">Learn more <span class="arr">→</span></a><a class="btn btn-line" href="vision.html">Our vision &amp; mission</a></div>
  </div>
</div></section>

<section class="band ivory"><div class="wrap">
  <div class="shead rv"><div><p class="label">Academics</p><h2>Education that prepares learners for the <em>future</em></h2></div>
  <p class="lede">Learners build a strong foundation in Grades 8 and 9, then follow a subject stream towards the National Senior Certificate.</p></div>
  <div class="cards three stagger" data-programmes></div>
  <div class="core glass-light rv"><b>Compulsory for every learner</b><ul class="subj" data-core></ul><a class="link" href="departments.html" style="margin-left:auto">View departments</a></div>
</div></section>

<section class="band"><div class="wrap">
  <div class="shead rv"><div><p class="label">School life</p><h2>More than the classroom</h2></div>
  <p class="lede">Majorettes and parades, technical practicals, competitions and community. Life at BB goes well beyond lessons.</p></div>
  <div class="chips rv" role="group" aria-label="Filter photos"></div>
  <div class="mosaic rv" data-gallery="10"></div>
  <p style="margin-top:30px"><a class="btn btn-line" href="gallery.html">View the full gallery <span class="arr">→</span></a></p>
</div></section>

<section class="band grey"><div class="wrap">
  <div class="shead rv"><div><p class="label">News &amp; announcements</p><h2>What’s happening at Bopedi Bapedi</h2></div>
  <p style="justify-self:start"><a class="link" href="news.html">All news</a></p></div>
  <div id="news-home"></div>
</div></section>

<section class="band adm dark">{ph("admissions")}<div class="wrap">
  <div class="shead rv"><div><p class="label">Admissions</p><h2>Your Future Starts <em>Here.</em></h2></div>
  <p class="lede">Admission follows the Limpopo Department of Education’s process and the school’s admission policy. The school office will guide you through every step.</p></div>
  <div class="adm-grid stagger">
    <div class="adm-panel glass-info rv"><h3>How to apply</h3>{ADMISSION_STEPS}</div>
    <div class="adm-panel glass-info rv"><h3>Forms &amp; documents</h3><ul class="docs" data-docs></ul></div>
    <div class="adm-panel glass-info rv"><h3>Admissions enquiries</h3>{contact_list()}<a class="btn btn-gold" href="admissions.html" style="margin-top:18px;width:100%">Admissions information <span class="arr">→</span></a></div>
  </div>
</div></section>''', loader=True)

# ================================================================ ABOUT
write("about.html", "About Us",
  "About Bopedi Bapedi Technical High School: a public technical high school in Ga-Marishane, Sekhukhune, Limpopo.",
phero("About the School", "A public technical high school rooted in the heritage of Bopedi and focused on the future of its learners.", [(None, "About")], "page-about") + f'''
<section class="band"><div class="wrap split">
  <div class="layers rv">{ph("welcome", "", "l1 reveal-img")}{ph("hero", "", "l2")}</div>
  <div class="rv">
    <p class="label">Who we are</p><h2>Rooted in Bopedi</h2>
    <p class="lede">Bopedi Bapedi Technical High School serves learners from Grade 8 to Grade 12 in Ga-Marishane, in the Makhuduthamaga Local Municipality of the Sekhukhune District.</p>
    <p>Our name honours Bopedi, the traditional land of the Bapedi people between the Olifants and Steelpoort rivers. Our motto, <em>Credo ut intelligam</em>, reminds every learner that understanding grows from a belief in learning.</p>
  </div>
</div></section>
<section class="band ivory"><div class="wrap split">
  <div class="rv"><p class="label">At a glance</p><h2>School information</h2><p class="lede">Official details for parents, partners and the Department of Education.</p></div>
  <dl class="info rv">
    <div><dt>School</dt><dd>{NAME}</dd></div><div><dt>Type</dt><dd>Public technical high school</dd></div>
    <div><dt>Grades</dt><dd>8 to 12</dd></div><div><dt>EMIS number</dt><dd>924640064</dd></div>
    <div><dt>Physical address</dt><dd>{ADDRESS}</dd></div><div><dt>Postal address</dt><dd>P.O. Box 61, Marishane, 1064</dd></div>
    <div><dt>Telephone</dt><dd><a href="tel:{PHONE_INTL}">{PHONE}</a></dd></div><div><dt>Email</dt><dd><a href="mailto:{EMAIL}">{EMAIL}</a></dd></div>
  </dl>
</div></section>
<section class="band"><div class="wrap tiles stagger">
  <a class="ntile rv" href="history.html"><div><h3>History &amp; leadership</h3><p>The story of the school and the people who lead it.</p></div><span class="go" aria-hidden="true">→</span></a>
  <a class="ntile rv" href="vision.html"><div><h3>Vision &amp; mission</h3><p>What the school stands for.</p></div><span class="go" aria-hidden="true">→</span></a>
  <a class="ntile rv" href="facilities.html"><div><h3>Facilities</h3><p>Where our learners learn and practise.</p></div><span class="go" aria-hidden="true">→</span></a>
  <a class="ntile rv" href="gallery.html"><div><h3>Gallery</h3><p>Photographs of school life.</p></div><span class="go" aria-hidden="true">→</span></a>
</div></section>''')

# ================================================================ HISTORY
write("history.html", "History and Leadership",
  "The history and leadership of Bopedi Bapedi Technical High School.",
phero("History &amp; Leadership", "The story of the school and the people who guide it.", [("about.html", "About"), (None, "History &amp; Leadership")], "page-history") + '''
<section class="band"><div class="wrap split">
  <div class="rv"><p class="label">Our story</p><h2>A school named for its people</h2>
    <p class="lede">Bopedi Bapedi carries the name of Bopedi, the homeland of the Bapedi people, and serves the community of Ga-Marishane in Sekhukhune.</p>
    <p>Today the school teaches learners from Grade 8 to Grade 12 as a public technical high school.</p></div>
  <div class="rv"><span class="pending">The school’s detailed history, founding year and milestones are being prepared and will be published here.</span></div>
</div></section>
<section class="band ivory"><div class="wrap split">
  <div class="rv"><p class="label">Leadership</p><h2>School leadership</h2><p class="lede">The school is led by its principal and management team, working with the School Governing Body and the Representative Council of Learners.</p></div>
  <div class="rv"><span class="pending">Leadership profiles and the principal’s message will be published here once provided by the school.</span></div>
</div></section>''')

# ================================================================ VISION
write("vision.html", "Vision and Mission",
  "The vision, mission and motto of Bopedi Bapedi Technical High School.",
phero("Vision &amp; Mission", "What the school stands for and the motto that guides it.", [("about.html", "About"), (None, "Vision &amp; Mission")], "page-vision") + f'''
<section class="band dark motto-band"><div class="wrap rv">{emblem("mb-seal", 110, "")}<blockquote>Credo ut intelligam</blockquote><p>I believe that I may understand.</p></div></section>
<section class="band"><div class="wrap split">
  <div class="rv"><p class="label">Vision &amp; mission</p><h2>Our guiding statements</h2><p class="lede">The motto above has guided Bopedi Bapedi learners for generations.</p></div>
  <div class="rv"><span class="pending">The school’s official vision and mission statements will be published here.</span><div data-values-wrap style="margin-top:30px"><h3>Our values</h3><div data-values></div></div></div>
</div></section>''')

# ================================================================ ACADEMICS
write("academics.html", "Academic Programmes",
  "Academic programmes and subjects at Bopedi Bapedi Technical High School, Grades 8 to 12.",
phero("Academics", "A strong foundation in Grades 8 and 9, then a focused stream towards the National Senior Certificate.", [(None, "Academics")], "page-academics") + '''
<section class="band ivory"><div class="wrap phases stagger">
  <div class="phase rv"><div class="n">8–9</div><h3>Senior Phase</h3><p class="muted">Learners study across all learning areas, including Technology, Economic and Management Sciences and Social Sciences, before choosing a stream for Grade 10.</p></div>
  <div class="phase rv"><div class="n">10–12</div><h3>FET Phase</h3><p class="muted">Learners follow a stream of subjects leading to the National Senior Certificate (NSC), preparing them for university, TVET college or the workplace.</p></div>
</div></section>
<section class="band"><div class="wrap"><div id="prog-full"></div>
  <div class="core glass-light rv" style="background:var(--ivory)"><b>Compulsory for every learner</b><ul class="subj" data-core></ul></div>
</div></section>
<section class="band ivory"><div class="wrap tiles stagger">
  <a class="ntile rv" href="departments.html"><div><h3>Departments</h3><p>How teaching is organised by subject area.</p></div><span class="go" aria-hidden="true">→</span></a>
  <a class="ntile rv" href="admissions.html"><div><h3>Admissions</h3><p>How to apply for a place.</p></div><span class="go" aria-hidden="true">→</span></a>
</div></section>''')

# ================================================================ DEPARTMENTS
write("departments.html", "Departments",
  "Subject departments at Bopedi Bapedi Technical High School.",
phero("Departments", "Teaching at Bopedi Bapedi is organised by subject area.", [("academics.html", "Academics"), (None, "Departments")], "page-departments") + '''
<section class="band"><div class="wrap">
  <div class="shead rv"><div><p class="label">Subject areas</p><h2>Our departments</h2></div><p class="lede">Grouped from the subjects offered at the school. For questions about a subject, contact the school office.</p></div>
  <div class="tiles stagger" id="depts"></div>
</div></section>
<section class="band ivory"><div class="wrap">
  <div class="shead rv"><div><p class="label">Hands-on learning</p><h2>Where theory meets practice</h2></div></div>
  <div class="cards stagger" data-facilities></div>
</div></section>''')

# ================================================================ ADMISSIONS
write("admissions.html", "Admissions",
  "How to apply to Bopedi Bapedi Technical High School: process, documents and enquiries.",
phero("Admissions", "Your future starts here. Everything parents and learners need to begin an application.", [(None, "Admissions")], "page-admissions") + f'''
<section class="band"><div class="wrap split">
  <div class="rv light"><p class="label">How to apply</p><h2>The application process</h2>{ADMISSION_STEPS}</div>
  <div class="rv"><p class="label">Typical requirements</p><h2>Documents to prepare</h2>
    <p class="muted">Documents usually requested by public schools in Limpopo. The school office will confirm the final list.</p>
    <ul class="ruled"><li>Learner’s birth certificate or ID</li><li>Latest school report</li><li>Parent or guardian ID</li><li>Proof of residence</li><li>Transfer card, if moving from another school</li><li>Immunisation record (Grade 8)</li></ul></div>
</div></section>
<section class="band adm dark" id="downloads">{ph("admissions")}<div class="wrap">
  <div class="adm-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))">
    <div class="adm-panel glass-info rv"><h3>Forms &amp; documents</h3><ul class="docs" data-docs></ul></div>
    <div class="adm-panel glass-info rv"><h3>Admissions enquiries</h3>{contact_list()}<a class="btn btn-gold" href="contact.html" style="margin-top:18px;width:100%">Contact the school <span class="arr">→</span></a></div>
  </div>
</div></section>
<section class="band"><div class="wrap split">
  <div class="rv"><p class="label">Questions</p><h2>Frequently asked</h2></div>
  <div class="rv">
    <details><summary>When do applications open?</summary><p>Application dates are set each year. Contact the school office on <a href="tel:{PHONE_INTL}">{PHONE}</a>, and watch the News page for announcements.</p></details>
    <details><summary>Are there school fees?</summary><p>Please ask the school office about any fees or costs for the year.</p></details>
    <details><summary>How are Grade 10 streams chosen?</summary><p>Stream choices are discussed with learners towards the end of Grade 9. The school office can explain the options.</p></details>
    <details><summary>Where do I hand in the application?</summary><p>At the school office: {ADDRESS}.</p></details>
  </div>
</div></section>''')

# ================================================================ FACILITIES
write("facilities.html", "School Facilities",
  "Facilities at Bopedi Bapedi Technical High School.",
phero("Facilities", "The spaces where our learners learn and practise.", [("about.html", "About"), (None, "Facilities")], "page-facilities") + '''
<section class="band"><div class="wrap">
  <div class="cards stagger" data-facilities></div>
  <p class="pending rv" style="margin-top:28px">More facilities will be added here as the school publishes photographs of them.</p>
</div></section>''')

# ================================================================ SCHOOL LIFE
write("school-life.html", "School Life",
  "Culture, majorettes, technical learning, achievements and community at Bopedi Bapedi Technical High School.",
phero("School Life", "Majorettes and parades, technical practicals, competitions and community.", [(None, "School Life")], "page-life") + '''
<section class="band"><div class="wrap">
  <div class="shead rv"><div><p class="label">Beyond the classroom</p><h2>Life at BB</h2></div><p class="lede">Choose a category to explore. Tap any photo to view it larger.</p></div>
  <div class="chips rv" role="group" aria-label="Filter photos"></div>
  <div class="mosaic rv" data-gallery></div>
</div></section>
<section class="band ivory"><div class="wrap tiles stagger">
  <a class="ntile rv" href="news.html"><div><h3>News &amp; announcements</h3><p>Results, events and notices.</p></div><span class="go" aria-hidden="true">→</span></a>
  <a class="ntile rv" href="gallery.html"><div><h3>Full gallery</h3><p>Every photograph in one place.</p></div><span class="go" aria-hidden="true">→</span></a>
</div></section>''')

# ================================================================ GALLERY
write("gallery.html", "Gallery",
  "Photographs of school life at Bopedi Bapedi Technical High School.",
phero("Gallery", "Moments from the school year. Photographs of learners are published with permission.", [("school-life.html", "School Life"), (None, "Gallery")], "page-gallery") + '''
<section class="band"><div class="wrap">
  <div class="chips" role="group" aria-label="Filter photos"></div>
  <div class="mosaic" data-gallery></div>
</div></section>''')

# ================================================================ NEWS
write("news.html", "News",
  "News, announcements, events and examination notices from Bopedi Bapedi Technical High School.",
phero("News &amp; Announcements", "Announcements, events, examination notices and achievements.", [(None, "News")], "page-news") + f'''
<section class="band"><div class="wrap">
  <div id="news-tools"><div class="tools"><label class="search"><span class="sr">Search news</span>{icon("search")}<input id="news-q" type="search" placeholder="Search news" autocomplete="off"></label><span id="news-count" class="small muted" role="status"></span></div>
  <div class="chips" id="news-cats" role="group" aria-label="Filter by category"></div></div>
  <div class="grid-n" id="news-index"></div>
</div></section>''')

# ================================================================ ARTICLE
write("article.html", "News Article",
  "News from Bopedi Bapedi Technical High School.",
'''<section class="phero" style="min-height:clamp(380px,50vh,520px)"><div data-photo="page-news" data-eager="1"></div><div class="wrap"><nav aria-label="Breadcrumb"><ol class="crumbs glass"><li><a href="index.html">Home</a></li><li><a href="news.html">News</a></li><li aria-current="page" id="art-crumb">Article</li></ol></nav><h1 id="art-title">Loading…</h1><p id="art-meta"></p></div></section>
<section class="band"><div class="wrap"><article class="article" id="article"></article></div></section>''')

# ================================================================ CONTACT
write("contact.html", "Contact Us",
  "Contact Bopedi Bapedi Technical High School in Ga-Marishane: telephone, email, address and enquiry form.",
phero("Contact Us", "Parents, learners, alumni and partners are welcome to contact the school office.", [(None, "Contact")], "page-contact") + f'''
<section class="band ivory"><div class="wrap split" style="align-items:start">
  <div class="rv light">
    <p class="label">School office</p><h2>Get in touch</h2>
    <ul class="clist">
      <li>{icon("phone")}<div><small>Telephone</small><a href="tel:{PHONE_INTL}">{PHONE}</a></div></li>
      <li>{icon("phone")}<div><small>Cellphone (listed on the school’s Facebook page)</small><a href="tel:{CELL_INTL}">{CELL}</a></div></li>
      <li>{icon("mail")}<div><small>Email</small><a href="mailto:{EMAIL}">{EMAIL}</a></div></li>
      <li>{icon("post")}<div><small>Postal address</small>P.O. Box 61, Marishane, 1064</div></li>
      <li>{icon("clock")}<div><small>Office hours</small><span data-hours>Please phone ahead before visiting.</span></div></li>
      <li>{icon("fb")}<div><small>Social media</small><a href="{FACEBOOK}" target="_blank" rel="noopener">Facebook</a></div></li>
    </ul>
    <div class="map-card">{ph("page-contact")}<div class="glass-dark"><div><b>Visit the school</b><span>{ADDRESS}</span></div><a class="btn btn-gold" href="https://maps.google.com/?q=-24.7271,29.7535" target="_blank" rel="noopener">Directions <span class="arr">→</span></a></div></div>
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
      <p style="margin-top:22px"><button class="btn btn-navy" type="submit" style="width:100%">Send message</button></p>
      <p class="small muted">Please do not include learners’ ID numbers or medical information.</p>
      <div class="status" id="form-status" role="status" aria-live="polite"></div>
    </form>
  </div>
</div></section>''')

# ================================================================ PRIVACY
write("privacy.html", "Privacy Notice",
  "How Bopedi Bapedi Technical High School handles personal information on this website (POPIA).",
phero("Privacy Notice", "How this website handles personal information, in line with the Protection of Personal Information Act (POPIA).", [(None, "Privacy")], "page-about") + f'''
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
'''<section class="band"><div class="wrap nf"><div><b>404</b><h1 style="font-size:clamp(2rem,5vw,3rem)">Page not found</h1><p class="lede" style="margin-inline:auto">The page may have moved or no longer exists.</p><p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:26px"><a class="btn btn-navy" href="index.html">Go to the homepage</a><a class="btn btn-line" href="contact.html">Contact the school</a></p></div></div></section>''')

pages = ["index.html", "about.html", "history.html", "vision.html", "academics.html", "departments.html",
         "admissions.html", "facilities.html", "school-life.html", "news.html", "gallery.html", "contact.html", "privacy.html"]
(OUT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "".join(f"  <url><loc>{DOMAIN}/{'' if p == 'index.html' else p}</loc></url>\n" for p in pages) + "</urlset>\n")
(OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nDisallow: /404.html\nSitemap: {DOMAIN}/sitemap.xml\n")
print("Built", len(pages) + 2, "pages")
