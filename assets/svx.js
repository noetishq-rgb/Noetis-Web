/* NOETIS service journeys. Each service opens as its own scrolling page.
   As you scroll "How it works", scattered pixels gather into one object,
   piece by piece (one piece per step). Then the pieces close up, and the
   finished object comes alive. Every object, line and picture is NOETIS's own. */
(function(){
"use strict";
var root = document.getElementById("svx"); if(!root) return;
var calm = document.documentElement.classList.contains("calm") || matchMedia("(prefers-reduced-motion: reduce)").matches;
var $ = function(id){ return document.getElementById(id); };
var clamp = function(v,a,b){ return v < a ? a : v > b ? b : v; };
var smooth = function(t){ t = clamp(t,0,1); return t*t*(3-2*t); };

/* ---------- Content ---------- */
var S = [
 {id:"strategy", name:"Brand Strategy", sel:"Brand Strategy", cta:"Discuss your brand",
  head:["Give your brand a reason to be ","remembered."], sub:"For businesses with a good product, and a brand that doesn’t yet say why it’s different.",
  intro:["The making of a brand people ","can find."], obj:"lighthouse",
  ch:[["Understand","Start with the business, not the logo.","We learn your goals, your customers, your limits and what has already been tried."],
      ["Investigate","Read the category like an outsider.","Competitors, audience conversations and the gaps between them: what everyone says, and what nobody does."],
      ["Position","Find the place only you can own.","One clear position: who it’s for, why it matters and why you."],
      ["Express","Give it a voice people remember.","Narrative, messaging, tone of voice and identity direction, so it looks and sounds like itself everywhere."]],
  end:["Now people know ","why you."], gets:["Positioning and brand narrative","Audience and competitor landscape","Tone of voice and messaging framework","Identity direction"]},
 {id:"films", name:"Launch Films", sel:"Launch Films", cta:"Discuss your launch",
  head:["Make your entrance ","impossible to ignore."], sub:"For founders launching a product, a company or a raise.",
  intro:["The making of a launch ","worth watching."], obj:"projector",
  ch:[["Find the difference","One reason to care.","We pick apart what your product does and find the single angle the whole film can stand on."],
      ["Build the idea","One concept for the whole launch.","An idea big enough for the film, the cut-downs and the posts around it."],
      ["Write and board","Every shot agreed before we roll.","Script and storyboard, approved by you, so the shoot day holds no surprises."],
      ["Shoot and release","A film, and a plan for where it lands.","The hero film, cut-downs for each platform and a release plan. Shot on camera or made from scratch."]],
  end:["Lights up. ","You’re on."], gets:["Launch concept and script","Storyboard and creative direction","Hero launch film","Platform cut-downs and release plan"]},
 {id:"ugc", name:"UGC Campaigns", sel:"UGC Campaigns", cta:"Plan a campaign",
  head:["Turn people into part of ","your brand story."], sub:"For brands that want people to hear about them from someone they already trust.",
  intro:["The making of a campaign people ","join."], obj:"people",
  ch:[["Map trust","Find the voices your audience believes.","Creators and customers your audience listens to, not just the biggest numbers."],
      ["Shape the idea","Give people something worth saying.","A campaign idea creators want to make, and audiences want to be part of."],
      ["Brief creators","A fixed message, in their own voice.","Clear briefs, coordination and production, so it stays on message without sounding scripted."],
      ["Launch and learn","One campaign, read closely.","We publish to a plan, then review what earned attention, so the next one starts smarter."]],
  end:["Now people are ","talking."], gets:["Campaign concept and strategy","Creator shortlist with reasoning","Briefs, coordination and production","Publishing plan and campaign review"]},
 {id:"social", name:"Social & Content", sel:"Social & Content Strategy", cta:"Build your presence",
  head:["Build a presence people ","recognise."], sub:"For businesses posting regularly, without a clear identity or direction.",
  intro:["The making of a feed with a ","point of view."], obj:"phone",
  ch:[["Audit","See what’s working, and what’s noise.","A clear read of your channels: what people respond to, what they scroll past, and why."],
      ["Choose pillars","Own a few things, not everything.","The handful of themes you’ll be known for, and the role each channel plays."],
      ["Design formats","Recognisable before the logo.","Repeatable formats, voice and creative direction, so your posts feel like yours at a glance."],
      ["Run and review","Sharper every month.","Monthly calendars and reviews that keep the content consistent, and learning."]],
  end:["Now they ","recognise you."], gets:["Social audit","Content pillars and channel roles","Formats, voice and creative direction","Monthly calendars and reviews"]}
];

/* ---------- Objects: four parts each, drawn on a 220 x 300 board ---------- */
var GW = 44, GH = 60, PX = 5, BW = GW*PX, BH = GH*PX;
var off = document.createElement("canvas"); off.width = BW; off.height = BH; var o = off.getContext("2d");
function rr(x,y,w,h,r){ o.beginPath(); if(o.roundRect) o.roundRect(x,y,w,h,r||0); else o.rect(x,y,w,h); o.fill(); }
function dot(x,y,r){ o.beginPath(); o.arc(x,y,r,0,7); o.fill(); }
function cut(fn){ o.globalCompositeOperation = "destination-out"; fn(); o.globalCompositeOperation = "source-over"; }
function poly(pts){ o.beginPath(); o.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++) o.lineTo(pts[i][0],pts[i][1]); o.closePath(); o.fill(); }
var OBJ = {
  lighthouse:{ parts:[
    function(){ rr(24,262,172,26,6); rr(92,236,36,26,4); },
    function(){ poly([[84,112],[136,112],[156,262],[64,262]]); cut(function(){ poly([[70,170],[150,170],[152,184],[68,184]]); poly([[66,214],[154,214],[156,228],[64,228]]); }); },
    function(){ rr(66,102,88,10,3); rr(78,62,64,40,4); cut(function(){ rr(88,70,44,24,3); }); },
    function(){ poly([[70,62],[110,26],[150,62]]); dot(110,20,7); }],
    split:[0,10,18,26], light:[110,82] },
  projector:{ parts:[
    function(){ rr(152,142,48,46,6); rr(196,136,12,58,3); },
    function(){ rr(34,128,122,74,10); cut(function(){ rr(48,140,24,10,3); }); },
    function(){ o.beginPath(); o.arc(70,90,32,0,7); o.arc(70,90,9,0,7,true); o.fill("evenodd"); o.beginPath(); o.arc(132,90,32,0,7); o.arc(132,90,9,0,7,true); o.fill("evenodd"); cut(function(){ [70,132].forEach(function(cx){ for(var a=0;a<3;a++){ var an = a*2.094 - 1.57; dot(cx + Math.cos(an)*20, 90 + Math.sin(an)*20, 7.5); } }); }); },
    function(){ o.lineWidth = 10; o.lineCap = "round"; o.strokeStyle = "#fff"; o.beginPath(); o.moveTo(95,204); o.lineTo(54,286); o.moveTo(95,204); o.lineTo(95,288); o.moveTo(95,204); o.lineTo(136,286); o.stroke(); }],
    split:[22,0,-14,16], light:[208,165] },
  people:{ parts:[
    function(){ dot(110,156,24); o.beginPath(); o.ellipse(110,250,46,56,0,Math.PI,0); o.fill(); },
    function(){ rr(118,34,92,58,16); poly([[130,88],[124,116],[156,88]]); cut(function(){ dot(144,63,6); dot(164,63,6); dot(184,63,6); }); },
    function(){ dot(40,182,18); o.beginPath(); o.ellipse(40,256,34,44,0,Math.PI,0); o.fill(); dot(180,182,18); o.beginPath(); o.ellipse(180,256,34,44,0,Math.PI,0); o.fill(); },
    function(){ rr(6,262,208,12,4); }],
    split:[0,-14,0,14], light:[164,62] },
  phone:{ parts:[
    function(){ rr(46,16,128,270,20); cut(function(){ rr(56,30,108,242,12); }); },
    function(){ dot(82,58,13); rr(102,50,52,8,3); rr(102,64,34,6,3); },
    function(){ for(var y=0;y<3;y++) for(var x=0;x<3;x++) rr(62+x*33, 92+y*33, 29,29,3); },
    function(){ rr(62,200,95,40,5); cut(function(){ poly([[100,208],[100,232],[122,220]]); }); rr(74,252,72,8,4); }],
    split:[0,-10,0,10], light:[150,200] }
};
var built = {};
function build(name){
  if(built[name]) return built[name];
  var def = OBJ[name], owner = new Int8Array(GW*GH).fill(-1);
  def.parts.forEach(function(draw, k){
    o.clearRect(0,0,BW,BH); o.fillStyle = "#fff"; draw();
    var d = o.getImageData(0,0,BW,BH).data;
    for(var gy=0;gy<GH;gy++) for(var gx=0;gx<GW;gx++){ var i = gy*GW+gx; if(owner[i] >= 0) continue; var a = 0;
      for(var y=0;y<PX;y+=2) for(var x=0;x<PX;x+=2) a += d[((gy*PX+y)*BW + gx*PX+x)*4+3];
      if(a/(9*255) > .45) owner[i] = k; }
  });
  var P = [], seed = 7; function rnd(){ seed = (seed*16807) % 2147483647; return (seed-1)/2147483646; }
  for(var i=0;i<owner.length;i++) if(owner[i] >= 0){
    var a = rnd()*6.283, r = 8 + rnd()*26;
    P.push({k:owner[i], hx:i%GW, hy:Math.floor(i/GW), sx:GW/2 + Math.cos(a)*r, sy:GH*.5 + Math.sin(a)*r*1.1, d:rnd()*.45, ph:rnd()*6.28});
  }
  return (built[name] = {P:P, split:def.split, light:def.light});
}

/* ---------- Page ---------- */
var scroller = $("svxScroll"), pick = $("svxPick"), secNav = $("svxSec"), secBtns = secNav.querySelectorAll("[data-go]"), ind = $("svxInd"), progBar = $("svxProg");
pick.innerHTML = S.map(function(s, k){ return '<option value="'+k+'">'+s.name+'</option>'; }).join("");
pick.addEventListener("change", function(){ si = +pick.value; render(); });
var si = 0, lastFocus = null, cv, ctx, sec, steps, bar, bgc, finT = 0;
function em(a){ return a[0]+'<em>'+a[1]+'</em>'; }
function render(){
  var s = S[si];
  scroller.innerHTML =
    '<section class="sv-hero"><canvas class="sv-hero-bg" id="svBg" aria-hidden="true"></canvas><div class="sv-hero-in">'
    + '<p class="sv-k">0'+(si+1)+' · '+s.name+'</p><h2 class="sv-t" id="svxH">'+em(s.head)+'</h2><p class="sv-sub">'+s.sub+'</p>'
    + '<div class="sv-ctas"><button type="button" class="btn" data-how>How it works <span aria-hidden="true">↓</span></button><button type="button" class="btn-line" data-book>'+s.cta+'</button></div></div></section>'
    + '<section class="sv-fx" id="svFx"><div class="sv-stage"><div class="sv-art"><canvas id="svCv" aria-hidden="true"></canvas><div class="sv-bar" id="svBar"><i></i></div></div><div class="sv-steps" id="svSteps">'
    + '<div class="sv-step" data-r="0,.12"><p class="sv-k">How it works</p><h3 class="sv-h">'+em(s.intro)+'</h3></div>'
    + s.ch.map(function(c, k){ var a = .12 + k*.15; return '<div class="sv-step" data-r="'+a.toFixed(2)+','+(a+.15).toFixed(2)+'"><p class="sv-k">0'+(k+1)+' · '+c[0]+'</p><h3 class="sv-h3">'+c[1]+'</h3><p class="sv-p">'+c[2]+'</p></div>'; }).join("")
    + '<div class="sv-step" data-r=".72,.84"><h3 class="sv-h">Put them <em>together.</em></h3></div>'
    + '<div class="sv-step" data-r=".84,1.01"><h3 class="sv-h">'+em(s.end)+'</h3></div>'
    + '</div></div></section>'
    + '<section class="sv-get" id="svGet"><div><p class="sv-k">What you get</p><h3 class="sv-h">'+s.name+', <em>end to end.</em></h3><p class="sv-p">Every engagement is scoped to your brand, in writing, before anything starts.</p></div>'
    + '<div><ul>'+s.gets.map(function(g){ return '<li>'+g+'</li>'; }).join("")+'</ul><div class="sv-ctas"><button type="button" class="btn" data-book>'+s.cta+' <span aria-hidden="true">→</span></button><button type="button" class="btn-line" data-next>Next: '+S[(si+1)%S.length].name+'</button></div></div></section>';
  cv = $("svCv"); ctx = cv.getContext("2d"); sec = $("svFx"); bar = $("svBar"); bgc = $("svBg");
  steps = Array.prototype.slice.call(document.querySelectorAll("#svSteps .sv-step")).map(function(el){ var r = el.dataset.r.split(","); return {el:el, a:+r[0], b:+r[1]}; });
  pick.value = si; curSec = -1;
  scroller.scrollTop = 0; size(); drawBg(); onScroll();
}
function size(){
  if(!cv) return; var box = cv.parentNode.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  var cell = Math.max(4, Math.floor(Math.min(box.width/GW, (box.height-30)/GH)));
  cv.width = cell*GW*dpr; cv.height = cell*GH*dpr; cv.style.width = cell*GW+"px"; cv.style.height = cell*GH+"px"; cv.cell = cell; ctx.setTransform(dpr,0,0,dpr,0,0);
}
function col(gy, a){ var k = gy/(GH-1); return "rgba("+Math.round(207+39*k)+","+Math.round(92+139*k)+","+Math.round(71+122*k)+","+a.toFixed(3)+")"; }
function drawBg(){ /* a large, faint, finished object behind the hero */
  var ob = build(S[si].obj), c = bgc.getContext("2d"); bgc.width = GW; bgc.height = GH;
  ob.P.forEach(function(q){ c.fillStyle = col(q.hy, 1); c.fillRect(q.hx, q.hy, 1, 1); });
}

/* progress of the scroll through "How it works" */
var prog = 0;
function onScroll(){
  if(!sec) return;
  var top = sec.offsetTop, span = sec.offsetHeight - scroller.clientHeight;
  prog = clamp((scroller.scrollTop - top)/span, 0, 1);
  steps.forEach(function(s){ s.el.classList.toggle("on", prog >= s.a && prog < s.b); });
  bar.firstChild.style.transform = "scaleX("+prog.toFixed(3)+")";
  if(prog < .84) finT = 0;
  /* which of the three sections we are in */
  var y = scroller.scrollTop + scroller.clientHeight*.5, g = $("svGet");
  setSec(y < sec.offsetTop ? 0 : (g && y >= g.offsetTop ? 2 : 1));
  var max = scroller.scrollHeight - scroller.clientHeight; progBar.style.transform = "scaleX("+(max > 0 ? scroller.scrollTop/max : 0).toFixed(3)+")";
  run();
}
var curSec = -1;
function setSec(k){
  if(k === curSec) return; curSec = k;
  Array.prototype.forEach.call(secBtns, function(b, j){ b.classList.toggle("on", j === k); if(j === k) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
  var b = secBtns[k]; ind.style.width = b.offsetWidth+"px"; ind.style.transform = "translateX("+b.offsetLeft+"px)";
}
function goSec(k){
  var t = k === 0 ? 0 : k === 1 ? sec.offsetTop + (sec.offsetHeight - scroller.clientHeight)*.2 : $("svGet").offsetTop - 60;
  scroller.scrollTo({top: t, behavior: calm ? "auto" : "smooth"});
}
scroller.addEventListener("scroll", onScroll, {passive:true});

/* ---------- Drawing ---------- */
var raf = 0;
function run(){ if(!raf && !root.hidden) raf = requestAnimationFrame(frame); }
function frame(now){
  raf = 0; if(!cv || root.hidden) return;
  var ob = build(S[si].obj), cell = cv.cell, W = cell*GW, H = cell*GH, t = now/1000, s = cell*.76;
  ctx.clearRect(0,0,W,H);
  var together = smooth((prog - .72)/.1), fin = prog >= .84, k, i;
  if(fin && !finT) finT = now;
  var ft = fin ? (now - finT)/1000 : 0;
  /* finale light, under the pixels */
  if(fin) finale(ob, cell, W, H, ft, t, true);
  for(i=0;i<ob.P.length;i++){
    var q = ob.P[i]; k = q.k;
    var a = smooth((prog - (.12 + k*.15))/.11);              /* this part's own step */
    var m = calm ? (a > 0 ? 1 : 0) : smooth((a - q.d)/(1 - .45));
    if(a <= 0) continue;
    var gap = ob.split[k]*(1 - together)*.2;                  /* parts float apart until "together" */
    var jx = calm ? 0 : Math.sin(t*1.3 + q.ph)*.35*(1-m), jy = calm ? 0 : Math.cos(t*1.1 + q.ph)*.35*(1-m);
    var x = q.sx + (q.hx - q.sx)*m + jx, y = q.sy + (q.hy + gap - q.sy)*m + jy;
    if(fin && !calm){ var on2 = smooth(ft/1.2), ob2 = S[si].obj;   /* the finished object moves */
      if(ob2 === "people"){ if(k === 1) y += Math.sin(t*2.2)*.9*on2; else if(k !== 3) y -= Math.abs(Math.sin(t*3 + (q.hx < 15 ? 0 : q.hx > 29 ? 2.1 : 1)))*1.1*on2; }
      if(ob2 === "phone" && k === 2){ y -= ((t*4) % 6.6)*on2; if(y < 18) y += 19.8; }
      if(ob2 === "lighthouse" && k === 2) alpha = Math.min(1, alpha*(.7 + .3*Math.sin(t*4)));
      if(ob2 === "projector" && k === 2){ var cx0 = q.hx < 20 ? 14 : 26.4, cy0 = 18, an = t*1.6*on2, dx = x - cx0, dy = y - cy0; x = cx0 + dx*Math.cos(an) - dy*Math.sin(an); y = cy0 + dx*Math.sin(an) + dy*Math.cos(an); }
    }
    var alpha = Math.min(1, a*3)*(.35 + .65*m);
    if(fin && !calm) alpha *= .9 + .1*Math.sin(t*3 + q.ph);
    ctx.fillStyle = col(q.hy, alpha);
    var sz = s*(.6 + .4*m);
    ctx.fillRect(x*cell + (cell - sz)/2, y*cell + (cell - sz)/2, sz, sz);
  }
  if(fin) finale(ob, cell, W, H, ft, t, false);
  if(!calm && (prog > 0 && prog < 1 || fin)) raf = requestAnimationFrame(frame);
}
/* Each object comes alive its own way. */
function finale(ob, cell, W, H, ft, t, under){
  var L = ob.light, lx = L[0]/PX*cell, ly = L[1]/PX*cell, on = smooth(ft/1.2), obj = S[si].obj, sq = cell*.6;
  if(obj === "lighthouse" && under){
    var sw = Math.sin(t*.9)*.5;
    [-1,1].forEach(function(dir){ var g = ctx.createLinearGradient(lx,ly,lx+dir*W*.6,ly); g.addColorStop(0,"rgba(246,231,193,"+(.42*on)+")"); g.addColorStop(1,"rgba(246,231,193,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(lx,ly); ctx.lineTo(lx+dir*W*.7, ly-H*(.08+.05*sw*dir)); ctx.lineTo(lx+dir*W*.7, ly+H*(.08-.05*sw*dir)); ctx.fill(); });
  }
  if(obj === "projector" && under){
    var g2 = ctx.createLinearGradient(lx,ly,W,ly); g2.addColorStop(0,"rgba(246,231,193,"+(.5*on)+")"); g2.addColorStop(1,"rgba(246,231,193,"+(.06*on)+")");
    ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(lx,ly-cell); ctx.lineTo(W,ly-H*.2); ctx.lineTo(W,ly+H*.2); ctx.lineTo(lx,ly+cell); ctx.fill();
  }
  if(under || calm) return;
  /* pixels that rise from the object: attention, sparks, hearts, likes */
  var n = obj === "lighthouse" ? 0 : 22;
  for(var j=0;j<n;j++){
    var life = ((ft*.45 + j/n) % 1), sx = lx + Math.sin(j*12.9)*cell*6, sy = ly - life*H*.55;
    if(obj === "projector"){ sx = lx + life*(W - lx); sy = ly + Math.sin(j*7.1)*H*.16*life; }
    ctx.fillStyle = j % 3 ? "rgba(246,231,193,"+((1-life)*on).toFixed(3)+")" : "rgba(207,92,71,"+((1-life)*on).toFixed(3)+")";
    if(obj === "people" && j % 2 === 0){ heart(sx, sy, cell*.5, (1-life)*on); continue; }
    ctx.fillRect(sx, sy, sq, sq);
  }
}
function heart(x, y, c, a){ ctx.fillStyle = "rgba(207,92,71,"+a.toFixed(3)+")"; [[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(function(p){ ctx.fillRect(x + p[0]*c, y + p[1]*c, c*.86, c*.86); }); }

/* ---------- Open, close, actions ---------- */
function open(k, x, y){
  si = k; lastFocus = document.activeElement;
  root.style.setProperty("--cx", (x != null ? x : innerWidth/2)+"px"); root.style.setProperty("--cy", (y != null ? y : innerHeight/2)+"px");
  root.hidden = false; document.body.style.overflow = "hidden"; render();
  if(!pushed){ try{ history.pushState({svx:1}, ""); pushed = true; }catch(e){} }
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ root.classList.add("open"); size(); curSec = -1; onScroll(); }); });
  $("svxClose").focus({preventScroll:true});
}
var pushed = false;
function close(fromHistory){
  if(root.hidden) return;
  if(pushed && fromHistory !== true){ pushed = false; history.back(); return; } /* popstate closes it */
  pushed = false;
  root.classList.remove("open"); document.body.style.overflow = ""; setTimeout(function(){ root.hidden = true; }, calm ? 0 : 650); if(lastFocus) lastFocus.focus({preventScroll:true}); }
function book(){ var sel = $("f-svc"); if(sel){ sel.value = S[si].sel; sel.dispatchEvent(new Event("change")); } close(); setTimeout(function(){ var t = $("talk"); if(t) scrollTo({top: t.getBoundingClientRect().top + scrollY - 70, behavior: calm ? "auto" : "smooth"}); }, 350); }
root.addEventListener("click", function(e){
  var b;
  if((b = e.target.closest("[data-go]"))){ goSec(+b.dataset.go); return; }
  if(e.target.closest("[data-book]") || e.target.closest("#svxBook")){ book(); return; }
  if(e.target.closest("[data-next]")){ si = (si+1)%S.length; render(); return; }
  if(e.target.closest("[data-how]")){ goSec(1); }
});
$("svxClose").addEventListener("click", close);
$("svxBack").addEventListener("click", close);
addEventListener("popstate", function(){ if(!root.hidden){ pushed = false; close(true); } });
document.addEventListener("keydown", function(e){
  if(root.hidden) return;
  if(e.key === "Escape") close();
  if(e.key === "Tab"){ /* keep focus inside the open service */
    var f = Array.prototype.filter.call(root.querySelectorAll("button,a[href]"), function(el){ return el.offsetParent; });
    if(!f.length) return; var a = f[0], z = f[f.length-1];
    if(e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); }
    else if(!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); }
  }
});
addEventListener("resize", function(){ if(!root.hidden){ size(); run(); } });

/* ---------- The same objects, small, beside the services list ---------- */
(function(){
  var vis = document.getElementById("svcVis"); if(!vis) return;
  var cards = vis.querySelectorAll(".sv");
  Array.prototype.forEach.call(cards, function(card, k){
    var s = S[k]; if(!s) return;
    var old = card.querySelector("svg"); if(old) old.remove();
    var c = document.createElement("canvas"); c.className = "sv-px"; card.insertBefore(c, card.firstChild);
    var g = c.getContext("2d"), ob = build(s.obj), start = 0, rq = 0;
    function draw(now){
      rq = 0; var box = card.getBoundingClientRect(); if(!box.width) return;
      var dpr = Math.min(2, devicePixelRatio || 1), cell = Math.max(3, Math.floor(Math.min(box.width/GW, (box.height - 40)/GH)));
      var W = cell*GW, H = cell*GH; if(c.width !== W*dpr){ c.width = W*dpr; c.height = H*dpr; c.style.width = W+"px"; c.style.height = H+"px"; }
      g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,W,H);
      var p = calm ? 1 : clamp((now - start)/1600, 0, 1), sz = cell*.74;
      ob.P.forEach(function(q){
        var m = smooth((p - q.d*.6 - q.k*.08)/.5), x = q.sx + (q.hx - q.sx)*m, y = q.sy + (q.hy - q.sy)*m;
        g.fillStyle = col(q.hy, .25 + .75*m); var z = sz*(.55 + .45*m);
        g.fillRect(x*cell + (cell - z)/2, y*cell + (cell - z)/2, z, z);
      });
      if(p < 1) rq = requestAnimationFrame(draw);
    }
    function play(){ start = performance.now(); if(!rq) rq = requestAnimationFrame(draw); }
    new MutationObserver(function(){ if(card.classList.contains("on")) play(); }).observe(card, {attributes:true, attributeFilter:["class"]});
    if("IntersectionObserver" in window){ var seen = false; new IntersectionObserver(function(es){ if(es[0].isIntersecting && !seen && card.classList.contains("on")){ seen = true; play(); } }, {threshold:.3}).observe(vis); }
    addEventListener("resize", function(){ if(!rq) rq = requestAnimationFrame(draw); });
    play();
  });
  /* On phones there is no hover: the objects take turns while the list is on screen */
  var phone = matchMedia("(max-width:600px)"), turn = 0, timer = 0;
  function rotate(){ if(!phone.matches) return; turn = (turn + 1) % cards.length; Array.prototype.forEach.call(cards, function(c, j){ c.classList.toggle("on", j === turn); }); }
  if("IntersectionObserver" in window) new IntersectionObserver(function(es){ clearInterval(timer); if(es[0].isIntersecting && phone.matches && !calm) timer = setInterval(rotate, 3600); }).observe(vis);
})();

window.NOETIS_SVX = { open: function(id, x, y){ var k = typeof id === "number" ? id : S.findIndex(function(s){ return s.id === id; }); if(k >= 0) open(k, x, y); } };
})();
