/* visual-effects.js — Ambient background, cursor-follow glow, splash/loading screen (Phase 16) */
/* ============ Phase 16 — premium visual effects ============ */
(function(){

  /* ---- loading experience: logo reveal splash ---- */
  const splash = document.getElementById("splash");
  const dismissSplash = ()=>{ splash.classList.add("done"); setTimeout(()=>splash.remove(), 700); };
  if(reduceMotion){ dismissSplash(); }
  else{ window.addEventListener("load", ()=> setTimeout(dismissSplash, 550)); setTimeout(dismissSplash, 2200); }

  if(reduceMotion) return; // skip cursor-follow / tilt / magnetic effects entirely

  /* ---- cursor-follow ambient glow (rAF-throttled) ---- */
  const glow = document.getElementById("cursorGlow");
  let mx = window.innerWidth/2, my = window.innerHeight/2, glowQueued = false;
  window.addEventListener("mousemove", (e)=>{
    mx = e.clientX; my = e.clientY;
    glow.classList.add("active");
    if(!glowQueued){
      glowQueued = true;
      requestAnimationFrame(()=>{
        document.documentElement.style.setProperty("--mx", mx + "px");
        document.documentElement.style.setProperty("--my", my + "px");
        glowQueued = false;
      });
    }
  }, { passive:true });
  window.addEventListener("mouseleave", ()=> glow.classList.remove("active"));

  /* ---- glass card reflection + subtle tilt ---- */
  const tiltCards = document.querySelectorAll(".bento-card, .svc-card, .svc-featured, .offer-card, .mr-card, .testi-card, .why-card");
  tiltCards.forEach(card=>{
    let raf = null;
    card.addEventListener("mousemove", (e)=>{
      if(raf) return;
      raf = requestAnimationFrame(()=>{
        const r = card.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 100;
        const py = ((e.clientY - r.top) / r.height) * 100;
        card.style.setProperty("--lx", px + "%");
        card.style.setProperty("--ly", py + "%");
        raf = null;
      });
    }, { passive:true });
  });

  /* ---- magnetic buttons ---- */
  document.querySelectorAll(".btn, .icon-toggle").forEach(btn=>{
    let raf = null;
    btn.addEventListener("mousemove", (e)=>{
      if(raf) return;
      raf = requestAnimationFrame(()=>{
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width/2) * 0.22;
        const y = (e.clientY - r.top - r.height/2) * 0.22;
        btn.style.transform = `translate(${x}px, ${y}px)`;
        raf = null;
      });
    }, { passive:true });
    btn.addEventListener("mouseleave", ()=>{ btn.style.transform = ""; });
  });

  /* ---- button ripple ---- */
  document.querySelectorAll(".btn").forEach(btn=>{
    btn.addEventListener("click", function(e){
      const r = this.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 1.4;
      const ripple = document.createElement("span");
      ripple.className = "btn-ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = (e.clientX - r.left - size/2) + "px";
      ripple.style.top = (e.clientY - r.top - size/2) + "px";
      this.appendChild(ripple);
      ripple.addEventListener("animationend", ()=> ripple.remove());
    });
  });

})();

/* =========================================================
