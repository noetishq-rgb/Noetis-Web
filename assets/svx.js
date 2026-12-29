/* NOETIS service experience: each service opens full screen and walks
   through how it works, chapter by chapter. The visual on the left is a
   pixel field that redraws itself into a new picture for every chapter. */
(function(){
"use strict";
var root = document.getElementById("svx"); if(!root) return;
var calm = document.documentElement.classList.contains("calm") || matchMedia("(prefers-reduced-motion: reduce)").matches;
var $ = function(id){ return document.getElementById(id); };

/* ---------- Content ---------- */
var S = [
 {id:"strategy", name:"Brand Strategy", cta:"Discuss your brand", sel:"Brand Strategy",
  ch:[["Understand","Start with the business, not the logo.","We learn your goals, your customers, your limits and what has already been tried, so the strategy fits the company you actually run.","eye"],
      ["Investigate","Read the category like an outsider.","Competitors, audience conversations and the gaps between them. We look for what everyone in your space says, and what nobody does.","lens"],
      ["Position","Find the place only you can own.","One clear position: who it’s for, why it matters and why you. Everything else is built on it.","target"],
      ["Express","Give it a voice people remember.","Narrative, messaging, tone of voice and identity direction, so the brand sounds and looks like itself everywhere.","bubble"]],
  gets:["Positioning and brand narrative","Audience and competitor landscape","Tone of voice and messaging framework","Identity direction"]},
 {id:"films", name:"Launch Films", cta:"Discuss your launch", sel:"Launch Films",
  ch:[["Find the difference","Every launch needs one reason to care.","We pick apart what your product does and find the single angle the whole film can stand on.","spark"],
      ["Build the idea","One concept for the whole launch.","An idea big enough for the film, the cut-downs and the posts around it, so the launch feels like one moment.","bulb"],
      ["Write and board","Every shot agreed before we roll.","Script and storyboard, approved by you, so the shoot day holds no surprises.","frames"],
      ["Shoot and release","A launch film, and a plan for where it lands.","The hero film, cut-downs for each platform and a release plan, so people actually see it. Shot on camera or made from scratch.","camera"]],
  gets:["Launch concept and script","Storyboard and creative direction","Hero launch film","Platform cut-downs and release plan"]},
 {id:"ugc", name:"UGC Campaigns", cta:"Plan a campaign", sel:"UGC Campaigns",
  ch:[["Map trust","Find the voices your audience already believes.","We map the creators and customers your audience listens to, not just the ones with the biggest numbers.","people"],
      ["Shape the idea","Give people something worth joining.","A campaign idea creators want to make, and audiences want to be part of.","heart"],
      ["Brief creators","A fixed message, in their own voice.","Clear briefs, coordination and production, so every piece stays on message without sounding scripted.","phone"],
      ["Launch and learn","One campaign, read closely.","We publish to a plan, then review what earned attention, so the next campaign starts smarter.","bars"]],
  gets:["Campaign concept and strategy","Creator shortlist with reasoning","Briefs, coordination and production","Publishing plan and campaign review"]},
 {id:"social", name:"Social & Content", cta:"Build your presence", sel:"Social & Content Strategy",
  ch:[["Audit","See what’s working, and what’s noise.","A clear read of your channels: what people respond to, what they scroll past, and why.","audit"],
      ["Choose pillars","Own a few things, not everything.","The handful of themes you’ll be known for, and the role each channel plays.","pillars"],
      ["Design formats","Recognisable before they see the logo.","Repeatable formats, voice and creative direction, so your posts feel like yours at a glance.","feed"],
      ["Run and review","A calendar that gets sharper every month.","Monthly calendars and reviews that keep the content consistent, and learning.","calendar"]],
  gets:["Social audit","Content pillars and channel roles","Formats, voice and creative direction","Monthly calendars and reviews"]}
];

/* ---------- Pictures, drawn small and read back as pixels ---------- */
var GW = 30, GH = 40, PX = 6, off = document.createElement("canvas"); off.width = GW*PX; off.height = GH*PX;
var o = off.getContext("2d");
var W = GW*PX, H = GH*PX;
function ring(x,y,r,w){ o.lineWidth = w; o.beginPath(); o.arc(x,y,r,0,7); o.stroke(); }
function dot(x,y,r){ o.beginPath(); o.arc(x,y,r,0,7); o.fill(); }
function rr(x,y,w,h,r,fill){ o.beginPath(); o.roundRect ? o.roundRect(x,y,w,h,r) : o.rect(x,y,w,h); fill ? o.fill() : o.stroke(); }
var PICS = {
  eye:function(){ o.lineWidth = 14; o.beginPath(); o.moveTo(18,120); o.quadraticCurveTo(90,40,162,120); o.quadraticCurveTo(90,196,18,120); o.stroke(); dot(90,120,26); },
  lens:function(){ ring(78,96,46,14); o.lineWidth = 20; o.beginPath(); o.moveTo(112,132); o.lineTo(156,196); o.stroke(); },
  target:function(){ ring(90,120,72,10); ring(90,120,44,10); dot(90,120,18); },
  bubble:function(){ rr(18,48,144,104,22,true); o.beginPath(); o.moveTo(50,148); o.lineTo(44,196); o.lineTo(92,148); o.fill(); o.globalCompositeOperation = "destination-out"; dot(56,100,9); dot(90,100,9); dot(124,100,9); o.globalCompositeOperation = "source-over"; },
  spark:function(){ for(var y=0;y<5;y++) for(var x=0;x<4;x++) if(!(x===2&&y===2)) dot(30+x*40,40+y*40,5); rr(98,98,44,44,6,true); },
  bulb:function(){ dot(90,90,50); rr(66,130,48,36,4,true); rr(70,172,40,10,3,true); rr(78,188,24,10,3,true); },
  frames:function(){ o.lineWidth = 10; rr(24,20,132,58,6); rr(24,92,132,58,6); rr(24,164,132,58,6); o.beginPath(); o.moveTo(60,30); o.lineTo(60,68); o.stroke(); },
  camera:function(){ rr(16,80,124,92,12,true); o.beginPath(); o.moveTo(140,104); o.lineTo(172,84); o.lineTo(172,168); o.lineTo(140,148); o.fill(); ring(52,58,22,10); ring(106,58,22,10); o.globalCompositeOperation = "destination-out"; dot(78,126,22); o.globalCompositeOperation = "source-over"; dot(78,126,10); },
  people:function(){ [[46,92],[134,92],[90,70]].forEach(function(p, k){ dot(p[0],p[1],k===2?24:19); o.beginPath(); o.ellipse(p[0],p[1]+(k===2?74:64),k===2?40:32,k===2?36:30,0,Math.PI,0); o.fill(); }); },
  heart:function(){ o.beginPath(); o.moveTo(90,196); o.bezierCurveTo(-40,110,30,20,90,78); o.bezierCurveTo(150,20,220,110,90,196); o.fill(); },
  phone:function(){ rr(42,12,96,216,16,true); o.globalCompositeOperation = "destination-out"; rr(52,34,76,160,6,true); o.globalCompositeOperation = "source-over"; o.beginPath(); o.moveTo(78,90); o.lineTo(108,114); o.lineTo(78,138); o.fill(); },
  bars:function(){ [[20,170],[62,130],[104,92],[146,40]].forEach(function(b){ rr(b[0],b[1],28,214-b[1],4,true); }); },
  audit:function(){ for(var y=0;y<4;y++) for(var x=0;x<3;x++){ if((x+y*3)%4===1) { o.lineWidth = 5; rr(18+x*52,24+y*50,40,40,4); } else rr(18+x*52,24+y*50,40,40,4,true); } },
  pillars:function(){ rr(14,26,152,16,3,true); [26,76,126].forEach(function(x){ rr(x,52,28,140,3,true); }); rr(14,200,152,16,3,true); },
  feed:function(){ rr(34,10,112,220,16,true); o.globalCompositeOperation = "destination-out"; for(var y=0;y<3;y++) for(var x=0;x<3;x++) rr(44+x*32+2,40+y*32+2,28,28,2,true); o.globalCompositeOperation = "source-over"; dot(90,40+3*32+40,16); },
  calendar:function(){ rr(14,36,152,180,12,true); o.globalCompositeOperation = "destination-out"; for(var y=0;y<4;y++) for(var x=0;x<5;x++) rr(24+x*28,84+y*30,20,20,3,true); o.globalCompositeOperation = "source-over"; rr(40,16,12,40,4,true); rr(128,16,12,40,4,true); },
  noetis:function(){ ring(90,120,74,12); o.lineWidth = 12; o.beginPath(); o.moveTo(36,120); o.quadraticCurveTo(90,60,144,120); o.quadraticCurveTo(90,176,36,120); o.stroke(); dot(90,118,24); }
};
function sample(name){
  o.clearRect(0,0,W,H); o.fillStyle = o.strokeStyle = "#fff"; o.lineCap = "round"; o.lineJoin = "round";
  o.save(); o.translate(0, (H-240)/2); PICS[name](); o.restore();
  var d = o.getImageData(0,0,W,H).data, out = new Float32Array(GW*GH);
  for(var gy=0;gy<GH;gy++) for(var gx=0;gx<GW;gx++){ var a = 0;
    for(var y=0;y<PX;y+=2) for(var x=0;x<PX;x+=2) a += d[((gy*PX+y)*W + gx*PX+x)*4+3];
    out[gy*GW+gx] = a/(9*255) > .42 ? 1 : 0; }
  return out;
}
var cache = {}; function pic(n){ return cache[n] || (cache[n] = sample(n)); }

/* ---------- Pixel field ---------- */
var cv = $("svxCv"), ctx = cv.getContext("2d"), bg = $("svxBg"), bctx = bg.getContext("2d");
var cur = new Float32Array(GW*GH), tgt = new Float32Array(GW*GH), delay = new Float32Array(GW*GH), t0 = 0, raf = 0, ptr = {x:-1,y:-1};
function setPic(name){
  var p = pic(name), now = performance.now(), dir = Math.random() < .5;
  for(var i=0;i<p.length;i++){ var gy = Math.floor(i/GW), gx = i%GW; tgt[i] = p[i]; delay[i] = now + (dir ? gy : GH-gy)*14 + Math.random()*160; }
  if(calm) cur.set(tgt);
  run();
}
function size(){
  var r = cv.parentNode.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio||1);
  var cell = Math.max(5, Math.floor(Math.min(r.width/GW, r.height/GH))), w = cell*GW, h = cell*GH;
  cv.width = w*dpr; cv.height = h*dpr; cv.style.width = w+"px"; cv.style.height = h+"px"; cv.cell = cell; ctx.setTransform(dpr,0,0,dpr,0,0);
  bg.width = 60; bg.height = 80;
}
function col(gy, a){ var k = gy/(GH-1); var r = Math.round(207 + (246-207)*k), g = Math.round(92 + (231-92)*k), b = Math.round(71 + (193-71)*k); return "rgba("+r+","+g+","+b+","+a.toFixed(3)+")"; }
function frame(now){
  raf = 0; var cell = cv.cell, busy = false, s = cell*.74, pad = (cell-s)/2;
  ctx.clearRect(0,0,cell*GW,cell*GH); bctx.clearRect(0,0,60,80);
  for(var i=0;i<cur.length;i++){
    if(now >= delay[i]){ var d = tgt[i]-cur[i]; if(Math.abs(d) > .01){ cur[i] += d*.16; busy = true; } else cur[i] = tgt[i]; } else busy = true;
    var gy = Math.floor(i/GW), gx = i%GW, v = cur[i];
    var near = ptr.x >= 0 ? Math.max(0, 1 - Math.hypot(gx*cell - ptr.x, gy*cell - ptr.y)/(cell*5)) : 0;
    if(v > .02){
      var flick = calm ? 1 : .86 + .14*Math.sin(now/420 + i*1.7);
      ctx.fillStyle = col(gy, Math.min(1, v*flick + near*.3));
      var sz = s*(.55 + .45*v) + near*cell*.12;
      ctx.fillRect(gx*cell + (cell-sz)/2, gy*cell + (cell-sz)/2, sz, sz);
      bctx.fillStyle = col(gy, v*.9); bctx.fillRect(gx*2, gy*2, 2, 2);
    } else if(near > 0){ ctx.fillStyle = "rgba(246,231,193,"+(near*.18).toFixed(3)+")"; ctx.fillRect(gx*cell+pad*1.6, gy*cell+pad*1.6, s*.5, s*.5); }
  }
  if(busy || (!calm && root.classList.contains("open"))) raf = requestAnimationFrame(frame);
}
function run(){ if(!raf) raf = requestAnimationFrame(frame); }
cv.addEventListener("pointermove", function(e){ var r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; run(); });
cv.addEventListener("pointerleave", function(){ ptr.x = -1; });

/* ---------- Chapters ---------- */
var si = 0, ci = 0, lock = 0, lastFocus = null;
var kEl = $("svxK"), hEl = $("svxH"), pEl = $("svxP"), xEl = $("svxX"), txt = $("svxTxt"), prog = $("svxProg"), tabs = $("svxTabs");
tabs.innerHTML = S.map(function(s, k){ return '<button type="button" role="tab" data-s="'+k+'">'+s.name+'</button>'; }).join("");
function chapters(){ return S[si].ch.length + 1; }
function render(){
  var s = S[si], n = chapters(), last = ci === n-1;
  txt.classList.remove("in"); void txt.offsetWidth;
  if(!last){ var c = s.ch[ci]; kEl.textContent = "0"+(ci+1)+" · "+c[0]; hEl.textContent = c[1]; pEl.textContent = c[2]; xEl.innerHTML = ""; setPic(c[3]); }
  else { kEl.textContent = "0"+n+" · What you get"; hEl.textContent = s.name+", end to end."; pEl.textContent = "Here is what you walk away with. Every engagement is scoped to your brand before anything starts.";
    xEl.innerHTML = '<ul>'+s.gets.map(function(g){ return '<li>'+g+'</li>'; }).join("")+'</ul><div class="svx-acts"><button type="button" class="btn js-cta" data-book>'+s.cta+' <span aria-hidden="true">→</span></button><button type="button" class="btn-line" data-next-svc>Next service: '+S[(si+1)%S.length].name+'</button></div>';
    setPic("noetis"); }
  txt.classList.add("in");
  prog.innerHTML = Array.apply(null, Array(n)).map(function(_, k){ return '<button type="button" aria-label="Chapter '+(k+1)+'" data-c="'+k+'" class="'+(k < ci ? 'done' : k === ci ? 'on' : '')+'"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></button>'; }).join("");
  Array.prototype.forEach.call(tabs.children, function(b, k){ b.classList.toggle("on", k === si); b.setAttribute("aria-selected", k === si); });
  $("svxPrev").disabled = ci === 0; $("svxNext").disabled = last;
}
function go(d){ var n = chapters(), to = Math.max(0, Math.min(n-1, ci+d)); if(to === ci) return; ci = to; render(); }
function open(k, x, y){
  si = k; ci = 0; lastFocus = document.activeElement; size();
  root.style.setProperty("--cx", (x != null ? x : innerWidth/2)+"px"); root.style.setProperty("--cy", (y != null ? y : innerHeight/2)+"px");
  root.hidden = false; document.body.style.overflow = "hidden";
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ root.classList.add("open"); render(); }); });
  $("svxClose").focus({preventScroll:true});
}
function close(){ root.classList.remove("open"); document.body.style.overflow = ""; setTimeout(function(){ root.hidden = true; }, calm ? 0 : 650); if(lastFocus) lastFocus.focus({preventScroll:true}); }
function book(){ var sel = $("f-svc"); if(sel){ sel.value = S[si].sel; sel.dispatchEvent(new Event("change")); } close(); setTimeout(function(){ var t = $("talk"); if(t) scrollTo({top: t.getBoundingClientRect().top + scrollY - 70, behavior: calm ? "auto" : "smooth"}); }, 120); }

