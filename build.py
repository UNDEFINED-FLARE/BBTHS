#!/usr/bin/env python3
"""Builds the static pages of the Bopedi Bapedi Technical High School website.
Shared header, footer and metadata live here; repeatable content (news, photos,
programmes, documents, gallery) lives in assets/js/content.js.
Run:  python3 build.py
"""
from pathlib import Path

DOMAIN = "https://www.bopedibapedi.co.za"   # TODO: replace with the real domain once registered
NAME = "Bopedi Bapedi Technical High School"
PHONE, PHONE_INTL = "013 219 0004", "+27132190004"
CELL, CELL_INTL = "082 394 9715", "+27823949715"
EMAIL = "bopedibapedi@gmail.com"
ADDRESS = "Stand 84, Makgophong Section, Ga-Marishane, Sekhukhune, Limpopo, 1064"
FACEBOOK = "https://www.facebook.com/people/Bopedi-Bapedi-Technical-High-School-BB/100083206876856/"
OUT = Path(__file__).parent

NAV = [("index.html", "Home"), ("about.html", "About Us"), ("academics.html", "Academics"),
       ("departments.html", "Departments"), ("admissions.html", "Admissions"),
       ("school-life.html", "School Life"), ("news.html", "News & Events"), ("contact.html", "Contact")]
# pages that belong under a nav item for the active indicator
PARENT = {"history.html": "about.html", "vision.html": "about.html", "facilities.html": "about.html",
          "article.html": "news.html", "gallery.html": "school-life.html"}

def emblem(cls="emblem", w=56, h=56):
    return f'<img class="{cls}" src="images/emblem.jpg" alt="{NAME} emblem" width="{w}" height="{h}">'

def brand():
    return f'<a class="brand" href="index.html" aria-label="{NAME}, home">{emblem()}<span><b>BOPEDI BAPEDI</b><small>TECHNICAL HIGH SCHOOL</small></span></a>'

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
<meta name="theme-color" content="#071D49">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{NAME}">
<meta property="og:title" content="{full}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{DOMAIN}/images/emblem.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="images/emblem.jpg" type="image/jpeg">
<link rel="apple-touch-icon" href="images/emblem.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>'''

def header(slug):
    active = PARENT.get(slug, slug)
    cur = lambda h: ' aria-current="page"' if h == active else ''
    links = "".join(f'<a href="{h}"{cur(h)}>{t}</a>' for h, t in NAV)
    mlinks = "".join(f'<a class="m" href="{h}"{cur(h)}>{t}</a>' for h, t in NAV)
    return f'''
<div class="util"><div class="wrap"><div class="left"><a href="tel:{PHONE_INTL}">Tel {PHONE}</a><a href="mailto:{EMAIL}">{EMAIL}</a></div><span class="motto">Credo ut intelligam</span></div></div>
<header class="header"><div class="wrap">{brand()}
<nav class="nav" aria-label="Main navigation">{links}<a class="btn btn-navy" href="contact.html">Contact the school</a></nav>
<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="mnav"><i aria-hidden="true"></i>Menu</button>
</div></header>
<nav class="mnav" id="mnav" aria-label="Mobile navigation">
<div class="top">{brand()}<button class="close" type="button">Close</button></div>
{mlinks}
<a class="btn btn-gold" href="contact.html">Contact the school</a>
<div class="meta">{ADDRESS}<br><a href="tel:{PHONE_INTL}" style="color:#fff">{PHONE}</a></div>
</nav>'''

