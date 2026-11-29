# Anupama Standalone Site — Build Report

Fresh build from scratch in ~/workspace/anupama-site/ — plain HTML/CSS/JS, no build step. NOT Dentist OS repo.

## v3 — Multi-page + multi-functional (2026-11-30)

Founder scope: multi-page site + booking flow + patient portal + admin CRM (all localStorage demo). BrightSmile style direction (warm pink/coral, rounded, playful premium) with Anupama brand. NO DEMO labels on public pages — site looks live.

### Pages
- `index.html` — Home: hero + booking card, services band (6 cards + 11 chips from store), Meet Your Doctor (real photo), patient stories (Google reviews panel), schedule block, FAQ (8), blog preview, contact strip
- `services.html` — all 17 treatments with detail sections (what it is, what to expect, price text, Book CTA per treatment), jump chips, grouped Dental / Facial Aesthetics
- `doctor.html` — About Dr. Anupama: real photo, bio, credentials, awards photo + community work
- `blog.html` + `article.html?id=…` — 3 seeded full articles (root canal signs, whitening truth, cleaning frequency), rendered from store so admin edits reflect live
- `contact.html` — clinic details, map link, contact form → saves lead + WhatsApp send option
- `book.html` — 4-step booking: treatment → date/time slots (generated from clinic timings, Sunday closed, booked/past slots disabled) → name/mobile → review → saved locally + WhatsApp request with booking ID
- `portal.html` — patient portal: enter mobile → see own bookings, cancel option
- `admin.html` — demo CRM: login (password `admin123`, shown on screen as "Demo login"), Dashboard counts + upcoming, Appointments (status change/delete), Patients (add/delete), Leads (status/delete), Services price-text edit, Blog add/edit/delete, Settings (phone, timings, slot length — booking slots follow settings). Seeded with 3 sample appointments + 3 sample patients + 1 sample lead, all badged "Sample" in admin only.

### JS (js/)
- `store.js` — localStorage data layer + seed (17 services, 3 articles, settings, samples), slot generation, WhatsApp link builder
- `common.js` reveal + active nav · `home.js` services/blog render · `services.js` · `blog.js` list+article · `contact.js` lead save · `booking.js` 4-step flow · `portal.js` · `admin.js` full CRM

### Photos — provenance (founder update: real photos, no labels)
- `assets/doctor.jpg` — **her real photo from her own website gallery** (dranupamasoni.com/assets/front/images/g.jpg — certificate ceremony, tricolour saree). Used in Home + Doctor page.
- `assets/award.jpg` — **her real photo from her own website gallery** (…/g7.jpg — Indian Dental Divas Awards, her name on screen). Doctor page.
- `assets/whitening.jpg` — Pexels stock smiling patient (hero). No label per founder order.
- `assets/cleaning.jpg` + 7 more Pexels stock in assets/ (treatment visuals, currently unused by v3 pages except hero).
- NOT used, with reasons: her website portrait (white coat, embroidered name — described in audit) could not be fetched (site page fetch failed from this environment; only gallery image URLs surfaced via image search). Twitter-profile and news-site portrait candidates were downloaded and viewed but identity could not be confirmed against her gallery photos, so they were rejected rather than risk a wrong person's face. Instagram/Google photos not directly fetchable here. **Doctor to confirm/replace portrait at visit** — swap is one file (assets/doctor.jpg).
- Her gallery before/after image (g26.jpg) deliberately NOT used (banned).

### Checks (v3, run 2026-11-30)
- Node logic test 17/17 PASS: seed counts, Sunday closed, Monday 11 slots (10:00–18:30), booked slot disabled, cancel frees slot, patient auto-add, portal lookup, price edit + article add persist, WhatsApp digits-only
- All 9 JS files `node --check` OK; all 9 HTML pages parse clean; JSON-LD valid; every local href/src exists
- Banned grep CLEAN across all HTML+JS (best/painless/guaranteed/perfect/permanent/offer/discount); "100%" absent from HTML; word "demo" absent from all public pages (only admin "Demo login")
- Local server: all 9 pages + CSS + JS + photos HTTP 200
- No fake prices (all "Price on consultation"), no fake public reviews/testimonials, no before/after

### Honest limits
- Static demo: all data in browser localStorage — bookings/leads do NOT reach the clinic unless the patient also sends the WhatsApp message; admin data lives only in that browser
- Booking "confirmation" is clinic-side (call/WhatsApp) by design; portal shows website bookings only
- Doctor portrait = her gallery ceremony photo, not a clinic coat portrait (see provenance above — confirm at visit)
- Google reviews link is a Maps search, not her exact listing URL
- Visual/browser + iPhone check NOT done (no headless browser in this env) — parent/founder to eyeball after deploy
- Not deployed (per instructions — parent deploys via git push master)

## v2 — BrightSmile-style redesign (2026-11-30)
Single-page warm pink/coral redesign: hero with smiling photo + booking above fold, plum services band with 6 icon cards, Meet Your Doctor, Google-reviews stories panel, schedule block, FAQ, blog, contact. Superseded by v3 (style + structure carried forward).

## v1 — original build (2026-11-30)
Red/pink Playfair+Inter single page. Superseded.
