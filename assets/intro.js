/* NOETIS opening, scroll-driven. The visitor is in control: the eye rests
   closed (as in the logo); scrolling lifts the lids, the iris grows, and
   scrolling on dives through the pupil into the homepage. Scroll back and it
   closes again. Brand colours only: butter #F6E7C1, brick #A33A2A, black #050505. */
(function(){
"use strict";
var sec = document.getElementById("intro"); if(!sec) return;
var cv = sec.querySelector("canvas"), ctx = cv.getContext("2d"), hint = sec.querySelector(".intro-hint");
var calm = document.documentElement.classList.contains("calm") || matchMedia("(prefers-reduced-motion: reduce)").matches;
var BUT = "246,231,193", BRK = "163,58,42", W, H, dpr, R, p = 0, shown = 0, raf = 0, vis = true;
function rnd(s){ return function(){ s = (s*16807) % 2147483647; return (s-1)/2147483646; }; }
var r = rnd(29), small = matchMedia("(max-width:600px)").matches;
function cl(t){ return t < 0 ? 0 : t > 1 ? 1 : t; }
function ease(t){ t = cl(t); return t*t*(3-2*t); }
function out(t){ t = cl(t); return 1 - Math.pow(1-t, 3); }
function inExp(t){ t = cl(t); return t === 0 ? 0 : Math.pow(2, 10*t - 10); }
function col(c, a){ return "rgba("+c+","+cl(a).toFixed(3)+")"; }

/* parts, in units of R (iris radius); the eye is 2.6R wide each side, 1.15R tall when open */
var EW = 2.6, EH = 1.15;
function lid(x){ return EH*(1 - Math.pow(Math.abs(x)/EW, 2.2)); }
var fibres = [], sclera = [], lashes = [];
for(var i=0;i<(small ? 420 : 760);i++) fibres.push({a:r()*6.2832, r0:.33 + r()*.05, len:.35 + r()*.65, w:.6 + r()*1.1, d:r()*.5, brick:r() < .62});
for(i=0;i<(small ? 700 : 1400);i++){ var x = (r()*2-1)*EW, y = (r()*2-1)*EH; if(Math.abs(y) > lid(x) || Math.hypot(x,y) < 1.05){ i--; continue; } sclera.push({x:x, y:y, s:.8 + r()*1.4, d:r(), brick:r() < .12}); }
for(i=0;i<(small ? 26 : 34);i++){ var u = (i + .5)/(small ? 26 : 34)*2 - 1; lashes.push({u:u*.88, len:.32 + .28*(1 - Math.abs(u)) + r()*.08}); }

function size(){ dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W*dpr; cv.height = H*dpr; R = Math.min(W/6.6, H/3.8); }
size(); addEventListener("resize", function(){ size(); kick(); });

function progress(){ var b = sec.getBoundingClientRect(), span = sec.offsetHeight - innerHeight; return span > 0 ? cl(-b.top/span) : 0; }

/* stages along the scroll: 0-.1 closed eye, .1-.55 lids open + iris grows, .55-.7 open, .7-1 dive */
function draw(now){
  raf = 0; if(!vis) return;
  shown += (p - shown)*(calm ? 1 : .16); if(Math.abs(p - shown) < .0005) shown = p;
  var t = now/1000, q = shown;
  var open = ease((q - .08)/.42), iris = out((q - .12)/.45), dq = cl((q - .66)/.34), dive = dq*dq*dq;
  var zMax = Math.hypot(W, H)/2/(R*.34*1.5)*1.05, z = 1 + dive*(zMax - 1); /* the pupil fills the screen exactly at the end */
  ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle = "#050505"; ctx.fillRect(0,0,W,H);
  ctx.translate(W/2, H/2); ctx.scale(z, z);
  var oh = Math.max(.012, open); /* how far the lids are apart */

  /* inside the eye, clipped to the lids */
  ctx.save(); ctx.beginPath();
  for(var k=0;k<=60;k++){ var x = (k/60*2-1)*EW; ctx.lineTo(x*R, -lid(x)*oh*R); }
  for(k=60;k>=0;k--){ var x2 = (k/60*2-1)*EW; ctx.lineTo(x2*R, lid(x2)*oh*R); }
  ctx.closePath(); ctx.clip();
  sclera.forEach(function(s){ var a = ease((open - s.d*.4)/.6); if(a <= 0) return; ctx.fillStyle = col(s.brick ? BRK : BUT, a*(s.brick ? .9 : .28 + .4*Math.max(0, 1 - (Math.hypot(s.x,s.y) - 1)/1.6))); ctx.fillRect(s.x*R - s.s/2, s.y*R - s.s/2, s.s, s.s); });
  var br = 1 + (calm ? 0 : .015*Math.sin(t*2.4));
  fibres.forEach(function(f){ var a = out((iris - f.d*.6)/.5); if(a <= 0) return;
    var r0 = f.r0*R*br, r1 = r0 + f.len*.64*R*a, fl = calm ? 1 : .8 + .2*Math.sin(t*3 + f.a*9);
    ctx.strokeStyle = col(f.brick ? BRK : BUT, (f.brick ? .95 : .55)*a*fl); ctx.lineWidth = f.w;
    ctx.beginPath(); ctx.moveTo(Math.cos(f.a)*r0, Math.sin(f.a)*r0); ctx.lineTo(Math.cos(f.a)*r1, Math.sin(f.a)*r1); ctx.stroke(); });
  var pr = R*.34*br*(1 + dive*.5);
  ctx.fillStyle = "#050505"; ctx.beginPath(); ctx.arc(0, 0, pr, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = col(BRK, iris); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, pr, 0, 6.2832); ctx.stroke();
  if(open > .6 && dive < .03){ ctx.fillStyle = col(BUT, (open - .6)*2.5); ctx.beginPath(); ctx.arc(-pr*.42, -pr*.42, pr*.15, 0, 6.2832); ctx.fill(); }
  ctx.restore();

  /* the lids: butter lines, like the logo; lashes hang from the upper lid when closed and lift as it opens */
  ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.strokeStyle = col(BUT, 1);
  ctx.beginPath(); for(k=0;k<=80;k++){ var x3 = (k/80*2-1)*EW; ctx.lineTo(x3*R, -lid(x3)*oh*R); } ctx.stroke();
  ctx.beginPath(); for(k=0;k<=80;k++){ var x4 = (k/80*2-1)*EW; ctx.lineTo(x4*R, lid(x4)*oh*R); } ctx.stroke();
  ctx.strokeStyle = col(BRK, 1); ctx.lineWidth = 2.2;
  lashes.forEach(function(l){
    var x = l.u*EW, y = -lid(x)*oh, nx = x/EW;
    var ang = (1 - open)*(Math.PI/2 + nx*.5) + open*(-Math.PI/2 + nx*1.1); /* down when closed, up and out when open */
    var L = l.len*R*(1 + .25*open);
    ctx.beginPath(); ctx.moveTo(x*R, y*R); ctx.lineTo(x*R + Math.cos(ang)*L, y*R + Math.sin(ang)*L); ctx.stroke();
  });

  if(hint) hint.style.opacity = (1 - ease(q/.08)).toFixed(3);
  if(!calm && (Math.abs(p - shown) > .0005 || (q > .08 && q < .98))) raf = requestAnimationFrame(draw);
}
function kick(){ p = progress(); if(!raf) raf = requestAnimationFrame(draw); }
addEventListener("scroll", kick, {passive:true});
new IntersectionObserver(function(es){ vis = es[0].isIntersecting; if(vis) kick(); }).observe(sec);
kick();
})();
