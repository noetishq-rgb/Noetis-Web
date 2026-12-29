/* NOETIS opening, scroll-driven, after the "roses" particle-eye reference.
   Journey: stars in the dark > a ring of light on a tilted plane > iris fibres
   rise like a fountain, lashes stand up, the white blooms with tiny roses >
   the eye turns to face you and opens > it lives (looks around, shimmers) >
   scroll on and you dive through the pupil into the site. Scroll back reverses.
   Brand colours only: butter 246,231,193 / brick 163,58,42 (+ lifted 207,92,71) / black. */
(function(){
"use strict";
var sec = document.getElementById("intro"); if(!sec) return;
try{ if("scrollRestoration" in history) history.scrollRestoration = "manual"; }catch(e){}
if(!location.hash || location.hash === "#intro") scrollTo(0, 0);
var cv = sec.querySelector("canvas"), ctx = cv.getContext("2d"), hint = sec.querySelector(".intro-hint");
var calm = document.documentElement.classList.contains("calm") || matchMedia("(prefers-reduced-motion: reduce)").matches;
var small = matchMedia("(max-width:600px)").matches;
var BUT = "246,231,193", BRK = "163,58,42", BRL = "207,92,71";
var W, H, dpr, R, p = 0, q = 0, raf = 0, vis = true, ptr = {x:0, y:0}, look = {x:0, y:0};
function rnd(s){ return function(){ s = (s*16807) % 2147483647; return (s-1)/2147483646; }; }
var r = rnd(37);
function cl(t){ return t < 0 ? 0 : t > 1 ? 1 : t; }
function ease(t){ t = cl(t); return t*t*(3-2*t); }
function out(t){ t = cl(t); return 1 - Math.pow(1-t, 3); }
function col(c, a){ return "rgba("+c+","+cl(a).toFixed(3)+")"; }
function mix(a, b, t){ return a + (b - a)*t; }

/* geometry, in units of R (iris radius) */
var EW = 2.7, EH = 1.2;
function lid(x){ return EH*(1 - Math.pow(Math.min(1, Math.abs(x)/EW), 2.1)); }
var N = small ? .55 : 1;
var stars = [], roses = [], lashes = [], fibres = [], petals = [], haze = [];
for(var i=0;i<220*N;i++) stars.push({x:r()*2-1, y:r()*2-1, z:.2 + r()*.8, s:r()*1.4 + .3, tw:r()*6.28});
for(i=0;i<2100*N;i++){ var x = (r()*2-1)*EW, y = (r()*2-1)*EH; if(Math.abs(y) > lid(x)*.97 || Math.hypot(x, y) < 1.08){ i--; continue; } roses.push({x:x, y:y, s:1.2 + r()*2.2, d:r(), b:.45 + r()*.55, ph:r()*6.28}); }
for(i=0;i<300*N;i++){ var u = r()*2-1, up = r() < .66, lx = u*EW*.98; lashes.push({x:lx, up:up, len:(up ? .7 : .45)*(.55 + r()*.6)*(1 - Math.abs(u)*.35), spread:(r()-.5)*.5, d:r(), tip:r() < .8, ph:r()*6.28}); }
for(i=0;i<900*N;i++) fibres.push({a:r()*6.2832, r0:.36 + r()*.04, len:.35 + r()*.62, w:.5 + r()*1, d:r(), tip:r() < .55, ph:r()*6.28, warm:r() < .3});
for(i=0;i<170*N;i++) petals.push({a:i/(170*N)*6.2832 + r()*.03, r0:.62 + r()*.06, len:.3 + r()*.12, w:3 + r()*3, d:r()});
for(i=0;i<14;i++) haze.push({x:(r()*2-1)*3.6, y:(r()*2-1)*2.2, rr:1 + r()*1.6, ph:r()*6.28});

function size(){ dpr = Math.min(small ? 1.5 : 2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W*dpr; cv.height = H*dpr; R = Math.min(W/6.8, H/3.9); }
size(); addEventListener("resize", function(){ size(); kick(); });
addEventListener("pointermove", function(e){ ptr.x = e.clientX/innerWidth*2 - 1; ptr.y = e.clientY/innerHeight*2 - 1; kick(); }, {passive:true});
var auto = 0, autoT0 = 0, AUTO = .24; /* on arrival the eye begins to form by itself; scrolling takes over */
function progress(){ var b = sec.getBoundingClientRect(), span = sec.offsetHeight - innerHeight; return span > 0 ? cl(-b.top/span) : 0; }

var th, D = 9, sc = 1;
/* project a point on the eye's plane (x, y) lifted by h toward the viewer, with tilt th */
function P(x, y, h){ var c = Math.cos(th), s = Math.sin(th), yr = y*c - h*s, zr = y*s + h*c, k = D/(D + zr)*sc; return [x*k*R, yr*k*R, k]; }

function draw(now){
  raf = 0; if(!vis) return;
  var t = now/1000;
  if(!autoT0) autoT0 = now; auto = calm ? .62 : AUTO*ease((now - autoT0)/3200);
  var tgt = Math.max(p, auto);
  q += (tgt - q)*(calm ? 1 : .085); if(Math.abs(tgt - q) < .0004) q = tgt;
  look.x += ((ptr.x*.12 + (calm ? 0 : Math.sin(t*.37)*.06)) - look.x)*.04; look.y += ((ptr.y*.08 + (calm ? 0 : Math.cos(t*.29)*.04)) - look.y)*.04;
  /* the journey */
  var ring = out(q/.1), bloom = ease((q - .06)/.28), rise = ease((q - .08)/.22)*(1 - ease((q - .34)/.2)),
      turn = ease((q - .3)/.28), open = ease((q - .32)/.26), alive = ease((q - .55)/.1), dq = cl((q - .7)/.3), dive = dq*dq*dq;
  th = mix(1.25, 0, turn);                       /* lying almost flat > facing you */
  var zMax = Math.hypot(W, H)/2/(R*.36*1.4)*1.05; sc = 1 + dive*(zMax - 1);
  var lx = look.x*alive*(1 - dive), ly = look.y*alive*(1 - dive);

  ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle = "#050505"; ctx.fillRect(0,0,W,H);
  /* stars drift past, faster as you dive */
  stars.forEach(function(s){ var z = s.z, sx = (s.x + (calm ? 0 : Math.sin(t*.05*z + s.tw)*.01))*W*.6*(1 + dive*3*z), sy = s.y*H*.6*(1 + dive*3*z);
    ctx.fillStyle = col(BUT, (.25 + .5*z)*(.6 + .4*Math.sin(t*1.5 + s.tw))*(1 - open*.5)); ctx.fillRect(W/2 + sx, H/2 + sy, s.s*z, s.s*z); });
  ctx.translate(W/2, H/2 + (1 - turn)*R*.5);

  /* brick haze around the eye, breathing */
  haze.forEach(function(h){ var a = P(h.x, h.y, 0), rad = h.rr*R*a[2]*(1 + .06*Math.sin(t*.6 + h.ph));
    var g = ctx.createRadialGradient(a[0], a[1], 0, a[0], a[1], rad); g.addColorStop(0, col(BRK, .22*bloom)); g.addColorStop(1, col(BRK, 0)); ctx.fillStyle = g; ctx.fillRect(a[0]-rad, a[1]-rad, rad*2, rad*2); });

  var oh = Math.max(.02, mix(.02, 1, open));
  /* lid shape path (projected) */
  function lidPath(){ ctx.beginPath(); for(var k=0;k<=64;k++){ var x = (k/64*2-1)*EW, a = P(x, -lid(x)*oh, 0); ctx.lineTo(a[0], a[1]); } for(k=64;k>=0;k--){ var x2 = (k/64*2-1)*EW, b = P(x2, lid(x2)*oh, 0); ctx.lineTo(b[0], b[1]); } ctx.closePath(); }

  /* the white: tiny roses, blooming outward from the iris */
  ctx.save(); lidPath(); ctx.clip();
  ctx.fillStyle = col("12,10,9", 1); ctx.fill();
  ctx.lineWidth = 1;
  roses.forEach(function(o){ var k = ease((bloom - o.d*.6)/.4); if(k <= 0) return;
    var dist = Math.hypot(o.x, o.y), a = P(o.x*mix(.4, 1, k), o.y*mix(.4, 1, k), 0), s = o.s*a[2]*(.4 + .6*k);
    var shade = .35 + .65*cl(1 - (Math.abs(o.y)/Math.max(.2, lid(o.x)))*.6);   /* darker under the lids: depth */
    var al = Math.min(1, o.b*1.5)*k*shade*(.85 + .15*Math.sin(t*2 + o.ph));
    ctx.lineWidth = 1.3; ctx.strokeStyle = col(BUT, al); ctx.beginPath(); ctx.arc(a[0], a[1], s, 0, 6.2832); ctx.stroke();
    if(s > 1.6){ ctx.fillStyle = col(BUT, al*.7); ctx.fillRect(a[0] - .6, a[1] - .6, 1.2, 1.2); } });

  /* iris: brick petals behind, butter fibres in front; fibres stand up while the eye lies flat */
  var cx = lx, cy = ly, br = 1 + (calm ? 0 : .02*Math.sin(t*1.7));
  petals.forEach(function(f){ var k = out((bloom - f.d*.5)/.5); if(k <= 0) return; var r0 = f.r0*br, r1 = r0 + f.len*k;
    var a = P(cx + Math.cos(f.a)*r0, cy + Math.sin(f.a)*r0, rise*.2), b = P(cx + Math.cos(f.a)*r1, cy + Math.sin(f.a)*r1, rise*.5);
    ctx.strokeStyle = col(BRK, .85*k); ctx.lineWidth = f.w*a[2]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
  ctx.lineCap = "round";
  fibres.forEach(function(f){ var k = out((bloom - f.d*.55)/.45); if(k <= 0) return;
    var r0 = f.r0*br, rl = r0 + f.len*.6*k*(1 - rise*.6), hh = rise*f.len*1.6*k, fl = calm ? 1 : .75 + .25*Math.sin(t*3 + f.ph);
    var a = P(cx + Math.cos(f.a)*r0, cy + Math.sin(f.a)*r0, 0), b = P(cx + Math.cos(f.a)*rl, cy + Math.sin(f.a)*rl, hh);
    ctx.strokeStyle = col(f.warm ? BRL : BUT, (.35 + .45*(1 - f.len))*k*fl); ctx.lineWidth = f.w*a[2]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    if(f.tip){ ctx.fillStyle = col(f.warm ? BUT : BRL, .9*k*fl); ctx.fillRect(b[0] - 1.2, b[1] - 1.2, 2.4*b[2], 2.4*b[2]); } });
  /* pupil, rim and glint */
  var pc = P(cx, cy, 0), pr = .36*R*pc[2]*br;
  ctx.fillStyle = "#050505"; ctx.beginPath(); ctx.ellipse(pc[0], pc[1], pr, pr*Math.max(.25, Math.cos(th)), 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = col(BRL, .9*ring); ctx.lineWidth = 1.6; ctx.stroke();
  if(open > .7 && dive < .03){ var gl = P(cx - .15, cy - .15, 0); ctx.fillStyle = col(BUT, (open - .7)*3); ctx.beginPath(); ctx.arc(gl[0], gl[1], pr*.16, 0, 6.2832); ctx.fill(); }
  ctx.restore();

  /* lid rims */
  ctx.strokeStyle = col(BRL, .9*bloom); ctx.lineWidth = 1.6; lidPath(); ctx.stroke();

  /* lashes: brick stems with butter pin-tips, standing up as it forms, fanning out as it faces you */
  lashes.forEach(function(l){ var k = out((bloom - l.d*.5)/.5); if(k <= 0) return;
    var y0 = (l.up ? -1 : 1)*lid(l.x)*oh, nx = l.x/EW, sway = calm ? 0 : Math.sin(t*1.2 + l.ph)*.04;
    var outX = nx*.55 + l.spread*.3 + sway, outY = (l.up ? -1 : 1)*(1 - Math.abs(nx)*.3);
    var L = l.len*k, ex = l.x + outX*L*(1 - rise*.7), ey = y0 + outY*L*(1 - rise*.85)*mix(.5, 1, open), eh = rise*L*1.4 + (l.up ? .08 : 0)*(1 - turn);
    var a = P(l.x, y0, 0), b = P(ex, ey, eh);
    ctx.strokeStyle = col(BRK, .9*k); ctx.lineWidth = .9*a[2]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    if(l.tip){ ctx.fillStyle = col(BUT, .85*k*(.7 + .3*Math.sin(t*2.4 + l.ph))); ctx.beginPath(); ctx.arc(b[0], b[1], 2.1*b[2], 0, 6.2832); ctx.fill(); } });

  /* the first ring of light */
  if(bloom < 1){ var rp = P(0, 0, 0); ctx.strokeStyle = col(BRL, ring*(1 - bloom)); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(rp[0], rp[1], .5*R*ring, .5*R*ring*Math.cos(th), 0, 0, 6.2832); ctx.stroke(); }

  if(hint) hint.style.opacity = (1 - ease(q/.06)).toFixed(3);
  if(!calm && vis) raf = requestAnimationFrame(draw);
}
function kick(){ p = progress(); if(!raf && vis) raf = requestAnimationFrame(draw); }
addEventListener("scroll", kick, {passive:true});
new IntersectionObserver(function(es){ vis = es[0].isIntersecting; if(vis) kick(); }).observe(sec);
kick();
})();
