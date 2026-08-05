/* language-toggle.js — Language toggle button wiring */
let currentLang = "ar";
document.getElementById("langToggle").addEventListener("click", ()=>{
  currentLang = currentLang === "ar" ? "en" : "ar";
  applyLang(currentLang);
  if(typeof renderMultiVisitorFields === "function") renderMultiVisitorFields();
});
