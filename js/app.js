/* Zynem store app. Text for both languages is in TEXT below. */
(function () {
  "use strict";

  const TEXT = {
    en: {
      skip: "Skip to shop", navShop: "Shop", navStory: "Our story",
      heroTitle: "Pearls of the Gulf, made for every day",
      heroSub: "Gold and pearl pieces, designed in Bahrain. Choose what you love and order in one message on WhatsApp.",
      heroShop: "Shop the collection", heroInsta: "See us on Instagram",
      shopTitle: "The collection", search: "Search", searchPh: "Search jewelry",
      empty: "No pieces match your search. Try another word or choose \"All\".",
      all: "All", rings: "Rings", necklaces: "Necklaces", earrings: "Earrings", bracelets: "Bracelets",
      new: "New", best: "Best seller",
      add: "Add to bag", added: "Added to your bag", choose: "Choose a size", size: "Size", qty: "Amount",
      wishAdd: "Saved to your wishlist", wishRemove: "Removed from your wishlist",
      wishEmpty: "Your wishlist is empty. Tap the heart on a piece to save it.",
      wishShowing: "Showing your wishlist", wishShowAll: "Showing all pieces",
      storyTitle: "Small pieces with a Bahraini story",
      storyP: "Bahrain was the pearl capital of the world. Zynem brings that story into simple, modern jewelry you can wear to class, to work, or to a wedding.",
      step1t: "Choose", step1: "Add the pieces you love to your bag.",
      step2t: "Send", step2: "Press \"Order on WhatsApp\". Your order is written for you.",
      step3t: "Receive", step3: "We confirm, then deliver anywhere in Bahrain.",
      rights: "© Zynem. Made in Bahrain.",
      bagTitle: "Your bag", bagEmpty: "Your bag is empty. Add a piece you love.",
      subtotal: "Subtotal", delivery: "Delivery", free: "Free", total: "Total",
      remove: "Remove", fName: "Your name", fArea: "Area", fAreaPh: "e.g. Riffa, Block 901",
      fNote: "Note (optional)", fNotePh: "Gift wrap, delivery time...",
      formError: "Please write your name and area so we can deliver your order.",
      orderWa: "Order on WhatsApp", payOnline: "Pay by card or BenefitPay (soon)",
      waHello: "Hello Zynem, I would like to order:", waName: "Name", waArea: "Area", waNote: "Note",
      opened: "Opening WhatsApp with your order", lang: "عربي"
    },
    ar: {
      skip: "انتقل إلى المتجر", navShop: "المتجر", navStory: "قصتنا",
      heroTitle: "لؤلؤ الخليج، لكل يوم",
      heroSub: "قطع من الذهب واللؤلؤ، بتصميم بحريني. اختاري ما تحبين واطلبي برسالة واحدة على واتساب.",
      heroShop: "تسوّقي المجموعة", heroInsta: "تابعينا على إنستغرام",
      shopTitle: "المجموعة", search: "بحث", searchPh: "ابحثي عن قطعة",
      empty: "لا توجد قطع تطابق البحث. جربي كلمة أخرى أو اختاري \"الكل\".",
      all: "الكل", rings: "خواتم", necklaces: "قلائد", earrings: "أقراط", bracelets: "أساور",
      new: "جديد", best: "الأكثر مبيعاً",
      add: "أضيفي إلى الحقيبة", added: "تمت الإضافة إلى حقيبتك", choose: "اختاري المقاس", size: "المقاس", qty: "الكمية",
      wishAdd: "تم الحفظ في المفضلة", wishRemove: "تمت الإزالة من المفضلة",
      wishEmpty: "المفضلة فارغة. اضغطي على القلب لحفظ قطعة.",
      wishShowing: "عرض المفضلة", wishShowAll: "عرض كل القطع",
      storyTitle: "قطع صغيرة بحكاية بحرينية",
      storyP: "كانت البحرين عاصمة اللؤلؤ في العالم. زينم تنقل هذه الحكاية إلى مجوهرات بسيطة وعصرية تلبسينها في الجامعة أو العمل أو الأعراس.",
      step1t: "اختاري", step1: "أضيفي القطع التي تحبينها إلى الحقيبة.",
      step2t: "أرسلي", step2: "اضغطي \"اطلبي عبر واتساب\". طلبك يُكتب تلقائياً.",
      step3t: "استلمي", step3: "نؤكد الطلب ثم نوصله لأي مكان في البحرين.",
      rights: "© زينم. صُنع في البحرين.",
      bagTitle: "حقيبتك", bagEmpty: "حقيبتك فارغة. أضيفي قطعة تحبينها.",
      subtotal: "المجموع الفرعي", delivery: "التوصيل", free: "مجاني", total: "المجموع",
      remove: "إزالة", fName: "الاسم", fArea: "المنطقة", fAreaPh: "مثال: الرفاع، مجمع 901",
      fNote: "ملاحظة (اختياري)", fNotePh: "تغليف هدية، وقت التوصيل...",
      formError: "اكتبي اسمك ومنطقتك لنتمكن من توصيل طلبك.",
      orderWa: "اطلبي عبر واتساب", payOnline: "الدفع بالبطاقة أو بنفت باي (قريباً)",
      waHello: "مرحباً زينم، أود طلب:", waName: "الاسم", waArea: "المنطقة", waNote: "ملاحظة",
      opened: "جارٍ فتح واتساب بطلبك", lang: "EN"
    }
  };
  
  const CATS = ["all", "rings", "necklaces", "earrings", "bracelets"];
  const $ = (s, el = document) => el.querySelector(s);

  // Safe storage (some browsers block it)
  const store = {
    get(k, d) { try { const v = localStorage.getItem("zynem_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("zynem_" + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  const state = {
    lang: store.get("lang", CONFIG.defaultLanguage || "ar"),
    cat: "all",
    query: "",
    onlyWish: false,
    cart: store.get("cart", []),          // [{id, size, qty}]
    wish: store.get("wish", [])           // [id]
  };
  // drop cart lines for products that no longer exist
  state.cart = state.cart.filter(l => PRODUCTS.some(p => p.id === l.id));

  const t = k => (TEXT[state.lang] && TEXT[state.lang][k]) || TEXT.en[k] || k;
  const product = id => PRODUCTS.find(p => p.id === id);
  const money = n => {
    const v = Number(n).toFixed(3);
    return state.lang === "ar" ? v + " " + CONFIG.currency.ar : CONFIG.currency.en + " " + v;
  };

  /* ---------- Drawings used until real photos are added ---------- */
  let gid = 0;
  function art(category) {
    const i = ++gid;
    const defs = `<defs>
      <linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3D58C"/><stop offset=".5" stop-color="#C99A3E"/><stop offset="1" stop-color="#8F6A1E"/></linearGradient>
      <radialGradient id="p${i}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#EFE7EF"/><stop offset=".8" stop-color="#C9B9C8"/><stop offset="1" stop-color="#9C8EA2"/></radialGradient>
    </defs>`;
    const pearl = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#p${i})"/><ellipse cx="${x - r * .32}" cy="${y - r * .38}" rx="${r * .28}" ry="${r * .18}" fill="#fff" opacity=".85"/>`;
    let body = "";
    if (category === "rings") {
      body = `<ellipse cx="200" cy="300" rx="92" ry="98" fill="none" stroke="url(#g${i})" stroke-width="16"/>
        <ellipse cx="200" cy="300" rx="92" ry="98" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" transform="translate(-5 -5)"/>
        <path d="M168 212 q32 -26 64 0" fill="none" stroke="url(#g${i})" stroke-width="8"/>` + pearl(200, 182, 44);
    } else if (category === "necklaces") {
      let dots = "";
      for (let k = 0; k <= 26; k++) { const a = Math.PI * (0.08 + 0.84 * k / 26); dots += `<circle cx="${200 - 150 * Math.cos(a)}" cy="${110 + 190 * Math.sin(a)}" r="4" fill="url(#g${i})"/>`; }
      body = dots + pearl(200, 320, 30) + pearl(152, 300, 20) + pearl(248, 300, 20);
    } else if (category === "earrings") {
      body = [140, 260].map(x => `<path d="M${x} 120 q-22 0 -22 26 q0 22 22 30 v40" fill="none" stroke="url(#g${i})" stroke-width="7" stroke-linecap="round"/>
        <circle cx="${x}" cy="222" r="9" fill="url(#g${i})"/>` + pearl(x, 290, 40)).join("");
    } else {
      let beads = "";
      for (let k = 0; k < 16; k++) {
        const a = 2 * Math.PI * k / 16, x = 200 + 130 * Math.cos(a), y = 270 + 72 * Math.sin(a);
        beads += k % 2 ? `<circle cx="${x}" cy="${y}" r="9" fill="url(#g${i})"/>` : pearl(x, y, 20);
      }
      body = beads;
    }
    return `<svg viewBox="0 0 400 500" role="img" aria-hidden="true">${defs}${body}</svg>`;
  }
  const media = p => p.image
    ? `<img src="${p.image}" alt="${p.name[state.lang]}" loading="lazy">`
    : art(p.category);

  /* ---------- Language ---------- */
  function applyLang() {
    const html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $("#langBtn").textContent = t("lang");
    $("#langBtn").setAttribute("aria-label", state.lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    renderFilters(); renderGrid(); renderBag();
  }

  /* ---------- Shop ---------- */
  function renderFilters() {
    $("#filters").innerHTML = CATS.map(c =>
      `<button class="chip" role="tab" type="button" data-cat="${c}" aria-selected="${state.cat === c}">${t(c)}</button>`).join("");
  }
  function visible() {
    const q = state.query.trim().toLowerCase();
    return PRODUCTS.filter(p =>
      (state.cat === "all" || p.category === state.cat) &&
      (!state.onlyWish || state.wish.includes(p.id)) &&
      (!q || [p.name.en, p.name.ar, p.material.en, p.material.ar, t(p.category)].join(" ").toLowerCase().includes(q)));
  }
  const heartSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
  function renderGrid() {
    const list = visible();
    $("#grid").innerHTML = list.map(p => `
      <article class="item">
        <div class="item-frame">
          <button class="item-media" type="button" data-open="${p.id}" aria-label="${p.name[state.lang]}">${media(p)}</button>
          ${p.tag ? `<span class="tag ${p.tag}">${t(p.tag)}</span>` : ""}
          <button class="heart" type="button" data-wish="${p.id}" aria-pressed="${state.wish.includes(p.id)}" aria-label="Wishlist">${heartSvg}</button>
        </div>
        <div class="item-info">
          <div><h3 class="item-name">${p.name[state.lang]}</h3><p class="item-mat">${p.material[state.lang]}</p></div>
          <span class="price">${money(p.price)}</span>
        </div>
        <button class="add" type="button" data-add="${p.id}">${t("add")}</button>
      </article>`).join("");
    const empty = $("#emptyMsg");
    empty.hidden = list.length > 0;
    if (state.onlyWish && !state.wish.length) empty.textContent = t("wishEmpty");
    else empty.textContent = t("empty");
  }

  /* ---------- Product window ---------- */
  let pdQty = 1;
  function openProduct(id) {
    const p = product(id); if (!p) return;
    pdQty = 1;
    const sizes = p.sizes.length ? `<fieldset class="sizes"><legend>${t("choose")}</legend>${p.sizes.map((s, n) =>
      `<label><input type="radio" name="size" value="${s}" ${n === 0 ? "checked" : ""}><span>${s}</span></label>`).join("")}</fieldset>` : "";
    $("#pdBody").innerHTML = `
      <div class="pd-media">${media(p)}</div>
      <div class="pd-info">
        <h3>${p.name[state.lang]}</h3>
        <span class="price">${money(p.price)}</span>
        <p class="item-mat">${p.material[state.lang]}</p>
        ${sizes}
        <div><div class="qty" aria-label="${t("qty")}"><button type="button" data-pdq="-1" aria-label="-">−</button><output id="pdQty">1</output><button type="button" data-pdq="1" aria-label="+">+</button></div></div>
        <button class="btn btn-gold" type="button" id="pdAdd">${t("add")}</button>
      </div>`;
    $("#pdAdd").onclick = () => {
      const sel = $("#pdBody input[name=size]:checked");
      addToCart(p.id, sel ? sel.value : "", pdQty);
      $("#productDialog").close();
    };
    const d = $("#productDialog");
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }

  /* ---------- Cart ---------- */
  function save() { store.set("cart", state.cart); store.set("wish", state.wish); }
  function bump(el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  function addToCart(id, size, qty = 1) {
    const p = product(id);
    if (!size && p.sizes.length) size = p.sizes[0];
    const line = state.cart.find(l => l.id === id && l.size === size);
    if (line) line.qty += qty; else state.cart.push({ id, size, qty });
    save(); renderBag(); bump($("#cartCount")); toast(t("added"));
  }
  function totals() {
    const sub = state.cart.reduce((s, l) => s + product(l.id).price * l.qty, 0);
    const fee = sub === 0 || (CONFIG.freeDeliveryFrom && sub >= CONFIG.freeDeliveryFrom) ? 0 : CONFIG.deliveryFee;
    return { sub, fee, total: sub + fee };
  }
  function renderBag() {
    const count = state.cart.reduce((s, l) => s + l.qty, 0);
    const cc = $("#cartCount"); cc.textContent = count; cc.dataset.zero = count === 0;
    const wc = $("#wishCount"); wc.textContent = state.wish.length; wc.dataset.zero = state.wish.length === 0;
    if (!state.cart.length) {
      $("#bagItems").innerHTML = `<p class="bag-empty">${t("bagEmpty")}</p>`;
      $("#bagFoot").hidden = true; return;
    }
    $("#bagFoot").hidden = false;
    $("#bagItems").innerHTML = state.cart.map((l, n) => {
      const p = product(l.id);
      return `<div class="line">
        <div class="line-media">${media(p)}</div>
        <div>
          <p class="line-name">${p.name[state.lang]}</p>
          ${l.size ? `<p class="line-meta">${t("size")}: ${l.size}</p>` : ""}
          <div class="qty"><button type="button" data-q="${n}" data-d="-1" aria-label="-">−</button><output>${l.qty}</output><button type="button" data-q="${n}" data-d="1" aria-label="+">+</button></div>
        </div>
        <div><p class="line-price">${money(p.price * l.qty)}</p><button class="remove" type="button" data-rm="${n}">${t("remove")}</button></div>
      </div>`;
    }).join("");
    const { sub, fee, total } = totals();
    $("#subtotal").textContent = money(sub);
    $("#deliveryFee").textContent = fee === 0 ? t("free") : money(fee);
    $("#total").textContent = money(total);
    $("#payOnline").hidden = false;
    $("#payOnline").disabled = !CONFIG.onlinePayment;
  }
  function openBag() {
    $("#bag").classList.add("open"); $("#bag").setAttribute("aria-hidden", "false");
    $("#scrim").hidden = false; document.body.style.overflow = "hidden";
    setTimeout(() => $("#bagClose").focus(), 50);
  }
  function closeBag() {
    $("#bag").classList.remove("open"); $("#bag").setAttribute("aria-hidden", "true");
    $("#scrim").hidden = true; document.body.style.overflow = "";
    $("#cartBtn").focus();
  }

  /* ---------- WhatsApp order ---------- */
  function buildMessage(form) {
    const lines = state.cart.map((l, n) => {
      const p = product(l.id);
      return `${n + 1}. ${p.name[state.lang]}${l.size ? ` (${t("size")} ${l.size})` : ""} × ${l.qty} = ${money(p.price * l.qty)}`;
    });
    const { sub, fee, total } = totals();
    const out = [t("waHello"), "", ...lines, "",
      `${t("subtotal")}: ${money(sub)}`,
      `${t("delivery")}: ${fee === 0 ? t("free") : money(fee)}`,
      `${t("total")}: ${money(total)}`, "",
      `${t("waName")}: ${form.name.value.trim()}`,
      `${t("waArea")}: ${form.area.value.trim()}`];
    if (form.note.value.trim()) out.push(`${t("waNote")}: ${form.note.value.trim()}`);
    return out.join("\n");
  }
  function waLink(text) {
    return `https://wa.me/${CONFIG.whatsappNumber}` + (text ? `?text=${encodeURIComponent(text)}` : "");
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  /* ---------- The pearl follows the pointer ---------- */
  function pearl() {
    const stage = $("#pearlStage");
    if (!stage || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = $("#hero");
    const move = (x, y) => {
      const r = stage.getBoundingClientRect();
      const px = Math.max(-1, Math.min(1, (x - (r.left + r.width / 2)) / (r.width / 1.2)));
      const py = Math.max(-1, Math.min(1, (y - (r.top + r.height / 2)) / (r.height / 1.2)));
      stage.style.setProperty("--ry", (px * 16) + "deg");
      stage.style.setProperty("--rx", (-py * 16) + "deg");
      stage.style.setProperty("--mx", (35 + px * 22) + "%");
      stage.style.setProperty("--my", (30 + py * 22) + "%");
    };
    hero.addEventListener("pointermove", e => move(e.clientX, e.clientY));
    hero.addEventListener("pointerleave", () => {
      ["--rx", "--ry"].forEach(v => stage.style.setProperty(v, "0deg"));
      stage.style.setProperty("--mx", "35%"); stage.style.setProperty("--my", "30%");
    });
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("button, a"); if (!el) return;
    if (el.dataset.cat) { state.cat = el.dataset.cat; renderFilters(); renderGrid(); }
    else if (el.dataset.open) openProduct(el.dataset.open);
    else if (el.dataset.add) {
      const p = product(el.dataset.add);
      if (p.sizes.length) openProduct(p.id); else addToCart(p.id, "", 1);
    }
    else if (el.dataset.wish) {
      const id = el.dataset.wish, has = state.wish.includes(id);
      state.wish = has ? state.wish.filter(w => w !== id) : [...state.wish, id];
      save(); el.setAttribute("aria-pressed", !has); renderBag(); bump($("#wishCount"));
      toast(t(has ? "wishRemove" : "wishAdd"));
      if (state.onlyWish) renderGrid();
    }
    else if (el.dataset.pdq) {
      pdQty = Math.max(1, pdQty + Number(el.dataset.pdq)); $("#pdQty").textContent = pdQty;
    }
    else if (el.dataset.q !== undefined) {
      const l = state.cart[el.dataset.q]; l.qty += Number(el.dataset.d);
      if (l.qty < 1) state.cart.splice(el.dataset.q, 1);
      save(); renderBag();
    }
    else if (el.dataset.rm !== undefined) { state.cart.splice(el.dataset.rm, 1); save(); renderBag(); }
    else if (el.hasAttribute("data-close")) $("#productDialog").close();
  });
  $("#productDialog").addEventListener("click", e => { if (e.target.id === "productDialog") e.target.close(); });
  $("#cartBtn").addEventListener("click", openBag);
  $("#bagClose").addEventListener("click", closeBag);
  $("#scrim").addEventListener("click", closeBag);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#bag").classList.contains("open")) closeBag(); });
  $("#wishBtn").addEventListener("click", () => {
    state.onlyWish = !state.onlyWish;
    renderGrid(); toast(t(state.onlyWish ? "wishShowing" : "wishShowAll"));
    $("#shop").scrollIntoView();
  });
  $("#langBtn").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar"; store.set("lang", state.lang); applyLang();
  });
  $("#searchInput").addEventListener("input", e => { state.query = e.target.value; renderGrid(); });
  $("#orderForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target;
    const bad = ["name", "area"].filter(n => !f[n].value.trim());
    ["name", "area"].forEach(n => f[n].setAttribute("aria-invalid", bad.includes(n)));
    $("#formError").hidden = bad.length === 0;
    if (bad.length) { f[bad[0]].focus(); return; }
    const url = waLink(buildMessage(f));
    window.__lastOrderUrl = url; // used by tests
    toast(t("opened"));
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  });

  // Links from settings
  const insta = `https://instagram.com/${CONFIG.instagram}`;
  $("#heroInsta").href = insta; $("#footInsta").href = insta; $("#footWa").href = waLink("");

  applyLang();
  pearl();
})();
