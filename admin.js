/* Admin for the Large Gym scroll-film site. Edits window.SITE_DATA shape. */
(function () {
  "use strict";
  var STORE = "gymFilmData", SESSION = "gymAdminOk2";
  var BASE = window.SITE_DATA;
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); };

  function merge(base, over) {
    if (!over || typeof over !== "object") return base;
    var out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    Object.keys(over).forEach(function (k) {
      var b = base ? base[k] : undefined, o = over[k];
      if (o && typeof o === "object" && !Array.isArray(o) && b && typeof b === "object" && !Array.isArray(b)) out[k] = merge(b, o);
      else out[k] = o;
    });
    return out;
  }

  var state = clone(BASE);
  try { var sv = localStorage.getItem(STORE); if (sv) state = merge(clone(BASE), JSON.parse(sv)); } catch (e) {}

  var dirtyFlag = false;
  function dirty() { dirtyFlag = true; var el = $("#saveState"); if (el) el.textContent = "فيه تعديلات مش محفوظة"; }
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2200); }

  function get(p) { return p.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, state); }
  function set(p, v) {
    var parts = p.split("."), last = parts.pop(), o = state;
    parts.forEach(function (k) { if (o[k] == null) o[k] = {}; o = o[k]; });
    o[last] = v; dirty();
  }

  function field(label, path, opts) {
    opts = opts || {};
    var v = get(path), type = opts.type || "text";
    var hint = opts.hint ? "<small>" + esc(opts.hint) + "</small>" : "";
    if (type === "textarea") {
      return '<div class="field"><label>' + esc(label) + '</label><textarea data-path="' + path + '">' + esc(v || "") + "</textarea>" + hint + "</div>";
    }
    return '<div class="field"><label>' + esc(label) + '</label><input type="' + type + '" data-path="' + path + '" value="' + esc(v == null ? "" : v) + '"' +
      (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : "") + ">" + hint + "</div>";
  }

  function bind(root) {
    $$("[data-path]", root).forEach(function (el) {
      el.addEventListener("input", function () {
        var v = el.value;
        if (el.type === "number") v = v === "" ? "" : Number(v);
        set(el.getAttribute("data-path"), v);
      });
    });
  }

  var TABS = [
    { id: "brand", label: "اللوجو واللافتات" },
    { id: "hero", label: "الهيرو" },
    { id: "zone", label: "كارت الزون" },
    { id: "plans", label: "كروت العضوية" },
    { id: "slides", label: "سلايدات النظرة" },
    { id: "contact", label: "التواصل والموقع" },
    { id: "media", label: "الفيلم والصور" },
    { id: "seo", label: "SEO" },
    { id: "publish", label: "نشر" }
  ];

  var PANES = {
    brand: function () {
      return '<div class="card"><h2>اللوجو</h2><p class="hint">اللوجو سطرين: الأول أبيض والتاني بلون المشمش.</p><div class="grid">' +
        field("السطر الأول", "brand.l1") + field("السطر التاني", "brand.l2") + "</div></div>" +
        '<div class="card"><h2>لافتة أول الممر (Sign A)</h2><div class="grid">' +
        field("العنوان", "signA.title") + field("السطر الصغير", "signA.sub") + "</div></div>" +
        '<div class="card"><h2>لافتة السقف (Sign B)</h2><p class="hint">استخدم &lt;br&gt; للسطر الجديد.</p>' +
        field("النص", "signB") + "</div>" +
        '<div class="card"><h2>سلوغان الحيطة</h2>' + field("النص", "wall", { hint: "مثال: Every<br>rep." }) + "</div>";
    },
    hero: function () {
      var lines = (state.hero || []).map(function (l, i) { return field("السطر " + (i + 1), "hero." + i); }).join("");
      return '<div class="card"><h2>عنوان الهيرو</h2><p class="hint">3 سطور كبيرة في الركن الشمال تحت.</p><div class="grid">' + lines + "</div></div>" +
        '<div class="card"><h2>سطر البيانات تحت العنوان</h2><div class="grid">' +
        field("العنوان المختصر", "meta.address") + field("التليفون كما يظهر", "meta.phone") +
        "</div><div style=\"height:12px\"></div>" + field("التقييم", "meta.rating", { hint: "4.0 ★ · 75 Google reviews" }) + "</div>";
    },
    zone: function () {
      return '<div class="card"><h2>كارت الزون الزجاجي</h2><div class="grid">' +
        field("العنوان", "zone.title", { hint: "Strength<br>Zone" }) + field("الزرار الأساسي", "zone.cta") + "</div>" +
        "<div style=\"height:12px\"></div>" + field("الوصف", "zone.body", { type: "textarea" }) +
        "<div style=\"height:12px\"></div><div class=\"grid\">" +
        field("سطر التوسيع", "zone.more") + field("زرار التليفون (يظهر عند الهوفر)", "zone.book") + "</div></div>";
    },
    plans: function () {
      var out = (state.plans || []).map(function (p, i) {
        return '<div class="item"><div class="item-head"><b>' + esc(p.name) + "</b><span class=\"tag\">" + (i + 1) + "</span></div>" +
          '<div class="grid-3">' + field("الاسم", "plans." + i + ".name") + field("السطر الصغير", "plans." + i + ".sub") + field("الزرار", "plans." + i + ".cta") + "</div>" +
          "<div style=\"height:10px\"></div>" + field("الوصف", "plans." + i + ".desc", { type: "textarea" }) + "</div>";
      }).join("");
      return '<div class="card"><h2>كروت العضوية</h2><p class="hint">تلات كروت بتظهر واحد ورا التاني على السكرول. مفيش أسعار معروضة — الأزرار بتوصل على تليفون الجيم.</p>' + out + "</div>";
    },
    slides: function () {
      return '<div class="card"><h2>السلايد الأول</h2><div class="grid">' +
        field("العنوان", "s1.title", { hint: "Outwork<br>yesterday." }) + field("الزرار", "s1.cta") + "</div></div>" +
        '<div class="card"><h2>السلايد التاني</h2>' +
        field("السطر التعريفي", "s2.lead", { type: "textarea", hint: "See every zone before<br>your very first visit." }) +
        "<div style=\"height:12px\"></div><div class=\"grid\">" +
        field("العنوان الكبير", "s2.big") + field("الزرار", "s2.cta") + "</div></div>";
    },
    contact: function () {
      return '<div class="card"><h2>التواصل</h2><p class="hint">كل أزرار الاتصال والواتساب في الموقع بتاخد الرقم ده.</p><div class="grid">' +
        field("التليفون (دولي)", "phone", { hint: "+201014066689" }) + field("كما يظهر", "phoneDisplay") +
        field("واتساب (أرقام)", "whatsapp") + field("رابط جوجل مابس", "maps") + "</div></div>" +
        '<div class="card"><h2>العنوان والإحداثيات</h2>' +
        field("العنوان الكامل", "addressFull", { type: "textarea" }) +
        "<div style=\"height:12px\"></div><div class=\"grid\">" +
        field("خط العرض", "lat", { type: "number" }) + field("خط الطول", "lng", { type: "number" }) + "</div></div>" +
        '<div class="card"><h2>التقييم على جوجل</h2><p class="hint">أرقام حقيقية — غيّرها بس لو جوجل غيّرها.</p><div class="grid">' +
        field("التقييم", "rating", { type: "number" }) + field("عدد المراجعات", "reviews", { type: "number" }) + "</div></div>";
    },
    media: function () {
      return '<div class="card"><h2>الفيلم والصور</h2><p class="hint">الملفات دي بتتحمّل من ريبو الموقع. لو غيّرت الفيلم، خلّيه H.264 بنفس الأبعاد (1920×1080) عشان فك الفريمات يشتغل.</p>' +
        '<div class="grid">' + field("ملف الفيلم", "film") + field("صورة البوستر", "plate") + "</div></div>" +
        '<div class="note"><b>مهم:</b> الفيلم بيتفك لـ154 فريم في المتصفح عند التحميل الأول، وبيحتاج ملف mp4box من CDN. لو المتصفح قديم ومش بيدعم VideoDecoder، الموقع بيعرض صورة البوستر الثابتة — مش بيبوظ.</div>';
    },
    seo: function () {
      return '<div class="card"><h2>SEO</h2><div class="grid">' +
        field("عنوان الصفحة", "seo.title") + "</div><div style=\"height:12px\"></div>" +
        field("الوصف", "seo.desc", { type: "textarea" }) + "</div>";
    },
    publish: function () {
      return '<div class="card"><h2>إزاي التعديلات توصل للزوار</h2>' +
        '<p class="hint">الموقع ثابت على GitHub Pages. التعديلات بتتحفظ في المتصفح (معاينة فورية)، ولازم ترفعها للموقع عشان الزوار يشوفوها.</p>' +
        '<ol style="color:#cfcfd6;font-size:.88rem;line-height:2">' +
        "<li>عدّل واضغط «حفظ».</li><li>اضغط «تنزيل data.js».</li>" +
        "<li>في ريبو <b>gym</b> اضغط على <code>data.js</code> ← القلم ← الصق المحتوى ← Commit.</li>" +
        "<li>استنى دقيقة والموقع هيتحدّث.</li></ol>" +
        '<div class="row" style="margin-top:10px"><button class="btn btn--primary" id="btnExport2">تنزيل data.js</button>' +
        '<a class="btn" href="https://github.com/abdulrahman-pro/gym/blob/main/data.js" target="_blank" rel="noopener">افتح data.js على GitHub</a></div></div>' +
        '<div class="card"><h2>رمز الدخول</h2><p class="hint">حماية بسيطة مش تشفير — الموقع ثابت.</p>' +
        field("الرمز", "adminPin") + '<div style="height:10px"></div><button class="btn" id="btnPin">حفظ الرمز</button></div>';
    }
  };

  var current = "brand";
  function renderTabs() {
    $("#tabs").innerHTML = TABS.map(function (t) {
      return '<button data-tab="' + t.id + '"' + (t.id === current ? ' class="active"' : "") + ">" + esc(t.label) + "</button>";
    }).join("");
    $$("#tabs button").forEach(function (b) { b.addEventListener("click", function () { go(b.getAttribute("data-tab")); }); });
  }
  function go(id) {
    current = id;
    renderTabs();
    $("#paneTitle").textContent = (TABS.filter(function (t) { return t.id === id; })[0] || {}).label || "";
    $("#panes").innerHTML = '<div class="pane active">' + PANES[id]() + "</div>";
    bind($("#panes"));
    if (id === "publish") {
      $("#btnExport2").addEventListener("click", exportData);
      $("#btnPin").addEventListener("click", function () { save(); toast("تم حفظ الرمز"); });
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
      dirtyFlag = false;
      $("#saveState").textContent = "كل التعديلات محفوظة محليًا";
      toast("تم الحفظ");
    } catch (e) { toast("مساحة المتصفح امتلت"); }
  }
  function exportData() {
    var out = "/* Large Gym — data.js exported " + new Date().toISOString().slice(0, 10) + " */\nwindow.SITE_DATA = " + JSON.stringify(state, null, 2) + ";\n";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out], { type: "text/javascript;charset=utf-8" }));
    a.download = "data.js";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  function openShell() {
    $("#gate").style.display = "none";
    $("#shell").style.display = "grid";
    renderTabs(); go("brand");
  }

  $("#gateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var pin = String(state.adminPin || "2026");
    if ($("#pin").value.trim() === pin) {
      try { sessionStorage.setItem(SESSION, "1"); } catch (err) {}
      openShell();
    } else { $("#pinErr").textContent = "الرمز غلط، جرب تاني"; $("#pin").value = ""; }
  });

  $("#btnSave").addEventListener("click", save);
  $("#btnExport").addEventListener("click", exportData);
  $("#btnReset").addEventListener("click", function () {
    if (!confirm("هيتم حذف التعديلات المحلية والرجوع لبيانات الموقع الأصلية. متأكد؟")) return;
    localStorage.removeItem(STORE); location.reload();
  });
  $("#logout").addEventListener("click", function (e) {
    e.preventDefault();
    try { sessionStorage.removeItem(SESSION); } catch (err) {}
    location.reload();
  });
  window.addEventListener("beforeunload", function (e) { if (dirtyFlag) { e.preventDefault(); e.returnValue = ""; } });

  var ok = false;
  try { ok = sessionStorage.getItem(SESSION) === "1"; } catch (e) {}
  if (ok) openShell();
})();
