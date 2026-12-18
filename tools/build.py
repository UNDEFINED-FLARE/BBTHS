"""Builds the static pages of the shop from one shared layout.

Run from the repository root:  python3 tools/build.py
Edit the STORE details below (and js/store.js for products and prices),
then run it again. The output is plain HTML, so every page works without
JavaScript for search engines and payment-provider reviewers.
"""
import html, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent

# ---- Store details: fill these in before applying for a payment account ----
STORE = {
    "name": "Ama",
    "tagline": "Heritage, worn.",
    "owner": "Karabo Kekana",        # your full legal name (or business name)
    "email": "",        # a contact address you check daily
    "phone": "060 892 1150",        # a number buyers can call or WhatsApp
    "address": "",      # a physical address (ECTA section 43 requires one)
    "city": "Thohoyandou, Limpopo",
}
MISSING = "<span class=\"todo\">To be added</span>"


def val(key):
    v = STORE.get(key, "").strip()
    return html.escape(v) if v else MISSING


LOGO = ('<svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5"/>'
        '<g fill="#fff"><rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="4.5" rx="1.6"/>'
        '<rect x="4" y="13.5" width="7" height="6.5" rx="1.6"/><rect x="13.5" y="11" width="6.5" height="9" rx="1.6"/></g></svg>')

BAG_ICON = ('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" '
            'stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>')


def page(slug, title, body, desc="T-shirts printed with heritage. Shipped from Limpopo.", script=True, js_file="store.js", robots=""):
    name = html.escape(STORE["name"])
    full = f"{html.escape(title)} | {name}" if title else f"{name}: {html.escape(STORE['tagline'])}"
    js = f'<script src="/js/{js_file}" defer></script>' if script else ""
    if robots:
        js += f'\n<meta name="robots" content="{robots}">'
    return f"""<!doctype html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{full}</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="theme-color" content="#ffffff">
<meta property="og:title" content="{full}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="/img/og-crop.webp">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/css/store.css">
{js}
</head>
<body data-page="{slug}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="/" aria-label="{name} home">{LOGO}<span>{name}</span></a>
    <nav class="nav" aria-label="Main">
      <a href="/#shop">Shop</a>
      <a href="/#story">Story</a>
      <a href="/help.html">Help</a>
    </nav>
    <a class="bag-link" href="/bag.html" aria-label="Your bag">{BAG_ICON}<span class="bag-count" data-bag-count hidden>0</span></a>
  </div>
</header>
<main id="main">
{body}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <div>
      <a class="brand" href="/">{LOGO}<span>{name}</span></a>
      <p class="muted">T-shirts printed with heritage. {html.escape(STORE['city'])}, South Africa.</p>
    </div>
    <nav aria-label="Shop information" class="foot-links">
      <a href="/help.html">Sizes and delivery</a>
      <a href="/returns.html">Returns and refunds</a>
      <a href="/terms.html">Terms of sale</a>
      <a href="/privacy.html">Privacy</a>
      <a href="/contact.html">Contact</a>
    </nav>
  </div>
  <div class="wrap foot-base muted">Sold by {val('owner')} &middot; Prices in South African rand (ZAR), VAT not charged.</div>
</footer>
</body>
</html>
"""


PAGES = {}

PAGES["index.html"] = page("home", "", """
<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-copy">
      <p class="eyebrow">The Heritage collection</p>
      <h1 class="display">Pots on her head became business in her hands.</h1>
      <p class="lead">Heavyweight cotton tees with a hand-drawn print of a woman carrying her ideas to market. Black or white, with or without the line that says it.</p>
      <div class="row">
        <a class="btn" href="#shop">Shop the collection</a>
        <a class="btn ghost" href="#story">Read the story</a>
      </div>
    </div>
    <figure class="hero-img"><img src="/img/circle-black-detail.webp" alt="Back of the black Heritage Circle tee: a woman in patterned dress holding a light bulb and a shopping bag, inside a patterned circle, with the quote underneath" width="960" height="1117" fetchpriority="high"></figure>
  </div>
</section>

<section class="wrap section" id="shop" aria-labelledby="shop-h">
  <div class="section-head">
    <h2 class="h1" id="shop-h">Shop</h2>
    <p class="muted" data-count></p>
  </div>
  <ul class="grid" data-grid></ul>
  <noscript><p class="muted">Turn on JavaScript to choose sizes and add to your bag.</p></noscript>
</section>

<section class="story" id="story" aria-labelledby="story-h">
  <div class="wrap story-in">
    <figure><img src="/img/line-black-front.webp" alt="Black Heritage Line tee with the figure drawn in white line, no circle" width="960" height="1229" loading="lazy"></figure>
    <div>
      <p class="eyebrow">The story</p>
      <h2 class="h1" id="story-h">Heritage is not behind her.</h2>
      <p class="quote">Pots on her head became business in her hands. Heritage is not behind her. She wears it.</p>
      <p>The print shows a woman mid-stride: patterned like the pottery around her feet, a light bulb in one hand and a shopping bag in the other. The baobab, the clay pots and the small figures beside her are the markets she grew up in. The bulb is the idea. The bag is the business.</p>
      <p>Every shirt is printed in black and white only, so the drawing does the talking.</p>
    </div>
  </div>
</section>

<section class="wrap section facts" aria-label="Shop facts">
  <div><h3 class="h3">Sizes S to XXL</h3><p class="muted">Regular unisex fit. <a href="/help.html#sizes">Size guide</a></p></div>
  <div><h3 class="h3">Printed for you</h3><p class="muted">Made to order, dispatched in 5 working days. <a href="/help.html#delivery">How it works</a></p></div>
  <div><h3 class="h3">Returns</h3><p class="muted">7 days to change your mind. <a href="/returns.html">Returns policy</a></p></div>
</section>
""")

