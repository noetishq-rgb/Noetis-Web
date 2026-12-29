/* NOETIS craft layer: word reveals, block entrances, cursor, magnetic buttons. No dependencies. */
(function(){
"use strict";
var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("calm");
var root = document.documentElement;
if(!("IntersectionObserver" in window)) return;
root.classList.add("js-rv");

/* Split a heading into masked words, keeping <em> and other inline tags */
function split(el){
  var n = 0;
  (function walk(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(c){
      if(c.nodeType === 3){
        var parts = c.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
        parts.forEach(function(p){
          if(!p) return;
          if(/^\s+$/.test(p)){ frag.appendChild(document.createTextNode(p)); return; }
          var w = document.createElement("span"), i = document.createElement("span");
          w.className = "rv-w"; i.className = "rv-i"; i.style.setProperty("--d", n++); i.textContent = p;
          w.appendChild(i); frag.appendChild(w);
        });
        node.replaceChild(frag, c);
      } else if(c.nodeType === 1 && !/^(BR|SVG|IMG)$/.test(c.tagName)) walk(c);
    });
  })(el);
}

var heads = document.querySelectorAll("main > section:not(.field):not(.intro) h2:not(.sr), .hx-h");
var blocks = document.querySelectorAll(".svcs-lede, .who-l > li, .about-cols > p, .next > li, .ways > *, .letter, .loop-steps > li, .desk-lede, ul.desk-f, .desk-cta, .svcs-list, main > section:not(.field):not(.hx) .kick");
Array.prototype.forEach.call(heads, function(h){ if(h.closest(".svx, .desk-app")) return; split(h); h.classList.add("rv-h"); });
Array.prototype.forEach.call(blocks, function(b, k){
  if(b.closest(".svx")) return; b.classList.add("rv-b");
  var sib = b.parentElement ? Array.prototype.indexOf.call(b.parentElement.children, b) : 0;
  b.style.setProperty("--d0", Math.min(sib, 5)*90 + "ms");
});

var io = new IntersectionObserver(function(es){
  es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("rv-on"); io.unobserve(e.target); } });
}, {rootMargin:"0px 0px -12% 0px", threshold:.01});
document.querySelectorAll(".rv-h, .rv-b").forEach(function(el){ io.observe(el); });

/* Hero: comes in as the eye journey hands over */
var hero = document.querySelector(".hx");
if(hero){
  var hio = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting && e.intersectionRatio > .3){ hero.classList.add("rv-on"); var h = hero.querySelector(".hx-h"); h && h.classList.add("rv-on"); hio.disconnect(); } }); }, {threshold:[0,.3,.5]});
  hio.observe(hero);
  var hh = hero.querySelector(".hx-h"); if(hh) hh.style.setProperty("--d0", "250ms");
}
/* If something is already on screen at load (deep link), show it at once */
requestAnimationFrame(function(){ document.querySelectorAll(".rv-h, .rv-b").forEach(function(el){ var r = el.getBoundingClientRect(); if(r.top < innerHeight && r.bottom > 0) el.classList.add("rv-on"); }); });

if(reduce) return;

/* Cursor (fine pointers only) */
if(matchMedia("(hover:hover) and (pointer:fine)").matches){
  var cx = document.createElement("div"); cx.className = "cx hide"; cx.setAttribute("aria-hidden", "true");
  cx.innerHTML = '<span class="cx-d"></span><span class="cx-l"></span>'; document.body.appendChild(cx);
  var lbl = cx.querySelector(".cx-l"), mx = -99, my = -99, x = -99, y = -99, raf = 0;
  function loop(){ x += (mx - x)*.22; y += (my - y)*.22; cx.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)"; raf = (Math.abs(mx - x) + Math.abs(my - y) > .2) ? requestAnimationFrame(loop) : 0; }
  addEventListener("pointermove", function(e){ mx = e.clientX; my = e.clientY; cx.classList.remove("hide"); if(!raf) raf = requestAnimationFrame(loop); }, {passive:true});
  document.addEventListener("pointerleave", function(){ cx.classList.add("hide"); });
  document.addEventListener("pointerover", function(e){
    var t = e.target, L = t.closest && t.closest("[data-cursor]"), A = t.closest && t.closest("a, button, select, label, [role=button], summary");
    var T = t.closest && t.closest("input:not([type=checkbox]):not([type=radio]), textarea, [contenteditable]");
    cx.classList.toggle("on-lbl", !!L); cx.classList.toggle("on-link", !L && !!A); cx.classList.toggle("on-text", !L && !A && !!T);
    if(L) lbl.textContent = L.getAttribute("data-cursor");
  });
  /* label the moments where a word helps */
  document.querySelectorAll(".svc-h").forEach(function(b){ b.setAttribute("data-cursor", "Open"); });
  document.querySelectorAll(".desk-f button").forEach(function(b){ b.setAttribute("data-cursor", "Look inside"); });

  /* Magnetic primary buttons */
  document.querySelectorAll(".btn, .nav-cta").forEach(function(b){
    b.addEventListener("pointermove", function(e){ var r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width/2)*.18).toFixed(1) + "px," + ((e.clientY - r.top - r.height/2)*.28).toFixed(1) + "px)"; });
    b.addEventListener("pointerleave", function(){ b.style.transform = ""; });
  });
}

/* Footer wordmark rises as the page ends */
var fm = document.querySelector(".foot-mark");
if(fm){
  var fmOn = false;
  new IntersectionObserver(function(es){ fmOn = es[0].isIntersecting; if(fmOn) tick(); }).observe(fm);
  function tick(){ if(!fmOn) return; var r = fm.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight - r.top)/(r.height + 120))); fm.style.transform = "translateY(" + (28 + (1 - p)*40).toFixed(2) + "%)"; requestAnimationFrame(tick); }
}
})();