def footer():
    return f'''
<footer class="footer"><div class="wrap">
<div class="fgrid">
  <div>{brand()}<p class="motto">Credo ut intelligam</p><p class="small">I believe that I may understand.</p></div>
  <div><h4>The School</h4><ul><li><a href="about.html">About us</a></li><li><a href="history.html">History &amp; leadership</a></li><li><a href="vision.html">Vision &amp; mission</a></li><li><a href="facilities.html">Facilities</a></li><li><a href="gallery.html">Gallery</a></li></ul></div>
  <div><h4>Learning</h4><ul><li><a href="academics.html">Academic programmes</a></li><li><a href="departments.html">Departments</a></li><li><a href="admissions.html">Admissions</a></li><li><a href="admissions.html#downloads">Downloads</a></li><li><a href="news.html">News &amp; events</a></li></ul></div>
  <div><h4>Contact</h4><ul><li>{ADDRESS}</li><li>P.O. Box 61, Marishane, 1064</li><li><a href="tel:{PHONE_INTL}">{PHONE}</a></li><li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li><a href="{FACEBOOK}" target="_blank" rel="noopener">Facebook</a></li></ul></div>
</div>
<div class="fbase"><span>© <span data-year></span> {NAME}. EMIS 924640064.</span><span><a href="privacy.html">Privacy notice (POPIA)</a> · Website by <a href="https://www.webbex.co.za" target="_blank" rel="noopener">WEBBEX Solutions</a></span></div>
</div></footer>
<script src="assets/js/content.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>'''

def phero(title, intro, crumbs):
    c = '<li><a href="index.html">Home</a></li>' + "".join(
        f'<li><a href="{h}">{t}</a></li>' if h else f'<li aria-current="page">{t}</li>' for h, t in crumbs)
    return f'''<section class="phero"><div class="wrap"><nav aria-label="Breadcrumb"><ol class="crumbs">{c}</ol></nav><h1>{title}</h1><p>{intro}</p></div></section>'''

def ph(key, label, cls="", style=""):
    st = f' style="{style}"' if style else ''
    return f'<div class="{cls}" data-photo="{key}" data-label="{label}"{st}></div>'

def write(slug, title, desc, body):
    (OUT / slug).write_text(head(slug, title, desc) + header(slug) + '\n<main id="main">\n' + body + '\n</main>' + footer(), encoding="utf-8")

ICON_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></g></svg>'

