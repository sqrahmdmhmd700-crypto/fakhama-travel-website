/* car-form.js — Car-rental request form WhatsApp message builder */
/* ============ car rental form: build WhatsApp message ============ */
function buildCarWhatsAppUrl(){
  const sel = id => (document.getElementById(id)?.options[document.getElementById(id)?.selectedIndex]?.text || "").trim();
  const val = id => (document.getElementById(id)?.value || "").trim();
  const ar = currentLang === "ar";
  const DIVIDER = "――――――――――――――――――――";
  const lines = [];
  lines.push(ar ? "*🚗 طلب تأجير سيارة*" : "*🚗 Car Rental Request*");
  lines.push(DIVIDER);
  const pickupCity = sel("carPickupCity");
  const destCity = sel("carDestCity");
  const pickupDate = val("carPickupDate");
  const returnDate = val("carReturnDate");
  const vehicle = sel("carVehicle");
  const pax = val("carPassengers");
  if(pickupCity) lines.push((ar ? "*مدينة الاستلام:* " : "*Pickup City:* ") + pickupCity);
  if(destCity) lines.push((ar ? "*مدينة الوجهة:* " : "*Destination City:* ") + destCity);
  if(pickupDate) lines.push((ar ? "*تاريخ الاستلام:* " : "*Pickup Date:* ") + pickupDate);
  if(returnDate) lines.push((ar ? "*تاريخ التسليم:* " : "*Return Date:* ") + returnDate);
  if(vehicle) lines.push((ar ? "*نوع المركبة:* " : "*Vehicle Type:* ") + vehicle);
  if(pax) lines.push((ar ? "*عدد الركاب:* " : "*Passengers:* ") + pax);
  const message = encodeURIComponent(lines.join("\n"));
  return "https://wa.me/+967783030533?text=" + message;
}

const carSubmitBtn = document.getElementById("carSubmitBtn");
if(carSubmitBtn){
  carSubmitBtn.addEventListener("click", ()=>{
    window.open(buildCarWhatsAppUrl(), "_blank", "noopener");
  });
}

/* ============ request submit demo feedback ============ */
document.querySelectorAll(".request-submit").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    const original = btn.textContent;
    btn.textContent = currentLang === "ar" ? "تم الإرسال ✓" : "Sent ✓";
    btn.style.opacity = ".75";
    setTimeout(()=>{ btn.textContent = original; btn.style.opacity = "1"; }, 2200);
  });
});
