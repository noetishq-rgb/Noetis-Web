/* NOETIS, immersive edition.
   One field of light carries the whole opening: the internet's noise, the eye
   that notices, and the five ideas (network, ripple, grid, scan, story line)
   as states of the same points. Shared eyes and menu come from site.js. */
(function(){
"use strict";
var N = window.NOETIS; if(!N) return;
var $ = N.$, calm = N.calm, clamp = N.clamp, lerp = N.lerp;
var fine = N.fine, small = matchMedia("(max-width:860px)").matches;
function smooth(t){ t = clamp(t,0,1); return t*t*(3-2*t); }
function rnd(seed){ return function(){ seed = (seed*16807) % 2147483647; return (seed-1)/2147483646; }; }

/* ======================================================================
   SCENES: the field is 880vh tall; each scene owns a slice of it.
   ====================================================================== */
var SCENES = [
  {n:"00", name:"Noise",        to:0},     /* removed at Hq's request: the page opens on Notice */
  {n:"01", name:"NOETIS",       to:.12},
  {n:"02", name:"Network",      to:.26, L:0},
  {n:"02", name:"Engagement",   to:.40, L:2},
  {n:"02", name:"Trust",        to:.54, L:3},
  {n:"02", name:"Intelligence", to:.68, L:4},
  {n:"02", name:"Storytelling", to:.86, L:5},
  {n:"02", name:"Five ideas",   to:1.01}
];
var field = $("top"), cv = $("fieldCv"), ctx = cv.getContext("2d");
var scenesEl = Array.prototype.slice.call(document.querySelectorAll(".sc"));
var eyeC = document.querySelector(".eye-c"), bigEye = N.makeEye($("bigEye"), {stroke:5.6});
var pilIx = $("pilIx"), pilItems = Array.prototype.slice.call(pilIx.querySelectorAll("li"));
/* Pillar index: rail, gliding dot, words that wake as you pass them, a rolling counter */
(function(){
  pilItems.forEach(function(li){ var b = li.querySelector("b"), t = b && b.nextSibling; if(t && t.nodeType === 3){ var sp = document.createElement("span"); sp.textContent = t.textContent; li.replaceChild(sp, t); } });
  var rail = document.createElement("li"); rail.className = "pil-rail"; rail.setAttribute("aria-hidden", "true"); rail.innerHTML = "<i></i><em></em>"; pilIx.insertBefore(rail, pilIx.firstChild);
  var cnt = document.createElement("li"); cnt.className = "pil-cnt"; cnt.innerHTML = '<span class="pil-roll"><span>01</span><span>02</span><span>03</span><span>04</span><span>05</span></span><span class="pil-of">/ 05</span>'; pilIx.appendChild(cnt);
})();
var pilT = 0, pilV = 0, pilRaf = 0, pilLast = 0;
function pilApply(v){
  pilIx.style.setProperty("--pi", v.toFixed(4)); pilIx.style.setProperty("--fill", (v/4).toFixed(4));
  pilItems.forEach(function(li, j){ var d = Math.abs(j - v), lit = Math.max(0, 1 - d); lit = lit*lit*(3 - 2*lit); li.style.setProperty("--lit", lit.toFixed(3)); li.style.setProperty("--past", (j < v ? 1 : 0)); });
}
function pilStep(now){ var dt = Math.min(.05, (now - (pilLast || now))/1000); pilLast = now; pilV += (pilT - pilV)*(1 - Math.exp(-dt*6.5)); if(Math.abs(pilT - pilV) < .0008) pilV = pilT; pilApply(pilV); if(pilV !== pilT) pilRaf = requestAnimationFrame(pilStep); else { pilRaf = 0; pilLast = 0; } }
function pilGo(t){ pilT = t; if(calm){ pilV = t; pilApply(t); return; } if(!pilRaf) pilRaf = requestAnimationFrame(pilStep); }
var W = 0, H = 0, dpr = 1, scene = -1, local = 0, ptr = {x:-999, y:-999, on:false}, ripples = [], eyeOpened = false;

/* ---------- Points ---------- */
var NOISE = ["Sponsored","For you","Swipe up","50% off","Trending","Link in bio","Limited time","Going viral","New drop","POV:","Don’t miss this","Tap to see more","Wait for it","10 tips","Breaking:","seen 3h ago","3 new notifications","You won’t believe"];
var MEANING = ["a reason","a person","a story","a feeling","a memory","meaning","trust","someone","why","care","listen","remember","human","notice"];
var r = rnd(11), P = [], COUNT = small ? 200 : 380, NODES = small ? 42 : 72, WORDS = 0;
for(var i=0;i<COUNT;i++) P.push({x:0, y:0, vx:0, vy:0, rx:r(), ry:r(), ph:r()*6.28, sp:.3+r()*.7, s:.6+r()*1.5, w: i < WORDS ? NOISE[i % NOISE.length] : null, m: MEANING[i % MEANING.length], lens:0, node: i >= WORDS && i < WORDS + NODES, sig:false, lit:0, a:0});
var nodes = P.filter(function(p){ return p.node; });
var sigs = [];

/* Layout targets for each scene, recomputed on resize. */
var storyPts = [], storyLen = 0;
function layout(){
  var b = cv.getBoundingClientRect(); W = b.width; H = b.height; dpr = Math.min(small ? 1.5 : 1.75, devicePixelRatio || 1);
  cv.width = Math.round(W*dpr); cv.height = Math.round(H*dpr);
  var R0 = Math.min(W,H)*.42, cx = W/2, cy = H/2;
  /* network: jittered grid of nodes; trust: exact grid */
  var cols = small ? 6 : 12, rows = Math.ceil(nodes.length/cols), gw = W*(small ? .78 : .72), gh = H*(small ? .5 : .56), gx = (W-gw)/2, gy = H*(small ? .2 : .14);
  var rj = rnd(5);
  nodes.forEach(function(p, k){
    var c = k % cols, rr = Math.floor(k/cols);
    p.gx = gx + (cols > 1 ? c/(cols-1) : .5)*gw; p.gy = gy + (rows > 1 ? rr/(rows-1) : .5)*gh;
    p.nx = p.gx + (rj()-.5)*gw/cols*1.6; p.ny = p.gy + (rj()-.5)*gh/rows*1.7;
  });
  /* signals: the nodes nearest to a few chosen spots. The first three, left of
     centre, are the ones the story line threads before it becomes the eye. */
  nodes.forEach(function(p){ p.sig = false; });
  sigs = [[.14,.30],[.27,.62],[.38,.26],[.62,.30],[.74,.62],[.86,.34],[.56,.70]].map(function(q){
    var best = null, bd = 1e9; nodes.forEach(function(p){ if(p.sig) return; var d = Math.hypot(p.gx - q[0]*W, p.gy - q[1]*H); if(d < bd){ bd = d; best = p; } });
    best.sig = true; return best; });
  P.forEach(function(p){
    p.ox = p.rx*W; p.oy = p.ry*H;                                   /* noise */
    var dx = p.ox-cx, dy = p.oy-cy, d = Math.hypot(dx,dy) || 1;        /* notice: the eye clears a space */
    var k = d < R0 ? (R0 + (R0-d)*.6)/d : 1; p.cx2 = cx + dx*k; p.cy2 = cy + dy*k;
    if(!p.x){ p.x = p.ox; p.y = p.oy; }
  });
  /* storytelling: one line through the signals that ends as the eye */
  var S = eyeC.offsetWidth || Math.min(W,H)*.25, ex = cx, ey = cy, x0 = ex - S*.35, x1 = ex + S*.35;
  var path = [[W*.02, H*.5]].concat(sigs.slice(0,3).map(function(p){ return [p.gx, p.gy]; })).concat([[x0 - S*.4, ey + S*.1], [x0, ey]]);
  var pts = [];
  for(var s=0;s<path.length-1;s++){
    var a = path[Math.max(0,s-1)], b0 = path[s], c0 = path[s+1], d0 = path[Math.min(path.length-1,s+2)];
    for(var t=0;t<1;t+=.04){ var t2=t*t, t3=t2*t;
      pts.push([.5*((2*b0[0])+(-a[0]+c0[0])*t+(2*a[0]-5*b0[0]+4*c0[0]-d0[0])*t2+(-a[0]+3*b0[0]-3*c0[0]+d0[0])*t3), .5*((2*b0[1])+(-a[1]+c0[1])*t+(2*a[1]-5*b0[1]+4*c0[1]-d0[1])*t2+(-a[1]+3*b0[1]-3*c0[1]+d0[1])*t3)]); }
  }
  /* the almond, same proportions as the eye: top lid then bottom lid */
  for(var u=0;u<=1;u+=.02){ var q=1-u; pts.push([q*q*x0 + 2*q*u*ex + u*u*x1, q*q*ey + 2*q*u*(ey - S*.35) + u*u*ey]); }
  for(var v=0;v<=1;v+=.02){ var q2=1-v; pts.push([q2*q2*x1 + 2*q2*v*ex + v*v*x0, q2*q2*ey + 2*q2*v*(ey + S*.33) + v*v*ey]); }
  storyPts = pts; storyLen = 0; var acc = [0];
  for(var j=1;j<pts.length;j++){ storyLen += Math.hypot(pts[j][0]-pts[j-1][0], pts[j][1]-pts[j-1][1]); acc.push(storyLen); }
  storyPts.acc = acc;
}

/* ---------- Drawing ---------- */
var t0 = performance.now();
function draw(now){
  var t = (now - t0)/1000, cx = W/2, cy = H/2;
  ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
  var dt = Math.min(.05, Math.max(.001, (now - (draw.last || now))/1000)); draw.last = now;
  var s = scene, L = local, follow = calm ? 1 : 1 - Math.exp(-dt*3.6), fade = calm ? 1 : 1 - Math.exp(-dt*3.2), fast = 1 - Math.exp(-dt*12);
  var scanX = s === 5 ? ((t*.22) % 1.3 - .15)*W : -999;

  /* targets */
  P.forEach(function(p){
    var tx, ty, ta;
    if(s <= 0){ tx = p.ox + (calm ? 0 : Math.sin(t*p.sp + p.ph)*14); ty = calm ? p.oy : ((p.oy - t*10*p.sp) % (H+40) + H + 40) % (H+40) - 20; if(Math.abs(ty - p.y) > H*.5) p.y = ty; ta = p.w ? .5 : .32; }
    else if(s === 1){ tx = p.cx2 + (calm ? 0 : Math.sin(t*p.sp + p.ph)*6); ty = p.cy2 + (calm ? 0 : Math.cos(t*p.sp + p.ph)*6); ta = p.w ? .16 : .2; }
    else if(p.node){
      if(s <= 3){ tx = p.nx; ty = p.ny; } else { tx = p.gx; ty = p.gy; }
      ta = s >= 6 ? (p.sig ? 1 : .12) : (s === 5 ? (p.sig ? .9 : .4) : .9);
    } else { tx = p.ox; ty = p.oy; ta = s >= 6 ? 0 : .07; }
    /* pointer: the gaze pushes noise aside; in trust it disturbs the grid */
    if(ptr.on && !calm && (s <= 1 || s === 4 || (s === 2 && p.node))){
      var dx = p.x - ptr.x, dy = p.y - ptr.y, d = Math.hypot(dx,dy);
      var rad = s === 4 ? 120 : 130;
      if(d < rad && d > .1){ var f = (rad - d)/rad; tx += dx/d*f*(s === 4 ? 70 : 46); ty += dy/d*f*(s === 4 ? 70 : 46); }
      p.lens = lerp(p.lens, s <= 1 && p.w && d < 110 ? 1 : 0, .12);
    } else p.lens = lerp(p.lens, 0, .1);
    p.x = lerp(p.x, tx, s <= 0 && !calm ? fast : follow); p.y = lerp(p.y, ty, s <= 0 && !calm ? fast : follow); p.a = lerp(p.a, ta, fade);
    if(s === 5 && Math.abs(p.x - scanX) < 26 && p.sig) p.lit = 1;
    p.lit *= s === 5 ? .995 : (s >= 6 ? 1 : .9);
  });

  /* network lines, and the pointer joins the network */
  if(s >= 2 && s <= 5){
    var lim = s >= 4 ? Math.min(W,H)*.09 : Math.min(W,H)*.13;
    ctx.lineWidth = 1;
    for(var a=0;a<nodes.length;a++){ var A = nodes[a];
      for(var b=a+1;b<nodes.length;b++){ var B = nodes[b], dd = Math.hypot(A.x-B.x, A.y-B.y);
        if(dd < lim){ var al = (1 - dd/lim)*(s === 5 ? .14 : .42)*Math.min(A.a,B.a); ctx.strokeStyle = "rgba(246,231,193,"+al.toFixed(3)+")"; ctx.beginPath(); ctx.moveTo(A.x,A.y); ctx.lineTo(B.x,B.y); ctx.stroke(); } } }
    if(s === 2 && ptr.on){ nodes.forEach(function(A){ var dd = Math.hypot(A.x-ptr.x, A.y-ptr.y); if(dd < lim*1.4){ ctx.strokeStyle = "rgba(207,92,71,"+((1-dd/(lim*1.4))*.8).toFixed(3)+")"; ctx.beginPath(); ctx.moveTo(A.x,A.y); ctx.lineTo(ptr.x,ptr.y); ctx.stroke(); } }); ctx.fillStyle = "#cf5c47"; ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 4, 0, 7); ctx.fill(); }
  }

  /* engagement: ripples from the centre and from every click */
  if(s === 3){
    if(!calm && (!ripples.length || now - ripples[ripples.length-1].t > 2600)) ripples.push({x:cx, y:cy, t:now, auto:true});
  }
  ripples = ripples.filter(function(rp){ var k = (now - rp.t)/2600; return k < 1 && s === 3; });
  var ringR = ripples.map(function(rp){ var k = Math.max(0, (now - rp.t)/2600); return {x:rp.x, y:rp.y, r:k*Math.max(W,H)*.75, k:k}; });
  ringR.forEach(function(q){ ctx.strokeStyle = "rgba(207,92,71,"+((1-q.k)*.5).toFixed(3)+")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 7); ctx.stroke(); });

  /* points */
  P.forEach(function(p){
    if(p.a < .01) return;
    var boost = 0;
    ringR.forEach(function(q){ var dd = Math.abs(Math.hypot(p.x-q.x, p.y-q.y) - q.r); if(dd < 30) boost = Math.max(boost, (1 - dd/30)*(1-q.k)); });
    if(p.w && s <= 1){
      var lens = p.lens;
      ctx.font = lens > .5 ? "italic 500 "+(17+lens*5).toFixed(1)+"px Cormorant Garamond, serif" : "500 11px JetBrains Mono, monospace";
      ctx.fillStyle = lens > .5 ? "rgba(246,231,193,"+(.6+lens*.4).toFixed(3)+")" : "rgba(246,231,193,"+(p.a*(1-lens)).toFixed(3)+")";
      ctx.fillText(lens > .5 ? p.m : p.w, p.x, p.y);
      return;
    }
    var red = p.sig && (s >= 6 || p.lit > .05);
    var size = p.node && s >= 2 ? 2.2 + boost*3.5 + (red ? 1.8 : 0) : p.s;
    ctx.fillStyle = red ? "rgba(207,92,71,"+Math.max(p.a, p.lit).toFixed(3)+")" : "rgba(246,231,193,"+Math.min(1, p.a + boost*.6).toFixed(3)+")";
    if(s === 4 && p.node){ ctx.fillRect(p.x-size, p.y-size, size*2, size*2); }
    else { ctx.beginPath(); ctx.arc(p.x, p.y, size, 0, 7); ctx.fill(); }
  });

  /* intelligence: the scan */
  if(s === 5 && !calm){ var g = ctx.createLinearGradient(scanX-60,0,scanX,0); g.addColorStop(0,"rgba(246,231,193,0)"); g.addColorStop(1,"rgba(246,231,193,.12)"); ctx.fillStyle = g; ctx.fillRect(scanX-60,0,60,H); ctx.fillStyle = "rgba(246,231,193,.5)"; ctx.fillRect(scanX,0,1,H); }
  if(s === 5 && calm) sigs.forEach(function(p){ p.lit = 1; });

  /* storytelling: the line through the signals becomes the eye */
  if(s === 6 && storyPts.length){
    var want = smooth(L*1.25)*storyLen, acc = storyPts.acc;
    ctx.strokeStyle = "#F6E7C1"; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(storyPts[0][0], storyPts[0][1]);
    for(var j=1;j<storyPts.length && acc[j] <= want;j++) ctx.lineTo(storyPts[j][0], storyPts[j][1]);
    ctx.stroke();
    var tip = storyPts[Math.min(j, storyPts.length-1)]; ctx.fillStyle = "#cf5c47"; ctx.beginPath(); ctx.arc(tip[0], tip[1], 3.5, 0, 7); ctx.fill();
    var done = want >= storyLen*.995;
    eyeC.classList.toggle("on", done);
    if(done && !eyeOpened){ eyeOpened = true; bigEye.t = .02; N.openSlow(bigEye, function(){ bigEye.blinks = true; }); }
  }
}

/* ---------- The hero eye sits in the O of the wordmark ---------- */
/* Closed with lashes, like the logo; now and then it opens, looks, and closes again. */
var heroEye = N.makeEye($("heroEye"), {stroke:5.6});
function heroCycle(){ if(calm) return; setTimeout(function(){ var hx = document.querySelector(".hx"); if(hx && !hx.classList.contains("hx-in")) return heroCycle(); N.tweenEye(heroEye, .3, 1800, function(){ setTimeout(function(){ N.tweenEye(heroEye, 1, 2600, function(){ setTimeout(function(){ N.tweenEye(heroEye, 0, 2000, heroCycle); }, 3000); }); }, 600); }); }, 7000 + Math.random()*5000); }
heroCycle();

/* ---------- (legacy) The eye flies into the O of the wordmark at Notice ---------- */
function placeEye(inO){
  if(!inO){ eyeC.style.removeProperty("--ex"); eyeC.style.removeProperty("--ey"); eyeC.style.removeProperty("--es"); return; }
  return;
  var m = null, st = cv.getBoundingClientRect(), w = m.width*.142;
  eyeC.style.setProperty("--ex", (m.left - st.left + m.width*(.2115 + .071))+"px"); eyeC.style.setProperty("--ey", (m.top - st.top + m.height/2)+"px"); eyeC.style.setProperty("--es", w+"px");
}
/* ---------- Scene switching ---------- */
function progress(el){ var b = el.getBoundingClientRect(), h = el.offsetHeight - innerHeight; return h > 0 ? clamp(-b.top/h, 0, 1) : 0; }
function onField(){
  var p = progress(field), s = 0; while(s < SCENES.length-1 && p >= SCENES[s].to) s++;
  var from = s ? SCENES[s-1].to : 0; local = clamp((p - from)/(SCENES[s].to - from), 0, 1);
  if(s !== scene){
    scene = s; scenesEl.forEach(function(el){ el.classList.toggle("on", +el.dataset.s === s); });
    /* the eye: opens at Notice, sits above the wordmark, rests during the ideas, returns as the story's end */
    eyeC.classList.toggle("on", s === 1 || s === 7); if(s === 1 || s === 7) eyeC.style.setProperty("--ey", small ? "30%" : "28%");
    if(s === 1 && !eyeOpened){ eyeOpened = true; N.openSlow(bigEye, function(){ bigEye.blinks = true; }); }
    if(s === 6){ eyeOpened = false; bigEye.t = 0; }
    if(s === 7){ bigEye.t = 1; }
    if(s !== 6 && s !== 1 && s !== 7) eyeOpened = false;
  }
  var inField = field.getBoundingClientRect().bottom > innerHeight*.5;
  var c = inField ? SCENES[s] : (document.getElementById("talk").getBoundingClientRect().top < innerHeight*.5 ? {n:"05", name:"Let’s talk"} : document.getElementById("about").getBoundingClientRect().top < innerHeight*.5 ? {n:"04", name:"About"} : document.getElementById("how").getBoundingClientRect().top < innerHeight*.5 ? {n:"03", name:"Method"} : {n:"03", name:"Services"});
  pilIx.classList.toggle("on", inField && s >= 2 && s <= 6);
  /* scene words follow the scroll itself: they drift in and out instead of switching */
  if(!calm) scenesEl.forEach(function(el){
    var k = +el.dataset.s, a = k ? SCENES[k-1].to : 0, b = SCENES[k].to, span = b - a, q = (p - a)/span;
    var inA = k <= 1 ? 1 : smooth(q/.14), outA = k >= 7 ? 1 : smooth((1 - q)/.14), o = q < 0 || q > 1 ? 0 : Math.min(inA, outA);
    el.style.opacity = o.toFixed(3); el.style.transform = "translateY(" + ((q < .5 ? 1 - inA : -(1 - outA))*28).toFixed(1) + "px)";
  });
  /* the index marker glides between the five ideas */
  /* the index follows the scroll continuously; a separate eased loop draws it */
  if(s >= 2 && s <= 6) pilGo(clamp(s - 2 + local - .5, 0, 4)); else if(s < 2) pilGo(0); else pilGo(4);
  pilItems.forEach(function(li){ li.classList.toggle("on", +li.dataset.s === s); });
}
cv.addEventListener("pointermove", function(ev){ var b = cv.getBoundingClientRect(); ptr.x = ev.clientX - b.left; ptr.y = ev.clientY - b.top; ptr.on = true; });
cv.addEventListener("pointerleave", function(){ ptr.on = false; });
cv.addEventListener("pointerdown", function(ev){ var b = cv.getBoundingClientRect(); if(scene === 3) ripples.push({x:ev.clientX - b.left, y:ev.clientY - b.top, t:performance.now()}); });

var fieldVisible = true;
new IntersectionObserver(function(en){ fieldVisible = en[0].isIntersecting; if(fieldVisible) loop(); }).observe(field);
var looping = false;
function loop(){ if(looping) return; looping = true; requestAnimationFrame(function step(now){ if(!fieldVisible || document.hidden){ looping = false; return; } draw(now); requestAnimationFrame(step); }); }

/* ======================================================================
   SERVICES: a structured list with one sticky visual; full process opens in a sheet.
   ====================================================================== */
var SV = [
  {id:"strategy", who:"For businesses with a good product, and a brand that doesn’t yet say why it’s different.", does:"We research your market and audience, find the position only you can own, and turn it into a clear identity, story and way of speaking.", cta:"Discuss your brand", name:"Brand Strategy", head:"Give your brand a reason to be remembered.", line:"Know what you stand for, who it’s for, and why they should choose you.",
   steps:[["Understand","Your business, goals and limits."],["Investigate","Category, competitors, audience."],["Position","The place only you can own."],["Express","Narrative, voice, messaging."]],
   gets:["Positioning and brand narrative","Audience and competitor landscape","Tone of voice and messaging framework","Identity direction"],
   vis:function(){ var c = ""; var rr = rnd(2); for(var k=0;k<34;k++) c += '<circle class="fil" cx="'+(150+rr()*150).toFixed(0)+'" cy="'+(250+rr()*170).toFixed(0)+'" r="'+(3+rr()*4).toFixed(1)+'" opacity=".55"/>';
     return '<svg viewBox="0 0 600 600">'+c+'<circle class="dr" cx="450" cy="160" r="46"/><circle class="acc" cx="450" cy="160" r="10"/><path class="mut" d="M300 30 V570 M30 300 H570"/><text x="450" y="236" text-anchor="middle">you</text><text x="225" y="450" text-anchor="middle">everyone else</text></svg>'; }},
  {id:"films", who:"For founders launching a product, a company or a raise.", does:"We find the one idea that makes your launch worth watching, write and storyboard it, shoot the film, and plan where it goes.", cta:"Discuss your launch", name:"Launch Films", head:"Make your entrance impossible to ignore.", line:"One idea, one film, and a plan for where it lands.",
   steps:[["Find the difference","The reason anyone should care."],["Build the idea","One concept for the whole launch."],["Write and board","Script and every shot, agreed."],["Shoot and release","Film, cut-downs, release plan."]],
   gets:["Launch concept and script","Storyboard and creative direction","Hero launch film","Platform cut-downs and release plan"],
   vis:function(){ return '<svg viewBox="0 0 600 600"><rect class="dr" x="20" y="200" width="560" height="234"/><path class="mut" d="M20 160 H580 M20 474 H580"/><g transform="translate(300 317)"><circle class="dr" r="58"/><path class="dr" d="M-40 0 Q0 -40 40 0 Q0 34 -40 0"/><circle class="fil" r="12"/></g><circle class="acc" cx="44" cy="180" r="5"/><text x="58" y="184">REC</text><text x="580" y="184" text-anchor="end">00:00:24:11</text><path class="dr" d="M20 500 H580" opacity=".3"/><path d="M20 500 H246" stroke="#cf5c47" stroke-width="1.6"/></svg>'; }},
  {id:"ugc", who:"For brands that want people to hear about them from someone they already trust.", does:"We shape a campaign idea, choose creators who fit your audience, brief and coordinate them, and review what worked.", cta:"Plan a campaign", name:"UGC Campaigns", head:"Turn people into part of your brand story.", line:"Campaigns told by creators and customers your audience already trusts.",
   steps:[["Map trust","Who your audience listens to."],["Shape the idea","Something people want to join."],["Brief creators","Fixed message, their own voice."],["Launch and learn","One campaign, read closely."]],
   gets:["Campaign concept and strategy","Creator shortlist with reasoning","Briefs, coordination and production","Publishing plan and campaign review"],
   vis:function(){ var c = "", rr = rnd(9); for(var k=0;k<48;k++){ var a = rr()*6.28, d = 140 + rr()*150; c += '<circle class="'+(k%7 === 0 ? 'acc' : 'fil')+'" cx="'+(300+Math.cos(a)*d).toFixed(0)+'" cy="'+(300+Math.sin(a)*d).toFixed(0)+'" r="'+(k%7 === 0 ? 6 : 3.5)+'" opacity="'+(k%7 === 0 ? 1 : .5)+'"/>'; }
     return '<svg viewBox="0 0 600 600"><circle class="mut" cx="300" cy="300" r="110"/><circle class="mut" cx="300" cy="300" r="200" opacity=".6"/><circle class="mut" cx="300" cy="300" r="280" opacity=".35"/>'+c+'<circle class="dr" cx="300" cy="300" r="20"/><circle class="acc" cx="300" cy="300" r="6"/></svg>'; }},
  {id:"social", who:"For businesses posting regularly, without a clear identity or direction.", does:"We audit what you have, choose the few themes you’ll own, design formats people recognise, and plan a calendar we refine every month.", cta:"Build your presence", name:"Social & Content Strategy", head:"Build a presence people recognise.", line:"A content system with a point of view, not a stream of posts.",
   steps:[["Audit","What works, what doesn’t."],["Choose pillars","The few things you’ll own."],["Design formats","Recognisable before the logo."],["Run and review","A calendar, refined monthly."]],
   gets:["Social audit","Content pillars and channel roles","Formats, voice and creative direction","Monthly calendars and reviews"],
   vis:function(){ /* a feed grid in which the eye appears: recognition */
     var c = "", n = 11, cell = 560/n;
     for(var y=0;y<n;y++) for(var x=0;x<n;x++){ var px = 20 + x*cell + cell/2, py = 20 + y*cell + cell/2, dx = (px-300)/170, dy = (py-300)/(y < 5.5 ? 110 : 100), inside = Math.abs(dy) < 1 - dx*dx*.95 && Math.abs(dx) < 1, ring = Math.abs(Math.hypot(px-300,py-300) - 250) < cell*.55, iris = Math.hypot(px-300,py-300) < 52;
       c += '<rect x="'+(px-cell*.36).toFixed(1)+'" y="'+(py-cell*.36).toFixed(1)+'" width="'+(cell*.72).toFixed(1)+'" height="'+(cell*.72).toFixed(1)+'" class="'+(iris ? 'acc' : (inside || ring) ? 'fil' : 'mut')+'"'+(iris || inside || ring ? '' : ' opacity=".6"')+'/>'; }
     return '<svg viewBox="0 0 600 600">'+c+'</svg>'; }}
];
var track = $("track"), svcVis = $("svcVis");
SV.forEach(function(s, k){
  var li = document.createElement("li"); li.className = "svc-r"; li.id = "svc-"+s.id;
  li.innerHTML = '<button type="button" class="svc-h" aria-expanded="'+(k === 0)+'" aria-controls="svcd-'+s.id+'"><span class="svc-n">0'+(k+1)+'</span><span class="svc-name">'+s.name+'</span><span class="svc-head">'+s.head+'</span><span class="svc-pm" aria-hidden="true"></span></button>'
    + '<div class="svc-d" id="svcd-'+s.id+'"><div class="svc-di"><p class="svc-who">'+s.who+'</p><p class="prob">'+s.does+'</p><div class="svc-cols"><div><p class="lbl">What’s included</p><ul class="pgets">'+s.gets.map(function(g){ return '<li>'+g+'</li>'; }).join('')+'</ul></div><div><p class="lbl">How it runs</p><ol class="psteps">'+s.steps.map(function(x){ return '<li><b>'+x[0]+'</b> '+x[1]+'</li>'; }).join('')+'</ol></div></div>'
    + (s.note ? '<p class="svc-note">'+s.note+'</p>' : '')
    + '<div class="acts"><a class="btn book-svc js-cta" href="#talk" data-svc="'+s.id+'">'+s.cta+' <span aria-hidden="true">→</span></a><button type="button" class="btn-line open-b" data-k="'+k+'">See the full process</button></div></div></div>';
  track.appendChild(li);
  var v = document.createElement("div"); v.className = "sv" + (k === 0 ? " on" : ""); v.innerHTML = s.vis() + '<p class="sv-cap">0'+(k+1)+' · '+s.name+'</p>'; svcVis.appendChild(v);
});
var svcRows = Array.prototype.slice.call(track.children), svcVs = Array.prototype.slice.call(svcVis.children);
function showSvc(k){ svcVs.forEach(function(v, j){ v.classList.toggle("on", j === k); }); }
svcRows.forEach(function(li, k){
  var h = li.querySelector(".svc-h");
  h.removeAttribute("aria-expanded"); h.setAttribute("aria-haspopup","dialog");
  h.addEventListener("click", function(ev){ showSvc(k); if(window.NOETIS_SVX) window.NOETIS_SVX.open(SV[k].id, ev.clientX, ev.clientY); });
  li.addEventListener("mouseenter", function(){ if(fine) showSvc(k); });
});
track.addEventListener("mouseleave", function(){ var o = svcRows.findIndex(function(li){ return li.classList.contains("open"); }); if(o >= 0) showSvc(o); });
function onReel(){}
function openSvc(id){ var k = SV.findIndex(function(x){ return x.id === id; }); if(k < 0) return; svcRows.forEach(function(o, j){ o.classList.toggle("open", j === k); o.querySelector(".svc-h").setAttribute("aria-expanded", j === k); }); showSvc(k); }
document.addEventListener("click", function(ev){ var a = ev.target.closest("[data-open]"); if(!a) return; ev.preventDefault(); if(window.NOETIS_SVX) window.NOETIS_SVX.open(a.dataset.open, ev.clientX, ev.clientY); });

/* ---------- Full-screen sheet ---------- */
var sheet = $("sheet"), cur = 0, lastFocus = null;
function fill(k){
  var s = SV[k]; cur = k;
  $("shK").textContent = "0"+(k+1)+" · "+s.name; $("shT").textContent = s.head; $("shL").textContent = s.line + (s.note ? " " + s.note : "");
  $("shSteps").innerHTML = s.steps.map(function(x, j){ return '<li style="transition-delay:'+(.35+j*.12)+'s"><b>'+N.esc(x[0])+'</b><span>'+N.esc(x[1])+'</span></li>'; }).join("");
  $("shGets").innerHTML = s.gets.map(function(g){ return "<li>"+N.esc(g)+"</li>"; }).join("");
  $("shBook").href = "#talk"; $("shBook").dataset.svc = s.id;
}
function openSheet(el, k, x, y){
  lastFocus = document.activeElement; fill(k);
  el.style.setProperty("--cx", (x != null ? x : innerWidth/2)+"px"); el.style.setProperty("--cy", (y != null ? y : innerHeight/2)+"px");
  el.hidden = false; document.body.style.overflow = "hidden";
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ el.classList.add("open"); }); });
  el.querySelector(".sheet-x").focus({preventScroll:true});
}
function closeSheet(el){ el.classList.remove("open"); document.body.style.overflow = ""; setTimeout(function(){ el.hidden = true; }, calm ? 0 : 700); if(lastFocus) lastFocus.focus({preventScroll:true}); }
track.addEventListener("click", function(ev){ var b = ev.target.closest(".open-b"); if(b) openSheet(sheet, +b.dataset.k, ev.clientX, ev.clientY); var bk = ev.target.closest(".book-svc"); if(bk){ var M = {strategy:"Brand Strategy", films:"Launch Films", ugc:"UGC Campaigns", social:"Social & Content Strategy", intelligence:"Brand Intelligence"}; sel.value = M[bk.dataset.svc]; fitSel(); } });
$("shX").addEventListener("click", function(){ closeSheet(sheet); });
$("shPrev").addEventListener("click", function(){ fill((cur+SV.length-1)%SV.length); });
$("shNext").addEventListener("click", function(){ fill((cur+1)%SV.length); });
$("shBook").addEventListener("click", function(){ var M = {strategy:"Brand Strategy", films:"Launch Films", ugc:"UGC Campaigns", social:"Social & Content Strategy", intelligence:"Brand Intelligence"}; $("f-svc").value = M[this.dataset.svc]; fitSel(); closeSheet(sheet); });
addEventListener("keydown", function(ev){ if(ev.key !== "Escape") return; if(!sheet.hidden) closeSheet(sheet); if(!bookSheet.hidden) closeSheet(bookSheet); });

