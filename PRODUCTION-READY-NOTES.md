# Shivratna Events — Production Readiness Notes

This pass preserved the approved design/UI exactly. Nothing visual was
redesigned or restructured. Below is what changed and what still needs
real data before this goes live.

## Critical bug fixed
`js/data.js` previously contained an exact duplicate of `js/main.js`
(wrong file was uploaded). Effects of that bug:
- Every page loaded the same navigation/scroll/filter logic **twice**,
  double-binding event listeners (most visibly, this could make the
  mobile menu toggle open-then-immediately-close on a single tap).
- The `SE` data object that `main.js`'s `populateFromData()` expects
  never existed, so dynamic content syncing silently did nothing
  (harmless only because the HTML already had matching static text).

`js/data.js` now contains the real `SE` data object (stats, testimonials,
venue meta, contact info, gallery items), and `js/main.js` contains only
the behavior code, loaded once each via `defer`.

## What else was added (functionality/production-quality, no visual change)
- Favicon (`favicon.svg`), theme-color, `robots.txt`, `sitemap.xml`.
- Per-page canonical URLs, Open Graph + Twitter Card meta, and a
  JSON-LD `EventVenue`/`Organization` structured-data block.
- Skip-to-content link + `<main id="main-content">` for keyboard/screen
  reader users.
- `aria-hidden="true"` added to ~60 purely decorative icon SVGs that
  were missing it; `role="img"` + `aria-label` added at runtime to the
  `.ph-image` placeholder blocks (via `data-label`) so they aren't
  silent, unlabeled blocks for screen readers until real photos land.
- `aria-expanded` now kept in sync on the mobile "Venues" accordion;
  Escape key closes the mobile menu and returns focus to the toggle.
- Google Fonts now loaded via `<link rel="preconnect">` + `<link
  rel="stylesheet">` in `<head>` instead of a CSS `@import`, which was
  render-blocking `style.css`.
- Gallery data population is now non-destructive (only fills in
  attributes a placeholder is missing, so index.html's 9-item preview
  and gallery.html's 12-item grid can't clobber each other).

## ⚠️ Placeholders that still need real production data
Nothing fake was invented — these are structural placeholders only:

1. **Domain name** — `https://www.shivratnaevents.com` is used in
   `robots.txt`, `sitemap.xml`, and every canonical/OG/Twitter/JSON-LD
   tag. Replace with the real domain before launch (find/replace across
   all 4 HTML files + `robots.txt` + `sitemap.xml`).
2. **Phone / WhatsApp number** — `+91 00000 00000` / `910000000000`
   appears throughout (nav CTA, footer, contact page, `wa.me` links).
   Swap in the real number everywhere it appears.
3. **Photos** — every image on the site is a CSS gradient placeholder
   (`.ph-image` divs with a `data-label` describing what should go
   there). Replace each with a real `<img src="..." alt="[same text as
   data-label]" loading="lazy" width="…" height="…">`, sized/optimized
   (WebP/AVIF with JPEG fallback recommended) before launch.
4. **Google Maps** — the contact page links to generic
   `https://maps.google.com`; replace with each venue's actual Maps
   place link, and consider embedding a live map iframe in place of the
   `ratio-21-9` placeholder.
5. **Social links** — Facebook/Instagram/YouTube icons in the footer
   currently link to `#` (no real profile URLs were provided). Add the
   real URLs, or remove the icons if the business doesn't have active
   profiles yet.
6. **Open Graph image** — `images/og-image.jpg` is a generated
   placeholder card (dark background, wordmark). Swap for real
   photography once available, keeping the 1200×630 size.
7. **Testimonials / stats** — all copy already on the pages (guest
   counts, ratings, quotes) was carried over as-is from the approved
   design; confirm these are the real, current figures before launch.

## Deployment checklist
- [ ] Replace all placeholders above.
- [ ] Run through Lighthouse (Performance/SEO/Accessibility/Best
      Practices) once real images are in place — placeholders currently
      make performance scores unrepresentative.
- [ ] Validate `sitemap.xml`/`robots.txt` reference the live domain and
      submit the sitemap in Google Search Console.
- [ ] Confirm color contrast visually once real photography is behind
      the `.ph-image` overlays.
