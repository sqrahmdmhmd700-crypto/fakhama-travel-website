/* service-request-modal.js — Generic 'Request Service' modal, independent of order tracking */
/* ============ service request modal — independent of Order Tracking ============
   Opened only from a service's own "Request Service" action. It never reads
   from or writes to the Order Tracking overlay/state above, and Order
   Tracking never opens this modal. */
(function(){
  const overlay = document.getElementById("svcReqOverlay");
  if(!overlay) return;
  const formEl = document.getElementById("svcReqForm");
  const loadingEl = document.getElementById("svcReqLoading");
  const successEl = document.getElementById("svcReqSuccess");

  const headIcon = document.getElementById("svcReqHeadIcon");
  const titleEl = document.getElementById("svcReqTitle");

  const nameInput = document.getElementById("svcReqName");
  const phoneInput = document.getElementById("svcReqPhone");
  const nationalityInput = document.getElementById("svcReqNationality");
  const residenceInput = document.getElementById("svcReqResidence");
  const emailInput = document.getElementById("svcReqEmail");
  const notesInput = document.getElementById("svcReqNotes");
  const submitBtn = document.getElementById("svcReqSubmit");

  const doneNo = document.getElementById("svcReqDoneNo");

  let activeService = null;

  function resetForm(){
    formEl.classList.remove("hide");
    loadingEl.style.display = "none";
    successEl.classList.remove("show");
    nameInput.value = "";
    phoneInput.value = "";
    nationalityInput.value = "";
    residenceInput.value = "";
    emailInput.value = "";
    notesInput.value = "";
  }

  function shake(el){
    el.style.borderColor = "#E5484D";
    el.animate(
      [{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"translateX(-4px)"},{transform:"translateX(0)"}],
      {duration:340, easing:"ease"}
    );
    setTimeout(()=>{ el.style.borderColor = ""; }, 900);
  }

  function openOverlay(){
    overlay.classList.add("open");
    document.body.classList.add("drawer-open");
  }
  function closeOverlay(){
    overlay.classList.remove("open");
    document.body.classList.remove("drawer-open");
  }

  /* Public entry point: called only when a service's own request button is
     pressed. Never triggered by, or connected to, Order Tracking. */
  window.openServiceRequestModal = function(service){
    activeService = service || null;
    if(activeService && activeService.title){
      titleEl.textContent = activeService.title;
    }
    if(activeService && activeService.icon && headIcon){
      headIcon.innerHTML = `<use href="#${activeService.icon}"/>`;
    }
    resetForm();
    openOverlay();
    setTimeout(()=> nameInput.focus(), 50);
  };

  document.getElementById("svcReqModalClose").addEventListener("click", closeOverlay);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeOverlay(); });
  document.addEventListener("keydown", (e)=>{ if(e.key === "Escape" && overlay.classList.contains("open")) closeOverlay(); });

  function hashOf(str){
    let h = 0;
    for(let i=0;i<str.length;i++){ h = (h*31 + str.charCodeAt(i)) >>> 0; }
    return h;
  }

  submitBtn.addEventListener("click", ()=>{
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const nationality = nationalityInput.value.trim();
    const residence = residenceInput.value.trim();
    if(name.length < 3){ shake(nameInput); nameInput.focus(); return; }
    if(phone.length < 6){ shake(phoneInput); phoneInput.focus(); return; }
    if(nationality.length < 2){ shake(nationalityInput); nationalityInput.focus(); return; }
    if(residence.length < 2){ shake(residenceInput); residenceInput.focus(); return; }

    formEl.classList.add("hide");
    loadingEl.style.display = "flex";
    successEl.classList.remove("show");

    setTimeout(()=>{
      const h = hashOf(name + phone + nationality + residence + (activeService ? activeService.title : ""));
      doneNo.textContent = "SR-2026-" + (10000 + (h % 89999));
      loadingEl.style.display = "none";
      successEl.classList.add("show");
    }, 1000);
  });

  document.getElementById("svcReqAnother").addEventListener("click", resetForm);
  document.getElementById("svcReqDoneClose").addEventListener("click", closeOverlay);
})();