/* ---------- Booking ---------- */
/* The booking link lives in assets/booking.js. With it set, every Book a call
   button goes straight to Cal.com; until then this sheet offers the enquiry. */
var BOOKING_URL = "";
var bookSheet = $("bookSheet");
$("bookBtn").addEventListener("click", function(ev){
  var f = $("bookFrame");
  if(BOOKING_URL){ if(!f.firstChild) f.innerHTML = '<iframe title="Book a discovery call" src="'+BOOKING_URL+'" loading="lazy"></iframe>'; }
  else f.innerHTML = '<p>Online booking is being set up. For now, send the short enquiry below or email <a href="mailto:hello@noetis.in">hello@noetis.in</a>, and we’ll reply with times within one working day.</p><p><a class="pill" href="#write" id="bkWrite">Write to us <span aria-hidden="true">→</span></a></p>';
  openSheet(bookSheet, cur, ev.clientX, ev.clientY);
  var w = $("bkWrite"); if(w) w.addEventListener("click", function(){ closeSheet(bookSheet); });
});
$("bkX").addEventListener("click", function(){ closeSheet(bookSheet); });

/* ---------- Loop ring ---------- */
var ring = $("ring"), loopSec = $("how"), loopEye = N.makeEye($("loopEye"), {stroke:5, open:true}); loopEye.blinks = true;
function onLoop(){ var b = loopSec.getBoundingClientRect(), p = clamp(1 - (b.top + b.height)/(innerHeight + b.height), 0, 1); ring.style.transform = "rotate("+(p*220).toFixed(1)+"deg)"; }

