/* NOETIS homepage, editorial edition. Shared core (eyes, header, menu, rise-in)
   comes from site.js as window.NOETIS. */
(function(){
"use strict";
var N = window.NOETIS; if(!N) return;
var $ = N.$, calm = N.calm, clamp = N.clamp;

/* ---------- Opening: type rises, the plate opens, then the eye ---------- */
var heroEye = N.makeEye($("heroEye"), {stroke:4.6});
var oEye = N.makeEye($("oEye"), {stroke:5.2, open:true});
requestAnimationFrame(function(){ document.body.classList.add("ready"); });
setTimeout(function(){ N.openSlow(heroEye, function(){ heroEye.blinks = true; }); }, calm ? 0 : 1300);
oEye.blinks = true;

/* ---------- Pillars: the letters of the name ---------- */
var PIL = [
  ["Network","Brands grow through people, not past them.",
    '<path class="d" d="M20 30 L60 18 L100 40 L80 92 L34 86 Z M60 18 L60 60 L100 40 M60 60 L34 86 M60 60 L80 92"/><circle class="acc" cx="60" cy="60" r="4"/><circle cx="20" cy="30" r="3"/><circle cx="60" cy="18" r="3"/><circle cx="100" cy="40" r="3"/><circle cx="80" cy="92" r="3"/><circle cx="34" cy="86" r="3"/>'],
  ["Engagement","Attention is rented. Engagement is earned.",
    '<circle class="d" cx="60" cy="60" r="50"/><circle class="d" cx="60" cy="60" r="33"/><circle class="d" cx="60" cy="60" r="17"/><circle class="acc" cx="60" cy="60" r="4"/>'],
  ["Trust","Consistency turns attention into belief.",
    '<path class="d" d="M14 14 H44 V44 H14 Z M45 14 H75 V44 H45 Z M76 14 H106 V44 H76 Z M14 45 H44 V75 H14 Z M45 45 H75 V75 H45 Z M76 45 H106 V75 H76 Z M14 76 H44 V106 H14 Z M45 76 H75 V106 H45 Z"/><rect class="acc" x="80" y="80" width="22" height="22"/>'],
  ["Intelligence","Know what’s worth making before you make it.",
    '<path class="d" d="M10 24 H110 M10 44 H110 M10 64 H110 M10 84 H110 M10 104 H110"/><circle class="d" cx="66" cy="62" r="26" style="fill:#050505"/><circle class="acc" cx="66" cy="62" r="4"/>'],
  ["Storytelling","People forget features. They remember stories.",
    '<path class="d" d="M10 96 C40 96 34 30 62 30 C88 30 82 78 110 24"/><circle class="acc" cx="110" cy="24" r="4.5"/>']
];
var pil = $("pillars"), letters = Array.prototype.slice.call(document.querySelectorAll(".letters [data-p]"));
var pilName = $("pilName"), pilLine = $("pilLine"), pilMark = $("pilMark"), pilN = $("pilN"), pIdx = -1, swapT = null;
function setPillar(i){
  if(i === pIdx) return; pIdx = i;
  letters.forEach(function(l){ l.classList.toggle("on", +l.dataset.p === i); });
  pilN.textContent = i+1; pilMark.innerHTML = PIL[i][2];
  pilName.classList.add("swap"); pilLine.classList.add("swap"); clearTimeout(swapT);
  swapT = setTimeout(function(){ pilName.textContent = PIL[i][0]; pilLine.textContent = PIL[i][1]; pilName.classList.remove("swap"); pilLine.classList.remove("swap"); }, calm ? 0 : 320);
}
function progress(el){ var r = el.getBoundingClientRect(), h = el.offsetHeight - innerHeight; return h > 0 ? clamp(-r.top/h, 0, 1) : 0; }

/* ---------- Services: a small plate peeks beside the cursor ---------- */
var PEEK = {
  strategy:'<svg viewBox="0 0 200 250"><path d="M20 125 H180 M100 30 V220"/><g opacity=".45"><circle cx="56" cy="168" r="5"/><circle cx="70" cy="180" r="5"/><circle cx="48" cy="186" r="5"/><circle cx="64" cy="160" r="5"/></g><circle class="acc" cx="146" cy="72" r="7"/><circle cx="146" cy="72" r="18"/></svg><span class="lbl">Position</span>',
  films:'<svg viewBox="0 0 200 250"><rect x="20" y="70" width="160" height="90"/><path d="M40 140 L70 112 L90 128 L120 98 L160 140"/><circle cx="140" cy="96" r="10"/><path d="M20 182 H180"/><path class="acc" d="M20 182 H96"/></svg><span class="lbl">00:24 / 01:00</span>',
  ugc:'<svg viewBox="0 0 200 250"><circle class="acc" cx="100" cy="125" r="6"/><g><circle cx="52" cy="80" r="9"/><circle cx="150" cy="86" r="9"/><circle cx="60" cy="176" r="9"/><circle cx="144" cy="172" r="9"/><path d="M100 125 L52 80 M100 125 L150 86 M100 125 L60 176 M100 125 L144 172" stroke-dasharray="3 5"/></g><g opacity=".5"><circle cx="30" cy="60" r="2"/><circle cx="40" cy="44" r="2"/><circle cx="170" cy="62" r="2"/><circle cx="176" cy="96" r="2"/><circle cx="40" cy="200" r="2"/><circle cx="76" cy="206" r="2"/><circle cx="168" cy="196" r="2"/><circle cx="130" cy="206" r="2"/></g></svg><span class="lbl">Brand · creators · people</span>',
  social:'<svg viewBox="0 0 200 250"><g><rect x="34" y="52" width="36" height="44"/><rect x="82" y="52" width="36" height="44"/><rect x="130" y="52" width="36" height="44"/><rect x="34" y="104" width="36" height="44"/><rect x="82" y="104" width="36" height="44" class="acc"/><rect x="130" y="104" width="36" height="44"/><rect x="34" y="156" width="36" height="44"/><rect x="82" y="156" width="36" height="44"/><rect x="130" y="156" width="36" height="44"/></g></svg><span class="lbl">One system</span>',
  intelligence:'<svg viewBox="0 0 200 250"><path d="M24 70 H176 M24 96 H176 M24 122 H176 M24 148 H176 M24 174 H176"/><circle cx="112" cy="122" r="36" style="fill:#F6E7C1"/><circle class="acc" cx="112" cy="122" r="5"/></svg><span class="lbl">Five lenses</span>'
};
var peek = $("peek"), index = $("index");
if(N.fine && !calm){
  var px = 0, py = 0, tx = 0, ty = 0, on = false;
  index.addEventListener("pointerover", function(ev){ var a = ev.target.closest("a[data-m]"); if(!a) return; peek.innerHTML = PEEK[a.dataset.m]; peek.classList.add("on"); on = true; });
  index.addEventListener("pointerleave", function(){ peek.classList.remove("on"); on = false; });
  addEventListener("pointermove", function(ev){ tx = innerWidth*.64; ty = ev.clientY; }, {passive:true});
  (function loop(){ px += (tx-px)*.14; py += (ty-py)*.14; if(on) peek.style.left = px.toFixed(1)+"px", peek.style.top = py.toFixed(1)+"px"; requestAnimationFrame(loop); })();
}

/* ---------- Approach: a dot travels the loop ---------- */
var loopEl = $("loop"), loopDot = $("loopDot"), loopFill = $("loopFill"), words = Array.prototype.slice.call(document.querySelectorAll(".loop-words li"));
function placeDot(p){
  loopDot.style.left = (p*100).toFixed(2)+"%"; loopFill.style.width = (p*100).toFixed(2)+"%";
  var w = Math.min(3, Math.floor(p*4)); words.forEach(function(li, k){ li.classList.toggle("on", k === w); });
}

/* ---------- Scroll ---------- */
function onScroll(){
  setPillar(Math.min(4, Math.floor(progress(pil)*5)));
  var r = loopEl.getBoundingClientRect(), p = clamp((innerHeight*.85 - r.top)/(innerHeight*.85 + r.height*.2), 0, 1);
  placeDot(p*.999);
}
var ticking = false;
addEventListener("scroll", function(){ if(!ticking){ ticking = true; requestAnimationFrame(function(){ ticking = false; onScroll(); }); } }, {passive:true});
addEventListener("resize", onScroll);
onScroll();

/* ---------- Enquiry: a letter, sent from the visitor's own email ---------- */
var form = $("form"), err = $("err");
try{ var want = new URLSearchParams(location.search).get("service"), MAP = {strategy:"Brand Strategy", films:"Launch Films", ugc:"UGC Campaigns", social:"Social & Content", intelligence:"Brand Intelligence"}; if(MAP[want]) $("f-svc").value = MAP[want]; }catch(e){}
/* the select is as wide as the words it shows */
var sel = $("f-svc"), meas = document.createElement("span"); meas.style.cssText = "position:fixed;left:0;top:0;visibility:hidden;white-space:pre;font-style:italic;pointer-events:none;contain:layout"; document.body.appendChild(meas);
function fitSel(){ meas.style.font = getComputedStyle(sel).font; meas.textContent = sel.options[sel.selectedIndex].text; sel.style.width = Math.min(sel.parentNode.parentNode.clientWidth, meas.offsetWidth + 34)+"px"; meas.textContent = ""; }
sel.addEventListener("change", fitSel); addEventListener("resize", fitSel); if(document.fonts) document.fonts.ready.then(fitSel); fitSel();
/* inline fields grow with what is typed */
Array.prototype.forEach.call(form.querySelectorAll(".letter p input"), function(i){ var base = +i.getAttribute("size"); function fit(){ i.size = Math.max(base, i.value.length + 1); } i.addEventListener("input", fit); });
form.addEventListener("submit", function(ev){
  ev.preventDefault();
  var f = { name:$("f-name"), company:$("f-company"), email:$("f-email") }, bad = [];
  Object.keys(f).forEach(function(k){ var v = f[k].value.trim(), ok = k === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : v.length > 1; f[k].classList.toggle("bad", !ok); if(!ok) bad.push(f[k]); });
  if(bad.length){ err.textContent = "Please fill in the underlined gaps."; bad[0].focus(); return; }
  err.textContent = "";
  var svc = $("f-svc").value, notes = $("f-notes").value.trim();
  var body = "Hello, I’m "+f.name.value.trim()+" from "+f.company.value.trim()+".\nWe need help with: "+svc+".\nReach me at "+f.email.value.trim()+"."+(notes ? "\n\n"+notes : "");
  location.href = "mailto:hello@noetis.in?subject="+encodeURIComponent("Discovery call: "+f.company.value.trim())+"&body="+encodeURIComponent(body);
  $("sent").hidden = false;
});

/* ---------- Motion toggle ---------- */
var mb = $("motionBtn"); mb.textContent = calm ? "Turn motion on" : "Reduce motion";
mb.addEventListener("click", function(){ N.store.set("noetis-calm", calm ? "0" : "1"); location.reload(); });
})();