# ---------------------------------------------------------------- HOME
write("index.html", "Home",
  "Bopedi Bapedi Technical High School is a public technical high school for Grades 8 to 12 in Ga-Marishane, Sekhukhune, Limpopo.",
f'''
<section class="hero">
  {ph("hero", "School campus photograph")}
  <div class="wrap">
    <div>
      <p class="kicker">Ga-Marishane · Sekhukhune · Limpopo</p>
      <h1><span>Building Knowledge.</span><span>Developing Skills.</span><span>Shaping Futures.</span></h1>
      <p>Welcome to Bopedi Bapedi Technical High School, where education, discipline and technical skills empower learners to become confident contributors to society.</p>
      <div class="actions"><a class="btn btn-gold" href="about.html">Explore our school</a><a class="btn btn-ghost" href="contact.html">Contact us</a></div>
    </div>
    <div class="seal"><div class="ring">{emblem(w=136,h=136)}</div><em>Credo ut intelligam</em></div>
  </div>
</section>
<section class="facts" aria-label="School at a glance"><ul class="wrap">
  <li><b>Grades 8–12</b><span>Senior and FET phases</span></li>
  <li><b>Public school</b><span>Technical high school</span></li>
  <li><b>Sekhukhune</b><span>Makhuduthamaga, Limpopo</span></li>
  <li><b>EMIS 924640064</b><span>Department of Education</span></li>
</ul></section>

<section class="band"><div class="wrap split">
  <div class="framed rv">{ph("welcome", "School building or assembly photograph")}</div>
  <div class="rv">
    <p class="kicker">Welcome</p>
    <h2>Welcome to Bopedi Bapedi Technical High School</h2>
    <p class="lede">A public technical high school serving learners and families of Ga-Marishane and the wider Sekhukhune community, from Grade 8 through to the National Senior Certificate.</p>
    <p>The school takes its name from Bopedi, the traditional homeland of the Bapedi people, and its motto from the Latin <em>Credo ut intelligam</em>: “I believe that I may understand.”</p>
    <div class="vm">
      <div><h4>Our vision</h4><p class="tbc">To be supplied by the school.</p></div>
      <div><h4>Our mission</h4><p class="tbc">To be supplied by the school.</p></div>
    </div>
    <h4 style="margin-bottom:10px">Our values <span class="flag">To be confirmed</span></h4>
    <div class="values" data-values></div>
    <p style="margin-top:28px"><a class="link" href="about.html">Read more about the school</a></p>
  </div>
</div></section>

<section class="band tint"><div class="wrap">
  <div class="shead rv"><div><p class="kicker">Academics</p><h2>Education That Prepares Learners for the Future</h2></div>
  <p class="lede">Learners build a strong foundation in Grades 8 and 9, then follow a stream towards the National Senior Certificate. Subjects shown are as publicly listed; the school will confirm combinations.</p></div>
  <div id="prog-home"></div>
  <div class="core rv"><b>Compulsory for all learners:</b> <ul class="subj" style="margin:0" data-core></ul></div>
</div></section>

<section class="band"><div class="wrap">
  <div class="shead rv"><div><p class="kicker">Facilities</p><h2>An Environment for Learning and Growth</h2></div>
  <p class="lede">Facilities are listed for the school to confirm. Only confirmed facilities will be shown once the site goes live.</p></div>
  <div class="mosaic" data-facilities="home"></div>
  <p style="margin-top:28px"><a class="link" href="facilities.html">All facilities</a></p>
</div></section>

<section class="band tint"><div class="wrap">
  <div class="shead rv"><div><p class="kicker">News &amp; events</p><h2>What’s Happening at Bopedi Bapedi</h2></div>
  <p class="to-end"><a class="btn btn-line" href="news.html">View all news</a></p></div>
  <div class="news-wrap" id="news-home"><div class="skel"></div><div class="skel"></div></div>
</div></section>

<section class="band"><div class="wrap">
  <div class="shead rv"><div><p class="kicker">School life</p><h2>More than the classroom</h2></div>
  <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap"><p class="lede" style="margin:0">Sport, culture, leadership and community. Activities shown are for the school to confirm.</p><div class="sc-ctrl"><button type="button" id="life-prev" aria-label="Previous">←</button><button type="button" id="life-next" aria-label="Next">→</button></div></div></div>
  <div class="scroller" id="life" tabindex="0" aria-label="School life"></div>
</div></section>

<section class="band navy"><div class="wrap">
  <div class="motto-block rv"><p class="kicker" style="justify-content:center">Our motto</p><blockquote>Credo ut intelligam</blockquote><p>I believe that I may understand.</p></div>
  <div class="hl rv" data-highlights></div>
</div></section>

<section class="band"><div class="wrap split even">
  <div class="rv">
    <p class="kicker">Admissions</p><h2>Your Future Starts Here</h2>
    <p class="lede">Admission to Bopedi Bapedi follows the Limpopo Department of Education’s admission process and the school’s admission policy.</p>
    <p>Application dates, requirements and any costs will be published here once confirmed by the school. Until then, please contact the school office.</p>
    <div class="enq"><b>Admissions enquiries</b><br>Telephone <a href="tel:{PHONE_INTL}">{PHONE}</a><br>Email <a href="mailto:{EMAIL}">{EMAIL}</a></div>
    <p style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-navy" href="admissions.html">Admissions information</a><a class="btn btn-line" href="contact.html">Contact the school</a></p>
  </div>
  <div class="rv"><h3>Downloads</h3><ul class="docs" data-docs></ul></div>
</div></section>

<section class="cta">{ph("cta", "Learners or school grounds photograph")}<div class="wrap rv">
  <p class="kicker on-dark" style="justify-content:center">Join us</p>
  <h2>Be Part of the Bopedi Bapedi Journey.</h2>
  <p>Discover a school committed to education, skills development and preparing learners for tomorrow.</p>
  <a class="btn btn-gold" href="contact.html">Get in touch</a>
</div></section>''')

