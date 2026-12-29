/* NOETIS research desk: a guarded glimpse. Sample data, fictional brand, key details hidden. */
(function(){
"use strict";
var main = document.getElementById("deskMain"); if(!main) return;
var EYE = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5 12 Q12 5.5 19 12 Q12 17.5 5 12Z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="11.6" r="2.6" fill="currentColor"/></svg>';
function rx(t){ return '<span class="rx">'+t+'</span>'; }
main.innerHTML = '<div class="ap-top"><div><h3>Research one brand</h3><p>@kumocoffee · '+rx('Specialty coffee · India')+' · last 90 days</p></div><span class="ap-ready">'+EYE+'Desk ready</span></div>'
 + '<div class="ap-kpis"><div><span>Followers</span><b>48.2K</b><em class="up">+3.1% this period</em></div><div><span>Avg. engagement</span><b>'+rx('4.6%')+'</b><em>'+rx('Category 2.9%')+'</em></div><div><span>'+rx('Signal score')+'</span><b>'+rx('82')+'</b><em>'+rx('High')+'</em></div></div>'
 + '<div class="ap-note"><span class="ap-eye">'+EYE+'</span><p><b>Desk</b> '+rx('Behind-the-roast reels get 2.4× their usual views.')+' Add it to the brief?</p><span class="ap-yes"><i></i>Add to brief</span></div>'
 + '<div class="ap-two"><div class="ap-card"><p class="ap-h">Engagement by format</p><div class="ap-bars"><div class="ap-bar"><span>Reels</span><div><i style="width:86%"></i></div><b>'+rx('5.8%')+'</b></div><div class="ap-bar"><span>'+rx('Carousels')+'</span><div><i style="width:72%"></i></div><b>'+rx('4.9%')+'</b></div><div class="ap-bar"><span>'+rx('Static')+'</span><div><i style="width:31%"></i></div><b>'+rx('2.1%')+'</b></div></div></div>'
 + '<div class="ap-card"><p class="ap-h">What’s working</p><ul class="ap-list"><li><b>Best time</b><span>'+rx('Thu and Sun, 7–9 PM')+'</span></li><li><b>'+rx('Top topic')+'</b><span>'+rx('Origin stories from farms')+'</span></li><li><b>'+rx('Underused')+'</b><span>'+rx('Creator collaborations')+'</span></li></ul></div></div>';
})();
