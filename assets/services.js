/* NOETIS services page. Uses the shared core from site.js (window.NOETIS):
   eyes, header, menu, cursor, rise-in. Everything here is page-specific:
   the problem finder, the chapter bar, and one method visual per service. */
(function(){
"use strict";
var N = window.NOETIS; if(!N) return;
var $ = N.$, calm = N.calm, clamp = N.clamp, lerp = N.lerp;
var SVGNS = "http://www.w3.org/2000/svg";
function el(tag, cls, html, parent){ var x = document.createElement(tag); if(cls) x.className = cls; if(html != null) x.innerHTML = html; if(parent) parent.appendChild(x); return x; }
function rnd(seed){ return function(){ seed = (seed*16807) % 2147483647; return (seed-1)/2147483646; }; }
/* Show elements whose data-from / data-to range includes step i. */
function ranges(root, i){
  Array.prototype.forEach.call(root.querySelectorAll("[data-from]"), function(x){
    var f = +x.dataset.from, t = x.dataset.to != null ? +x.dataset.to : 99;
    x.classList.toggle("show", i >= f && i <= t);
  });
}

/* ---------- Eyes ---------- */
var sEye = N.makeEye($("sEye"), {stroke:6.4});
setTimeout(function(){ N.openSlow(sEye, function(){ sEye.blinks = true; }); }, 300);
var ctaEyes = [];
Array.prototype.forEach.call(document.querySelectorAll("[data-eye]"), function(h){ var e = N.makeEye(h, {stroke:6.6}); ctaEyes.push(e); });
var eyeIO = new IntersectionObserver(function(en){ en.forEach(function(x){ if(!x.isIntersecting) return; ctaEyes.forEach(function(e){ if(e.host === x.target && !e.opened){ e.opened = true; N.openSlow(e, function(){ e.blinks = true; }); } }); eyeIO.unobserve(x.target); }); }, {threshold:.6});
ctaEyes.forEach(function(e){ eyeIO.observe(e.host); });

/* Finder rows draw the hero eye's attention like a call to action does. */
Array.prototype.forEach.call(document.querySelectorAll(".fr"), function(a){ a.classList.add("js-cta"); });

/* ---------- Chapter bar ---------- */
var chapnav = $("chapnav"), chapBar = $("chapBar"), head = $("head");
var chapLinks = Array.prototype.slice.call(chapnav.querySelectorAll("a"));
var chapters = chapLinks.map(function(a){ return $(a.dataset.to); });
var hero = $("top"), loop = $("loop"), activeCh = -1;
function placeBar(a){ if(!a){ chapBar.style.width = 0; return; } chapBar.style.left = a.offsetLeft+"px"; chapBar.style.width = a.offsetWidth+"px";
  var box = a.parentNode; if(a.offsetLeft < box.scrollLeft || a.offsetLeft + a.offsetWidth > box.scrollLeft + box.clientWidth) box.scrollTo({left:a.offsetLeft - 24, behavior: calm ? "auto" : "smooth"}); }
function onChapScroll(){
  var y = innerHeight*.35, show = hero.getBoundingClientRect().bottom < 80 && loop.getBoundingClientRect().top > y;
  chapnav.classList.toggle("show", show);
  chapnav.classList.toggle("up", head.classList.contains("hide"));
  var idx = -1; chapters.forEach(function(c, i){ if(c.getBoundingClientRect().top < y) idx = i; });
  if(idx !== activeCh){ activeCh = idx; chapLinks.forEach(function(a, i){ a.classList.toggle("on", i === idx); if(i === idx) a.setAttribute("aria-current","true"); else a.removeAttribute("aria-current"); }); placeBar(chapLinks[idx]); }
}

/* ======================================================================
   VISUALS: one per service. Each returns { set(step), tick(t) optional }.
   ====================================================================== */
var VIS = {};

/* 01 Brand Strategy: a positioning map. The brand is understood, the
   category is plotted, the audience's need appears, the brand moves into
   the white space, the narrative is written, the system grows around it. */
VIS.strategy = function(host){
  host.classList.add("v-map");
  var r = rnd(7), comp = "";
  for(var k=0;k<11;k++){ var cx = 170 + (r()-.5)*150, cy = 300 + (r()-.5)*110; comp += '<circle data-from="1" class="fade" cx="'+cx.toFixed(0)+'" cy="'+cy.toFixed(0)+'" r="'+(5+r()*4).toFixed(1)+'" fill="rgba(246,231,193,.42)" style="transition-delay:'+(k*60)+'ms"/>'; }
  host.innerHTML =
    '<svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid meet">'+
      '<g data-from="1" class="fade" stroke="rgba(246,231,193,.18)" stroke-width="1"><line x1="40" y1="225" x2="560" y2="225"/><line x1="300" y1="40" x2="300" y2="410"/></g>'+
      '<g data-from="1" class="fade" font-family="JetBrains Mono, monospace" font-size="10" fill="rgba(246,231,193,.5)"><text x="44" y="216">familiar</text><text x="556" y="216" text-anchor="end">distinct</text><text x="308" y="52">emotional</text><text x="308" y="404">functional</text></g>'+
      '<g data-from="1" class="fade"><text x="170" y="388" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="rgba(246,231,193,.55)">where the category clusters</text></g>'+
      comp+
      '<g data-from="2" class="fade"><ellipse cx="445" cy="128" rx="92" ry="60" fill="rgba(163,58,42,.14)" stroke="rgba(207,92,71,.7)" stroke-dasharray="4 5"/>'+
        '<text x="445" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="rgba(207,92,71,.95)" data-from="2" data-to="4" class="fade">what people actually need</text></g>'+
      '<g class="dot" id="mapDot">'+
        '<circle class="ring" data-from="5" r="84" fill="none" stroke="rgba(246,231,193,.16)"/>'+
        '<circle class="ring" data-from="5" r="58" fill="none" stroke="rgba(246,231,193,.26)"/>'+
        '<circle class="ring" data-from="5" r="34" fill="none" stroke="rgba(246,231,193,.4)"/>'+
        '<g data-from="5" class="fade" font-family="JetBrains Mono, monospace" font-size="9.5" fill="rgba(246,231,193,.75)"><text x="26" y="-26">voice</text><text x="43" y="-43">messaging</text><text x="61" y="-61">identity</text></g>'+
        '<circle r="11" fill="#d36a55"/><circle r="18" fill="none" stroke="#d36a55" stroke-width="1.2"/>'+
        '<text x="0" y="36" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-weight="600" font-size="12" fill="#F6E7C1" data-to="4" data-from="0" class="fade">you</text>'+
        '<g data-from="0" data-to="0" class="fade" font-family="JetBrains Mono, monospace" font-size="10" fill="rgba(246,231,193,.7)"><text x="-90" y="-50">goals</text><text x="58" y="-46">margins</text><text x="-112" y="62">constraints</text><text x="66" y="66">founders</text></g>'+
      '</g>'+
    '</svg>'+
    '<div class="cap">Positioning map · illustration</div>'+
    '<p class="stmt" data-from="4">For <u>the people who need it</u>, you are the <u>one choice</u> that <u>does this differently</u>, because <u>here is the proof</u>.</p>';
  var dot = host.querySelector("#mapDot");
  return { set:function(i){ ranges(host, i); var p = i >= 3 ? [445,128] : [300,225]; if(i === 4) p = [445,128]; dot.style.transform = "translate("+p[0]+"px,"+p[1]+"px)"; } };
};

/* 02 Launch Films: a storyboard that becomes a film. */
VIS.films = function(host){
  host.classList.add("v-film");
  var S = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  var sketch = [
    '<svg viewBox="0 0 160 100" '+S+'><path d="M10 70 H150"/><circle cx="112" cy="44" r="13"/><path d="M28 70 L48 52 L62 62 L80 44 L104 70"/></svg>',
    '<svg viewBox="0 0 160 100" '+S+'><circle cx="70" cy="34" r="9"/><path d="M70 43 V66 M58 52 H84 M62 84 L70 66 L78 84"/><rect x="92" y="56" width="44" height="6"/><path d="M98 62 V84 M130 62 V84"/></svg>',
    '<svg viewBox="0 0 160 100" '+S+'><rect x="62" y="14" width="36" height="70" rx="6"/><path d="M70 30 H90 M70 40 H86 M70 50 H90"/><circle cx="80" cy="74" r="3"/></svg>',
    '<svg viewBox="0 0 160 100" '+S+'><circle cx="52" cy="34" r="9"/><path d="M52 43 V70 M42 84 L52 70 L62 84"/><circle cx="108" cy="34" r="9"/><path d="M108 43 V70 M98 84 L108 70 L118 84 M60 54 H100"/><path d="M74 22 Q80 14 86 22" /></svg>',
    '<svg viewBox="0 0 160 100" '+S+'><circle cx="80" cy="50" r="30"/><circle cx="80" cy="50" r="12"/><path d="M40 20 L54 32 M120 20 L106 32"/></svg>',
    '<svg viewBox="0 0 160 100" '+S+'><path d="M40 44 H120"/><path d="M56 58 H104"/><circle cx="80" cy="26" r="7"/></svg>'
  ];
  var lines = ["Open on the problem","Someone we recognise","The product, in use","The moment it clicks","The detail that proves it","The line. End card."];
  var shots = ["#F6E7C1","#cf5c47","#efdcae","#8f3324","#F6E7C1","#d9c99f"];
  var board = sketch.map(function(s,k){ return '<div class="fr2" style="--shot:'+shots[k]+'"><span class="no">'+String(k+1).padStart(2,"0")+'</span>'+s+'<span class="ln">'+lines[k]+'</span></div>'; }).join("");
  var player = sketch.map(function(s,k){ return '<div class="shot" style="background:'+shots[k]+';color:#050505">'+s+'</div>'; }).join("");
  host.innerHTML = '<div class="cap">Storyboard to film · illustration</div><div class="board">'+board+'</div><div class="idea">One idea.</div>'+
    '<div class="player">'+player+'<div class="p-bar"><i></i></div><div class="p-tc">00:00</div></div>'+
    '<div class="formats"><span>16:9 hero film</span><span>9:16 cut</span><span>1:1 cut</span><span>6s teasers</span></div>';
  var sh = host.querySelectorAll(".shot"), bar = host.querySelector(".p-bar i"), tc = host.querySelector(".p-tc"), step = 0, t0 = 0;
  return {
    set:function(i){ step = i; for(var k=0;k<6;k++) host.classList.toggle("s"+k, k <= i); t0 = performance.now(); if(calm){ sh[0].classList.add("on"); bar.style.width = "100%"; tc.textContent = "01:00"; } },
    live:function(){ return step === 5; },
    tick:function(t){ var p = ((t - t0)/9000) % 1, k = Math.min(5, Math.floor(p*6)); for(var j=0;j<6;j++) sh[j].classList.toggle("on", j === k); bar.style.width = (p*100).toFixed(1)+"%"; var s = Math.round(p*60); tc.textContent = "00:"+String(s).padStart(2,"0"); }
  };
};

/* 03 UGC Campaigns: who the audience trusts, an idea, the right creators,
   briefs, content, and the campaign flowing out through people. */
VIS.ugc = function(host){
  var cv = el("canvas", "", null, host); el("div", "cap", "Brand, creators, audience · illustration", host);
  var ctx = cv.getContext("2d"), W = 0, H = 0, R = 0, dpr = 1, step = 0, r = rnd(19);
  var cre = [], aud = [], parts = [], A = {aud:0, trust:0, idea:0, pick:0, brief:0, tiles:0, flow:0};
  var CHOSEN = [0,2,5,6];
  for(var k=0;k<8;k++) cre.push({a:k/8*Math.PI*2 + (r()-.5)*.35, d:.27 + r()*.06, chosen:CHOSEN.indexOf(k) > -1});
  for(var j=0;j<150;j++){ var c = Math.floor(r()*8); aud.push({c:c, a:cre[c].a + (r()-.5)*.75, d:.43 + r()*.17, lit:0, ph:r()*6}); }
  function size(){ var b = host.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height; R = Math.min(W, H)*.5; cv.width = W*dpr; cv.height = H*dpr; }
  function pos(a, d){ return [W/2 + Math.cos(a)*d*R*1.45, H/2 + Math.sin(a)*d*R*1.08]; }
  function draw(t){
    if(!W) size();
    var T = {aud:1, trust: step < 2 ? 1 : .35, idea: step >= 1 ? 1 : 0, pick: step >= 2 ? 1 : 0, brief: step >= 3 ? 1 : 0, tiles: step >= 4 ? 1 : 0, flow: step >= 5 ? 1 : 0};
    for(var key in A) A[key] = calm ? T[key] : lerp(A[key], T[key], .06);
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
    var cx = W/2, cy = H/2;
    cre.forEach(function(c){ c.p = pos(c.a, c.d); });
    /* trust lines */
    ctx.lineWidth = 1;
    aud.forEach(function(u){ u.p = pos(u.a, u.d); var c = cre[u.c], al = .07*A.trust*(c.chosen ? 1 : 1-A.pick*.7); if(al < .005) return; ctx.strokeStyle = "rgba(246,231,193,"+al.toFixed(3)+")"; ctx.beginPath(); ctx.moveTo(u.p[0],u.p[1]); ctx.lineTo(c.p[0],c.p[1]); ctx.stroke(); });
    /* idea ripple */
    if(A.idea > .01){ for(var q=0;q<3;q++){ var ph = ((t/2400) + q/3) % 1; ctx.strokeStyle = "rgba(207,92,71,"+(A.idea*(1-ph)*.55).toFixed(3)+")"; ctx.beginPath(); ctx.arc(cx, cy, 14 + ph*R*.3, 0, 7); ctx.stroke(); } }
    /* brief lines */
    if(A.brief > .01){ ctx.setLineDash([3,5]); ctx.strokeStyle = "rgba(207,92,71,"+(A.brief*.8).toFixed(3)+")"; cre.forEach(function(c){ if(!c.chosen) return; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(lerp(cx,c.p[0],A.brief), lerp(cy,c.p[1],A.brief)); ctx.stroke(); }); ctx.setLineDash([]); }
    /* flow particles */
    if(A.flow > .5 && !calm && Math.random() < .5){ var u = aud[Math.floor(Math.random()*aud.length)]; if(cre[u.c].chosen) parts.push({u:u, s:t}); }
    parts = parts.filter(function(p){ var k = (t - p.s)/1100; if(k >= 1){ p.u.lit = 1; return false; } var c = cre[p.u.c].p; ctx.fillStyle = "#d36a55"; ctx.beginPath(); ctx.arc(lerp(c[0],p.u.p[0],k), lerp(c[1],p.u.p[1],k), 1.8, 0, 7); ctx.fill(); return true; });
    if(calm && A.flow > .5) aud.forEach(function(u){ if(cre[u.c].chosen) u.lit = .8; });
    /* audience */
    aud.forEach(function(u){ u.lit *= calm ? 1 : .992; var lit = u.lit*A.flow; ctx.fillStyle = lit > .05 ? "rgba(211,106,85,"+(.35+lit*.65).toFixed(3)+")" : "rgba(246,231,193,"+(.38*A.aud).toFixed(3)+")"; ctx.beginPath(); ctx.arc(u.p[0], u.p[1], 2.1 + lit*1.6, 0, 7); ctx.fill(); });
    /* creators */
    cre.forEach(function(c, i){
      var dim = c.chosen ? 1 : 1 - A.pick*.65;
      ctx.fillStyle = "#080706"; ctx.strokeStyle = "rgba(246,231,193,"+(.85*dim).toFixed(3)+")"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(c.p[0], c.p[1], 9, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(246,231,193,"+(.8*dim).toFixed(3)+")"; ctx.beginPath(); ctx.arc(c.p[0], c.p[1]-2.5, 2.6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(c.p[0], c.p[1]+6, 5, Math.PI*1.15, Math.PI*1.85); ctx.stroke();
      if(c.chosen && A.pick > .01){ ctx.strokeStyle = "rgba(207,92,71,"+A.pick.toFixed(3)+")"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(c.p[0], c.p[1], 15, 0, 7); ctx.stroke(); }
      if(c.chosen && A.tiles > .01){ var ox = c.p[0] + (c.p[0] > cx ? 20 : -36), oy = c.p[1] - 18; for(var m=0;m<2;m++){ ctx.fillStyle = "rgba(246,231,193,"+(A.tiles*(m ? .45 : .85)).toFixed(3)+")"; ctx.fillRect(ox + m*9, oy + m*6, 14, 18); } }
    });
    /* brand */
    ctx.fillStyle = "#080706"; ctx.strokeStyle = "#F6E7C1"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, 12, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d36a55"; ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, 7); ctx.fill();
    ctx.font = "500 10px JetBrains Mono, monospace"; ctx.textAlign = "center"; ctx.fillStyle = "rgba(246,231,193,.75)";
    ctx.fillText(step >= 1 ? "the idea" : "brand", cx, cy + 28);
    if(A.flow > .3){ ctx.fillStyle = "rgba(207,92,71,"+A.flow.toFixed(3)+")"; ctx.fillText("saves · shares · replies · comments", cx, H - 34); }
    else if(step === 0){ ctx.fillStyle = "rgba(246,231,193,.55)"; ctx.fillText("who your audience already listens to", cx, H - 34); }
  }
  addEventListener("resize", function(){ size(); draw(performance.now()); });
  return { set:function(i){ step = i; if(calm) draw(0); }, live:function(){ return !calm; }, tick:draw };
};

/* 04 Social & Content: from scattered posts to a system. */
VIS.social = function(host){
  host.classList.add("v-eco");
  var r = rnd(42), tiles = [], n = 35;
  var heads = [
    ["Instagram",14,10,1,1],["LinkedIn",44,10,1,1],["YouTube",74,10,1,1],
    ["Point of view",10,10,2,3],["Behind the work",40,10,2,3],["Proof",72,10,2,3],
  ];
  var hh = heads.map(function(h){ return '<span class="h fade" data-from="'+h[3]+'" data-to="'+h[4]+'" style="left:'+h[1]+'%;top:'+h[2]+'%">'+h[0]+'</span>'; }).join("");
  var days = "MTWTFSS".split("").map(function(d,k){ return '<span class="h fade" data-from="4" style="left:'+(19.5+k*9.6)+'%;top:10%">'+d+'</span>'; }).join("");
  host.innerHTML = '<div class="cap">Content ecosystem · illustration</div>'+hh+days+
    '<span class="h fade" data-from="5" style="left:auto;right:22px;top:auto;bottom:30px;color:#d36a55">signals shape next month ↺</span>';
  for(var k=0;k<n;k++){ var t = el("i","tile",null,host); tiles.push({el:t, p:k%3, rx:8+r()*80, ry:16+r()*64, rot:(r()-.5)*50, sc:.6+r()*.8, op:.35+r()*.65, ch:Math.floor(r()*3)}); }
  var SIG = [3,9,16,22,27];
  return { set:function(i){
    ranges(host, i);
    var perCh = [0,0,0], perP = [0,0,0];
    tiles.forEach(function(t, k){
      var x, y, rot = 0, sc = 1, op = 1, cls = "tile";
      if(i === 0){ x = t.rx; y = t.ry; rot = t.rot; sc = t.sc; op = t.op; }
      else if(i === 1){ var c = t.ch, m = perCh[c]++; x = 12 + c*30 + (m%3)*6.2; y = 20 + Math.floor(m/3)*15; op = .8; }
      else if(i <= 3){ var g = t.p, m2 = perP[g]++; cls += " p"+g;
        if(i === 2){ var ang = m2*2.4, rad = 3 + Math.sqrt(m2)*4.2; x = 17 + g*31 + Math.cos(ang)*rad; y = 46 + Math.sin(ang)*rad*1.3; rot = (m2%3-1)*8; sc = .85 + (m2%4)*.08; }
        else { x = 10 + g*31 + (m2%4)*6.2; y = 22 + Math.floor(m2/4)*15; }
      }
      else { var col = k%7, row = Math.floor(k/7); x = 18 + col*9.6; y = 18 + row*15.2; cls += " p"+t.p; if(i === 5 && SIG.indexOf(k) > -1){ cls += " sig"; sc = 1.18; } else if(i === 5){ op = .55; } }
      t.el.className = cls; t.el.style.left = x+"%"; t.el.style.top = y+"%"; t.el.style.opacity = op; t.el.style.transform = "rotate("+rot+"deg) scale("+sc+")";
      t.el.style.transitionDelay = calm ? "0s" : (k*14)+"ms";
    });
  } };
};

/* 05 Brand Intelligence: scattered signals, read through five lenses,
   connected into insight, structured into one body of brand knowledge. */
VIS.intelligence = function(host){
  host.classList.add("v-intel");
  var LENS = ["Category","People","Competition","Presence","Human internet"];
  var FR = [
    [0,"trend: interest rising"],[0,"category: price-led claims"],[0,"shift: buyers research longer"],
    [1,"search: “best one for beginners”"],[1,"review: “wish I’d known sooner”"],[1,"comment: “is it worth it?”"],
    [2,"rival A: “fast. simple. easy.”"],[2,"rival B: “fast and easy”"],[2,"rival C: “simply fast”"],
    [3,"your site: three taglines"],[3,"your reviews: praise for support"],
    [4,"forum: “nobody explains setup”"],[4,"thread: “switched because…”"],[4,"video comments: setup questions"]
  ];
  var HOT = [5,6,7,8,11,13];
  var r = rnd(3), cols = "", frags = [];
  LENS.forEach(function(l,k){ cols += '<span class="col fade" data-from="1" data-to="2" style="left:'+(3+k*19.4)+'%"></span><span class="colh fade" data-from="1" data-to="2" style="left:'+(4+k*19.4)+'%">'+l+'</span>'; });
  var tree =
    '<svg class="fade" data-from="3" viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><g stroke="rgba(246,231,193,.25)" stroke-width=".3" fill="none">'+
    [12,30,50,70,88].map(function(x){ return '<path d="M50 30 C50 40 '+x+' 38 '+x+' 50"/>'; }).join("")+'</g>'+
    '<g class="fade" data-from="4" stroke="rgba(207,92,71,.6)" stroke-width=".35" stroke-dasharray="1 1.2" fill="none">'+[16,38,62,84].map(function(x){ return '<path d="M50 58 C50 66 '+x+' 66 '+x+' 76"/>'; }).join("")+'</g></svg>';
  var nodes = ["Positioning","Audience","Voice","Proof","Products"].map(function(t,k){ return '<span class="out fade" data-from="3" style="left:'+(12+k*19.5)+'%;top:50%;transform:translate(-50%,-50%);background:transparent;color:#F6E7C1;border:1px solid rgba(246,231,193,.4)">'+t+'</span>'; }).join("");
  var outs = ["Briefs","Scripts","Campaigns","AI assistant prompts"].map(function(t,k){ return '<span class="out fade" data-from="4" style="left:'+(16+k*22.5)+'%;top:80%;transform:translate(-50%,-50%)">'+t+'</span>'; }).join("");
  host.innerHTML = '<div class="cap">Signals to brand knowledge · illustration</div>'+cols+tree+nodes+outs+
    '<div class="card fade" data-from="3" style="left:50%;top:24%;transform:translate(-50%,-50%);text-align:center">Brand knowledge<small>one source of truth</small></div>'+
    '<span class="colh fade" data-from="5" style="left:auto;right:22px;top:auto;bottom:30px;color:#d36a55">new signals go back in ↺</span>';
  var cards = [["Everyone says “fast”.","messaging gap"],["Setup is the real fear.","perception gap"],["Nobody explains it.","white space"]].map(function(c,k){
    var d = el("div","card fade",c[0]+"<small>"+c[1]+"</small>",host); d.dataset.from = "2"; d.dataset.to = "2"; d.style.left = (6+k*31)+"%"; d.style.top = "72%"; return d; });
  FR.forEach(function(f,k){ var d = el("span","frag",f[1],host); frags.push({el:d, lens:f[0], rx:4+r()*66, ry:14+r()*72}); });
  return { set:function(i){
    ranges(host, i);
    var per = [0,0,0,0,0];
    frags.forEach(function(f,k){
      var x, y, op = 1, hot = false;
      if(i === 0){ x = f.rx; y = f.ry; }
      else if(i <= 2){ var m = per[f.lens]++; x = 4 + f.lens*19.4; y = 20 + m*9.5; hot = i === 2 && HOT.indexOf(k) > -1; op = i === 2 && !hot ? .35 : 1; }
      else if(i <= 4){ x = 4 + (k%5)*19.4; y = 92; op = 0; }
      else { var fresh = k%4 === 0; x = fresh ? (k%8 === 0 ? 4 : 70) : 4 + (k%5)*19.4; y = fresh ? 9 + (k%3)*5 + (k%8 === 0 ? 0 : 2) : 92; op = fresh ? 1 : 0; hot = fresh; }
      f.el.style.left = x+"%"; f.el.style.top = y+"%"; f.el.style.opacity = op; f.el.classList.toggle("hot", hot);
      f.el.style.maxWidth = i === 0 ? "30%" : "18.4%";
      f.el.style.transitionDelay = calm ? "0s" : (k*25)+"ms";
    });
  } };
};

/* ---------- Wire each method: steps drive the stage ---------- */
var methods = Array.prototype.map.call(document.querySelectorAll(".ch-method"), function(sec){
  var id = sec.dataset.vis, host = $("vis-"+id), steps = Array.prototype.slice.call(sec.querySelectorAll(".step"));
  var m = { sec:sec, steps:steps, vis:VIS[id](host), cur:-1, meter:sec.querySelector(".stage-meter i"), seen:false };
  steps.forEach(function(s, k){ s.querySelector(".step-b").addEventListener("click", function(){
    var r = s.getBoundingClientRect(); scrollTo({top: scrollY + r.top - (activeLine(m) - 30), behavior: calm ? "auto" : "smooth"}); setStep(m, k); }); });
  m.stage = sec.querySelector(".stage");
  setStep(m, 0);
  return m;
});
/* Where a step becomes active: mid-screen beside the stage on wide screens;
   just below the sticky stage on phones, so the active text is never hidden. */
function activeLine(m){ if(innerWidth > 980 || !m.stage) return innerHeight*.55; return Math.min(innerHeight*.85, m.stage.getBoundingClientRect().bottom + innerHeight*.08); }
function setStep(m, k){ if(k === m.cur) return; m.cur = k; m.steps.forEach(function(s, j){ s.classList.toggle("on", j === k); }); m.vis.set(k); m.meter.style.width = ((k+1)/m.steps.length*100)+"%"; kickVis(); }
function onMethodScroll(){
  methods.forEach(function(m){
    var r = m.sec.getBoundingClientRect(); m.seen = r.top < innerHeight && r.bottom > 0; if(!m.seen) return;
    var line = activeLine(m), k = 0; m.steps.forEach(function(s, j){ if(s.getBoundingClientRect().top < line) k = j; }); setStep(m, k);
  });
}
var visRunning = false;
function kickVis(){ if(!methods) return; if(visRunning || calm) { if(calm) methods.forEach(function(m){ if(m.vis.tick) m.vis.tick(performance.now()); }); return; } visRunning = true; requestAnimationFrame(visFrame); }
function visFrame(t){
  var any = false;
  methods.forEach(function(m){ if(m.seen && m.vis.tick && m.vis.live && m.vis.live()){ m.vis.tick(t); any = true; } });
  if(any && !document.hidden) requestAnimationFrame(visFrame); else visRunning = false;
}

/* ---------- Scroll ---------- */
var ticking = false;
function onScroll(){ onChapScroll(); onMethodScroll(); kickVis(); }
addEventListener("scroll", function(){ if(!ticking){ ticking = true; requestAnimationFrame(function(){ ticking = false; onScroll(); }); } }, {passive:true});
addEventListener("resize", function(){ activeCh = -1; onScroll(); });
document.addEventListener("visibilitychange", function(){ if(!document.hidden) kickVis(); });
onScroll();

/* ---------- Motion toggle ---------- */
var mb = $("motionBtn"); mb.textContent = calm ? "Turn motion on" : "Reduce motion";
mb.addEventListener("click", function(){ N.store.set("noetis-calm", calm ? "0" : "1"); location.reload(); });
})();