# ---------------------------------------------------------------- ABOUT
write("about.html", "About Us",
  "About Bopedi Bapedi Technical High School: a public technical high school in Ga-Marishane, Sekhukhune, Limpopo.",
phero("About the School", "A public technical high school rooted in the heritage of Bopedi and focused on the future of its learners.", [(None, "About Us")]) + f'''
<section class="band"><div class="wrap split">
  <div class="framed rv">{ph("about", "Main school building photograph")}</div>
  <div class="rv">
    <p class="kicker">Who we are</p><h2>Rooted in Bopedi</h2>
    <p class="lede">Bopedi Bapedi Technical High School serves learners from Grade 8 to Grade 12 in Ga-Marishane, in the Makhuduthamaga Local Municipality of the Sekhukhune District.</p>
    <p>Our name honours Bopedi, the traditional land of the Bapedi people between the Olifants and Steelpoort rivers. Our motto, <em>Credo ut intelligam</em>, reminds every learner that understanding begins with belief in learning.</p>
    <p class="tbc">A fuller introduction to the school, in the principal’s words, to be supplied.</p>
  </div>
</div></section>
<section class="band tint"><div class="wrap split even">
  <div class="rv"><p class="kicker">At a glance</p><h2>School information</h2><p class="muted">Official details. Please contact the office if anything has changed.</p></div>
  <div class="rv"><table class="table"><tbody>
    <tr><th scope="row">School</th><td>{NAME}</td></tr>
    <tr><th scope="row">Type</th><td>Public technical high school</td></tr>
    <tr><th scope="row">Grades</th><td>8 to 12</td></tr>
    <tr><th scope="row">EMIS number</th><td>924640064</td></tr>
    <tr><th scope="row">Physical address</th><td>{ADDRESS}</td></tr>
    <tr><th scope="row">Postal address</th><td>P.O. Box 61, Marishane, 1064</td></tr>
    <tr><th scope="row">Municipality</th><td>Makhuduthamaga Local Municipality</td></tr>
    <tr><th scope="row">Telephone</th><td><a href="tel:{PHONE_INTL}">{PHONE}</a></td></tr>
    <tr><th scope="row">Email</th><td><a href="mailto:{EMAIL}">{EMAIL}</a></td></tr>
    <tr><th scope="row">Founded</th><td><span class="tbc">Year to be supplied</span></td></tr>
  </tbody></table></div>
</div></section>
<section class="band"><div class="wrap"><div class="rows">
  <div class="row rv"><h3>History &amp; leadership</h3><p>How the school began and the people who lead it today.</p><a class="link" href="history.html">Read</a></div>
  <div class="row rv"><h3>Vision &amp; mission</h3><p>What the school stands for and the values it lives by.</p><a class="link" href="vision.html">Read</a></div>
  <div class="row rv"><h3>Facilities</h3><p>The spaces where our learners learn, practise and play.</p><a class="link" href="facilities.html">View</a></div>
  <div class="row rv"><h3>Gallery</h3><p>Photographs of school life.</p><a class="link" href="gallery.html">View</a></div>
</div></div></section>''')

# ---------------------------------------------------------------- HISTORY
write("history.html", "History and Leadership",
  "The history and leadership of Bopedi Bapedi Technical High School.",
phero("History &amp; Leadership", "The story of the school and the people who guide it.", [("about.html", "About Us"), (None, "History &amp; Leadership")]) + f'''
<section class="band"><div class="wrap split">
  <div class="rv"><p class="kicker">Our history</p><h2>Milestones</h2><p class="muted">The school must supply and verify these milestones before publication.</p></div>
  <ol class="timeline rv">
    <li><b><span class="tbc">Year</span></b>School founded. <span class="tbc">Details to be supplied.</span></li>
    <li><b><span class="tbc">Year</span></b>Became a technical high school. <span class="tbc">Details to be supplied.</span></li>
    <li><b><span class="tbc">Year</span></b>Key milestone. <span class="tbc">Details to be supplied.</span></li>
    <li><b>Today</b>Serving learners from Grade 8 to Grade 12 in Ga-Marishane.</li>
  </ol>
</div></section>
<section class="band tint"><div class="wrap split">
  <div class="rv"><p class="kicker">Leadership</p><h2>School leadership</h2><p class="muted">Names and photographs to be confirmed by the school before publication.</p></div>
  <div class="rv">
    <div class="person">{ph("", "Principal")}<div><b>Principal</b><span class="tbc">Name to be confirmed</span></div></div>
    <div class="person">{ph("", "Deputy")}<div><b>Deputy Principal</b><span class="tbc">Name to be supplied</span></div></div>
    <div class="person">{ph("", "SGB")}<div><b>School Governing Body Chairperson</b><span class="tbc">Name to be supplied</span></div></div>
    <div class="person">{ph("", "RCL")}<div><b>Representative Council of Learners</b><span class="tbc">To be supplied</span></div></div>
  </div>
</div></section>
<section class="band"><div class="wrap prose rv"><h2>Principal’s message</h2><p class="tbc">A welcome message from the principal, to be supplied by the school.</p></div></section>''')

