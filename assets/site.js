/* NOETIS studio site. Plain script, no libraries. */
(function(){
"use strict";
var $ = function(id){ return document.getElementById(id); };
var root = document.documentElement, body = document.body;
var store = { get:function(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set:function(k,v){ try{ localStorage.setItem(k,v); }catch(e){} } };
var sstore = { get:function(k){ try{ return sessionStorage.getItem(k); }catch(e){ return null; } }, set:function(k,v){ try{ sessionStorage.setItem(k,v); }catch(e){} } };
var calm = matchMedia("(prefers-reduced-motion: reduce)").matches || store.get("noetis-calm") === "1";
if(calm) root.classList.add("calm");
var fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
var now = function(){ return performance.now(); };
var lerp = function(a,b,t){ return a+(b-a)*t; };
var clamp = function(x,a,b){ return Math.max(a,Math.min(b,x)); };
var ease = function(p){ return p<.5 ? 2*p*p : 1-Math.pow(-2*p+2,2)/2; };
var esc = function(s){ return String(s).replace(/[&<>"']/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };

/* ======================================================================
   EYES: the pre-launch site's flat cartoon eye, same geometry and rules.
   Closed eye with three lashes in a ring; opens slowly; blinks; follows
   the pointer gently; looks at calls to action.
   ====================================================================== */
var eyes = [], eyeSeq = 0, ptr = null, ptrAt = 0, interest = null;
function makeEye(host, o){
  o = o || {}; var id = "ey"+(++eyeSeq), sw = o.stroke || 5.5, r = 50 - sw/2 - .4;
  host.innerHTML =
    '<svg viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+
    '<defs><clipPath id="'+id+'"><path class="clip"/></clipPath></defs>'+
    '<g clip-path="url(#'+id+')"><rect width="100" height="100" fill="#fffaee"/>'+
    '<g class="iris"><g class="iris-in"><circle r="15.5" fill="#050505"/><circle cx="5" cy="-5.5" r="4.6" fill="#fffaee"/><circle cx="-5.2" cy="5.2" r="1.9" fill="#fffaee"/></g></g></g>'+
    (o.ring === false ? '' : '<circle cx="50" cy="50" r="'+r+'" stroke="currentColor" stroke-width="'+sw+'"/>')+
    '<path class="lid-top" stroke="currentColor" stroke-width="'+sw+'"/><path class="lid-bot" stroke="currentColor" stroke-width="'+sw+'"/>'+
    '<path class="lash" stroke="currentColor" stroke-width="'+sw+'" d="M38 56.5 L36.6 63.5 M50 59.5 L50 66.5 M62 56.5 L63.4 63.5"/></svg>';
  var s = host.firstChild;
  var e = { host:host, t:o.open?1:0, lx:0, ly:0, tx:0, ty:0, dil:1, track:o.track!==false, blinks:!!o.blink, vis:true, tw:null, bl:null, look:null,
    clip:s.querySelector(".clip"), top:s.querySelector(".lid-top"), bot:s.querySelector(".lid-bot"), iris:s.querySelector(".iris"), irisIn:s.querySelector(".iris-in"), lash:s.querySelector(".lash") };
  eyes.push(e); draw(e); if(eyeIO) eyeIO.observe(host);
  return e;
}
function draw(e){
  var t = e.t;
  if(e.bl){ var bp = (now()-e.bl.s)/e.bl.ms; if(bp >= 1) e.bl = null; else { var c = bp<.35 ? bp/.35 : 1-(bp-.35)/.65; t *= 1 - c*c*(3-2*c); } }
  t = clamp(t,0,1);
  var x0=lerp(26,15,t), x1=lerp(74,85,t), y=lerp(45,50,t), qt=lerp(64,15,t), qb=lerp(64,83,t);
  var top = "M"+x0.toFixed(2)+" "+y.toFixed(2)+" Q50 "+qt.toFixed(2)+" "+x1.toFixed(2)+" "+y.toFixed(2);
  e.top.setAttribute("d", top);
  e.bot.setAttribute("d", "M"+x0.toFixed(2)+" "+y.toFixed(2)+" Q50 "+qb.toFixed(2)+" "+x1.toFixed(2)+" "+y.toFixed(2));
  e.clip.setAttribute("d", top+" Q50 "+qb.toFixed(2)+" "+x0.toFixed(2)+" "+y.toFixed(2)+" Z");
  e.lash.style.opacity = Math.max(0,1-t*3).toFixed(2);
  e.iris.setAttribute("transform","translate("+(50+e.lx).toFixed(2)+" "+(50+e.ly).toFixed(2)+")");
  e.irisIn.setAttribute("transform","scale("+e.dil.toFixed(3)+")");
}
function tweenEye(e, to, ms, done){ if(calm){ e.t = to; draw(e); if(done) done(); return; } e.tw = {from:e.t, to:to, s:now(), ms:ms, done:done}; kick(); }
/* Opens the way the pre-launch eyes open: crack, pause, then fully, slowly. */
function openSlow(e, done){ if(calm){ e.t = 1; draw(e); if(done) done(); return; } tweenEye(e,.32,1700,function(){ setTimeout(function(){ tweenEye(e,1,2800,done); },550); }); }
function blink(e){ if(calm || e.t < .95 || e.tw) return; e.bl = {s:now(), ms:380}; kick(); }
var eyeIO = "IntersectionObserver" in window ? new IntersectionObserver(function(en){ en.forEach(function(x){ eyes.forEach(function(e){ if(e.host === x.target) e.vis = x.isIntersecting; }); }); kick(); }) : null;
setInterval(function(){ if(document.hidden) return; eyes.forEach(function(e){ if(e.blinks && e.vis && Math.random() < .35) blink(e); }); }, 2600);
var running = false;
function kick(){ if(running || document.hidden) return; running = true; requestAnimationFrame(frame); }
function frame(){
  var t = now(), busy = false, recent = ptr && t-ptrAt < 3500, ir = interest ? interest.getBoundingClientRect() : null;
  for(var i=0;i<eyes.length;i++){
    var e = eyes[i];
    if(e.tw){ var p = Math.min(1,(t-e.tw.s)/e.tw.ms); e.t = e.tw.from + (e.tw.to-e.tw.from)*ease(p); if(p>=1){ var d = e.tw.done; e.tw = null; if(d) d(); } busy = true; }
    if(!e.vis){ continue; }
    if(e.bl) busy = true;
    if(e.track && !calm){
      if(e.look){ e.tx = e.look.x; e.ty = e.look.y; }
      else if(ir || recent){
        var r = e.host.getBoundingClientRect(), px = ir ? ir.left+ir.width/2 : ptr.x, py = ir ? ir.top+ir.height/2 : ptr.y;
        var dx = px-(r.left+r.width/2), dy = py-(r.top+r.height/2), dd = Math.hypot(dx,dy)||1, k = Math.min(1,dd/350);
        e.tx = dx/dd*9*k; e.ty = dy/dd*5*k;
      } else { e.tx = 0; e.ty = 0; }
      var dilT = ir ? 1.28 : 1;
      e.lx += (e.tx-e.lx)*.05; e.ly += (e.ty-e.ly)*.05; e.dil += (dilT-e.dil)*.08;
      if(Math.abs(e.tx-e.lx) > .05 || Math.abs(e.ty-e.ly) > .05 || Math.abs(dilT-e.dil) > .003) busy = true;
    }
    draw(e);
  }
  if(busy && !document.hidden) requestAnimationFrame(frame); else running = false;
}
addEventListener("pointermove", function(ev){ ptr = {x:ev.clientX, y:ev.clientY}; ptrAt = now(); var c = ev.target.closest ? ev.target.closest(".js-cta") : null; interest = c; kick(); }, {passive:true});
document.addEventListener("focusin", function(ev){ var c = ev.target.closest && ev.target.closest(".js-cta"); interest = c || null; kick(); });

/* ======================================================================
   HEADER, MENU, PROGRESS, ACTIVE NAV
   ====================================================================== */
var head = $("head"), lastY = scrollY, prog = $("progress"), menuOpen = false;
function onScrollHead(){
  var y = scrollY, h = root.scrollHeight - innerHeight;
  head.classList.toggle("scrolled", y > 20);
  head.classList.toggle("hide", !menuOpen && y > lastY + 4 && y > 400);
  if(y < lastY - 4) head.classList.remove("hide");
  lastY = y; prog.style.transform = "scaleX("+(h > 0 ? y/h : 0).toFixed(4)+")";
}
var menu = $("menu"), menuBtn = $("menuBtn");
function setMenu(open){
  menuOpen = open; menuBtn.setAttribute("aria-expanded", open); menu.hidden = !open;
  body.style.overflow = open ? "hidden" : ""; if(open) menu.querySelector("a").focus();
}
menuBtn.addEventListener("click", function(){ setMenu(!menuOpen); });
menu.addEventListener("click", function(ev){ if(ev.target.closest("a")) setMenu(false); });
addEventListener("keydown", function(ev){ if(ev.key === "Escape" && menuOpen){ setMenu(false); menuBtn.focus(); } });
var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
var secIO = new IntersectionObserver(function(en){
  en.forEach(function(x){ if(x.isIntersecting){ navLinks.forEach(function(a){ a.classList.toggle("on", a.getAttribute("href") === "#"+x.target.id); }); } });
}, {rootMargin:"-45% 0px -50% 0px"});
["why","name","pillars","services","method","explore","beliefs","about","book"].forEach(function(id){ if($(id)) secIO.observe($(id)); });

/* ======================================================================
   CURSOR (lens ring) and MAGNETIC BUTTONS, desktop only
   ====================================================================== */
if(fine && !calm){
  var cur = $("cursor"), cx = innerWidth/2, cy = innerHeight/2, tx = cx, ty = cy;
  root.classList.add("has-cursor");
  addEventListener("pointermove", function(ev){
    tx = ev.clientX; ty = ev.clientY;
    var t = ev.target;
    cur.classList.toggle("big", !!(t.closest && t.closest("a,button,.chip,canvas,.fs,input,select,textarea")));
    cur.classList.toggle("dark", !!(t.closest && t.closest(".name,.beliefs,.foot,.cover")));
  }, {passive:true});
  document.addEventListener("pointerleave", function(){ cur.style.opacity = 0; });
  document.addEventListener("pointerenter", function(){ cur.style.opacity = ""; });
  (function loop(){ cx += (tx-cx)*.2; cy += (ty-cy)*.2; cur.style.transform = "translate("+cx.toFixed(1)+"px,"+cy.toFixed(1)+"px)"; requestAnimationFrame(loop); })();
  document.querySelectorAll(".mag").forEach(function(b){
    b.addEventListener("pointermove", function(ev){ var r = b.getBoundingClientRect(); b.style.transform = "translate("+((ev.clientX-r.left-r.width/2)*.22).toFixed(1)+"px,"+((ev.clientY-r.top-r.height/2)*.32).toFixed(1)+"px)"; });
    b.addEventListener("pointerleave", function(){ b.style.transform = ""; });
  });
}

/* ======================================================================
   SCROLL-LIT TEXT and RISE-IN
   ====================================================================== */
var lits = Array.prototype.slice.call(document.querySelectorAll("[data-lit]")).map(function(el){
  var words = [];
  (function walk(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType === 3){
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function(p){ if(!p) return; if(/^\s+$/.test(p)){ frag.appendChild(document.createTextNode(p)); return; } var s = document.createElement("span"); s.className = "w"; s.textContent = p; frag.appendChild(s); words.push(s); });
        node.replaceChild(frag, n);
      } else walk(n);
    });
  })(el);
  return {el:el, words:words};
});
var riseIO = new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("in"); riseIO.unobserve(x.target); } }); }, {threshold:.2});
document.querySelectorAll(".rise").forEach(function(el){ riseIO.observe(el); });

