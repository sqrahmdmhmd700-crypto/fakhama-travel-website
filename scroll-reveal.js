/* scroll-reveal.js — Scroll-triggered reveal animations (IntersectionObserver) */
/* ============ scroll reveal (with stagger) ============ */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".bento, #svcGrid, .why-grid, .offers-grid, .mr-scroll, .testi-grid, .footer-grid").forEach(group=>{
  Array.from(group.children).forEach((child, i)=>{
    if(child.classList && child.classList.contains("reveal")){
      child.style.setProperty("--reveal-delay", Math.min(i * 0.08, 0.42) + "s");
    }
  });
});

const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
},{threshold:0.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
