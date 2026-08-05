/* nav-drawer.js — Mobile navigation drawer open/close */
/* ============ mobile navigation drawer ============ */
(function(){
  const btn = document.getElementById("mobileMenuBtn");
  const overlay = document.getElementById("mobileDrawerOverlay");
  const closeBtn = document.getElementById("mobileDrawerClose");
  function openDrawer(){
    overlay.classList.add("open");
    document.body.classList.add("drawer-open");
    btn.setAttribute("aria-expanded","true");
  }
  function closeDrawer(){
    overlay.classList.remove("open");
    document.body.classList.remove("drawer-open");
    btn.setAttribute("aria-expanded","false");
  }
  btn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeDrawer(); });
  overlay.querySelectorAll("nav a, .btn").forEach(a=> a.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", (e)=>{ if(e.key === "Escape" && overlay.classList.contains("open")) closeDrawer(); });
})();