/* Pages other than the homepage (services.html) share everything above:
   eyes, header, menu, cursor, magnetic buttons, rise-in. They get it here. */
window.NOETIS = { $:$, makeEye:makeEye, openSlow:openSlow, tweenEye:tweenEye, blink:blink, kick:kick, calm:calm, fine:fine, clamp:clamp, lerp:lerp, ease:ease, esc:esc, riseIO:riseIO, store:store };
if(body.dataset.page !== "home"){
  addEventListener("scroll", onScrollHead, {passive:true}); onScrollHead();
  return;
}

/* ======================================================================
   OPENING: the feed, one line, the eye. Once per visit; skippable.
   ====================================================================== */
var FEED = ["Breaking:","50% off","3 new notifications","Trending","You won’t believe","Limited time","For you","Tap to see more","Sponsored","seen 3h ago","Swipe up","New drop","Link in bio","POV:","Don’t miss this","Wait for it","10 tips","Going viral"];
var intro = $("intro"), introEye = makeEye($("introEye"), {stroke:6.5, track:true});
function ready(){ body.classList.add("ready"); heroEye && openSlow(heroEye, function(){ heroEye.blinks = true; }); }
var heroEye = makeEye($("heroEye"), {stroke:6.6});
function endIntro(){
  if(intro.classList.contains("done")) return;
  intro.classList.add("done"); sstore.set("noetis-intro","1");
  setTimeout(function(){ intro.remove(); }, 1200); ready();
}
if(calm || sstore.get("noetis-intro")){ intro.remove(); ready(); }
else{
  var feed = $("introFeed"), fi = 0;
  var spawn = setInterval(function(){
    var s = document.createElement("span"); s.textContent = FEED[fi++ % FEED.length];
    s.style.left = (4 + Math.random()*84)+"%"; s.style.top = (8 + Math.random()*82)+"%"; s.style.fontSize = (11+Math.random()*7)+"px";
    feed.appendChild(s); setTimeout(function(){ s.remove(); }, 5200);
  }, 110);
  setTimeout(function(){ $("introLine").classList.add("on"); }, 500);
  setTimeout(function(){ clearInterval(spawn); $("introLine").classList.remove("on"); $("introEye").classList.add("on"); }, 2600);
  setTimeout(function(){ openSlow(introEye, function(){ setTimeout(endIntro, 500); }); }, 3300);
  $("introSkip").addEventListener("click", endIntro);
  addEventListener("keydown", function k(ev){ if(ev.key === "Escape"){ endIntro(); removeEventListener("keydown", k); } });
}

