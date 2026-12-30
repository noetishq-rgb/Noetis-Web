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
document.querySelectorAll(".rv-h, .rv-b").forEach(function(el){ if(!el.closest(".hx")) io.observe(el); });

var hh = document.querySelector(".hx-h"), hxEl = document.querySelector(".hx"); if(hh) hh.style.setProperty("--d0", "150ms");
setTimeout(function(){ hxEl && hxEl.classList.add("hx-in"); hh && hh.classList.add("rv-on"); }, 120);
/* If something is already on screen at load (deep link), show it at once */
requestAnimationFrame(function(){ document.querySelectorAll(".rv-h, .rv-b").forEach(function(el){ if(el.closest(".hx")) return; var r = el.getBoundingClientRect(); if(r.top < innerHeight && r.bottom > 0) el.classList.add("rv-on"); }); });

if(reduce) return;

/* Cursor (fine pointers only) */
if(matchMedia("(hover:hover) and (pointer:fine)").matches){
  /* The cursor is a small NOETIS eye. It flies after the pointer, leans into its motion, looks where it is heading,
     blinks now and then, opens wide when it notices something you can click, and dozes off when you stop. */
  var cx = document.createElement("div"); cx.className = "cx hide"; cx.setAttribute("aria-hidden", "true");
  cx.innerHTML = '<span class="cx-dot"></span><span class="cx-eye"><svg viewBox="-24 -24 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
    '<defs><clipPath id="cxClip"><path class="cx-clip"/></clipPath></defs>' +
    '<g clip-path="url(#cxClip)"><rect x="-24" y="-24" width="48" height="48" fill="#F6E7C1"/><g class="cx-iris"><circle r="6.6" fill="#050505"/><circle cx="2.3" cy="-2.4" r="1.9" fill="#F6E7C1"/><circle cx="-2.2" cy="2.2" r=".8" fill="#F6E7C1"/></g></g>' +
    '<path class="cx-up" stroke="#F6E7C1" stroke-width="2.2"/><path class="cx-lo" stroke="#F6E7C1" stroke-width="2"/><path class="cx-lash" stroke="#F6E7C1" stroke-width="2"/></svg></span><span class="cx-l"></span>';
  document.body.appendChild(cx); document.documentElement.classList.add("cx-on");
  var lbl = cx.querySelector(".cx-l"), eyeW = cx.querySelector(".cx-eye"), dot = cx.querySelector(".cx-dot");
  var clip = cx.querySelector(".cx-clip"), up = cx.querySelector(".cx-up"), lo = cx.querySelector(".cx-lo"), lash = cx.querySelector(".cx-lash"), iris = cx.querySelector(".cx-iris");
  var mx = -99, my = -99, x = -99, y = -99, vx = 0, vy = 0, tilt = 0, open = 0, openT = 1, sc = 1, scT = 1, lookX = 0, lookY = 0;
  var lastMove = performance.now(), nextBlink = performance.now() + 2500, blinkT = -1, hover = false, raf = 0, last = 0;
  function q(t, a, b, c){ var m = 1 - t; return m*m*a + 2*m*t*b + t*t*c; }
  function shape(o){
    var hw = 16, lc = 9, uc = lc + (-24 - lc)*o;          // closed: upper lid lies on the lower lid (the logo's resting eye)
    up.setAttribute("d", "M" + -hw + " 0 Q0 " + uc.toFixed(2) + " " + hw + " 0");
    lo.setAttribute("d", "M" + -hw + " 0 Q0 " + lc + " " + hw + " 0"); lo.style.opacity = Math.min(1, o*3).toFixed(2);
    clip.setAttribute("d", "M" + -hw + " 0 Q0 " + uc.toFixed(2) + " " + hw + " 0 Q0 " + lc + " " + -hw + " 0Z");
    var d = "";
    [.3, .5, .7].forEach(function(t){
      var px = q(t, -hw, 0, hw), py = q(t, 0, uc, 0), dx = (t - .5)*1.3, dy = o > .5 ? -1 : 1, L = 5;
      d += "M" + px.toFixed(2) + " " + py.toFixed(2) + " L" + (px + dx*L*.8).toFixed(2) + " " + (py + dy*L).toFixed(2) + " ";
    });
    lash.setAttribute("d", d);
  }
  function frame(now){
    var dt = Math.min(.05, (now - (last || now))/1000); last = now;
    var k = 1 - Math.exp(-dt*11), tx = mx + 22, ty = my + 20, nx = x + (tx - x)*k, ny = y + (ty - y)*k;
    vx += ((nx - x)/Math.max(dt, .001) - vx)*.2; vy += ((ny - y)/Math.max(dt, .001) - vy)*.2; x = nx; y = ny;
    tilt += (Math.max(-28, Math.min(28, vx*.03)) - tilt)*.15;
    /* look where it's heading, or at you when still */
    var sp = Math.hypot(vx, vy), lx = sp > 30 ? vx/sp : 0, ly = sp > 30 ? vy/sp : 0;
    lookX += (lx*4.2 - lookX)*.18; lookY += (ly*2.4 - lookY)*.18;
    /* doze after 5s still; blink every few seconds; wide open when it notices a link */
    var idle = now - lastMove > 5000;
    openT = idle ? 0 : hover ? 1 : .82;
    if(!idle && now > nextBlink){ blinkT = now; nextBlink = now + 2600 + Math.random()*3800; }
    var b = blinkT > 0 ? (now - blinkT)/220 : 2, blink = b < 1 ? Math.sin(b*Math.PI) : 0;
    open += (openT - open)*(idle ? .04 : .2);
    var o = Math.max(0, open*(1 - blink));
    shape(o);
    iris.setAttribute("transform", "translate(" + lookX.toFixed(2) + " " + (lookY + 1.2).toFixed(2) + ") scale(" + (hover ? .86 : 1) + ")");
    sc += (scT - sc)*.18;
    dot.style.transform = "translate3d(" + mx.toFixed(1) + "px," + my.toFixed(1) + "px,0)";
    eyeW.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) rotate(" + tilt.toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")";
    lbl.style.transform = "translate3d(" + x.toFixed(1) + "px," + (y + 30*sc).toFixed(1) + "px,0)";
    raf = requestAnimationFrame(frame);
  }
  addEventListener("pointermove", function(e){ mx = e.clientX; my = e.clientY; lastMove = performance.now(); if(x < -50){ x = mx; y = my; } cx.classList.remove("hide"); if(!raf) raf = requestAnimationFrame(frame); }, {passive:true});
  document.addEventListener("pointerleave", function(){ cx.classList.add("hide"); });
  document.addEventListener("visibilitychange", function(){ if(document.hidden && raf){ cancelAnimationFrame(raf); raf = 0; last = 0; } });
  addEventListener("pointerdown", function(){ blinkT = performance.now(); });
  document.addEventListener("pointerover", function(e){
    var t = e.target, L = t.closest && t.closest("[data-cursor]"), A = t.closest && t.closest("a, button, select, label, [role=button], summary");
    var T = t.closest && t.closest("input:not([type=checkbox]):not([type=radio]), textarea, select, [contenteditable]");
    hover = !!(L || A); scT = T ? 0 : L ? 1.45 : A ? 1.3 : 1;
    cx.classList.toggle("on-lbl", !!L); cx.classList.toggle("on-link", !L && !!A); cx.classList.toggle("on-text", !!T);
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
