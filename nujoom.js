/* Nujoom Mission Lab feature card, injected after Research. */
(function(){
"use strict";
var URL="https://abdelrahmanbassemali.github.io/Nujoom/";
var HTML='<div class="rs-wrap"><div class="nj-box"><div>'+
'<div class="eyebrow"><span class="status-dot"></span> BUILT BY ME / LEARNING PLATFORM</div>'+
'<h2>Nujoom Mission Lab.</h2>'+
'<p>A free bilingual (English / Arabic) learning site for space, robotics and AI, built for students from kids to adults. It has narrated video lessons with objectives and self-checks, interactive simulators, a Python lab that runs in the browser, and an AI teacher. It installs on a phone like an app and works offline.</p>'+
'<a class="nj-cta" href="'+URL+'" target="_blank" rel="noopener">Open the Mission Lab <span aria-hidden="true">↗</span></a></div>'+
'<ul class="nj-stats"><li><b>138</b><span>narrated video lessons</span></li><li><b>70</b><span>articles</span></li><li><b>EN + AR</b><span>full bilingual, RTL</span></li><li><b>PWA</b><span>installable, offline lessons</span></li></ul>'+
'</div></div>';
function mount(){
 if(document.getElementById("nujoom"))return;
 var after=document.getElementById("research");
 if(!after||!after.parentNode)return;
 var s=document.createElement("section");
 s.id="nujoom";s.className="nj-section";s.setAttribute("aria-label","Nujoom Mission Lab");
 s.innerHTML=HTML;
 after.parentNode.insertBefore(s,after.nextSibling);
}
mount();
new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});
})();
