# PLANTGIRLNG

Next.js shop, browser-local bag, WhatsApp enquiries and consultation requests.

## Run and verify

Use Node 22 or newer. Run npm install and npm run dev, then open http://localhost:3000.

Checks: npm test, npm run typecheck, npm run build. For browser checks, run python scripts/browser-check.py with Python Playwright and Microsoft Edge installed while the site runs on port 3000.

## Products and photos

Edit data/products.json directly. It contains the client's 34 supplied products and prices in NGN. IDs use a PG prefix so old sample selections are not mistaken for real products. Keep IDs and slugs stable when updating products. Products are grouped into teas, herbs, seeds, essential oils and body care, within the existing shop categories.

Images are empty until the real photographs arrive. Place photos in public/images/products/ and add their public paths, such as /images/products/golden-zing.webp, to each product's images array. The shop, product page and cart then use the photo automatically. Do not substitute generated product images for the actual product.

Only client-supplied sizes are shown: 100g for herbs and seeds, 10ml for essential oils. Other pack sizes, ingredients, preparation instructions and product warnings have not been invented. All listed products can be sent in a WhatsApp order request. A pharmacist reviews the request and confirms suitability, availability, pricing and fulfilment before dispatch.

## Contact configuration

WhatsApp defaults to 2349030040775. Local phone display: 09030040775. Email: Plantgirlng97@gmail.com. These are configured in lib/site.ts; NEXT_PUBLIC_WHATSAPP_NUMBER can override the WhatsApp number.

The consultation form validates the fields and opens the visitor's default email app with a prefilled message addressed to site.contact.email. The visitor must click Send in their mail app; opening a draft does not mean the message was sent. No server endpoint, email-service credentials or spam-verification service is required. Form values are not stored by the site. If a mail app does not open, the page offers a link to retry the prepared draft. The temporary local contact overrides remain in ignored .env.local.

Set NEXT_PUBLIC_SITE_URL to the real HTTPS domain before launch. NEXT_PUBLIC_DEMO_MODE defaults to true to keep the unfinished preview out of search results. Review final business disclosures and product content before launch.

GitHub publication is manual. Do not push changes until requested.
