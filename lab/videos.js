"use strict";
/* Mission Lab: narrated video panel in Orbits & Space (v25).
   TO SWAP A VIDEO: overwrite lab/media/orbital-elements-en.mp4 (or -ar.mp4) and the matching .jpg poster, then bump VIDEO_V below.
   Add another video by adding one object to VIDEOS. The panel follows the EN / عربي toggle. */
(function(){
const VIDEO_V="1";
const VIDEOS=[
 {id:"orbvideo",area:"space",before:"orbits",
  src:{en:"media/orbital-elements-en.mp4",ar:"media/orbital-elements-ar.mp4"},
  poster:{en:"media/orbital-elements-en.jpg",ar:"media/orbital-elements-ar.jpg"},
  title:{en:"Watch: the six orbital elements",ar:"شاهد: العناصر المدارية الستة"},
  hint:{en:"A 2-minute narrated tour: a, e, i, RAAN, argument of perigee and true anomaly, one at a time, on a real Earth.",ar:"جولة بالشرح الصوتي: a وe وi وRAAN وزاوية الحضيض والشذوذ الحقيقي، واحد واحد على أرض حقيقية."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}}
];
const L=()=>(typeof LANG!=="undefined"&&LANG==="ar")?"ar":"en";
if(typeof STR!=="undefined"){STR.en.subVideo="Video";STR.ar.subVideo="فيديو"}
function addSub(){try{if(typeof SUB!=="undefined"&&SUB.space&&!SUB.space.some(x=>x[0]==="#orbvideo"))SUB.space.unshift(["#orbvideo","subVideo"])}catch(e){}}
function mount(v){
 const area=document.getElementById("area-"+v.area);if(!area)return;
 let sec=document.getElementById(v.id);
 if(!sec){
  sec=document.createElement("section");sec.className="panel vid-panel";sec.id=v.id;
  const ref=document.getElementById(v.before);
  if(ref&&ref.parentNode)ref.parentNode.insertBefore(sec,ref);else area.firstElementChild&&area.firstElementChild.prepend(sec);
 }
 const l=L();if(sec.dataset.l===l)return;sec.dataset.l=l;
 const q="?v="+VIDEO_V;
 sec.innerHTML=`<h2>${v.title[l]}</h2><p class="hint">${v.hint[l]}</p>
  <div class="vid-wrap"><video controls playsinline preload="metadata" poster="${v.poster[l]}${q}" src="${v.src[l]}${q}"></video></div>
  <p class="vid-credit">${v.credit[l]}</p>`;
}
function run(){addSub();VIDEOS.forEach(mount)}
(window.EXT_RENDER=window.EXT_RENDER||[]).push(run);
run();
})();
