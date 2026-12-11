/* Research section: injected after Projects. Vanilla, no deps. Status wording is deliberately honest (in progress / in preparation). */
(function(){
"use strict";
var HTML='<div class="rs-wrap"><div class="eyebrow"><span class="status-dot"></span> RESEARCH / IN PROGRESS</div>'+
'<h2>Research I am building.</h2>'+
'<p class="rs-lead">Alongside engineering and teaching, I am working on research at the intersection of space, AI and robotics. Both papers are still in progress, so no results are claimed here yet.</p>'+
'<div class="rs-grid">'+
'<article class="rs-card"><span class="rs-tag">In progress</span><h3>AI perception for lunar south-pole rovers</h3>'+
'<p>Rovers near the lunar south pole face long shadows and extreme, low-angle lighting. This project studies how depth and foundation models can support hazard detection there, and how to estimate their uncertainty so a rover knows when not to trust its own vision.</p>'+
'<ul class="rs-chips"><li>Computer vision</li><li>Depth estimation</li><li>Foundation models</li><li>Uncertainty</li><li>Hazard detection</li></ul></article>'+
'<article class="rs-card"><span class="rs-tag">Paper in preparation</span><h3>CRAST: spacecraft collision-risk forecasting</h3>'+
'<p>A machine-learning approach to forecasting collision risk between spacecraft, using the ESA Kelvins collision-avoidance dataset. I am working on improving the model; the paper is being prepared in IEEE style with a supervising doctor.</p>'+
'<ul class="rs-chips"><li>Machine learning</li><li>Space safety</li><li>ESA Kelvins dataset</li><li>Time-series forecasting</li></ul></article>'+
'</div>'+
'<p class="rs-note">Open to MSc and research-assistant opportunities in robotics, space and AI. <a href="#contact">Get in touch</a>.</p></div>';
function mount(){
 if(document.getElementById("research"))return;
 var after=document.getElementById("projects");
 if(!after||!after.parentNode)return;
 var s=document.createElement("section");
 s.id="research";s.className="rs-section";s.setAttribute("aria-label","Research");
 s.innerHTML=HTML;
 after.parentNode.insertBefore(s,after.nextSibling);
}
mount();
new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});
})();
