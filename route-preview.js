/* route-preview.js — Live animated route preview (typewriter effect) */
/* ============ live route preview — typewriter effect ============ */
(function(){
  function typeLoop(el){
    const words = (el.dataset.words||"").split(",").map(w=>w.trim()).filter(Boolean);
    if(!words.length) return;
    let wi = 0, ci = 0, deleting = false;
    function tick(){
      const word = words[wi];
      ci += deleting ? -1 : 1;
      el.textContent = word.slice(0, ci);
      let delay = deleting ? 35 : 65;
      if(!deleting && ci === word.length){ delay = 1400; deleting = true; }
      else if(deleting && ci === 0){ deleting = false; wi = (wi+1) % words.length; delay = 300; }
      setTimeout(tick, delay);
    }
    tick();
  }
  document.querySelectorAll(".rp-type").forEach(typeLoop);
})();
