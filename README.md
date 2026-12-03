# PLANTGIRLNG

A Next.js botanical wellness and lifestyle catalogue, browser-local bag, eligible retail WhatsApp handoff, and server-side consultation email flow.

## Run locally

Use Node 22 or newer. Run npm install, then npm run dev. Open http://localhost:3000. Copy .env.example to .env.local to configure integrations. No secrets are committed.

## Checks

npm test
npm run typecheck
npm run build

## Catalogue updates

The example workbook is catalogue/products.example.xlsx. Its first sheet uses the fields in data/products.json. Booleans must be Excel TRUE/FALSE cells, price a non-negative number (required for published products), and images pipe-separated paths under /products/. Place matching files in public/products. Each size is a separate row. Stable IDs and slugs preserve carts and links. Classifications are retail, medicine or healthcare; restricted entries must have whatsappEligible FALSE. Published FALSE rows are omitted.

Run npm run import:products -- catalogue/products.example.xlsx. Errors identify rows and leave the previous JSON untouched. Review the preview, run checks, then redeploy. Excel does not sync automatically. Never put workbooks in public/.

## Production configuration

Set NEXT_PUBLIC_SITE_URL to the canonical HTTPS domain. NEXT_PUBLIC_WHATSAPP_NUMBER is international digits only, without +. Set NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY for the actual hostname, RESEND_API_KEY, CONSULTATION_FROM on a verified sending domain, and CONSULTATION_TO. The visitor address is reply-to. Turnstile action is consultation and hostname is verified on the server. No mock success is shown when integrations are missing.

Deploy on a commercial-use Vercel plan. In Vercel Firewall create a rule matching POST /api/consultations, rate limit by IP, fixed window 60 seconds, limit 5, action 429. Publish the rule and verify it on the production domain. This infrastructure setting is not configured by local application code.

Before setting NEXT_PUBLIC_DEMO_MODE=false, replace sample identity, products, SVG illustrations, prices, descriptions, profile, contact details, hours and legal pages with approved materials. Complete pharmacist/PCN review of publication and purchasing classifications. Demo mode blocks search indexing; do not disable it for sample deployments.

Verify real email arrival and replies, spam and rejected delivery feedback, and mobile/desktop WhatsApp handoff using the client number. These require credentials and accounts not supplied with this project. Email API acceptance does not guarantee inbox delivery. Inspect Resend delivery status; never log names, email bodies or form payloads. Define mailbox retention and privacy contacts with the client.

Vercel Git previews allow review before promotion; retain a last known good deployment for instant rollback. Configure monitoring for consultation 5xx rates and provider delivery failures without personal data. No analytics, application database, payments or accounts are included.

## Launch verification still requiring client setup

Real catalogue and credentials, production domain and verified sender, firewall rule, actual email delivery, WhatsApp app handoff, pharmacist content approval and final privacy/terms.

The client-approved brand direction is botanical wellness and living. The six shop ranges are in lib/brand.ts, introductory Learn & Explore stories in lib/learn.ts. Edit the static content and redeploy; there is no CMS. See docs/design-assets.md for image provenance and brand notes.
