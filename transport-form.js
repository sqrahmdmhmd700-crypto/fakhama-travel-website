/* transport-form.js — Ground-transport request form WhatsApp message builder */
/* ============ transport form: build WhatsApp message ============ */
function buildTransportWhatsAppUrl(){
  const sel = id => (document.getElementById(id)?.options[document.getElementById(id)?.selectedIndex]?.text || "").trim();
  const val = id => (document.getElementById(id)?.value || "").trim();
  const ar = currentLang === "ar";
  const DIVIDER = "――――――――――――――――――――";
  const lines = [];
  lines.push(ar ? "*🚐 طلب نقل بري*" : "*🚐 Ground Transport Request*");
  lines.push(DIVIDER);
  const from = sel("groundFrom");
  const to = sel("groundTo");
  const date = val("groundDate");
  const pax = val("groundPassengers");
  if(from) lines.push((ar ? "*من:* " : "*From:* ") + from);
  if(to) lines.push((ar ? "*إلى:* " : "*To:* ") + to);
  if(date) lines.push((ar ? "*التاريخ:* " : "*Date:* ") + date);
  if(pax) lines.push((ar ? "*عدد الركاب:* " : "*Passengers:* ") + pax);
  const message = encodeURIComponent(lines.join("\n"));
  return "https://wa.me/+967783030533?text=" + message;
}

const transportSubmitBtn = document.getElementById("transportSubmitBtn");
if(transportSubmitBtn){
  transportSubmitBtn.addEventListener("click", ()=>{
    window.open(buildTransportWhatsAppUrl(), "_blank", "noopener");
  });
}
