/* tracking-modal.js — Order tracking experience: floating button + compact modal */
/* ============ tracking experience — compact single-modal ============ */
(function(){
  const floatBtn = document.getElementById("trkFloatBtn");
  const overlay = document.getElementById("trkOverlay");
  const formEl = document.getElementById("trkForm");
  const loadingEl = document.getElementById("trkLoading");
  const resultEl = document.getElementById("trkResult");

  const serviceSelect = document.getElementById("trkServiceSelect");
  const methodSelect = document.getElementById("trkMethodSelect");
  const inputField = document.getElementById("trkInputField");
  const inputLabel = document.getElementById("trkInputLabel");
  const inputIcon = document.getElementById("trkInputIcon");
  const numberInput = document.getElementById("trkNumberInput");
  const submitBtn = document.getElementById("trkSubmit");

  const t = (key)=> (dict[key] ? dict[key][currentLang] : key);

  const svcMeta = {
    "work-visa":{key:"trk_svc_work"}, "family-visa":{key:"trk_svc_family"}, "umrah":{key:"trk_svc_umrah"},
    "flight":{key:"trk_svc_flight"}, "car":{key:"trk_svc_car"}, "passport":{key:"trk_svc_passport"}
  };
  const methodMeta = {
    "request":{key:"trk_method_req", ph:"trk_ph_request", icon:"i-inbox"},
    "passport":{key:"trk_method_pass", ph:"trk_ph_passport", icon:"i-passport"},
    "phone":{key:"trk_method_phone", ph:"trk_ph_phone", icon:"i-phone"},
    "name":{key:"trk_method_name", ph:"trk_ph_name", icon:"i-id"}
  };

  /* ---------- open / close ---------- */
  function resetForm(){
    formEl.classList.remove("hide");
    loadingEl.style.display = "none";
    resultEl.classList.remove("show");
    serviceSelect.selectedIndex = 0;
    methodSelect.selectedIndex = 0;
    numberInput.value = "";
    inputField.style.display = "none";
  }
  function openModal(){
    overlay.classList.add("open");
    document.body.classList.add("drawer-open");
  }
  function closeOverlay(){
    overlay.classList.remove("open");
    document.body.classList.remove("drawer-open");
  }
  floatBtn.addEventListener("click", ()=>{ resetForm(); openModal(); });

  /* any legacy "#tracking" link across the page now opens the same modal */
  document.querySelectorAll('a[href="#tracking"]').forEach(a=>{
    a.addEventListener("click", (e)=>{ e.preventDefault(); resetForm(); openModal(); });
  });

  document.getElementById("trkModalClose").addEventListener("click", closeOverlay);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeOverlay(); });
  document.addEventListener("keydown", (e)=>{ if(e.key === "Escape" && overlay.classList.contains("open")) closeOverlay(); });

  /* ---------- conditional input based on chosen method ---------- */
  methodSelect.addEventListener("change", ()=>{
    const meta = methodMeta[methodSelect.value];
    if(!meta){ inputField.style.display = "none"; return; }
    inputLabel.textContent = t(meta.key);
    numberInput.placeholder = t(meta.ph);
    numberInput.type = methodSelect.value === "phone" ? "tel" : "text";
    numberInput.value = "";
    inputIcon.innerHTML = `<use href="#${meta.icon}"/>`;
    inputField.style.display = "flex";
    numberInput.focus();
  });

  function shakeInput(){
    numberInput.style.borderColor = "#E5484D";
    numberInput.animate(
      [{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"translateX(-4px)"},{transform:"translateX(0)"}],
      {duration:340, easing:"ease"}
    );
    setTimeout(()=>{ numberInput.style.borderColor = ""; }, 900);
  }

  function fmtDate(d){
    return d.toLocaleDateString(currentLang === "ar" ? "ar-EG" : "en-GB", {day:"2-digit", month:"short", year:"numeric"});
  }
  function daysAgo(n){ const d = new Date(); d.setDate(d.getDate()-n); return d; }
  function hashOf(str){
    let h = 0;
    for(let i=0;i<str.length;i++){ h = (h*31 + str.charCodeAt(i)) >>> 0; }
    return h;
  }

  const STAGES = [
    {status:"trk_status_review", desc:"trk_status_review_d", icon:"i-search", note:false},
    {status:"trk_status_processing", desc:"trk_status_processing_d", icon:"i-loop", note:false},
    {status:"trk_status_ready", desc:"trk_status_ready_d", icon:"i-check", note:true}
  ];

  /* ---------- submit ---------- */
  submitBtn.addEventListener("click", ()=>{
    if(!serviceSelect.value){ serviceSelect.focus(); return; }
    if(!methodSelect.value){ methodSelect.focus(); return; }
    const raw = numberInput.value.trim();
    if(raw.length < 3){ shakeInput(); return; }

    formEl.classList.add("hide");
    loadingEl.style.display = "flex";
    resultEl.classList.remove("show");

    setTimeout(()=>{
      const h = hashOf(raw + serviceSelect.value + methodSelect.value);
      const stage = STAGES[h % STAGES.length];
      const svcEntry = svcMeta[serviceSelect.value];

      document.getElementById("trkResSvcName").textContent = svcEntry ? t(svcEntry.key) : "";
      document.getElementById("trkResReqNo").textContent = "FT-2026-" + (10000 + (h % 89999));
      document.getElementById("trkResStatus").textContent = t(stage.status);
      document.getElementById("trkResStatusDesc").textContent = t(stage.desc);
      document.getElementById("trkResStatusIcon").innerHTML = `<use href="#${stage.icon}"/>`;
      document.getElementById("trkResSubmitted").textContent = fmtDate(daysAgo(3 + (h % 10)));
      document.getElementById("trkResUpdated").textContent = fmtDate(daysAgo(h % 3));

      const noteEl = document.getElementById("trkAdminNote");
      if(stage.note){
        document.getElementById("trkAdminNoteText").textContent = t("trk_admin_note_txt");
        noteEl.style.display = "flex";
      } else {
        noteEl.style.display = "none";
      }

      loadingEl.style.display = "none";
      resultEl.classList.add("show");
    }, 1100);
  });

  document.getElementById("trkTrackAnother").addEventListener("click", ()=>{
    resetForm();
  });

  document.getElementById("trkCallUs").addEventListener("click", closeOverlay);
})();
