/* NOETIS opening: a particle eye assembles out of the dark, opens, and the view
   dives through its pupil into the site. About 3.5 seconds, once per visit,
   skippable with a click, a key or a scroll. Brand colours only. */
(function(){
"use strict";
var el = document.getElementById("intro"); if(!el) return;
var root = document.documentElement;
if(root.classList.contains("no-intro")){ el.remove(); return; }
try{ sessionStorage.setItem("noetis-intro", "1"); }catch(e){}
var cv = el.querySelector("canvas"), ctx = cv.getContext("2d");
var W, H, dpr, R, done = false, t0 = 0;
var BUT = [246,231,193], BRK = [207,92,71], DEEP = [163,58,42];
function rnd(s){ return function(){ s = (s*16807) % 2147483647; return (s-1)/2147483646; }; }
var r = rnd(29);
function ease(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return t*t*(3-2*t); }
function out(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return 1 - Math.pow(1-t, 3); }
function inExp(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return t === 0 ? 0 : Math.pow(2, 10*t - 10); }

/* the eye's parts, in units of R (iris radius) */
var fibres = [], sclera = [], lashes = [], sparks = [];
var small = matchMedia("(max-width:600px)").matches;
for(var i=0;i<(small ? 520 : 900);i++){ var a = r()*6.2832; fibres.push({a:a, r0:.34 + r()*.06, len:.45 + r()*.55, w:.6 + r()*1.2, d:r()*.35, c:r()}); }
for(i=0;i<(small ? 900 : 1700);i++){
  var x = (r()*2-1)*2.6, y = (r()*2-1)*1.15, lid = 1.15*(1 - Math.pow(Math.abs(x)/2.6, 2.2));
  if(Math.abs(y) > lid || Math.hypot(x,y) < 1.02){ i--; continue; }
  sclera.push({x:x, y:y, s:.6 + r()*1.8, d:r(), ox:(r()*2-1)*4, oy:(r()*2-1)*4, rose:r() < .18});
}
for(i=0;i<(small ? 70 : 120);i++){
  var u = r()*2-1, up = r() < .62, lx = u*2.55, ly = (up ? -1 : 1)*1.15*(1 - Math.pow(Math.abs(lx)/2.6, 2.2));
  var ang = Math.atan2(ly*1.4, lx*.55) + (r()-.5)*.25;
  lashes.push({x:lx, y:ly, a:ang, len:(up ? .55 : .3) + r()*(up ? .7 : .3), d:r()*.4});
}
for(i=0;i<60;i++) sparks.push({a:r()*6.2832, v:.6 + r()*1.8, s:r()*1.6 + .4, d:r()});

function size(){ dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W*dpr; cv.height = H*dpr; R = Math.min(W/6.4, H/3.6); }
size(); addEventListener("resize", size);
function rgba(c, a){ return "rgba("+c[0]+","+c[1]+","+c[2]+","+(a < 0 ? 0 : a > 1 ? 1 : a).toFixed(3)+")"; }

/* timeline (seconds) */
var T_RING = .5, T_IRIS = 1.5, T_EYE = 2.1, T_HOLD = 2.55, T_DIVE = 3.45;
function frame(now){
  if(done) return;
  if(!t0) t0 = now; var t = (now - t0)/1000;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = "#050505"; ctx.fillRect(0,0,W,H);
  var cx = W/2, cy = H/2;
  /* the dive: everything scales up around the pupil */
  var dive = inExp((t - T_HOLD)/(T_DIVE - T_HOLD)), z = 1 + dive*60;
  ctx.translate(cx, cy); ctx.scale(z, z);
  ctx.globalCompositeOperation = "lighter";
  var ringP = out(t/T_RING), irisP = ease((t - T_RING*.6)/(T_IRIS - T_RING*.6)), eyeP = ease((t - 1.0)/(T_EYE - 1.0));
  var breathe = 1 + .02*Math.sin(t*5);
  /* sclera: points stream in and settle into the almond */
  sclera.forEach(function(p){
    var k = ease((eyeP - p.d*.5)/.5); if(k <= 0) return;
    var x = (p.ox + (p.x - p.ox)*k)*R, y = (p.oy + (p.y - p.oy)*k)*R;
    var near = Math.max(0, 1 - (Math.hypot(p.x, p.y) - 1)/1.6), c = p.rose ? BRK : BUT; ctx.fillStyle = rgba(c, k*(p.rose ? .6 : .3 + .45*near));
    var s = p.s*(p.rose ? 1.6 : 1); ctx.fillRect(x - s/2, y - s/2, s, s);
  });
  /* the lids: two lines of light that draw the almond */
  var lidK = ease((eyeP - .05)/.6);
  if(lidK > 0){ ctx.fillStyle = rgba(BUT, .85*lidK);
    for(var q=0;q<=180;q++){ var u = q/180, x = (u*2-1)*2.6, yy = 1.15*(1 - Math.pow(Math.abs(x)/2.6, 2.2)); if(Math.abs(u - .5)*2 > lidK) continue;
      ctx.fillRect(x*R - 1, -yy*R - 1, 2.2, 2.2); ctx.fillRect(x*R - 1, yy*R - 1, 2.2, 2.2); } }
  /* lashes grow outward */
  ctx.lineCap = "round";
  lashes.forEach(function(l){
    var k = out((eyeP - l.d)/.6); if(k <= 0) return;
    var x = l.x*R, y = l.y*R, L = l.len*R*k;
    ctx.strokeStyle = rgba(DEEP, .75*k); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(l.a)*L, y + Math.sin(l.a)*L); ctx.stroke();
    ctx.fillStyle = rgba(BRK, .9*k); ctx.fillRect(x + Math.cos(l.a)*L - 1, y + Math.sin(l.a)*L - 1, 2, 2);
  });
  /* the first ring of light, out of the dark */
  ctx.strokeStyle = rgba(BRK, .9*ringP*(1 - eyeP*.4)); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, R*.36*ringP*breathe, 0, 6.2832); ctx.stroke();
  /* iris fibres burst from the pupil's edge */
  fibres.forEach(function(f){
    var k = out((irisP - f.d)/.65); if(k <= 0) return;
    var r0 = f.r0*R*breathe, r1 = r0 + f.len*.62*R*k, flick = .75 + .25*Math.sin(t*9 + f.a*7);
    var c = f.c < .55 ? BRK : f.c < .85 ? BUT : DEEP;
    ctx.strokeStyle = rgba(c, (.18 + .5*(1-f.len))*k*flick); ctx.lineWidth = f.w;
    ctx.beginPath(); ctx.moveTo(Math.cos(f.a)*r0, Math.sin(f.a)*r0); ctx.lineTo(Math.cos(f.a)*r1, Math.sin(f.a)*r1); ctx.stroke();
  });
  /* sparks thrown off as the iris forms */
  sparks.forEach(function(s){
    var k = (t - .3 - s.d*.8)/1.4; if(k <= 0 || k >= 1) return;
    var d = (.4 + s.v*k*1.6)*R; ctx.fillStyle = rgba(s.d < .5 ? BRK : BUT, (1-k)*.9);
    ctx.fillRect(Math.cos(s.a)*d, Math.sin(s.a)*d*.7, s.s, s.s);
  });
  ctx.globalCompositeOperation = "source-over";
  /* pupil and glint */
  var pr = R*.34*breathe*(1 + dive*.6);
  ctx.fillStyle = "#050505"; ctx.beginPath(); ctx.arc(0, 0, pr*Math.max(ringP, .01), 0, 6.2832); ctx.fill();
  if(eyeP > .3 && dive < .04){ ctx.fillStyle = rgba(BUT, (eyeP - .3)*1.2*(1 - dive)); ctx.beginPath(); ctx.arc(-pr*.42, -pr*.42, pr*.14, 0, 6.2832); ctx.fill(); }
  /* hand over to the page once the pupil fills the screen */
  if(t >= T_DIVE){ finish(); return; }
  requestAnimationFrame(frame);
}
function finish(){
  if(done) return; done = true;
  el.classList.add("out"); root.classList.remove("intro-on");
  setTimeout(function(){ el.remove(); }, 900);
}
function skip(){ finish(); }
["pointerdown","keydown","wheel","touchstart"].forEach(function(ev){ addEventListener(ev, skip, {once:true, passive:true}); });
var sk = el.querySelector(".intro-skip"); if(sk) sk.addEventListener("click", skip);
root.classList.add("intro-on");
requestAnimationFrame(frame);
})();
