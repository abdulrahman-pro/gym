/* ============================================================
   صالة رياضية كبيرة — site logic
   كل المحتوى بيتقرأ من data.js + أي تعديلات محفوظة من لوحة التحكم
   ============================================================ */
(function () {
  "use strict";

  var STORE = "gymSiteOverrides";
  var LANG_KEY = "gymSiteLang";
  var BASE = window.GYM_DATA;

  function deepMerge(base, over) {
    if (!over || typeof over !== "object") return base;
    var out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    Object.keys(over).forEach(function (k) {
      var b = base ? base[k] : undefined;
      var o = over[k];
      if (o && typeof o === "object" && !Array.isArray(o) && b && typeof b === "object" && !Array.isArray(b)) {
        out[k] = deepMerge(b, o);
      } else {
        out[k] = o;
      }
    });
    return out;
  }

  var D = BASE;
  try {
    var saved = localStorage.getItem(STORE);
    if (saved) D = deepMerge(BASE, JSON.parse(saved));
  } catch (e) { /* ignore */ }

  var lang = "ar";
  try { lang = localStorage.getItem(LANG_KEY) || "ar"; } catch (e) { /* ignore */ }
  var qs = new URLSearchParams(location.search);
  if (qs.get("lang") === "en") lang = "en";

  var I18N = {
    ar: {
      "nav.about": "عن المكان", "nav.services": "الخدمات", "nav.gallery": "المعرض",
      "nav.reviews": "التقييمات", "nav.location": "الموقع", "nav.faq": "الأسئلة", "nav.contact": "تواصل",
      "cta.call": "اتصل", "cta.callNow": "اتصل الآن", "cta.whatsapp": "كلمنا واتساب", "cta.directions": "الاتجاهات",
      "hero.badge": "تقييم جوجل من {n} مراجعة",
      "stat.rating": "تقييم جوجل", "stat.reviews": "مراجعة على جوجل", "stat.where": "القاهرة، مصر",
      "about.eyebrow": "عن المكان", "about.h2": "جيم حقيقي في قلب حدائق القبة",
      "about.p1": "صالة رياضية كبيرة على شارع ترعة الجبل، منشية الصدر. المكان مجهّز بأجهزة كارديو وأوزان حرة وأجهزة مقاومة، ومساحة تسمح لك تمرّن من غير زحمة.",
      "about.p2": "على خرائط جوجل المكان عنده {n} مراجعة وتقييم {r} من 5. المراجعات بتتكلم عن الأجهزة والمساحة، وبتنبّه على التهوية — وده شيء بنقوله بصراحة هنا بدل ما نخبّيه.",
      "about.float": "من {n} مراجعة على جوجل",
      "about.b1": "أجهزة كارديو وأوزان حرة وأجهزة مقاومة",
      "about.b2": "موقع على شارع ترعة الجبل — وصول سهل من حدائق القبة والزيتون",
      "about.b3": "تقييم 4.0 على جوجل من 75 مراجعة",
      "about.b4": "المواعيد والأسعار: تتأكد على التليفون",
      "svc.eyebrow": "الخدمات", "svc.h2": "اللي بتلاقيه جوه الصالة",
      "svc.p": "خمسة أقسام تغطي التمرين كله. الأسعار مش معلنة على جوجل، فبنكتب «عند الاستفسار» بدل ما نخترع أرقام.",
      "svc.priceLabel": "السعر", "svc.priceAsk": "عند الاستفسار", "svc.ask": "اسأل",
      "gal.eyebrow": "المعرض", "gal.h2": "شوف المكان قبل ما تيجي",
      "gal.p": "صور توضيحية للجو العام. صور المكان الحقيقية بتتضاف من لوحة التحكم.",
      "rev.eyebrow": "التقييمات", "rev.h2": "{r} من {n} مراجعة على جوجل",
      "rev.p": "دي الأرقام الحقيقية من خرائط جوجل، والمراجعات المكتوبة تحت منقولة زي ما هي. مفيش مراجعة مكتوبة هنا من عندنا.",
      "rev.count": "مراجعة على جوجل", "rev.note": "المراجعات الكاملة ({n}) على خرائط جوجل —", "rev.link": "اقرأها كلها",
      "rev.owner": "رد صاحب المكان",
      "loc.eyebrow": "الموقع", "loc.h2": "إزاي توصل",
      "loc.address": "العنوان", "loc.phone": "الهاتف", "loc.hours": "المواعيد", "loc.plus": "رمز الموقع",
      "loc.openmaps": "افتح على جوجل مابس",
      "loc.noHours": "المواعيد مش منشورة على جوجل. اتصل نتأكد لك في دقيقة.",
      "loc.closed": "مغلق",
      "faq.eyebrow": "الأسئلة الشائعة", "faq.h2": "أسئلة بتتكرر",
      "faq.p": "إجابات على أساس بيانات حقيقية. اللي مش متأكدين منه بنقول إنه محتاج تأكيد من الإدارة.",
      "ct.eyebrow": "تواصل", "ct.h2": "اسأل عن الاشتراك في دقيقة",
      "ct.p": "ابعتلنا واتساب أو اتصل — الأسعار والمواعيد الحالية بتتأكد على التليفون. الرسالة من الفورم بتوصلك على واتساب جاهزة.",
      "form.name": "الاسم", "form.goal": "عايز إيه؟", "form.g1": "اشتراك جديد", "form.g2": "تجربة يوم",
      "form.g3": "تدريب فردي", "form.g4": "استفسار عام", "form.msg": "رسالتك", "form.send": "ابعت على واتساب",
      "form.note": "الرسالة بتفتح واتساب على رقم المكان — مفيش بيانات بتتخزن على الموقع.",
      "tr.title": "شفافية البيانات", "tr.sub": "كل رقم في الموقع له مصدر. اللي مش متأكدين منه مكتوب صريح إنه محتاج تأكيد من صاحب المكان.",
      "foot.links": "روابط", "foot.contact": "تواصل", "foot.rights": "كل الحقوق محفوظة", "foot.built": "بيانات المكان من خرائط جوجل",
      "marquee": ["كارديو", "أوزان حرة", "أجهزة مقاومة", "تدريب فردي", "اشتراكات شهرية", "حدائق القبة", "شارع ترعة الجبل"]
    },
    en: {
      "nav.about": "About", "nav.services": "Services", "nav.gallery": "Gallery",
      "nav.reviews": "Reviews", "nav.location": "Location", "nav.faq": "FAQ", "nav.contact": "Contact",
      "cta.call": "Call", "cta.callNow": "Call now", "cta.whatsapp": "WhatsApp us", "cta.directions": "Directions",
      "hero.badge": "Google rating from {n} reviews",
      "stat.rating": "Google rating", "stat.reviews": "Google reviews", "stat.where": "Cairo, Egypt",
      "about.eyebrow": "About", "about.h2": "A real gym in the heart of Hadayek El Qobba",
      "about.p1": "A large gym on Teraat El Gabal St, Monshiyet El Sedr. Cardio machines, free weights and resistance machines, with room to train without a queue.",
      "about.p2": "On Google Maps the place has {n} reviews and a {r}-out-of-5 rating. The reviews talk about the equipment and the space, and they flag the ventilation — we say that here plainly instead of hiding it.",
      "about.float": "from {n} Google reviews",
      "about.b1": "Cardio, free weights and resistance machines",
      "about.b2": "On Teraat El Gabal St — easy to reach from Hadayek El Qobba and El Zeitoun",
      "about.b3": "Rated 4.0 on Google from 75 reviews",
      "about.b4": "Hours and prices: confirmed by phone",
      "svc.eyebrow": "Services", "svc.h2": "What's inside",
      "svc.p": "Five areas that cover a full session. Prices aren't published on Google, so we say “on request” rather than invent numbers.",
      "svc.priceLabel": "Price", "svc.priceAsk": "On request", "svc.ask": "Ask",
      "gal.eyebrow": "Gallery", "gal.h2": "See the place before you come",
      "gal.p": "Indicative photos of the setting. The gym's own photos are added from the dashboard.",
      "rev.eyebrow": "Reviews", "rev.h2": "{r} from {n} Google reviews",
      "rev.p": "These are the real numbers from Google Maps, and the reviews below are quoted as written. None of them were written by us.",
      "rev.count": "Google reviews", "rev.note": "All {n} reviews on Google Maps —", "rev.link": "read them",
      "rev.owner": "Owner reply",
      "loc.eyebrow": "Location", "loc.h2": "How to get here",
      "loc.address": "Address", "loc.phone": "Phone", "loc.hours": "Hours", "loc.plus": "Plus Code",
      "loc.openmaps": "Open in Google Maps",
      "loc.noHours": "Hours aren't published on Google. One call and we'll confirm.",
      "loc.closed": "Closed",
      "faq.eyebrow": "FAQ", "faq.h2": "Questions people ask",
      "faq.p": "Answers based on real data. Anything unconfirmed is marked as needing the gym's input.",
      "ct.eyebrow": "Contact", "ct.h2": "Ask about membership in a minute",
      "ct.p": "Send a WhatsApp message or call — current prices and hours are confirmed by phone. The form opens WhatsApp with your message ready.",
      "form.name": "Name", "form.goal": "What do you need?", "form.g1": "New membership", "form.g2": "Day pass",
      "form.g3": "Personal training", "form.g4": "General question", "form.msg": "Message", "form.send": "Send on WhatsApp",
      "form.note": "This opens WhatsApp on the gym's number — nothing is stored on the site.",
      "tr.title": "Where this data comes from", "tr.sub": "Every number on this site has a source. Anything unconfirmed is marked as needing the owner's input.",
      "foot.links": "Links", "foot.contact": "Contact", "foot.rights": "All rights reserved", "foot.built": "Place data from Google Maps",
      "marquee": ["Cardio", "Free weights", "Resistance machines", "Personal training", "Memberships", "Hadayek El Qobba", "Teraat El Gabal St"]
    }
  };

  function t(key, vars) {
    var s = (I18N[lang] && I18N[lang][key]) || (I18N.ar[key]) || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }
  function L(obj, base) {
    if (!obj) return "";
    var a = base ? obj[base + "Ar"] : obj["ar"];
    var b = base ? obj[base + "En"] : obj["en"];
    var v = lang === "ar" ? a : b;
    if (v === undefined || v === null || v === "") v = lang === "ar" ? b : a;
    return v || "";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var ICONS = {
    dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 9v6M20 9v6M7 7v10M17 7v10M7 12h10"/></svg>',
    run: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="15" cy="4.5" r="1.8"/><path d="M13 9l-3 4 3 2 1 5M13 9l4 2 2 4M10 13l-3 1-2 4"/></svg>',
    machine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="10" width="4" height="8" rx="1"/><rect x="17" y="6" width="4" height="8" rx="1"/><path d="M7 13h10M12 13v7"/></svg>',
    coach: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="7" r="3.2"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/></svg>'
  };

  var stars = function (n) {
    var full = Math.round(n);
    return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
  };

  /* ---------------- render ---------------- */
  function renderText() {
    $$("[data-t]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-t"), { n: D.reviews.count, r: D.reviews.rating.toFixed(1) });
    });
    $$("[data-b]").forEach(function (el) {
      var k = el.getAttribute("data-b");
      if (k === "name") el.textContent = lang === "ar" ? D.brand.nameAr : D.brand.nameEn;
      if (k === "kicker") el.textContent = lang === "ar" ? D.brand.kickerAr : D.brand.kickerEn;
      if (k === "hero") el.textContent = lang === "ar" ? D.brand.heroAr : D.brand.heroEn;
      if (k === "sub") el.textContent = lang === "ar" ? D.brand.subAr : D.brand.subEn;
      if (k === "address") el.textContent = lang === "ar" ? D.contact.addressAr : D.contact.addressEn;
      if (k === "short") el.textContent = lang === "ar" ? D.contact.addressShortAr : D.contact.addressShortEn;
      if (k === "phone") el.textContent = lang === "ar" ? D.contact.phoneDisplayAr : D.contact.phoneDisplayEn;
      if (k === "plus") el.textContent = D.contact.plusCode;
    });
  }

  function renderLinks() {
    var tel = "tel:" + D.contact.phone;
    var wa = "https://wa.me/" + D.contact.whatsapp + "?text=" + encodeURIComponent(lang === "ar" ? D.contact.whatsappMsgAr : D.contact.whatsappMsgEn);
    var dir = "https://www.google.com/maps/dir/?api=1&destination=" + D.contact.lat + "," + D.contact.lng;
    $$("[data-link='tel']").forEach(function (a) { a.href = tel; });
    $$("[data-link='wa']").forEach(function (a) { a.href = wa; });
    $$("[data-link='dir']").forEach(function (a) { a.href = dir; });
    $$("[data-link='maps']").forEach(function (a) { a.href = D.contact.mapsUrl; });
    $$("[data-link='reviews']").forEach(function (a) { a.href = D.reviews.url; });
    var frame = $("#mapFrame");
    if (frame) frame.src = "https://maps.google.com/maps?q=" + D.contact.lat + "," + D.contact.lng + "&z=16&hl=" + lang + "&output=embed";
  }

  function renderMarquee() {
    var items = t("marquee");
    var html = items.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("");
    var m = $("#marquee");
    if (m) m.innerHTML = html + html;
  }

  function renderAboutList() {
    var ul = $("#aboutList");
    if (!ul) return;
    var ic = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>';
    ul.innerHTML = ["about.b1", "about.b2", "about.b3", "about.b4"].map(function (k) {
      return "<li>" + ic + "<span>" + esc(t(k)) + "</span></li>";
    }).join("");
  }

  function renderServices() {
    var g = $("#svcGrid");
    if (!g) return;
    g.innerHTML = D.services.map(function (s, i) {
      var price = s.price ? esc(s.price) : t("svc.priceAsk");
      return '<article class="svc reveal" data-d="' + ((i % 3) + 1) + '">' +
        '<div class="svc-ico">' + (ICONS[s.icon] || ICONS.dumbbell) + "</div>" +
        "<h3>" + esc(L(s, "")) + "</h3>" +
        "<p>" + esc(L(s, "desc")) + "</p>" +
        '<div class="svc-price"><span>' + esc(t("svc.priceLabel")) + "</span><b>" + price + "</b></div>" +
        "</article>";
    }).join("");
  }

  function renderGallery() {
    var g = $("#galGrid");
    if (!g) return;
    g.innerHTML = D.gallery.map(function (it, i) {
      return '<figure class="gal-item reveal" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(L(it, "")) + '">' +
        '<img src="' + esc(it.src) + '" alt="' + esc(L(it, "")) + '" loading="lazy" decoding="async">' +
        "<figcaption>" + esc(L(it, "")) + "</figcaption></figure>";
    }).join("");
  }

  function renderReviews() {
    var rs = $("#revScore"); if (rs) rs.textContent = D.reviews.rating.toFixed(1);
    var rst = $("#revStars"); if (rst) rst.textContent = stars(D.reviews.rating);
    var rcn = $("#revCount"); if (rcn) rcn.textContent = D.reviews.count;
    var sr = $("#statRating"); if (sr) sr.textContent = D.reviews.rating.toFixed(1);
    var sv = $("#statReviews"); if (sv) sv.textContent = D.reviews.count;
    var rc = $("#ratingChip"); if (rc) rc.textContent = D.reviews.rating.toFixed(1);
    var vc = $("#reviewChip"); if (vc) vc.textContent = D.reviews.count;

    var total = 0;
    Object.keys(D.reviews.distribution).forEach(function (k) { total += D.reviews.distribution[k]; });
    total = total || 1;
    $("#revBars").innerHTML = ["5", "4", "3", "2", "1"].map(function (k) {
      var v = D.reviews.distribution[k] || 0;
      var pct = Math.round((v / total) * 100);
      return '<div class="rev-bar"><span>' + k + ' ★</span><i><b data-w="' + pct + '"></b></i><span>' + v + "</span></div>";
    }).join("");

    $("#revCards").innerHTML = D.reviews.items.map(function (r) {
      var reply = L(r, "reply");
      return '<article class="rev-card reveal">' +
        '<header><span class="rev-av">' + esc((r.author || "?").trim().charAt(0)) + "</span>" +
        "<div><h4>" + esc(r.author) + '</h4><span class="meta">' + esc(L(r, "meta")) + " · " + esc(L(r, "when")) + "</span></div></header>" +
        '<div class="rev-stars">' + stars(r.stars) + "</div>" +
        "<p>" + esc(L(r, "")) + "</p>" +
        (reply ? '<div class="rev-reply"><b>' + esc(t("rev.owner")) + ":</b> " + esc(reply) + "</div>" : "") +
        "</article>";
    }).join("");
  }

  function renderHours() {
    var box = $("#hoursBox");
    if (!box) return;
    var any = D.hours.some(function (h) { return (h.open && h.close) || h.closed; });
    if (!any) {
      box.innerHTML = '<div class="hours-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span>' + esc(t("loc.noHours")) + "</span></div>";
      return;
    }
    box.innerHTML = '<table class="hours-table"><tbody>' + D.hours.map(function (h) {
      var val = h.closed ? t("loc.closed") : (h.open && h.close ? h.open + " – " + h.close : "—");
      return "<tr><th>" + esc(L(h, "day")) + "</th><td>" + esc(val) + "</td></tr>";
    }).join("") + "</tbody></table>";
  }

  function renderFaq() {
    var g = $("#faqList");
    if (!g) return;
    g.innerHTML = D.faq.map(function (f, i) {
      return '<div class="faq-item reveal" data-i="' + i + '">' +
        '<button class="faq-q" aria-expanded="false"><span>' + esc(L(f, "")) + '</span><i>+</i></button>' +
        '<div class="faq-a"><p>' + esc(L(f, "a")) + "</p></div></div>";
    }).join("");
  }

  function renderTransparency() {
    var box = $("#transp");
    if (!box) return;
    if (!D.transparency.show) { box.style.display = "none"; return; }
    box.style.display = "";
    $("#transpList").innerHTML = D.transparency.items.map(function (it) {
      return '<li class="' + (it.ok ? "ok" : "todo") + '"><span class="dot">' + (it.ok ? "✓" : "!") + "</span><span>" + esc(L(it, "")) + "</span></li>";
    }).join("");
  }

  function renderSeo() {
    var title = lang === "ar" ? D.seo.titleAr : D.seo.titleEn;
    var desc = lang === "ar" ? D.seo.descAr : D.seo.descEn;
    document.title = title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", desc);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", title);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", desc);
    var ld = $("#ld-json");
    if (ld) {
      try {
        var j = JSON.parse(ld.textContent);
        j.name = D.brand.nameAr;
        j.alternateName = D.brand.nameEn;
        j.telephone = D.contact.phone;
        j.address.streetAddress = D.contact.addressAr;
        j.geo.latitude = D.contact.lat;
        j.geo.longitude = D.contact.lng;
        j.aggregateRating.ratingValue = D.reviews.rating.toFixed(1);
        j.aggregateRating.reviewCount = D.reviews.count;
        ld.textContent = JSON.stringify(j);
      } catch (e) { /* ignore */ }
    }
  }

  function applyLang(next) {
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    $$(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    renderAll();
    // restore reveal states for freshly rendered nodes
    observeReveals();
  }

  function renderAll() {
    renderText(); renderLinks(); renderMarquee(); renderAboutList();
    renderServices(); renderGallery(); renderReviews(); renderHours();
    renderFaq(); renderTransparency(); renderSeo();
  }

  /* ---------------- interactions ---------------- */
  var io;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach(function (el) { el.classList.add("in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    $$(".reveal:not(.in)").forEach(function (el) { io.observe(el); });
  }

  function initCounters() {
    var bars = $$(".rev-bar b[data-w]");
    var ob = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.width = e.target.getAttribute("data-w") + "%";
          ob.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    bars.forEach(function (b) { ob.observe(b); });
  }

  function initHeader() {
    var header = $("#header"), prog = $("#progress");
    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      header.classList.toggle("is-stuck", y > 40);
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (prog) prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      var img = $("#heroImg");
      if (img && y < window.innerHeight * 1.2 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        img.style.transform = "scale(1.06) translateY(" + y * 0.12 + "px)";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initDrawer() {
    var b = $("#burger"), d = $("#drawer");
    b.addEventListener("click", function () {
      var open = d.classList.toggle("open");
      b.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$("#drawer a").forEach(function (a) {
      a.addEventListener("click", function () {
        d.classList.remove("open");
        b.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  function initFaq() {
    document.addEventListener("click", function (e) {
      var q = e.target.closest ? e.target.closest(".faq-q") : null;
      if (!q) return;
      var item = q.parentElement;
      var ans = item.querySelector(".faq-a");
      var isOpen = item.classList.contains("open");
      $$(".faq-item.open").forEach(function (o) {
        o.classList.remove("open");
        o.querySelector(".faq-a").style.maxHeight = "0px";
        o.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        ans.style.maxHeight = ans.scrollHeight + 20 + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  }

  function initLightbox() {
    var lb = $("#lb"), img = $("#lbImg"), idx = 0;
    function open(i) {
      idx = (i + D.gallery.length) % D.gallery.length;
      img.src = D.gallery[idx].src;
      img.alt = L(D.gallery[idx], "");
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function close() { lb.classList.remove("open"); document.body.style.overflow = ""; }
    document.addEventListener("click", function (e) {
      var fig = e.target.closest ? e.target.closest(".gal-item") : null;
      if (fig) open(parseInt(fig.getAttribute("data-i"), 10));
    });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") open(idx + 1);
      if (e.key === "ArrowLeft") open(idx - 1);
    });
    $("#lbClose").addEventListener("click", close);
    $("#lbNext").addEventListener("click", function () { open(idx + 1); });
    $("#lbPrev").addEventListener("click", function () { open(idx - 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  }

  function initLeadForm() {
    var f = $("#leadForm");
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#fName").value.trim();
      var goalEl = $("#fGoal");
      var goal = goalEl.options[goalEl.selectedIndex].textContent;
      var msg = $("#fMsg").value.trim();
      var body = (lang === "ar" ? "السلام عليكم، أنا " : "Hi, I'm ") + name + ".\n" +
        (lang === "ar" ? "بخصوص: " : "Regarding: ") + goal + (msg ? "\n" + msg : "");
      var url = "https://wa.me/" + D.contact.whatsapp + "?text=" + encodeURIComponent(body);
      window.open(url, "_blank", "noopener");
    });
  }

  function initLang() {
    $$(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
  }

  /* ---------------- boot ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    $$(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    renderAll();
    observeReveals();
    initCounters();
    initHeader();
    initDrawer();
    initFaq();
    initLightbox();
    initLeadForm();
    initLang();
    $("#year").textContent = new Date().getFullYear();
  });
})();
