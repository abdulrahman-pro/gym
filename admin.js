/* لوحة التحكم — صالة رياضية كبيرة */
(function () {
  "use strict";
  var STORE = "gymSiteOverrides";
  var SESSION = "gymAdminOk";
  var BASE = window.GYM_DATA;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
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
  function get(p) {
    return p.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, state);
  }
  function set(p, v) {
    var parts = p.split("."), last = parts.pop(), obj = state;
    parts.forEach(function (k) { if (obj[k] == null) obj[k] = {}; obj = obj[k]; });
    obj[last] = v;
    dirty();
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var state = clone(BASE);
  try { var sv = localStorage.getItem(STORE); if (sv) state = merge(clone(BASE), JSON.parse(sv)); } catch (e) {}

  var dirtyFlag = false;
  function dirty() {
    dirtyFlag = true;
    var el = $("#saveState");
    if (el) el.textContent = "فيه تعديلات مش محفوظة";
  }
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  /* ---------------- field helpers ---------------- */
  function field(label, path, opts) {
    opts = opts || {};
    var v = get(path);
    var type = opts.type || "text";
    var hint = opts.hint ? '<small>' + esc(opts.hint) + "</small>" : "";
    var attrs = 'data-path="' + path + '"';
    if (type === "textarea") {
      return '<div class="field"><label>' + esc(label) + "</label><textarea " + attrs + ">" + esc(v || "") + "</textarea>" + hint + "</div>";
    }
    return '<div class="field"><label>' + esc(label) + '</label><input type="' + type + '" ' + attrs + ' value="' + esc(v == null ? "" : v) + '"' +
      (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : "") + ">" + hint + "</div>";
  }

  function bindInputs(root) {
    $$("[data-path]", root).forEach(function (el) {
      el.addEventListener("input", function () {
        var p = el.getAttribute("data-path");
        var v = el.value;
        if (el.type === "number") v = v === "" ? "" : Number(v);
        if (el.type === "checkbox") v = el.checked;
        set(p, v);
      });
      if (el.type === "checkbox") {
        el.checked = !!get(el.getAttribute("data-path"));
        el.addEventListener("change", function () { set(el.getAttribute("data-path"), el.checked); });
      }
    });
  }

  /* ---------------- panes ---------------- */
  var TABS = [
    { id: "general", label: "عام والهوية" },
    { id: "contact", label: "التواصل والموقع" },
    { id: "hours", label: "المواعيد" },
    { id: "services", label: "الخدمات" },
    { id: "gallery", label: "المعرض والصور" },
    { id: "reviews", label: "التقييمات" },
    { id: "faq", label: "الأسئلة" },
    { id: "transparency", label: "شفافية البيانات" },
    { id: "seo", label: "SEO" },
    { id: "publish", label: "نشر" }
  ];

  function paneGeneral() {
    return '<div class="card"><h2>هوية المكان</h2><p class="hint">الاسم اللي بيظهر في الهيدر والفوتر. الاسم الحالي هو اللي مكتوب على خرائط جوجل — لو الاسم التجاري مختلف، اكتبه هنا.</p>' +
      '<div class="grid">' +
      field("الاسم بالعربي", "brand.nameAr") +
      field("الاسم بالإنجليزي", "brand.nameEn") +
      field("سطر تحت الاسم (عربي)", "brand.kickerAr") +
      field("سطر تحت الاسم (إنجليزي)", "brand.kickerEn") +
      "</div></div>" +
      '<div class="card"><h2>أول شاشة (Hero)</h2><p class="hint">العنوان الكبير والوصف تحت الأزرار.</p>' +
      '<div class="grid">' +
      field("العنوان (عربي)", "brand.heroAr") +
      field("العنوان (إنجليزي)", "brand.heroEn") +
      "</div><div style=\"height:14px\"></div>" +
      field("الوصف (عربي)", "brand.subAr", { type: "textarea" }) +
      "<div style=\"height:14px\"></div>" +
      field("الوصف (إنجليزي)", "brand.subEn", { type: "textarea" }) +
      "</div>" +
      '<div class="card"><h2>رسالة واتساب الجاهزة</h2><p class="hint">النص اللي بيتملا تلقائيًا لما الزائر يدوس «كلمنا واتساب».</p>' +
      '<div class="grid">' + field("عربي", "contact.whatsappMsgAr", { type: "textarea" }) + field("إنجليزي", "contact.whatsappMsgEn", { type: "textarea" }) + "</div></div>";
  }

  function paneContact() {
    return '<div class="card"><h2>بيانات التواصل</h2><p class="hint">الأرقام دي بتشتغل في كل أزرار الاتصال والواتساب في الموقع.</p>' +
      '<div class="grid">' +
      field("رقم الهاتف (دولي)", "contact.phone", { hint: "مثال: +201014066689" }) +
      field("واتساب (أرقام فقط)", "contact.whatsapp", { hint: "مثال: 201014066689" }) +
      field("الهاتف كما يظهر (عربي)", "contact.phoneDisplayAr") +
      field("الهاتف كما يظهر (إنجليزي)", "contact.phoneDisplayEn") +
      "</div></div>" +
      '<div class="card"><h2>العنوان والخريطة</h2>' +
      '<div class="grid">' +
      field("العنوان (عربي)", "contact.addressAr", { type: "textarea" }) +
      field("العنوان (إنجليزي)", "contact.addressEn", { type: "textarea" }) +
      field("عنوان مختصر (عربي)", "contact.addressShortAr") +
      field("عنوان مختصر (إنجليزي)", "contact.addressShortEn") +
      field("رمز الموقع Plus Code", "contact.plusCode") +
      field("رابط جوجل مابس", "contact.mapsUrl") +
      field("خط العرض (lat)", "contact.lat", { type: "number" }) +
      field("خط الطول (lng)", "contact.lng", { type: "number" }) +
      "</div></div>" +
      '<div class="card"><h2>سوشيال ميديا</h2><p class="hint">سيبها فاضية لو مفيش حساب رسمي — الأيقونات مش هتظهر.</p>' +
      '<div class="grid">' +
      field("إنستجرام", "contact.instagram", { placeholder: "https://instagram.com/..." }) +
      field("فيسبوك", "contact.facebook", { placeholder: "https://facebook.com/..." }) +
      field("إيميل", "contact.email", { type: "email" }) +
      "</div></div>";
  }

  function paneHours() {
    var rows = state.hours.map(function (h, i) {
      return '<div class="item"><div class="item-head"><b>' + esc(h.dayAr) + " / " + esc(h.dayEn) + "</b>" +
        '<label class="switch"><input type="checkbox" data-path="hours.' + i + '.closed"> مغلق</label></div>' +
        '<div class="grid-3">' +
        field("يفتح", "hours." + i + ".open", { type: "text", placeholder: "07:00" }) +
        field("يقفل", "hours." + i + ".close", { type: "text", placeholder: "23:00" }) +
        field("اسم اليوم (عربي)", "hours." + i + ".dayAr") +
        "</div></div>";
    }).join("");
    return '<div class="card"><h2>مواعيد العمل</h2><p class="hint">المواعيد مش منشورة على جوجل. لو سيبتها فاضية، الموقع بيقول للزائر إن المواعيد تتأكد على التليفون — أحسن من أرقام مخترعة.</p>' + rows + "</div>";
  }

  function paneServices() {
    var items = state.services.map(function (s, i) {
      return '<div class="item"><div class="item-head"><b>خدمة ' + (i + 1) + '</b><button class="btn btn--sm btn--danger" data-del="services" data-i="' + i + '">حذف</button></div>' +
        '<div class="grid">' +
        field("الاسم (عربي)", "services." + i + ".ar") +
        field("الاسم (إنجليزي)", "services." + i + ".en") +
        "</div><div style=\"height:10px\"></div>" +
        '<div class="grid">' +
        field("الوصف (عربي)", "services." + i + ".descAr", { type: "textarea" }) +
        field("الوصف (إنجليزي)", "services." + i + ".descEn", { type: "textarea" }) +
        "</div><div style=\"height:10px\"></div>" +
        '<div class="grid">' + field("السعر (اتركه فاضي = عند الاستفسار)", "services." + i + ".price", { placeholder: "مثال: 300 ج / شهر" }) +
        '<div class="field"><label>الأيقونة</label><select data-path="services.' + i + '.icon">' +
        ["dumbbell", "run", "machine", "coach", "card"].map(function (k) {
          return '<option value="' + k + '"' + (s.icon === k ? " selected" : "") + ">" + k + "</option>";
        }).join("") + "</select></div></div></div>";
    }).join("");
    return '<div class="card"><h2>الخدمات</h2><p class="hint">أي خدمة بتظهر كارت في قسم الخدمات. السعر الفاضي بيظهر «عند الاستفسار».</p>' + items +
      '<button class="btn" id="addService">+ إضافة خدمة</button></div>';
  }

  function paneGallery() {
    var thumbs = state.gallery.map(function (g, i) {
      return '<div class="thumb"><img src="' + esc(g.src) + '" alt="">' +
        '<div class="ops"><button data-mv="up" data-i="' + i + '">↑</button>' +
        '<button data-mv="down" data-i="' + i + '">↓</button>' +
        '<button data-del="gallery" data-i="' + i + '">✕</button></div></div>';
    }).join("");
    var caps = state.gallery.map(function (g, i) {
      return '<div class="grid">' + field("وصف صورة " + (i + 1) + " (عربي)", "gallery." + i + ".ar") + field("(إنجليزي)", "gallery." + i + ".en") + "</div>";
    }).join("");
    return '<div class="card"><h2>صور المعرض</h2><p class="hint">ارفع صور المكان الحقيقية. الصور بتتصغّر تلقائيًا قبل الحفظ (الحد ~1.5 ميجا للصورة عشان مساحة المتصفح).</p>' +
      '<div class="row" style="margin-bottom:14px"><button class="btn btn--primary" id="uploadImgs">+ رفع صور</button>' +
      '<span style="font-size:.78rem;color:var(--muted)">أو الصق رابط صورة في الحقل اللي تحت</span></div>' +
      '<div class="thumbs">' + thumbs + "</div>" +
      '<div style="height:16px"></div>' + caps +
      '<div class="row"><button class="btn" id="addGalleryUrl">+ إضافة صورة برابط</button></div></div>';
  }

  function paneReviews() {
    var items = state.reviews.items.map(function (r, i) {
      return '<div class="item"><div class="item-head"><b>' + esc(r.author) + '</b><button class="btn btn--sm btn--danger" data-del="reviews.items" data-i="' + i + '">حذف</button></div>' +
        '<div class="grid-3">' +
        field("الاسم", "reviews.items." + i + ".author") +
        field("الوصف (عربي)", "reviews.items." + i + ".metaAr") +
        field("الوصف (إنجليزي)", "reviews.items." + i + ".metaEn") +
        field("التاريخ (عربي)", "reviews.items." + i + ".whenAr") +
        field("التاريخ (إنجليزي)", "reviews.items." + i + ".whenEn") +
        field("النجوم (1-5)", "reviews.items." + i + ".stars", { type: "number" }) +
        "</div><div style=\"height:10px\"></div>" +
        field("نص المراجعة (عربي)", "reviews.items." + i + ".ar", { type: "textarea" }) +
        "<div style=\"height:10px\"></div>" +
        field("نص المراجعة (إنجليزي)", "reviews.items." + i + ".en", { type: "textarea" }) +
        "<div style=\"height:10px\"></div>" +
        '<div class="grid">' +
        field("رد صاحب المكان (عربي)", "reviews.items." + i + ".replyAr", { type: "textarea" }) +
        field("رد صاحب المكان (إنجليزي)", "reviews.items." + i + ".replyEn", { type: "textarea" }) +
        "</div></div>";
    }).join("");
    return '<div class="card"><h2>ملخص التقييم</h2><p class="hint">الأرقام دي حقيقية من خرائط جوجل. لو غيّرتها، غيّرها لرقم صحيح.</p>' +
      '<div class="grid-3">' +
      field("التقييم (من 5)", "reviews.rating", { type: "number" }) +
      field("عدد المراجعات", "reviews.count", { type: "number" }) +
      field("رابط المراجعات", "reviews.url") +
      "</div><div style=\"height:12px\"></div>" +
      '<div class="grid-3">' +
      ["5", "4", "3", "2", "1"].map(function (k) { return field(k + " نجوم (عدد)", "reviews.distribution." + k, { type: "number" }); }).join("") +
      "</div></div>" +
      '<div class="card"><h2>المراجعات المعروضة</h2><p class="hint">المراجعات الحالية منقولة زي ما هي من جوجل. تقدر تحذف أي واحدة من غير ما تخترع غيرها.</p>' + items +
      '<button class="btn" id="addReview">+ إضافة مراجعة</button></div>';
  }

  function paneFaq() {
    var items = state.faq.map(function (f, i) {
      return '<div class="item"><div class="item-head"><b>سؤال ' + (i + 1) + '</b><button class="btn btn--sm btn--danger" data-del="faq" data-i="' + i + '">حذف</button></div>' +
        '<div class="grid">' + field("السؤال (عربي)", "faq." + i + ".ar") + field("السؤال (إنجليزي)", "faq." + i + ".en") + "</div>" +
        '<div style="height:10px"></div><div class="grid">' +
        field("الإجابة (عربي)", "faq." + i + ".aAr", { type: "textarea" }) +
        field("الإجابة (إنجليزي)", "faq." + i + ".aEn", { type: "textarea" }) + "</div></div>";
    }).join("");
    return '<div class="card"><h2>الأسئلة الشائعة</h2>' + items + '<button class="btn" id="addFaq">+ إضافة سؤال</button></div>';
  }

  function paneTransparency() {
    var items = state.transparency.items.map(function (it, i) {
      return '<div class="item"><div class="item-head"><b>' + (it.ok ? "مصدر موثّق" : "محتاج تأكيد") + '</b>' +
        '<button class="btn btn--sm btn--danger" data-del="transparency.items" data-i="' + i + '">حذف</button></div>' +
        '<label class="switch" style="margin-bottom:10px"><input type="checkbox" data-path="transparency.items.' + i + '.ok"> بيانات مؤكدة</label>' +
        '<div class="grid">' + field("عربي", "transparency.items." + i + ".ar", { type: "textarea" }) + field("إنجليزي", "transparency.items." + i + ".en", { type: "textarea" }) + "</div></div>";
    }).join("");
    return '<div class="card"><h2>بلوك شفافية البيانات</h2>' +
      '<label class="switch" style="margin-bottom:14px"><input type="checkbox" data-path="transparency.show"> إظهار البلوك في الموقع</label>' +
      '<p class="hint">البلوك ده بيقول للزائر إيه اللي من جوجل وإيه اللي محتاج تأكيد. لو هتورّي الموقع لعميل، تقدر تخفيه.</p>' +
      items + '<button class="btn" id="addTransp">+ إضافة بند</button></div>';
  }

  function paneSeo() {
    return '<div class="card"><h2>SEO</h2><p class="hint">العنوان والوصف اللي بيظهروا في جوجل وفي معاينة اللينك.</p>' +
      '<div class="grid">' + field("العنوان (عربي)", "seo.titleAr") + field("العنوان (إنجليزي)", "seo.titleEn") + "</div>" +
      "<div style=\"height:12px\"></div>" +
      field("الوصف (عربي)", "seo.descAr", { type: "textarea", hint: "أفضل 150-160 حرف" }) +
      "<div style=\"height:12px\"></div>" +
      field("الوصف (إنجليزي)", "seo.descEn", { type: "textarea" }) +
      "<div style=\"height:12px\"></div>" +
      field("رابط الموقع", "seo.siteUrl") +
      "</div>";
  }

  function panePublish() {
    return '<div class="card"><h2>إزاي التعديلات توصل للزوار</h2>' +
      '<p class="hint">الموقع ثابت على GitHub Pages، يعني مفيش سيرفر بيخزّن. التعديلات هنا بتتحفظ في المتصفح (معاينة فورية على جهازك)، ولازم ترفعها للموقع عشان الزوار يشوفوها.</p>' +
      '<ol style="color:#cfcfd6;font-size:.88rem;line-height:2">' +
      "<li>عدّل اللي عايزه واضغط «حفظ».</li>" +
      "<li>اضغط «تنزيل data.js» — بينزل ملف فيه كل بياناتك.</li>" +
      "<li>افتح ريبو <b>gym</b> على GitHub، اضغط على ملف <code>data.js</code> في الصفحة الرئيسية للريبو ← أيقونة القلم ← الصق محتوى الملف ← Commit.</li>" +
      "<li>استنى دقيقة، والموقع هيتحدّث لكل الزوار.</li></ol>" +
      '<div class="row" style="margin-top:10px"><button class="btn btn--primary" id="btnExport2">تنزيل data.js</button>' +
      '<a class="btn" href="https://github.com/abdulrahman-pro/gym/blob/main/data.js" target="_blank" rel="noopener">افتح data.js على GitHub</a></div></div>' +
      '<div class="card"><h2>رمز الدخول</h2><p class="hint">ده رمز بسيط بيمنع الفضولي — مش حماية حقيقية، لأن الموقع ثابت.</p>' +
      field("رمز الدخول", "meta.adminPin") + '<div style="height:10px"></div><button class="btn" id="btnPin">تغيير الرمز</button></div>';
  }

  var RENDER = {
    general: paneGeneral, contact: paneContact, hours: paneHours, services: paneServices,
    gallery: paneGallery, reviews: paneReviews, faq: paneFaq, transparency: paneTransparency,
    seo: paneSeo, publish: panePublish
  };

  var current = "general";
  function renderTabs() {
    $("#tabs").innerHTML = TABS.map(function (t) {
      return '<button data-tab="' + t.id + '"' + (t.id === current ? ' class="active"' : "") + ">" + esc(t.label) + "</button>";
    }).join("");
    $$("#tabs button").forEach(function (b) {
      b.addEventListener("click", function () { go(b.getAttribute("data-tab")); });
    });
  }

  function go(id) {
    current = id;
    renderTabs();
    $("#paneTitle").textContent = (TABS.filter(function (t) { return t.id === id; })[0] || {}).label || "";
    $("#panes").innerHTML = '<div class="pane active" id="pane-' + id + '">' + RENDER[id]() + "</div>";
    bindInputs($("#panes"));
    wirePane(id);
  }

  function wirePane(id) {
    $$("[data-del]", $("#panes")).forEach(function (b) {
      b.addEventListener("click", function () {
        var path = b.getAttribute("data-del"), i = parseInt(b.getAttribute("data-i"), 10);
        var arr = get(path);
        arr.splice(i, 1);
        dirty(); go(id);
      });
    });
    $$("[data-mv]", $("#panes")).forEach(function (b) {
      b.addEventListener("click", function () {
        var i = parseInt(b.getAttribute("data-i"), 10), dir = b.getAttribute("data-mv");
        var arr = state.gallery, j = dir === "up" ? i - 1 : i + 1;
        if (j < 0 || j >= arr.length) return;
        var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        dirty(); go(id);
      });
    });
    if (id === "services") {
      $("#addService").addEventListener("click", function () {
        state.services.push({ icon: "dumbbell", ar: "خدمة جديدة", en: "New service", descAr: "", descEn: "", price: "" });
        dirty(); go(id);
      });
    }
    if (id === "faq") {
      $("#addFaq").addEventListener("click", function () {
        state.faq.push({ ar: "سؤال جديد", en: "New question", aAr: "", aEn: "" });
        dirty(); go(id);
      });
    }
    if (id === "reviews") {
      $("#addReview").addEventListener("click", function () {
        state.reviews.items.push({ author: "اسم", metaAr: "", metaEn: "", whenAr: "", whenEn: "", stars: 5, ar: "", en: "", replyAr: "", replyEn: "" });
        dirty(); go(id);
      });
    }
    if (id === "transparency") {
      $("#addTransp").addEventListener("click", function () {
        state.transparency.items.push({ ok: false, ar: "", en: "" });
        dirty(); go(id);
      });
    }
    if (id === "gallery") {
      $("#uploadImgs").addEventListener("click", function () { $("#filePicker").click(); });
      $("#addGalleryUrl").addEventListener("click", function () {
        var url = prompt("رابط الصورة:");
        if (!url) return;
        state.gallery.push({ src: url, ar: "", en: "" });
        dirty(); go(id);
      });
    }
    if (id === "publish") {
      $("#btnExport2").addEventListener("click", exportData);
      $("#btnPin").addEventListener("click", function () { save(); toast("تم حفظ رمز الدخول"); });
    }
  }

  /* ---------------- images ---------------- */
  $("#filePicker").addEventListener("change", function (e) {
    var files = Array.prototype.slice.call(e.target.files || []);
    if (!files.length) return;
    var done = 0;
    files.forEach(function (f) {
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 1600, w = img.width, h = img.height;
          if (Math.max(w, h) > max) { var s = max / Math.max(w, h); w = Math.round(w * s); h = Math.round(h * s); }
          var c = document.createElement("canvas");
          c.width = w; c.height = h;
          c.getContext("2d").drawImage(img, 0, 0, w, h);
          var data = c.toDataURL("image/jpeg", 0.82);
          state.gallery.push({ src: data, ar: "", en: "" });
          done++;
          if (done === files.length) { dirty(); go("gallery"); toast("تمت إضافة " + done + " صورة"); }
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(f);
    });
    e.target.value = "";
  });

  /* ---------------- save / export ---------------- */
  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
      dirtyFlag = false;
      $("#saveState").textContent = "كل التعديلات محفوظة محليًا";
      toast("تم الحفظ");
    } catch (err) {
      toast("مساحة المتصفح امتلت — قلّل الصور المرفوعة");
    }
  }

  function exportData() {
    var out = "/* بيانات موقع صالة رياضية كبيرة — نسخة مُصدّرة " + new Date().toISOString().slice(0, 10) + " */\nwindow.GYM_DATA = " +
      JSON.stringify(state, null, 2) + ";\n";
    var blob = new Blob([out], { type: "text/javascript;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "data.js";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  /* ---------------- gate ---------------- */
  function openShell() {
    $("#gate").style.display = "none";
    $("#shell").style.display = "grid";
    renderTabs();
    go("general");
  }

  $("#gateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = $("#pin").value.trim();
    var pin = String((state.meta && state.meta.adminPin) || "2026");
    if (v === pin) {
      try { sessionStorage.setItem(SESSION, "1"); } catch (err) {}
      openShell();
    } else {
      $("#pinErr").textContent = "الرمز غلط، جرب تاني";
      $("#pin").value = "";
    }
  });

  $("#btnSave").addEventListener("click", save);
  $("#btnExport").addEventListener("click", exportData);
  $("#btnReset").addEventListener("click", function () {
    if (!confirm("هيتم حذف كل التعديلات المحلية والرجوع لبيانات جوجل الأصلية. متأكد؟")) return;
    localStorage.removeItem(STORE);
    location.reload();
  });
  $("#logout").addEventListener("click", function (e) {
    e.preventDefault();
    try { sessionStorage.removeItem(SESSION); } catch (err) {}
    location.reload();
  });
  window.addEventListener("beforeunload", function (e) {
    if (dirtyFlag) { e.preventDefault(); e.returnValue = ""; }
  });

  var ok = false;
  try { ok = sessionStorage.getItem(SESSION) === "1"; } catch (e) {}
  if (ok) openShell();
})();