/* ======================================================================
   HERO: drifting feed that leans away from the pointer, ticker.
   ====================================================================== */
var heroFeed = $("heroFeed"), frags = [];
FEED.concat(FEED.slice(0,8)).forEach(function(w,i){
  var s = document.createElement("span"); s.textContent = w;
  var side = i % 2, x = side ? 78 + (i*7 % 15) : 2 + (i*11 % 15), y = 6 + (i*29 % 86);
  s.style.left = x+"%"; s.style.top = y+"%"; s.style.opacity = (.25 + (i%4)*.12).toFixed(2);
  heroFeed.appendChild(s); frags.push({el:s});
});
if(fine && !calm){
  $("top").addEventListener("pointermove", function(ev){
    frags.forEach(function(f){
      var r = f.el.getBoundingClientRect(), dx = r.left+r.width/2-ev.clientX, dy = r.top+r.height/2-ev.clientY, d = Math.hypot(dx,dy);
      if(d < 220){ var k = (220-d)/220*46; f.el.style.transform = "translate("+(dx/d*k).toFixed(1)+"px,"+(dy/d*k).toFixed(1)+"px)"; }
      else f.el.style.transform = "";
    });
  });
}
var TICK = ["Network","Engagement","Trust","Intelligence","Storytelling","Pronounced notice"];
var tk = TICK.map(function(t){ return "<span>"+t+"<i></i></span>"; }).join("");
$("ticker").innerHTML = tk + tk + tk + tk;

/* ======================================================================
   02 THE NAME: N-O-E-T-I-S unfolds into the full form as you scroll.
   ====================================================================== */
var acRows = Array.prototype.slice.call(document.querySelectorAll(".ac"));
var acroEye = makeEye($("acroEye"), {stroke:7});
var acroOpen = false;
function secProgress(el){ var r = el.getBoundingClientRect(), h = el.offsetHeight - innerHeight; return h > 0 ? clamp(-r.top/h, 0, 1) : (r.top < innerHeight/2 ? 1 : 0); }

/* ======================================================================
   03 PILLARS: one canvas, five behaviours. Black, cream and brick only.
   ====================================================================== */
var PILLARS = [
  {L:"N", T:"Network", tag:"Nodes and links", h:"The people around a brand are the brand’s real reach.",
   p:"Communities, creators, customers and culture. We map who already talks about you, who should, and how to connect them, so growth comes from relationships, not only from spend.", cap:"Move through the network. You become a node."},
  {L:"E", T:"Engagement", tag:"Ripples", h:"Attention you earn travels further than attention you buy.",
   p:"We design ideas and formats people choose to stop for, answer and share. Engagement here means participation, not likes for their own sake.", cap:"Click or tap to make a ripple. Watch what turns toward it."},
  {L:"T", T:"Trust", tag:"Lattice", h:"Consistency is what turns attention into belief.",
   p:"A voice, a look and a promise that hold on every channel, every week. We build the systems that keep a brand recognisable, so credibility compounds instead of resetting.", cap:"Disturb the pattern. It slowly settles back into order."},
  {L:"I", T:"Intelligence", tag:"Signals", h:"Know what is worth making before you make it.",
   p:"Research, audience signals, data and AI, read by people with judgement. Technology speeds up the looking; the deciding stays human.", cap:"Move the scan line. It picks the signals out of the noise."},
  {L:"S", T:"Storytelling", tag:"Narrative line", h:"Stories are how people remember what you stand for.",
   p:"We turn a brand’s identity, ambition and value into narratives people keep: films, campaigns and content with a spine.", cap:"Fragments become one line, then one story."}
];
var pilTabs = $("pilTabs"), pilText = $("pilText"), pilCap = $("pilCap"), cv = $("pilCanvas"), ctx = cv.getContext("2d");
pilTabs.innerHTML = PILLARS.map(function(p,i){ return '<li><button type="button" data-i="'+i+'" aria-controls="pilText"><span class="L">'+p.L+'</span><span class="T">'+p.T+'</span><span class="bar"></span></button></li>'; }).join("");
var pilIdx = -1, pilSec = $("pillars");
function setPillar(i){
  if(i === pilIdx) return; pilIdx = i; var p = PILLARS[i];
  Array.prototype.forEach.call(pilTabs.children, function(li,j){ li.classList.toggle("on", j===i); li.firstChild.setAttribute("aria-current", j===i ? "true" : "false"); });
  pilText.innerHTML = '<div class="fade"><div class="tag">'+esc(p.L)+' · '+esc(p.tag)+'</div><h3>'+esc(p.h)+'</h3><p>'+esc(p.p)+'</p></div>';
  pilCap.textContent = p.cap; scene.init(i);
}
pilTabs.addEventListener("click", function(ev){
  var b = ev.target.closest("button"); if(!b) return; var i = +b.dataset.i;
  if(calm || innerWidth < 0){ setPillar(i); return; }
  var top = pilSec.getBoundingClientRect().top + scrollY, span = pilSec.offsetHeight - innerHeight;
  scrollTo({top: top + span*(i+.5)/PILLARS.length, behavior:"smooth"}); setPillar(i);
});

