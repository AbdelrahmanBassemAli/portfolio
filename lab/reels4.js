"use strict";
/* Mission Lab Reels v4: one design language for every reel (same as the narrated orbital videos):
   deep navy, one accent colour per track, big clean title, one crisp diagram that fills the card,
   a value or formula chip, plain readable captions. Replaces the particle/cartoon scene layers.
   Needs reels-scenes.js (RS, C), reels-data.js (REELS), reels.js (RL). No media files except assets/earth.png. */
(function(){
if(typeof RL==="undefined"||typeof REELS==="undefined")return;
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
const isAr=()=>LANG==="ar";
const tx=v=>Array.isArray(v)?(isAr()?v[1]:v[0]):(v==null?"":v);
const ARX={"string":"نص","text":"نص","int":"صحيح","whole":"صحيح","float":"كسر","decimal":"كسر","yes/no":"صح/غلط","5V or 0V, nothing between":"5 فولت أو صفر، ولا حاجة بينهم","ON a quarter of the time":"شغال ربع الوقت","≈ 50% duty":"≈ 50% تشغيل","25% duty":"25% تشغيل","Digital":"رقمي","Analog":"تناظري","2 wires":"سلكين","4 wires = speed":"4 أسلاك = سرعة","Master":"الرئيسي","Pin":"الطرف","Motor":"موتور","Polarity":"القطبية","No short":"من غير ماس","Power off":"افصل الكهربا","Sense":"قياس","Timestamp":"الوقت","CSV file":"ملف CSV","Plot":"رسم","Radio":"راديو","Packet":"حزمة","Ground Pi":"باي الأرضي","Astronaut":"رائد فضاء","Station":"محطة","Earth at one focus":"الأرض في بؤرة","equal areas":"مساحات متساوية","burn 1":"إشعال 1","burn 2":"إشعال 2","the bus keeps it alive":"الهيكل بيحييه","Power":"الطاقة","Comms":"الاتصالات","Payload":"الحمولة","sun · magnetic field · stars":"شمس · مجال مغناطيسي · نجوم","wheel →  ←  satellite":"العجلة ⇄ القمر","Doppler":"دوبلر","does it add up?":"الحسبة بتظبط؟","RTK → centimetres":"RTK ← سنتيمترات","per day":"في اليوم","Gravity":"الجاذبية","Speed":"السرعة","Net":"الصافي","Camera":"كاميرا","Crash":"تصادم","Debris":"حطام","More crashes":"تصادمات أكتر","Orbit lost":"فقد المدار","chain reaction":"تفاعل متسلسل","UAE Space Agency → Mars":"وكالة الإمارات للفضاء ← المريخ","Hope":"الأمل","each band shows something":"كل نطاق بيوري حاجة","Visible":"المرئي","plants":"نباتات","Thermal":"حراري","heat":"حرارة","Radar":"رادار","night":"ليل","NDVI → 1 = healthy plants":"NDVI ← 1 = نباتات صحية","distance or frequency":"المسافة أو التردد","You write rules":"إنت بتكتب القواعد","Give examples":"إدّي أمثلة","Train":"تدريب","Test":"اختبار","Accuracy":"الدقة","Recall":"الاستدعاء","Precision":"الضبط","arr * 2  →  no loop!":"arr * 2  ←  من غير لوب!","plot it before you trust it":"ارسمها قبل ما تصدق","NaN → clean":"NaN ← تنضيف","anomaly":"شاذة","Frame":"إطار","Grey":"رمادي","Blur":"تمويه","Edges":"حواف","Distance":"المسافة","Noise":"الضوضاء","TX power":"قدرة الإرسال","Antennas":"الهوائيات","Ground→LEO":"الأرض←LEO","LEO→GEO":"LEO←GEO","GEO hold":"ثبات GEO","Iono":"الأيونوسفير","Tropo":"التروبوسفير","Multipath":"تعدد المسارات","Clock":"الساعة","Display":"شاشة","SD card":"كارت SD","5–15 min":"5–15 دقيقة","63.4° · 12 h":"63.4° · 12 س","160–2,000 km":"160–2000 كم","~20,200 km · GPS":"~20200 كم · GPS","35,786 km":"35786 كم","7.7 km/s":"7.7 كم/ث","7–8 km/s":"7–8 كم/ث","1.5 h":"1.5 س","12 h":"12 س","24 h":"24 س","Astronaut ":"رائد فضاء"};
const esc=s=>{s=String(s);if(isAr()&&ARX[s]!=null)s=ARX[s];return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")};
const AC={python:"#ffd479",robotics:"#ff9a56",space:"#56e4ff",ai:"#ac8bff"};
const INK="#0a1330",PANEL="#0d1838",LINE="#2a3d78",DIM="#9fb0d8",WH="#f4f8ff";
const GR="#6df0a8",PK="#ff7ab6",YL="#ffd479",CY="#56e4ff",VI="#ac8bff",OR="#ff9a56",BL="#3aa6ff",RD="#ff6b6b";
const f1=n=>Math.round(n*10)/10;
const svg=(inner,h)=>`<svg class="r4s" viewBox="0 0 340 ${h||330}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
const pill=(x,y,t,col,fs)=>{fs=fs||14;t=esc(t);const w=Math.min(324,t.length*fs*.6+26),h=fs+14;
 return `<g class="r4-in"><rect x="${f1(x-w/2)}" y="${f1(y-h/2)}" width="${f1(w)}" height="${h}" rx="${h/2}" fill="${INK}" stroke="${col}" stroke-width="1.6"/><text x="${x}" y="${f1(y+fs*.36)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${WH}">${t}</text></g>`};
const mono=`font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace"`;
const card=(x,y,w,h,col,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${fill||PANEL}" stroke="${col||LINE}" stroke-width="1.6"/>`;
const arrow=(x1,y1,x2,y2,col)=>{const a=Math.atan2(y2-y1,x2-x1);return `<line class="r4-dash" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="6 6"/><path d="M${f1(x2)} ${f1(y2)}l${f1(-9*cos(a-.5))} ${f1(-9*sin(a-.5))}M${f1(x2)} ${f1(y2)}l${f1(-9*cos(a+.5))} ${f1(-9*sin(a+.5))}" stroke="${col}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`};
const earthImg=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${f1(r*1.18)}" fill="#3aa6ff" opacity=".14"/><image href="assets/earth.png" x="${f1(cx-r)}" y="${f1(cy-r)}" width="${f1(r*2)}" height="${f1(r*2)}" class="r4-earth"/>`;
const stars=(n,seed)=>{let a=seed||7,s="";for(let i=0;i<n;i++){a=(a*1664525+1013904223)>>>0;const x=a%340;a=(a*1664525+1013904223)>>>0;const y=a%330;s+=`<circle cx="${x}" cy="${y}" r="${(i%4?.7:1.2)}" fill="#fff" opacity="${.25+(i%5)*.1}"/>`}return s};

/* ---------- scenes (all draw in a 340 x 330 box, accent = track colour) ---------- */
const SC={};
SC.code=(p,ac)=>{const ls=p.lines||[],n=ls.length,lh=n>4?27:32,mx=Math.max(...ls.map(l=>l.length),12),fs=Math.min(16,Math.floor(286/(mx*.61)));
 const outs=String(p.out||"").split(" · "),oh=outs.length*24+38,top=16;
 let s=card(10,top,320,50+n*lh,ac)+`<circle cx="30" cy="${top+17}" r="5" fill="${RD}"/><circle cx="46" cy="${top+17}" r="5" fill="${YL}"/><circle cx="62" cy="${top+17}" r="5" fill="${GR}"/><text x="320" y="${top+21}" text-anchor="end" font-size="12" fill="${DIM}" ${mono}>main.py</text><line x1="10" y1="${top+36}" x2="330" y2="${top+36}" stroke="${LINE}"/>`;
 ls.forEach((l,i)=>{const y=top+62+i*lh,cm=l.trim().startsWith("#"),hi=i===p.hi;
  if(hi)s+=`<rect class="r4-in" style="animation-delay:${.3+i*.25}s" x="16" y="${y-lh/2-3}" width="308" height="${lh-2}" rx="8" fill="${ac}" fill-opacity=".2"/>`;
  s+=`<text class="r4-in" style="animation-delay:${.2+i*.25}s" x="24" y="${y+5}" font-size="${fs}" ${mono} fill="${cm?"#7fa39a":hi?"#fff":"#dbe6ff"}" xml:space="preserve">${esc(l)}</text>`});
 const oy=top+60+n*lh;
 s+=card(10,oy,320,oh,GR,"#07201a")+`<text x="24" y="${oy+22}" font-size="12" font-weight="800" fill="${GR}" letter-spacing="1.5">OUTPUT</text>`;
 outs.forEach((o,i)=>s+=`<text class="r4-in" style="animation-delay:${1.2+i*.3}s" x="24" y="${oy+46+i*24}" font-size="${Math.min(16,fs+1)}" ${mono} fill="#caffe6">${esc(o)}</text>`);
 return svg(s)};
SC.box=(p,ac)=>{const it=p.items||[],n=it.length,two=n>2,w=two?150:154,h=two?118:176;let s="";
 it.forEach((o,i)=>{const col=o[2]||ac,x=two?10+(i%2)*170:10+i*170,y=two?10+Math.floor(i/2)*132:36;
  s+=`<g class="r4-pop" style="animation-delay:${i*.18}s"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${PANEL}" stroke="${col}" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="30" rx="14" fill="${col}" opacity=".22"/><text x="${x+w/2}" y="${y+21}" text-anchor="middle" font-size="15" font-weight="800" fill="${col}" ${mono}>${esc(o[0])}</text><text x="${x+w/2}" y="${y+h/2+16}" text-anchor="middle" font-size="${two?30:40}" font-weight="800" fill="#fff" ${mono}>${esc(o[1])}</text><text x="${x+w/2}" y="${y+h-12}" text-anchor="middle" font-size="13" fill="${DIM}">${esc(o[3]||"")}</text></g>`});
 const t=tx(p.tag);if(t)s+=pill(170,two?300:290,t,ac,15);return svg(s)};
SC.cycle=(p,ac)=>{const it=p.items||[],n=it.length,cx=170,cy=150,r=104,col=p.col||ac;
 let s=`<circle class="r4-dash" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${LINE}" stroke-width="2" stroke-dasharray="4 8"/>`;
 it.forEach((v,i)=>{const a=-Math.PI/2+i*TAU/n,x=cx+r*cos(a),y=cy+r*sin(a);
  s+=`<g><circle class="r4-hl" style="animation-delay:${i*.8}s;animation-duration:${n*.8}s" cx="${f1(x)}" cy="${f1(y)}" r="27" fill="${PANEL}" stroke="${col}" stroke-width="2.5"/><text x="${f1(x)}" y="${f1(y+7)}" text-anchor="middle" font-size="21" font-weight="800" fill="#fff" ${mono}>${esc(v)}</text></g>`});
 s+=`<text x="${cx}" y="${cy+10}" text-anchor="middle" font-size="${(p.mid||"").length>3?30:38}" font-weight="800" fill="${col}" ${mono}>${esc(p.mid||"")}</text>`+pill(170,300,tx(p.tag)||"",col,15);return svg(s)};
SC.machine=(p,ac)=>{let s=card(8,96,84,118,ac)+`<text x="50" y="148" text-anchor="middle" font-size="${String(p.inp||"").length>4?22:36}" font-weight="800" fill="#fff">${esc(p.inp||"")}</text><text x="50" y="196" text-anchor="middle" font-size="14" fill="${DIM}">${esc(p.inl||"in")}</text>`
 +card(248,96,84,118,GR)+`<text x="290" y="148" text-anchor="middle" font-size="${String(p.out||"").length>4?22:36}" font-weight="800" fill="#fff">${esc(p.out||"")}</text><text x="290" y="196" text-anchor="middle" font-size="14" fill="${DIM}">${esc(p.outl||"out")}</text>`
 +`<rect x="112" y="70" width="116" height="170" rx="22" fill="${PANEL}" stroke="${ac}" stroke-width="2.5"/><g class="r4-spin" style="transform-origin:170px 118px"><circle cx="170" cy="118" r="20" fill="none" stroke="${ac}" stroke-width="5" stroke-dasharray="9 6"/></g><text x="170" y="184" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" ${mono}>${esc(p.name||"f()")}</text>`
 +arrow(94,155,110,155,ac)+arrow(230,155,246,155,GR)
 +`<circle r="6" fill="${YL}"><animateMotion dur="2.6s" repeatCount="indefinite" path="M20 155 L320 155"/></circle>`+pill(170,290,tx(p.tag)||"",ac,15);return svg(s)};
SC.duel=(p,ac)=>{const side=(o,x,col,d)=>{const bar=o[2]!=null?`<rect x="${x+20}" y="212" width="110" height="14" rx="7" fill="${INK}"/><rect class="r4-grow" style="animation-delay:${d+.4}s" x="${x+20}" y="212" width="${f1(110*o[2])}" height="14" rx="7" fill="${col}"/>`:"";
  return `<g class="r4-pop" style="animation-delay:${d}s">${card(x,40,150,200,col)}<text x="${x+75}" y="124" text-anchor="middle" font-size="56">${esc(o[0])}</text><text x="${x+75}" y="${o[2]!=null?196:190}" text-anchor="middle" font-size="${Math.max(13,Math.min(22,Math.floor(136/(String(o[1]).length*.6))))}" font-weight="800" fill="#fff">${esc(o[1])}</text>${bar}</g>`};
 return svg(side(p.a,10,ac,0)+side(p.b,180,PK,.2)+`<circle cx="170" cy="140" r="19" fill="${INK}" stroke="${YL}" stroke-width="2"/><text x="170" y="146" text-anchor="middle" font-size="14" font-weight="800" fill="${YL}">VS</text>`+pill(170,290,tx(p.tag)||"",ac,15))};
SC.sw=(p,ac)=>{const m=p.mode||"press";let d="",lab="";const x0=22,x1=318,y1=70,y0=170;
 if(m==="press"){d=`M${x0} ${y0}H120V${y1}H240V${y0}H${x1}`}
 else if(m==="float"){let a=11;d=`M${x0} ${y0}`;for(let x=x0;x<x1;x+=8){a=(a*1103515245+12345)>>>0;d+=`L${x} ${f1(y1+(a%100)*(y0-y1)/100)}`}}
 else{d=`M${x0} ${y0}H110L112 ${y1}L116 ${y0}L120 ${y1+10}L124 ${y0-14}L128 ${y1}H250V${y0}H${x1}`}
 const s=card(10,20,320,190,LINE)+`<text x="26" y="${y1+5}" font-size="13" font-weight="700" fill="${GR}">HIGH</text><text x="26" y="${y0+16}" font-size="13" font-weight="700" fill="${DIM}">LOW</text>`
 +`<line x1="60" y1="${y1}" x2="320" y2="${y1}" stroke="${LINE}" stroke-dasharray="3 5"/><line x1="60" y1="${y0}" x2="320" y2="${y0}" stroke="${LINE}" stroke-dasharray="3 5"/>`
 +`<path class="r4-draw" d="${d}" transform="translate(30 0)" pathLength="100" fill="none" stroke="${m==="float"?PK:ac}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`
 +`<g class="r4-press"><circle cx="170" cy="262" r="30" fill="${PANEL}" stroke="${ac}" stroke-width="2.5"/><circle cx="170" cy="262" r="17" fill="${ac}"/></g>`+pill(170,312,tx(p.tag)||"",ac,14);return svg(s)};
SC.flow=(p,ac)=>{const lp="M50 70H290V250H50Z";let s=`<path d="${lp}" fill="none" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/>`
 +`<rect x="22" y="130" width="56" height="60" rx="8" fill="${INK}"/><line x1="30" y1="146" x2="70" y2="146" stroke="${RD}" stroke-width="4"/><line x1="40" y1="164" x2="60" y2="164" stroke="${CY}" stroke-width="4"/><text x="92" y="162" font-size="19" font-weight="800" fill="${YL}">${esc(p.v||"5V")}</text>`
 +`<path d="M120 70h20l8-22 16 44 16-44 16 44 16-44 8 22h20" transform="translate(0 0)" fill="none" stroke="${OR}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" class="r4-in"/><text x="215" y="36" text-anchor="middle" font-size="19" font-weight="800" fill="${OR}">${esc(p.rl||"R")}</text>`
 +`<text x="170" y="216" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">${esc(p.i||"I →")}</text>`;
 for(let k=0;k<6;k++)s+=`<circle r="5.5" fill="${CY}"><animateMotion dur="4.2s" begin="${-k*.7}s" repeatCount="indefinite" path="${lp}"/></circle>`;
 s+=pill(170,298,tx(p.tag)||"V = I × R",ac,14);return svg(s)};
SC.bread=(p,ac)=>{const m=p.mode||"strips";let s=`<rect x="14" y="30" width="312" height="236" rx="18" fill="#e9eef8" opacity=".95"/><rect x="14" y="140" width="312" height="22" fill="#cfd8ea"/>`;
 const hole=(x,y,c)=>`<rect x="${x-5}" y="${y-5}" width="10" height="10" rx="2.5" fill="${c||"#1b2650"}"/>`;
 for(let c=0;c<10;c++)for(let r=0;r<5;r++){const x=50+c*27.5,hot=(m==="strips"&&c===3);
  s+=hole(x,60+r*17,hot?ac:null)+hole(x,176+r*17,hot?ac:null)}
 if(m==="strips")s+=`<rect class="r4-hl2" x="${50+3*27.5-9}" y="52" width="18" height="86" rx="9" fill="${ac}" opacity=".35"/><rect class="r4-hl2" x="${50+3*27.5-9}" y="168" width="18" height="86" rx="9" fill="${ac}" opacity=".35"/>`;
 if(m==="rails"){s+=`<rect x="30" y="38" width="280" height="8" rx="4" fill="${RD}"/><rect x="30" y="254" width="280" height="8" rx="4" fill="${BL}"/><text x="22" y="46" font-size="13" font-weight="800" fill="${RD}" text-anchor="end">+</text><text x="22" y="262" font-size="13" font-weight="800" fill="${BL}" text-anchor="end">−</text>`}
 if(m==="gap"){s+=`<rect class="r4-pop" x="90" y="120" width="160" height="62" rx="8" fill="#1a1f33" stroke="${ac}" stroke-width="2.5"/><text x="170" y="157" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">IC</text>`;for(let k=0;k<4;k++)s+=`<rect x="${100+k*38}" y="108" width="8" height="14" fill="#9aa5c4"/><rect x="${100+k*38}" y="180" width="8" height="14" fill="#9aa5c4"/>`}
 s+=pill(170,304,tx(p.tag)||"",ac,14);return svg(s)};
SC.wave=(p,ac)=>{const k=p.kind||"digital",x0=24,x1=316,yh=96,yl=200;let d="";
 if(k==="digital")d=`M${x0} ${yl}H80V${yh}H150V${yl}H190V${yh}H${x1}`;
 else if(k==="analog"){d=`M${x0} ${(yh+yl)/2}`;for(let x=x0;x<=x1;x+=4)d+=`L${x} ${f1((yh+yl)/2-sin((x-x0)/292*TAU*1.5)*52)}`}
 else{const dt=(p.duty||50)/100,per=292/3;d=`M${x0} ${yl}`;for(let i=0;i<3;i++){const a=x0+i*per;d+=`V${yh}H${f1(a+per*dt)}V${yl}H${f1(a+per)}`}}
 const hi=p.hi||(k==="digital"?"HIGH":"5V"),lo=p.lo||(k==="digital"?"LOW":"0V");
 const s=`<text x="170" y="42" text-anchor="middle" font-size="${(p.tag||"").length>14?20:30}" font-weight="800" fill="${ac}" ${(p.tag||"").includes("(")?mono:""}>${esc(tx(p.tag))}</text>`+card(10,62,320,168,LINE)
 +`<line x1="${x0}" y1="${yh}" x2="${x1}" y2="${yh}" stroke="${LINE}" stroke-dasharray="3 5"/><line x1="${x0}" y1="${yl}" x2="${x1}" y2="${yl}" stroke="${LINE}" stroke-dasharray="3 5"/>`
 +`<text x="${x0}" y="${yh-8}" font-size="13" font-weight="700" fill="${GR}">${esc(hi)}</text><text x="${x0}" y="${yl+20}" font-size="13" font-weight="700" fill="${DIM}">${esc(lo)}</text>`
 +`<path class="r4-draw" d="${d}" pathLength="100" fill="none" stroke="${ac}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`
 +`<text x="170" y="282" text-anchor="middle" font-size="17" fill="#e6eeff" ${(p.sub||"").includes("(")?mono:""}>${esc(tx(p.sub))}</text>`;return svg(s)};
SC.chain=(p,ac)=>{const nd=p.nodes||[],n=nd.length,h=Math.min(64,(262-(n-1)*24)/n),gap=n>1?(262-n*h)/(n-1):0;let s="";
 nd.forEach((o,i)=>{const y=14+i*(h+gap),col=o[2]||ac;
  s+=`<g class="r4-pop" style="animation-delay:${i*.2}s"><rect x="30" y="${f1(y)}" width="280" height="${f1(h)}" rx="16" fill="${PANEL}" stroke="${col}" stroke-width="2"/><rect x="30" y="${f1(y)}" width="8" height="${f1(h)}" rx="4" fill="${col}"/><text x="76" y="${f1(y+h/2+12)}" text-anchor="middle" font-size="${h>50?34:28}">${esc(o[0])}</text><text x="106" y="${f1(y+h/2+7)}" font-size="${(o[1]||"").length>16?16:20}" font-weight="800" fill="#fff">${esc(o[1])}</text></g>`;
  if(i<n-1)s+=arrow(170,f1(y+h+3),170,f1(y+h+gap-3),col)});
 s+=pill(170,304,tx(p.tag)||"",ac,15);return svg(s)};
SC.bars=(p,ac)=>{const bs=p.bars||[],n=bs.length,rh=Math.min(58,250/n),ml=Math.max(...bs.map(b=>b[0].length)),bx=Math.max(96,Math.min(150,ml*8+18)),bw=326-bx;let s="";
 bs.forEach((b,i)=>{const y=20+i*rh+(rh-30)/2,col=b[2]||ac,w=Math.max(70,b[1]*bw);
  s+=`<text x="${bx-10}" y="${f1(y+20)}" text-anchor="end" font-size="${b[0].length>9?13:15}" font-weight="800" fill="${DIM}">${esc(b[0])}</text><rect x="${bx}" y="${f1(y)}" width="${bw}" height="30" rx="15" fill="${INK}"/><rect class="r4-grow" style="animation-delay:${i*.2}s" x="${bx}" y="${f1(y)}" width="${f1(w)}" height="30" rx="15" fill="${col}"/><text x="${f1(bx+w-12)}" y="${f1(y+20)}" text-anchor="end" font-size="14" font-weight="800" fill="${INK}">${esc(b[3]||"")}</text>`});
 if(p.line!=null)s+=`<line x1="${f1(bx+p.line*bw)}" y1="10" x2="${f1(bx+p.line*bw)}" y2="${20+n*rh}" stroke="${YL}" stroke-width="2.5" stroke-dasharray="5 5"/>`;
 s+=pill(170,300,tx(p.tag)||"",ac,15);return svg(s)};
SC.motor=(p,ac)=>{let s=`<circle cx="170" cy="130" r="86" fill="${PANEL}" stroke="${ac}" stroke-width="3"/><g class="r4-spin" style="transform-origin:170px 130px"><circle cx="170" cy="130" r="62" fill="none" stroke="${LINE}" stroke-width="2"/>`;
 for(let i=0;i<4;i++){const a=i*TAU/4;s+=`<line x1="170" y1="130" x2="${f1(170+cos(a)*60)}" y2="${f1(130+sin(a)*60)}" stroke="${ac}" stroke-width="9" stroke-linecap="round"/>`}
 s+=`</g><circle cx="170" cy="130" r="13" fill="${WH}"/>`+pill(170,260,tx(p.tag)||"",ac,17)+`<text x="170" y="304" text-anchor="middle" font-size="16" fill="${DIM}">${esc(tx(p.sub))}</text>`;return svg(s)};
SC.gauge=(p,ac)=>{const cx=170,cy=190,r=124,arc=(a0,a1,col)=>{const p0=[cx+r*cos(a0),cy+r*sin(a0)],p1=[cx+r*cos(a1),cy+r*sin(a1)];return `<path d="M${f1(p0[0])} ${f1(p0[1])}A${r} ${r} 0 0 1 ${f1(p1[0])} ${f1(p1[1])}" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="round"/>`};
 const v=tx(p.val)||"",lines=v.length>24?[v.slice(0,v.lastIndexOf(" ",24)||24),v.slice((v.lastIndexOf(" ",24)||24)+1)]:[v];
 let s=arc(Math.PI,Math.PI*1.34,PK)+arc(Math.PI*1.4,Math.PI*1.62,YL)+arc(Math.PI*1.68,TAU,GR)
 +`<g class="r4-needle" style="transform-origin:${cx}px ${cy}px"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-100}" stroke="${WH}" stroke-width="5" stroke-linecap="round"/></g><circle cx="${cx}" cy="${cy}" r="12" fill="${WH}"/>`;
 lines.forEach((l,i)=>s+=`<text x="170" y="${236+i*26}" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">${esc(l)}</text>`);
 s+=pill(170,300,tx(p.tag)||"",ac,15);return svg(s)};
SC.bot=(p,ac)=>{const m=p.mode||"line";let s="";
 if(m==="park"){s=`<rect x="10" y="150" width="320" height="6" rx="3" fill="${LINE}"/><g class="r4-pop">${card(20,100,96,50,ac)}<text x="68" y="132" text-anchor="middle" font-size="30">🚗</text></g><rect x="290" y="70" width="26" height="86" rx="6" fill="${OR}"/>`;
  for(let k=0;k<3;k++)s+=`<path class="r4-wave" style="animation-delay:${k*.6}s" d="M130 ${96+0} q22 29 0 58" fill="none" stroke="${CY}" stroke-width="3.5" stroke-linecap="round"/>`;
  s+=`<text x="170" y="214" text-anchor="middle" font-size="38" font-weight="800" fill="#fff" ${mono}>d = v·t / 2</text><text x="170" y="250" text-anchor="middle" font-size="16" fill="${DIM}">echo time ÷ 2 × 343 m/s</text>`}
 else if(m==="motion"){for(let r=0;r<6;r++)for(let c=0;c<8;c++){const hot=(r*3+c*5)%7===0;s+=`<rect class="${hot?"r4-blink":""}" style="animation-delay:${(r+c)%4*.3}s" x="${24+c*37}" y="${20+r*37}" width="31" height="31" rx="6" fill="${hot?ac:PANEL}" stroke="${LINE}"/>`}}
 else{s=`<path d="M40 280 C 90 200 120 220 150 150 S 230 80 300 40" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".9"/><g class="r4-car"><rect x="-26" y="-18" width="52" height="36" rx="10" fill="${PANEL}" stroke="${ac}" stroke-width="2.5"/><circle cx="-12" cy="-22" r="6" fill="${GR}"/><circle cx="12" cy="-22" r="6" fill="${GR}"/></g>`}
 const t=tx(p.tag);if(t)s+=pill(170,304,t,ac,15);return svg(s)};
/* orbits: Earth is the same photo as the narrated videos, orbit + satellites drawn as in the videos */
const ORB=[];
SC.orbit=(p,ac)=>{const v=p.v||"leo",e=p.e||0,rx0=p.rx||80,ry0=p.ry||rx0,n=p.n||1;
 const f=Math.min(1.9,150/rx0,(v==="hoh"?1.2:148)/ry0),a=rx0*f,b=ry0*f,c=a*e,ecx=170-0,ecy=170,ex=ecx-c,ey=ecy,er=(p.er||20)*f,col=p.col||ac;
 let s=stars(26,11),spec={a,b,c,ecx,ecy,ex,ey,e,n,dur:p.dur||8,spread:p.spread||0,tilt:p.tilt||0,col,v,ground:!!p.ground};
 if(v==="hoh"){const r1=52,r2=140,ea=(r1+r2)/2,eb=Math.sqrt(r1*r2),shift=(r2-r1)/2;spec={a:ea,b:eb,c:shift,ecx:170+0,ecy:ecy,ex:170-shift,ey:ecy,e:shift/ea,n:1,dur:p.dur||9,spread:0,tilt:0,col:ac,v};
  const exs=170-shift;
  s+=`<circle cx="${f1(exs)}" cy="${ecy}" r="${f1(r2)}" fill="none" stroke="${LINE}" stroke-width="2" stroke-dasharray="5 6"/><circle cx="${f1(exs)}" cy="${ecy}" r="${f1(r1)}" fill="none" stroke="${GR}" stroke-width="2.5"/><ellipse cx="170" cy="${ecy}" rx="${f1(ea)}" ry="${f1(eb)}" fill="none" stroke="${ac}" stroke-width="3"/>`+earthImg(exs,ecy,32)
  +`<circle class="r4-pulse" cx="${f1(exs-r1)}" cy="${ecy}" r="7" fill="${PK}"/><circle class="r4-pulse" style="animation-delay:.6s" cx="${f1(exs+r2)}" cy="${ecy}" r="7" fill="${PK}"/>`
  +`<g class="r4-sat" data-orb="${ORB.push(spec)-1}" data-i="0"><circle r="6" fill="#fff"/><circle r="12" fill="${ac}" opacity=".3"/></g>`;
  const L=p.labels||[];s+=pill(f1(Math.max(60,exs-r1)),ecy+52+0,tx((L[0]||[])[2])||"burn 1",PK,13)+pill(f1(Math.min(280,exs+r2)),ecy-52,tx((L[1]||[])[2])||"burn 2",PK,13);
  return svg(s)}
 const tr=spec.tilt?` transform="rotate(${spec.tilt} 170 170)"`:"";
 s+=`<g${tr}>`;
 if(v==="kep2"){const w=(M0,dM)=>{let d=`M${f1(ex)} ${ey}`;const N=18;for(let k=0;k<=N;k++){const M=M0+dM*k/N,E=kepE(M,e);d+=`L${f1(ecx-a*cos(E))} ${f1(ecy+b*sin(E))}`}return `<path d="${d}Z" fill="${ac}" opacity=".32" stroke="${ac}" stroke-width="1.5"/>`};s+=w(-.5,1)+w(Math.PI-.55,1.1)}
 s+=`<ellipse cx="${f1(ecx)}" cy="${ecy}" rx="${f1(a)}" ry="${f1(b)}" fill="none" stroke="${LINE}" stroke-width="2.5"/><ellipse class="r4-dash" cx="${f1(ecx)}" cy="${ecy}" rx="${f1(a)}" ry="${f1(b)}" fill="none" stroke="${col}" stroke-width="2.5" stroke-dasharray="3 11" stroke-linecap="round"/>`;
 s+=`</g>`+earthImg(ex,ey,Math.min(er,b*.86));
 if(spec.ground)s+=`<g${tr}><circle cx="${f1(ex)}" cy="${f1(ey-Math.min(er,b*.86))}" r="5" fill="${YL}"/><line class="r4-link" x1="${f1(ex)}" y1="${f1(ey-Math.min(er,b*.86))}" x2="${f1(ex)}" y2="${f1(ey-Math.min(er,b*.86))}" stroke="${YL}" stroke-width="1.6" stroke-dasharray="3 4"/></g>`;
 s+=`<g${tr}>`;for(let i=0;i<n;i++)s+=`<g class="r4-sat" data-orb="${ORB.push(Object.assign({},spec,{i}))-1}"><circle r="5.5" fill="#fff"/><circle r="11" fill="${col}" opacity=".32"/></g>`;s+=`</g>`;
 const L=(p.labels||[])[0];if(L)s+=pill(170,22,tx(L[2]),YL,15);

 return svg(s)};
function kepE(M,e){M=((M%TAU)+TAU)%TAU;let E=e<.8?M:Math.PI;for(let i=0;i<7;i++)E-=(E-e*sin(E)-M)/(1-e*cos(E));return E}
SC.spin=(p,ac)=>svg(`<g class="r4-spin slow" style="transform-origin:170px 150px"><rect x="40" y="130" width="86" height="40" rx="6" fill="${BL}" opacity=".9"/><rect x="214" y="130" width="86" height="40" rx="6" fill="${BL}" opacity=".9"/><rect x="126" y="112" width="88" height="76" rx="14" fill="${PANEL}" stroke="${ac}" stroke-width="3"/><circle cx="170" cy="150" r="14" fill="${ac}"/></g><path class="r4-dash" d="M170 30A120 120 0 0 1 290 150" fill="none" stroke="${YL}" stroke-width="3" stroke-dasharray="6 6"/>`+pill(170,290,tx(p.tag)||"",ac,15));
SC.net=(p,ac)=>{const v=p.v||"net";let s="";
 if(v==="knn"){const A=[[90,90],[120,130],[70,150],[110,70],[140,100]],B=[[240,210],[210,240],[260,250],[230,180],[200,215]];
  A.forEach(q=>s+=`<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="${CY}"/>`);B.forEach(q=>s+=`<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="${PK}"/>`);
  s+=`<circle class="r4-pulse" cx="165" cy="145" r="46" fill="none" stroke="${YL}" stroke-width="2.5" stroke-dasharray="5 5"/><circle cx="165" cy="145" r="12" fill="${YL}"/><text x="165" y="150" text-anchor="middle" font-size="14" font-weight="800" fill="${INK}">?</text>`}
 else{const L=p.layers||[3,1],xs=L.map((_,i)=>L.length>1?50+i*(240/(L.length-1)):170);let pts=[];
  L.forEach((c,i)=>{const col=[];for(let k=0;k<c;k++){const y=30+(k+.5)*250/c;col.push([xs[i],y])}pts.push(col)});
  pts.forEach((col,i)=>{if(i)pts[i-1].forEach(a=>col.forEach(b=>s+=`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${ac}" stroke-width="1.6" opacity=".35"/>`))});
  pts.forEach((col,i)=>col.forEach((q,k)=>s+=`<circle class="r4-pulse" style="animation-delay:${(i*.35+k*.12).toFixed(2)}s" cx="${f1(q[0])}" cy="${f1(q[1])}" r="${L[i]>4?13:17}" fill="${PANEL}" stroke="${i===L.length-1?GR:ac}" stroke-width="2.6"/>`))}
 s+=pill(170,304,tx(p.tag)||"",ac,14);return svg(s)};
SC.radar=(p,ac)=>{const col=p.col||ac;let s=`<text x="46" y="150" font-size="52" text-anchor="middle">${esc(p.from||"🛰️")}</text><text x="294" y="150" font-size="52" text-anchor="middle">${esc(p.to||"📡")}</text>`;
 for(let k=0;k<4;k++)s+=`<path class="r4-wave" style="animation-delay:${k*.55}s" d="M92 ${110} q26 40 0 80" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round"/>`;
 s+=`<text x="170" y="236" text-anchor="middle" font-size="${(p.tag||"").length>10?22:32}" font-weight="800" fill="${col}">${esc(tx(p.tag))}</text><text x="170" y="274" text-anchor="middle" font-size="16" fill="#e6eeff">${esc(tx(p.sub))}</text>`;return svg(s)};
SC.gnss=(p,ac)=>{const n=p.n||4,sx=[50,130,210,290,170],sy=[40,26,40,60,80];let s=stars(18,5);
 const rx=170,ry=250;for(let i=0;i<n;i++)s+=`<line class="r4-dash" x1="${sx[i]}" y1="${sy[i]+14}" x2="${rx}" y2="${ry-6}" stroke="${ac}" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/><text x="${sx[i]}" y="${sy[i]+10}" text-anchor="middle" font-size="26">🛰️</text>`;
 s+=`<circle class="r4-pulse" cx="${rx}" cy="${ry}" r="${14+(p.err||6)*3}" fill="${YL}" opacity=".18" stroke="${YL}" stroke-width="1.5"/><circle cx="${rx}" cy="${ry}" r="8" fill="${YL}"/>`+pill(170,304,tx(p.tag)||"",ac,15);return svg(s)};
SC.rocket=(p,ac)=>{let s=`<g class="r4-launch"><path d="M170 30q34 44 34 100v40h-68v-40q0-56 34-100z" fill="${WH}" stroke="${LINE}" stroke-width="3"/><circle cx="170" cy="100" r="15" fill="${ac}" stroke="${INK}" stroke-width="3"/><path d="M136 150l-28 44 28-14zM204 150l28 44-28-14z" fill="${PK}"/><path class="r4-flame" d="M152 172h36l-18 70z" fill="${OR}"/><path class="r4-flame" d="M160 174h20l-10 36z" fill="${YL}"/></g>`;
 const t=tx(p.tag);s+=`<text x="170" y="282" text-anchor="middle" font-size="${t.length>16?20:26}" font-weight="800" fill="#fff" ${t.includes("=")?mono:""}>${esc(t)}</text>`;if(p.side)s+=pill(170,314,tx(p.side),ac,14);return svg(s,330)};
SC.sun=(p,ac)=>{let s=stars(16,3),belts=p.v==="belts";
 if(belts){s+=`<ellipse cx="170" cy="150" rx="140" ry="76" fill="none" stroke="${PK}" stroke-width="16" opacity=".35" transform="rotate(-18 170 150)"/><ellipse cx="170" cy="150" rx="100" ry="48" fill="none" stroke="${YL}" stroke-width="12" opacity=".4" transform="rotate(-18 170 150)"/>`+earthImg(170,150,40)}
 else{s+=`<circle cx="48" cy="130" r="40" fill="${YL}"/><circle cx="48" cy="130" r="62" fill="${OR}" opacity=".2"/>`+earthImg(286,150,30);for(let k=0;k<7;k++)s+=`<circle r="4" fill="${YL}"><animateMotion dur="3s" begin="${-k*.43}s" repeatCount="indefinite" path="M92 ${100+k*10} Q180 ${70+k*18} 250 ${130+(k-3)*8}"/></circle>`}
 s+=pill(170,290,tx(p.tag)||"",ac,15);return svg(s)};
SC.table=(p,ac)=>{const rows=p.rows||[["12","NaN","7"],["9","4","???"],["NaN","6","5"]],fx=p.fixed||[],bad=v=>v==="NaN"||v==="???"||v==="999";let s="";
 rows.forEach((r,i)=>r.forEach((v,j)=>{const x=24+j*100,y=18+i*68,b=bad(v),f=fx[i]&&fx[i][j];
  s+=`<rect x="${x}" y="${y}" width="92" height="58" rx="12" fill="${PANEL}" stroke="${b?RD:LINE}" stroke-width="2"/><text class="${b&&f?"r4-swapA":""}" x="${x+46}" y="${y+37}" text-anchor="middle" font-size="22" font-weight="800" fill="${b?RD:"#fff"}" ${mono}>${esc(v)}</text>`+(b&&f?`<text class="r4-swapB" x="${x+46}" y="${y+37}" text-anchor="middle" font-size="22" font-weight="800" fill="${GR}" ${mono}>${esc(f)}</text>`:"")}));
 const t=tx(p.tag);if(t)s+=`<text x="170" y="250" text-anchor="middle" font-size="24" font-weight="800" fill="${ac}">${esc(t)}</text>`;s+=`<text x="170" y="${t?290:262}" text-anchor="middle" font-size="16" fill="#e6eeff" ${mono}>${esc(tx(p.sub))}</text>`;return svg(s)};

/* ---------- mounting ---------- */
function render(r){const p=r.scene,ac=AC[r.track]||CY,fn=SC[p.k];try{return fn?fn(p,ac):""}catch(e){console.warn("reel scene",p.k,e);return ""}}
let raf=0,t0=performance.now();
function loop(now){raf=0;if(!RL.open){return}
 const t=(now-t0)/1000;
 if(!RL.paused){
  document.querySelectorAll(".rl-reel.act .r4-sat").forEach(g=>{const o=ORB[+g.dataset.orb];if(!o)return;
   const per=o.dur||8,i=o.i||0,off=o.spread&&o.n>1?i*o.spread/360:i/(o.n||1);
   const M=((t/per)+off)*TAU,E=kepE(M,o.e||0),x=o.ecx-o.a*cos(E),y=o.ecy+o.b*sin(E);
   g.setAttribute("transform",`translate(${f1(x)} ${f1(y)})`);
   const ln=g.parentNode.parentNode.querySelector(".r4-link");
   if(ln){const dx=x-(+ln.getAttribute("x1")),dy=y-(+ln.getAttribute("y1")),near=Math.hypot(dx,dy)<o.b*1.1+10;ln.setAttribute("x2",near?f1(x):ln.getAttribute("x1"));ln.setAttribute("y2",near?f1(y):ln.getAttribute("y1"))}
  });
 }
 raf=requestAnimationFrame(loop)}
function ensure(){if(!raf&&RL.open)raf=requestAnimationFrame(loop)}
function staticOrbits(){document.querySelectorAll(".rl-reel.act .r4-sat").forEach(g=>{const o=ORB[+g.dataset.orb];if(!o)return;const E=kepE(.9+(o.i||0)*TAU/(o.n||1),o.e||0);g.setAttribute("transform",`translate(${f1(o.ecx-o.a*cos(E))} ${f1(o.ecy+o.b*sin(E))})`)})}
window.rlScenes=rlScenes=function(i){
 RL.els.reels.forEach((s,k)=>{const box=s.querySelector(".rl-scene");
  if(Math.abs(k-i)<=1){
   if(box.dataset.l!==LANG||!box.firstChild){const r=REELS[k];s.dataset.track=r.track;box.innerHTML=render(r);box.dataset.l=LANG}
  }else if(box.firstChild){box.innerHTML="";box.dataset.l=""}
 });
 RL.els.wrap.style.setProperty('--cc',AC[(REELS[i]||{}).track]||CY);
 ensure();if(RL_RM.matches||RL.paused)requestAnimationFrame(staticOrbits);
};
/* the reel stays on screen: beat changes only swap the caption */
const oGo=rlGo;window.rlGo=rlGo=function(i){oGo(i);ensure();document.querySelectorAll(".rl-reel.act .rl-scene").forEach(b=>{b.classList.remove("r4-enter");void b.offsetWidth;b.classList.add("r4-enter")})};
const oSt=rlStatic;window.rlStatic=rlStatic=function(){oSt();staticOrbits()};
})();

/* ---------- reels index: every reel grouped by track and lesson, with search ---------- */
(function(){
if(typeof RL==="undefined"||typeof REELS==="undefined")return;
Object.assign(STR.en,{rlIxOpen:"Index",rlIxTitle:"Reels index",rlIxSearch:"Search reels…",rlIxAll:"All",rlIxEmpty:"No reels match your search",rlIxClose:"Close index"});
Object.assign(STR.ar,{rlIxOpen:"الفهرس",rlIxTitle:"فهرس الريلز",rlIxSearch:"دوّر في الريلز…",rlIxAll:"الكل",rlIxEmpty:"مفيش ريلز مطابقة للبحث",rlIxClose:"قفل الفهرس"});
const IX_AC={python:"#ffd479",robotics:"#ff9a56",space:"#56e4ff",ai:"#ac8bff"};
const IX_TRACKS=Object.keys(IX_AC);
const ixEsc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
let ix=null,ixQ="",ixTrack="all",ixPausedByUs=false;
const ixTrackName=tr=>rlT(rlTrackName(tr));
function ixBuild(){
 if(ix||!RL.els)return;
 const w=RL.els.wrap;
 const btn=document.createElement("button");
 btn.type="button";btn.className="rl-ix-open";btn.textContent="☰";btn.setAttribute("aria-label",rlT("rlIxOpen"));
 RL.els.x.parentNode.insertBefore(btn,RL.els.snd);
 const p=document.createElement("div");
 p.className="rl-ix";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-modal","true");
 p.innerHTML='<div class="rl-ix-head"><b class="rl-ix-title"></b><button type="button" class="rl-ix-x">✕</button></div>'
  +'<div class="rl-ix-tools"><input type="search" class="rl-ix-q" dir="auto" autocomplete="off"><div class="rl-ix-chips"></div></div>'
  +'<div class="rl-ix-list"></div>';
 w.appendChild(p);
 ix={p,btn,q:p.querySelector(".rl-ix-q"),chips:p.querySelector(".rl-ix-chips"),list:p.querySelector(".rl-ix-list"),
     title:p.querySelector(".rl-ix-title"),x:p.querySelector(".rl-ix-x")};
 ["pointerdown","pointermove","pointerup","wheel","touchstart","touchmove"].forEach(ev=>p.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
 btn.addEventListener("click",e=>{e.stopPropagation();ixOpen()});
 ix.x.addEventListener("click",ixClose);
 ix.q.addEventListener("input",()=>{ixQ=ix.q.value;ixRender()});
 ixTexts();
}
function ixTexts(){
 if(!ix)return;
 ix.title.textContent=rlT("rlIxTitle");
 ix.q.placeholder=rlT("rlIxSearch");
 ix.x.setAttribute("aria-label",rlT("rlIxClose"));
 ix.btn.setAttribute("aria-label",rlT("rlIxOpen"));
 let h='<button type="button" data-t="all"'+(ixTrack==="all"?' class="on"':"")+">"+ixEsc(rlT("rlIxAll"))+"</button>";
 IX_TRACKS.forEach(t=>{h+='<button type="button" data-t="'+t+'" style="--ac:'+IX_AC[t]+'"'+(ixTrack===t?' class="on"':"")+">"+ixEsc(ixTrackName(t))+"</button>"});
 ix.chips.innerHTML=h;
 ix.chips.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{ixTrack=b.dataset.t;ixTexts();ixRender()}));
}
function ixRender(){
 if(!ix)return;
 const q=ixQ.trim().toLowerCase();
 let h="",shown=0,lastTrack="",lastLesson="";
 REELS.forEach((r,i)=>{
  if(ixTrack!=="all"&&r.track!==ixTrack)return;
  const ti=LANG==="ar"?r.title.ar:r.title.en;
  if(q){
   const hay=(r.title.en+" "+r.title.ar+" "+r.lesson+" "+rlLessonName(r.lesson)).toLowerCase();
   if(!hay.includes(q))return;
  }
  shown++;
  if(r.track!==lastTrack){
   const n=REELS.filter(x=>x.track===r.track).length;
   lastTrack=r.track;lastLesson="";
   h+='<div class="rl-ix-track" style="--ac:'+IX_AC[r.track]+'"><i></i>'+ixEsc(ixTrackName(r.track))+"<span>"+n+"</span></div>";
  }
  if(r.lesson!==lastLesson){lastLesson=r.lesson;h+='<div class="rl-ix-lesson">'+ixEsc(rlLessonName(r.lesson))+"</div>"}
  const pr=RL_PART[i];
  h+='<button type="button" class="rl-ix-item'+(i===RL.idx?" cur":"")+'" data-i="'+i+'" style="--ac:'+IX_AC[r.track]+'">'
   +'<span class="rl-ix-num">'+(i+1)+"</span><span class=\"rl-ix-t\">"+ixEsc(ti)+"</span>"
   +(pr.m>1?'<span class="rl-ix-part">'+pr.n+"/"+pr.m+"</span>":"")+"</button>";
 });
 ix.list.innerHTML=shown?h:'<div class="rl-ix-empty">'+ixEsc(rlT("rlIxEmpty"))+"</div>";
 ix.list.querySelectorAll(".rl-ix-item").forEach(b=>b.addEventListener("click",()=>{
  const i=+b.dataset.i;ixPausedByUs=false;ixClose();rlGo(i);
 }));
}
function ixOpen(){
 if(!RL.open)return;
 if(!RL.paused&&!RL.finished&&!RL_RM.matches&&RL.playing){rlTogglePause();ixPausedByUs=true}
 ixQ="";ix.q.value="";ixTrack="all";
 ixTexts();ixRender();
 ix.p.hidden=false;
 ix.btn.setAttribute("aria-expanded","true");
 const cur=ix.list.querySelector(".rl-ix-item.cur");
 if(cur)setTimeout(()=>cur.scrollIntoView({block:"center"}),60);
}
function ixClose(){
 if(!ix||ix.p.hidden)return;
 ix.p.hidden=true;ix.btn.setAttribute("aria-expanded","false");
 if(ixPausedByUs){ixPausedByUs=false;if(RL.open&&RL.paused)rlTogglePause()}
}
window.addEventListener("keydown",e=>{
 if(ix&&!ix.p.hidden&&e.key==="Escape"){e.stopImmediatePropagation();ixClose()}
});
const ixOOpen=window.openReels;
window.openReels=function(i){ixOOpen(i);ixBuild()};
const ixOClose=rlClose;
window.rlClose=rlClose=function(){ixClose();ixOClose()};
(window.EXT_RENDER=window.EXT_RENDER||[]).push(()=>{if(ix){ixTexts();if(!ix.p.hidden)ixRender()}});
})();