/* ---------- Index menu: clip reveal ---------- */
var menu = $("menu"), menuEye = N.makeEye($("menuEye"), {stroke:4.6, open:true}); menuEye.blinks = true;
new MutationObserver(function(){ if(!menu.hidden) requestAnimationFrame(function(){ menu.classList.add("open"); }); else menu.classList.remove("open"); }).observe(menu, {attributes:true, attributeFilter:["hidden"]});

/* ---------- Enquiry ---------- */
var form = $("write"), err = $("err"), sel = $("f-svc");
var meas = document.createElement("span"); meas.style.cssText = "position:fixed;left:0;top:0;visibility:hidden;white-space:pre;font-style:italic;pointer-events:none"; document.body.appendChild(meas);
function fitSel(){ meas.style.font = getComputedStyle(sel).font; meas.textContent = sel.options[sel.selectedIndex].text; sel.style.width = Math.min(form.clientWidth, meas.offsetWidth + 12)+"px"; meas.textContent = ""; }
sel.addEventListener("change", fitSel); if(document.fonts) document.fonts.ready.then(fitSel); fitSel();
try{ var want = new URLSearchParams(location.search).get("service"), MAP = {strategy:"Brand Strategy", films:"Launch Films", ugc:"UGC Campaigns", social:"Social & Content Strategy", intelligence:"Brand Intelligence"}; if(MAP[want]){ sel.value = MAP[want]; fitSel(); } }catch(e){}
Array.prototype.forEach.call(form.querySelectorAll("p input"), function(i){ var base = +i.getAttribute("size"); i.addEventListener("input", function(){ i.size = Math.max(base, i.value.length + 1); }); });
form.addEventListener("submit", function(ev){
  ev.preventDefault();
  var f = { name:$("f-name"), company:$("f-company"), email:$("f-email"), notes:$("f-notes") }, bad = [];
  Object.keys(f).forEach(function(k){ var v = f[k].value.trim(), ok = k === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : v.length > (k === "notes" ? 5 : 1); f[k].classList.toggle("bad", !ok); if(!ok) bad.push(f[k]); });
  if(bad.length){ err.textContent = "Please fill in the highlighted gaps."; bad[0].focus(); return; }
  err.textContent = "";
  var notes = $("f-notes").value.trim(), site = $("f-site").value.trim(), body = "Hello, I’m "+f.name.value.trim()+" from "+f.company.value.trim()+".\nWe need help with: "+sel.value+".\nReach me at "+f.email.value.trim()+"."+(site ? "\nWebsite or profile: "+site : "")+"\n\n"+notes;
  location.href = "mailto:hello@noetis.in?subject="+encodeURIComponent("Discovery call: "+f.company.value.trim())+"&body="+encodeURIComponent(body);
  $("sent").hidden = false;
});