var W = 0, H = 0, DPR = 1, mouse = {x:-999, y:-999, in:false}, cvVis = false;
function sizeCanvas(){ var r = cv.getBoundingClientRect(); DPR = Math.min(2, devicePixelRatio||1); W = r.width; H = r.height; cv.width = W*DPR; cv.height = H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0); if(pilIdx >= 0) scene.init(pilIdx); }
cv.addEventListener("pointermove", function(ev){ var r = cv.getBoundingClientRect(); mouse.x = ev.clientX-r.left; mouse.y = ev.clientY-r.top; mouse.in = true; });
cv.addEventListener("pointerleave", function(){ mouse.in = false; mouse.x = mouse.y = -999; });
cv.addEventListener("pointerdown", function(ev){ var r = cv.getBoundingClientRect(); scene.tap(ev.clientX-r.left, ev.clientY-r.top); });
var INK = "#F6E7C1", BRICK = "#A33A2A", CREAM = "#fffaee", rnd = Math.random;
var scene = { i:0, st:null,
  init:function(i){
    this.i = i; var s = this.st = {t:0}, n, k;
    if(i === 0){ s.nodes = []; n = Math.round(clamp(W*H/9000, 26, 60)); for(k=0;k<n;k++) s.nodes.push({x:rnd()*W, y:rnd()*H, vx:(rnd()-.5)*.3, vy:(rnd()-.5)*.3, r:2+rnd()*3.5}); }
    if(i === 1){ s.rip = []; s.dots = []; var g = Math.max(22, Math.min(W,H)/16); for(var y=g/2;y<H;y+=g) for(var x=g/2;x<W;x+=g) s.dots.push({x:x,y:y,a:0,e:0}); s.auto = 0; }
    if(i === 2){ s.cells = []; var c = Math.max(26, Math.min(W,H)/12); for(var y2=c;y2<H-c/2;y2+=c) for(var x2=c;x2<W-c/2;x2+=c) s.cells.push({hx:x2, hy:y2, x:x2+(rnd()-.5)*c*1.6, y:y2+(rnd()-.5)*c*1.6, a:(rnd()-.5)*2.4, ha:0}); s.c = c; }
    if(i === 3){ s.bars = []; n = Math.round(W/7); for(k=0;k<n;k++) s.bars.push({v:rnd(), sig:rnd() < .09}); s.scan = W*.2; }
    if(i === 4){ s.pts = []; n = 9; for(k=0;k<n;k++) s.pts.push({x:W*(.1+.8*k/(n-1)) + (rnd()-.5)*W*.06, y:H*(.25+rnd()*.5), label:["Before","A spark","The tension","Who it’s for","The turn","The proof","The feeling","The ask","Remembered"][k]}); s.prog = 0; }
    if(calm){ for(k=0;k<240;k++) this.step(true); this.render(); }
  },
  tap:function(x,y){ var s = this.st; if(this.i === 1) s.rip.push({x:x,y:y,r:0}); if(this.i === 2) s.cells.forEach(function(c){ var d = Math.hypot(c.x-x,c.y-y); if(d < 160){ c.x += (c.x-x)/d*40; c.y += (c.y-y)/d*40; c.a += (rnd()-.5)*2; } }); if(this.i === 4) s.prog = 0; kickCanvas(); },
  step:function(silent){
    var s = this.st, i = this.i; s.t++;
    if(i === 0) s.nodes.forEach(function(n){ n.x += n.vx; n.y += n.vy; if(n.x<0||n.x>W) n.vx*=-1; if(n.y<0||n.y>H) n.vy*=-1; });
    if(i === 1){ if(!mouse.in && s.t % 90 === 1) s.rip.push({x:W*(.25+rnd()*.5), y:H*(.25+rnd()*.5), r:0}); s.rip.forEach(function(r){ r.r += 3.2; }); s.rip = s.rip.filter(function(r){ return r.r < Math.max(W,H)*1.1; });
      s.dots.forEach(function(d){ var best = 0, ang = d.a; s.rip.forEach(function(r){ var dd = Math.hypot(d.x-r.x,d.y-r.y), w = Math.max(0, 1-Math.abs(dd-r.r)/40); if(w > best){ best = w; ang = Math.atan2(r.y-d.y, r.x-d.x); } }); d.e += (best-d.e)*.15; d.a = ang; }); }
    if(i === 2) s.cells.forEach(function(c){ if(mouse.in){ var d = Math.hypot(c.x-mouse.x,c.y-mouse.y); if(d < 70){ c.x += (c.x-mouse.x)/(d||1)*2.4; c.y += (c.y-mouse.y)/(d||1)*2.4; c.a += .05; } } c.x += (c.hx-c.x)*.012; c.y += (c.hy-c.y)*.012; c.a += (c.ha-c.a)*.012; });
    if(i === 3){ var tgt = mouse.in ? mouse.x : (W*.5 + Math.sin(s.t/120)*W*.38); s.scan += (tgt-s.scan)*.06; if(s.t % 3 === 0) s.bars.forEach(function(b){ b.v += (rnd()-.5)*.08; b.v = clamp(b.v,.05,.55); }); }
    if(i === 4){ s.prog = Math.min(1, s.prog + .004); if(s.prog >= 1 && !silent){ s.hold = (s.hold||0)+1; if(s.hold > 260){ s.hold = 0; s.prog = 0; } } }
  },
  render:function(){
    var s = this.st, i = this.i; ctx.clearRect(0,0,W,H);
    if(i === 0){
      var ns = s.nodes.slice(); if(mouse.in) ns.push({x:mouse.x, y:mouse.y, r:7, me:true});
      var R = Math.min(W,H)*.24;
      for(var a=0;a<ns.length;a++) for(var b=a+1;b<ns.length;b++){ var d = Math.hypot(ns[a].x-ns[b].x, ns[a].y-ns[b].y); if(d < R){ var me = ns[a].me||ns[b].me; ctx.strokeStyle = me ? "rgba(163,58,42,"+(1-d/R).toFixed(2)+")" : "rgba(246,231,193,"+((1-d/R)*.5).toFixed(2)+")"; ctx.lineWidth = me ? 1.6 : 1; ctx.beginPath(); ctx.moveTo(ns[a].x,ns[a].y); ctx.lineTo(ns[b].x,ns[b].y); ctx.stroke(); } }
      ns.forEach(function(n){ ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,7); ctx.fillStyle = n.me ? BRICK : INK; ctx.fill(); if(n.me){ ctx.beginPath(); ctx.arc(n.x,n.y,16,0,7); ctx.strokeStyle = BRICK; ctx.lineWidth = 1.2; ctx.stroke(); } });
    }
    if(i === 1){
      s.rip.forEach(function(r){ ctx.beginPath(); ctx.arc(r.x,r.y,r.r,0,7); ctx.strokeStyle = "rgba(163,58,42,"+Math.max(0,1-r.r/Math.max(W,H)).toFixed(2)+")"; ctx.lineWidth = 1.5; ctx.stroke(); });
      s.dots.forEach(function(d){ var L = 4 + d.e*12; ctx.save(); ctx.translate(d.x,d.y); ctx.rotate(d.a); ctx.strokeStyle = d.e > .3 ? BRICK : INK; ctx.lineWidth = 1.5 + d.e*1.2; ctx.beginPath(); ctx.moveTo(-L/2,0); ctx.lineTo(L/2,0); ctx.stroke(); ctx.restore(); });
    }
    if(i === 2){
      var c = s.c*.34;
      s.cells.forEach(function(k){ var off = Math.hypot(k.x-k.hx,k.y-k.hy)/(s.c); ctx.save(); ctx.translate(k.x,k.y); ctx.rotate(k.a); ctx.strokeStyle = off < .08 ? INK : "rgba(163,58,42,"+clamp(.4+off,0,1).toFixed(2)+")"; ctx.lineWidth = 1.6; ctx.strokeRect(-c,-c,c*2,c*2); ctx.restore(); });
      var settled = s.cells.filter(function(k){ return Math.hypot(k.x-k.hx,k.y-k.hy) < s.c*.08; }).length / s.cells.length;
      ctx.fillStyle = INK; ctx.font = "500 11px JetBrains Mono, monospace"; ctx.fillText("consistency "+Math.round(settled*100)+"%", 18, 26);
    }
    if(i === 3){
      var bw = W/s.bars.length, base = H*.78;
      s.bars.forEach(function(b,k){ var x = k*bw, h = (b.sig ? .55+b.v*.6 : b.v)*H*.55, near = Math.abs(x-s.scan) < W*.12; ctx.fillStyle = b.sig && near ? BRICK : "rgba(246,231,193,"+(near ? .55 : .2)+")"; ctx.fillRect(x+1, base-h, Math.max(1,bw-2.5), h); if(b.sig && near){ ctx.fillStyle = BRICK; ctx.beginPath(); ctx.arc(x+bw/2, base-h-10, 3, 0, 7); ctx.fill(); } });
      ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0,base+.5); ctx.lineTo(W,base+.5); ctx.stroke();
      ctx.strokeStyle = BRICK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(s.scan,16); ctx.lineTo(s.scan,base); ctx.stroke();
      var found = s.bars.filter(function(b,k){ return b.sig && Math.abs(k*bw-s.scan) < W*.12; }).length;
      ctx.fillStyle = INK; ctx.font = "500 11px JetBrains Mono, monospace"; ctx.fillText("noise "+s.bars.length+" · signal "+found, 18, 26);
    }
    if(i === 4){
      var pts = s.pts, segs = pts.length-1, pr = s.prog*segs;
      pts.forEach(function(p,k){ var lit = k <= pr; ctx.beginPath(); ctx.arc(p.x,p.y, lit?5:3.5, 0, 7); ctx.fillStyle = lit ? INK : "rgba(246,231,193,.3)"; ctx.fill(); if(lit){ ctx.fillStyle = k === Math.floor(pr) ? BRICK : "rgba(246,231,193,.6)"; ctx.font = "500 15px Cormorant Garamond, serif"; ctx.fillText(p.label, p.x-20, p.y + (k%2 ? 26 : -14)); } });
      ctx.strokeStyle = BRICK; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for(var k2=0;k2<segs && k2<pr;k2++){ var a0 = pts[k2], a1 = pts[k2+1], f = Math.min(1, pr-k2), mx = (a0.x+a1.x)/2, my = (a0.y+a1.y)/2 + (k2%2 ? 40 : -40);
        for(var q=1;q<=20*f;q++){ var u = q/20, x = (1-u)*(1-u)*a0.x + 2*(1-u)*u*mx + u*u*a1.x, y = (1-u)*(1-u)*a0.y + 2*(1-u)*u*my + u*u*a1.y; ctx.lineTo(x,y); } }
      ctx.stroke();
    }
  }
};
var cvRun = false;
function kickCanvas(){ if(cvRun || calm) { if(calm) scene.render(); return; } cvRun = true; requestAnimationFrame(cvFrame); }
function cvFrame(){ if(!cvVis || document.hidden){ cvRun = false; return; } scene.step(); scene.render(); requestAnimationFrame(cvFrame); }
new IntersectionObserver(function(en){ cvVis = en[0].isIntersecting; if(cvVis) kickCanvas(); }).observe(cv);
new ResizeObserver(function(){ sizeCanvas(); if(calm) scene.render(); }).observe(cv);