# ---------------------------------------------------------------- VISION
write("vision.html", "Vision and Mission",
  "The vision, mission, values and motto of Bopedi Bapedi Technical High School.",
phero("Vision &amp; Mission", "What we aim for, how we work and the values we live by.", [("about.html", "About Us"), (None, "Vision &amp; Mission")]) + '''
<section class="band"><div class="wrap split even">
  <div class="rv"><p class="kicker">Vision</p><h2>Where we are going</h2><p class="lede tbc">The school’s official vision statement, to be supplied.</p></div>
  <div class="rv"><p class="kicker">Mission</p><h2>How we get there</h2><p class="lede tbc">The school’s official mission statement, to be supplied.</p></div>
</div></section>
<section class="band navy"><div class="wrap"><div class="motto-block rv" style="margin-bottom:0"><p class="kicker" style="justify-content:center">Motto</p><blockquote>Credo ut intelligam</blockquote><p>I believe that I may understand.</p></div></div></section>
<section class="band"><div class="wrap">
  <div class="shead rv"><div><p class="kicker">Values</p><h2>What we stand for</h2></div><p class="muted">Placeholder values. The school must confirm its official values.</p></div>
  <div class="values rv" data-values></div>
</div></section>''')

# ---------------------------------------------------------------- ACADEMICS
write("academics.html", "Academic Programmes",
  "Academic programmes and subjects at Bopedi Bapedi Technical High School, Grades 8 to 12.",
phero("Academic Programmes", "A strong foundation in Grades 8 and 9, then a focused stream towards the National Senior Certificate.", [(None, "Academics")]) + '''
<section class="band"><div class="wrap split even">
  <div class="rv"><p class="kicker">Senior Phase</p><h2>Grades 8 &amp; 9</h2><p>Learners study across all learning areas, including Technology, Economic and Management Sciences and Social Sciences, before choosing a stream for Grade 10.</p></div>
  <div class="rv"><p class="kicker">FET Phase</p><h2>Grades 10 to 12</h2><p>Learners follow a stream of subjects leading to the National Senior Certificate (NSC), preparing them for university, TVET college or the workplace.</p></div>
</div></section>
<section class="band tint"><div class="wrap"><div id="prog-full"></div>
  <div class="core rv"><b>Compulsory for all learners:</b> <ul class="subj" style="margin:0" data-core></ul></div>
</div></section>
<section class="band"><div class="wrap rows">
  <div class="row rv"><h3>Departments</h3><p>How teaching is organised across the school.</p><a class="link" href="departments.html">View departments</a></div>
  <div class="row rv"><h3>Admissions</h3><p>How to apply for Grade 8 and Grade 10.</p><a class="link" href="admissions.html">Admissions</a></div>
</div></section>''')

# ---------------------------------------------------------------- DEPARTMENTS
write("departments.html", "Departments",
  "Teaching departments at Bopedi Bapedi Technical High School.",
phero("Departments", "Teaching at Bopedi Bapedi is organised into departments. The structure below is for the school to confirm.", [("academics.html", "Academics"), (None, "Departments")]) + '''
<section class="band"><div class="wrap"><div class="rows" id="depts"></div>
<p class="small muted" style="margin-top:20px">Department names and Heads of Department to be confirmed by the school.</p></div></section>''')

