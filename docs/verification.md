# Local verification

Production build and TypeScript check passed. Six automated tests cover import, cart, pricing, WhatsApp eligibility and consultation provider success/failure. The workbook import round trip passed for all 12 entries.

Headless Edge browser checks passed for catalogue filters, persisted quantities, product quantity input, corrupted local storage, mobile menu, restricted entries, missing products and all nine main routes at 390, 768 and 1440 pixel widths. Screenshots and audit JSON are generated into ignored artifacts/.

Isolated local Lighthouse mobile audit: performance 89, accessibility 100. The performance target of 90 is not yet met; total blocking time was 430 ms. An earlier run concurrent with browser tests scored 71, so use a quiet production-like environment to baseline future improvements. Automated accessibility scoring does not establish full WCAG conformance.

Browser test prerequisite: Python Playwright and Microsoft Edge at the path in scripts/browser-check.py. Run python scripts/browser-check.py while npm start serves port 3000.

Not verified without client setup: actual email inbox delivery, mobile/desktop WhatsApp app handoff, production rate limiting, domain/DNS, final business content and regulatory approval. README.md contains launch configuration and rollback instructions.


Latest layout changes: rounded product image and details cards with existing cart/guidance actions; no discounts, ratings or wishlist. All 12 sample products have prices; published workbook rows without prices are rejected. Prices remain illustrative and require client approval. Product back arrow precedes breadcrumbs; article back arrow precedes the shared hero image. Homepage stories scroll horizontally; /learn uses a compact vertical grid. Homepage green overlay removed. Eight automated tests and the latest-comments browser checks passed at 390, 522 and 1440px.
