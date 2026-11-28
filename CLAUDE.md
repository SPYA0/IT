# Notes for Claude (read this first)

Shop site for **اي تي للحاسبات والشبكات — IT (Computer and Network Technologies)**, logo = navy fingerprint + "it آي تي".
Computers & networks shop in **Baghdad – الكرادة – شارع الصناعة** (posts also say "مجاور ضوء الفضاء",
"مجمع المياحي", "مقابل شركة سما الدانة للسفر والسياحة" — the site uses "مجاور ضوء الفضاء").
Facebook https://www.facebook.com/it.iraq.2020 (≈19K followers), Instagram it.iraq.2020.
**WhatsApp/order number: 0783 108 0080** → `9647831080080` (on every post). Second number on the page: 0783 447 2855.
Email ali.izone.iq@gmail.com. Older posts (Oct 2026) are branded "IT WORLD"; newer ones "آي تي it".
Built 2026-11-28 for Ahmed (SPYA0) as a demo to offer the shop. **20 products** (Ahmed asked for 20).

## Files
- `public/index.html` — the whole page: styles (colours only in `:root`), top bar, header + search, hero (canvas
  network animation, floating product cut-outs), features, 4 category tiles, product grid (tabs, sort, search,
  option buttons), details window (cut-out ↔ "الإعلان الأصلي" = the Facebook poster), business section
  (CCTV / servers / Cisco / cabling — "اطلب عرض سعر" form → WhatsApp), visit/contact, cart drawer + WhatsApp checkout.
- `public/products.js` — **the catalogue**: `SHOP` (name, WhatsApp, address…), `CATEGORIES`, `PRODUCTS`.
  Header comment explains every field. Each product has `options`, each option its own `image`, `ad`, `price`.
- `public/img/p/*.webp` — product photos cut out of the shop's own Facebook posters (transparent, 560px).
- `public/img/ads/*.webp` — the original posters (≤900px). Names = scrape ids: `M1_x` (MSI post 28 Nov),
  `M7_x` (MSI post 17 Nov), `L0–L6` (laptop lineup post 18 Nov), `N2/N3/N5` (fiber posts 19–24 Nov),
  `X40/X42/X47/X57/X66/41_0` (October posts).
- `public/img/logo.webp` / `logo.png` — logo with the white background removed.
- `tools/cutouts.py` — how the cut-outs were made (rembg `isnet-general-use` + hand-drawn `keep` outlines for dark
  monitor screens and the Dell 5420 keyboard, `erase` boxes for price tags). The full-size posters are NOT in the
  repo, so to add a product just put a square photo in `public/img/p/` and edit `products.js` by hand.
- `wrangler.jsonc` — Cloudflare Worker `it-shop`, static assets only.

## Products & prices (all from posts Oct–Nov 2026, newest price used)
- Laptops (6): HP EliteBook 840 G8 (455k / touch 480k), Dell 7410 (16GB 405k / 32GB 505k), Dell 7430 (495k /
  touch 515k), HP EliteBook x360 1040 G7 (685k), Dell 5420 i7 (390k), Dell 5410 i5 (295k). The 18 Nov lineup says
  "توصيل مجاني" → the site says free delivery on laptops. Dell 7410 32GB was 435k on 3 Oct, 505k on 18 Nov.
- MSI monitors (7): 274QPF X32 425k, 275UPD E14 430k, 346CQDF E20 550k, MD271UL 375k, 275QF E21 300k,
  274F 250k, 255F X24 200k. 346CQDF poster's screen badge says "4K 3840×2160" but its spec strip says
  UWQHD 3440×1440 → site uses 3440×1440.
- Fiber (3): Huawei K662D 33k, Huawei HS8545M 11k (text says "4 منافذ Gigabit", poster says 1×1G + 3×10/100 →
  site uses the poster), ONU XPON 1G 15k.
- Network & power (4, **no price on the page → «السعر بالخاص»**): TP-Link Archer AX10, MASS Mini DC UPS FSP6-1,
  TP-Link LS105LP, Cisco Catalyst 2960-48TC-L.
- Seen on the page but not added (no price / limit of 20): HP ZBook Studio G8, Surface Laptop 4 / Surface i5-12th,
  Dell 7420 (310k, Oct), Dell 7520 (450k, Oct), Dell 5430, HP ProBook 445 G7, Archer AX55, Mercusys MR50G / ME30,
  Tenda AC6, TL-SG1016D, TL-SF1008D, Cisco 3750G / Nexus 3064-X, HP DL380 Gen9 server, Hikvision DVR/NVR,
  TP-Link VIGI cameras, Grandstream GRP2602P, MASS CAT6A cable / RJ45 / 24V PSU (some are mentioned in the
  business section instead).

## Orders
Cart in localStorage (`it-cart`, keys `productId|optionIndex`). Checkout asks name, phone, province, address,
notes → opens WhatsApp `SHOP.wa` with items, options, total ("+ منتجات سعرها بالخاص" when needed).
Delivery note: free for laptops, other items "تتأكد بالواتساب".

## Re-theming / adding products
- Colours: only the `:root` variables at the top of index.html. Shop info: `SHOP` in products.js (WhatsApp is only
  there). Hero/category pictures: `.float` imgs in the hero and `catHero` in the script.
- New product: copy one block in products.js, add a square photo to `public/img/p/`, point `image` and `ad` at it.

## Not done
- **Admin Orders APK** not added (not asked). To add it: port from SPYA0/ashur (`ADMIN-APP.md` → "Port to another shop").
- Not deployed yet; no custom domain.
