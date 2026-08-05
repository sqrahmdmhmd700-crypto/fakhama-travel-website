/* family-visa-form.js — Family visit-visa form: dynamic per-visitor fields + WhatsApp message builder */
/* ============ family visa dynamic reveal ============ */
let selectedRelation = null; // { key, label }
document.querySelectorAll(".relation-pill").forEach(pill=>{
  pill.addEventListener("click", ()=>{
    document.querySelectorAll(".relation-pill").forEach(p=>p.classList.remove("selected"));
    pill.classList.add("selected");
    const isMulti = pill.dataset.rel === "multi";
    const isOther = pill.dataset.rel === "other";
    document.getElementById("revealSingle").classList.toggle("show", !isMulti);
    document.getElementById("revealMulti").classList.toggle("show", isMulti);
    document.getElementById("revealOtherRelation").classList.toggle("show", isOther);
    selectedRelation = { key: pill.dataset.rel, label: pill.textContent.trim() };
    if(isOther){ setTimeout(()=> document.getElementById("otherRelationInput").focus(), 60); }
    if(isMulti){ renderMultiVisitorFields(); }
  });
});

/* ============ family visa: dynamic per-visitor relationship fields ============ */
const visitorOrdinals = {
  ar:["الأول","الثاني","الثالث","الرابع","الخامس"],
  en:["First","Second","Third","Fourth","Fifth"]
};
function renderMultiVisitorFields(){
  const countEl = document.getElementById("visitorsCountMulti");
  const wrap = document.getElementById("multiVisitorsFields");
  if(!countEl || !wrap) return;
  const count = Math.min(5, Math.max(1, parseInt(countEl.value, 10) || 1));
  const prevValues = {};
  for(let i=1;i<=5;i++){
    const el = document.getElementById("visitorRelation"+i);
    if(el) prevValues[i] = el.value;
  }
  let html = "";
  for(let i=1;i<=count;i++){
    const label = currentLang === "ar"
      ? ("صلة قرابة الزائر " + visitorOrdinals.ar[i-1])
      : (visitorOrdinals.en[i-1] + " Visitor's Relationship");
    const savedVal = prevValues[i] ? prevValues[i].replace(/"/g,"&quot;") : "";
    html += '<div class="field"><label>' + label + '</label><input type="text" id="visitorRelation' + i + '" value="' + savedVal + '" placeholder="—"></div>';
  }
  wrap.innerHTML = html;
}
document.getElementById("visitorsCountMulti")?.addEventListener("change", renderMultiVisitorFields);
renderMultiVisitorFields();

/* ============ family visa: build WhatsApp message ============
   Formatting rules used by every builder in this file (see also
   buildTransportWhatsAppUrl / buildFlightWhatsAppUrl / buildCarWhatsAppUrl
   / buildSvcWhatsAppUrl below): skip any field that was left empty
   instead of sending a placeholder dash, group related fields under a
   bold section title, separate sections with a thin divider line, and
   order the message top-to-bottom the way office staff process a
   request (what + who + specifics + how to reach the client). */
function buildFamilyVisaWhatsAppUrl(){
  const val = id => (document.getElementById(id)?.value || "").trim();
  const isMulti = selectedRelation && selectedRelation.key === "multi";
  const isOther = selectedRelation && selectedRelation.key === "other";
  const ar = currentLang === "ar";
  const DIVIDER = "――――――――――――――――――――";

  let relationText = selectedRelation ? selectedRelation.label : "";
  if(isOther){
    const customRelation = val("otherRelationInput");
    relationText = customRelation || relationText;
  }

  const hostDocLabel = typeId => {
    const t = document.getElementById(typeId)?.value || "id";
    if(t === "passport") return ar ? "رقم جواز السفر" : "Passport Number";
    return ar ? "رقم الهوية / الإقامة" : "National ID / Iqama Number";
  };

  const lines = [];
  lines.push(ar ? "*📋 طلب تأشيرة زيارة عائلية*" : "*📋 Family Visit Visa Request*");
  lines.push(DIVIDER);

  if(relationText){
    lines.push((ar ? "*صلة القرابة:* " : "*Relationship:* ") + relationText);
    lines.push("");
  }

  const hostName = isMulti ? val("hostNameMulti") : val("hostNameSingle");
  const hostIdType = isMulti ? "hostIdTypeMulti" : "hostIdTypeSingle";
  const hostIdNumber = isMulti ? val("hostIdNumberMulti") : val("hostIdNumberSingle");
  const hostPhone = isMulti ? val("hostPhoneMulti") : val("hostPhoneSingle");
  const hostLines = [];
  if(hostName) hostLines.push((ar ? "- الاسم الكامل: " : "- Full Name: ") + hostName);
  if(hostIdNumber) hostLines.push("- " + hostDocLabel(hostIdType) + ": " + hostIdNumber);
  if(hostPhone) hostLines.push((ar ? "- رقم الجوال: " : "- Mobile Number: ") + hostPhone);
  if(hostLines.length){
    lines.push(ar ? "*بيانات المستضيف داخل المملكة:*" : "*Host Details (Inside the Kingdom):*");
    hostLines.forEach(l=> lines.push(l));
    lines.push("");
  }

  const visitorLines = [];
  if(isMulti){
    const visitorCount = Math.min(5, Math.max(1, parseInt(val("visitorsCountMulti"), 10) || 1));
    visitorLines.push((ar ? "- عدد الزوار: " : "- Number of Visitors: ") + visitorCount);
    for(let i=1;i<=visitorCount;i++){
      const rel = val("visitorRelation"+i);
      if(rel) visitorLines.push(i + ". " + rel);
    }
  } else {
    const vName = val("visitorNameSingle");
    const vPassport = val("visitorPassportSingle");
    const vNat = val("visitorNationalitySingle");
    if(vName) visitorLines.push((ar ? "- الاسم الكامل: " : "- Full Name: ") + vName);
    if(vPassport) visitorLines.push((ar ? "- رقم جواز السفر: " : "- Passport Number: ") + vPassport);
    if(vNat) visitorLines.push((ar ? "- الجنسية: " : "- Nationality: ") + vNat);
  }
  if(visitorLines.length){
    lines.push(isMulti
      ? (ar ? "*بيانات طالبي التأشيرة (الزوار):*" : "*Visitors Details:*")
      : (ar ? "*بيانات طالب التأشيرة (الزائر):*" : "*Visitor Details:*"));
    visitorLines.forEach(l=> lines.push(l));
    lines.push("");
  }

  const trackPhone = val("trackPhone");
  if(trackPhone){
    lines.push(DIVIDER);
    lines.push((ar ? "📞 رقم الهاتف للمتابعة: " : "📞 Follow-up Phone: ") + trackPhone);
  }

  while(lines.length && lines[lines.length - 1] === "") lines.pop();

  const message = encodeURIComponent(lines.join("\n"));
  return "https://wa.me/+967783030533?text=" + message;
}

const visaSubmitBtn = document.getElementById("visaSubmitBtn");
if(visaSubmitBtn){
  visaSubmitBtn.addEventListener("click", ()=>{
    window.open(buildFamilyVisaWhatsAppUrl(), "_blank", "noopener");
  });
}