/* ======================================================================
   04 SERVICES: brick path, each stop answers the six questions.
   ====================================================================== */
var SERVICES = [
  {id:"strategy", name:"Brand Strategy", line:"Build a brand people remember.",
   problem:"The brand is unclear, looks like its category or says different things in different places.",
   why:"Without a clear position, every campaign starts from zero and costs more to land.",
   does:"We define who you are, who you are for and why that should matter to them, then set how you speak everywhere.",
   steps:[["Understand the business","Founders, goals, numbers and constraints."],["Research the category","What everyone else says, and the gaps they leave."],["Read the audience","How people see you now, in their own words."],["Position the brand","The one place in the market only you can own."],["Write the narrative","The story that explains the brand in a breath."],["Set the direction","Voice, look and messaging that hold everywhere."]],
   gets:["Positioning","Identity and direction","Communication strategy","Go-to-market strategy"]},
  {id:"films", name:"Launch Films", line:"Make your next launch impossible to ignore.",
   problem:"A new product, brand or raise goes to market and nobody stops to look.",
   why:"A launch is the one moment everyone is willing to pay attention. A weak first impression is hard to undo.",
   does:"We find what makes the launch different, build one central idea around it and make a cinematic film that carries it.",
   steps:[["Find the difference","What the product does that nothing else does."],["Central concept","One idea strong enough to carry the film."],["Script and story","Narrative, structure and the lines people repeat."],["Visual direction","Look, cast, locations and production."],["Edit and motion","Pace, sound, graphics and the final cut."],["Plan the release","Where it goes, in which cuts, for which audience."]],
   gets:["Creative direction","Concept development","AI-assisted visual production","Product and brand launch films"]},
  {id:"ugc", name:"UGC and Content Campaigns", line:"Let people tell it for you.",
   problem:"The brand talks about itself, and audiences trust people more than brands.",
   why:"Creators and communities carry credibility a brand can’t buy with its own posts.",
   does:"We build campaigns that communicate through people, creators and the communities that matter to you.",
   steps:[["Understand the audience","Who they follow, trust and listen to."],["Campaign idea","A concept people want to take part in."],["Find creators","Creators and communities that genuinely fit."],["Direct the content","Briefs and direction that keep it real and on brand."],["Produce","Coordinating shoots, edits and publishing."],["Evaluate","What worked, what didn’t, what to do next."]],
   gets:["Campaign concept","Creator and community selection","Content direction","Production and publishing","Performance review"]},
  {id:"social", name:"Social and Content Strategy", line:"Turn insights into better content.",
   problem:"Posting is constant but it isn’t building anything: no recognisable voice, no clear reason to follow.",
   why:"Your social presence is often the first and most frequent place people meet the brand.",
   does:"We build a consistent, recognisable presence with clear content territories and a system your team can run.",
   steps:[["Audit what exists","Your channels, honestly assessed."],["Study behaviour","How your audience actually uses each platform."],["Define territories","The few subjects you will own."],["Communication strategy","Tone, formats and channel roles."],["Build the system","Pillars, calendars and repeatable formats."],["Measure and improve","Signals that shape the next month."]],
   gets:["Social media strategy","Content pillars and planning","Reels and short-form video strategy","Creative direction","Content calendars"]},
  {id:"intelligence", name:"Brand Intelligence", line:"Read a brand through five lenses.",
   problem:"Decisions are made on instinct or on vanity numbers, without knowing what people really think.",
   why:"Knowing what is worth making before you make it saves budget and finds the ideas others miss.",
   does:"We study your category, people, competitors, presence and the conversations happening without you, then turn it into clear direction.",
   steps:[["Category","What is happening in your market and what is shifting."],["People","Search behaviour, language, pain points, purchase triggers."],["Competition","Positioning, messaging and where everyone sounds the same."],["Brand presence","Site, social, reviews, PR, founder and AI perception."],["Human internet","What people say when brands aren’t in the room."]],
   gets:["Five-lens brand investigation","Perception and messaging gaps","Opportunities and white space","Recommended direction"],
   note:"Today this is research led by our team, using AI tools. A software layer for it is in development and not yet offered."}
];
var pathEl = $("path");
pathEl.innerHTML = SERVICES.map(function(s,i){
  return '<div class="stop" id="svc-'+s.id+'"><button class="stop-h" type="button" aria-expanded="false" aria-controls="sb-'+s.id+'"><span class="t">'+esc(s.name)+'<i aria-hidden="true">+</i></span><span class="line">'+esc(s.line)+'</span></button>'+
  '<div class="stop-b" id="sb-'+s.id+'"><div>'+
  '<div class="qa"><div><h4>The problem</h4><p>'+esc(s.problem)+'</p></div><div><h4>Why it matters</h4><p>'+esc(s.why)+'</p></div><div><h4>What we do</h4><p>'+esc(s.does)+'</p></div><div><h4>How we approach it</h4><p>Hover or tap a step below.</p></div></div>'+
  '<div class="flow" style="--n:'+s.steps.length+'">'+s.steps.map(function(st,j){ return '<div class="fs" tabindex="0"><span class="n">'+(j+1)+'</span><span class="s">'+esc(st[0])+'</span><span class="d">'+esc(st[1])+'</span></div>'; }).join("")+'</div>'+
  '<div class="qa" style="padding-bottom:0"><div><h4>What you receive</h4></div></div><div class="gets">'+s.gets.map(function(g){ return "<span>"+esc(g)+"</span>"; }).join("")+'</div>'+
  (s.note ? '<p class="note">'+esc(s.note)+'</p>' : '')+
  '<a class="pill js-cta" href="#book" data-svc="'+esc(s.name)+'">Start with '+esc(s.name)+' <span aria-hidden="true">→</span></a>'+
  '</div></div></div>';
}).join("");
var stops = Array.prototype.slice.call(pathEl.querySelectorAll(".stop"));
function openStop(st, on){ st.classList.toggle("on", on); st.querySelector(".stop-h").setAttribute("aria-expanded", on); }
stops.forEach(function(st){ st.querySelector(".stop-h").addEventListener("click", function(){ var on = !st.classList.contains("on"); stops.forEach(function(o){ openStop(o, o === st && on); }); }); });
openStop(stops[0], true);
pathEl.addEventListener("click", function(ev){ var a = ev.target.closest("a[data-svc]"); if(a) preselect(a.dataset.svc); });

