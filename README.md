# Bopedi Bapedi Technical High School: website

A static, multi-page website (HTML, CSS and plain JavaScript). It has no build tools or dependencies and runs on any web host (Apache, Nginx, Netlify, Vercel, cPanel).

## Edit content (no coding needed)
All school information, news, photos, programmes, facilities, documents and the gallery are in **`assets/js/content.js`**.

| To do this | Edit this |
|---|---|
| Add the official emblem | Put it in `images/` and set `SITE.emblem = "images/emblem.png"` |
| Add photos | Put them in `images/` and set the paths in `PHOTOS` (hero, welcome, programmes, facilities, life) |
| Publish news | Add an item to `NEWS` (id, date YYYY-MM-DD, category, title, intro, body) |
| Add downloads | Put PDFs in `documents/` and set `file` in `DOCUMENTS` |
| Show results | Set `value` in `HIGHLIGHTS` (verified figures only) |
| Turn on WhatsApp | Set `SITE.whatsapp` once the number is confirmed |
| Make the form send directly | Set `SITE.formEndpoint` (e.g. Formspree or a Supabase function). Without it, the form prepares an email. |

## Edit page layouts
Shared header, footer, metadata and page text are in `build.py`. After editing, run `python3 build.py` to regenerate the pages, `sitemap.xml` and `robots.txt`.
Set `DOMAIN` in `build.py` to the real domain before going live.

## What the school must supply (shown as highlighted placeholders)
Emblem file, photographs (with parental consent for learners), vision, mission, values, history and founding year, leadership names, Heads of Department, confirmed subject streams, confirmed facilities, admission dates and requirements, fees policy, office hours, verified results, official documents, a WhatsApp number, and the Information Officer for the privacy notice.

## Admin / CMS (next phase)
This version has no login, so nothing administrative is exposed. To let staff publish news and photos themselves, connect a headless CMS (e.g. Decap CMS with Git, or Supabase with authenticated admin pages).
