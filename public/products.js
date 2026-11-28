// اي تي للحاسبات والشبكات — IT (Computer & Network Technologies) — catalogue.
// THE one place to edit products, prices and shop details.
// Source: the shop's Facebook page facebook.com/it.iraq.2020 (posts 19 Sep → 28 Nov 2026, read 2026-11-28).
//
// Each product:
//   id       unique, no spaces (used in the cart — don't rename an id customers may already have in their cart)
//   cat      must match an id in CATEGORIES
//   brand    small label above the name
//   name     shown inside <bdi> so English model names stay left-to-right in the Arabic page
//   ar       one-line Arabic description
//   specs    small chips on the card
//   details  full list in the "التفاصيل" window (taken from the posts / posters)
//   tag      OPTIONAL badge on the photo
//   from     date of the Facebook post the product/price came from (for you, not shown)
//   options  variants the customer picks. Each option:
//              label   text on the button
//              image   cut-out product photo (public/img/p/…, transparent webp, made by tools/cutouts.py)
//              ad      the original Facebook poster (public/img/ads/…) — shown in the details window
//              price   IQD. null = «السعر بالخاص» (customer asks on WhatsApp)
//
// PRICES: every price below is the newest one the page posted (Oct–Nov 2026).
// The 4 network/power items with price null never had a price on the page.

window.SHOP = {
  name: "اي تي للحاسبات والشبكات",
  nameEn: "IT · Computer & Network Technologies",
  wa: "9647831080080",                  // WhatsApp in international format (0783 108 0080 — the number on every post)
  phone: "0783 108 0080",
  phone2: "0783 447 2855",              // second number listed on the Facebook page
  email: "ali.izone.iq@gmail.com",
  address: "بغداد – الكرادة – شارع الصناعة، مجاور ضوء الفضاء",
  maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("شارع الصناعة الكرادة بغداد"),
  facebook: "https://www.facebook.com/it.iraq.2020",
  instagram: "https://www.instagram.com/it.iraq.2020",
  delivery: "توصيل مجاني على اللابتوبات"
};

window.CATEGORIES = [
  { id: "all", name: "الكل", icon: "✦" },
  { id: "laptops", name: "لابتوبات", icon: "💻" },
  { id: "monitors", name: "شاشات MSI", icon: "🖥️" },
  { id: "fiber", name: "أجهزة الفايبر", icon: "💡" },
  { id: "network", name: "شبكات وطاقة", icon: "📶" }
];

