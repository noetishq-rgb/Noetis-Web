/* NOETIS booking: every "Book a call" button reads this one setting.
   Paste the public Cal.com booking page link below, e.g. https://cal.com/noetis/discovery
   It is a public page link only: no API key or secret belongs here.
   Empty = buttons keep their current behaviour (the contact section). */
(function(){
"use strict";
var BOOKING_URL = "https://cal.com/noetis-hq-t1iaka/discovery-call";

window.NOETIS_BOOKING_URL = BOOKING_URL;
if(!/^https:\/\/(app\.)?cal\.com\//.test(BOOKING_URL)) return;
var ctas = document.querySelectorAll("[data-book-call]");
Array.prototype.forEach.call(ctas, function(el){ if(el.tagName === "A") el.setAttribute("href", BOOKING_URL); });
/* same tab, on desktop and phones; runs before any other click handler */
document.addEventListener("click", function(e){
  var el = e.target.closest && e.target.closest("[data-book-call]"); if(!el) return;
  if(el.tagName === "A" && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return; /* let people open a new tab on purpose */
  e.preventDefault(); e.stopImmediatePropagation();
  go();
}, true);
/* Inside an embedded preview (an iframe), Cal.com cannot load in the frame: leave the frame, or open a tab */
function go(){
  if(window.top === window){ location.assign(BOOKING_URL); return; }
  try{ window.top.location.href = BOOKING_URL; return; }catch(err){}
  var w = window.open(BOOKING_URL, "_blank", "noopener"); if(!w) location.assign(BOOKING_URL);
}
})();
