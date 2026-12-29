/* NOETIS research desk: a short glimpse of three features.
   Sample data, fictional brands. Click a feature to look inside. */
(function(){
"use strict";
var main = document.getElementById("deskMain"); if(!main) return;
var EYE = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5 12 Q12 5.5 19 12 Q12 17.5 5 12Z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="11.6" r="2.6" fill="currentColor"/></svg>';
function top(h, sub){ return '<div class="ap-top"><div><h3>'+h+'</h3><p>'+sub+'</p></div><span class="ap-ready">'+EYE+'Desk ready</span></div>'; }
function note(txt, act){ return '<div class="ap-note"><span class="ap-eye">'+EYE+'</span><p><b>Desk</b> '+txt+'</p><span class="ap-yes"><i></i>'+act+'</span></div>'; }
function bar(name, w, v, me){ return '<div class="ap-bar'+(me?' me':'')+'"><span>'+name+'</span><div><i style="--w:'+w+'%"></i></div><b>'+v+'</b></div>'; }
function tile(c, rank, label, x, why){ return '<div class="ap-win"><div class="ap-wh"><span class="ap-rank">#'+rank+'</span><span class="ap-wl">'+label+'</span><em>'+x+'<small>vs. usual</small></em></div><div class="ap-tile" style="--c:'+c+'"><b>'+label+'</b></div><p class="ap-why">'+why+'</p></div>'; }
function more(inner){ return '<div class="ap-more"><div class="ap-blur" aria-hidden="true">'+inner+'</div><p class="ap-plate">'+EYE+'<span><b>The full read is for clients</b>Walked through on a discovery call</span></p></div>'; }
var V = [
  function(){ return top("Brand read", "@kumocoffee · last 90 days")
    + '<div class="ap-kpis"><div><span>Followers</span><b>48.2K</b><em class="up">+3.1%</em></div><div><span>Avg. engagement</span><b>4.6%</b><em>Category 2.9%</em></div><div><span>Best format</span><b>Reels</b><em>5.8% engagement</em></div></div>'
    + more(note("Behind-the-roast reels get 2.4× their usual views.", "Add to brief")
      + '<div class="ap-cmp"><h4>Best posting windows</h4>' + bar("Tue 8–10 am", 82, "6.2%") + bar("Sat 11 am–1 pm", 64, "5.1%") + bar("Thu 7–9 pm", 48, "3.9%") + '</div>'); },
  function(){ return top("Competitor compare", "@kumocoffee vs. 3 coffee brands · engagement rate")
    + '<div class="ap-cmp">' + bar("@kumocoffee", 78, "4.6%", true) + bar("@hanabrew", 58, "3.4%") + '</div>'
    + more('<div class="ap-cmp">' + bar("@fernroasters", 46, "2.7%") + bar("@dailycup.co", 32, "1.9%") + '</div>'
      + note("You lead on reels, but trail on carousels: rivals post 3× more of them.", "Add to brief")); },
  function(){ return top("Winners feed", "Coffee category · posts beating their brand’s normal")
    + '<div class="ap-wins">' + tile("#5a2a1f", 1, "Reel", "6.1×", "First pour, no talking.")
    + '<div class="ap-wblur" aria-hidden="true">' + tile("#3d3324", 2, "Carousel", "4.3×", "A menu people save.") + tile("#2a2622", 3, "Reel", "3.8×", "Staff picks, filmed handheld.") + '</div></div>'
    + more(note("Quiet, unscripted videos are winning this month.", "Save idea")); }
];
var tabs = document.querySelectorAll("[data-desk]"), cur = -1, mob = matchMedia("(max-width:860px)");
function show(k, scroll){
  if(k === cur) return; cur = k;
  Array.prototype.forEach.call(tabs, function(b){ var on = +b.dataset.desk === k; b.classList.toggle("on", on); if(b.getAttribute("role") === "tab") b.setAttribute("aria-selected", on); });
  main.classList.remove("in");
  setTimeout(function(){ main.innerHTML = V[k](); void main.offsetWidth; main.classList.add("in"); }, cur === k && main.innerHTML ? 220 : 0);
  if(scroll && mob.matches){ var app = document.getElementById("deskApp"); setTimeout(function(){ app.scrollIntoView({behavior:"smooth", block:"center"}); }, 60); }
}
Array.prototype.forEach.call(tabs, function(b){ b.addEventListener("click", function(){ show(+b.dataset.desk, b.getAttribute("role") === "tab"); }); });
main.innerHTML = V[0](); cur = 0;
})();