window.PRODUCTS = [

  // ===== لابتوبات — post 18 Nov 2026 (all with "توصيل مجاني") =====
  { id: "hp-840-g8", cat: "laptops", brand: "HP", name: "HP EliteBook 840 G8",
    ar: "لابتوب أعمال نحيف بهيكل ألمنيوم — للدراسة والشغل اليومي",
    specs: ["Core i5 جيل 11", "8GB DDR4", "256GB SSD", "14\" FHD"],
    details: ["المعالج: Intel Core i5 الجيل الحادي عشر", "الرام: 8GB DDR4", "التخزين: 256GB SSD", "الشاشة: 14 إنش FHD (أو FHD لمس حسب الاختيار)", "كارت الشاشة: Intel مدمج", "توصيل مجاني"],
    from: "2026-11-18",
    options: [
      { label: "14\" FHD", image: "img/p/hp-840-g8.webp", ad: "img/ads/L0.webp", price: 455000 },
      { label: "14\" FHD لمس", image: "img/p/hp-840-g8.webp", ad: "img/ads/L1.webp", price: 480000 }
    ] },
  { id: "dell-7410", cat: "laptops", brand: "DELL", name: "Dell Latitude 7410",
    ar: "Core i7 بأداء قوي وتصميم خفيف — للبرامج المكتبية والدراسة والشغل",
    specs: ["Core i7 جيل 10", "16 / 32GB", "256GB SSD", "14\" FHD"],
    details: ["المعالج: Intel Core i7 الجيل العاشر", "الرام: 16GB أو 32GB DDR4", "التخزين: 256GB SSD", "الشاشة: 14 إنش FHD", "كارت الشاشة: Intel مدمج", "تصميم نحيف وخفيف وسهل الحمل", "توصيل مجاني"],
    from: "2026-11-18",   // older post (3 Oct) had 32GB at 435,000 — newest lineup says 505,000
    options: [
      { label: "16GB رام", image: "img/p/dell-7410.webp", ad: "img/ads/L2.webp", price: 405000 },
      { label: "32GB رام", image: "img/p/dell-7410.webp", ad: "img/ads/L6.webp", price: 505000 }
    ] },
  { id: "dell-7430", cat: "laptops", brand: "DELL", name: "Dell Latitude 7430",
    ar: "معالج الجيل الثاني عشر و16 رام — سريع وعملي للشغل والدراسة",
    specs: ["Core i5 جيل 12", "16GB DDR4", "256GB SSD", "14\" FHD"],
    details: ["المعالج: Intel Core i5 الجيل الثاني عشر", "الرام: 16GB DDR4", "التخزين: 256GB SSD", "الشاشة: 14 إنش FHD (أو FHD لمس حسب الاختيار)", "كارت الشاشة: Intel مدمج", "توصيل مجاني"],
    from: "2026-11-18",
    options: [
      { label: "14\" FHD", image: "img/p/dell-7430.webp", ad: "img/ads/L4.webp", price: 495000 },
      { label: "14\" FHD لمس", image: "img/p/dell-7430.webp", ad: "img/ads/L5.webp", price: 515000 }
    ] },
  { id: "hp-1040-x360", cat: "laptops", brand: "HP", name: "HP EliteBook x360 1040 G7", tag: "2 في 1",
    ar: "لابتوب يتحوّل 360° لتابلت، بشاشة لمس وCore i7 — فخامة وعملية بجهاز واحد",
    specs: ["Core i7 جيل 10", "16GB DDR4", "256GB SSD", "14\" لمس"],
    details: ["المعالج: Intel Core i7 الجيل العاشر", "الرام: 16GB DDR4", "التخزين: 256GB SSD", "الشاشة: 14 إنش FHD تعمل باللمس", "يدور 360 درجة ويشتغل لابتوب أو تابلت", "كارت الشاشة: Intel مدمج", "توصيل مجاني"],
    from: "2026-11-18",
    options: [
      { label: "14\" FHD لمس", image: "img/p/hp-1040-x360.webp", ad: "img/ads/L3.webp", price: 685000 }
    ] },
  { id: "dell-5420", cat: "laptops", brand: "DELL", name: "Dell Latitude 5420",
    ar: "Core i7-1185G7 — أداء قوي لعمل أكثر إنتاجية",
    specs: ["i7-1185G7", "8GB DDR4", "256GB SSD", "14\" FHD"],
    details: ["المعالج: Intel Core i7 الجيل 11 — 1185G7", "الرام: 8GB DDR4", "التخزين: 256GB SSD", "الشاشة: 14 إنش FHD 1920×1080", "سرعة في تشغيل البرامج — مناسب للدراسة والعمل والاستخدام المكتبي"],
    from: "2026-10-05",
    options: [
      { label: "8GB / 256GB", image: "img/p/dell-5420.webp", ad: "img/ads/X66.webp", price: 390000 }
    ] },
  { id: "dell-5410", cat: "laptops", brand: "DELL", name: "Dell Latitude 5410", tag: "الأوفر",
    ar: "Core i5 بتصميم نحيف وخفيف — الخيار الاقتصادي للدراسة والشغل",
    specs: ["Core i5 جيل 10", "8GB", "256GB SSD", "14\" FHD"],
    details: ["المعالج: Intel Core i5 الجيل العاشر", "الرام: 8GB", "التخزين: 256GB SSD", "الشاشة: 14 إنش FHD", "يدعم Windows 11", "جهاز معاد تجديده (Refurbished) بحالة ممتازة"],
    from: "2026-10-18",
    options: [
      { label: "8GB / 256GB", image: "img/p/dell-5410.webp", ad: "img/ads/X42.webp", price: 295000 }
    ] },

  // ===== شاشات MSI — posts 28 Nov 2026 and 17 Nov 2026 =====
  { id: "msi-274qpf-x32", cat: "monitors", brand: "MSI", name: "MSI MAG 274QPF X32", tag: "320Hz",
    ar: "شاشة كيمنك 27 إنش WQHD بتردد 320 هيرتز — قاعدة تدور عمودي",
    specs: ["27\" WQHD", "Rapid IPS", "320Hz", "0.5ms"],
    details: ["الحجم: 27 إنش", "الدقة: WQHD 2560×1440", "اللوحة: Rapid IPS", "التردد: 320Hz", "الاستجابة: 0.5ms GtG", "HDR Ready"],
    from: "2026-11-28",
    options: [
      { label: "27\" WQHD", image: "img/p/msi-274qpf-x32.webp", ad: "img/ads/M1_0.webp", price: 425000 }
    ] },
  { id: "msi-275upd-e14", cat: "monitors", brand: "MSI", name: "MSI MAG 275UPD E14", tag: "4K",
    ar: "شاشة 27 إنش 4K بوضع مزدوج: 4K على 144Hz أو FHD على 288Hz",
    specs: ["27\" 4K UHD", "IPS", "144 / 288Hz", "1ms"],
    details: ["الحجم: 27 إنش", "الدقة: 4K UHD 3840×2160", "اللوحة: IPS", "Dual Mode: 4K 144Hz / FHD 288Hz", "الاستجابة: 1ms GtG", "HDR Ready"],
    from: "2026-11-17",
    options: [
      { label: "27\" 4K", image: "img/p/msi-275upd-e14.webp", ad: "img/ads/M7_4.webp", price: 430000 }
    ] },
  { id: "msi-346cqdf-e20", cat: "monitors", brand: "MSI", name: "MSI MAG 346CQDF E20", tag: "منحنية 34\"",
    ar: "شاشة منحنية 34 إنش ألترا وايد بتردد 200Hz — للكيمنك والشغل",
    specs: ["34\" UWQHD", "VA منحنية", "200Hz", "0.5ms"],
    details: ["الحجم: 34 إنش منحنية", "الدقة: UWQHD 3440×1440", "اللوحة: Rapid VA", "التردد: 200Hz (Dual Mode لغاية 400Hz)", "الاستجابة: 0.5ms GtG", "HDR Ready"],
    from: "2026-11-28",
    options: [
      { label: "34\" منحنية", image: "img/p/msi-346cqdf-e20.webp", ad: "img/ads/M1_2.webp", price: 550000 }
    ] },
  { id: "msi-md271ul", cat: "monitors", brand: "MSI", name: "MSI MAG MD271UL",
    ar: "شاشة 27 إنش 4K بألوان دقيقة وشحن Type-C 65W — للتصميم والشغل",
    specs: ["27\" 4K UHD", "IPS 178°", "Type-C 65W", "Adobe RGB 95%"],
    details: ["الحجم: 27 إنش", "الدقة: 4K UHD 3840×2160", "اللوحة: IPS بزاوية رؤية 178°", "منفذ Type-C مع شحن 65W PD", "تغطية ألوان Adobe RGB 95%", "HDR Ready", "حائزة على جائزة Red Dot 2023"],
    from: "2026-11-28",
    options: [
      { label: "27\" 4K", image: "img/p/msi-md271ul.webp", ad: "img/ads/M1_1.webp", price: 375000 }
    ] },
  { id: "msi-275qf-e21", cat: "monitors", brand: "MSI", name: "MSI MAG 275QF E21",
    ar: "27 إنش 2K بتردد 210Hz — أفضل توازن بين الدقة والسرعة",
    specs: ["27\" WQHD", "Rapid IPS", "210Hz", "0.5ms"],
    details: ["الحجم: 27 إنش", "الدقة: WQHD 2560×1440", "اللوحة: Rapid IPS", "التردد: 210Hz", "الاستجابة: 0.5ms GtG", "HDR Ready"],
    from: "2026-11-28",
    options: [
      { label: "27\" WQHD", image: "img/p/msi-275qf-e21.webp", ad: "img/ads/M1_4.webp", price: 300000 }
    ] },
  { id: "msi-274f", cat: "monitors", brand: "MSI", name: "MSI MAG 274F",
    ar: "شاشة كيمنك 27 إنش FHD بتردد 200Hz",
    specs: ["27\" FHD", "Rapid IPS", "200Hz", "0.5ms"],
    details: ["الحجم: 27 إنش", "الدقة: FHD 1920×1080", "اللوحة: Rapid IPS", "التردد: 200Hz", "الاستجابة: 0.5ms GtG", "HDR Ready"],
    from: "2026-11-17",
    options: [
      { label: "27\" FHD", image: "img/p/msi-274f.webp", ad: "img/ads/M7_2.webp", price: 250000 }
    ] },
  { id: "msi-255f-x24", cat: "monitors", brand: "MSI", name: "MSI MAG 255F X24", tag: "الأوفر",
    ar: "شاشة كيمنك 25 إنش بتردد 240Hz — سرعة عالية بسعر مناسب",
    specs: ["25\" FHD", "Rapid IPS", "240Hz", "0.5ms"],
    details: ["الحجم: 25 إنش", "الدقة: FHD 1920×1080", "اللوحة: Rapid IPS", "التردد: 240Hz", "الاستجابة: 0.5ms GtG", "HDR Ready"],
    from: "2026-11-28",
    options: [
      { label: "25\" FHD", image: "img/p/msi-255f-x24.webp", ad: "img/ads/M1_3.webp", price: 200000 }
    ] },

  // ===== أجهزة الفايبر — posts 19–24 Nov 2026 =====
  { id: "huawei-k662d", cat: "fiber", brand: "HUAWEI", name: "Huawei OptiXstar K662D", tag: "Wi-Fi 6",
    ar: "يربط على كيبل الفايبر مباشرة ويوزّع الإنترنت لاسلكي بـ Wi-Fi 6 — بدون تحويلة",
    specs: ["Wi-Fi 6", "3000Mbps", "2.4 + 5GHz", "Mesh"],
    details: ["تقنية Wi-Fi 6", "سرعة لغاية 3000 Mbps", "تردد مزدوج 2.4GHz + 5GHz", "منفذين Gigabit Ethernet", "يدعم Mesh لتوسيع التغطية", "اتصال مباشر بالكابل الضوئي بدون تحويلة"],
    from: "2026-11-19",
    options: [
      { label: "أبيض", image: "img/p/huawei-k662d.webp", ad: "img/ads/N5.webp", price: 33000 }
    ] },
  { id: "huawei-hs8545m", cat: "fiber", brand: "HUAWEI", name: "Huawei HS8545M",
    ar: "راوتر الألياف الضوئية (PON) بهوائيين — سرعة فائقة وتغطية بلا حدود",
    specs: ["PON", "4 منافذ LAN", "USB", "TEL"],
    details: ["منفذ PON للألياف الضوئية", "4 منافذ شبكة (1 جيجابت + 3 بسرعة 10/100)", "هوائيات مزدوجة لتغطية قوية", "منفذ USB", "منفذ هاتف TEL", "زر WPS للاتصال السريع"],
    from: "2026-11-24",
    options: [
      { label: "أبيض", image: "img/p/huawei-hs8545m.webp", ad: "img/ads/N2.webp", price: 11000 }
    ] },
  { id: "onu-xpon-1g", cat: "fiber", brand: "ONU", name: "ONU XPON 1G",
    ar: "جهاز ONU للألياف الضوئية بحجم عملي — اتصال أسرع وأكثر استقرار",
    specs: ["XPON", "1G", "2 LAN", "منفذ هاتف"],
    details: ["يدعم تقنية XPON", "سرعة 1G", "منفذين شبكة LAN (10/100)", "منفذ هاتف", "منفذ طاقة 12V DC", "حجم صغير وعملي"],
    from: "2026-11-21",
    options: [
      { label: "أبيض", image: "img/p/onu-xpon-1g.webp", ad: "img/ads/N3.webp", price: 15000 }
    ] },

  // ===== شبكات وطاقة — posts 10–18 Oct 2026 (no price on the page → السعر بالخاص) =====
  { id: "tplink-archer-ax10", cat: "network", brand: "TP-Link", name: "TP-Link Archer AX10",
    ar: "راوتر Wi-Fi 6 بمعالج ثلاثي النواة و4 هوائيات — الترقية الأمثل لإنترنت البيت",
    specs: ["Wi-Fi 6", "AX1500", "Triple-Core", "4 هوائيات"],
    details: ["تقنية Wi-Fi 6 بسرعة لغاية 1.5 جيجابت (1201Mbps على 5GHz + 300Mbps على 2.4GHz)", "معالج ثلاثي النواة 1.5GHz", "4 هوائيات خارجية مع تقنية Beamforming", "OFDMA و MU-MIMO لتوصيل عشرات الأجهزة بنفس الوقت", "إدارة سهلة من تطبيق Tether"],
    from: "2026-10-18",
    options: [
      { label: "AX1500", image: "img/p/tplink-archer-ax10.webp", ad: "img/ads/41_0.webp", price: null }
    ] },
  { id: "mass-mini-dc-ups", cat: "network", brand: "MASS", name: "MASS Mini DC UPS FSP6-1", tag: "ضد الانقطاع",
    ar: "يشغّل الراوتر والنانو سوية وقت انقطاع الكهرباء — ودّع طفية الراوتر",
    specs: ["9V / 12V", "راوتر + نانو", "بطارية طويلة", "حماية"],
    details: ["يشغّل الراوتر والنانو معاً (منافذ خرج 9V / 12V)", "بطارية تدوم لعدة ساعات أثناء انقطاع الكهرباء", "حماية من ارتفاع الجهد والشحن الزائد والتفريغ الزائد", "تصميم صغير للبيت والمكتب"],
    from: "2026-10-18",
    options: [
      { label: "FSP6-1", image: "img/p/mass-mini-dc-ups.webp", ad: "img/ads/X40.webp", price: null }
    ] },
  { id: "tplink-ls105lp", cat: "network", brand: "TP-Link", name: "TP-Link LS105LP",
    ar: "سويچ 5 منافذ منها 4 PoE+ — يشغّل الكاميرات ونقاط الوصول بكيبل واحد",
    specs: ["5 منافذ", "4× PoE+", "معدني", "بدون مروحة"],
    details: ["5 منافذ 10/100Mbps", "4 منافذ PoE+ لنقل البيانات والطاقة بكيبل إيثرنت واحد", "مثالي لكاميرات المراقبة IP وهواتف الـ IP ونقاط الوصول", "هيكل معدني بدون مروحة (صامت)", "Plug and Play بدون إعدادات"],
    from: "2026-10-10",
    options: [
      { label: "5 منافذ", image: "img/p/tplink-ls105lp.webp", ad: "img/ads/X57.webp", price: null }
    ] },
  { id: "cisco-2960-48tc-l", cat: "network", brand: "CISCO", name: "Cisco Catalyst 2960-48TC-L",
    ar: "سويچ إداري 48 منفذ من سيسكو — اعتمادية عالية لشبكات الشركات",
    specs: ["48 منفذ", "SFP Uplinks", "Managed", "LAN Base"],
    details: ["الموديل: WS-C2960-48TC-L", "48 منفذ إيثرنت 10/100", "منافذ Uplink ثنائية الغرض: 10/100/1000 أو SFP للفايبر", "نظام LAN Base مع QoS", "يدعم ACLs و 802.1x"],
    from: "2026-10-15",
    options: [
      { label: "48 منفذ", image: "img/p/cisco-2960-48tc-l.webp", ad: "img/ads/X47.webp", price: null }
    ] }
];
