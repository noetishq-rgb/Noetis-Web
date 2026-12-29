/* NOETIS research desk: a short glimpse. Sample data, fictional brand. */
(function(){
"use strict";
var main = document.getElementById("deskMain"); if(!main) return;
var EYE = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5 12 Q12 5.5 19 12 Q12 17.5 5 12Z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="11.6" r="2.6" fill="currentColor"/></svg>';
main.innerHTML = '<div class="ap-top"><div><h3>Brand read</h3><p>@kumocoffee · last 90 days</p></div><span class="ap-ready">'+EYE+'Desk ready</span></div>'
 + '<div class="ap-kpis"><div><span>Followers</span><b>48.2K</b><em class="up">+3.1%</em></div><div><span>Avg. engagement</span><b>4.6%</b><em>Category 2.9%</em></div><div><span>Best format</span><b>Reels</b><em>5.8% engagement</em></div></div>'
 + '<div class="ap-note"><span class="ap-eye">'+EYE+'</span><p><b>Desk</b> Behind-the-roast reels get 2.4× their usual views.</p><span class="ap-yes"><i></i>Add to brief</span></div>';
})();