# ---------------------------------------------------------------- ADMISSIONS
write("admissions.html", "Admissions",
  "How to apply to Bopedi Bapedi Technical High School: process, documents and enquiries.",
phero("Admissions", "Everything parents and learners need to apply. Dates, requirements and any costs will be published once confirmed by the school.", [(None, "Admissions")]) + f'''
<section class="band"><div class="wrap split even">
  <div class="rv">
    <p class="kicker">How to apply</p><h2>The application process</h2>
    <ol class="steps">
      <li><h4>Check that applications are open</h4><p>Dates: <span class="tbc">to be confirmed by the school</span>.</p></li>
      <li><h4>Get the application form</h4><p>Download it below when available, or collect it from the school office.</p></li>
      <li><h4>Prepare the supporting documents</h4><p>See the requirements list. <span class="tbc">To be confirmed by the school.</span></p></li>
      <li><h4>Submit the application</h4><p>Hand it in at the school office during office hours.</p></li>
      <li><h4>Receive the outcome</h4><p>The school will contact you about the result of your application.</p></li>
    </ol>
  </div>
  <div class="rv">
    <p class="kicker">Requirements</p><h2>Documents usually required</h2>
    <p class="muted">Typical documents for South African public school admission. <span class="tbc">The school must confirm its own list.</span></p>
    <ul class="ruled">
      <li>Learner’s birth certificate or ID</li><li>Latest school report</li><li>Parent or guardian ID</li><li>Proof of residence</li><li>Transfer card, if moving from another school</li><li>Immunisation record (Grade 8)</li>
    </ul>
  </div>
</div></section>
<section class="band tint" id="downloads"><div class="wrap split">
  <div class="rv"><p class="kicker">Downloads</p><h2>Forms &amp; documents</h2><p class="muted">Documents marked “From school office” have not been uploaded yet.</p></div>
  <div class="rv"><ul class="docs" data-docs></ul></div>
</div></section>
<section class="band"><div class="wrap split">
  <div class="rv"><p class="kicker">Questions</p><h2>Frequently asked</h2></div>
  <div class="rv">
    <details><summary>When do applications open?</summary><p><span class="tbc">To be confirmed by the school.</span> Dates are announced in News &amp; Events.</p></details>
    <details><summary>Are there school fees?</summary><p><span class="tbc">To be confirmed by the school.</span></p></details>
    <details><summary>How are Grade 10 streams chosen?</summary><p><span class="tbc">To be confirmed by the school.</span></p></details>
    <details><summary>Where do I hand in the application?</summary><p>At the school office: {ADDRESS}.</p></details>
  </div>
</div></section>
<section class="band navy"><div class="wrap split even">
  <div class="rv"><h2>Admissions enquiries</h2><p class="lede">The school office will help with any questions about applying.</p></div>
  <div class="rv"><ul class="ruled" style="border-color:var(--line-d)"><li style="border-color:var(--line-d)"><span>Telephone</span><a href="tel:{PHONE_INTL}" style="color:var(--gold)">{PHONE}</a></li><li style="border-color:var(--line-d)"><span>Email</span><a href="mailto:{EMAIL}" style="color:var(--gold)">{EMAIL}</a></li></ul><a class="btn btn-gold" href="contact.html">Contact the school</a></div>
</div></section>''')

# ---------------------------------------------------------------- FACILITIES
write("facilities.html", "School Facilities",
  "Facilities at Bopedi Bapedi Technical High School.",
phero("School Facilities", "The spaces where learners learn, practise and play. Each facility is listed for the school to confirm.", [("about.html", "About Us"), (None, "Facilities")]) + '''
<section class="band"><div class="wrap"><div class="mosaic" data-facilities="all"></div>
<p class="small muted" style="margin-top:20px">Remove any facility the school does not have before publishing. Replace placeholders with real photographs.</p></div></section>''')

