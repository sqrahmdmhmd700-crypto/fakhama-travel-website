/* services-showcase.js — Services data, featured/grouped showcase, hero rotation, service detail modal (Phase 17/18) */
   PHASE 18 — SERVICES DATA + DETAIL MODAL
   ========================================================= */
(function(){
  const SERVICES_DATA = {
    "hajj-umrah":{
      title:"الحج والعمرة", icon:"i-kaaba", illus:"illus-hajj",
      img:"https://images.pexels.com/photos/35564654/pexels-photo-35564654.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc:"باقات حج وعمرة فاخرة مع متابعة كاملة لكل إجراء، من التأشيرة إلى التنقلات والسكن القريب من الحرمين الشريفين.",
      features:["تأشيرة حج وعمرة معتمدة","سكن قريب من المشاعر والحرم","تنقلات منظمة طوال الرحلة","مرشد مرافق حتى العودة"],
      process:[["التسجيل المبكر","ترسل بياناتك لحجز مكانك"],["تجهيز الأوراق","نتابع التأشيرة والمستندات"],["الترتيبات","نؤكد السكن والتنقلات"],["الرحلة","نرافقك من الانطلاق حتى العودة"]],
      faq:[["هل الباقة تشمل الحج والعمرة معًا؟","نرتب لك أيًا منهما أو كليهما حسب الموسم ورغبتك."],["متى يفضل التسجيل؟","كلما بكرت زادت خيارات السكن والتنقل المتاحة أمامك."]],
      related:["flights","family-visa","aden-trip"],
      formFields:[
        {id:"packageType", type:"select", label:"نوع الباقة", icon:"i-kaaba", options:["حج","عمرة","حج وعمرة"]},
        {id:"travelDate", type:"date", label:"تاريخ السفر المتوقع", icon:"i-clock"},
        {id:"travelers", type:"number", label:"عدد المسافرين", icon:"i-id", placeholder:"مثال: 2"}
      ]
    },
    flights:{
      title:"حجز تذاكر الطيران", icon:"i-plane", illus:"illus-flight",
      img:"../assets/images/flights.jpg",
      desc:"نبحث لك عن أفضل الأسعار والمواعيد على الرحلات الداخلية والدولية، ونصدر تذكرتك بعد تأكيد كل التفاصيل معك.",
      features:["مقارنة أسعار عدة خطوط طيران","حجز رحلات مباشرة وذات توقف","تعديل وإلغاء الحجوزات","إشعار فوري بأي تغيير في الموعد"],
      process:[["إرسال الطلب","حدد وجهتك وتاريخ السفر المفضل"],["عروض الأسعار","نرسل لك أفضل الخيارات المتاحة"],["التأكيد والدفع","تختار العرض المناسب ونصدر التذكرة"],["الاستلام","تصلك التذكرة إلكترونيًا جاهزة للسفر"]],
      faq:[["هل يمكن تغيير موعد الرحلة بعد الحجز؟","نعم، وفق الشروط المسموح بها من شركة الطيران، وسنوضح لك التكلفة إن وجدت قبل أي تعديل."],["كم يستغرق إصدار التذكرة؟","عادة خلال ساعات من تأكيد الدفع، وقد تختلف المدة حسب الوجهة."]],
      related:["hajj-umrah","saudi-trips","group-transport"],
      formFields:[
        {id:"departureAirport", type:"select", label:"مطار الانطلاق", icon:"i-plane", options:["مطار صنعاء الدولي","مطار عدن الدولي","مطار المكلا الدولي","مطار سيئون","مطار آخر"]},
        {id:"destinationAirport", type:"select", label:"مطار الوصول", icon:"i-plane", options:["مطار جدة","مطار الرياض","مطار المدينة المنورة","مطار الدمام","مطار القاهرة","مطار آخر"]},
        {id:"otherAirportName", type:"text", label:"اسم المطار (في حال اخترت \"مطار آخر\")", icon:"i-pin", placeholder:"اختياري", hidden:true, showWhen:{fields:["departureAirport","destinationAirport"], value:"مطار آخر"}},
        {id:"departDate", type:"date", label:"تاريخ السفر", icon:"i-clock"},
        {id:"travelers", type:"number", label:"عدد المسافرين", icon:"i-id", placeholder:"مثال: 1"}
      ]
    },
    "aden-trip":{
      title:"رحلات يومية + الجوازات والبطاقات الذكية", icon:"i-route", illus:"illus-aden-trip",
      img:"../assets/images/aden-trip.jpg",
      desc:"رحلات منظمة لإنجاز معاملات إصدار وتجديد جواز السفر والبطاقة الذكية، مع متابعة كاملة حتى إتمام الإجراءات.",
      features:["تنقل مريح ذهابًا وإيابًا","إصدار وتجديد جواز السفر","إصدار وتجديد البطاقة الذكية","متابعة الطلب أولًا بأول حتى الاستلام"],
      process:[["إرسال البيانات","ترسل نسخة من وثائقك الحالية ونوع المعاملة"],["تنسيق الرحلة","نحدد لك موعد الرحلة المناسب"],["إنجاز المعاملة","نتابع إصدار الجواز والبطاقة مع الجهات المختصة"],["الاستلام","تستلم وثائقك الجديدة"]],
      faq:[["هل الرحلة مخصصة فقط للجواز والبطاقة؟","نعم، هي رحلة مصممة خصيصًا لإنجاز هذه المعاملات الرسمية."],["كم يستغرق إنجاز الجواز أو البطاقة؟","تختلف المدة حسب نوع الطلب، ونوضحها لك عند المراجعة."]],
      related:["hajj-umrah","work-visa","family-visa"],
      formFields:[
        {id:"serviceType", type:"select", label:"نوع الخدمة", icon:"i-passport", options:["إصدار جواز سفر (يشمل البطاقة الذكية)","تجديد جواز سفر","رحلة يومية"]},
        {id:"preferredDate", type:"date", label:"التاريخ المفضل", icon:"i-clock"}
      ]
    },
    "work-visa":{
      title:"تأشيرات العمل في المملكة", icon:"i-briefcase", illus:"illus-work-visa",
      img:"https://images.pexels.com/photos/30320202/pexels-photo-30320202.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc:"إجراءات كاملة لاستخراج تأشيرة العمل في المملكة، مع متابعة صاحب العمل والكفالة حتى إنجاز المعاملة بسلاسة.",
      features:["مراجعة شروط الكفالة","متابعة مع صاحب العمل","تجهيز المستندات المطلوبة","تحديثات دورية لحالة الطلب"],
      process:[["استلام البيانات","ترسل بيانات الكفيل والعقد"],["المراجعة","نتحقق من اكتمال المستندات"],["التنفيذ","نتابع الإجراءات مع الجهات الرسمية"],["الإنجاز","تصلك التأشيرة جاهزة للسفر"]],
      faq:[["كم تستغرق تأشيرة العمل؟","تختلف حسب المهنة والكفيل، ونعطيك تقديرًا بعد مراجعة طلبك."],["هل تتابعون إجراءات العقد أيضًا؟","نعم، نتابع مع صاحب العمل لضمان اكتمال كل مستند."]],
      related:["aden-trip","jobs","exam"],
      formFields:[
        {id:"profession", type:"text", label:"المهنة / الوظيفة", icon:"i-briefcase", placeholder:"مثال: سائق، فني، محاسب"},
        {id:"employer", type:"text", label:"اسم الكفيل / جهة العمل (اختياري)", icon:"i-id", placeholder:"إن وجد"},
        {id:"preferredDate", type:"date", label:"تاريخ السفر المتوقع", icon:"i-clock"}
      ]
    },
    "family-visa":{
      title:"تأشيرات الزيارة العائلية", icon:"i-passport", illus:"illus-family-visa",
      img:"../assets/images/family-visa.jpg",
      desc:"استقدام الأهل بحسب صلة القرابة، بإجراءات واضحة ومتابعة حتى صدور التأشيرة.",
      features:["دعم لجميع صلات القرابة","تجهيز نموذج الطلب","متابعة حالة كل زائر","إشعار عند أي طلب توضيح"],
      process:[["تحديد صلة القرابة","تختار العلاقة ونوع الزيارة"],["استلام البيانات","ترسل بيانات الزائر والمكفول"],["التقديم","نقدم الطلب للجهة المختصة"],["الإنجاز","تصلك التأشيرة جاهزة"]],
      faq:[["هل يمكن طلب تأشيرة لعدة أفراد دفعة واحدة؟","نعم، عبر خيار \"عدة زوار\" في نموذج الطلب."]],
      related:["work-visa","hajj-umrah","aden-trip"],
      formFields:[
        {id:"relationship", type:"select", label:"صلة القرابة", icon:"i-id", options:["زوجة","ابن/ابنة","والد/والدة","أخرى"]},
        {id:"visitorsCount", type:"number", label:"عدد الزوار", icon:"i-id", placeholder:"مثال: 2"},
        {id:"preferredDate", type:"date", label:"تاريخ الزيارة المتوقع", icon:"i-clock"}
      ]
    },
    "household-visa":{
      title:"تأشيرات العمالة المنزلية", icon:"i-home", illus:"illus-household-visa",
      img:"../assets/images/household-visa.jpg",
      desc:"إصدار تأشيرات العمالة المنزلية عبر منصة مساند، مع متابعة كاملة للإجراءات حتى إنجاز المعاملة.",
      features:["إصدار تأشيرات العمالة المنزلية","متابعة إجراءات المعاملة","سرعة في الإنجاز","دعم حتى اكتمال الخدمة"],
      process:[["إرسال الطلب","ترسل بيانات العامل ونوع الخدمة"],["الإصدار عبر مساند","نباشر إجراءات التفويض والإصدار"],["المتابعة","نتابع حالة المعاملة أولًا بأول"],["الإنجاز","تصلك التأشيرة جاهزة"]],
      faq:[["ما هي منصة مساند؟","منصة رسمية سعودية لإصدار واستقدام العمالة المنزلية."]],
      related:["work-visa","family-visa","hajj-umrah"],
      formFields:[
        {id:"workerType", type:"select", label:"نوع العمالة المطلوبة", icon:"i-home", options:["عامل منزلي","سائق خاص"]}
      ]
    },
    "saudi-trips":{
      title:"رحلات يومية إلى السعودية", icon:"i-bus", illus:"illus-bus",
      img:"../assets/images/saudi-trips.jpg",
      desc:"حجز مقاعد على خطوط النقل المعتمدة بين اليمن والسعودية بمواعيد منتظمة ومريحة.",
      features:["مواعيد أسبوعية منتظمة","أسعار تنافسية","حجز مقاعد مؤكدة","دعم أثناء الرحلة"],
      process:[["اختيار الخط","حدد نقطة الانطلاق والوصول"],["حجز المقعد","نؤكد لك مقعدًا بالموعد المطلوب"],["الدفع","تسدد قيمة الحجز"],["السفر","تصلك بطاقة الرحلة قبل الموعد"]],
      faq:[["هل يمكن الحجز لأكثر من شخص؟","نعم، يمكنك طلب عدة مقاعد ضمن نفس الطلب."]],
      related:["group-transport","land-trips","car-rental"],
      formFields:[
        {id:"from", type:"text", label:"من", icon:"i-pin", placeholder:"مثال: عدن"},
        {id:"to", type:"text", label:"إلى", icon:"i-pin", placeholder:"مثال: جدة"},
        {id:"travelDate", type:"date", label:"تاريخ الرحلة", icon:"i-clock"},
        {id:"seats", type:"number", label:"عدد المقاعد", icon:"i-id", placeholder:"مثال: 1"}
      ]
    },
    "car-rental":{
      title:"تأجير السيارات", icon:"i-key", illus:"illus-car-rental",
      img:"../assets/images/car-rental.webp",
      desc:"تأجير مركبات اقتصادية وعائلية وفاخرة بأسعار واضحة ومدد مرنة.",
      features:["فئات متعددة من المركبات","تسليم واستلام مرن","تأمين شامل عند الطلب","دعم أثناء فترة الإيجار"],
      process:[["اختيار المركبة","تحدد نوع السيارة والمدة"],["التأكيد","نؤكد التوفر والسعر"],["الاستلام","تستلم المركبة بالمكان المتفق عليه"],["الإرجاع","تُعيد المركبة في الموعد المحدد"]],
      faq:[["هل يشمل السعر التأمين؟","يمكن إضافة التأمين الشامل حسب رغبتك عند الحجز."]],
      related:["saudi-trips","land-trips","group-transport"],
      formFields:[
        {id:"carType", type:"select", label:"نوع السيارة", icon:"i-car", options:["اقتصادية","عائلية","فاخرة"]},
        {id:"pickupDate", type:"date", label:"تاريخ الاستلام", icon:"i-clock"},
        {id:"returnDate", type:"date", label:"تاريخ التسليم", icon:"i-clock"},
        {id:"city", type:"text", label:"المدينة", icon:"i-pin", placeholder:"مثال: عدن"}
      ]
    },
    "group-transport":{
      title:"النقل الجماعي والباصات", icon:"i-bus", illus:"illus-ground",
      img:"../assets/images/group-transport.jpg",
      desc:"تنسيق رحلات جماعية منظمة بباصات ومركبات مريحة لعدد كبير من المسافرين.",
      features:["مركبات حديثة تتسع لأعداد كبيرة","سائقون معتمدون","تنسيق موعد الانطلاق الجماعي","دعم طوال الرحلة"],
      process:[["إرسال الطلب","حدد عدد المسافرين والوجهة"],["الترتيب","نرشح لك مركبة وموعدًا مناسبين"],["التأكيد","تسدد قيمة الحجز الجماعي"],["الانطلاق","تصلكم تفاصيل الرحلة والمركبة"]],
      faq:[["هل يوجد نقل خاص لعدد كبير من الأفراد؟","نعم، نوفر مركبات بأحجام مختلفة حسب عدد المسافرين."]],
      related:["saudi-trips","land-trips","car-rental"],
      formFields:[
        {id:"groupSize", type:"number", label:"عدد الأفراد", icon:"i-id", placeholder:"مثال: 2"},
        {id:"route", type:"text", label:"خط السير (من - إلى)", icon:"i-route", placeholder:"مثال: صنعاء - الرياض"},
        {id:"travelDate", type:"date", label:"تاريخ الرحلة", icon:"i-clock"}
      ]
    },
    exam:{
      title:"حجز مواعيد الاختبارات المهنية", icon:"i-book", illus:"illus-exam",
      img:"https://images.pexels.com/photos/6684209/pexels-photo-6684209.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc:"حجز مواعيد الاختبارات والتصنيفات المهنية المطلوبة لسوق العمل الخارجي.",
      features:["حجز موعد الاختبار","تجهيز ملف المتقدم","تذكير بموعد الاختبار","متابعة نتيجة التصنيف"],
      process:[["إرسال الطلب","تحدد نوع الاختبار المطلوب"],["الحجز","نؤكد لك موعد ومكان الاختبار"],["التذكير","نرسل تذكيرًا قبل الموعد"],["النتيجة","نتابع معك استلام النتيجة"]],
      faq:[["هل الاختبار حضوري أم عن بعد؟","يختلف حسب الجهة المنظمة، ونوضح لك التفاصيل عند الحجز."]],
      related:["work-visa","jobs","aden-trip"],
      formFields:[
        {id:"examType", type:"text", label:"نوع الاختبار / التصنيف", icon:"i-book", placeholder:"مثال: اختبار مهني"},
        {id:"preferredCity", type:"text", label:"المدينة المفضلة للاختبار", icon:"i-pin", placeholder:"مثال: الدمام"},
        {id:"preferredDate", type:"date", label:"التاريخ المفضل", icon:"i-clock"}
      ]
    },
    jobs:{
      title:"فرص عمل للمقيمين في السعودية", icon:"i-briefcase", illus:"illus-jobs",
      img:"https://images.pexels.com/photos/4487382/pexels-photo-4487382.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc:"ربط الباحثين عن عمل المقيمين في السعودية بفرص موثوقة مع متابعة الإجراءات المرتبطة بها.",
      features:["فرص موثقة من جهات معتمدة","مطابقة المهارات مع الطلب","متابعة إجراءات التوظيف","دعم بعد قبول العرض"],
      process:[["إرسال السيرة الذاتية","ترسل بياناتك ومجال خبرتك"],["المطابقة","نرشح لك الفرص المناسبة"],["التواصل","ننسق مقابلتك مع جهة العمل"],["القبول","نتابع إجراءات التعاقد"]],
      faq:[["هل الخدمة مجانية للباحث عن عمل؟","نوضح تفاصيل أي رسوم مرتبطة بالخدمة بشفافية كاملة عند التواصل."]],
      related:["work-visa","exam","aden-trip"],
      formFields:[
        {id:"fieldOfWork", type:"text", label:"مجال العمل / التخصص", icon:"i-briefcase", placeholder:"مثال: مبيعات، سكرتاريا"},
        {id:"experience", type:"select", label:"سنوات الخبرة", icon:"i-star", options:["أقل من سنة","1-3 سنوات","أكثر من 3 سنوات"]}
      ]
    }
  };

  const overlay = document.getElementById("svcModalOverlay");
  if(!overlay) return;
  const modalIllus = document.getElementById("svcModalIllus");
  const modalBadge = document.getElementById("svcModalBadge");
  const modalTitle = document.getElementById("svcModalTitle");
  const modalDesc = document.getElementById("svcModalDesc");
  const modalFormWrap = document.getElementById("svcModalFormWrap");
  const modalDynamicFields = document.getElementById("svcModalDynamicFields");
  const modalNameInput = document.getElementById("svcFormName");
  const modalPhoneInput = document.getElementById("svcFormPhone");
  const modalCta = document.getElementById("svcModalCta");
  const modalLoading = document.getElementById("svcModalLoading");
  const modalSuccess = document.getElementById("svcModalSuccess");
  const modalDoneNo = document.getElementById("svcModalDoneNo");
  let lastFocused = null;
  let currentServiceId = null;

  /* builds one field row (text/tel/date/number/select) reusing the same
     trk-field/trk-input-wrap/trk-select-wrap styling as the rest of the site */
  function fieldRowHTML(f){
    const hiddenAttr = f.hidden ? ` style="display:none"` : "";
    if(f.type === "select"){
      const opts = f.options.map(o=>`<option value="${o}">${o}</option>`).join("");
      return `<div class="trk-field" id="field-${f.id}"${hiddenAttr}>
        <label>${f.label}</label>
        <div class="trk-select-wrap">
          <svg class="icon"><use href="#${f.icon || "i-route"}"/></svg>
          <select id="${f.id}">
            <option value="" disabled selected>اختر</option>
            ${opts}
          </select>
          <svg class="icon trk-select-chevron"><use href="#i-arrow"/></svg>
        </div>
      </div>`;
    }
    return `<div class="trk-field" id="field-${f.id}"${hiddenAttr}>
      <label>${f.label}</label>
      <div class="trk-input-wrap">
        <svg class="icon"><use href="#${f.icon || "i-pin"}"/></svg>
        <input type="${f.type}" id="${f.id}" placeholder="${f.placeholder || ""}">
      </div>
    </div>`;
  }

  /* Handles fields declared with a `showWhen` rule (e.g. otherAirportName in
     the Flight Booking form): the field row stays hidden until one of the
     listed trigger selects matches the target value, and its value is
     cleared automatically whenever it becomes hidden again. Fields without
     a `showWhen` rule are completely unaffected, so no other form's logic
     changes. */
  function setupConditionalFields(id){
    const s = SERVICES_DATA[id];
    if(!s || !s.formFields) return;
    s.formFields.forEach(f=>{
      if(!f.showWhen) return;
      const row = document.getElementById("field-" + f.id);
      const input = document.getElementById(f.id);
      if(!row || !input) return;
      const triggerIds = f.showWhen.fields || [];
      const targetValue = f.showWhen.value;
      function evaluate(){
        const shouldShow = triggerIds.some(tid=>{
          const el = document.getElementById(tid);
          return el && el.value === targetValue;
        });
        row.style.display = shouldShow ? "" : "none";
        if(!shouldShow){ input.value = ""; }
      }
      triggerIds.forEach(tid=>{
        const el = document.getElementById(tid);
        if(el) el.addEventListener("change", evaluate);
      });
      evaluate();
    });
  }

  function renderService(id){
    const s = SERVICES_DATA[id];
    if(!s) return;
    currentServiceId = id;
    modalIllus.src = s.img;
    modalIllus.alt = s.title;
    modalBadge.querySelector("use").setAttribute("href", "#" + s.icon);
    modalTitle.textContent = s.title;
    modalDesc.textContent = s.desc;
    modalDynamicFields.innerHTML = (s.formFields || []).map(fieldRowHTML).join("");
    resetSvcForm();
    setupConditionalFields(id);
  }

  function shakeField(el){
    if(!el) return;
    el.style.borderColor = "#E5484D";
    el.animate(
      [{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"translateX(-4px)"},{transform:"translateX(0)"}],
      {duration:340, easing:"ease"}
    );
    setTimeout(()=>{ el.style.borderColor = ""; }, 900);
  }

  function hashOf(str){
    let h = 0;
    for(let i=0;i<str.length;i++){ h = (h*31 + str.charCodeAt(i)) >>> 0; }
    return h;
  }

  /* ============ Services section: analyze + build WhatsApp message ============
     Reuses the exact pattern already used by the Quick Booking widgets
     (buildTransportWhatsAppUrl / buildFlightWhatsAppUrl / etc. near the top
     of the script): a bilingual-ready lines[] array, bold section titles,
     encodeURIComponent(...), and the same office WhatsApp number. Only the
     content differs per service, sourced live from SERVICES_DATA so no
     service form needs its own bespoke builder. Quick Booking itself is
     left completely untouched. */
  function buildSvcWhatsAppUrl(s, name, phone, notes){
    const DIVIDER = "――――――――――――――――――――";
    const lines = [];
    lines.push("*📩 طلب جديد من الموقع*");
    lines.push(DIVIDER);
    lines.push("*الخدمة:* " + s.title);
    lines.push("");
    lines.push("*بيانات العميل:*");
    lines.push("- الاسم: " + name);
    lines.push("- رقم الهاتف: " + phone);

    /* Analyze the request: pull only the fields that belong to the
       currently selected service, skip anything hidden by a showWhen
       rule that never became visible, and never send empty fields. */
    const detailLines = [];
    (s.formFields || []).forEach(f=>{
      const el = document.getElementById(f.id);
      if(!el) return;
      const row = document.getElementById("field-" + f.id);
      if(row && row.style.display === "none") return;
      const val = (el.value || "").trim();
      if(!val) return;
      detailLines.push("- " + f.label + ": " + val);
    });
    if(detailLines.length){
      lines.push("");
      lines.push(DIVIDER);
      lines.push("*تفاصيل الطلب:*");
      detailLines.forEach(l=> lines.push(l));
    }

    const notesVal = (notes || "").trim();
    if(notesVal){
      lines.push("");
      lines.push(DIVIDER);
      lines.push("*ملاحظات:*");
      lines.push(notesVal);
    }

    const message = encodeURIComponent(lines.join("\n"));
    return "https://wa.me/+967783030533?text=" + message;
  }

  function resetSvcForm(){
    modalFormWrap.classList.remove("hide");
    modalLoading.style.display = "none";
    modalSuccess.classList.remove("show");
    modalNameInput.value = "";
    modalPhoneInput.value = "";
    modalDynamicFields.querySelectorAll("input, select").forEach(el=>{ el.value = ""; });
  }

  function submitSvcForm(){
    const s = SERVICES_DATA[currentServiceId];
    if(!s) return;
    const name = modalNameInput.value.trim();
    const phone = modalPhoneInput.value.trim();
    if(name.length < 3){ shakeField(modalNameInput); modalNameInput.focus(); return; }
    if(phone.length < 6){ shakeField(modalPhoneInput); modalPhoneInput.focus(); return; }

    const notesEl = document.getElementById("svcFormNotes");
    const notes = notesEl ? notesEl.value : "";
    window.open(buildSvcWhatsAppUrl(s, name, phone, notes), "_blank", "noopener");

    modalFormWrap.classList.add("hide");
    modalLoading.style.display = "flex";
    modalSuccess.classList.remove("show");

    setTimeout(()=>{
      const h = hashOf(name + phone + s.title);
      modalDoneNo.textContent = "SR-2026-" + (10000 + (h % 89999));
      modalLoading.style.display = "none";
      modalSuccess.classList.add("show");
    }, 1000);
  }

  function openModal(id){
    lastFocused = document.activeElement;
    renderService(id);
    overlay.classList.add("open");
    document.body.classList.add("modal-open");
    setTimeout(()=> overlay.querySelector(".svc-modal-close").focus(), 50);
  }
  function closeModal(){
    overlay.classList.remove("open");
    document.body.classList.remove("modal-open");
    if(lastFocused) lastFocused.focus();
  }

  /* ============ Hero featured-service slot ============
     Structural note: the Hero stays ONE single promotional bento-card.
     It does not render multiple service cards and never shows the
     three connected services at the same time — it displays exactly
     one of them, sourced live from SERVICES_DATA (no separate/duplicated
     content, no new data structure).

     heroFeaturedPool: the set of services this single slot is allowed
     to pull from. Treat this as the Hero's connected data source — a
     pool, not a list to be laid out. heroFeaturedIndex: which pool
     entry is currently shown in the slot.

     Currently only the first pool entry is rendered on load (no
     animation, no auto-rotation yet). renderHeroFeatured(index) is
     written to take an index into the pool rather than a hardcoded id,
     so a later phase can advance heroFeaturedIndex on a timer/interaction
     and call the same render function to transition the single card
     between services — without touching layout, styling, or markup. */
  const heroFeaturedPool = ["aden-trip", "family-visa", "group-transport"];
  let heroFeaturedIndex = 0;
  const heroCard = document.getElementById("heroPromoCard");
  if(heroCard){
    const heroTitleEl = document.getElementById("heroPromoTitle");
    const heroDescEl = document.getElementById("heroPromoDesc");

    function renderHeroFeatured(index){
      const id = heroFeaturedPool[index];
      const s = SERVICES_DATA[id];
      if(!s) return;
      heroFeaturedIndex = index;
      heroCard.dataset.svc = id;
      heroCard.style.setProperty("--promo-img", `url('${s.img}')`);
      heroTitleEl.textContent = s.title;
      heroDescEl.textContent = s.desc;
    }

    renderHeroFeatured(heroFeaturedIndex);

    /* ---- Hero slider: rotates the single card through heroFeaturedPool ----
       Presentation-only. Same card, same three connected services, same
       SERVICES_DATA fields (title/desc/img) — nothing new is created and
       nothing is shown side by side. Image, title, description and CTA all
       live inside .hero-feat-inner (see renderHeroFeatured), so each step
       moves that whole composition together: it fades and glides out a
       touch, the content swaps while off-screen/invisible, then the new
       service glides and fades back in from the opposite side — a single
       cinematic motion rather than an instant swap or a plain opacity
       crossfade. Rotation pauses on hover/focus so a reading user isn't
       interrupted, and reduces to a simple, quick crossfade for users who
       prefer reduced motion. */
    const heroInner = document.getElementById("heroFeatInner");
    const HERO_ROTATE_MS = 6000;
    const HERO_OUT_MS = 520;    // outgoing content fades + drifts away (quicker, ease-in)
    const HERO_SETTLE_MS = 50;  // brief pause while off-screen, content swaps
    const HERO_IN_MS = 780;     // incoming content drifts + fades to rest (slower, ease-out)
    const HERO_SHIFT = 26;      // px — subtle horizontal drift, not a slide
    const HERO_EXIT_EASE = "cubic-bezier(.55,0,1,.45)";
    const HERO_ENTER_EASE = "cubic-bezier(.16,1,.3,1)";
    const prefersReducedMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let heroRotateTimer = null;
    let heroTransitioning = false;

    function goToHeroFeatured(nextIndex){
      const total = heroFeaturedPool.length;
      const wrapped = ((nextIndex % total) + total) % total;
      if(wrapped === heroFeaturedIndex || heroTransitioning) return;
      if(prefersReducedMotion || !heroInner){
        renderHeroFeatured(wrapped);
        return;
      }
      heroTransitioning = true;
      const isRTL = document.documentElement.dir === "rtl";
      const exitShift = (isRTL ? 1 : -1) * HERO_SHIFT;   // outgoing drifts toward reading-start
      const enterShift = (isRTL ? -1 : 1) * HERO_SHIFT;  // incoming arrives from reading-end

      // Phase 1 — the current service (image + title + description + CTA,
      // all inside heroInner) fades and drifts out together as one piece.
      heroInner.style.transition =
        `transform ${HERO_OUT_MS}ms ${HERO_EXIT_EASE}, opacity ${HERO_OUT_MS}ms ease-in`;
      heroInner.style.transform = `translateX(${exitShift}px)`;
      heroInner.style.opacity = "0";

      window.setTimeout(()=>{
        // Phase 2 — swap the content while invisible, pre-positioned on the
        // opposite side, with the transition briefly suspended so the jump
        // itself is never rendered.
        heroInner.style.transition = "none";
        renderHeroFeatured(wrapped);
        heroInner.style.transform = `translateX(${enterShift}px)`;
        heroInner.style.opacity = "0";
        void heroInner.offsetWidth; // force reflow before re-enabling transition

        window.setTimeout(()=>{
          // Phase 3 — the new service drifts and fades in to rest, slower
          // and gentler than the exit for a premium, unhurried feel.
          heroInner.style.transition =
            `transform ${HERO_IN_MS}ms ${HERO_ENTER_EASE}, opacity ${HERO_IN_MS}ms ease-out`;
          heroInner.style.transform = "translateX(0)";
          heroInner.style.opacity = "1";
          window.setTimeout(()=>{ heroTransitioning = false; }, HERO_IN_MS);
        }, HERO_SETTLE_MS);
      }, HERO_OUT_MS);
    }

    function startHeroRotation(){
      if(prefersReducedMotion || heroFeaturedPool.length < 2) return;
      stopHeroRotation();
      heroRotateTimer = window.setInterval(()=>{
        goToHeroFeatured(heroFeaturedIndex + 1);
      }, HERO_ROTATE_MS);
    }
    function stopHeroRotation(){
      if(heroRotateTimer){ window.clearInterval(heroRotateTimer); heroRotateTimer = null; }
    }

    startHeroRotation();
    heroCard.addEventListener("mouseenter", stopHeroRotation);
    heroCard.addEventListener("mouseleave", startHeroRotation);
    heroCard.addEventListener("focusin", stopHeroRotation);
    heroCard.addEventListener("focusout", startHeroRotation);
    document.addEventListener("visibilitychange", ()=>{
      if(document.hidden) stopHeroRotation(); else startHeroRotation();
    });

    heroCard.addEventListener("click", (e)=>{
      if(e.target.closest("a")) return;
      openModal(heroCard.dataset.svc);
    });
    heroCard.addEventListener("keydown", (e)=>{
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); openModal(heroCard.dataset.svc); }
    });
    document.getElementById("heroPromoCta").addEventListener("click", (e)=>{
      e.preventDefault();
      openModal(heroCard.dataset.svc);
    });
  }

  document.querySelectorAll(".svc-card[data-svc], .svc-featured[data-svc]").forEach(card=>{
    card.addEventListener("click", ()=> openModal(card.dataset.svc));
    card.addEventListener("keydown", (e)=>{
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); openModal(card.dataset.svc); }
    });
  });
  document.getElementById("svcModalClose").addEventListener("click", closeModal);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeModal(); });
  document.addEventListener("keydown", (e)=>{ if(e.key === "Escape" && overlay.classList.contains("open")) closeModal(); });

  /* Submitting a service request is handled entirely inside this modal now —
     no second modal, no chain. Never routes through Order Tracking. */
  modalCta.addEventListener("click", submitSvcForm);
  document.getElementById("svcModalAnother").addEventListener("click", resetSvcForm);
  document.getElementById("svcModalDoneClose").addEventListener("click", closeModal);
})();
