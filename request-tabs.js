/* request-tabs.js — Request-form tab switching (transport / visa / flight / car) */
/* ============ request tabs ============ */
document.querySelectorAll(".request-tab").forEach(tab=>{
  tab.addEventListener("click", ()=>{
    document.querySelectorAll(".request-tab").forEach(t=>t.classList.remove("active"));
    document.querySelectorAll(".request-panel").forEach(p=>p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("panel-"+tab.dataset.tab).classList.add("active");
  });
});