PAGES["product.html"] = page("product", "Shirt", """
<div class="wrap section" data-product>
  <p class="muted" data-loading>Loading the shirt&hellip;</p>
</div>
""")

PAGES["bag.html"] = page("bag", "Your bag", """
<div class="wrap section narrow">
  <h1 class="h1">Your bag</h1>
  <div data-bag></div>
</div>
""")

PAGES["checkout.html"] = page("checkout", "Checkout", """
<div class="wrap section">
  <h1 class="h1">Checkout</h1>
  <div data-checkout><p class="muted" style="margin-top:16px">Loading&hellip;</p></div>
</div>
""", robots="noindex")

PAGES["order.html"] = page("order", "Your order", """
<div class="wrap section narrow">
  <div data-order><p class="muted">Loading&hellip;</p></div>
</div>
""", robots="noindex")

PAGES["admin.html"] = page("admin", "Shop admin", """
<div class="wrap section">
  <div data-admin><noscript>The admin needs JavaScript.</noscript></div>
</div>
""", js_file="admin.js", robots="noindex, nofollow")

PAGES["help.html"] = page("help", "Sizes and delivery", f"""
<article class="wrap section prose">
  <h1 class="h1">Sizes and delivery</h1>

  <h2 class="h2" id="sizes">Size guide</h2>
  <p>Regular unisex fit. Measure across the chest of a T-shirt that fits you well, armpit to armpit, and pick the closest size. Measurements are approximate and can vary by about 2 cm.</p>
  <div class="table-wrap"><table>
    <thead><tr><th>Size</th><th>Chest width (cm)</th><th>Length (cm)</th></tr></thead>
    <tbody>
      <tr><td>S</td><td>48</td><td>69</td></tr>
      <tr><td>M</td><td>51</td><td>72</td></tr>
      <tr><td>L</td><td>54</td><td>74</td></tr>
      <tr><td>XL</td><td>57</td><td>76</td></tr>
      <tr><td>XXL</td><td>60</td><td>78</td></tr>
    </tbody>
  </table></div>

  <h2 class="h2" id="care">Care</h2>
  <p>Wash inside out in cold water. Do not tumble dry or iron directly on the print.</p>

  <h2 class="h2" id="delivery">Delivery</h2>
  <ul>
    <li>We deliver anywhere in South Africa by courier. The delivery cost is shown before you pay.</li>
    <li>Every shirt is printed for you after you order. Orders are dispatched within 5 working days of payment. Courier delivery usually takes 2 to 5 working days after that.</li>
    <li>You can also collect in {html.escape(STORE['city'])} at no charge. We will contact you to arrange a time.</li>
    <li>If we cannot deliver your order within 30 days, you may cancel it and we will refund you in full.</li>
  </ul>

  <h2 class="h2" id="payment">Payment</h2>
  <p>Card payments will be taken on our payment provider's secure page. We never see or store your card details. Online payment is not open yet; see <a href="/bag.html">your bag</a> for the current status.</p>
</article>
""")