/* ---------- Scroll, resize, motion ---------- */
var ticking = false;
function onScroll(){ onField(); onReel(); onLoop(); }
addEventListener("scroll", function(){ if(!ticking){ ticking = true; requestAnimationFrame(function(){ ticking = false; onScroll(); }); } }, {passive:true});
addEventListener("resize", function(){ small = matchMedia("(max-width:860px)").matches; layout(); scene = -1; onScroll(); if(calm) draw(performance.now()); });
layout(); onScroll(); loop();
var mb = $("motionBtn"); mb.textContent = calm ? "Turn motion on" : "Reduce motion";
mb.addEventListener("click", function(){ N.store.set("noetis-calm", calm ? "0" : "1"); location.reload(); });
})();
/* Header: mark the section you are in */
(function(){
  var links = document.querySelectorAll('.nav a[href^="#"], .menu nav a[href^="#"]'); if(!links.length) return;
  var map = [["intro","hero"],["hero","hero"],["who","hero"],["services","services"],["top","how"],["how","how"],["desk","how"],["about","about"],["talk","talk"]], cur = null, rq = 0;
  function mark(){ rq = 0; var mid = innerHeight*.5, k = "";
    map.forEach(function(m){ var el = document.getElementById(m[0]); if(el && el.getBoundingClientRect().top <= mid) k = m[1]; });
    if(k === cur) return; cur = k;
    Array.prototype.forEach.call(links, function(a){ var on = !!k && a.getAttribute("href") === "#"+k; a.classList.toggle("on", on); if(on) a.setAttribute("aria-current","true"); else a.removeAttribute("aria-current"); }); }
  addEventListener("scroll", function(){ if(!rq) rq = requestAnimationFrame(mark); }, {passive:true}); mark();
})();

/* The logo always takes you home: closes any open view and returns to the top */
(function(){
  document.addEventListener("click", function(e){
    var a = e.target.closest('.brand, .svx-home, a[href="#hero"]'); if(!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    var svx = document.getElementById("svx"), menu = document.getElementById("menu"), mb = document.getElementById("menuBtn");
    if(menu && !menu.hidden && mb) mb.click();
    if(svx && !svx.hidden){ var c = document.getElementById("svxClose"); if(c) c.click(); }
    setTimeout(function(){ var hh = document.getElementById("hero"); scrollTo({top: hh ? hh.offsetTop : 0, behavior: document.documentElement.classList.contains("calm") ? "auto" : "smooth"}); try{ history.replaceState(history.state, "", location.pathname + location.search); }catch(err){} }, svx && !svx.hidden ? 120 : 0);
  });
})();