# ---------------------------------------------------------------- SCHOOL LIFE
write("school-life.html", "School Life",
  "Sport, culture, leadership and community at Bopedi Bapedi Technical High School.",
phero("School Life", "Learning at Bopedi Bapedi goes beyond the classroom. Activities are listed for the school to confirm.", [(None, "School Life")]) + '''
<section class="band"><div class="wrap">
  <div class="shead rv"><div><p class="kicker">Beyond the classroom</p><h2>Sport, culture &amp; leadership</h2></div><div class="sc-ctrl" style="justify-self:start"><button type="button" id="life-prev" aria-label="Previous">←</button><button type="button" id="life-next" aria-label="Next">→</button></div></div>
  <div class="scroller" id="life" tabindex="0" aria-label="School life"></div>
</div></section>
<section class="band tint"><div class="wrap rows">
  <div class="row rv"><h3>Gallery</h3><p>Photographs from across the school year.</p><a class="link" href="gallery.html">View gallery</a></div>
  <div class="row rv"><h3>News &amp; events</h3><p>Results, fixtures and upcoming events.</p><a class="link" href="news.html">Read news</a></div>
</div></section>''')

# ---------------------------------------------------------------- NEWS
write("news.html", "School News",
  "News, announcements, events and examination notices from Bopedi Bapedi Technical High School.",
phero("News &amp; Events", "Announcements, events, examination notices and achievements.", [(None, "News &amp; Events")]) + f'''
<section class="band"><div class="wrap">
  <div class="tools"><label class="search"><span class="sr">Search news</span>{ICON_SEARCH}<input id="news-q" type="search" placeholder="Search news" autocomplete="off"></label><span id="news-count" class="small muted" role="status"></span></div>
  <div class="chips" id="news-cats" style="margin-bottom:34px" role="group" aria-label="Filter by category"></div>
  <div class="grid-n" id="news-index"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>
</div></section>''')

# ---------------------------------------------------------------- ARTICLE
write("article.html", "News Article",
  "News from Bopedi Bapedi Technical High School.",
'''<section class="phero"><div class="wrap"><nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="index.html">Home</a></li><li><a href="news.html">News &amp; Events</a></li><li aria-current="page" id="art-crumb">Article</li></ol></nav><h1 id="art-title">Loading article…</h1><p id="art-meta"></p></div></section>
<section class="band"><div class="wrap"><article class="article" id="article"><div class="skel"></div></article></div></section>''')

# ---------------------------------------------------------------- GALLERY
write("gallery.html", "Gallery",
  "Photographs of school life at Bopedi Bapedi Technical High School.",
phero("Gallery", "Moments from the school year. Photographs of learners are published only with permission.", [("school-life.html", "School Life"), (None, "Gallery")]) + '''
<section class="band"><div class="wrap">
  <div class="chips" id="gal-cats" style="margin-bottom:30px" role="group" aria-label="Filter gallery">
    <button class="chip" type="button" aria-pressed="true" data-c="all">All</button><button class="chip" type="button" aria-pressed="false" data-c="academic">Academic</button><button class="chip" type="button" aria-pressed="false" data-c="sport">Sport</button><button class="chip" type="button" aria-pressed="false" data-c="culture">Culture</button><button class="chip" type="button" aria-pressed="false" data-c="events">Events</button>
  </div>
  <div class="gal" id="gallery"></div>
</div></section>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo viewer"><div class="in"><div id="lb-photo" class="photo"></div><div class="bar"><button type="button" id="lb-prev">← Previous</button><span id="lb-cap"></span><button type="button" id="lb-next">Next →</button></div><p style="text-align:center;margin-top:14px"><button type="button" id="lb-close">Close</button></p></div></div>''')