/* ======================================================================
   05 METHOD LOOP: Discover, Define, Distribute, Learn.
   ====================================================================== */
var LOOP = [
  {k:"Discover", sub:"Brand intelligence", p:"Research, audience, culture, competitors, customer psychology and the founder’s point of view. We start by noticing.", pil:["Intelligence","Network"]},
  {k:"Define", sub:"Brand story", p:"Narrative, messaging, positioning, creative territories and voice. What is worth saying, before what to post.", pil:["Trust","Storytelling"]},
  {k:"Distribute", sub:"Storytelling in the world", p:"Social, content, founder-led content, campaigns, PR, community, creators and film, each channel with a clear job.", pil:["Engagement","Network","Storytelling"]},
  {k:"Learn", sub:"Growth intelligence", p:"Analytics, audience signals, AI visibility and testing. What we learn feeds the next Discover, so every cycle gets sharper.", pil:["Intelligence","Trust"]}
];
var loopNodes = $("loopNodes"), loopEye = makeEye($("loopEye"), {stroke:5, open:true}), loopIdx = 0, loopUser = false, loopVis = false;
loopEye.blinks = true;
loopNodes.innerHTML = LOOP.map(function(n,i){ var a = -Math.PI/2 + i*Math.PI/2, x = 50 + Math.cos(a)*37.5, y = 50 + Math.sin(a)*37.5;
  return '<button type="button" class="lnode" data-i="'+i+'" style="left:'+x+'%;top:'+y+'%"><i></i><b>'+n.k+'</b></button>'; }).join("");
function setLoop(i){
  loopIdx = i; var n = LOOP[i];
  Array.prototype.forEach.call(loopNodes.children, function(b,j){ b.classList.toggle("on", j===i); b.setAttribute("aria-pressed", j===i); });
  $("loopRun").style.strokeDashoffset = (942.5*(1-(i+1)/4)).toFixed(1);
  var a = -Math.PI/2 + i*Math.PI/2; loopEye.look = {x:Math.cos(a)*9, y:Math.sin(a)*5}; kick();
  $("metDetail").innerHTML = '<div class="fade"><div class="k">'+(i+1)+' of 4 · '+esc(n.sub)+'</div><h3>'+esc(n.k)+'</h3><p>'+esc(n.p)+'</p><div class="pp">'+n.pil.map(function(p){ return "<span>"+esc(p)+"</span>"; }).join("")+'</div></div>';
}
loopNodes.addEventListener("click", function(ev){ var b = ev.target.closest(".lnode"); if(b){ loopUser = true; setLoop(+b.dataset.i); } });
setLoop(0);
new IntersectionObserver(function(en){ loopVis = en[0].isIntersecting; }, {threshold:.4}).observe($("loop"));
setInterval(function(){ if(loopVis && !loopUser && !calm && !document.hidden) setLoop((loopIdx+1)%4); }, 4200);

/* ======================================================================
   06 CREATIVE EXPLORATIONS: speculative briefs we set ourselves, read
   through the five pillars. Clearly labelled; no clients, no results.
   ====================================================================== */