PAGES["returns.html"] = page("returns", "Returns and refunds", """
<article class="wrap section prose">
  <h1 class="h1">Returns and refunds</h1>
  <h2 class="h2">Changed your mind</h2>
  <p>You may cancel an online purchase within 7 days of receiving it, for any reason, as the Electronic Communications and Transactions Act allows. Return the shirt unworn, unwashed and with its tags. We refund the price within 30 days of receiving it back. You pay the cost of returning it.</p>
  <h2 class="h2">Wrong size</h2>
  <p>Within 7 days of delivery we will swap an unworn shirt for another size; we print the new one for you. You pay the return postage; we pay to send the new size.</p>
  <h2 class="h2">Faulty or wrong item</h2>
  <p>If a shirt is faulty or not what you ordered, tell us within 6 months of delivery. We will repair, replace or refund it, whichever you choose, as the Consumer Protection Act provides, and we pay the postage both ways.</p>
  <h2 class="h2">How refunds are paid</h2>
  <p>Refunds go back to the card or account you paid with. We do not refund in cash or store credit unless you ask for it.</p>
  <h2 class="h2">How to start a return</h2>
  <p>Contact us with your order number on the <a href="/contact.html">contact page</a>. We reply within 2 working days.</p>
</article>
""")

PAGES["terms.html"] = page("terms", "Terms of sale", f"""
<article class="wrap section prose">
  <h1 class="h1">Terms of sale</h1>
  <p class="muted">Last updated 18 December 2026</p>
  <h2 class="h2">Who you are buying from</h2>
  <p>This shop is run by {val('owner')}, {val('address')}. Contact: {val('email')}, {val('phone')}. These details are also on the <a href="/contact.html">contact page</a>.</p>
  <h2 class="h2">What we sell</h2>
  <p>Printed cotton T-shirts from our own designs, printed on demand after you order and sold to customers in South Africa. Photos show the actual designs; colours on screen can differ slightly from the fabric.</p>
  <h2 class="h2">Prices</h2>
  <p>Prices are in South African rand. The total you pay, including delivery, is shown before you pay. We are not registered for VAT and do not charge it. If a price on the site is clearly wrong, we will tell you before dispatch and you may cancel for a full refund.</p>
  <h2 class="h2">Your order</h2>
  <p>An order is accepted once payment succeeds and we send you a confirmation. Every shirt is printed on demand after you order, so sizes do not run out. If we cannot print your order, we refund you in full.</p>
  <h2 class="h2">Delivery, returns and refunds</h2>
  <p>See <a href="/help.html#delivery">Sizes and delivery</a> and <a href="/returns.html">Returns and refunds</a>. Nothing in these terms limits your rights under the Consumer Protection Act or the Electronic Communications and Transactions Act.</p>
  <h2 class="h2">Payment security</h2>
  <p>Payments are processed by our payment provider on its own secure page. We do not receive or store card details.</p>
  <h2 class="h2">Complaints</h2>
  <p>Contact us first; we aim to resolve complaints within 5 working days. If we cannot, you may approach the Consumer Goods and Services Ombud.</p>
</article>
""")

PAGES["privacy.html"] = page("privacy", "Privacy", f"""
<article class="wrap section prose">
  <h1 class="h1">Privacy</h1>
  <p class="muted">Last updated 18 December 2026</p>
  <p>This shop is run by {val('owner')} ("we"). We handle personal information under the Protection of Personal Information Act (POPIA).</p>
  <h2 class="h2">What we collect</h2>
  <ul>
    <li><strong>Your bag</strong> is kept only in your own browser. We do not receive it until you place an order.</li>
    <li><strong>When you order</strong>: your name, phone number, email and delivery address, so we can deliver and contact you about the order.</li>
    <li><strong>Payments</strong> are handled by our payment provider. We receive confirmation that you paid, not your card details.</li>
  </ul>
  <p>We do not use advertising trackers or sell your information.</p>
  <h2 class="h2">Who we share it with</h2>
  <p>Only the courier (to deliver your order) and the payment provider (to take your payment).</p>
  <h2 class="h2">How long we keep it</h2>
  <p>Order records are kept for 5 years for tax and consumer-law purposes, then deleted.</p>
  <h2 class="h2">Your rights</h2>
  <p>You may ask to see, correct or delete your information, or object to how we use it, by contacting {val('email')}. You may also complain to the Information Regulator (inforeg.org.za).</p>
</article>
""")

PAGES["contact.html"] = page("contact", "Contact", f"""
<article class="wrap section prose">
  <h1 class="h1">Contact</h1>
  <p>Questions about sizes, an order or a return? We reply within 2 working days.</p>
  <dl class="contact">
    <dt>Seller</dt><dd>{val('owner')}</dd>
    <dt>Email</dt><dd>{val('email')}</dd>
    <dt>Phone and WhatsApp</dt><dd>{val('phone')}</dd>
    <dt>Address</dt><dd>{val('address')}</dd>
  </dl>
</article>
""")

PAGES["404.html"] = page("404", "Page not found", """
<div class="wrap section narrow"><h1 class="h1">Page not found</h1><p class="muted">That page does not exist. <a href="/">Back to the shop</a></p></div>
""", script=False)

for name, text in PAGES.items():
    (ROOT / name).write_text(text, encoding="utf-8")
print("built", len(PAGES), "pages")
