/* countdown.js — Promo countdown timer */
/* ============ countdown timer ============ */
const target = new Date();
target.setDate(target.getDate() + 6);
target.setHours(target.getHours() + 14);
function tickCountdown(){
  const diff = Math.max(0, target - new Date());
  const d = Math.floor(diff/86400000);
  const h = Math.floor((diff%86400000)/3600000);
  const m = Math.floor((diff%3600000)/60000);
  const s = Math.floor((diff%60000)/1000);
  document.getElementById("cd-d").textContent = String(d).padStart(2,"0");
  document.getElementById("cd-h").textContent = String(h).padStart(2,"0");
  document.getElementById("cd-m").textContent = String(m).padStart(2,"0");
  document.getElementById("cd-s").textContent = String(s).padStart(2,"0");
}
tickCountdown();
setInterval(tickCountdown, 1000);
