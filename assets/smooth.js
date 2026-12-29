/* NOETIS smooth scroll: mouse-wheel steps become one continuous glide.
   Touch, keyboard, scrollbar and links keep the browser's own scrolling.
   Off with reduced motion and inside scrolling panels (service view, menu). */
(function(){
"use strict";
var root = document.documentElement;
if(root.classList.contains("calm") || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer:fine)").matches) return;
var cur = scrollY, target = scrollY, raf = 0, last = 0, ours = false;
function max(){ return root.scrollHeight - innerHeight; }
function step(now){
  var dt = Math.min(.05, (now - (last || now))/1000) || .016; last = now;
  cur += (target - cur)*(1 - Math.exp(-dt*9));
  if(Math.abs(target - cur) < .4){ cur = target; raf = 0; last = 0; }
  ours = true; scrollTo({top: cur, behavior: "instant"});
  if(raf) raf = requestAnimationFrame(step);
}
addEventListener("wheel", function(e){
  if(e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  if(e.target.closest && e.target.closest(".svx, .menu, textarea, select, .app-main")) return;
  if(document.body.style.overflow === "hidden") return;
  e.preventDefault();
  var d = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
  if(!raf){ cur = scrollY; target = scrollY; }
  target = Math.max(0, Math.min(max(), target + d));
  if(!raf){ raf = requestAnimationFrame(step); }
}, {passive:false});
/* any other scroll (links, keys, scrollbar) takes over: follow it */
addEventListener("scroll", function(){ if(ours){ ours = false; return; } if(!raf){ cur = target = scrollY; } }, {passive:true});
addEventListener("keydown", function(){ if(raf){ cancelAnimationFrame(raf); raf = 0; last = 0; cur = target = scrollY; } });
document.addEventListener("click", function(e){ if(raf && e.target.closest && e.target.closest("a[href^='#'], .brand")){ cancelAnimationFrame(raf); raf = 0; last = 0; } }, true);
})();
