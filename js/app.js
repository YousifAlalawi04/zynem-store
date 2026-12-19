/* Zynem store app. All words for both languages are in TEXT below. */
(function () {
  "use strict";

  const TEXT = {
    en: {
      skip: "Skip to shop", navNew: "New", navShop: "Collection", navBridal: "Bridal", navDesign: "Design your own", navVisit: "Appointments",
      heroKicker: "Fine jewelry and diamonds, Bahrain",
      heroTitle: "Unique and <em>timeless</em> diamond pieces, <em>designed</em> for you",
      heroSub: "Engagement rings, bridal sets and investment pieces, made by our designer by private appointment.",
      heroShop: "Shop the collection", heroVisit: "Book a private appointment", heroCaption: "Move over the diamond",
      selTitle: "Our selection of <em>jewellery</em>", selP: "New pieces and bridal favourites, chosen by our designer this season.", viewAll: "View all pieces",
      prev: "Previous", next: "Next",
      bridalKicker: "Our brides", bridalTitle: "The <em>bridal</em> collection",
      bridalP: "Solitaires, matching bands and full bridal sets. Come with your mother, your sister or your best friend, and choose together in a private appointment.",
      bridalShop: "See bridal pieces", bridalShowing: "Showing bridal pieces",
      instaTitle: "Follow us on <em>Instagram</em>",
      shopTitle: "The <em>collection</em>", search: "Search", searchPh: "Search by name, cut or metal",
      sampleNote: "Sample pieces for now. Real Zynem pieces coming soon.",
      empty: "No pieces match. Try another word, or choose \"All\" and \"All cuts\".",
      all: "All", engagement: "Engagement", rings: "Rings", necklaces: "Necklaces", earrings: "Earrings", bracelets: "Bracelets", sets: "Sets",
      allCuts: "All cuts",
      round: "Round", oval: "Oval", pear: "Pear", marquise: "Marquise", radiant: "Radiant", emerald: "Emerald", princess: "Princess", cushion: "Cushion",
      white: "White gold", yellow: "Yellow gold", rose: "Rose gold",
      new: "New", bridal: "Bridal",
      ct: "ct", cut: "Cut", carat: "Carat", color: "Color", clarity: "Clarity", metal: "Metal",
      pon: "Price on request", add: "Add to selection", added: "Added to your selection", qty: "Amount",
      wishAdd: "Saved to your wishlist", wishRemove: "Removed from your wishlist",
      wishEmpty: "Your wishlist is empty. Tap the heart on a piece to save it.",
      wishShowing: "Showing your wishlist", wishShowAll: "Showing all pieces",
      designTitle: "Design <em>your own</em> ring", designP: "Pick a cut, a metal and a size. We send you real stone options and a price on WhatsApp.",
      dNote: "Anything else? (optional)", dNotePh: "Budget, engraving, ring size...", sendDesign: "Send my design on WhatsApp",
      designMsg: "Hello Zynem, I would like to design a ring:",
      visitTitle: "Private <em>appointments</em> only",
      visitP: "Meet our designer, see the stones in person, and take your time. Book a time and we confirm on WhatsApp.",
      vDate: "Day", vTime: "Time", morning: "Morning", evening: "Evening", vFor: "I am looking for",
      forEngagement: "An engagement ring", forBridal: "A bridal set", forCustom: "A custom design", forInvestment: "An investment piece", forOther: "Something else",
      visitError: "Please write your name and choose a day.", bookWa: "Request appointment on WhatsApp",
      visitMsg: "Hello Zynem, I would like to book a private appointment.",
      rights: "© Zynem fine jewelry. Bahrain.", crLabel: "CR",
      bagTitle: "Your selection", bagEmpty: "Nothing here yet. Add a piece you love.",
      total: "Total", ponNote: "Some pieces are priced on request. We send you the final price on WhatsApp.",
      remove: "Remove", fName: "Your name", fArea: "Area", fAreaPh: "e.g. Riffa, Block 901",
      fNote: "Note (optional)", fNotePh: "Ring size, gift wrap, delivery time...",
      formError: "Please write your name and area.", orderWa: "Send order on WhatsApp", payOnline: "Pay by card or BenefitPay (soon)",
      waHello: "Hello Zynem, I would like to order:", waName: "Name", waArea: "Area", waNote: "Note", waFor: "Looking for",
      waTotalKnown: "Total of priced pieces", opened: "Opening WhatsApp", lang: "عربي", wishlist: "Wishlist", bag: "Selection"
    },
    ar: {
      skip: "انتقل إلى المجموعة", navNew: "الجديد", navShop: "المجموعة", navBridal: "العرائس", navDesign: "صمّمي خاتمك", navVisit: "المواعيد",
      heroKicker: "مجوهرات راقية وألماس، البحرين",
      heroTitle: "قطع ألماس <em>فريدة</em>، صُمّمت <em>لكِ</em>",
      heroSub: "خواتم خطوبة، أطقم عرائس، وقطع استثمارية، تصنعها مصممتنا في مواعيد خاصة.",
      heroShop: "تسوّقي المجموعة", heroVisit: "احجزي موعداً خاصاً", heroCaption: "حرّكي المؤشر فوق الألماسة",
      selTitle: "مختاراتنا من <em>المجوهرات</em>", selP: "قطع جديدة ومفضّلات العرائس، اختارتها مصممتنا لهذا الموسم.", viewAll: "شاهدي كل القطع",
      prev: "السابق", next: "التالي",
      bridalKicker: "عرائسنا", bridalTitle: "مجموعة <em>العرائس</em>",
      bridalP: "خواتم سوليتير، دبل متناسقة، وأطقم عرائس كاملة. تعالي مع والدتك أو أختك أو صديقتك، واختاري معهن في موعد خاص.",
      bridalShop: "شاهدي قطع العرائس", bridalShowing: "عرض قطع العرائس",
      instaTitle: "تابعينا على <em>إنستغرام</em>",
      shopTitle: "<em>المجموعة</em>", search: "بحث", searchPh: "ابحثي بالاسم أو القصة أو المعدن",
      sampleNote: "قطع تجريبية حالياً. قطع زينم الحقيقية قريباً.",
      empty: "لا توجد قطع مطابقة. جربي كلمة أخرى، أو اختاري \"الكل\" و\"كل القصّات\".",
      all: "الكل", engagement: "خطوبة", rings: "خواتم", necklaces: "قلائد", earrings: "أقراط", bracelets: "أساور", sets: "أطقم",
      allCuts: "كل القصّات",
      round: "دائري", oval: "بيضاوي", pear: "كمثرى", marquise: "ماركيز", radiant: "راديانت", emerald: "زمرد", princess: "برنسيس", cushion: "كوشن",
      white: "ذهب أبيض", yellow: "ذهب أصفر", rose: "ذهب وردي",
      new: "جديد", bridal: "عرائس",
      ct: "قيراط", cut: "القصّة", carat: "القيراط", color: "اللون", clarity: "النقاء", metal: "المعدن",
      pon: "السعر عند الطلب", add: "أضيفي إلى اختياراتي", added: "تمت الإضافة إلى اختياراتك", qty: "الكمية",
      wishAdd: "تم الحفظ في المفضلة", wishRemove: "تمت الإزالة من المفضلة",
      wishEmpty: "المفضلة فارغة. اضغطي على القلب لحفظ قطعة.",
      wishShowing: "عرض المفضلة", wishShowAll: "عرض كل القطع",
      designTitle: "صمّمي <em>خاتمك</em> بنفسك", designP: "اختاري القصّة والمعدن والحجم. نرسل لك خيارات أحجار حقيقية والسعر على واتساب.",
      dNote: "إضافات؟ (اختياري)", dNotePh: "الميزانية، نقش، مقاس الخاتم...", sendDesign: "أرسلي تصميمي عبر واتساب",
      designMsg: "مرحباً زينم، أود تصميم خاتم:",
      visitTitle: "مواعيد <em>خاصة</em> فقط",
      visitP: "قابلي مصممتنا، شاهدي الأحجار بنفسك، وخذي وقتك. احجزي موعداً ونؤكده لك على واتساب.",
      vDate: "اليوم", vTime: "الوقت", morning: "صباحاً", evening: "مساءً", vFor: "أبحث عن",
      forEngagement: "خاتم خطوبة", forBridal: "طقم عروس", forCustom: "تصميم خاص", forInvestment: "قطعة استثمارية", forOther: "شيء آخر",
      visitError: "اكتبي اسمك واختاري اليوم.", bookWa: "اطلبي موعداً عبر واتساب",
      visitMsg: "مرحباً زينم، أود حجز موعد خاص.",
      rights: "© زينم للمجوهرات الراقية. البحرين.", crLabel: "س.ت",
      bagTitle: "اختياراتك", bagEmpty: "لا يوجد شيء بعد. أضيفي قطعة تحبينها.",
      total: "المجموع", ponNote: "بعض القطع سعرها عند الطلب. نرسل لك السعر النهائي على واتساب.",
      remove: "إزالة", fName: "الاسم", fArea: "المنطقة", fAreaPh: "مثال: الرفاع، مجمع 901",
      fNote: "ملاحظة (اختياري)", fNotePh: "مقاس الخاتم، تغليف هدية، وقت التوصيل...",
      formError: "اكتبي اسمك ومنطقتك.", orderWa: "أرسلي الطلب عبر واتساب", payOnline: "الدفع بالبطاقة أو بنفت باي (قريباً)",
      waHello: "مرحباً زينم، أود طلب:", waName: "الاسم", waArea: "المنطقة", waNote: "ملاحظة", waFor: "أبحث عن",
      waTotalKnown: "مجموع القطع المسعّرة", opened: "جارٍ فتح واتساب", lang: "EN", wishlist: "المفضلة", bag: "اختياراتي"
    }
  };

  const CATS = ["all", "engagement", "rings", "necklaces", "earrings", "bracelets", "sets"];
  const SHAPES = ["round", "oval", "pear", "marquise", "radiant", "emerald", "princess", "cushion"];
  const METALS = {
    white: ["#F6F8FA", "#C5CBD1", "#868D95"],
    yellow: ["#F7E1A1", "#D4AA52", "#9A7226"],
    rose: ["#F6D2C3", "#D69B86", "#A06654"]
  };
  const CARATS = ["0.5", "1", "1.5", "2", "3+"];

  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem("zynem_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("zynem_" + k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  };

  const state = {
    lang: store.get("lang", CONFIG.defaultLanguage || "ar"),
    cat: "all", shape: null, query: "", onlyWish: false, onlyBridal: false,
    cart: store.get("cart", []).filter(l => PRODUCTS.some(p => p.id === l.id)),
    wish: store.get("wish", []).filter(id => PRODUCTS.some(p => p.id === id)),
    design: { shape: "oval", metal: "white", carat: "1" }
  };

  const t = k => (TEXT[state.lang] && TEXT[state.lang][k]) || TEXT.en[k] || k;
  const product = id => PRODUCTS.find(p => p.id === id);
  const money = n => {
    const v = Number(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 3 });
    return state.lang === "ar" ? v + " " + CONFIG.currency.ar : CONFIG.currency.en + " " + v;
  };
  const priceText = p => p.price == null ? t("pon") : money(p.price);
  const specLine = p => [p.carat ? `${p.carat} ${t("ct")}` : "", t(p.shape), [p.color, p.clarity].filter(Boolean).join(" "), t(p.metal)]
    .filter(Boolean).join(" · ");

  /* ---------- Diamond drawings (used until real photos are added) ---------- */
  function stonePath(shape, s) {
    const r = n => +(n * s).toFixed(1);
    switch (shape) {
      case "oval": return `M0 ${r(-1)} A${r(.7)} ${r(1)} 0 1 1 0 ${r(1)} A${r(.7)} ${r(1)} 0 1 1 0 ${r(-1)}Z`;
      case "pear": return `M0 ${r(-1)} C${r(.32)} ${r(-.55)} ${r(.72)} ${r(-.05)} ${r(.72)} ${r(.32)} A${r(.72)} ${r(.68)} 0 0 1 ${r(-.72)} ${r(.32)} C${r(-.72)} ${r(-.05)} ${r(-.32)} ${r(-.55)} 0 ${r(-1)}Z`;
      case "marquise": return `M0 ${r(-1)} Q${r(.95)} 0 0 ${r(1)} Q${r(-.95)} 0 0 ${r(-1)}Z`;
      case "radiant": return `M${r(-.5)} ${r(-1)}H${r(.5)}L${r(.72)} ${r(-.78)}V${r(.78)}L${r(.5)} ${r(1)}H${r(-.5)}L${r(-.72)} ${r(.78)}V${r(-.78)}Z`;
      case "emerald": return `M${r(-.42)} ${r(-1)}H${r(.42)}L${r(.66)} ${r(-.76)}V${r(.76)}L${r(.42)} ${r(1)}H${r(-.42)}L${r(-.66)} ${r(.76)}V${r(-.76)}Z`;
      case "princess": return `M${r(-.85)} ${r(-.85)}H${r(.85)}V${r(.85)}H${r(-.85)}Z`;
      case "cushion": return `M${r(-.5)} ${r(-.9)}H${r(.5)}Q${r(.9)} ${r(-.9)} ${r(.9)} ${r(-.5)}V${r(.5)}Q${r(.9)} ${r(.9)} ${r(.5)} ${r(.9)}H${r(-.5)}Q${r(-.9)} ${r(.9)} ${r(-.9)} ${r(.5)}V${r(-.5)}Q${r(-.9)} ${r(-.9)} ${r(-.5)} ${r(-.9)}Z`;
      default: return `M0 ${r(-1)} A${r(1)} ${r(1)} 0 1 1 0 ${r(1)} A${r(1)} ${r(1)} 0 1 1 0 ${r(-1)}Z`;
    }
  }
  let gid = 0;
  function stone(shape, x, y, s, id) {
    const d = stonePath(shape, s), c = `c${id}_${++gid}`;
    let lines = "";
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4 + Math.PI / 8;
      lines += `<line x1="0" y1="0" x2="${(Math.cos(a) * s * 1.6).toFixed(1)}" y2="${(Math.sin(a) * s * 1.6).toFixed(1)}"/>`;
    }
    const step = shape === "emerald" ? `<path d="${stonePath("emerald", s * .72)}" fill="none"/>` : "";
    return `<g transform="translate(${x} ${y})">
      <clipPath id="${c}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="url(#st${id})"/>
      <g clip-path="url(#${c})" stroke="#fff" stroke-opacity=".7" stroke-width="${Math.max(.6, s / 40).toFixed(2)}" fill="none">
        ${lines}<path d="${stonePath(shape, s * .5)}" fill="rgba(255,255,255,.35)"/>${step}
        <path d="${stonePath(shape, s * .5)}" transform="translate(${-s * .15} ${-s * .2}) scale(.35)" fill="rgba(180,225,255,.55)" stroke="none"/>
      </g>
      <path d="${d}" fill="none" stroke="#7F949F" stroke-width="${Math.max(.6, s / 30).toFixed(2)}"/>
    </g>`;
  }
  function defs(id, metal) {
    const m = METALS[metal] || METALS.white;
    return `<defs>
      <radialGradient id="st${id}" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#EAF2F6"/><stop offset=".8" stop-color="#B9CAD3"/><stop offset="1" stop-color="#8FA4B0"/></radialGradient>
      <linearGradient id="mt${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".5" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient>
    </defs>`;
  }
  function art(p) {
    const id = ++gid, M = `url(#mt${id})`, sh = p.shape || "round";
    let body = "";
    if (p.category === "engagement" || p.category === "rings" || !p.category) {
      const tall = ["pear", "marquise", "oval", "emerald", "radiant"].includes(sh);
      const sz = 52 + Math.min(3, parseFloat(p.carat) || 1) * 8;
      body = `<ellipse cx="200" cy="335" rx="96" ry="102" fill="none" stroke="${M}" stroke-width="15"/>
        <ellipse cx="200" cy="335" rx="96" ry="102" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" transform="translate(-4 -5)"/>
        <path d="M150 248 Q200 ${tall ? 222 : 228} 250 248" fill="none" stroke="${M}" stroke-width="10"/>
        <path d="M172 ${tall ? 200 : 215} L180 240 M228 ${tall ? 200 : 215} L220 240" stroke="${M}" stroke-width="6" stroke-linecap="round"/>`
        + stone(sh, 200, tall ? 190 - sz * .35 : 198 - sz * .15, sz, id);
    } else if (p.category === "necklaces" || p.category === "sets") {
      let dots = "";
      for (let k = 0; k <= 30; k++) { const a = Math.PI * (.06 + .88 * k / 30); dots += `<circle cx="${(200 - 165 * Math.cos(a)).toFixed(1)}" cy="${(70 + 175 * Math.sin(a)).toFixed(1)}" r="3.2" fill="${M}"/>`; }
      const small = p.category === "sets";
      body = dots + `<circle cx="200" cy="252" r="8" fill="none" stroke="${M}" stroke-width="4"/>` + stone(sh, 200, small ? 300 : 315, small ? 42 : 52, id);
      if (small) body += stone("round", 120, 430, 22, id) + stone("round", 280, 430, 22, id);
    } else if (p.category === "earrings") {
      body = [135, 265].map(x => `<circle cx="${x}" cy="250" r="${54}" fill="none" stroke="${M}" stroke-width="5"/>` + stone(sh, x, 250, 44, id)).join("");
    } else {
      let beads = "";
      for (let k = 0; k < 22; k++) {
        const a = 2 * Math.PI * k / 22, x = 200 + 140 * Math.cos(a), y = 260 + 82 * Math.sin(a);
        beads += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="${M}"/>` + stone("round", x.toFixed(1), y.toFixed(1), 11, id);
      }
      body = beads;
    }
    return `<svg viewBox="0 0 400 500" aria-hidden="true">${defs(id, p.metal)}${body}</svg>`;
  }
  const media = p => p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name[state.lang])}" loading="lazy">` : art(p);
  const shapeIcon = sh => `<svg viewBox="-30 -30 60 60" aria-hidden="true"><path d="${stonePath(sh, 24)}" fill="none" stroke="currentColor" stroke-width="2"/><path d="${stonePath(sh, 12)}" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".6"/></svg>`;

  /* ---------- Hero diamond that catches the light ---------- */
  function buildGem() {
    const svg = $("#gem"); if (!svg) return;
    const T = [], G = [], B = [], H = [], C = [300, 482];
    for (let i = 0; i <= 4; i++) T.push([190 + i * 55, 118]);
    for (let k = 0; k <= 8; k++) { const x = 70 + k * 57.5; G.push([x, 205]); B.push([x, 217]); }
    for (let k = 0; k < 8; k++) { const xm = (B[k][0] + B[k + 1][0]) / 2; H.push([300 + (xm - 300) * .62, 315]); }
    const faces = [];
    const add = (pts, zone) => faces.push({ pts, zone, cx: pts.reduce((s, p) => s + p[0], 0) / pts.length });
    add(T, "table");
    for (let i = 0; i < 4; i++) add([T[i], T[i + 1], G[2 * i + 1]], "crown");
    for (let k = 0; k < 8; k++) add([G[k], G[k + 1], T[Math.floor((k + 1) / 2)]], "crown");
    for (let k = 0; k < 8; k++) add([G[k], G[k + 1], B[k + 1], B[k]], "girdle");
    for (let k = 0; k < 8; k++) { add([B[k], B[k + 1], H[k]], "pav"); add([B[k], H[k], C], "pav"); add([B[k + 1], H[k], C], "pav"); }
    const tablePoly = `<polygon points="190,118 410,118 398,108 202,108"/>`;
    svg.innerHTML = `<g stroke="rgba(255,255,255,.45)" stroke-width="1" stroke-linejoin="round">${tablePoly}${faces.map((f, i) =>
      `<polygon data-i="${i}" points="${f.pts.map(p => p.join(",")).join(" ")}"/>`).join("")}</g>
      ${[[150, 150], [455, 175], [300, 95], [235, 360], [380, 300]].map(([x, y], i) =>
        `<path class="spark" data-s="${i}" d="M${x} ${y - 22}L${x + 4} ${y - 4}L${x + 22} ${y}L${x + 4} ${y + 4}L${x} ${y + 22}L${x - 4} ${y + 4}L${x - 22} ${y}L${x - 4} ${y - 4}Z" fill="#fff" opacity="0"/>`).join("")}`;
    const polys = [...svg.querySelectorAll("polygon[data-i]")], sparks = [...svg.querySelectorAll(".spark")];
    svg.querySelector("polygon:not([data-i])").setAttribute("fill", "rgba(235,245,250,.9)");
    function light(lx, ly) {
      polys.forEach((el, i) => {
        const f = faces[i], nx = (f.cx - 300) / 230, seed = ((i * 73) % 17) / 17;
        const v = Math.cos((nx * 1.7 - lx * 1.5) * Math.PI + seed * 2.4 + ly * .8);
        let b = .5 + .5 * v;
        if (f.zone === "pav") b *= .82; if (f.zone === "table") b = .75 + .25 * b; if (f.zone === "girdle") b = .55 + .3 * b;
        let fill;
        if (b > .8 && i % 4 === 0) fill = `hsl(${Math.round((i * 47 + lx * 160 + 720) % 360)} 80% ${74 + b * 10}%)`;
        else fill = `hsl(${f.zone === "pav" ? 178 : 200} ${f.zone === "pav" ? 22 : 30}% ${Math.round(34 + b * 62)}%)`;
        el.setAttribute("fill", fill);
      });
      sparks.forEach((el, i) => { el.setAttribute("opacity", Math.max(0, Math.cos(lx * 4 + i * 1.3 + ly)) > .85 ? ".95" : "0"); });
    }
    light(.25, 0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0, frame = 0;
    const stage = $("#gemStage"), hero = $("#hero");
    hero.addEventListener("pointermove", e => {
      last = Date.now();
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = stage.getBoundingClientRect();
        const lx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width / 1.4)));
        const ly = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (r.height / 1.4)));
        light(lx, ly);
      });
    });
    // When nobody moves the pointer, light sweeps slowly across the stone
    setInterval(() => {
      if (document.hidden || Date.now() - last < 2500) return;
      const tm = Date.now() / 2400; light(Math.sin(tm) * .9, Math.cos(tm * .7) * .3);
    }, 140);
  }

  /* ---------- Language ---------- */
  function applyLang() {
    const html = document.documentElement;
    html.lang = state.lang; html.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); }); // fixed text from TEXT only
    $("#selPrev").setAttribute("aria-label", t("prev")); $("#selNext").setAttribute("aria-label", t("next"));
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $("#langBtn").textContent = t("lang");
    $("#langBtn").setAttribute("aria-label", state.lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    $("#wishBtn").setAttribute("aria-label", t("wishlist")); $("#cartBtn").setAttribute("aria-label", t("bag"));
    $("#crLine").textContent = CONFIG.cr ? `${t("crLabel")} ${CONFIG.cr}` : "";
    renderFilters(); renderGrid(); renderSelection(); renderBag(); renderDesign(); renderArt();
  }

  /* ---------- Collection ---------- */
  function renderFilters() {
    $("#filters").innerHTML = CATS.map(c =>
      `<button class="chip" role="tab" type="button" data-cat="${c}" aria-selected="${state.cat === c}">${t(c)}</button>`).join("");
    $("#shapes").innerHTML = `<button class="shape" type="button" data-shape="" aria-pressed="${!state.shape}">${shapeIcon("round").replace('stroke-width="2"', 'stroke-width="2" stroke-dasharray="3 4"')}${t("allCuts")}</button>` +
      SHAPES.map(s => `<button class="shape" type="button" data-shape="${s}" aria-pressed="${state.shape === s}">${shapeIcon(s)}${t(s)}</button>`).join("");
  }
  function visible() {
    const q = state.query.trim().toLowerCase();
    return PRODUCTS.filter(p =>
      (state.cat === "all" || p.category === state.cat) &&
      (!state.shape || p.shape === state.shape) &&
      (!state.onlyWish || state.wish.includes(p.id)) &&
      (!state.onlyBridal || p.tag === "bridal" || p.category === "engagement" || p.category === "sets") &&
      (!q || [p.name.en, p.name.ar, TEXT.en[p.shape], TEXT.ar[p.shape], TEXT.en[p.metal], TEXT.ar[p.metal], TEXT.en[p.category], TEXT.ar[p.category], p.color, p.clarity]
        .join(" ").toLowerCase().includes(q)));
  }
  const heartSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
  function card(p) {
    return `
      <article class="card">
        <div class="card-frame">
          <button class="card-media" type="button" data-open="${esc(p.id)}" aria-label="${esc(p.name[state.lang])}">${media(p)}</button>
          ${p.tag ? `<span class="tag tag-${esc(p.tag)}">${t(p.tag)}</span>` : ""}
          <button class="heart" type="button" data-wish="${esc(p.id)}" aria-pressed="${state.wish.includes(p.id)}" aria-label="${t("wishlist")}">${heartSvg}</button>
        </div>
        <h3 class="card-name">${esc(p.name[state.lang])}</h3>
        <p class="specs">${esc(specLine(p))}</p>
        <span class="price ${p.price == null ? "pon" : ""}">${priceText(p)}</span>
        <button class="add" type="button" data-add="${esc(p.id)}">${t("add")}</button>
      </article>`;
  }
  function renderGrid() {
    const list = visible();
    $("#sampleNote").hidden = !CONFIG.showSampleNote;
    $("#grid").innerHTML = list.map(card).join("");
    const empty = $("#emptyMsg");
    empty.hidden = list.length > 0;
    empty.textContent = state.onlyWish && !state.wish.length ? t("wishEmpty") : t("empty");
  }
  // "Our selection" row: tagged pieces first, then the rest, up to 8
  function renderSelection() {
    const tagged = PRODUCTS.filter(p => p.tag), rest = PRODUCTS.filter(p => !p.tag);
    $("#selRow").innerHTML = [...tagged, ...rest].slice(0, 8).map(card).join("");
  }
  function scrollSel(dir) {
    const row = $("#selRow"), c = row.querySelector(".card");
    const step = c ? c.getBoundingClientRect().width + 24 : 300;
    const rtl = document.documentElement.dir === "rtl";
    row.scrollBy({ left: dir * step * (rtl ? -1 : 1), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  /* ---------- Pictures in the hero, bridal and Instagram frames ---------- */
  const IMG = (CONFIG.images || {});
  const photo = (src, alt) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
  function renderArt() {
    const main = $("#heroMain");
    if (IMG.heroMain) { main.classList.add("has-photo"); if (!main.querySelector("img")) main.insertAdjacentHTML("beforeend", photo(IMG.heroMain, "Zynem")); $("#heroCaption").hidden = true; }
    $("#heroSmall").innerHTML = IMG.heroSmall ? photo(IMG.heroSmall, "Zynem") : art({ category: "rings", shape: "oval", metal: "rose", carat: 1.5 });
    $("#bridalArt").innerHTML = IMG.bridal ? photo(IMG.bridal, t("bridalKicker")) : art({ category: "sets", shape: "pear", metal: "white" });
    const insta = `https://instagram.com/${CONFIG.instagram}`;
    const pics = IMG.instagram || [];
    const fallback = [["rings", "marquise", "rose"], ["earrings", "round", "white"], ["necklaces", "pear", "yellow"], ["engagement", "radiant", "white"], ["bracelets", "round", "yellow"], ["rings", "emerald", "white"]];
    $("#instaRow").innerHTML = fallback.map((f, i) =>
      `<a href="${insta}" target="_blank" rel="noopener" aria-label="Instagram">${pics[i] ? photo(pics[i], "Zynem Instagram") : art({ category: f[0], shape: f[1], metal: f[2] })}</a>`).join("");
    $("#instaHandle").textContent = "@" + CONFIG.instagram; $("#instaHandle").href = insta;
  }
  // Frames uncover once when they scroll into view
  function reveal() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = document.querySelectorAll(".frame-small, .bridal-frame, .design-preview");
    // watch the parent (a hidden frame can't be seen by the observer itself)
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll(":scope > .reveal").forEach(el => el.classList.add("in"));
      io.unobserve(e.target);
    }), { threshold: .15 });
    els.forEach(el => { el.classList.add("reveal"); io.observe(el.parentElement); });
  }

  /* ---------- Product window ---------- */
  let pdQty = 1;
  function openProduct(id) {
    const p = product(id); if (!p) return;
    pdQty = 1;
    const rows = [["cut", t(p.shape)], ["carat", p.carat ? `${p.carat} ${t("ct")}` : ""], ["color", p.color], ["clarity", p.clarity], ["metal", t(p.metal)]]
      .filter(r => r[1]).map(r => `<tr><th>${t(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("");
    $("#pdBody").innerHTML = `
      <div class="pd-media">${media(p)}</div>
      <div class="pd-info">
        <h3>${esc(p.name[state.lang])}</h3>
        <span class="price ${p.price == null ? "pon" : ""}">${priceText(p)}</span>
        <table class="spec-table"><tbody>${rows}</tbody></table>
        <div><div class="qty" role="group" aria-label="${t("qty")}"><button type="button" data-pdq="-1" aria-label="-">−</button><output id="pdQty">1</output><button type="button" data-pdq="1" aria-label="+">+</button></div></div>
        <button class="btn btn-wa" type="button" id="pdAdd">${t("add")}</button>
      </div>`;
    $("#pdAdd").onclick = () => { addToCart(p.id, pdQty); $("#productDialog").close(); };
    const d = $("#productDialog");
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }

  /* ---------- Selection (cart) ---------- */
  function save() { store.set("cart", state.cart); store.set("wish", state.wish); }
  function bump(el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  function addToCart(id, qty = 1) {
    const line = state.cart.find(l => l.id === id);
    if (line) line.qty += qty; else state.cart.push({ id, qty });
    save(); renderBag(); bump($("#cartCount")); toast(t("added"));
  }
  function totals() {
    let known = 0, pon = false;
    state.cart.forEach(l => { const p = product(l.id); if (p.price == null) pon = true; else known += p.price * l.qty; });
    return { known, pon };
  }
  function renderBag() {
    const count = state.cart.reduce((s, l) => s + l.qty, 0);
    const cc = $("#cartCount"); cc.textContent = count; cc.dataset.zero = count === 0;
    const wc = $("#wishCount"); wc.textContent = state.wish.length; wc.dataset.zero = state.wish.length === 0;
    if (!state.cart.length) { $("#bagItems").innerHTML = `<p class="bag-empty">${t("bagEmpty")}</p>`; $("#bagFoot").hidden = true; return; }
    $("#bagFoot").hidden = false;
    $("#bagItems").innerHTML = state.cart.map((l, n) => {
      const p = product(l.id);
      return `<div class="line">
        <div class="line-media">${media(p)}</div>
        <div>
          <p class="line-name">${esc(p.name[state.lang])}</p>
          <p class="specs">${esc(specLine(p))}</p>
          <div class="qty" role="group" aria-label="${t("qty")}"><button type="button" data-q="${n}" data-d="-1" aria-label="-">−</button><output>${l.qty}</output><button type="button" data-q="${n}" data-d="1" aria-label="+">+</button></div>
        </div>
        <div><p class="line-price">${p.price == null ? t("pon") : money(p.price * l.qty)}</p><button class="remove" type="button" data-rm="${n}">${t("remove")}</button></div>
      </div>`;
    }).join("");
    const { known, pon } = totals();
    $("#total").textContent = known > 0 ? money(known) + (pon ? " +" : "") : t("pon");
    $("#ponNote").hidden = !pon;
    $("#payOnline").disabled = !CONFIG.onlinePayment;
  }
  function openBag() {
    $("#bag").classList.add("open"); $("#bag").setAttribute("aria-hidden", "false");
    $("#scrim").hidden = false; document.body.style.overflow = "hidden";
    setTimeout(() => $("#bagClose").focus(), 50);
  }
  function closeBag() {
    $("#bag").classList.remove("open"); $("#bag").setAttribute("aria-hidden", "true");
    $("#scrim").hidden = true; document.body.style.overflow = ""; $("#cartBtn").focus();
  }

  /* ---------- Design your own ---------- */
  function renderDesign() {
    const d = state.design;
    $("#dShape").innerHTML = `<legend>${t("cut")}</legend>` + SHAPES.map(s =>
      `<button class="pill" type="button" data-dshape="${s}" aria-pressed="${d.shape === s}">${shapeIcon(s)}${t(s)}</button>`).join("");
    $("#dMetal").innerHTML = `<legend>${t("metal")}</legend>` + Object.keys(METALS).map(m =>
      `<button class="pill" type="button" data-dmetal="${m}" aria-pressed="${d.metal === m}"><span class="metal-dot" style="background:linear-gradient(135deg,${METALS[m][0]},${METALS[m][2]})"></span>${t(m)}</button>`).join("");
    $("#dCarat").innerHTML = `<legend>${t("carat")}</legend>` + CARATS.map(c =>
      `<button class="pill" type="button" data-dcarat="${c}" aria-pressed="${d.carat === c}">${c} ${t("ct")}</button>`).join("");
    $("#designArt").innerHTML = art({ category: "engagement", shape: d.shape, metal: d.metal, carat: d.carat });
    $("#designSummary").textContent = `${t(d.shape)} · ${d.carat} ${t("ct")} · ${t(d.metal)}`;
  }

  /* ---------- WhatsApp ---------- */
  function waLink(text) { return `https://wa.me/${CONFIG.whatsappNumber}` + (text ? `?text=${encodeURIComponent(text)}` : ""); }
  function openWa(text) {
    const url = waLink(text);
    window.__lastWaUrl = url; // used by tests
    toast(t("opened"));
    const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  }
  function orderMessage(f) {
    const lines = state.cart.map((l, n) => {
      const p = product(l.id);
      return `${n + 1}. ${p.name[state.lang]} (${specLine(p)}) × ${l.qty} = ${p.price == null ? t("pon") : money(p.price * l.qty)}`;
    });
    const { known, pon } = totals();
    const out = [t("waHello"), "", ...lines, ""];
    if (known > 0) out.push(`${pon ? t("waTotalKnown") : t("total")}: ${money(known)}`);
    if (pon) out.push(t("ponNote"));
    out.push("", `${t("waName")}: ${f.name.value.trim()}`, `${t("waArea")}: ${f.area.value.trim()}`);
    if (f.note.value.trim()) out.push(`${t("waNote")}: ${f.note.value.trim()}`);
    return out.join("\n");
  }
  function checkFields(fields, errEl) {
    const bad = fields.filter(el => !el.value.trim());
    fields.forEach(el => el.setAttribute("aria-invalid", bad.includes(el)));
    errEl.hidden = bad.length === 0;
    if (bad.length) bad[0].focus();
    return bad.length === 0;
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("button"); if (!el) return;
    const ds = el.dataset;
    if (ds.cat) { state.cat = ds.cat; state.onlyBridal = false; renderFilters(); renderGrid(); }
    else if (ds.shape !== undefined) { state.shape = ds.shape || null; renderFilters(); renderGrid(); }
    else if (ds.open) openProduct(ds.open);
    else if (ds.add) addToCart(ds.add, 1);
    else if (ds.wish) {
      const id = ds.wish, has = state.wish.includes(id);
      state.wish = has ? state.wish.filter(w => w !== id) : [...state.wish, id];
      save(); document.querySelectorAll(`[data-wish="${CSS.escape(id)}"]`).forEach(b => b.setAttribute("aria-pressed", !has)); renderBag(); bump($("#wishCount"));
      toast(t(has ? "wishRemove" : "wishAdd"));
      if (state.onlyWish) renderGrid();
    }
    else if (ds.pdq) { pdQty = Math.max(1, pdQty + Number(ds.pdq)); $("#pdQty").textContent = pdQty; }
    else if (ds.q !== undefined) {
      const l = state.cart[ds.q]; l.qty += Number(ds.d);
      if (l.qty < 1) state.cart.splice(ds.q, 1);
      save(); renderBag();
    }
    else if (ds.rm !== undefined) { state.cart.splice(ds.rm, 1); save(); renderBag(); }
    else if (ds.dshape) { state.design.shape = ds.dshape; renderDesign(); }
    else if (ds.dmetal) { state.design.metal = ds.dmetal; renderDesign(); }
    else if (ds.dcarat) { state.design.carat = ds.dcarat; renderDesign(); }
    else if (el.hasAttribute("data-close")) $("#productDialog").close();
  });
  $("#productDialog").addEventListener("click", e => { if (e.target.id === "productDialog") e.target.close(); });
  $("#cartBtn").addEventListener("click", openBag);
  $("#bagClose").addEventListener("click", closeBag);
  $("#scrim").addEventListener("click", closeBag);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#bag").classList.contains("open")) closeBag(); });
  $("#wishBtn").addEventListener("click", () => {
    state.onlyWish = !state.onlyWish; renderGrid();
    toast(t(state.onlyWish ? "wishShowing" : "wishShowAll")); $("#shop").scrollIntoView();
  });
  $("#langBtn").addEventListener("click", () => { state.lang = state.lang === "ar" ? "en" : "ar"; store.set("lang", state.lang); applyLang(); });
  $("#searchInput").addEventListener("input", e => { state.query = e.target.value; renderGrid(); });
  $("#orderForm").addEventListener("submit", e => {
    e.preventDefault(); const f = e.target;
    if (checkFields([f.name, f.area], $("#formError"))) openWa(orderMessage(f));
  });
  $("#sendDesign").addEventListener("click", () => {
    const d = state.design, note = $("#dNoteInput").value.trim();
    const out = [t("designMsg"), "", `${t("cut")}: ${t(d.shape)}`, `${t("carat")}: ${d.carat} ${t("ct")}`, `${t("metal")}: ${t(d.metal)}`];
    if (note) out.push(`${t("waNote")}: ${note}`);
    openWa(out.join("\n"));
  });
  // appointment: earliest day is today (local date)
  const now = new Date();
  $("#vDate").min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  $("#visitForm").addEventListener("submit", e => {
    e.preventDefault(); const f = e.target;
    if (!checkFields([f.name, f.date], $("#visitError"))) return;
    const out = [t("visitMsg"), "", `${t("waName")}: ${f.name.value.trim()}`, `${t("vDate")}: ${f.date.value}`,
      `${t("vTime")}: ${f.time.options[f.time.selectedIndex].text}`, `${t("waFor")}: ${f.for.options[f.for.selectedIndex].text}`];
    openWa(out.join("\n"));
  });

  $("#selPrev").addEventListener("click", () => scrollSel(-1));
  $("#selNext").addEventListener("click", () => scrollSel(1));
  $("#bridalShop").addEventListener("click", () => {
    state.onlyBridal = true; state.cat = "all"; state.shape = null; state.onlyWish = false;
    renderFilters(); renderGrid(); toast(t("bridalShowing")); $("#shop").scrollIntoView();
  });

  const insta = `https://instagram.com/${CONFIG.instagram}`;
  $("#footInsta").href = insta; $("#footWa").href = waLink("");

  applyLang();
  buildGem();
  reveal();
})();
