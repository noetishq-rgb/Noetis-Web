/* NOETIS research desk: an interactive glimpse with sample data.
   Every brand here is fictional. Numbers are illustrative. */
(function(){
"use strict";
var root = document.getElementById("desk"); if(!root) return;
var main = document.getElementById("deskMain"), ix = document.getElementById("deskIx"), app = document.getElementById("deskApp");
var calm = document.documentElement.classList.contains("calm") || matchMedia("(prefers-reduced-motion: reduce)").matches;
var small = matchMedia("(max-width:860px)").matches;
var EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5 12 Q12 5.5 19 12 Q12 17.5 5 12Z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="11.6" r="2.6" fill="currentColor"/></svg>';
var STEPS = ["Set up","Confirm accounts","Run","Results","Next step"];

function head(title, sub, step){
  return '<div class="ap-top"><div><h3>'+title+'</h3><p>'+sub+'</p></div><span class="ap-ready">'+EYE+'Desk ready</span></div>'
    + (step != null ? '<ol class="ap-steps">'+STEPS.map(function(s, k){ return '<li class="'+(k < step ? 'done' : k === step ? 'on' : '')+'">'+(k+1)+'. '+s+'</li>'; }).join("")+'</ol>' : '');
}
function note(text, yes){ return '<div class="ap-note"><span class="ap-eye">'+EYE+'</span><p><b>Desk</b> '+text+'</p><button type="button" class="ap-no">Not now</button><button type="button" class="ap-yes"><i></i>'+yes+'</button></div>'; }
function bars(rows, max, unit){ return '<div class="ap-bars">'+rows.map(function(r){ return '<div class="ap-bar'+(r[2] ? ' hi' : '')+'"><span>'+r[0]+'</span><div><i style="--w:'+(r[1]/max*100).toFixed(1)+'%"></i></div><b>'+r[1]+unit+'</b></div>'; }).join("")+'</div>'; }
function tile(k){ var c = ["#2a221c","#3a1d17","#1f2420","#2b2a22","#231c26"][k%5]; return '<span class="ap-tile" style="--c:'+c+'"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M15 12 L29 20 L15 28Z" fill="rgba(246,231,193,.85)"/></svg></span>'; }

var VIEWS = [
  function(){ return head("Research one brand", "@kumocoffee · Specialty coffee · India · last 90 days", 3)
    + '<div class="ap-kpis"><div><span>Followers</span><b>48.2K</b><em class="up">+3.1% this period</em></div><div><span>Avg. engagement</span><b>4.6%</b><em class="up">Category: 2.9%</em></div><div><span>Posts</span><b>62</b><em>About 5 a week</em></div></div>'
    + note("Behind-the-roast reels get 2.4× their usual views. Add it to the brief?", "Add to brief")
    + '<div class="ap-two"><div class="ap-card"><p class="ap-h">Engagement by format</p>'+bars([["Reels",5.8,1],["Carousels",4.9],["Static",2.1]],6.5,"%")+'</div>'
    + '<div class="ap-card"><p class="ap-h">What’s working</p><ul class="ap-list"><li><b>Best time</b><span>Thu and Sun, 7–9 PM</span></li><li><b>Top topic</b><span>Origin stories from farms</span></li><li><b>Underused</b><span>Creator collaborations</span></li></ul></div></div>'; },
  function(){ return head("Compare brands", "4 brands · Specialty coffee · last 90 days · main brand: @kumocoffee", 3)
    + '<div class="ap-card"><p class="ap-h">Ranked by engagement rate</p><table class="ap-tbl"><thead><tr><th>#</th><th>Brand</th><th>Engagement</th><th>Reels share</th><th>Posts / wk</th></tr></thead><tbody>'
    + [["1","@brewnorth",5.2,"68%","6.1"],["2","@kumocoffee",4.6,"41%","4.8",1],["3","@arcroast",3.4,"55%","3.2"],["4","@daybreak.beans",2.2,"22%","7.4"]].map(function(r){ return '<tr'+(r[5] ? ' class="hi"' : '')+'><td>'+r[0]+'</td><td>'+r[1]+'</td><td><div class="ap-mini"><i style="--w:'+(r[2]/5.5*100)+'%"></i></div>'+r[2]+'%</td><td>'+r[3]+'</td><td>'+r[4]+'</td></tr>'; }).join("")
    + '</tbody></table></div>'
    + '<div class="ap-two"><div class="ap-card"><p class="ap-h">Where @kumocoffee leads</p><ul class="ap-list"><li><b>Carousels</b><span>1.6× the group’s average saves</span></li><li><b>Comments</b><span>Most replies per post</span></li></ul></div><div class="ap-card"><p class="ap-h">Where it trails</p><ul class="ap-list"><li><b>Reels</b><span>41% of posts vs 68% for the leader</span></li><li><b>Creators</b><span>No collaborations this period</span></li></ul></div></div>'; },
  function(){ return head("Find the top brands in a category", "Specialty coffee · India · 8 brands, each with a source link", 3)
    + '<div class="ap-card"><table class="ap-tbl"><thead><tr><th>#</th><th>Brand</th><th>Confirmed</th><th>Followers</th><th>Growth</th></tr></thead><tbody>'
    + [["@brewnorth","212K","+6.4%"],["@arcroast","164K","+2.1%"],["@kumocoffee","48.2K","+3.1%"],["@daybreak.beans","41.7K","+0.8%"],["@hillmark.coffee","33.0K","+9.2%"],["@lowtide.brew","27.5K","+4.4%"],["@saltpan.roasters","19.8K","+1.2%"],["@monsoon.cups","12.3K","+11.7%"]].map(function(r, k){ return '<tr><td>'+(k+1)+'</td><td>'+r[0]+' <span class="ap-src">source</span></td><td><span class="ap-ok">✓</span></td><td>'+r[1]+'</td><td class="up">'+r[2]+'</td></tr>'; }).join("")
    + '</tbody></table></div>'
    + note("@monsoon.cups is growing fastest from a small base. Watch it?", "Watch it"); },
  function(){ return head("Pitch audit for a prospect", "Prospect @halden.skin against 3 peers · last 90 days", 4)
    + '<div class="ap-two"><div class="ap-card"><p class="ap-h">Scorecard <span class="ap-soft">prospect vs peer average</span></p>'
    + [["Consistency",72,64],["Engagement",48,61],["Formats",39,70],["Posting rhythm",81,66],["Creators",22,58]].map(function(r){ return '<div class="ap-score"><span>'+r[0]+'</span><div><i class="me" style="--w:'+r[1]+'%"></i><i class="pe" style="--w:'+r[2]+'%"></i></div><b>'+r[1]+'</b></div>'; }).join("")
    + '<p class="ap-legend"><i class="me"></i>@halden.skin <i class="pe"></i>Peers</p></div>'
    + '<div class="ap-card"><p class="ap-h">3 biggest opportunities</p><ol class="ap-opps"><li><b>Turn tutorials into reels.</b> Peers get 2.1× reach from short how-tos.</li><li><b>Bring in creators.</b> No creator posts in 90 days; peers average 9.</li><li><b>Own one topic.</b> Ingredient stories outperform product shots by 3×.</li></ol><span class="ap-doc">Google Doc ready to review</span></div></div>'; },
  function(){ var cards = [["Hillmark Coffee","8.5",0],["Halden Skin","4.1",1],["Velune Cycles","3.5",2]];
    return head("Posts beating their brand’s normal views", "3 winners from 41 posts judged, across 5 brands.", null)
    + '<div class="ap-filters"><span>Posted in the last</span><button type="button" class="f">7 days</button><button type="button" class="f">30 days</button><button type="button" class="f on">90 days</button><span>Beat normal by</span><button type="button" class="f2 on">2×</button><button type="button" class="f2">3×</button><button type="button" class="f2">5×</button></div>'
    + '<div class="ap-wins">'+cards.map(function(c, k){ return '<div class="ap-win"><div class="ap-wh"><span class="ap-rank">#'+(k+1)+'</span><b>'+c[0]+'</b><em>'+c[1]+'×<small>their normal</small></em></div>'+tile(c[2])+'</div>'; }).join("")+'</div>'; }
];

var cur = -1;
function show(v, fromScroll){
  if(v === cur) return; cur = v;
  main.classList.remove("in"); main.innerHTML = VIEWS[v]();
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ main.classList.add("in"); }); });
  app.querySelectorAll(".app-nav button").forEach(function(b){ b.classList.toggle("on", +b.dataset.v === v); });
  app.querySelectorAll(".app-seg button").forEach(function(b){ b.classList.toggle("on", (v === 4) === (+b.dataset.v === 4)); });
  Array.prototype.forEach.call(ix.children, function(li, k){ li.classList.toggle("on", k === v); });
}
function jump(v){
  if(small || calm || !sticky()){ show(v); return; }
  var r = root.getBoundingClientRect(), span = root.offsetHeight - innerHeight;
  scrollTo({top: scrollY + r.top + span*(v + .5)/5, behavior:"smooth"}); show(v);
}
function sticky(){ return root.offsetHeight > innerHeight*1.5; }
root.addEventListener("click", function(ev){
  var b = ev.target.closest("[data-v]"); if(b){ if(ix.contains(b)) jump(+b.dataset.v); else show(+b.dataset.v); return; }
  var y = ev.target.closest(".ap-yes"); if(y){ var n = y.closest(".ap-note"); n.classList.add("done"); y.innerHTML = "Done ✓"; return; }
  var no = ev.target.closest(".ap-no"); if(no){ no.closest(".ap-note").classList.add("gone"); return; }
  var f = ev.target.closest(".f,.f2"); if(f){ f.parentNode.querySelectorAll("."+f.className.split(" ")[0]).forEach(function(x){ x.classList.remove("on"); }); f.classList.add("on"); main.querySelectorAll(".ap-win").forEach(function(w, k){ w.style.opacity = f.textContent === "5×" && k > 0 ? .25 : f.textContent === "3×" && k > 2 ? .25 : 1; }); }
});
function onScroll(){
  if(small || calm || !sticky()) return;
  var r = root.getBoundingClientRect(), span = root.offsetHeight - innerHeight, p = Math.min(.999, Math.max(0, -r.top/span));
  show(Math.floor(p*5), true);
}
addEventListener("scroll", onScroll, {passive:true});
show(0); onScroll();
})();
