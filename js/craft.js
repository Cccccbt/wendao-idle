/* ---- 百艺场景：伐木、炼丹、炼器 ----
   画面跟着进度 p 走，看一遍就知道在做什么：炼丹是投料、合盖、扇火、开炉出丹；炼器是锻打、淬火、出器；铸锭是熔矿、倒模、脱模。
   人物规矩同 stage.js：手臂垂着，只转手腕（setHold）；人的轻重用身子前后俯仰来表现 */
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const arc=(x0,y0,x1,y1,h,f)=>[x0+(x1-x0)*f,y0+(y1-y0)*f-h*4*f*(1-f)];
const rf=(a,b)=>a+Math.random()*(b-a);
const mixC=(a,b,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-f)+parseInt(b.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('');
const bareIc=h=>h.replace(/^<svg[^>]*>|<\/svg>$/g,'');
/* 物品图标画进场景，中心在原点，边长 s */
const itemIn=(id,s)=>{const it=ITEMS[id];return it?`<g transform="translate(${-s/2} ${-s/2}) scale(${(s/24).toFixed(3)})">${bareIc(icon(it.ic,it.c))}</g>`:''};
const gearIn=(b,s)=>{const a=gearArt(b,GEAR[b].wt);return a?`<g transform="translate(${-s/2} ${-s/2}) scale(${(s/32).toFixed(3)})" stroke="#0009" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round">${a}</g>`:`<g transform="translate(${-s/2} ${-s/2}) scale(${(s/24).toFixed(3)})">${bareIc(icon(GEAR[b].slot==='weapon'?'sword':'robe',GEAR[b].c))}</g>`};
const rays=(id,c)=>`<g id="${id}" opacity="0"><circle r="34" fill="url(#crgl)"/>${[0,60,120,180,240,300].map((a,i)=>`<path d="M-1.3 -15L0 -${i%2?27:35}L1.3 -15z" fill="${c}" opacity=".75" transform="rotate(${a})"/>`).join('')}</g>`;
/* 软边的烟、汽、光晕共用的渐变 */
const softDefs=c=>`<defs>${[['crpw','#fff',.9],['crpk','#1c1c22',.95],['crpd','#c8a880',.8],['crgl',c,.75]].map(([i,k,o])=>`<radialGradient id="${i}"><stop offset="0" stop-color="${k}" stop-opacity="${o}"/><stop offset=".55" stop-color="${k}" stop-opacity="${(o*.55).toFixed(2)}"/><stop offset="1" stop-color="${k}" stop-opacity="0"/></radialGradient>`).join('')}<linearGradient id="crbm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>`;
/* 循环冒的烟汽、火星：固定几个，按时间算位置，不增删节点 */
const pool=(id,n,mk)=>Array.from({length:n},(_,i)=>mk(id+i,i)).join('');
const puffs=(id,n,c)=>pool(id,n,k=>`<circle id="${k}" r="7.5" fill="${c}" opacity="0"/>`);
function puffRun(id,n,x,y,t,amt,rise=44,wide=12,sp=.55){for(let i=0;i<n;i++){const f=(t*sp+i/n)%1;setA(id+i,'transform',`translate(${(x+Math.sin(i*2.4+f*3)*wide*(.4+f)).toFixed(1)} ${(y-f*rise).toFixed(1)}) scale(${(.5+f*1.5).toFixed(2)})`);setA(id+i,'opacity',(amt*Math.sin(Math.PI*Math.min(1,f*1.05))*.75).toFixed(2))}}
/* 一簇火：每条火舌各晃各的，k 是火势 */
const TONG=[[-19,.62],[-10,.86],[0,1],[10,.88],[19,.6]];
const fireSvg=(id,c)=>`<g id="${id}">${TONG.map(([x],i)=>`<path id="${id}a${i}" d="M-8 0C-9 -9 -3 -13 -2 -26 5 -19 9 -10 8 0z" fill="${c[0]}"/>`).join('')}${TONG.slice(1,4).map(([x],i)=>`<path id="${id}b${i}" d="M-5 0C-6 -6 -1 -9 -1 -17 4 -12 6 -6 5 0z" fill="${c[1]}"/>`).join('')}</g>`;
function fireRun(id,x,y,k,t){TONG.forEach(([dx,h],i)=>{const w=Math.sin(t*9+i*1.9)*.13+Math.sin(t*14+i*3.1)*.08;setA(id+'a'+i,'transform',`translate(${x+dx} ${y}) skewX(${(Math.sin(t*5+i)*7).toFixed(1)}) scale(${(.8+k*.3).toFixed(2)} ${(h*k*(1+w)).toFixed(3)})`)});for(let i=0;i<3;i++)setA(id+'b'+i,'transform',`translate(${x+(i-1)*10} ${y}) scale(${(.8+k*.25).toFixed(2)} ${((i===1?1:.78)*k*(1+Math.sin(t*11+i*2.3)*.16)).toFixed(3)})`)}
/* 四溅的火星：带拖尾，受重力落下 */
function sparks(x,y,c,n=9){const o=Array.from({length:n},()=>[rf(-1,1)*95,-rf(45,135),rf(4,9)]);anim(430,o.map(()=>`<path stroke="${c}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`).join(''),(f,g)=>{const s=f*.43;o.forEach(([vx,vy,l],i)=>{const X=x+vx*s,Y=y+vy*s+190*s*s,uy=vy+380*s,m=Math.hypot(vx,uy)||1,e=g.children[i];e.setAttribute('d',`M${X.toFixed(1)} ${Y.toFixed(1)}l${(-vx/m*l).toFixed(1)} ${(-uy/m*l).toFixed(1)}`);e.setAttribute('opacity',(1-f*f).toFixed(2))})})}
/* 炸炉、开盖时喷出的一团烟 */
function smoke(x,y,c,n=9,sz=1){const o=Array.from({length:n},(_,i)=>[rf(-1,1)*34*sz,-rf(18,58)*sz,rf(8,15)*sz]);anim(900,o.map(q=>`<circle r="${q[2].toFixed(1)}" fill="${c}"/>`).join(''),(f,g)=>{const e=1-(1-f)*(1-f);o.forEach(([dx,dy],i)=>{g.children[i].setAttribute('transform',`translate(${(x+dx*e).toFixed(1)} ${(y+dy*e).toFixed(1)}) scale(${(.6+e).toFixed(2)})`)});g.setAttribute('opacity',((1-f)*.7).toFixed(2))})}
/* 一轮里敲 n 下，at 是一下当中落锤的时刻；返回 [这一下的相位, 已经敲了几下] */
let crHit=-1,crP=0;
function beats(p,n,at,fn){if(p<crP)crHit=-1;crP=p;const k=Math.min(n-1,Math.floor(p*n)),ph=p*n-k,done=k+(ph>=at?1:0);if(done-1>crHit){crHit=done-1;fn(crHit)}return[ph,done]}
/* 动作越快，一轮里敲得越少，免得看成抖动 */
const hitsOf=a=>{const d=a?dur(a):3;return d<1.1?1:d<2?2:3};

/* ==== 炼丹 ==== */
const CAX=378,CAY=112;/* 丹炉的位置、炉口高度 */
let crA=null;
const FAN='<path d="M-5 0H13" stroke="#8a5a34" stroke-width="3" stroke-linecap="round"/><path d="M11 0C12 -13 24 -15 33 -7 36 -3 36 3 33 7 24 15 12 13 11 0z" fill="#e0c07a"/><path d="M12 0H34M13 -2L30 -8M13 2L30 8" stroke="#a88440" stroke-width="1.1" fill="none"/>';
function alchSvg(){const a=actOf('alch'),fc=ALCHF(a?a.lv:1),o=a&&a.out?Object.keys(a.out)[0]:'',pc=o?ITEMS[o].c:'#ffd23a',ins=a&&a.in?Object.keys(a.in).filter(i=>ITEMS[i]).slice(0,4):[],np=o?clamp(a.out[o]|0,1,5):1;
crA={ins:ins.length,np,pc,fc};
return `${scenery()}${softDefs(pc)}<defs><radialGradient id="crlt"><stop offset="0" stop-color="${fc[0]}" stop-opacity=".75"/><stop offset="1" stop-color="${fc[0]}" stop-opacity="0"/></radialGradient><linearGradient id="crb"><stop offset="0" stop-color="#8a6630"/><stop offset=".35" stop-color="#d0a558"/><stop offset="1" stop-color="#7a5626"/></linearGradient></defs>
<ellipse id="crfl" cx="${CAX}" cy="178" rx="84" ry="13" fill="url(#crlt)"/><g id="crback" opacity="0"><path d="M${CAX-20} ${CAY}L${CAX-40} 14H${CAX+40}L${CAX+20} ${CAY}z" fill="url(#crbm)"/></g>
<g id="hero" transform="translate(290 176)">${hero('tool')}${toolArm(look(),FAN,-30)}</g>
<g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path id="crw0" opacity="0"/><path id="crw1" opacity="0"/></g>
${fireSvg('crf',fc)}
<g id="crpot"><g transform="translate(${CAX} 176)"><path d="M-29 -24C-33 -12 -36 -6 -38 0h8c1 -8 5 -14 10 -20zM29 -24C33 -12 36 -6 38 0h-8c-1 -8 -5 -14 -10 -20z" fill="#7a5626"/><path d="M-27 -60C-46 -52 -46 -26 -24 -18H24C46 -26 46 -52 27 -60z" fill="url(#crb)"/><path d="M-41 -44q41 9 82 0" stroke="#6a4a20" stroke-width="2.4" fill="none"/><path d="M-37 -27q37 8 74 0" stroke="#6a4a20" stroke-width="1.6" fill="none" opacity=".7"/><path d="M-38 -52q-13 -2 -11 -15M38 -52q13 -2 11 -15" stroke="#9a7436" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-62" rx="30" ry="5.5" fill="#6a4a20"/><ellipse cx="0" cy="-62.5" rx="24" ry="3.6" fill="#1c1208"/><ellipse id="crmo" cx="0" cy="-62.5" rx="24" ry="3.6" fill="${fc[1]}" opacity="0"/>
<circle cx="0" cy="-34" r="11.5" fill="#6a4a20"/><circle cx="0" cy="-34" r="9" fill="#1c1208"/><circle id="crwin" cx="0" cy="-34" r="9" fill="${fc[0]}"/><circle id="crwin2" cx="0" cy="-34" r="4" fill="${pc}"/><path d="M-9 -34H9M0 -43V-25" stroke="#6a4a20" stroke-width="1.8"/></g></g>
${pool('cri',ins.length,(k,i)=>`<g id="${k}" opacity="0"><circle r="12" fill="${ITEMS[ins[i]].c}" opacity=".25"/>${itemIn(ins[i],19)}</g>`)}
<g id="crlid"><path d="M-29 0C-27 -14 -13 -21 0 -21S27 -14 29 0z" fill="url(#crb)"/><path d="M-31 -3h62v5.5h-62z" fill="#8a6630"/><path d="M-19 -9q19 -8 38 0" stroke="#6a4a20" stroke-width="1.8" fill="none"/><path d="M-4 -20h8l-1.5 -5h-5z" fill="#8a6630"/><circle cy="-28" r="4.6" fill="#f2b632"/></g>
<g>${puffs('crs',6,'url(#crpw)')}</g><g>${pool('cre',5,k=>`<circle id="${k}" r="1.6" fill="${fc[1]}" opacity="0"/>`)}</g>
<g id="crray">${rays('crr',pc)}</g>${pool('crp',np,k=>`<g id="${k}" opacity="0"><circle r="9" fill="${pc}" opacity=".3"/><circle r="5.4" fill="${pc}"/><circle cx="-1.7" cy="-1.9" r="1.7" fill="#fff" opacity=".8"/></g>`)}
<g id="fx"></g>`}
function alchFrame(now,t,p,active,reduce){const A=crA;if(!A)return;
const n=A.ins,put=.3,open=.84,cook=active?clamp((p-put)/(open-put),0,1):0,cooking=active&&p>put&&p<open;
/* 炉盖：投料时开着，合上后随火候越来越跳，成丹时掀开 */
const o=!active?0:p<.25?1:p<put?1-ease((p-.25)/.05):p<open?0:ease((p-open)/.05),jig=cooking&&!reduce?Math.abs(Math.sin(t*17))*(.4+2.6*cook*cook):0;
setA('crlid','transform',`translate(${(CAX+o*31).toFixed(1)} ${(CAY-o*15-jig).toFixed(1)}) rotate(${(o*38+(jig?Math.sin(t*23)*jig*.9:0)).toFixed(1)})`);
setA('crpot','transform',cooking&&cook>.6&&!reduce?`translate(${(Math.sin(t*41)*(cook-.6)*1.8).toFixed(2)} 0)`:'');
/* 投料：材料逐样从手边飞进炉口 */
let fed=0;for(let i=0;i<n;i++){const w=.22/n,f=active?(p-.01-i*w)/(w+.03):-1,on=f>0&&f<1;if(f>=1)fed=Math.max(fed,1-(f-1)*1.6);const q=arc(306,146,CAX,CAY+3,54,ease(clamp(f,0,1)));setA('cri'+i,'transform',`translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${(clamp(f,0,1)*200).toFixed(0)}) scale(${on?clamp((1-f)*5,.35,1).toFixed(2):1})`);setA('cri'+i,'opacity',on?clamp(f*6,0,1).toFixed(2):0)}
/* 火候 */
const heat=!active?.34:p<put?.5:p<open?.6+.75*cook:1.35-.8*ease((p-open)/.1);fireRun('crf',CAX,177,heat,reduce?0:t);
setA('crfl','opacity',(.3+heat*.5+(reduce?0:Math.sin(t*12)*.06)).toFixed(2));setA('crmo','opacity',(o*(.35+.5*Math.max(0,fed))).toFixed(2));
setA('crwin','opacity',(.25+heat*.5+(reduce?0:.12*Math.sin(t*8))).toFixed(2));setA('crwin2','r',(cook*7.6*(reduce?1:1+.12*Math.sin(t*10))).toFixed(1));setA('crwin2','opacity',active&&p<open+.05?(.25+.75*cook).toFixed(2):0);
/* 扇火：投料时停手，火候越足扇得越急 */
const fp=t*(active?7+3*cook:2),fanning=!active||p>put-.02&&p<open,sw=fanning?Math.sin(fp):.3;setHold(-22+sw*(active?25:8));
setA('hero','transform',`translate(290 176) rotate(${(fanning&&active?1.6+sw*1.5:p>open&&active?-2*ease((p-open)/.06):0).toFixed(2)})`);
for(let i=0;i<2;i++){const f=(fp/6.2832+i*.5)%1,y=150+i*9,x=328+f*18;setA('crw'+i,'d',`M${x.toFixed(1)} ${y}q7 -4 13 0t11 1`);setA('crw'+i,'opacity',cooking&&!reduce?(Math.sin(Math.PI*f)*.38).toFixed(2):0)}
/* 盖缝冒汽，火星上飘 */
puffRun('crs',6,CAX,CAY-14,t,reduce?0:cooking?.25+.75*cook:active&&p>open?.8*(1-(p-open)/(1-open)):0,52,17,.7);
for(let i=0;i<5;i++){const f=(t*.75+i*.2)%1;setA('cre'+i,'transform',`translate(${(CAX+(i-2)*15+Math.sin(t*3+i*2)*5).toFixed(1)} ${(168-f*46).toFixed(1)})`);setA('cre'+i,'opacity',reduce||!active?0:((1-f)*heat*.6).toFixed(2))}
/* 出丹：丹光冲起，丹药逐颗跃出 */
const out=active?clamp((p-open-.02)/(1-open-.02),0,1):0,gl=out?ease(out*3)*(1-.35*ease((out-.7)/.3)):0;setA('crback','opacity',(gl*.95).toFixed(2));setA('crr','opacity',(gl*.5).toFixed(2));setA('crray','transform',`translate(${CAX} 78) rotate(${reduce?0:(t*40%360).toFixed(0)}) scale(${(.5+.6*ease(out)).toFixed(2)})`);
for(let i=0;i<A.np;i++){const f=ease(clamp(out*1.7-i*.09,0,1)),dx=(i-(A.np-1)/2)*17;setA('crp'+i,'transform',`translate(${(CAX+dx*f).toFixed(1)} ${(CAY-(38-Math.abs(dx)*.2)*f+(reduce?0:Math.sin(t*6+i)*1.2*f)).toFixed(1)}) scale(${(.5+.5*f).toFixed(2)})`);setA('crp'+i,'opacity',out>0?clamp(f*4,0,1).toFixed(2):0)}
/* 掀盖那一下喷一口汽 */
if(p<crP)crHit=-1;crP=p;if(active&&p>open&&crHit!==9){crHit=9;if(!reduce)smoke(CAX,CAY-6,'url(#crpw)',7,.8)}}

/* ==== 炼器 ==== */
const CHX=330,CVX=378,CVY=154,CBX=452;/* 人、砧上落锤处、砧面高度、水桶 */
let crF=null;
const HAMMER='<path d="M-7 0H29" stroke="#8a5a34" stroke-width="3.6" stroke-linecap="round"/><path d="M23 -10.5h12.5v21H23z" fill="#8a94a4"/><path d="M23 -10.5h12.5v4H23zM23 6.5h12.5v4H23z" fill="#5c6675"/>';
const HOT=['#fff0b0','#ffb03a','#f0602a','#b8402a'];
const hotC=f=>{f=clamp(f,0,.999)*3;const i=f|0;return mixC(HOT[i],HOT[i+1],f-i)};
function forgeSvg(){const fa=actOf('forge')||[...ACT.forge].reverse().find(x=>!canDo(x,1))||ACT.forge[0],o=fa.out&&Object.keys(fa.out)[0],busy=!!actOf('forge');
const ingot=!fa.gear&&!fa.tool&&o&&ITEMS[o].ic==='ingot',blade=fa.gear&&GEAR[fa.gear].slot==='weapon'||fa.tool&&fa.tool.sk==='wood';
const col=fa.gear?GEAR[fa.gear].c||'#cfe7e0':fa.tool?TOOLC[fa.tool.t]||'#9a8a6a':o?ITEMS[o].c:'#e08a4a';
const made=fa.gear?gearIn(fa.gear,34):fa.tool?`<g transform="translate(-15 -15) scale(1.25)">${bareIc(icon(TOOLIC[fa.tool.sk],col))}</g>`:o?itemIn(o,30):'';
const mat=fa.in?Object.keys(fa.in).filter(i=>ITEMS[i])[0]:'';
crF={ingot,blade,col,n:hitsOf(fa),busy};stForge={kind:ingot?'ingot':'smith',col};
const lights=(x,rx)=>`<defs><radialGradient id="crlt"><stop offset="0" stop-color="#ff8a3a" stop-opacity=".7"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient></defs><ellipse id="crfl" cx="${x}" cy="177" rx="${rx}" ry="12" fill="url(#crlt)"/>`;
if(ingot)return `${scenery()}${softDefs(col)}${lights(394,80)}
<g id="hero" transform="translate(320 176)">${hero('tool')}${toolArm(look(),'<path d="M-6 -1.5L40 -4l9 3.4M-6 1.5L40 4l9 -3.4" stroke="#8a94a4" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',-22)}</g>
${mat?`<g id="crore" opacity="0">${itemIn(mat,18)}</g>`:''}
<g id="crcup"><path d="M-25 -27H27L31 -30 27 -20 20 0H-18z" fill="#5c6470"/><path d="M-25 -27H27l-1.6 5H-23.6z" fill="#7a8494"/><ellipse cx="1" cy="-27" rx="25" ry="4.6" fill="#2a2e36"/><ellipse id="melt" cx="1" cy="-27" rx="22" ry="3.6" fill="#ff8a3a"/></g>
<g transform="translate(394 176)"><path d="M-30 -22h60v4h-60z" fill="#3a3f48"/><path d="M-29 -22h7V0h-7zM22 -22h7V0h-7z" fill="#4a4f58"/><path d="M-18 0l30 -5M-14 -5l30 5" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/></g>${fireSvg('crf',['#ff7a2a','#ffd36a'])}
<path id="pour" stroke="#ff9a3a" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0"/><path id="pour2" stroke="#ffe9a0" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0"/>
<g transform="translate(464 176)"><path d="M-25 -15h50l-4 15h-42z" fill="#3a3f48"/><ellipse cx="0" cy="-15" rx="25" ry="4.4" fill="#565d69"/><ellipse cx="0" cy="-15" rx="20" ry="3" fill="#1c1f25"/><ellipse id="crmld" cx="0" cy="-15" rx="20" ry="3" fill="#ffb03a" opacity="0"/></g>
<g>${puffs('crs',5,'url(#crpw)')}</g><g id="crray">${rays('crr',col)}</g><g id="crout" opacity="0">${o?itemIn(o,32):''}</g><g id="fx"></g>`;
return `${scenery()}${softDefs(col)}<defs><clipPath id="crdip"><rect width="640" height="172"/></clipPath></defs>${lights(CVX+6,78)}
<g transform="translate(${CVX+4} 176)"><path d="M-17 0V-11h34V0z" fill="#6a4a2a"/><path d="M-17 -8h34" stroke="#4a3018" stroke-width="2"/><path d="M-13 -11h26l-4 -5h-18z" fill="#2c3038"/><path d="M-26 -22h62q-7 6 -20 6h-30q-10 0 -12 -6z" fill="#454b56"/><path d="M-26 -22h62l-3 2.6h-57z" fill="#6c7584"/></g>
<g transform="translate(${CBX} 176)"><ellipse cx="0" cy="-29" rx="20" ry="5" fill="#4a3320"/><ellipse id="crwat" cx="0" cy="-27.5" rx="17.5" ry="3.8" fill="#6fb0e8"/></g>
<g clip-path="url(#crdip)"><g id="hot"><ellipse id="crhl" rx="30" ry="11" fill="#ff8a3a" opacity="0"/><path id="crpc" fill="${col}"/></g></g>
<g transform="translate(${CBX} 176)"><path d="M-20 -28.5A20 5 0 0 0 20 -28.5L16.5 0h-33z" fill="#7a5232"/><path d="M-19.2 -20q19.2 6 38.4 0M-17.6 -7q17.6 5 35.2 0" stroke="#4a4f58" stroke-width="2.4" fill="none"/><path d="M-8 -23.5L-7 0M8 -23.5L7 0" stroke="#5a3a22" stroke-width="1.2"/></g>
<g id="hero" transform="translate(${CHX} 176)">${hero('tool')}${toolArm(look(),HAMMER,-52)}</g>
<g>${puffs('crs',7,'url(#crpw)')}</g><g id="crray">${rays('crr',col)}</g><g id="crout" opacity="0">${made}</g><g id="fx"></g>`}
/* 砧上那块料：s 是锻打的成数，由厚坯敲成长条（兵刃）或薄片（其余） */
function blank(blade,s){const w=blade?13+16*s:11+6*s,h=blade?10-5.4*s:10-4.6*s,tip=blade?s*7:0;return `M${(-w).toFixed(1)} ${(-h).toFixed(1)}H${(w-tip).toFixed(1)}L${(w+tip*.6).toFixed(1)} ${(-h/2).toFixed(1)}L${(w-tip).toFixed(1)} 0H${(-w).toFixed(1)}q-2.5 ${(-h/2).toFixed(1)} 0 ${(-h).toFixed(1)}z`}
function forgeFrame(now,t,p,active,reduce){const F=crF;if(!F)return;
if(F.ingot)return ingotFrame(F,t,p,active,reduce);
const END=.68,DIP=.78,UP=.88;
/* 锻打：慢抡快落，落锤有回弹；身子跟着前倾 */
let W=-52+(reduce?0:Math.sin(t*1.5)*3),lean=0,s=0,sq=0;const HIT=-9,UPW=-86,AT=.66;
if(active&&p<END){const [ph,done]=beats(p/END,F.n,AT,()=>{if(!reduce){sparks(CVX-5,CVY-5,'#ffd23a',10);anim(140,`<ellipse cx="${CVX-5}" cy="${CVY-5}" rx="13" ry="5" fill="#fff6d0"/>`,(f,g)=>g.setAttribute('opacity',(.8*(1-f)).toFixed(2)))}});
s=done/F.n;if(ph<.5){const f=ease(ph/.5);W=-52+(UPW+52)*f;lean=-3*f}else if(ph<AT){const f=clamp((ph-.52)/(AT-.52),0,1);W=UPW+(HIT-UPW)*f*f;lean=-3+9*f*f}else{const f=(ph-AT)/(1-AT);W=f<.3?HIT-13*Math.sin(f/.3*Math.PI):HIT+(-52-HIT)*ease((f-.3)/.7);lean=6*(1-ease(f));sq=f<.35?Math.sin(f/.35*Math.PI):0}
if(reduce){W=-52;lean=0;sq=0}}
else if(active){s=1;beats(1,1,2,()=>{})}
setHold(W);setA('hero','transform',`translate(${CHX} 176) rotate(${lean.toFixed(2)})`);
/* 料：新坯落砧，边敲边冷；敲成后御空飞进水桶 */
const pc=document.getElementById('crpc'),cold=!active;if(pc)pc.setAttribute('d',blank(F.blade,active?s:0));
const heat=cold?1:p<END?s*.55:clamp(.6+(p-END)/(DIP-END)*.15,0,.75);setA('crpc','fill',cold?mixC(F.col,'#3a3f48',.45):hotC(heat));
let x=CVX+4,y=CVY,r=0,op=1;if(active){if(p<.05){const f=ease(p/.05);y=CVY-26*(1-f);op=f}else if(p>END&&p<DIP){const f=ease((p-END)/(DIP-END)),q=arc(CVX+4,CVY,CBX,132,30,f);x=q[0];y=q[1];r=f*(F.blade?90:0)}else if(p>=DIP){const f=clamp((p-DIP)/.035,0,1);x=CBX;y=132+38*f;r=F.blade?90:0;op=f<1?1:0}}
setA('hot','transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${(1+sq*.07).toFixed(3)} ${(1-sq*.25).toFixed(3)})`);setA('hot','opacity',op.toFixed(2));
setA('crhl','opacity',cold||p>DIP?0:(.34*(1-heat*.6)+(reduce?0:.05*Math.sin(t*9))).toFixed(2));setA('crfl','opacity',cold||p>DIP?0:(.75*(1-heat*.7)+sq*.25).toFixed(2));
/* 淬火：入水一声白汽 */
const st=active&&p>DIP?1-clamp((p-DIP)/(1-DIP),0,1):0;puffRun('crs',7,CBX,144,t,reduce?0:st*1.7,62,15,.95);
setA('crwat','fill',active&&p>DIP&&p<UP?mixC('#e8f6ff','#6fb0e8',clamp((p-DIP)/(UP-DIP),0,1)):'#6fb0e8');setA('crwat','transform',st&&!reduce?`translate(0 ${(Math.sin(t*30)*.9*st).toFixed(2)})`:'');
if(active&&p>DIP+.02&&crHit!==9){crHit=9;if(!reduce){smoke(CBX,142,'url(#crpw)',9,1);sparks(CBX,146,'#bfe0ff',7)}}else if(active&&p<END&&crHit===9)crHit=-1;
made3(active?clamp((p-UP+.02)/(1.02-UP),0,1):0,CBX,150,104,t,reduce)}
/* 成品从 y0 升到 y1，背后放光 */
function made3(f,x,y0,y1,t,reduce){const e=ease(f*1.5);setA('crout','transform',`translate(${x} ${(y0+(y1-y0)*e).toFixed(1)}) scale(${(.55+.5*e).toFixed(2)})`);setA('crout','opacity',f?clamp(f*5,0,1).toFixed(2):0);setA('crr','opacity',(.55*ease((f-.2)*2)).toFixed(2));setA('crray','transform',`translate(${x} ${(y0+(y1-y0)*e).toFixed(1)}) rotate(${reduce?0:(t*45%360).toFixed(0)})`)}
/* 铸锭：投矿、熔化、夹着坩埚一倾，铁水入模，冷了脱模 */
function ingotFrame(F,t,p,active,reduce){const T0=.5,T1=.58,T2=.74,T3=.82;
const tl=active?p<T0?0:p<T1?ease((p-T0)/(T1-T0)):p<T2?1:1-ease((p-T2)/(T3-T2)):0,full=!active?.25:p<.08?.25:p<T1?1:p<T2?1-.75*(p-T1)/(T2-T1):.25;
setA('crcup','transform',`translate(${(394+tl*7).toFixed(1)} ${(154-tl*8).toFixed(1)}) rotate(${(tl*44).toFixed(1)})`);setHold(-22-tl*14);setA('hero','transform',`translate(${(320+tl*12).toFixed(1)} 176) rotate(${(tl*4).toFixed(2)})`);
const f=active?(p-.01)/.09:-1,q=arc(338,146,395,128,34,ease(clamp(f,0,1)));setA('crore','transform',`translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${(clamp(f,0,1)*160).toFixed(0)})`);setA('crore','opacity',f>0&&f<1?1:0);
const m=active?clamp((p-.1)/.36,0,1):0;setA('melt','fill',active?mixC('#a03a1a','#ffc04a',p<T0?m:1):'#5a3428');setA('melt','rx',(14+8*full+(active&&!reduce?Math.sin(t*7)*.7:0)).toFixed(1));
const k=active?.55+.5*m*(p<T1?1:.6):.34;fireRun('crf',394,175,k,reduce?0:t);setA('crfl','opacity',(.25+k*.6).toFixed(2));
/* 铁水从坩埚嘴流进模子：先头落下，末尾收断 */
const a=clamp((p-T1+.02)/.04,0,1),b=clamp((p-T2+.03)/.04,0,1),lx=443,ly=146,on=active&&a>0&&b<1;const P=u=>[lx+20*Math.sqrt(u),ly+15*u];const y0=P(b),y1=P(a),d=`M${y0.map(v=>v.toFixed(1)).join(' ')}Q${(lx+20*Math.sqrt((a+b)/2)+3).toFixed(1)} ${(ly+15*(a+b)/2-3).toFixed(1)} ${y1.map(v=>v.toFixed(1)).join(' ')}`;
['pour','pour2'].forEach(i=>{setA(i,'d',d);setA(i,'opacity',on?1:0)});
if(p<crP)crHit=-1;crP=p;if(on&&a===1&&!reduce){const i=(p-T1)/(T2-T1)*3|0;if(i>crHit){crHit=i;sparks(464,160,'#ffd23a',5)}}
const fill=active?clamp((p-T1-.02)/(T2-T1),0,1):0,cool=clamp((p-T2)/.14,0,1);setA('crmld','opacity',p>.9&&active?0:fill.toFixed(2));setA('crmld','fill',mixC('#ffc85a',F.col,cool));
puffRun('crs',5,464,158,t,reduce||!active?0:p>T2?.9*(1-(p-T2)/(1-T2)):0,46,14,.8);
made3(active?clamp((p-.88)/.12,0,1):0,464,158,112,t,reduce)}

/* ==== 伐木：御剑斩树 ====
   人掐剑诀，飞剑绕树盘旋，一剑深过一剑；断口裂开后上半截从断口倒下，砸地扬尘，化成木料 */
const TRX=452,CUTH=22;/* 树的位置、断口离地多高 */
let crW=null;
/* 树的样子按名字分：竹、雷击木、松，其余阔叶（带花的加花，神木更大）；返回 [图, 树干半宽] */
function woodTree(o,col){const n=(ITEMS[o]||{}).n||'',lt=mixC(hex3(col),'#ffffff',.28),dk=mixC(hex3(col),'#10201c',.38);
if(/竹/.test(n)){const lf=(x,y,d,k=1)=>[0,28,-26].map(r=>`<path d="M0 0q9 -5 ${19*k} 1q-10 5 -${19*k} -1z" fill="${r?'#5fae6a':'#7fcf86'}" transform="translate(${x} ${y}) scale(${d} 1) rotate(${r+12})"/>`).join('');
return [[[-14,112,-1],[1,126,1],[15,104,1]].map(([x,h,d])=>`<path d="M${x} 0V-${h}" stroke="${dk}" stroke-width="7.5"/><path d="M${x-1.4} 0V-${h}" stroke="${col}" stroke-width="4.4"/>${Array.from({length:Math.floor(h/21)},(_,i)=>`<path d="M${x-4.4} -${18+i*21}h8.8" stroke="${lt}" stroke-width="2"/>`).join('')}${lf(x,-h+2,d)}${lf(x,-h+24,-d,.9)}${lf(x,-h+44,d,.8)}`).join(''),19]}
const wd=mixC('#7a5232',hex3(col),.18),wk=mixC(wd,'#160e0a',.4);
if(/雷击/.test(n))return [`<path d="M-15 0Q-9 -6 -9 -20L-7 -78 -2 -96 2 -80 7 -90 9 -20Q9 -6 15 0z" fill="#3a2c28"/><path d="M-6 -56L-30 -80M-24 -74l-3 -16M7 -48L31 -70M25 -65l12 1" stroke="#3a2c28" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-2 -92L3 -70 -3 -58 3 -40 -1 -28" stroke="#ff8a4a" stroke-width="2" fill="none"/><path d="M-26 -92l5 8 -4 2 6 9M30 -80l-4 7 4 1 -5 9" stroke="#bfe0ff" stroke-width="1.8" fill="none"/>`,10];
const big=/建木|扶桑|不死|万年|菩提/.test(n),w=big?13:9.5,k=big?1.16:1,trunk=`<path d="M${-w-7} 0Q${-w} -5 ${-w} -18L${-w+3} -78H${w-3}L${w} -18Q${w} -5 ${w+7} 0z" fill="${wd}"/><path d="M${w-4.5} -4L${w-6} -74H${w-3}L${w} -18Q${w} -6 ${w+4} -1z" fill="${wk}"/><path d="M-3 -10v-16M2 -34v-15M-4 -50v-12" stroke="${wk}" stroke-width="1.6" stroke-linecap="round"/>`;
if(/松/.test(n))return [trunk+[[-40,40,34],[-66,32,30],[-90,23,28]].map(([y,r,h])=>`<path d="M${-r} ${y}Q${-r*.4} ${y-h*.45} 0 ${y-h-6}Q${r*.4} ${y-h*.45} ${r} ${y}Q${r*.5} ${y+7} 0 ${y+4}Q${-r*.5} ${y+7} ${-r} ${y}z" fill="${dk}"/><path d="M${-r*.86} ${y-2}Q${-r*.36} ${y-h*.45} -1 ${y-h-3}L${r*.2} ${y-5}Q${-r*.3} ${y+2} ${-r*.86} ${y-2}z" fill="${col}"/>`).join(''),w];
const B=[[-25,-70,19],[25,-72,20],[0,-66,20],[-14,-92,22],[15,-93,22],[0,-106,18]].map(b=>b.map((v,i)=>i===1?-62+(v+62)*k:v*k)),dot=/桃|凤|枫|扶桑|檀|梧桐/.test(n);
return [`${trunk}<path d="M-2 -52L-18 -70M3 -48L19 -68" stroke="${wd}" stroke-width="5" stroke-linecap="round"/>${big?`<circle cy="-86" r="54" fill="${col}" opacity=".16"/>`:''}${B.map(([x,y,r])=>`<circle cx="${x}" cy="${y+3}" r="${r}" fill="${dk}"/>`).join('')}${B.map(([x,y,r])=>`<circle cx="${x-2}" cy="${y-2}" r="${r*.84}" fill="${col}"/>`).join('')}${B.map(([x,y,r])=>`<path d="M${x-r*.62} ${y-r*.15}q${r*.12} -${r*.55} ${r*.68} -${r*.55}" stroke="${lt}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>`).join('')}${dot?[[-28,-74],[-12,-98],[9,-84],[26,-78],[2,-112],[20,-100],[-4,-68]].map(([x,y])=>`<circle cx="${x*k}" cy="${-62+(y+62)*k}" r="2.8" fill="${mixC(lt,'#ffffff',.4)}"/>`).join(''):''}`,w]}
/* 飞剑：剑尖朝右，中心在原点 */
const FLYSW=c=>`<path d="M-30 0H24" stroke="${c}" stroke-width="11" stroke-linecap="round" opacity=".22"/><path d="M-9 -3.2H21L31 0 21 3.2H-9z" fill="#eef5f8"/><path d="M-9 0H29L21 3.2H-9z" fill="${mixC(hex3(c),'#c8d4dc',.45)}"/><path d="M-11 -6.5h3.4v13h-3.4z" fill="${c}"/><path d="M-22 -1.8h11v3.6h-11z" fill="#5a3a22"/><circle cx="-23" r="2.6" fill="${c}"/>`;
/* 落叶、碎屑：先溅开，再晃着落 */
function leaves(x,y,w,h,c,n){const o=Array.from({length:n},()=>[x+rf(-w,w),y+rf(-h,h),rf(-26,26),rf(2,5),rf(0,6)]);anim(1250,o.map((q,i)=>`<path d="M-4.5 0Q0 -4 4.5 0 0 4 -4.5 0z" fill="${c[i%c.length]}"/>`).join(''),(f,g)=>o.forEach(([a,b,v,s,r],i)=>{const e=1-(1-f)*(1-f),Y=Math.min(182,b-10*Math.sin(Math.PI*Math.min(1,f*2.2))+88*f*f+8*f);tr(g.children[i],a+v*e+Math.sin(f*6+r)*5,Y,Math.sin(f*7+r)*70);g.children[i].setAttribute('opacity',(f>.75?(1-f)*4:1).toFixed(2))}))}
function woodSvg(){const a=actOf('wood'),o=outItem('wood'),col=outCol('wood'),c=TOOLC[S.tools.wood||0],[art,w]=woodTree(o,col),d=a?dur(a):3;
crW={w,drop:/竹|雷击/.test((ITEMS[o]||{}).n||'')?16:0,n:d>4.8?4:hitsOf(a),lf:/竹/.test((ITEMS[o]||{}).n||'')?['#5fae6a','#7fcf86']:[hex3(col),mixC(hex3(col),'#ffffff',.3),mixC(hex3(col),'#10201c',.25)]};
const chip=mixC('#f0d6a0',hex3(col),.15),ring=/竹/.test((ITEMS[o]||{}).n||'')?[-14,1,15].map(x=>`<ellipse cx="${x}" cy="-${CUTH}" rx="4" ry="1.8" fill="${chip}"/>`).join(''):`<ellipse cy="-${CUTH}" rx="${w}" ry="3.4" fill="${chip}"/><ellipse cy="-${CUTH}" rx="${w*.5}" ry="1.6" fill="none" stroke="#a87a48" stroke-width="1"/>`;crW.chip=chip;
const sw=id=>`<g id="${id}" opacity="0">${FLYSW(c)}</g>`;
return `${scenery()}${softDefs(col)}<defs><clipPath id="crup"><rect x="-90" y="-190" width="180" height="${190-CUTH}"/></clipPath><clipPath id="crdn"><rect x="-90" y="-${CUTH}" width="180" height="${CUTH+8}"/></clipPath></defs>
<ellipse cx="${TRX}" cy="178" rx="${w+24}" ry="5" fill="#000" opacity=".22"/>${sw('crsb')}
<g id="tgt"><g id="crstp"><g clip-path="url(#crdn)">${art}</g><g id="crcut" opacity="0">${ring}</g></g><g id="crtop"><g clip-path="url(#crup)">${art}</g></g><path id="crnot" fill="${chip}"/></g>
<path id="crsl" fill="#f4fbff" opacity="0"/>
<g id="hero" transform="translate(326 176)">${hero('tool')}${toolArm(look(),`<circle cx="9" r="8" fill="${c}" opacity=".3" id="crjue"/><path d="M2 -1.6H11.5M2 1.2H11" stroke="#f1c9a5" stroke-width="2.3" stroke-linecap="round"/>`,-24)}</g>
<path id="crtl" stroke="${mixC(hex3(c),'#ffffff',.55)}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0"/>${sw('crsf')}
<g id="crray">${rays('crr',col)}</g><g id="crout" opacity="0">${itemIn(o,34)}</g><g id="fx"></g>`}
/* 一剑的走向：身前蓄势、直斩过树、从树后绕回身前。k 是第几剑，进出的高低各不同 */
const SWH=[380,106],bez=(P,f)=>{const g=1-f;return[0,1].map(i=>g*g*g*P[0][i]+3*g*g*f*P[1][i]+3*g*f*f*P[2][i]+f*f*f*P[3][i])};
function swordAt(ph,k){const s=k%2?-1:1,cy=176-CUTH,A=[370,cy-32+s*8],E=[524,cy+s*7-4];
if(ph<.4){const f=ease(ph/.4);return[SWH[0]+(A[0]-SWH[0])*f,SWH[1]+(A[1]-SWH[1])*f,0]}
if(ph<.56){const f=(ph-.4)/.16,e=f*f*(1.6-.6*f);return[...bez([A,[400,cy-4-s*5],[470,cy-s*1],E],e),0]}
const f=ease((ph-.56)/.44);return[...bez([E,[590,cy-26],[470,42],SWH],f),1]}
function woodFrame(now,t,p,active,reduce){const F=crW;if(!F)return;
const T0=.05,T1=.66,T2=.8,HITP=.5,cy=176-CUTH;let sx=SWH[0]+Math.sin(t*1.3)*2,sy=SWH[1]+Math.sin(t*2)*3,sa=-14,back=0,done=0,shake=0,lean=0,sl=0,k=0,trail='';
if(active&&!reduce&&p>=T0&&p<T1){const u=(p-T0)/(T1-T0),[ph,dn]=beats(u,F.n,HITP,i=>{leaves(TRX,96,34,24,F.lf,5+i*2);leaves(TRX,cy,8,3,[F.chip],5);sparks(TRX,cy,'#fff6d8',4)});done=dn;k=Math.min(F.n-1,Math.floor(u*F.n));
const q=swordAt(ph,k),q2=swordAt(Math.min(.999,ph+.012),k),q0=swordAt(Math.max(0,ph-.05),k);sx=q[0];sy=q[1];back=q[2]&&sx>TRX-30;
const dir=Math.atan2(q2[1]-q[1],q2[0]-q[0])*57.3;sa=ph<.4?-14+(8+14)*ease(ph/.4):ph<.56?dir:dir;if(ph>.86){let d=((-14-dir)%360+540)%360-180;sa=dir+d*ease((ph-.86)/.14)}
if(ph>.42&&ph<.98&&!(ph>.86))trail=`M${q0[0].toFixed(1)} ${q0[1].toFixed(1)}L${sx.toFixed(1)} ${sy.toFixed(1)}`;
if(ph>=HITP){const f=(ph-HITP)/(1-HITP);shake=Math.sin(f*22)*3.2*Math.exp(-f*5);sl=clamp(1-f*2.4,0,1);lean=5*(1-ease(f*1.6))}else lean=ph>.36?-2+7*ease((ph-.36)/.14):-2*ease(ph/.36)}
else if(active){if(p<T0&&p<crP)crHit=-1;if(p>=T1){done=F.n;if(reduce)crHit=9}crP=p}
if(active&&reduce&&p<T1)done=Math.floor(p/T1*F.n);
/* 人：剑诀随剑势前指 */
setHold(-24+lean*2.2+(active?0:Math.sin(t*1.5)*2));setA('hero','transform',`translate(326 176) rotate(${lean.toFixed(2)})`);setA('crjue','opacity',(active?.35+.25*Math.sin(t*8):.15).toFixed(2));
/* 剑：绕到树后时画在树的后面 */
for(const [id,on] of [['crsf',!back],['crsb',back]]){setA(id,'transform',`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${sa.toFixed(1)})`);setA(id,'opacity',on?1:0)}
setA('crtl','d',trail);setA('crtl','opacity',trail&&!back?.6:0);
if(sl){const s=k%2?-1:1,h=8*sl;setA('crsl','d',`M${TRX-58} ${cy-s*7}Q${TRX} ${cy-h-2} ${TRX+62} ${cy+s*6-4}Q${TRX} ${cy+h-1} ${TRX-58} ${cy-s*7}z`)}setA('crsl','opacity',(sl*.9).toFixed(2));
/* 断口：一剑比一剑深 */
const cut=done/F.n,fall=active&&p>=T1?clamp((p-T1)/(T2-T1),0,1):0,W=F.w+1;
setA('crnot','d',cut&&!fall?`M${-W} ${-CUTH-3.4}L${(-W+2*W*cut).toFixed(1)} ${-CUTH}L${-W} ${-CUTH+2.6}z`:'');setA('crcut','opacity',fall?1:0);
/* 倒下：越倒越快，砸地弹一下 */
let an=0;if(fall){const hit=.72;an=fall<hit?84*Math.pow(fall/hit,2.6):84-7*Math.sin((fall-hit)/(1-hit)*Math.PI)*(1-(fall-hit)/(1-hit)*.5);if(fall>=hit&&crHit!==9){crHit=9;if(!reduce){for(const x of [500,532,562])smoke(x,178,'url(#crpd)',4,.75);leaves(540,150,38,14,F.lf,14);const st=document.getElementById('stage');if(st){st.style.transform='translate(0,2px)';setTimeout(()=>st.style.transform='',90)}}}}
const grow=active&&p<T0?ease(p/T0):1,gone=active?ease((p-.85)/.07):0,sway=reduce?0:Math.sin(t*1.1)*.5;
setA('tgt','transform',`translate(${TRX} 176) scale(${(.8+.2*grow).toFixed(3)})`);setA('tgt','opacity',grow.toFixed(2));
setA('crtop','transform',`translate(${(fall?F.w*fall*.5:0).toFixed(1)} ${(F.drop*(an/84)**2).toFixed(1)}) rotate(${(an+(fall?0:shake+sway)).toFixed(2)} ${fall?F.w:0} ${-CUTH})`);setA('crtop','opacity',(1-gone).toFixed(2));
made3(active?clamp((p-.86)/.12,0,1):0,520,164,120,t,reduce)}
