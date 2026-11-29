# Anupama Standalone Site — Build Report (2026-11-30)

Fresh build from scratch in ~/workspace/anupama-site/ — plain HTML/CSS/JS, no build step. NOT Dentist OS repo.

## Files
- index.html — single page: header (red SVG logo redrawn, her image NOT copied), hero + booking form ABOVE THE FOLD, trust strip, 6 compact service cards + 11 more listed (17 total, all "Price on consultation"), doctor section, 8 FAQs, 3 demo blog articles with disclaimer, contact, minimal footer, sticky mobile bar (Call/WhatsApp/Book)
- style.css — red/pink premium theme, Playfair+Inter, reveal animations, hero glow drift, reduced-motion safe, mobile-first, 44px+ targets, safe-area
- script.js — reveal-on-scroll, booking form builds WhatsApp message (wa.me/917976346051 digits-only), honest "requested, not confirmed" wording, date min=today
- assets/ — 9 Pexels stock photos (copied from Dentist OS demo set), all labelled DEMO in UI

## Verified facts used
Phones 79763 46051 / 95717 50906 / 87640 60028, dranupamasoni@gmail.com, Medispa D-145 Amrapali Circle Vaishali Nagar Jaipur 302021, hours Mon–Sat 10:00–13:30 & 17:00–19:00 Sun closed, BDS 2004 / MDS Endodontics 2007 / Gold Medalist / Mrs Asia International–Mrs India 2018-19. SEO title/description + Dentist & FAQPage JSON-LD (validated).

## Checks
- Banned grep: CLEAN for words (best/painless/guaranteed/perfect/permanent/offer/discount). "100%" hits are CSS widths only, not claims.
- HTML parses OK, both JSON-LD blocks valid JSON.
- No fake prices, no fake reviews/stats, no copied photos.

## Honest gaps
- Booking form opens WhatsApp with prefilled request — no server/backend (static demo by design).
- Doctor photo is DEMO stock — real photo to come from doctor.
- Blog articles are demo summaries, not full articles.
- Not deployed (per instructions). Open index.html in browser to view.