var CONCEPTS = [
  {k:"Launch film", brief:"A first-time investing app launching to people who have never invested.", t:"Your first step is <em>braver than it looks.</em>",
   lens:{
    I:["The signal","Our hypothesis: first-time investors aren’t missing information. They’re missing permission. The barrier is feeling foolish, not lack of knowledge."],
    N:["Who it travels through","Young earners, the parents they still ask about money, and the finance creators they already trust."],
    E:["The idea","A film about the smallest, most nervous first step, celebrated like a milestone. People share it to the family group with “this is you”."],
    T:["What stays consistent","One honest tone across film, app and creators: no jargon, no promised returns, no pressure."],
    S:["The story","60 seconds. A family dinner, the question nobody asks out loud, a quiet first tap, and a parent who finally asks how it works."]},
   measure:"Shares to private chats, saves, and first sign-ups from the film’s link."},
  {k:"UGC campaign", brief:"A homegrown snack brand entering an aisle where every pack shouts.", t:"Nobody shares a snack. <em>They share a 4 pm.</em>",
   lens:{
    I:["The signal","Our hypothesis: snack moments are rituals, not purchases. The afternoon slump is a shared feeling the category ignores."],
    N:["Who it travels through","Office teams, students in exam season and everyday creators who already post their desk life."],
    E:["The idea","The 4 pm Club: people post their slump ritual, the brand only ever shows up in the background."],
    T:["What stays consistent","Same time, same format, every week, so the brand becomes the thing people expect at 4 pm."],
    S:["The story","A series, not an ad. Real desks, real slumps, one small moment of relief, collected into a monthly film."]},
   measure:"Volume of people joining in, the language in comments, and repeat mentions over months."},
  {k:"Founder-led content", brief:"A B2B software founder whose product is good and whose name nobody knows.", t:"Buyers trust the founder <em>before the product.</em>",
   lens:{
    I:["The signal","Our hypothesis: in a crowded category, the deciding factor is whether buyers believe the people behind it understand their problem."],
    N:["Who it travels through","The founder’s peers, operators in the target industry, and the newsletters and communities they read."],
    E:["The idea","Building in the open: one honest weekly note on a decision the founder made, and why."],
    T:["What stays consistent","One voice, one weekly rhythm, one visual system across LinkedIn, the site and email."],
    S:["The story","Short founder films cut from real working sessions, so the brand story is told through actual decisions."]},
   measure:"Inbound conversations that mention the series, and who is following, not just how many."}
];
var ORDER = ["I","N","E","T","S"], NAMES = {N:"Network",E:"Engagement",T:"Trust",I:"Intelligence",S:"Storytelling"};
var track = $("workTrack");
track.innerHTML = CONCEPTS.map(function(c,i){
  return '<article class="concept" data-c="'+i+'">'+
    '<div class="cover"><div class="feedc">'+FEED.slice(i*4,i*4+8).map(function(w,j){ return '<span style="left:'+((j*29)%86+4)+'%;top:'+((j*41)%70+10)+'%">'+esc(w)+'</span>'; }).join("")+'</div>'+
    '<span class="cv-k">Speculative · '+esc(c.k)+'</span><div class="eye case-eye"></div><div class="cv-t">'+c.t+'</div></div>'+
    '<p class="brief"><b>The brief we set ourselves:</b> '+esc(c.brief)+'</p>'+
    '<div class="lens-tabs" role="tablist">'+ORDER.map(function(L,j){ return '<button type="button" role="tab" aria-selected="'+(j===0)+'" data-l="'+L+'"><b>'+L+'</b><span>'+NAMES[L]+'</span></button>'; }).join("")+'</div>'+
    '<div class="lens-body" aria-live="polite"></div>'+
    '<p class="measure"><b>What we would measure:</b> '+esc(c.measure)+'</p></article>';
}).join("");
function showLens(card, L){
  var c = CONCEPTS[+card.dataset.c], x = c.lens[L];
  Array.prototype.forEach.call(card.querySelectorAll(".lens-tabs button"), function(b){ b.setAttribute("aria-selected", b.dataset.l === L); });
  card.querySelector(".lens-body").innerHTML = '<div class="fade"><h4>'+esc(x[0])+'</h4><p>'+esc(x[1])+'</p></div>';
}
Array.prototype.forEach.call(track.querySelectorAll(".concept"), function(card){
  showLens(card, "I");
  card.querySelector(".lens-tabs").addEventListener("click", function(ev){ var b = ev.target.closest("button"); if(b) showLens(card, b.dataset.l); });
});
Array.prototype.forEach.call(track.querySelectorAll(".case-eye"), function(h){ var e = makeEye(h,{stroke:5.5}); e.blinks = true;
  new IntersectionObserver(function(en,o){ if(en[0].isIntersecting){ openSlow(e); o.disconnect(); } }, {threshold:.6}).observe(h); });
function caseStep(d){ var c = track.querySelector(".concept"); track.scrollBy({left:d*(c.offsetWidth+24), behavior: calm ? "auto" : "smooth"}); }
$("workPrev").addEventListener("click", function(){ caseStep(-1); });
$("workNext").addEventListener("click", function(){ caseStep(1); });
track.addEventListener("keydown", function(ev){ if(ev.key === "ArrowRight"){ ev.preventDefault(); caseStep(1); } if(ev.key === "ArrowLeft"){ ev.preventDefault(); caseStep(-1); } });

/* ======================================================================
   07 BELIEFS: the black band from the pre-launch site, each with an eye.
   ====================================================================== */
var BELIEFS = [
  ["Humans before metrics.","Metrics tell us what happened. People tell us why."],
  ["Story before content.","We don’t start with what to post. We start with what is worth saying."],
  ["Technology as a companion.","We use AI boldly, and never hand it our judgement."],
  ["Attention isn’t the goal.","We work for memory, meaning and action."],
  ["Real beats perfect.","Culture, personality and lived experience make brands human."]
];
var roman = ["i","ii","iii","iv","v"];
$("belList").innerHTML = BELIEFS.map(function(b,i){ return '<li class="bel rise"><span class="i">'+roman[i]+'</span><h3>'+esc(b[0])+'</h3><p>'+esc(b[1])+'</p><span class="eye bel-eye"></span></li>'; }).join("");
Array.prototype.forEach.call(document.querySelectorAll(".bel"), function(li){ riseIO.observe(li); var e = makeEye(li.querySelector(".bel-eye"), {stroke:7}); e.blinks = true;
  new IntersectionObserver(function(en,o){ if(en[0].isIntersecting){ setTimeout(function(){ openSlow(e); }, 300); o.disconnect(); } }, {threshold:.8}).observe(li); });

/* ======================================================================
   08 BOOKING: three steps, then a real email to hello@noetis.in.
   ====================================================================== */
