/* v0.121.0 战斗伙伴动画：每种灵兽有自己的站姿、出手动作和招式画面，战傀会冲上去砍；挨打后退，重伤倒下。
   PPOS 记每个伙伴站在哪（partnerSvg 登记），PA 记它此刻在做什么；frame() 每帧调 partnerFrame，FX 事件由 partnerFx 接 */
const {PPOS,PA,PMO,PSKFX,partnerFrame,partnerFx,pKeep,pReg,knockX,PKIT}=(()=>{
const PPOS={},PA={},PKN={at:0,dx:0};
/* id=站姿, mo=出手动作, dur=全程毫秒, hit=打中的时刻 */
const PMO={
shanxiao:{id:'hop',mo:'leap',dur:620,hit:300},fox:{id:'hop',mo:'cast',dur:560,hit:430},wolf:{id:'hop',mo:'leap',dur:520,hit:240},
snake:{id:'sway',mo:'snap',dur:480,hit:210},skel:{id:'heavy',mo:'cast',dur:560,hit:430},jiao:{id:'sway',mo:'cast',dur:700,hit:460},
huoling:{id:'float',mo:'cast',dur:560,hit:430},shixie:{id:'heavy',mo:'ram',dur:640,hit:320},leiying:{id:'fly',mo:'dive',dur:640,hit:300},
bingpo:{id:'float',mo:'cast',dur:560,hit:430},yinhun:{id:'float',mo:'cast',dur:620,hit:430},haishou:{id:'heavy',mo:'roll',dur:760,hit:380},
tianmo:{id:'float',mo:'blink',dur:620,hit:290},xingshou:{id:'float',mo:'cast',dur:620,hit:430},jinwu:{id:'fly',mo:'cast',dur:640,hit:400},
shigui:{id:'heavy',mo:'ram',dur:700,hit:360},yaoqin:{id:'fly',mo:'dive',dur:560,hit:260},chan:{id:'hop',mo:'cast',dur:600,hit:430},hunya:{id:'fly',mo:'cast',dur:580,hit:420},
huoweixie:{id:'heavy',mo:'snap',dur:560,hit:250},chiyanque:{id:'fly',mo:'dive',dur:520,hit:240},xueao:{id:'hop',mo:'leap',dur:640,hit:310},bingjingdie:{id:'fly',mo:'cast',dur:600,hit:430},
pup:{id:'march',mo:'charge',dur:520,hit:250}};
const pmo=p=>PMO[p.sp]||PMO.wolf;
/* 站姿：t 秒，o 错开每只的节拍 */
const PIDLE={
hop:(t,o)=>({y:-Math.abs(Math.sin(t*3+o))*5}),
sway:(t,o)=>({x:Math.sin(t*2+o)*3,k:Math.sin(t*2+o)*5}),
heavy:(t,o)=>({sy:1+Math.sin(t*1.8+o)*.025,sx:1-Math.sin(t*1.8+o)*.015}),
float:(t,o)=>({y:-4+Math.sin(t*2.2+o)*4,r:Math.sin(t*1.3+o)*2}),
fly:(t,o)=>({y:-9+Math.sin(t*3.2+o)*5,sy:1+Math.sin(t*9+o)*.05}),
march:(t,o)=>({y:-Math.abs(Math.sin(t*4+o))*2.5,r:Math.sin(t*4+o)*2})};
/* 出手：f 0～1，h 打中时刻占比，D 到妖兽身前的距离，U 到妖兽身子中段的高差 */
const go=(f,h)=>f<h?Math.pow(f/h,1.6):Math.max(0,1-(f-h)/(1-h)),hump=x=>Math.sin(clamp(x,0,1)*Math.PI);
const PMOVE={
leap:(f,h,D,U)=>{const g=go(f,h),wind=f<h*.3?f/(h*.3):0;return {x:D*g-8*hump(wind),y:U*g-46*hump(f<h?f/h:(f-h)/(1-h))*(f<h?1:.5),r:f<h?-14+34*(f/h):0,sx:f<h?1.06:1}},
snap:(f,h,D,U)=>{const g=go(f,h);return {x:D*g,y:U*.7*g,sx:1+.35*hump(f/h/1.6),sy:1-.22*hump(f/h/1.6)}},
dive:(f,h,D,U)=>{const g=go(f,h);return {x:D*g,y:f<h?-52*hump(f/h*.62)+(U+4)*g:U*g-40*hump((f-h)/(1-h)),r:f<h?-18+46*(f/h):-10*(1-f)}},
ram:(f,h,D)=>{const w=h*.35,g=f<w?0:go((f-w)/(1-w),(h-w)/(1-w));return {x:f<w?-14*(f/w):-14*(1-Math.min(1,(f-w)/.1))+D*g,r:f<w?-4:g*7,sy:f<w?.92:1}},
roll:(f,h,D)=>{const g=go(f,h);return {x:D*g,y:-10*hump(f),r:f<h?720*g:-360*g,py:-26}},
blink:(f,h,D,U)=>{const a=h*.55;return f<a?{op:1-f/a,sx:1-.6*f/a}:f<.72?{x:D,y:U,op:Math.min(1,(f-a)/(h-a)),r:f<h?-8:10,sx:1.05,sy:1.05}:f<.8?{x:D,y:U,op:1-(f-.72)/.08}:{op:(f-.8)/.2}},
cast:(f,h)=>{const w=h*.55;return f<w?{x:-7*(f/w),sx:1-.06*f/w,sy:1+.1*f/w}:{x:-7+19*hump((f-w)/(1-w))+7*Math.min(1,(f-w)/.3),sx:1+.08*hump((f-w)/(1-w)),sy:1+.06*hump((f-w)/(1-w))}},
charge:(f,h,D)=>{const g=go(f,h);return {x:D*g,y:-Math.abs(Math.sin(f*22))*4,r:f<h?10*g:-24*hump((f-h)/(1-h))}}};
function partnerFrame(now,t,reduce){for(const u in PPOS){const p=PPOS[u],e=document.getElementById('pa'+u);if(!e)continue;const a=PA[u]||{},M=pmo(p);let q=reduce?{}:PIDLE[M.id](t,p.o);
if(!reduce){const f=(now-a.at)/M.dur;if(f>=0&&f<1){const L=PMOVE[M.mo](f,M.hit/M.dur,Math.max(20,396-p.x-p.w*.3),Math.min(0,140-p.y+p.h*.4));q={...L}}
const hd=now-a.hurt;if(hd>=0&&hd<360){const z=hump(hd/360);q={...q,x:(q.x||0)-13*z,r:(q.r||0)-9*z}}
const dd=now-a.dodge;if(dd>=0&&dd<380){const z=hump(dd/380);q={...q,x:(q.x||0)-10*z,y:(q.y||0)-16*z}}
const bd=now-a.born;if(bd>=0&&bd<380){const z=bd/380;q={...q,sx:(q.sx||1)*(.4+.6*z),sy:(q.sy||1)*(.4+.6*z),op:z}}}
const py=q.py||0;e.setAttribute('transform',`translate(${(q.x||0).toFixed(1)} ${((q.y||0)+py).toFixed(1)}) rotate(${(q.r||0).toFixed(1)}) skewX(${(q.k||0).toFixed(1)}) scale(${(q.sx||1).toFixed(3)} ${(q.sy||1).toFixed(3)})${py?` translate(0 ${-py})`:''}`);e.setAttribute('opacity',q.op==null?1:clamp(q.op,0,1).toFixed(2));
const hf=now-a.hurt>=0&&now-a.hurt<110;if(hf!==!!a.fl){a.fl=hf;e.style.filter=hf?'brightness(1.9)':''}}}
/* partnerSvg 每排一个伙伴调一次：登记位置，第一次上场的带淡入 */
const pKeep=()=>{const old={...PPOS};for(const k in PPOS)delete PPOS[k];return old};
function pReg(old,u,sp,cx,cy,s,k){const o=(+u||0)*1.7%6.28;PPOS[u]={sp,x:120+cx,y:176+cy,w:60*s*k,h:54*s*k,o};const now=performance.now();if(!old[u]&&Object.keys(old).length)PA[u]={born:now}}
const later=(ms,fn)=>setTimeout(()=>{if(stScene==='combat'&&!document.hidden)fn()},Math.max(0,ms));
const pMid=p=>[p.x+p.w*.25,p.y-p.h*.5];
const mFlash=()=>{const mh=monEl();if(mh){mh.style.filter='brightness(1.8)';setTimeout(()=>mh.style.filter='',90)}};
const mKnock=dx=>{PKN.at=performance.now();PKN.dx=dx};
const knockX=now=>{const d=now-PKN.at;return d>=0&&d<300?PKN.dx*hump(d/300):0};
/* 一串东西从 (x0,y0) 飞到妖兽身上：h=每个的画法，arc=拱高，tm=飞行毫秒，spin=转速 */
function pFly(x0,y0,arr,tm,o={}){const n=arr.length,lag=n>1?.4/(n-1):0;anim(tm/(1-(n>1?.4:0))*1,arr.map(h=>`<g opacity="0">${h}</g>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(f,i*lag,1-(n>1?.4:0)),sp=o.spread?(i-(n-1)/2)*o.spread:0,x=x0+(MX-6-x0)*ff,y=y0+sp*hump(ff)+(MY-4-y0)*ff-(o.arc||0)*hump(ff);tr(e,x,y,(o.spin||0)*ff,o.grow?.5+ff*o.grow:1);e.setAttribute('opacity',ff>0&&ff<1?1:0)})})}
const draw=(w,ds,dur=420,len=160)=>anim(dur,ds.map(([d,c,sw])=>`<path d="${d}" stroke="${c}" stroke-width="${sw||w}" fill="none" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${len}"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{e.setAttribute('stroke-dashoffset',(len*(1-sub(f,i*.07,.35))).toFixed(0));e.setAttribute('opacity',(1-sub(f,.6,.4)).toFixed(2))})});
const rings=(x,y,c,n=3,r=34,dur=520)=>anim(dur,Array.from({length:n},()=>`<circle cx="${x}" cy="${y}" fill="none" stroke="${c}" stroke-width="3"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(f,i*.15,.6);e.setAttribute('r',(4+r*ff).toFixed(1));e.setAttribute('opacity',ff>0&&ff<1?(1-ff).toFixed(2):0)})});
const FLM=(s,a='#ff8a3a',b='#ffe07a')=>`<g transform="scale(${s})"><path d="M0 -13Q9 -4 7 4a7 7 0 0 1-14 0Q-7 -3 0 -13z" fill="${a}"/><path d="M0 -5Q4 0 3 4a3 3 0 0 1-6 0Q-3 0 0 -5z" fill="${b}"/></g>`;
const STARP=r=>Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return `${i?'L':'M'}${(Math.cos(a)*q).toFixed(1)} ${(Math.sin(a)*q).toFixed(1)}`}).join('')+'z';
const BONE='<path d="M-9 -2h18v4h-18z" fill="#f4efe2"/><circle cx="-10" cy="-2.5" r="3" fill="#f4efe2"/><circle cx="-10" cy="2.5" r="3" fill="#f4efe2"/><circle cx="10" cy="-2.5" r="3" fill="#f4efe2"/><circle cx="10" cy="2.5" r="3" fill="#f4efe2"/>';
/* 招式画面：pre 在起手后放（飞过去的东西），on 在打中时放；p 位置，f 事件（trig 特技这一下有没有触发，lv 层数，tier 阶位） */
const PSKFX={
shanxiao:{on:(p,f)=>{rings(MX-16,MY,'#d9b07a',2,38);anim(620,[0,1,2,3,4,5].map(i=>`<path d="M-5 -4l6-3 5 5-4 6-7-1z" fill="${i%2?'#b08a5a':'#d9b07a'}"/>`).join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{const a=-2.6+i*.42;tr(e,MX+Math.cos(a)*70*q,MY+Math.sin(a)*64*q+90*q*q,q*400,1.1);e.setAttribute('opacity',(1-q*q).toFixed(2))})});draw(3,[[`M${MX-46} 177l18 5 12-4 16 6 20-5 24 4`,'#2a1a10',3]],700,130);mKnock(8)}},
fox:{pre:(p,f)=>{const n=[1,3,5,7,9][f.tier]||1;pFly(...pMid(p),Array.from({length:n},()=>FLM(.95)),270,{spread:14,arc:30})},on:()=>{burst(MX,MY,'#ff8a3a',9);anim(620,[-16,0,16].map(x=>`<g>${FLM(1.3)}</g>`).join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{tr(e,MX-18+i*18,MY+26-22*q,0,.6+hump(q)*.7);e.setAttribute('opacity',(1-q).toFixed(2))})})}},
wolf:{on:(p,f)=>{draw(5,[0,1,2].map(i=>[`M${MX-28+i*15} ${MY-34}l20 62`,'#e6e9ff',4]),380,80);if(f.trig)later(210,()=>{PA[f.u]&&(PA[f.u].at=performance.now()-pmo(p).hit*.7);anim(380,`<path d="M-30 -8Q0 -30 30 -8L22 4 14 -6 6 6 -2 -6 -10 6 -18 -6 -24 4z" fill="#fff"/><path d="M-30 8Q0 30 30 8L22 -4 14 6 6 -6 -2 6 -10 -6 -18 6 -24 -4z" fill="#fff"/>`,(q,g)=>{const k=[...kids(g)],o=q<.45?26*(1-q/.45):0;g.setAttribute('transform',`translate(${MX} ${MY})`);k[0].setAttribute('transform',`translate(0 ${-o})`);k[1].setAttribute('transform',`translate(0 ${o})`);g.setAttribute('opacity',(1-sub(q,.65,.35)).toFixed(2))});later(170,()=>{burst(MX,MY,'#ff5a4a',9);mFlash()})})}},
snake:{on:()=>{draw(4,[[`M${MX-22} ${MY-22}l7 20`,'#e9ffd8',4],[`M${MX-6} ${MY-22}l-1 20`,'#e9ffd8',4]],420,30);anim(900,Array.from({length:7},(_,i)=>`<circle r="${3+i%3*1.6}" fill="${i%2?'#7fcf7a':'#4fae5a'}" opacity=".8"/>`).join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(q,i*.07,.55);tr(e,MX-28+i*10+Math.sin(ff*7+i)*4,MY+30-66*ff);e.setAttribute('opacity',ff>0&&ff<1?(.85*(1-ff)).toFixed(2):0)})})}},
skel:{pre:p=>pFly(...pMid(p),[BONE,BONE,BONE],270,{arc:34,spin:900,spread:10}),on:()=>burst(MX,MY,'#f4efe2',8)},
jiao:{pre:p=>{const x0=p.x+p.w*.3;anim(520,`<path d="M-46 0Q-34 -52 2 -58Q34 -58 30 -34Q16 -46 6 -32Q-2 -16 22 0z" fill="#3a9ab8" opacity=".9"/><path d="M-34 0Q-26 -36 0 -44Q-10 -20 6 0z" fill="#bfeeff" opacity=".7"/><path d="M4 -56Q32 -56 29 -36" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,(q,g)=>{g.setAttribute('transform',`translate(${(x0+(MX+26-x0)*q).toFixed(1)} 178) scale(${(.55+q*.75).toFixed(2)})`);g.setAttribute('opacity',(q<.78?1:1-(q-.78)/.22).toFixed(2))})},on:()=>{burst(MX,MY+10,'#9fe4f6',12);mKnock(24)}},
huoling:{pre:(p,f)=>{const s=1+.28*(f.lv||0);pFly(...pMid(p),[`<circle r="${9*s}" fill="#ff7a3a" opacity=".35"/><g transform="rotate(-90)">${FLM(1.1*s)}</g>`,...[.7,.5].map(z=>`<g transform="rotate(-90)">${FLM(z*s,'#ff5a2a')}</g>`)],260,{arc:16})},on:(p,f)=>{const l=f.lv||0;burst(MX,MY,'#ff8a3a',7+l*3);rings(MX,MY,'#ffb03a',1+(l>2?1:0),24+l*7,420)}},
shixie:{on:()=>{burst(MX-24,MY+20,'#b8a47a',10);anim(560,[0,1,2,3].map(i=>`<ellipse rx="${9+i*2}" ry="6" fill="#b8a47a" opacity=".5"/>`).join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{tr(e,MX-50+i*20-20*q,174-10*q,0,.6+q);e.setAttribute('opacity',(.5*(1-q)).toFixed(2))})});mKnock(12)}},
leiying:{on:(p,f)=>{draw(4,[0,1].map(i=>[`M${MX-30} ${MY-22+i*18}l56 14`,'#dfe6ff',4]),360,80);if(f.trig){anim(420,[0,1].map(i=>`<path d="${bolt(MX-6+i*12,28,MY+10)}" stroke="${i?'#fff':'#ffe07a'}" stroke-width="${i?2.5:6}" fill="none" stroke-linejoin="round"/>`).join(''),(q,g)=>g.setAttribute('opacity',q<.15?1:q<.25?.3:Math.max(0,1-(q-.25)/.75).toFixed(2)));burst(MX,MY,'#ffe07a',12)}}},
bingpo:{pre:p=>pFly(...pMid(p),[0,1,2].map(()=>'<path d="M-13 0L0 -5 14 0 0 5z" fill="#bfe6ff" stroke="#fff"/>'),260,{spread:16}),on:(p,f)=>{burst(MX,MY,'#dff4ff',8);if(f.trig)anim(f.fz?1500:800,(f.fz?[-34,-20,-4,14,30]:[-20,0,20]).map((x,i)=>`<path d="M${x-7} 0L${x+(i-2)*3} ${f.fz?-52-i%2*18:-24-i%2*8}L${x+8} 0z" fill="#9fdcff" opacity=".78" stroke="#fff" stroke-width=".8"/>`).join(''),(q,g)=>{const k=Math.min(1,q/.14);g.setAttribute('transform',`translate(${MX} 177) scale(1 ${k.toFixed(2)})`);g.setAttribute('opacity',(1-sub(q,.75,.25)).toFixed(2))})}},
yinhun:{pre:p=>{const [x,y]=pMid(p);anim(460,[0,1,2].map(()=>'<path d="M-4 -22Q14 0 -4 22" stroke="#c890ff" stroke-width="4" fill="none" stroke-linecap="round"/>').join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(q,i*.13,.7);tr(e,x+(MX-20-x)*ff,y+(MY-y)*ff,0,.5+ff*.9);e.setAttribute('opacity',ff>0&&ff<1?(1-ff*.4).toFixed(2):0)})})},on:(p,f)=>{burst(MX,MY,'#c890ff',7);if(f.trig)anim(1000,[0,1,2].map(()=>`<path d="${STARP(7)}" fill="#f0d8ff" stroke="#a060e0"/>`).join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{const a=q*9+i*2.094;tr(e,MX+Math.cos(a)*30,82+Math.sin(a)*8,q*300,1);e.setAttribute('opacity',(1-sub(q,.75,.25)).toFixed(2))})})}},
haishou:{on:(p,f)=>{burst(MX-20,MY+10,'#7fc8d8',10);mKnock(12);if(f.trig)anim(1100,`<ellipse cx="200" cy="140" rx="38" ry="48" fill="#5ac0d8" opacity=".25" stroke="#bfeeff" stroke-width="3"/>${[-18,0,18].map((x,i)=>`<path d="M${200+x-9} ${128+(i%2)*14}l9-6 9 6v11l-9 6-9-6z" fill="none" stroke="#dff8ff" stroke-width="1.6"/>`).join('')}`,(q,g)=>{const s=Math.min(1,q/.18);g.setAttribute('transform',`translate(${(200*(1-s)).toFixed(1)} ${(140*(1-s)).toFixed(1)}) scale(${s.toFixed(2)})`);g.setAttribute('opacity',(1-sub(q,.7,.3)).toFixed(2))})}},
tianmo:{on:()=>{draw(5,[0,1,2].map(i=>[`M${MX+30-i*15} ${MY-38}Q${MX-6-i*15} ${MY} ${MX-22-i*8} ${MY+34}`,'#ff3a4a',5]),420,100);anim(760,[0,1,2,3,4].map(i=>`<circle r="${3+i%2*1.5}" fill="#ff4a5a"/>`).join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(q,.15+i*.07,.55);tr(e,MX+(206-MX)*ff,MY+(130-MY)*ff-(26+i*9)*hump(ff));e.setAttribute('opacity',ff>0&&ff<1?.9:0)})})}},
xingshou:{pre:(p,f)=>{if(f.trig)anim(480,`<path d="M-90 -74L-6 -16 -16 -4z" fill="#b9a4ff" opacity=".55"/><path d="M-60 -52L-4 -10 -10 -2z" fill="#fff" opacity=".6"/><path d="${STARP(26)}" fill="#ffe07a" stroke="#fff" stroke-width="2"/>`,(q,g)=>{const ff=Math.min(1,q/.8);tr(g,MX-130*(1-ff),MY-110*(1-ff),0,1);[...kids(g)][2].setAttribute('transform',`rotate(${(q*500).toFixed(0)})`);g.setAttribute('opacity',q<.82?1:0)});else pFly(...pMid(p),[`<path d="${STARP(9)}" fill="#ffe07a" stroke="#fff"/>`],270,{arc:20,spin:500})},on:(p,f)=>{burst(MX,MY,'#ffe07a',f.trig?20:7);if(f.trig){rings(MX,MY,'#b9a4ff',3,62,620);mKnock(10)}}},
jinwu:{pre:(p,f)=>{const [x,y]=pMid(p),big=f.trig,len=Math.hypot(MX-x,MY-y),an=Math.atan2(MY-y,MX-x)*57.3;anim(460,`<rect y="${big?-7:-4}" height="${big?14:8}" rx="4" fill="#ff9a2a" opacity=".7"/><rect y="${big?-3:-1.5}" height="${big?6:3}" rx="2" fill="#fff6c8"/>`,(q,g)=>{g.setAttribute('transform',`translate(${x} ${y}) rotate(${an.toFixed(1)})`);[...kids(g)].forEach(e=>e.setAttribute('width',(len*Math.min(1,q/.4)).toFixed(0)));g.setAttribute('opacity',(1-sub(q,.65,.35)).toFixed(2))})},on:(p,f)=>{burst(MX,MY,'#ffb03a',f.trig?14:7);if(f.trig)anim(640,`<circle r="17" fill="#ffd23a"/><circle r="11" fill="#fff2b0"/>${Array.from({length:12},(_,i)=>`<path d="M0 -21v-10" stroke="#ffb03a" stroke-width="3" stroke-linecap="round" transform="rotate(${i*30})"/>`).join('')}`,(q,g)=>{tr(g,MX,MY-4,q*120,.5+hump(q)*1.1);g.setAttribute('opacity',(.9*(1-sub(q,.55,.45))).toFixed(2))})}},
shigui:{on:()=>{rings(MX-20,MY+18,'#b8b48a',2,30);burst(MX-22,MY+16,'#a8a48a',9);mKnock(14)}},
yaoqin:{on:(p,f)=>{draw(f.trig?6:4,[0,1,2].slice(0,f.trig?3:2).map(i=>[`M${MX-34} ${MY-26+i*16}Q${MX} ${MY-34+i*18} ${MX+30} ${MY-8+i*16}`,f.trig?'#eafff4':'#9ff0c8',f.trig?6:4]),360,110);if(f.trig){burst(MX,MY,'#7fd0a0',14);mKnock(8)}}},
chan:{pre:(p,f)=>pFly(...pMid(p),[`<circle r="${f.trig?10:6}" fill="#eafcff" stroke="#7fc8f0" stroke-width="2"/><circle cx="-2" cy="-2" r="${f.trig?3.4:2}" fill="#fff"/>`],270,{arc:34}),on:(p,f)=>{burst(MX,MY,'#bfeeff',f.trig?13:7);if(f.trig)later(120,()=>anim(700,[0,1,2,3].map(()=>'<circle r="4" fill="#8af0c8"/>').join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(q,i*.1,.6);tr(e,MX+(206-MX)*ff,MY+(130-MY)*ff-(30+i*7)*hump(ff));e.setAttribute('opacity',ff>0&&ff<1?.9:0)})}))}},
hunya:{pre:p=>pFly(...pMid(p),[0,1,2].map(()=>'<path d="M-14 0Q0 -7 14 0 0 5 -14 0z" fill="#3a2a6a" stroke="#c890ff" stroke-width="1.4"/>'),260,{spread:18}),on:()=>{burst(MX,MY,'#c890ff',8);anim(720,[0,1,2].map(()=>'<path d="M0 -7Q7 0 0 7-7 0 0 -7z" fill="#b8a0ff" stroke="#fff" stroke-width=".8"/>').join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(q,.12+i*.1,.55);tr(e,MX+(206-MX)*ff,MY+(130-MY)*ff-(22+i*12)*hump(ff),ff*200);e.setAttribute('opacity',ff>0&&ff<1?.9:0)})})}},
huoweixie:{on:(p,f)=>{draw(f.trig?8:4,[[`M${MX-42} ${MY-40}Q${MX-8} ${MY-44} ${MX+4} ${MY+6}`,'#a8c04a',f.trig?8:5],[`M${MX-38} ${MY-36}Q${MX-8} ${MY-40} ${MX+4} ${MY+6}`,'#ffb03a',2]],340,90);burst(MX+4,MY+6,f.trig?'#ff7a2a':'#a8c04a',f.trig?16:6);if(f.trig)mKnock(12)}},
chiyanque:{on:(p,f)=>{draw(f.trig?6:4,[0,1,2].slice(0,f.trig?3:2).map(i=>[`M${MX-32+i*6} ${MY-30+i*18}Q${MX+4} ${MY-30+i*16} ${MX+28} ${MY+i*14}`,i%2?'#ffe07a':'#ff7a3a',f.trig?6:4]),380,100);burst(MX,MY,'#ff8a3a',f.trig?14:7)}},
xueao:{on:()=>{draw(5,[0,1,2].map(i=>[`M${MX-22+i*15} ${MY-32}q9 28 -3 58`,'#e8f6ff',5]),360,100);burst(MX,MY,'#bfe0f6',9);mKnock(10)}},
bingjingdie:{pre:p=>pFly(...pMid(p),[0,1,2,3].map(()=>'<path d="M0 -6l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#dff6ff" stroke="#8fd4ff" stroke-width=".8"/>'),270,{spread:30}),on:(p,f)=>{burst(MX,MY,'#c8f0ff',f.trig?14:6);if(f.trig)anim(900,[0,1,2,3,4,5].map(i=>`<circle r="${3+i%3}" fill="${i%2?'#eafcff':'#9fdcff'}"/>`).join(''),(q,g)=>{[...kids(g)].forEach((e,i)=>{tr(e,MX+Math.cos(i*1.05+q*3)*34,MY-30+q*46+Math.sin(i*1.9)*12);e.setAttribute('opacity',((1-q)*.85).toFixed(2))})})}},
pup:{on:(p,f)=>{const o=(f.i||0)%3*9-9;f.corpse?draw(4,[0,1,2].map(i=>[`M${MX-24+i*13} ${MY-26+o}l16 44`,'#8fd08a',3.5]),340,60):draw(6,[[`M${MX-38} ${MY-30+o}Q${MX+14} ${MY-14+o} ${MX+16} ${MY+28+o}`,'#fff',5],[`M${MX-38} ${MY-30+o}Q${MX+14} ${MY-14+o} ${MX+16} ${MY+28+o}`,'#ffcf6a',2]],320,110)}}};
/* 出手：同一刻有好几只要动时一只接一只，不挤在一起 */
let pBusy=0;
function partnerFx(f,now){const pup=f.k==='pup',id=(pup?'p':'')+f.u,p=PPOS[id];
if(f.k==='bhurt'){if(!p)return;if(f.down){const e=document.getElementById('pa'+id);f.node=e&&e.innerHTML}const a=PA[id]=PA[id]||{},[x,y]=[p.x,p.y-p.h];later(f.down?0:150,()=>{if(f.miss){a.dodge=performance.now();spawnText(x,y,'闪避','#9fb8b0');return}
a.hurt=performance.now();spawnText(x,y,'-'+f.v,'#ff8a8a','',asi('hp'));burst(p.x,p.y-p.h*.5,'#ff8a8a',5);
if(p.sp==='shixie'){anim(620,'<path d="M-6 -46L16 -36 22 0 14 26 -8 30 -16 0z" fill="#b8a47a" opacity=".55" stroke="#f0e2bc" stroke-width="2"/><path d="M-6 -30l12 12-8 16 10 18" stroke="#f0e2bc" fill="none"/>',(q,g)=>{tr(g,p.x+p.w*.5,p.y-p.h*.5,0,.6+.4*Math.min(1,q/.2));g.setAttribute('opacity',(1-sub(q,.5,.5)).toFixed(2))})}
if(f.back){pFly(...pMid(p),[-1,0,1].map(()=>'<path d="M-16 -3L16 0-16 3z" fill="#f4efe2" stroke="#b8b09a" stroke-width=".8"/>'),230,{spread:22});later(260,()=>{spawnText(MX-10,88,'骨刺 -'+f.back,'#ece6d8');burst(MX,MY,'#f4efe2',8);mFlash()})}
if(f.down){spawnText(x,y-16,'重伤','#ff6a6a','big');if(f.node){anim(900,f.node,(q,g)=>{g.setAttribute('transform',`translate(${p.x-8*q} ${p.y}) rotate(${(-26*Math.min(1,q/.4)).toFixed(0)}) scale(1 ${(1-.45*Math.min(1,q/.4)).toFixed(2)})`);g.setAttribute('opacity',(1-sub(q,.5,.5)).toFixed(2))})}}});return}
const col=pup?'#d9b07a':'#ffb03a',say=()=>{if(f.v)spawnText((pup?462:418)+(f.i||0)%3*15-15,(pup?116:100)-(f.i||0)%3*13,'-'+f.v,col,'',icon(pup?'gear':'paw',col));if(f.t)spawnText(f.sp==='haishou'?200:440,f.sp==='haishou'?70:52,f.t,BSK[f.sp]?BSK[f.sp].ic[1]:'#fff','',BSK[f.sp]?mvi(...BSK[f.sp].ic):'')};
if(!p){say();return}
const a=PA[id]=PA[id]||{},M=pmo(p),K=PSKFX[p.sp]||PSKFX.wolf;if(now-a.at<M.dur*.8){say();return}
const at=Math.max(now,pBusy);pBusy=Math.min(now+900,at+(pup?110:170));a.at=at;C.land=Math.max(C.land||0,at+M.hit);f.i=Object.keys(PPOS).indexOf(id);
if(K.pre)later(at-now+M.hit*.4,()=>K.pre(p,f));later(at-now+M.hit,()=>{say();mFlash();K.on(p,f)})}
return {PPOS,PA,PMO,PSKFX,partnerFrame,partnerFx,pKeep,pReg,knockX,PKIT:{later,mFlash,mKnock,hump}}})();
