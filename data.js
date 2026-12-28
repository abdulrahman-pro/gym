/* =========================================================================
   صالة رياضية كبيرة — Hadayek El Qobba, Cairo
   ملف البيانات الوحيد للموقع. عدّله من لوحة التحكم (admin.html) أو يدويًا.
   المصادر: خرائط جوجل (الاسم، العنوان، الهاتف، التقييم والمراجعات) — ديسمبر 2026.
   ========================================================================= */
window.GYM_DATA = {
  meta: {
    version: 1,
    updated: "2026-12-28",
    source: "https://maps.app.goo.gl/jAUh1hTGRboAbc3D8",
    placeId: "0x14583fc147341c27:0x73b804795f55e172",
    adminPin: "2026"
  },

  brand: {
    nameAr: "صالة رياضية كبيرة",
    nameEn: "Large Gym",
    kickerAr: "حدائق القبة · القاهرة",
    kickerEn: "Hadayek El Qobba · Cairo",
    logoLatin: "GYM",
    heroAr: "قوّتك تبدأ من هنا",
    heroEn: "Your strength starts here",
    heroAccentAr: "من هنا",
    heroAccentEn: "here",
    subAr: "صالة رياضية كبيرة في شارع ترعة الجبل بحدائق القبة. أجهزة متكاملة، كارديو، أوزان حرة، ومساحة تكفي إنك تشتغل صح.",
    subEn: "A large gym on Teraat El Gabal St in Hadayek El Qobba. Full equipment floor, cardio, free weights, and room to actually train."
  },

  contact: {
    phone: "+201014066689",
    phoneDisplayAr: "010 1406 6689",
    phoneDisplayEn: "+20 10 1406 6689",
    whatsapp: "201014066689",
    whatsappMsgAr: "أهلاً، عايز أعرف تفاصيل الاشتراك في صالة رياضية كبيرة — حدائق القبة.",
    whatsappMsgEn: "Hi, I'd like details about membership at the gym on Teraat El Gabal St, Hadayek El Qobba.",
    addressAr: "شارع ترعة الجبل، منشية الصدر، حدائق القبة، محافظة القاهرة 4381774، مصر",
    addressEn: "Teraat El Gabal St, Monshiyet El Sedr, Hadayek El Qobba, Cairo Governorate 4381774, Egypt",
    addressShortAr: "شارع ترعة الجبل، حدائق القبة",
    addressShortEn: "Teraat El Gabal St, Hadayek El Qobba",
    plusCode: "37PR+33 حدائق القبة",
    lat: 30.0851345,
    lng: 31.2902336,
    mapsUrl: "https://maps.app.goo.gl/jAUh1hTGRboAbc3D8",
    instagram: "",
    facebook: "",
    email: ""
  },

  /* المواعيد: غير منشورة على جوجل. أضفها من لوحة التحكم.
     مثال: { dayAr:"السبت", dayEn:"Saturday", open:"07:00", close:"23:00" }  أو  closed:true */
  hours: [
    { dayAr: "السبت",    dayEn: "Saturday",  open: "", close: "" },
    { dayAr: "الأحد",    dayEn: "Sunday",    open: "", close: "" },
    { dayAr: "الاثنين",  dayEn: "Monday",    open: "", close: "" },
    { dayAr: "الثلاثاء", dayEn: "Tuesday",   open: "", close: "" },
    { dayAr: "الأربعاء", dayEn: "Wednesday", open: "", close: "" },
    { dayAr: "الخميس",   dayEn: "Thursday",  open: "", close: "" },
    { dayAr: "الجمعة",   dayEn: "Friday",    open: "", close: "" }
  ],

  /* الخدمات: قائمة قابلة للتعديل. الأسعار غير منشورة على جوجل — اتركها فارغة
     لتظهر "السعر عند الاستفسار". */
  services: [
    { icon: "dumbbell", ar: "قاعة أوزان حرة",  en: "Free-weight floor",
      descAr: "بارات ودمبل وأوزان حرة بمساحة كافية للتمرين.", descEn: "Barbells, dumbbells and free weights with room to move.", price: "" },
    { icon: "run", ar: "أجهزة كارديو", en: "Cardio machines",
      descAr: "مشايات ودراجات وأجهزة كارديو للتحمل وحرق الدهون.", descEn: "Treadmills, bikes and cardio machines for endurance and fat loss.", price: "" },
    { icon: "machine", ar: "أجهزة مقاومة", en: "Resistance machines",
      descAr: "أجهزة ثقل ومقاومة معزولة لكل مجموعة عضلية.", descEn: "Plate-loaded and selectorised machines for every muscle group.", price: "" },
    { icon: "coach", ar: "تدريب فردي", en: "Personal training",
      descAr: "متابعة مع كوتش وبرنامج تمرين مبني على هدفك.", descEn: "One-to-one coaching with a programme built around your goal.", price: "" },
    { icon: "card", ar: "اشتراكات", en: "Memberships",
      descAr: "اشتراك شهري أو نصف شهري — اسأل عن الأسعار الحالية.", descEn: "Monthly and half-month plans — ask for current prices.", price: "" }
  ],

  gallery: [
    { src: "img-3.webp", ar: "قاعة الأوزان", en: "The weights floor" },
    { src: "img-1.webp", ar: "منطقة الكارديو", en: "Cardio area" },
    { src: "img-4.webp", ar: "رف الدمبل", en: "Dumbbell rack" },
    { src: "img-2.webp", ar: "أوزان حرة", en: "Free weights" },
    { src: "img-5.webp", ar: "مساحة التمرين", en: "Training space" },
    { src: "img-6.webp", ar: "قاعة المرايا", en: "Mirror studio" },
    { src: "img-8.webp", ar: "أجهزة الكارديو", en: "Cardio machines" },
    { src: "img-7.webp", ar: "الاستقبال", en: "Reception" }
  ],

  reviews: {
    rating: 4.0,
    count: 75,
    distribution: { "5": 43, "4": 9, "3": 12, "2": 4, "1": 7 },
    url: "https://www.google.com/maps/place/?q=place_id:ChIJJxxAkcE_WBQRcuFVX3kEuHM",
    items: [
      { author: "Abdelrhman", metaAr: "مرشد محلي · 67 مراجعة", metaEn: "Local Guide · 67 reviews", whenAr: "قبل 7 سنوات", whenEn: "7 years ago", stars: 1,
        ar: "المكان مجهز جيدا، ولكن العاملين سيئين جدا وصاحب المكان غير مهتم وصوت الاغاني عالي جدا ومزعج. السعر لمرة الواحدة ٥٠ ج والشهر ٣٠٠ والنص شهر ١٨٠",
        en: "The place is well equipped, but the staff are very bad, the owner isn't interested and the music is far too loud. Price was 50 EGP a visit, 300 a month, 180 for half a month.",
        replyAr: "", replyEn: "" },
      { author: "Edwar Adolph", metaAr: "6 مراجعات", metaEn: "6 reviews", whenAr: "قبل سنتين", whenEn: "2 years ago", stars: 3,
        ar: "المكان كنظافة وامكانيات جيد جدا ولكن التهوية فيه سيئة جدا والموظفين ليس لديهم الخبرة الكافية للتعامل مع الناس",
        en: "Clean and very well equipped, but the ventilation is very bad and the staff don't have enough experience dealing with people.",
        replyAr: "", replyEn: "" },
      { author: "AK- AY", metaAr: "مرشد محلي · 44 مراجعة", metaEn: "Local Guide · 44 reviews", whenAr: "قبل 3 سنوات", whenEn: "3 years ago", stars: 3,
        ar: "المكان على قدة فيه مشاكل في المساحة والتهويه سيئة للغاية المكان مكتوم الأجهزة متوفرة وبحالة ممتازة ماعدا اجهزة المشي اغلبها عطلان",
        en: "Decent place, space is a problem and ventilation is very bad — it gets stuffy. Equipment is available and in excellent condition apart from the treadmills, most of which are out of order.",
        replyAr: "", replyEn: "" }
    ]
  },

  faq: [
    { ar: "أين يقع النادي؟", en: "Where is the gym?",
      aAr: "في شارع ترعة الجبل، منشية الصدر، حدائق القبة، محافظة القاهرة. أقرب علامة: رمز الموقع 37PR+33 حدائق القبة. زر «الاتجاهات» يفتح الموقع على خرائط جوجل مباشرة.",
      aEn: "On Teraat El Gabal St, Monshiyet El Sedr, Hadayek El Qobba, Cairo. Plus Code 37PR+33 Hadayek El Qobba. The Directions button opens the exact pin in Google Maps." },
    { ar: "كيف أستفسر عن الاشتراك؟", en: "How do I ask about membership?",
      aAr: "اتصل على 010 1406 6689 أو ابعت واتساب — ده أسرع طريق للأسعار والمواعيد الحالية.",
      aEn: "Call 010 1406 6689 or send a WhatsApp message — that's the fastest way to get current prices and hours." },
    { ar: "ما مواعيد العمل؟", en: "What are the opening hours?",
      aAr: "المواعيد مش منشورة على خرائط جوجل، فمش بنكتب أرقام من عندنا. كلمنا نتأكد لك في دقيقة.",
      aEn: "Hours aren't published on Google Maps, so we don't print numbers we can't verify. One call and we'll confirm." },
    { ar: "هل الأسعار معلنة؟", en: "Are the prices published?",
      aAr: "لا، الأسعار مش منشورة على جوجل. آخر رقم مذكور في المراجعات قديم (50 ج للزيارة، 300 ج للشهر) ومحتاج تأكيد من الإدارة.",
      aEn: "No. Prices aren't published on Google. The only figure in the reviews is old (50 EGP per visit, 300 EGP a month) and needs confirming with the gym." },
    { ar: "ما تقييم النادي على جوجل؟", en: "What's the Google rating?",
      aAr: "4.0 من 5 بناءً على 75 مراجعة على خرائط جوجل. تقدر تقرا كل المراجعات من لينك جوجل في قسم التقييمات.",
      aEn: "4.0 out of 5 from 75 Google reviews. You can read all of them through the Google link in the reviews section." },
    { ar: "هل يوجد كوتش ومتابعة؟", en: "Is there coaching?",
      aAr: "التدريب الفردي موجود كخدمة قابلة للتأكيد من الإدارة — اسأل عن توفر الكوتش والمواعيد على الرقم المعلن.",
      aEn: "Personal training is offered — confirm coach availability and slots on the published number." }
  ],

  transparency: {
    show: true,
    titleAr: "شفافية البيانات",
    titleEn: "Where this data comes from",
    subAr: "كل رقم في الموقع له مصدر. اللي مش متأكدين منه مكتوب صريح إنه محتاج تأكيد من صاحب المكان.",
    subEn: "Every number on this site has a source. Anything unconfirmed is marked as needing the owner's input.",
    items: [
      { ok: true,  ar: "الاسم والعنوان والهاتف والتقييم والمراجعات: منشورة على خرائط جوجل.", en: "Name, address, phone, rating and reviews: published on Google Maps." },
      { ok: false, ar: "الاسم على جوجل مكتوب «صالة رياضية كبيرة» والقائمة نفسها غير مُطالب بها (فيها «هل تملك هذا النشاط التجاري؟»). لو الاسم التجاري مختلف، يتغيّر من لوحة التحكم.", en: "The Google listing is named “صالة رياضية كبيرة” and is unclaimed. If the trading name is different, change it from the dashboard." },
      { ok: false, ar: "المواعيد غير مضافة على جوجل — تُستكمل من صاحب المكان.", en: "Hours are not set on Google — the owner needs to add them." },
      { ok: false, ar: "الخدمات والأسعار: جوجل مافيهوش قائمة خدمات أو أسعار. الكروت الحالية نموذج جاهز للتعديل، والأسعار تظهر «عند الاستفسار» لحد ما تتأكد.", en: "Services and prices: Google has no service list or prices. The cards are a ready template and prices show “on request” until confirmed." },
      { ok: false, ar: "صور المعرض: صور مؤقتة مرخّصة للاستخدام التجاري، تُستبدل بصور المكان من لوحة التحكم.", en: "Gallery: temporary commercially licensed photos, to be replaced with the gym's own from the dashboard." },
      { ok: false, ar: "لا يوجد موقع إلكتروني ولا حسابات سوشيال ميديا مرتبطة بالقائمة على جوجل.", en: "No website or social profiles are linked to the Google listing." }
    ]
  },

  seo: {
    titleAr: "صالة رياضية كبيرة | جيم في حدائق القبة، القاهرة",
    titleEn: "Large Gym | Gym on Teraat El Gabal St, Hadayek El Qobba, Cairo",
    descAr: "صالة رياضية كبيرة في شارع ترعة الجبل، حدائق القبة، القاهرة. أجهزة متكاملة، كارديو، أوزان حرة، تدريب فردي واشتراكات. تقييم 4.0 من 75 مراجعة على جوجل. اتصل 010 1406 6689.",
    descEn: "A large gym on Teraat El Gabal St, Hadayek El Qobba, Cairo. Full equipment floor, cardio, free weights, personal training and memberships. Rated 4.0 from 75 Google reviews. Call 010 1406 6689.",
    siteUrl: "https://abdulrahman-pro.github.io/gym/"
  }
};
