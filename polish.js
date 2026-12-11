/* Site polish: progress bar, aurora cursor, Najm easter egg. Vanilla, no deps. */
(function(){
"use strict";
var REDUCE=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* scroll progress */
var bar=document.createElement("div");bar.className="pls-bar";bar.setAttribute("aria-hidden","true");
document.body.appendChild(bar);
var ticking=false;
function prog(){
 ticking=false;
 var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
 bar.style.width=(max>0?(h.scrollTop/max)*100:0)+"%";
}
addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(prog)}},{passive:true});
addEventListener("resize",prog,{passive:true});prog();

/* day/night sync for the glow */
var mm=new MutationObserver(function(){
 document.body.classList.toggle("pls-day",document.documentElement.dataset.theme==="day"||document.body.classList.contains("day")||document.documentElement.classList.contains("day"));
});
mm.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme","class"]});
mm.observe(document.body,{attributes:true,attributeFilter:["class"]});

/* aurora cursor glow */
if(!REDUCE&&matchMedia("(pointer:fine)").matches){
 var g=document.createElement("div");g.className="pls-glow";g.setAttribute("aria-hidden","true");
 document.body.appendChild(g);
 var tx=innerWidth/2,ty=innerHeight/3,x=tx,y=ty,seen=false;
 g.style.opacity="0";
 addEventListener("pointermove",function(e){
  tx=e.clientX;ty=e.clientY;
  if(!seen){seen=true;g.style.opacity=""}
 },{passive:true});
 (function loop(){
  x+=(tx-x)*.08;y+=(ty-y)*.08;
  g.style.transform="translate("+(x-260)+"px,"+(y-260)+"px)";
  requestAnimationFrame(loop);
 })();
}

/* easter egg: type "najm" anywhere -> Najm waves + confetti */
var buf="";
addEventListener("keydown",function(e){
 if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;
 buf=(buf+e.key).toLowerCase().slice(-5);
 if(buf.indexOf("najm")>=0){
  buf="";
  var w=document.querySelector(".rayeq-wrap");
  if(w){w.dataset.wave="1";setTimeout(function(){delete w.dataset.wave},3200)}
  /* reuse the mascot's confetti canvas style: light burst */
  var c=document.createElement("canvas");c.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:70";
  c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);
  var cx=c.getContext("2d"),cols=["#ce1126","#e8a94d","#56e4ff","#ffffff","#7dffb0"],ps=[],t0=performance.now();
  for(var i=0;i<70;i++)ps.push({x:innerWidth-225,y:innerHeight-90,vx:Math.random()*10-2,vy:-Math.random()*10-4,g:.2,r:Math.random()*4+2,c:cols[i%5],a:Math.random()*6.28,va:(Math.random()-.5)*.3});
  (function fr(t){cx.clearRect(0,0,c.width,c.height);
   ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.a+=p.va;
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-p.r,-p.r/2,p.r*2,p.r);cx.restore();});
   if(t-t0<1700)requestAnimationFrame(fr);else c.remove();})(t0);
 }
});
})();

/* accessibility: descriptive alt text for images the React bundle renders without one */
(function(){
"use strict";
var ALT={
 "portrait.jpg":"Abdelrahman Bassem Ali, smiling, in a dark suit",
 "iss.jpg":"The International Space Station above Earth (NASA)",
 "rover-final.jpg":"The finished six-wheeled Space Exploration Rover",
 "solar-panel.jpg":"Solar panel used in the rover power subsystem",
 "cubesat-hands.jpg":"Hands holding a CubeSat model",
 "robot-car.jpg":"Student robot car built in a robotics workshop",
 "rover-01.jpg":"Rover test footage, clip 1",
 "rover-02.jpg":"Rover test footage, clip 2",
 "rover-03.jpg":"Rover test footage, clip 3"
};
function fix(root){
 (root||document).querySelectorAll("img").forEach(function(i){
  if(i.getAttribute("alt"))return;
  var f=(i.getAttribute("src")||"").split("?")[0].split("/").pop();
  if(ALT[f]){
   if(i.closest&&i.closest(".brand")){i.setAttribute("alt","");return}
   i.setAttribute("alt",ALT[f]);
  }
 });
}
fix();
new MutationObserver(function(){fix()}).observe(document.body,{childList:true,subtree:true});
})();

/* performance: lazy-load and async-decode images below the first screen */
(function(){
"use strict";
function lazy(){
 document.querySelectorAll("img").forEach(function(i){
  if(i.dataset.lz)return;i.dataset.lz="1";
  i.decoding="async";
  var r=i.getBoundingClientRect();
  if(r.top>innerHeight*1.5&&!i.getAttribute("loading"))i.loading="lazy";
 });
}
lazy();
new MutationObserver(lazy).observe(document.body,{childList:true,subtree:true});
})();

/* top navigation: add Research and Nujoom links after Projects */
(function(){
"use strict";
function nav(){
 var n=document.querySelector("header.site-header nav");
 if(!n||n.querySelector('a[href="#research"]'))return;
 var p=n.querySelector('a[href="#projects"]');
 if(!p)return;
 var r=p.cloneNode(true),j=p.cloneNode(true);
 r.className="nav-extra";r.setAttribute("href","#research");r.textContent="Research";r.removeAttribute("aria-current");r.classList.remove("active");
 j.className="nav-extra";j.setAttribute("href","#nujoom");j.textContent="Nujoom";j.removeAttribute("aria-current");j.classList.remove("active");
 p.after(r);r.after(j);
}
nav();
new MutationObserver(nav).observe(document.body,{childList:true,subtree:true});
})();