# ---------------------------------------------------------------- CONTACT
write("contact.html", "Contact Us",
  "Contact Bopedi Bapedi Technical High School in Ga-Marishane: telephone, email, address and enquiry form.",
phero("Contact Us", "Parents, learners, alumni and partners are welcome to contact the school office.", [(None, "Contact")]) + f'''
<section class="band"><div class="wrap split even">
  <div class="rv">
    <p class="kicker">School office</p><h2>Get in touch</h2>
    <ul class="c-list">
      <li><small>Telephone</small><a href="tel:{PHONE_INTL}">{PHONE}</a></li>
      <li><small>Cellphone (listed on the school’s Facebook page)</small><a href="tel:{CELL_INTL}">{CELL}</a></li>
      <li><small>Email</small><a href="mailto:{EMAIL}">{EMAIL}</a></li>
      <li><small>Physical address</small>{ADDRESS}</li>
      <li><small>Postal address</small>P.O. Box 61, Marishane, 1064</li>
      <li><small>Office hours</small><span class="tbc" data-hours>To be confirmed</span></li>
      <li><small>Social media</small><a href="{FACEBOOK}" target="_blank" rel="noopener">Facebook</a></li>
    </ul>
    <a class="btn btn-line" href="https://maps.google.com/?q=-24.7271,29.7535" target="_blank" rel="noopener">Open in Google Maps</a>
  </div>
  <div class="form rv">
    <h3>Send an enquiry</h3>
    <form id="contact-form" novalidate>
      <div class="hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
      <div class="field"><label for="f-name">Full name *</label><input id="f-name" name="name" autocomplete="name" required><p class="msg" role="alert"></p></div>
      <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"><p class="msg" role="alert"></p></div>
      <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email"><p class="msg" role="alert"></p></div>
      <div class="field"><label for="f-topic">Enquiry about</label><select id="f-topic" name="topic"><option>Admissions</option><option>Academic matters</option><option>General enquiry</option><option>Alumni</option><option>Partnerships &amp; donations</option></select></div>
      <div class="field"><label for="f-msg">Message *</label><textarea id="f-msg" name="message" required></textarea><p class="msg" role="alert"></p></div>
      <label class="check"><input type="checkbox" name="consent"> <span>I agree that the school may use these details only to respond to my enquiry. See the <a href="privacy.html">privacy notice</a>. *</span></label>
      <p style="margin-top:22px"><button class="btn btn-navy" type="submit" style="width:100%">Send message</button></p>
      <p class="small muted">Please do not include learners’ ID numbers or medical information in this form.</p>
      <div class="status" id="form-status" role="status" aria-live="polite"></div>
    </form>
  </div>
</div></section>''')

# ---------------------------------------------------------------- PRIVACY
write("privacy.html", "Privacy Notice",
  "How Bopedi Bapedi Technical High School handles personal information on this website (POPIA).",
phero("Privacy Notice", "How this website handles personal information, in line with the Protection of Personal Information Act (POPIA).", [(None, "Privacy")]) + f'''
<section class="band"><div class="wrap prose">
<p class="flag">Draft for the school to review and approve</p>
<h2>What we collect</h2><p>When you use the contact form, we collect your name, contact details and message so that the school can respond to your enquiry. We do not collect personal information about learners through this website.</p>
<h2>How we use it</h2><p>Your information is used only to respond to your enquiry. It is not sold or shared for marketing.</p>
<h2>Photographs of learners</h2><p>Photographs of learners are published only with the consent of a parent or guardian. To ask for a photograph to be removed, contact the school office.</p>
<h2>Your rights</h2><p>You may ask to see, correct or delete the personal information the school holds about you from this website.</p>
<h2>Contact</h2><p>Information Officer: <span class="tbc">name to be supplied</span><br>Email: <a href="mailto:{EMAIL}">{EMAIL}</a> · Telephone: <a href="tel:{PHONE_INTL}">{PHONE}</a></p>
</div></section>''')

# ---------------------------------------------------------------- 404
write("404.html", "Page not found",
  "The page you were looking for could not be found.",
'''<section class="band"><div class="wrap nf"><div><b>404</b><h1 style="font-size:clamp(2rem,5vw,3rem)">Page not found</h1><p class="lede" style="margin-inline:auto">The page may have moved or no longer exists.</p><p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:26px"><a class="btn btn-navy" href="index.html">Go to the homepage</a><a class="btn btn-line" href="contact.html">Contact the school</a></p></div></div></section>''')

# ---------------------------------------------------------------- sitemap + robots
pages = ["index.html", "about.html", "history.html", "vision.html", "academics.html", "departments.html",
         "admissions.html", "facilities.html", "school-life.html", "news.html", "gallery.html", "contact.html", "privacy.html"]
(OUT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "".join(f"  <url><loc>{DOMAIN}/{'' if p == 'index.html' else p}</loc></url>\n" for p in pages) + "</urlset>\n")
(OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nDisallow: /404.html\nSitemap: {DOMAIN}/sitemap.xml\n")
print("Built", len(pages) + 2, "pages")
