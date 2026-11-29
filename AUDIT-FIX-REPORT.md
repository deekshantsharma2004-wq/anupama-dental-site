# Anupama Site — Full Audit + Fix Report (2026-11-30)

Scope: `~/workspace/anupama-site/` — 9 pages + admin CRM (static, localStorage).
Method: automated HTML/CSS/JS audit script + Node logic tests (mocked localStorage, IST timezone, fixed clock) + local HTTP server checks. All checks re-run after fixes.

## Findings → Fixed → Verified

| # | Found (severity) | Fixed | Verified |
|---|---|---|---|
| 1 | **CRITICAL** `slotMins=0` in settings → infinite loop, page hang (proven: test timed out) | `generateSlots` clamps slotMins to 10–120; admin save also clamps | Node test: slotMins=0 → 11 sane slots, no hang ✓ |
| 2 | **MAJOR** `todayStr()` used UTC (`toISOString`) — wrong date in India 00:00–05:30 IST (proven: 01:00 IST returned previous day) | Local calendar date (getFullYear/Month/Date) | Node test at 2026-11-30 01:00 IST → `2026-11-30` ✓ |
| 3 | **MAJOR** Double-booking possible at confirm step (slot not re-checked) + double-click double-save | `AStore.isSlotFree()` re-check at confirm + confirm-click guard; taken slot → alert + back to slot step | Node: isSlotFree false/true correct; booked slot disabled ✓ |
| 4 | **MAJOR** XSS: user/admin text inserted via innerHTML unescaped (booking name, portal, blog title/body, home, services); admin `esc()` missed quotes (attribute breakout in price input) | Central `AStore.esc()` (incl. `"` `'`) used in booking, portal, blog, home, services, admin | Node: esc output exact-match ✓; grep: no raw user fields left in innerHTML |
| 5 | **MAJOR** Admin Settings phone/email/hours did NOT affect public pages (hardcoded HTML) — "controllable" claim was false for phone/hours text | `common.js` now rewrites tel:/wa.me/mailto links + `.clinic-phone/.clinic-email/.clinic-hours` text from Settings on every public page; booking re-reads settings per render | Code + classes present on index/contact/book; Node: waLink follows saved phone ✓ (visual browser check pending — parent) |
| 6 | **MAJOR** Admin could save banned claims (price text / blog) → public NDC-risk copy | `AStore.findBanned()` guard on Services save + Blog save with alert | Node: catches "Best…100%", clean text passes ✓ |
| 7 | **MAJOR** Mobile (<900px) had NO navigation — nav hidden, no menu button; Services/Doctor/Blog/Contact unreachable from header | Hamburger button + dropdown nav (`#mainNav.open`) with aria-expanded, closes on link tap | menuBtn present on all 8 public pages ✓ (visual check pending) |
| 8 | **MAJOR** Contrast FAIL: white on coral `#e0524a` = 3.84:1; white on WhatsApp green `#22c55e` = 2.28:1 | `--coral` → `#d63a30` (4.66:1), `--wa` → `#15803d` (5.02:1); brand red/pink identity unchanged in family | Computed ratios ✓ (WCAG AA ≥4.5) |
| 9 | article.html had **no static H1** (JS-injected only) → SEO/no-JS fail | Static `<h1 id="artTitle">` + date/text containers; JS fills them; Article JSON-LD injected | Re-audit: article.html h1=1 ✓ |
| 10 | admin.html had **2 H1** (login + dashboard) | Dashboard → `<h2 class="admin-title">` (same styling) | Re-audit: admin.html h1=1 ✓ |
| 11 | Tap targets <44px: `.btn-sm` 40px, `.svc-jump a` 40px, table inputs 40px | All → 44px | CSS grep ✓ |
| 12 | No keyboard focus style; no skip link | `:focus-visible` outline + skip-to-content link on all 9 pages + `main#main` | Present on 9/9 pages ✓ |
| 13 | No favicon (9/9 pages); OG tags only on index; no canonicals; portal indexable | SVG tooth favicon + canonical (GitHub Pages URL) on 9/9; OG on 8 public pages; `noindex` on portal | grep counts ✓ |
| 14 | JSON-LD only on index | Dentist schema on contact, Physician schema on doctor, Article schema (dynamic) on article | JSON parses (audit script) ✓ |
| 15 | Images: no width/height (CLS), no lazy loading | width/height on hero/doctor/award + `loading="lazy"` below fold + `fetchpriority="high"` hero | HTML ✓; all assets <500KB (max 159KB) |
| 16 | 3 unused stock photos (braces/extraction/filling) bloating repo; 6 treatment photos unused | Photos wired into services page (exact matches: consultation, root-canal, whitening, implants, aligners, kids); 3 unmatched stock files deleted | No refs to deleted files; server 200s ✓ |
| 17 | Admin deletes had no confirmation (appointments/patients/leads/blog) | `confirm()` on all deletes + portal cancel | Code ✓ |
| 18 | Admin Settings: no validation (bad times/digits saved silently) | Validates digits 10–15, open<close for both sessions, slotMins clamp | Code ✓ |
| 19 | Portal cancel used fragile synthetic submit event | Refactored to direct `render()`; sample badge shown in portal | Code ✓ |
| 20 | Dates shown raw ISO (`2026-11-30`) in portal/admin/blog | `fmtDate()` → "30 Nov 2026" everywhere | Node + code ✓ |
| 21 | Minor a11y: missing aria-live on dynamic regions, step dots unlabelled, selects unlabelled, `autocomplete` missing on tel inputs | aria-live on slotMsg/portalOut/contactSuccess; aria-labels on dots + admin selects + price inputs; autocomplete="tel" | HTML ✓ |
| 22 | Leftover `.demo` CSS class (unused) | Removed | ✓ |

