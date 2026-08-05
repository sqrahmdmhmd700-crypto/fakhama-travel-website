/* flight-form.js — Flight-booking request form WhatsApp message builder */
/* ============ flight form: build WhatsApp message ============ */
function buildFlightWhatsAppUrl(){
  const sel = id => (document.getElementById(id)?.options[document.getElementById(id)?.selectedIndex]?.text || "").trim();
  const val = id => (document.getElementById(id)?.value || "").trim();
  const ar = currentLang === "ar";
  const DIVIDER = "――――――――――――――――――――";
  const lines = [];
  lines.push(ar ? "*✈️ طلب حجز تذكرة طيران*" : "*✈️ Flight Ticket Request*");
  lines.push(DIVIDER);
  const from = sel("flightFrom");
  const to = sel("flightTo");
  const date = val("flightDate");
  if(from) lines.push((ar ? "*من:* " : "*From:* ") + from);
  if(to) lines.push((ar ? "*إلى:* " : "*To:* ") + to);
  if(date) lines.push((ar ? "*تاريخ السفر:* " : "*Travel Date:* ") + date);
  const message = encodeURIComponent(lines.join("\n"));
  return "https://wa.me/+967783030533?text=" + message;
}

const flightSubmitBtn = document.getElementById("flightSubmitBtn");
if(flightSubmitBtn){
  flightSubmitBtn.addEventListener("click", ()=>{
    window.open(buildFlightWhatsAppUrl(), "_blank", "noopener");
  });
}