var SVC_CHIPS = SERVICES.map(function(s){ return s.name; }).concat(["Not sure yet"]);
var STAGES = ["Launching something new","Repositioning a brand","Growing an existing brand","Raising or about to raise"];
function chipHTML(list, group){ return list.map(function(t){ return '<button type="button" class="chip" data-g="'+group+'" aria-pressed="false">'+esc(t)+'</button>'; }).join(""); }
$("svcChips").innerHTML = chipHTML(SVC_CHIPS,"svc"); $("stageChips").innerHTML = chipHTML(STAGES,"stage");
$("form").addEventListener("click", function(ev){ var c = ev.target.closest(".chip"); if(!c) return;
  if(c.dataset.g === "stage") Array.prototype.forEach.call($("stageChips").children, function(o){ if(o !== c) o.setAttribute("aria-pressed","false"); });
  c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") === "true" ? "false" : "true"); saveDraft(); });
function preselect(name){ Array.prototype.forEach.call($("svcChips").children, function(c){ if(c.textContent === name) c.setAttribute("aria-pressed","true"); }); saveDraft(); }
var step = 1, form = $("form"), steps = form.querySelectorAll(".step");
function picked(id){ return Array.prototype.filter.call($(id).children, function(c){ return c.getAttribute("aria-pressed") === "true"; }).map(function(c){ return c.textContent; }); }
function data(){ return { name:$("f-name").value.trim(), email:$("f-email").value.trim(), company:$("f-company").value.trim(), site:$("f-site").value.trim(), svc:picked("svcChips"), stage:picked("stageChips"), when:$("f-when").value, notes:$("f-notes").value.trim() }; }
function showStep(n){ step = n; Array.prototype.forEach.call(steps, function(f){ f.classList.toggle("on", +f.dataset.step === n); });
  $("stepBar").style.width = (n*33.34)+"%"; $("stepCount").textContent = "Step "+n+" of 3"; $("back").hidden = n === 1; $("formErr").textContent = "";
  $("nextBtn").innerHTML = n === 3 ? 'Send enquiry <span aria-hidden="true">→</span>' : 'Continue <span aria-hidden="true">→</span>';
  if(n === 3){ var d = data(); $("review").innerHTML = [["Name",d.name],["Work email",d.email],["Company",d.company],["Website",d.site||"Not given"],["Looking for",d.svc.join(", ")||"Not chosen"],["Stage",d.stage.join(", ")||"Not chosen"],["Start",d.when||"Not chosen"],["Notes",d.notes||"None"]].map(function(r){ return "<dt>"+esc(r[0])+"</dt><dd>"+esc(r[1])+"</dd>"; }).join(""); }
}
function bad(id, on){ $(id).closest(".fld").classList.toggle("bad", on); }
function validate(){
  var d = data(), msg = "";
  bad("f-name", !d.name); bad("f-company", !d.company);
  var okMail = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(d.email); bad("f-email", !okMail);
  if(!d.name || !d.company) msg = "Please add your name and company.";
  if(!okMail) msg = msg ? "Please add your name, company and a valid work email." : "Please add a valid work email.";
  if(step === 2 && !d.svc.length) msg = "Pick at least one thing you’d like to build, or Not sure yet.";
  $("formErr").textContent = msg; return !msg;
}
function enquiryText(){ var d = data();
  return "Name: "+d.name+"\nWork email: "+d.email+"\nCompany or brand: "+d.company+"\nWebsite or social: "+(d.site||"-")+"\nLooking to build: "+(d.svc.join(", ")||"-")+"\nWhere the brand is: "+(d.stage.join(", ")||"-")+"\nWhen to start: "+(d.when||"-")+"\n\n"+(d.notes||""); }
form.addEventListener("submit", function(ev){
  ev.preventDefault();
  if(step === 1){ if(validate()) showStep(2); return; }
  if(step === 2){ if(validate()) showStep(3); return; }
  var d = data();
  var href = "mailto:hello@noetis.in?subject="+encodeURIComponent("Discovery call: "+d.company)+"&body="+encodeURIComponent(enquiryText());
  window.location.href = href;
  Array.prototype.forEach.call(steps, function(f){ f.classList.remove("on"); });
  form.querySelector(".form-nav").hidden = true; $("stepCount").hidden = true; $("sent").hidden = false; $("stepBar").style.width = "100%";
  var se = makeEye($("sentEye"), {stroke:6}); openSlow(se);
});
$("back").addEventListener("click", function(){ showStep(step-1); });
$("copyBtn").addEventListener("click", function(){ var b = this; if(navigator.clipboard) navigator.clipboard.writeText("To: hello@noetis.in\n\n"+enquiryText()).then(function(){ b.textContent = "Copied"; }, function(){ b.textContent = "Copy failed"; }); });
$("again").addEventListener("click", function(){ form.reset(); Array.prototype.forEach.call(form.querySelectorAll(".chip"), function(c){ c.setAttribute("aria-pressed","false"); });
  $("sent").hidden = true; form.querySelector(".form-nav").hidden = false; $("stepCount").hidden = false; store.set("noetis-draft",""); showStep(1); });
function saveDraft(){ var d = data(); store.set("noetis-draft", JSON.stringify(d)); }
form.addEventListener("input", saveDraft);
try{ var dr = JSON.parse(store.get("noetis-draft")||"null"); if(dr){ $("f-name").value = dr.name||""; $("f-email").value = dr.email||""; $("f-company").value = dr.company||""; $("f-site").value = dr.site||""; $("f-when").value = dr.when||""; $("f-notes").value = dr.notes||"";
  (dr.svc||[]).forEach(preselect); Array.prototype.forEach.call($("stageChips").children, function(c){ if((dr.stage||[]).indexOf(c.textContent) > -1) c.setAttribute("aria-pressed","true"); }); } }catch(e){}

/* ======================================================================
   SCROLL LOOP: header, lit text, acronym, pillars, path, ink.
   ====================================================================== */
var ink = document.querySelector("#ink path"), inkLen = 4200, bookSec = $("book"), nameSec = $("name");
function onScroll(){
  onScrollHead();
  var vh = innerHeight;
  lits.forEach(function(l){ var r = l.el.getBoundingClientRect(), p = clamp((vh*.85 - r.top)/(r.height + vh*.35), 0, 1), n = Math.round(p*l.words.length*1.15); l.words.forEach(function(w,i){ w.classList.toggle("on", i < n); }); });
  if(!calm){
    var np = secProgress(nameSec), on = Math.floor(np*7.2);
    acRows.forEach(function(r,i){ r.classList.toggle("on", i < on); });
    if(on >= 2 && !acroOpen){ acroOpen = true; openSlow(acroEye); } else if(on < 2 && acroOpen){ acroOpen = false; tweenEye(acroEye, 0, 900); }
    var pp = secProgress(pilSec); setPillar(Math.min(PILLARS.length-1, Math.floor(pp*PILLARS.length)));
    var pr = pathEl.getBoundingClientRect(); pathEl.style.setProperty("--grow", clamp((vh*.7 - pr.top)/pr.height, 0, 1).toFixed(3));
    var br = bookSec.getBoundingClientRect(); ink.style.strokeDashoffset = (inkLen*(1-clamp((vh - br.top)/(vh*1.1), 0, 1))).toFixed(0);
  }
}
if(calm){ acRows.forEach(function(r){ r.classList.add("on"); }); acroEye.t = 1; draw(acroEye); setPillar(0); pathEl.style.setProperty("--grow",1); }
var ticking = false;
addEventListener("scroll", function(){ if(!ticking){ ticking = true; requestAnimationFrame(function(){ ticking = false; onScroll(); }); } }, {passive:true});
addEventListener("resize", onScroll);
sizeCanvas(); setPillar(0); onScroll();

/* Arriving from a service page (index.html?service=films#book) picks that service. */
try{ var fromSvc = new URLSearchParams(location.search).get("service"); SERVICES.forEach(function(x){ if(x.id === fromSvc) preselect(x.name); }); }catch(e){}

/* motion toggle */
var mb = $("motionBtn"); mb.textContent = calm ? "Turn motion on" : "Reduce motion";
mb.addEventListener("click", function(){ store.set("noetis-calm", calm ? "0" : "1"); location.reload(); });
})();