## Checklist results (post-fix)

1. **Pages/links/images:** 9/9 pages parse, every local href/src exists, local server HTTP 200 for all pages+CSS+JS+9 assets ✓
2. **Booking E2E (Node):** Sunday closed ✓, Monday 11 slots (10:00–18:30) ✓, booked disabled ✓, cancel frees ✓, double-book blocked ✓, confirm-time guard ✓, WhatsApp digits-only ✓ — **29/29 PASS**
3. **Admin:** login (admin123, session), dashboard counts, appointments status/delete, patients add/delete, leads status/delete, services price edit persists, blog CRUD, settings persist + now actually drive public phone/hours/slots ✓ (logic-tested; browser click-through pending — parent)
4. **Portal:** mobile lookup + cancel (with confirm) ✓
5. **Mobile:** tap targets ≥44px ✓, overflow-x clip ✓, sticky bar + safe-area ✓, mobile menu added ✓
6. **SEO:** unique titles 9/9 ✓, meta descriptions ✓, JSON-LD valid (index×2, contact, doctor, article dynamic) ✓, exactly 1 H1 per page ✓
7. **Content:** banned-word grep CLEAN on all public copy (only hit = the guard's own word list in store.js, never rendered) ✓, spelling clean (Amrapali correct) ✓, no fake prices/reviews ✓, "demo" word only in admin login note ✓
8. **Brand:** red tooth logo + "Dr. Anupama's" on 9/9 headers ✓, Poppins+Inter on 9/9 ✓, coral/pink palette consistent (coral darkened one shade for contrast, same family) ✓
9. **Accessibility:** alt on all images ✓, labels on all inputs ✓, contrast AA ✓, focus-visible ✓, skip link ✓
10. **Performance:** largest image 159KB, total assets 908KB→~760KB after cleanup ✓, lazy loading below fold ✓

## Premium polish applied
- Services page now shows treatment photos (6 exact matches) with hover/focus states
- Input focus ring (coral glow), pick/slot hover lift, disabled-button styling
- Human-friendly dates ("30 Nov 2026") across booking/portal/admin/blog
- Consistent spacing retained; animations unchanged (reduced-motion safe)

## Honest limits (unchanged)
- Static localStorage demo: bookings/leads reach clinic only via WhatsApp send; admin data lives in that browser only
- Doctor portrait = her gallery ceremony photo (white-coat portrait still to confirm at visit); `assets/doctor-original.jpg` kept as source backup
- Google reviews link = Maps search, not exact listing URL
- **Visual browser + iPhone check NOT done here** (no live browser in this env) — parent/founder to eyeball: mobile menu, doctor photo crop, settings-phone change reflecting on pages
- Not deployed (per instructions — parent deploys via git push master)

## Files changed (22)
All 9 HTML pages, `style.css`, all 9 JS files; deleted 3 unused stock images. Test harnesses: `/tmp/audit.py`, `/tmp/test-store.js` (re-runnable).
