"use strict";
/* Mission Lab: narrated video panel in Orbits & Space (v26).
   TO SWAP A VIDEO: overwrite lab/media/<name>-en.mp4 (or -ar.mp4) and the matching .jpg poster, then bump VIDEO_V below.
   Add another video by adding one object to VIDEOS. The panel follows the EN / عربي toggle. */
(function(){
const VIDEO_V="1";
const VIDEOS=[
 {id:"orbvideo",area:"space",before:"orbits",sub:"subVideo",
  src:{en:"media/orbital-elements-en.mp4",ar:"media/orbital-elements-ar.mp4"},
  poster:{en:"media/orbital-elements-en.jpg",ar:"media/orbital-elements-ar.jpg"},
  title:{en:"Watch: the six orbital elements",ar:"شاهد: العناصر المدارية الستة"},
  hint:{en:"A 2-minute narrated tour: a, e, i, RAAN, argument of perigee and true anomaly, one at a time, on a real Earth.",ar:"جولة بالشرح الصوتي: a وe وi وRAAN وزاوية الحضيض والشذوذ الحقيقي، واحد واحد على أرض حقيقية."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-leo",area:"space",before:"orbits",sub:"subVidLeo",
  src:{en:"media/leo-en.mp4",ar:"media/leo-ar.mp4"},
  poster:{en:"media/leo-en.jpg",ar:"media/leo-ar.jpg"},
  title:{en:"Watch: low Earth orbit (LEO)",ar:"شاهد: المدار الأرضي المنخفض LEO"},
  hint:{en:"Narrated lesson: what LEO is, who flies there, and why satellites up there move so fast.",ar:"درس بالشرح الصوتي: يعني إيه LEO، مين بيطير هناك، وليه السواتل بتليف بسرعة كبيرة."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-meo",area:"space",before:"orbits",sub:"subVidMeo",
  src:{en:"media/meo-en.mp4",ar:"media/meo-ar.mp4"},
  poster:{en:"media/meo-en.jpg",ar:"media/meo-ar.jpg"},
  title:{en:"Watch: medium Earth orbit (MEO)",ar:"شاهد: المدار الأرضي المتوسط MEO"},
  hint:{en:"Narrated lesson: the navigation zone, GPS and GLONASS, and twelve-hour orbits.",ar:"درس بالشرح الصوتي: منطقة الملاحة، GPS وGLONASS، ومدارات الاتناشر ساعة."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-geo",area:"space",before:"orbits",sub:"subVidGeo",
  src:{en:"media/geo-en.mp4",ar:"media/geo-ar.mp4"},
  poster:{en:"media/geo-en.jpg",ar:"media/geo-ar.jpg"},
  title:{en:"Watch: geostationary orbit (GEO)",ar:"شاهد: المدار الثابت GEO"},
  hint:{en:"Narrated lesson: parking over one spot on the equator, TV and weather satellites, and why the altitude is exact.",ar:"درس بالشرح الصوتي: الوقوف فوق نقطة واحدة على خط الاستواء، سواتل التلفزيون والطقس، وليه الارتفاع مظبوط."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}}
];
const L=()=>(typeof LANG!=="undefined"&&LANG==="ar")?"ar":"en";
if(typeof STR!=="undefined"){
 STR.en.subVideo="Video";STR.ar.subVideo="فيديو";
 STR.en.subVidLeo="Video: LEO";STR.ar.subVidLeo="فيديو: LEO";
 STR.en.subVidMeo="Video: MEO";STR.ar.subVidMeo="فيديو: MEO";
 STR.en.subVidGeo="Video: GEO";STR.ar.subVidGeo="فيديو: GEO";
}
function addSub(){try{
 if(typeof SUB==="undefined"||!SUB.space)return;
 for(let i=VIDEOS.length-1;i>=0;i--){const v=VIDEOS[i];
  if(!SUB.space.some(x=>x[0]==="#"+v.id))SUB.space.unshift(["#"+v.id,v.sub]);}
}catch(e){}}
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
