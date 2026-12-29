/* NOETIS opening, scroll-driven, in brand colours.
   1. A closed eye, like the logo: lid curved down, brick lashes hanging.
   2. Scroll and it OPENS: the lid lifts, lashes flip up, the eye inside is revealed
      (a white of tiny butter roses, a brick and butter fibre iris, a pupil that breathes).
   3. It lives for a moment and looks around, following your pointer.
   4. It shrinks and travels into the O of NOETIS while a ring draws around it,
      then closes into the logo's resting eye.
   5. N slides in from the left, ETIS from the right; then the rest of the first screen.
   Scrolling back plays it in reverse. Butter 246,231,193 / brick 163,58,42 (+207,92,71) / black. */
(function(){
"use strict";
var sec = document.getElementById("intro"); if(!sec) return;
try{ if("scrollRestoration" in history) history.scrollRestoration = "manual"; }catch(e){}
if(!location.hash || location.hash === "#intro") scrollTo(0, 0);

var stage = sec.querySelector(".intro-stage"), cv = sec.querySelector("canvas"), ctx = cv.getContext("2d");
var hint = sec.querySelector(".intro-hint"), skip = sec.querySelector(".intro-skip");
var hx = sec.querySelector(".hx"), top = sec.querySelector(".hx-top"), shift = 0, mark = sec.querySelector(".hx-mark"), eyeEl = document.getElementById("heroEye"), h1 = sec.querySelector(".hx-h");
var calm = document.documentElement.classList.contains("calm") || matchMedia("(prefers-reduced-motion: reduce)").matches;
var small = matchMedia("(max-width:600px)").matches;
var BUT = "246,231,193", BRK = "163,58,42", BRL = "207,92,71";

function cl(t){ return t < 0 ? 0 : t > 1 ? 1 : t; }
function seg(t, a, b){ return cl((t - a)/(b - a)); }
function ease(t){ t = cl(t); return t*t*(3 - 2*t); }
function io(t){ t = cl(t); return t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; }
function mix(a, b, t){ return a + (b - a)*t; }
function col(c, a){ return "rgba(" + c + "," + cl(a).toFixed(3) + ")"; }
function rnd(s){ return function(){ s = (s*16807) % 2147483647; return (s - 1)/2147483646; }; }
var r = rnd(29);

/* ---------- material, generated once ---------- */
var N = small ? .6 : 1, i;
var stars = [], roses = [], fibres = [], lashes = [], low = [];
for(i = 0; i < 180*N; i++) stars.push({x:r(), y:r(), s:r()*1.2 + .3, tw:r()*6.28, a:r()*.5 + .15});
for(i = 0; i < 1100*N; i++){ var u = r()*2 - 1, v = r()*2 - 1; roses.push({u:u, v:v, s:r(), b:.35 + r()*.65, ph:r()*6.28}); }
for(i = 0; i < 300; i++){ var a = i/300*6.2832 + (r() - .5)*.03; fibres.push({a:a, l:.55 + r()*.45, w:.6 + r()*1.4, c:r() < .58 ? 0 : 1, ph:r()*6.28, k:r()}); }
for(i = 0; i < 64; i++){ var t = .06 + .88*(i/63) + (r() - .5)*.012; lashes.push({t:t, l:.75 + r()*.5 - Math.pow(Math.abs(t - .5)*2, 2)*.35, b:(r() - .5)*.18, tip:r() < .55}); }
for(i = 0; i < 26; i++){ low.push({t:.14 + .72*(i/25) + (r() - .5)*.02, l:.4 + r()*.4}); }

/* ---------- size ---------- */
var W, H, dpr;
function size(){ dpr = Math.min(2, devicePixelRatio || 1); W = stage.clientWidth; H = stage.clientHeight; cv.width = W*dpr; cv.height = H*dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
size(); addEventListener("resize", function(){ size(); draw(performance.now()); });

/* ---------- pointer ---------- */
var ptr = {x:0, y:0}, look = {x:0, y:0};
addEventListener("pointermove", function(e){ ptr.x = e.clientX/innerWidth*2 - 1; ptr.y = e.clientY/innerHeight*2 - 1; }, {passive:true});

/* ---------- progress: auto-cracks open on arrival, then scroll is in control ---------- */
var p = 0, q = 0, t0 = 0, AUTO = .15;
function progress(){ var b = sec.getBoundingClientRect(), span = sec.offsetHeight - innerHeight; return span > 0 ? cl(-b.top/span) : 1; }

/* quadratic point + tangent */
function qp(x0, y0, cx, cy, x1, y1, t){ var m = 1 - t; return [m*m*x0 + 2*m*t*cx + t*t*x1, m*m*y0 + 2*m*t*cy + t*t*y1, 2*m*(cx - x0) + 2*t*(x1 - cx), 2*m*(cy - y0) + 2*t*(y1 - cy)]; }

/* ---------- the eye ---------- */
function eye(cx, cy, ew, op, life, now){
  var hw = ew/2, hh = ew*.34, T = now/1000;
  var lowC = hh*1.25;                          // lower lid control (depth = .625hh)
  var upC = mix(lowC, -hh*2.05, op);           // upper lid: from lying on the lower lid to arched open
  var lx = look.x*hw*.2*life, ly = look.y*hh*.22*life;
  var lw = Math.max(1.2, ew*.0055);

  if(op > .002){
    ctx.save();
    ctx.beginPath(); ctx.moveTo(cx - hw, cy); ctx.quadraticCurveTo(cx, cy + upC, cx + hw, cy); ctx.quadraticCurveTo(cx, cy + lowC, cx - hw, cy); ctx.closePath();
    ctx.fillStyle = "#0a0807"; ctx.fill(); ctx.clip();
    /* white of the eye: tiny butter roses */
    var rs = Math.max(.6, ew*.0042);
    ctx.lineWidth = Math.max(.6, ew*.0012);
    for(var k = 0; k < roses.length; k++){
      var o = roses[k], x = cx + o.u*hw, y = cy + o.v*hh*.95;
      var d = Math.hypot(o.u*1.1, o.v), al = o.b*(.55 + .45*Math.sin(T*1.6 + o.ph))*(1 - Math.pow(Math.max(0, d - .55), 1.5)) ;
      if(al < .04) continue;
      ctx.strokeStyle = col(BUT, al*.85*op); ctx.beginPath(); ctx.arc(x, y, rs*(.6 + o.s), 0, 6.2832); ctx.stroke();
    }
    /* iris */
    var ix = cx + lx, iy = cy + ly + hh*.04, R = hh*.92;
    var g = ctx.createRadialGradient(ix, iy, R*.3, ix, iy, R*1.05); g.addColorStop(0, "#1a0d0a"); g.addColorStop(1, "#2a110c");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ix, iy, R, 0, 6.2832); ctx.fill();
    var pr = R*(.36 + .05*Math.sin(T*.9) - .06*life);   // pupil breathes, tightens as it wakes
    ctx.lineCap = "round";
    for(var f = 0; f < fibres.length; f++){
      var F = fibres[f], sw = Math.sin(T*1.3 + F.ph)*.015, a = F.a + sw, ln = R*(F.l*(.92 + .08*Math.sin(T*2 + F.ph)));
      var ca = Math.cos(a), sa = Math.sin(a), r0 = pr*1.05;
      ctx.lineWidth = Math.max(.7, ew*.0019*F.w);
      ctx.strokeStyle = F.c ? col(BUT, .5 + .35*F.k) : col(F.k > .5 ? BRL : BRK, .85);
      ctx.beginPath(); ctx.moveTo(ix + ca*r0, iy + sa*r0); ctx.lineTo(ix + ca*ln, iy + sa*ln); ctx.stroke();
    }
    ctx.lineWidth = Math.max(1, ew*.003); ctx.strokeStyle = col(BRL, .7); ctx.beginPath(); ctx.arc(ix, iy, R, 0, 6.2832); ctx.stroke();
    ctx.fillStyle = "#050505"; ctx.beginPath(); ctx.arc(ix, iy, pr, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = col(BRL, .9); ctx.lineWidth = Math.max(1, ew*.0028); ctx.stroke();
    ctx.fillStyle = col(BUT, .95); ctx.beginPath(); ctx.arc(ix - pr*.38, iy - pr*.42, pr*.2, 0, 6.2832); ctx.fill();
    ctx.fillStyle = col(BUT, .5); ctx.beginPath(); ctx.arc(ix + pr*.35, iy + pr*.3, pr*.07, 0, 6.2832); ctx.fill();
    /* lid shadow on the eye */
    var sh = ctx.createLinearGradient(0, cy + upC*.5, 0, cy + upC*.5 + hh*.5); sh.addColorStop(0, "rgba(5,5,5,.75)"); sh.addColorStop(1, "rgba(5,5,5,0)");
    ctx.fillStyle = sh; ctx.fillRect(cx - hw, cy + upC*.5 - 2, ew, hh*.6);
    ctx.restore();
  }
  /* lids, drawn as the logo's line */
  ctx.lineCap = "round"; ctx.strokeStyle = col(BUT, 1);
  ctx.lineWidth = lw*1.5; ctx.beginPath(); ctx.moveTo(cx - hw, cy); ctx.quadraticCurveTo(cx, cy + upC, cx + hw, cy); ctx.stroke();
  if(op > .01){ ctx.lineWidth = lw; ctx.strokeStyle = col(BUT, .85*cl(op*3)); ctx.beginPath(); ctx.moveTo(cx - hw, cy); ctx.quadraticCurveTo(cx, cy + lowC, cx + hw, cy); ctx.stroke(); }
  /* upper lashes: hang down when closed, flip up as the lid lifts */
  var L0 = ew*.085;
  for(var j = 0; j < lashes.length; j++){
    var s = lashes[j], P = qp(cx - hw, cy, cx, cy + upC, cx + hw, cy, s.t);
    var tl = Math.hypot(P[2], P[3]) || 1, nx = P[3]/tl, ny = -P[2]/tl;           // normal pointing "up/out" of the arch
    var spread = (s.t - .5)*1.1 + s.b;
    var dnX = Math.sin(spread)*.9, dnY = Math.cos(spread);                        // hanging lash direction
    var upX = nx + (s.t - .5)*.5, upY = ny;
    var k2 = ease(op), dx = mix(dnX, upX, k2), dy = mix(dnY, upY, k2), dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl;
    var len = L0*s.l*(1 + .25*op), bx = P[0] + dx*len, by = P[1] + dy*len;
    var bend = len*.18*(op - .5)*2;
    ctx.strokeStyle = col(BRL, .95); ctx.lineWidth = Math.max(1, ew*.0042);
    ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.quadraticCurveTo(P[0] + dx*len*.55 - dy*bend, P[1] + dy*len*.55 + dx*bend, bx, by); ctx.stroke();
    if(s.tip && ew > 120){ ctx.fillStyle = col(BUT, .95); ctx.beginPath(); ctx.arc(bx, by, Math.max(1, ew*.0045), 0, 6.2832); ctx.fill(); }
  }
  /* lower lashes, short, only when open */
  if(op > .05) for(var m = 0; m < low.length; m++){
    var w2 = low[m], Q = qp(cx - hw, cy, cx, cy + lowC, cx + hw, cy, w2.t), ql = Math.hypot(Q[2], Q[3]) || 1, mx = -Q[3]/ql, my = Q[2]/ql;
    var ll = ew*.03*w2.l*op; ctx.strokeStyle = col(BRK, .8*op); ctx.lineWidth = Math.max(.8, ew*.0028);
    ctx.beginPath(); ctx.moveTo(Q[0], Q[1]); ctx.lineTo(Q[0] + (mx + (w2.t - .5)*.6)*ll, Q[1] + my*ll); ctx.stroke();
  }
}

/* ---------- frame ---------- */
var lastK = -1, lastE = -1, inUI = null;
function draw(now){
  if(!t0) t0 = now;
  var auto = calm ? 1 : AUTO*ease((now - t0)/2600);
  var tgt = calm ? 1 : Math.max(p, auto);
  q += (tgt - q)*(calm ? 1 : .09); if(Math.abs(tgt - q) < .0004) q = tgt;

  var open = io(seg(q, .04, .38));                 // lids lift
  var life = ease(seg(q, .30, .46))*(1 - seg(q, .62, .70));
  var fly = io(seg(q, .52, .80));                  // travel into the O
  var ringK = ease(seg(q, .60, .80));
  var shut = ease(seg(q, .74, .84));               // closes into the logo's resting eye
  var hand = ease(seg(q, .82, .87));               // canvas eye hands over to the live logo eye
  var lett = io(seg(q, .84, .95));                 // N from the left, ETIS from the right
  var ui = q > .95;

  /* wander + pointer */
  var T = now/1000, wx = Math.sin(T*.43)*.5 + Math.sin(T*.19)*.3, wy = Math.sin(T*.31 + 1)*.35;
  look.x += ((ptr.x*.7 + wx*.5) - look.x)*.05; look.y += ((ptr.y*.6 + wy*.4) - look.y)*.05;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#050505"; ctx.fillRect(0, 0, W, H);
  var amb = (1 - fly)*(calm ? 0 : 1);
  if(amb > .01){
    var hz = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.max(W, H)*.62);
    hz.addColorStop(0, col(BRK, (.10 + .26*open)*amb)); hz.addColorStop(.55, col(BRK, (.04 + .08*open)*amb)); hz.addColorStop(1, "rgba(5,5,5,0)");
    ctx.fillStyle = hz; ctx.fillRect(0, 0, W, H);
    for(var k = 0; k < stars.length; k++){ var s = stars[k]; ctx.fillStyle = col(BUT, s.a*(.6 + .4*Math.sin(T*1.5 + s.tw))*amb); ctx.fillRect(s.x*W, s.y*H, s.s, s.s); }
  }

  /* the wordmark waits in the middle of the screen, then rises into place as the rest appears */
  var rise = calm ? 1 : io(seg(q, .9, .985));
  if(top){ var tb = top.getBoundingClientRect(), base = tb.top - shift + tb.height/2, want = (1 - rise)*(stage.clientHeight/2 - base);
    if(Math.abs(want - shift) > .3){ shift = want; top.style.transform = shift ? "translate3d(0," + shift.toFixed(1) + "px,0)" : ""; } }
  /* where the O is */
  var er = eyeEl ? eyeEl.getBoundingClientRect() : {left:W/2 - 40, top:H/2 - 40, width:80, height:80};
  var sr = stage.getBoundingClientRect();
  var ox = er.left - sr.left + er.width/2, oy = er.top - sr.top + er.height/2, orad = er.width/2;
  var bigW = Math.min(W*(small ? .86 : .62), H*1.25), endW = orad*1.25;
  var ew = mix(bigW*(1 + .06*life), endW, fly), cx = mix(W/2, ox, fly), cy = mix(H/2 + (small ? 0 : H*.02), oy + orad*.12*shut, fly);
  var op = open*(1 - shut);
  if(hand < 1){
    ctx.globalAlpha = 1 - hand;
    eye(cx, cy, ew, op, life, now);
    if(ringK > 0){
      var rr = mix(ew*.78, orad*.92, fly), rw = Math.max(1.5, rr*.085);
      ctx.lineCap = "round"; ctx.lineWidth = rw; ctx.strokeStyle = col(BUT, 1);
      ctx.beginPath(); ctx.arc(cx, mix(cy, oy, fly), rr, -Math.PI/2, -Math.PI/2 + ringK*6.2832*.999); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /* DOM handover: live logo eye, letters, then the rest */
  var e = calm ? 1 : hand, kk = calm ? 1 : lett;
  if(Math.abs(e - lastE) > .002){ mark.style.setProperty("--e", e.toFixed(3)); lastE = e; }
  if(Math.abs(kk - lastK) > .002){ mark.style.setProperty("--k", kk.toFixed(3)); lastK = kk; }
  if(ui !== inUI || calm){ inUI = ui || calm; hx.classList.toggle("hx-in", inUI); if(h1) h1.classList.toggle("rv-on", inUI); }
  if(hint) hint.style.opacity = calm ? 0 : (1 - seg(p, .01, .05)).toFixed(3);
  if(skip) skip.style.opacity = calm ? 0 : (1 - seg(q, .84, .9)).toFixed(3), skip.style.pointerEvents = q > .88 ? "none" : "";
}

/* ---------- loop: runs while the stage is on screen ---------- */
var vis = true, raf = 0;
function frame(now){ raf = 0; p = progress(); draw(now); if(vis && !calm) raf = requestAnimationFrame(frame); }
if("IntersectionObserver" in window) new IntersectionObserver(function(es){ vis = es[0].isIntersecting; if(vis && !raf) raf = requestAnimationFrame(frame); }).observe(stage);
addEventListener("scroll", function(){ if(!raf) raf = requestAnimationFrame(frame); }, {passive:true});
raf = requestAnimationFrame(frame);
if(calm){ p = q = 1; }

/* Skip: straight to the finished first screen */
if(skip) skip.addEventListener("click", function(e){ e.preventDefault(); var y = sec.offsetTop + sec.offsetHeight - innerHeight; scrollTo({top:y, behavior:"auto"}); q = 1; });
})();
