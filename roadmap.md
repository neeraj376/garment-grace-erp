# Roadmap

- [x] Switch the Instagram campaign destination to https://www.instagram.com/originee.store/ across the storefront banner, every invoice surface (POS preview and print, online-order invoice and print, public invoice page, invoice image, invoice email), the Marketing drafts and the saved draft record; the previously approved Meta template still holds the old address and must be re-submitted.

- [x] Send WhatsApp invoices as standalone HTML documents instead of PNG, with the approved template's amount and e-bill fields corrected; HTML document checks and five automated tests passed, and a test to 9810699887 was queued (final delivery not yet confirmed).

- [x] Make the invoice Instagram notice prominent and supply a clickable HTML sample; desktop/mobile page and link tested, invoice image deployed and checked. No customer message sent.

- [x] Export an all-contact consent audit CSV, deduplicated by channel, with actual entry dates/sources and missing consent marked "Not recorded"; 27,675 rows (11,828 SMS, 11,828 WhatsApp, 4,019 Email), with no fabricated opt-ins.

- [x] Add required store-update consent on the visitor contact screen; checkbox behaviour verified in the live preview, both deployed verification handlers reject missing consent, and nine automated checks pass. Consent records are saved after successful OTP verification; no historical visitor was backfilled. No real OTP was sent during checking.

- [x] Prepare an Instagram invitation campaign in Marketing with WhatsApp, email and SMS drafts, paged deduplicated audience counts, and Meta template submission controls. Six automated checks pass; live page interaction blocked by the current account's Customers permission.
- [ ] Submit originee_instagram_follow_v1 and verify Meta approval — requires store-owner access; not yet submitted.
- [ ] Send the Instagram invitation campaign — user confirms per-channel consent records exist; waiting on those records to identify eligible recipients, Meta approval, opt-out handling, and email/SMS service connection (Brevo connection declined).

- [x] Fix AI Product Upload failing with an unterminated JSON response during video recognition; live upload reached review with 7 products, regression tests passed, and no inventory or test photos were retained.

- [x] Verify the existing live WhatsApp catalog feed — 1,400 in-stock products with images across 74 categories; this does not verify a Meta catalog import.
- [ ] Connect the complete website photo catalog to WhatsApp Business +91 9310904557 — verify catalog access and scheduled import.
- [ ] Build customer-requirement replies with catalog photos, size/colour selection, and verified checkout using existing Interakt on +91 9310904557 — ON HOLD per user ("don't build it right now"); owner preview assistant is deployed and verified, customer-facing bot stays off.

- [x] Fix AI video upload connection failures during long recognition requests; real video reached review with a photo, size XXL and quantity 5; no inventory saved and test photo deleted.

- [x] Fix and verify the dashboard's incomplete first Sunday total: 1 November shows ₹1,78,417, matching saved sales less ₹4,500 pending.

- [x] Submit the user-supplied customer community WhatsApp invite as originee_customer_community_v2.
- [x] Update the backend Marketing template selection through the secure settings form.
- [ ] Verify originee_customer_community_v2 approval and delivery — last known status pending; approval check currently requires a signed-in session.

- [x] Secure every administrator page against direct URL access for sub users without permission.
- [x] Verify unauthorized links redirect to the user's first permitted page.
- [x] Expand the home-page recent-product feed from 200 to 500 products.
- [x] Identify every lead photo used by those 500 home-page products that is not already cleaned.
- [x] Publish cleaned replacements and backfill around unfinished or missing photos so every displayed card has clean media.
- [x] Verify the 500-product scroll and image loading in the storefront.
- [x] Clean and publish all Ann Taylor trouser product photos for ecommerce.
- [x] Club Charles Tyrwhitt shirts into one product with size and colour choices.
- [x] Turn each detected product frame from an uploaded video into a clean e-commerce inventory photo, with original-frame fallback.
- [x] Delete temporary video frames after processing while retaining only final product photos.
- [x] Add Yesterday and Last Month presets to Reports date options.
- [x] Club all Neeman's footwear into one storefront listing with size and colour choices.
- [ ] Confirm which September day Raunak was absent (waiting on user).

- [x] AI Upload: friendly message when photo cleanup is blocked; read 40 frames so more products per video
- [ ] Platform admin dashboard (shops, plans, payments, suspend) — awaiting user answers
- [ ] Restore ORD-MUPRUCO0 — awaiting clarification: return current items to stock or recover removed order items.
- [ ] Resolve AI Product Upload workspace credit-limit error — check current spending limit and obtain approval for any increase.
- [x] Fix and verify AI Product Upload frame-download timeout without retaining videos or temporary frames (live recognition returned a product successfully).
- [x] Verify Pooja can open the inventory edit form on iPad with unobstructed touch controls (tested her real account and inventory).
- [x] Fix invoice remarks being cleared by barcode detection; regression test passes and a held invoice's remark was verified in saved records (test draft removed).
- [x] Show the QR code sticker view (50×25 and 50×40 previews captured from the live sticker page).
- [x] Check whether the Cloud database is still under pressure, find the likely cause, and recommend optimize vs larger instance with the cost trade-off shown before any resize.
- [x] Show the selling price on inventory stickers (50×25 and 50×40 previews verified; price formatting covered by a test).
- [x] CK underwear 20 NOV: 3+ pieces (any sizes) = ₹200 each on website

- [x] Show the new Instagram follow link at the top of every invoice surface: POS preview and printout, online-order invoice and printout, public invoice page, WhatsApp invoice image, and invoice email. Public invoice page and invoice image verified on screen; POS and online-order dialogs not opened because the preview account lacks Invoicing access.
- [x] Marketing: list shop visitors with a mobile number beside customers, with a Source filter (Customers / Shop visitors); tests pass.
- [ ] Marketing: deploy `send-whatsapp-group-invite` (visitor support) and check the Source filter on screen — blocked by backend maintenance on 15 Dec (until about 8:30 PM IST); retry when it ends.
