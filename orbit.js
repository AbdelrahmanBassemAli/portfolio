/* (1) Orbit gallery: a planet photo with other project photos orbiting it.
   (2) Browser-style "mission window" that follows the reader and shows the current section. Vanilla, no deps. */
(function(){
"use strict";
var REDUCE=matchMedia("(prefers-reduced-motion:reduce)").matches;
var ITEMS=[
 {src:"./media/gallery/rover-final.jpg",t:"Space Exploration Rover",d:"The finished six-wheeled rover from my graduation project.",alt:"The finished six-wheeled Space Exploration Rover"},
 {src:"./media/gallery/solar-panel.jpg",t:"Solar panel",d:"Solar generation for the rover power subsystem.",alt:"Solar panel used for the rover power subsystem"},
 {src:"./media/gallery/cubesat-hands.jpg",t:"CubeSat hardware",d:"Hands-on CubeSat work from my training at the Egyptian Space Agency.",alt:"CubeSat hardware held in hands"},
 {src:"./media/gallery/cubesat-side.jpg",t:"CubeSat, side view",d:"A closer look at the CubeSat structure.",alt:"Side view of a CubeSat"},
 {src:"./media/gallery/battery-packs.jpg",t:"Battery packs",d:"Battery packs sized for the power budget.",alt:"Battery packs for the power subsystem"},
 {src:"./media/gallery/robot-car.jpg",t:"Autonomous robot car",d:"Obstacle-avoiding, line-following robot car.",alt:"Autonomous obstacle-avoiding line-following robot car"}
];
var HTML='<div class="rs-wrap"><div class="eyebrow"><span class="status-dot"></span> BUILD LOG / IN ORBIT</div>'+
'<h2>The hardware, in orbit.</h2><p class="rs-lead">Photos from the rover, CubeSat and robot builds. Tap any orbiting photo to bring it to the centre.</p>'+
'<div class="ob-stage" id="ob-stage"><div class="ob-ring" aria-hidden="true"></div></div>'+
'<div class="ob-cap" aria-live="polite"><b id="ob-t"></b><span id="ob-d"></span></div>'+
'<p class="ob-hint">Hover to pause the orbit</p></div>';
var state={center:0,paused:false,t:0,els:[]};
function mountGallery(){
 if(document.getElementById("orbit-gallery"))return;
 var after=document.getElementById("nujoom");
 if(!after||!after.parentNode)return;
 var s=document.createElement("section");
 s.id="orbit-gallery";s.className="ob-section";s.setAttribute("aria-label","Photo gallery");
 s.innerHTML=HTML;after.parentNode.insertBefore(s,after.nextSibling);
 var st=s.querySelector("#ob-stage");
 state.els=ITEMS.map(function(it,i){
  var b=document.createElement("button");b.type="button";
  b.innerHTML='<img src="'+it.src+'" alt="'+it.alt+'" loading="lazy" decoding="async">';
  b.addEventListener("click",function(){if(state.center!==i){state.center=i;layout(0,true)}});
  st.appendChild(b);return b});
 st.addEventListener("pointerenter",function(){state.paused=true});
 st.addEventListener("pointerleave",function(){state.paused=false});
 st.addEventListener("focusin",function(){state.paused=true});
 st.addEventListener("focusout",function(){state.paused=false});
 layout(0,true);
 if(!REDUCE){
  var vis=true;
  new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(st);
  var last=performance.now();
  (function loop(n){requestAnimationFrame(loop);var dt=Math.min(.05,(n-last)/1000);last=n;
   if(!vis||state.paused||document.hidden)return;state.t+=dt*.28;layout(state.t,false)})(last);
 }
}
function layout(t,caption){
 var st=document.getElementById("ob-stage");if(!st)return;
 var W=st.clientWidth,H=st.clientHeight,cx=W/2,cy=H/2;
 var rx=Math.min(W*.44,420),ry=H*.3;
 var others=[];state.els.forEach(function(b,i){if(i!==state.center)others.push(i)});
 state.els.forEach(function(b,i){
  var isC=i===state.center;b.className=isC?"ob-planet":"ob-sat";
  b.setAttribute("aria-label",isC?"Centre photo: "+ITEMS[i].t:"Bring "+ITEMS[i].t+" to the centre");
  if(isC){b.tabIndex=-1;b.style.transform="translate("+(cx-b.offsetWidth/2)+"px,"+(cy-b.offsetHeight/2)+"px)";b.style.zIndex=50;return}
  b.tabIndex=0;
  var k=others.indexOf(i),a=t+k*(Math.PI*2/others.length);
  var x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,depth=(Math.sin(a)+1)/2,sc=.72+.38*depth;
  b.style.transform="translate("+(x-b.offsetWidth/2)+"px,"+(y-b.offsetHeight/2)+"px) scale("+sc.toFixed(3)+")";
  b.style.zIndex=depth>.5?60:20;b.style.opacity=(.6+.4*depth).toFixed(2);
 });
 if(caption){var it=ITEMS[state.center];document.getElementById("ob-t").textContent=it.t;document.getElementById("ob-d").textContent=it.d}
}
addEventListener("resize",function(){layout(state.t,false)},{passive:true});

/* browser-style mission window */
var SECS=[["home","Home"],["about","About"],["skills","Skills"],["projects","Projects"],["research","Research"],["nujoom","Nujoom"],["orbit-gallery","Gallery"],["rover","Rover films"],["experience","Experience"],["mentorship","Mentorship"],["credentials","Credentials"],["lab","Mission Lab"],["contact","Contact"]];
function mountWindow(){
 if(document.getElementById("bw"))return;
 var w=document.createElement("div");w.id="bw";w.className="bw";
 w.innerHTML='<button class="bw-bar" type="button" aria-expanded="false" aria-controls="bw-tabs" aria-label="Open section tabs"><span class="bw-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="bw-url"><em>beyond-earth://</em><span id="bw-cur">home</span></span><span class="bw-pct" id="bw-pct">0%</span></button><div class="bw-prog" aria-hidden="true"><i id="bw-bar"></i></div><nav class="bw-tabs" id="bw-tabs" aria-label="Section tabs"></nav>';
 document.body.appendChild(w);
 var tabs=w.querySelector("#bw-tabs");
 SECS.forEach(function(s){var a=document.createElement("a");a.href="#"+s[0];a.textContent=s[1];a.dataset.id=s[0];tabs.appendChild(a)});
 var btn=w.querySelector(".bw-bar");
 btn.addEventListener("click",function(){var o=w.classList.toggle("open");btn.setAttribute("aria-expanded",o)});
 tabs.addEventListener("click",function(){w.classList.remove("open");btn.setAttribute("aria-expanded","false")});
 function upd(){
  var h=document.documentElement,max=h.scrollHeight-innerHeight,p=max>0?Math.min(1,scrollY/max):0;
  document.getElementById("bw-bar").style.width=(p*100)+"%";document.getElementById("bw-pct").textContent=Math.round(p*100)+"%";
  var cur=SECS[0];
  SECS.forEach(function(s){var e=document.getElementById(s[0]);if(e&&e.getBoundingClientRect().top<innerHeight*.4)cur=s});
  document.getElementById("bw-cur").textContent=cur[0];
  tabs.querySelectorAll("a").forEach(function(a){a.classList.toggle("on",a.dataset.id===cur[0])});
 }
 var tk=false;addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;upd()})}},{passive:true});upd();
}
function boot(){mountGallery();mountWindow()}
boot();
new MutationObserver(boot).observe(document.body,{childList:true,subtree:true});
})();