root.addEventListener("click", function(e){
  var b;
  if((b = e.target.closest("[data-s]"))){ si = +b.dataset.s; ci = 0; render(); return; }
  if((b = e.target.closest("[data-c]"))){ ci = +b.dataset.c; render(); return; }
  if(e.target.closest("[data-book]") || e.target.closest("#svxBook")){ book(); return; }
  if(e.target.closest("[data-next-svc]")){ si = (si+1)%S.length; ci = 0; render(); return; }
});
$("svxClose").addEventListener("click", close);
$("svxPrev").addEventListener("click", function(){ go(-1); });
$("svxNext").addEventListener("click", function(){ go(1); });
root.addEventListener("wheel", function(e){ e.preventDefault(); var now = Date.now(); if(now < lock || Math.abs(e.deltaY) < 8) return; lock = now + 850; go(e.deltaY > 0 ? 1 : -1); }, {passive:false});
var ty = null; root.addEventListener("touchstart", function(e){ ty = e.touches[0].clientY; }, {passive:true});
root.addEventListener("touchend", function(e){ if(ty == null) return; var d = ty - e.changedTouches[0].clientY; if(Math.abs(d) > 50 && !e.target.closest(".svx-tabs")) go(d > 0 ? 1 : -1); ty = null; }, {passive:true});
document.addEventListener("keydown", function(e){ if(root.hidden) return; if(e.key === "Escape") close(); if(e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(1); } if(e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(-1); } });
addEventListener("resize", function(){ if(!root.hidden){ size(); run(); } });

window.NOETIS_SVX = { open: function(id, x, y){ var k = typeof id === "number" ? id : S.findIndex(function(s){ return s.id === id; }); if(k >= 0) open(k, x, y); } };
})();
