/* ===================== 舞台动画 =====================
   规则：天地页（斩妖、秘境、宗门、洞府）点进去就切换舞台；其余页面舞台跟着「正在做的事」走。 */
const RM=matchMedia('(prefers-reduced-motion: reduce)');
/* 人物外观跟着装备走：法衣决定衣色与纹饰，兵器决定手中/背上的兵刃，品质与本命带光 */
function look(){const w=eqG('weapon'),a=eqG('armor'),wb=w&&GEAR[w.b],ab=a&&GEAR[a.b],hd=eqG('head'),bk=eqG('back'),sc=typeof curSect==='function'&&inSect()?curSect().c:'#2f8f7a';
const yb=SLOTS.some(sl=>{const g=eqG(sl);return g&&GEAR[g.b].yb});
return {hc:hd?GEAR[hd.b].c:'',hq:hd?hd.q:0,cape:bk?GEAR[bk.b].c:'',yb,sect:sc,robe:ab?ab.c:'#e8f1f4',trim:S.demon?'#b3261e':ab?(a.q>=2?QC[a.q]:sc):sc,atier:ab?ab.tier:0,akey:a?a.b:'',
wkey:w?w.b:'',wc:wb?wb.c:'',wq:w?w.q:0,wtier:wb?wb.tier:0,bm:false,wt:w?wtOf(w):'',banner:w&&w.b==='hunfan'}}
/* 发冠：没戴就是一根金簪；戴了换成冠，品质高的带光 */
function crownSvg(L,y){if(!L.hc)return `<path d="M-7 ${y}h14" stroke="#f2b632" stroke-width="2"/>`;return `${L.hq>=2?`<path d="M-8 ${y+2}l2-8 3 4 3-7 3 7 3-4 2 8z" fill="none" stroke="${QC[L.hq]}" stroke-width="3" opacity=".4"/>`:''}<path d="M-8 ${y+2}l2-8 3 4 3-7 3 7 3-4 2 8z" fill="${L.hc}" stroke="#0005" stroke-width=".6"/>`}
/* 披风：画在身后 */
function capeSvg(L,top,w=18){return L.cape?`<path d="M-9 ${top+3}Q-${w+2} ${top/2}-${w+3} 0H${w+3}Q${w+2} ${top/2} 9 ${top+3}z" fill="${L.cape}"/><path d="M-9 ${top+3}Q-${w+2} ${top/2}-${w+3} 0" stroke="#0003" stroke-width="2" fill="none"/>`:''}
/* 穿着妖宝：一圈橙色妖气 */
const ybAura=(L,cy)=>L.yb?`<ellipse class="yba" cx="0" cy="${cy}" rx="22" ry="34" fill="none" stroke="#ff9a3a" stroke-width="2" opacity=".5" stroke-dasharray="4 6"/>`:'';
function robeExtra(L,top){let h='';if(L.atier>=2)h+=`<path d="M-15 ${top+4}h-6l3 8h5zM15 ${top+4}h6l-3 8h-5z" fill="${L.trim}"/>`;
if(L.akey==='xingyi')h+=[[-6,top+14],[5,top+24],[-3,top+34],[7,top+40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#ffe07a"/>`).join('');
if(L.akey==='bingcan')h+=`<path d="M-12 ${top+44}h24" stroke="#bfe8ff" stroke-width="2" opacity=".8"/>`;return h}
/* 兵刃：held=手持（战斗）；否则背在身后 */
function weaponSvg(L,held){if(!L.wkey)return held?`<circle cx="8" cy="0" r="5" fill="#f1c9a5"/>`:'';
const len=34+L.wtier*7,glow=L.wq>=2?`<path d="M6 0H${len}" stroke="${QC[L.wq]}" stroke-width="9" stroke-linecap="round" opacity=".35"/>`:'',bm=L.bm?`<path class="bm" d="M6 0H${len}" stroke="#f2b632" stroke-width="13" stroke-linecap="round" opacity=".25"/>`:'';
const body=L.banner?`<path d="M0 0H${len+6}" stroke="#4a2a1a" stroke-width="4"/><path d="M${len-14} 0l18 2v26l-9-6-9 6z" fill="${L.wc}" transform="rotate(90 ${len-14} 0) translate(0 -10)"/><circle cx="${len+6}" cy="0" r="4" fill="#e2483a"/>`
:`${bm}${glow}<path d="M10 -2.5H${len}l6 2.5-6 2.5H10z" fill="${L.wc}" stroke="#fff6" stroke-width=".8"/><path d="M10 -6v12" stroke="#c9a640" stroke-width="3"/><path d="M0 0H10" stroke="#6a4a2a" stroke-width="5"/>`;
return held?body:`<g transform="translate(-10 -50) rotate(62) scale(.8)">${body}</g>`}
/* 品阶灵光（v0.109.0）：看当前境界那次突破的档位，第二档青色光轮，第三档金色光轮加上浮光尘；玉简可关 */
const glowT=()=>S.meta.noGlow?0:Math.max(0,jieCurT());
/* 圆满：前四个境界的层都攒在身上会乱，改成一整幅构图（fullBack）：身后一轮大法轮、脚下莲台、轮顶道果与三花；法相、旧气场、呼吸圈、天穹大圆让位 */
const fxFull=()=>!S.meta.noGlow&&S.bt>=4&&jieT(4)!=null;
function jieGlow(cy=-44){const t=glowT();if(!t)return '';const c=t===2?'#ffc83a':'#4fdce8',full=fxFull()&&cy===-44;
return `${full?'':`<g class="jg jgl"><circle cx="0" cy="${cy}" r="42" fill="${c}" opacity="${t===2?.26:.2}"/><circle cx="0" cy="${cy}" r="42" fill="none" stroke="${c}" stroke-width="${t===2?3:2}" opacity=".9"/></g>`}${t===2?`<g fill="#ffe08a">${[[-34,0],[-20,1.7],[24,.9],[38,2.5],[-44,3.1]].map(([x,d])=>`<circle class="jgm" cx="${x}" cy="-4" r="2" style="animation-delay:-${d}s"/>`).join('')}</g>`:''}`}
/* 境界异象（v0.109.0）：每个境界一种，样子按品阶分三档（灰白 / 青 / 金）。跟灵光共用玉简里的开关。
   炼气灵气缠身、筑基道台、金丹丹田金丹、元婴头顶元婴、化神身后法相、圆满头顶道果与三花 */
const JC=['#d5dee0','#4fdce8','#ffc83a'];
const spin=(h,rev,s)=>`<g class="jsp${rev?' rv':''}"${s?` style="animation-duration:${s}s"`:''}>${h}</g>`;
const jrays=(r0,r1,n,c,w=1.4)=>Array.from({length:n},(_,i)=>{const a=i/n*6.2832,x=Math.cos(a),y=Math.sin(a);return `<path d="M${(x*r0).toFixed(1)} ${(y*r0).toFixed(1)}L${(x*r1).toFixed(1)} ${(y*r1).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`}).join('');
const bloom=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${[-60,-30,0,30,60].map(a=>`<path d="M0 3q-5-7 0-14q5 7 0 14z" fill="${c}" opacity="${a?.75:1}" transform="rotate(${a})"/>`).join('')}</g>`;
/* 圆满法轮：轮上四颗珠是前四次突破，颜色看各自的档位，轮顶的道果是第五次。斩妖时整体缩小，让开头顶血条 */
function fullBack(){const t=jieT(4),c=JC[t],rim=70,cy=-52,bead=(i,a)=>{const k=jieT(i)||0,x=(Math.sin(a)*rim).toFixed(1),y=(cy-Math.cos(a)*rim).toFixed(1);return `<circle cx="${x}" cy="${y}" r="9" fill="${JC[k]}" opacity=".3"/><circle cx="${x}" cy="${y}" r="5" fill="${JC[k]}" stroke="#1a1408" stroke-width="1"/><circle cx="${x-1.4}" cy="${y-1.6}" r="1.4" fill="#fff"/>`};
return `<g transform="scale(${stScene==='combat'?.7:1})"><g class="${t?'jgl':''}"><circle cx="0" cy="${cy}" r="${rim}" fill="${c}" opacity="${[.05,.1,.13][t]}"/><circle cx="0" cy="${cy}" r="${rim}" fill="none" stroke="${c}" stroke-width="${[1.6,2.4,3.2][t]}" opacity="${t?.9:.6}"/>${t?`<circle cx="0" cy="${cy}" r="${rim-8}" fill="none" stroke="${c}" stroke-width="1.2" opacity=".6"/><g transform="translate(0 ${cy})" opacity=".75">${spin(`<circle r="${rim-4}" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="2 9"/>`,0,50)}</g>`:''}${t===2?`<clipPath id="fullcl"><path d="M-100 -160H100V4H-100z"/></clipPath><g clip-path="url(#fullcl)"><g transform="translate(0 ${cy})" opacity=".8">${spin(jrays(rim+6,rim+17,28,c,2.6),1,70)}</g></g>`:''}</g>${bead(1,-.72)}${bead(2,.72)}${bead(0,-1.3)}${bead(3,1.3)}<g transform="scale(1.25)"><ellipse cx="0" cy="7" rx="50" ry="8" fill="${['#6d777a','#1f6f78','#8a6414'][t]}"/><ellipse cx="0" cy="2" rx="50" ry="9" fill="${['#8b979a','#2c98a3','#c8952a'][t]}"/>${t?[-44,-30,-15,0,15,30,44].map(x=>`<path d="M${x-8} 7q8 -15 16 0q-8 9 -16 0z" fill="${['','#7fe6ee','#ffd96a'][t]}" stroke="${['','#1f6f78','#a8781a'][t]}" stroke-width=".7"/>`).join(''):''}</g></g>`}
function jieBack(){if(S.meta.noGlow)return '';const b=S.bt;
if(b===0)return `<g fill="none" stroke="#8ff0cf" stroke-width="2.6" stroke-linecap="round">${[['M-34 -4q-14-18 4-34t-2-34',0],['M34 0q14-20-4-36t4-30',1.5],['M-22 2q-24-8-20-26',2.6],['M20 4q26-10 18-30',.8],['M-8 -78q-18-14-4-34',3.4],['M10 -80q18-16 2-38',2]].map(([d,s])=>`<path class="jqi" d="${d}" style="animation-delay:-${s}s"/>`).join('')}</g>`;
if(b===1){const t=jieT(0)||0,c=JC[t];return `${t===2?`<path class="jg" d="M-40 0L-54 -190H54L40 0z" fill="${c}" opacity=".17"/>`:''}<ellipse cx="0" cy="7" rx="50" ry="10" fill="${['#6d777a','#1f6f78','#8a6414'][t]}"/><ellipse cx="0" cy="2" rx="50" ry="10" fill="${['#8b979a','#2c98a3','#c8952a'][t]}"/><ellipse class="${t?'jda':''}" cx="0" cy="2" rx="40" ry="7" fill="none" stroke="${['#c3ccce','#c9fbff','#fff3c4'][t]}" stroke-width="1.6" stroke-dasharray="${t?'7 5':'none'}"/>${t===2?[-44,-30,-15,0,15,30,44].map(x=>`<path d="M${x-7} 6q7 -13 14 0q-7 8 -14 0z" fill="#ffd96a" stroke="#a8781a" stroke-width=".7"/>`).join(''):''}`}
if(fxFull())return fullBack();
if(b>=4){const t=jieT(3)||0,c=JC[t],o=[.13,.24,.32][t];return `${t?`<g transform="translate(0 -112)" opacity="${t===2?.6:.4}">${spin(`<circle r="50" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="10 6"/>${t===2?jrays(56,70,16,c,2.4):''}`,0,30)}</g>`:''}<g class="${t?'jfl':''}"><g transform="scale(2.35)" fill="${c}" opacity="${o}"><path d="M-30 0c6-10 14-13 14-20c0-14 6-22 16-22s16 8 16 22c0 7 8 10 14 20z"/><circle cx="0" cy="-49" r="8.5"/><circle cx="0" cy="-60" r="3.6"/></g></g>`}
return ''}
/* 画在角色身前或头顶；bare=头顶有东西（举石炼体），不画头顶的 */
function jieFront(bare){if(S.meta.noGlow)return '';const b=S.bt;
if(b===2){const t=jieT(1)||0,c=['#e8d9a0','#7ff0fa','#ffd24a'][t],orb=(a,rev)=>`<g transform="translate(0 -26) rotate(${a}) scale(1 .34)">${spin(`<circle r="33" fill="none" stroke="${c}" stroke-width="1.6" opacity=".7"/><circle cx="33" r="4" fill="${c}"/>`,rev,6)}</g>`;
return `${t?`<circle class="jg" cx="0" cy="-26" r="${t===2?17:12}" fill="${c}" opacity=".4"/>`:''}${t===2?`<g transform="translate(0 -26)" opacity=".85">${spin(jrays(9,16,9,c,1.8),0,14)}</g>`:''}<circle cx="0" cy="-26" r="${[4,5.5,7][t]}" fill="${c}"/><circle cx="-1.5" cy="-28" r="${1+t*.5}" fill="#fff"/>${t?orb(-18):''}${t===2?orb(18,1):''}`}
if(bare)return '';
if(b===3){const t=jieT(2)||0,c=['#cfd8e6','#8ff2fa','#ffd86a'][t];
return `<g transform="translate(0 -86)"><g class="jfl">${t?`<circle cy="-12" r="${t===2?22:18}" fill="${c}" opacity=".22"/><circle cy="-12" r="${t===2?22:18}" fill="none" stroke="${c}" stroke-width="1.4" opacity=".9"/>`:''}${t===2?`<g transform="translate(0 -12)" opacity=".8">${spin(jrays(25,31,12,c),0,16)}</g>`:''}<g opacity="${[.65,.9,1][t]}"><path d="M-13 1c2-5 7-6 13-6s11 1 13 6z" fill="${c}"/><path d="M-7 -2c0-10 3-14 7-14s7 4 7 14z" fill="${c}"/><circle cy="-20" r="6" fill="#fff6e6"/><circle cy="-27" r="2" fill="${c}"/><path d="M-3 -20q1 1 2 0M1 -20q1 1 2 0" stroke="#5a4a3a" stroke-width=".8" fill="none"/></g>${t===2?bloom(-10,5,'#ffb8c8',.8)+bloom(10,5,'#ffb8c8',.8)+bloom(0,6,'#ffd0da',.9):''}</g></g>`}
const y=jieT(4);if(b>=4&&y!=null){const c=['#cfd8d2','#6fe8f0','#ffcf4a'][y];
return `<g transform="${stScene==='combat'?'translate(0 -85) scale(.7)':'translate(0 -122)'}"><g class="jfl">${y?`<circle r="${y===2?17:13}" fill="${c}" opacity=".35"/>`:''}<path d="M0 -8c8 0 9 6 8 9s-4 7-8 7-7-4-8-7 0-9 8-9z" fill="${c}"/><path d="M0 -8q1-5 6-6q-1 5-6 6z" fill="#7fcf7a"/><circle cx="-3" cy="-2" r="1.8" fill="#fff" opacity=".9"/>${y?bloom(-26,7,y===2?'#fff0b0':c,1)+bloom(26,7,y===2?'#fff0b0':c,1):''}${y===2?bloom(0,-14,'#fff0b0',1.1):''}</g></g>`}
return ''}
/* 天上的异象：第二、三档才有。筑基灵气冲霄、金丹丹霞绕月、元婴流星、化神法轮当空、圆满天花飘落 */
function jieSky(){const t=glowT(),i=jieCur();if(!t)return '';const c=JC[t],n=t===2;
if(i===0)return `<g stroke="${c}" stroke-linecap="round">${(n?[40,96,150,210,430,486,540,600]:[70,170,470,570]).map((x,k)=>`<path class="jqi" d="M${x} 176V${n?30+k%3*18:80+k%2*20}" stroke-width="${n?4:3}" style="animation-delay:-${k*.7}s"/>`).join('')}</g>`;
if(i===1)return `<g class="jg" fill="none" stroke="${c}">${(n?[32,46,62,80]:[34,50]).map((r,k)=>`<circle cx="560" cy="48" r="${r}" stroke-width="${n?4-k*.7:2.5}" opacity="${.75-k*.14}"/>`).join('')}</g>`;
if(i===2)return `<g stroke="${c}" stroke-width="${n?3:2}" stroke-linecap="round">${(n?[[120,20],[260,50],[420,14],[520,60],[600,24]]:[[180,26],[470,40]]).map(([x,y],k)=>`<path class="jms" d="M${x} ${y}l34 -15" style="animation-delay:-${(k*1.3).toFixed(1)}s"/>`).join('')}</g>`;
if(i===3)return `<g transform="translate(320 84)" opacity="${n?.55:.4}">${spin(`<circle r="112" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="26 9"/>${jrays(118,n?138:128,n?24:12,c,2.5)}`,0,60)}${n?spin(`<circle r="150" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="6 14"/>`,1,80):''}</g>`;
const cloud=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${f?-k:k} ${k})"><path class="jfl" style="animation-delay:-${x%5}s" d="M-40 10h74c14 0 15-17 2-18c-1-14-22-16-26-3c-8-11-24-5-20 6c-9-3-14 3-11 8c-8-1-15 2-19 7z"/></g>`;
return `<g fill="${c}" fill-opacity="${n?.2:.12}" stroke="${c}" stroke-opacity="${n?.75:.5}" stroke-width="1.8" stroke-linejoin="round">${n?cloud(196,104,.95)+cloud(444,104,.95,1)+cloud(130,60,.6)+cloud(492,58,.6,1):cloud(196,104,.8)+cloud(444,104,.8,1)}</g><g fill="${n?'#ffd76a':'#8ff2fa'}">${Array.from({length:n?14:7},(_,k)=>`<g transform="translate(${(n?24:50)+k*(n?45:90)} ${(k*47)%80+10})"><path class="jpt" d="M0 0q5-6 10 0q-5 6-10 0z" style="animation-delay:-${(k*1.1)%7}s"/></g>`).join('')}</g>`}
/* plain=残影，只画人不带异象 */
function hero(held,bare,plain){const L=look();return `${plain?'':jieBack()+jieGlow()}${ybAura(L,-36)}${capeSvg(L,-46)}${held?'':weaponSvg(L,false)}<path d="M-14 0l4-46h20l4 46z" fill="${L.robe}"/><path d="M-2 -46l-3 46M2 -46l3 46" stroke="${L.trim}" stroke-width="3"/>${robeExtra(L,-46)}<circle cx="0" cy="-58" r="11" fill="#f1c9a5"/><path d="M-11 -58c0-15 22-15 22 0-4-6-18-6-22 0z" fill="#1d1d24"/><circle cx="0" cy="-72" r="5" fill="#1d1d24"/>${crownSvg(L,-73)}<circle cx="4" cy="-58" r="1.4" fill="#222"/>${plain?'':jieFront(bare)}`}
function crouch(){const L=look();return `${capeSvg(L,-32,16)}<path d="M-16 0c0-10 4-30 14-32h12c8 4 10 22 8 32z" fill="${L.robe}"/><path d="M0 -32l-2 32" stroke="${L.trim}" stroke-width="3"/><circle cx="6" cy="-42" r="11" fill="#f1c9a5"/><path d="M-5 -42c0-15 22-15 22 0-4-6-18-6-22 0z" fill="#1d1d24"/><circle cx="6" cy="-56" r="5" fill="#1d1d24"/><g transform="translate(6 0)">${crownSvg(L,-57)}</g><circle cx="10" cy="-42" r="1.4" fill="#222"/>`}
const SITTER=c=>{const L=look(),t=L.akey?L.trim:c;return `${aura()}${jieBack()}${jieGlow()}${ybAura(L,-30)}${capeSvg(L,-42,20)}${weaponSvg(L,false).replace('translate(-10 -50)','translate(-14 -44)')}<path d="M-30 0c6-10 18-14 30-14s24 4 30 14z" fill="${L.akey?L.robe:'#d6e6ea'}" opacity="${L.akey?.85:1}"/><path d="M-20 -4c0-24 9-38 20-38s20 14 20 38z" fill="${L.robe}"/><path d="M0 -42l-6 36M0 -42l6 36" stroke="${t}" stroke-width="3"/>${robeExtra(L,-42)}<circle cx="0" cy="-52" r="11" fill="#f1c9a5"/><path d="M-11 -52c0-15 22-15 22 0-4-6-18-6-22 0z" fill="#1d1d24"/><circle cx="0" cy="-66" r="5" fill="#1d1d24"/>${crownSvg(L,-67)}<path d="M-5 -51q2 2 4 0M1 -51q2 2 4 0" stroke="#222" stroke-width="1.3" fill="none"/>${jieFront()}`};
const MINI=c=>`<path d="M-7 0l2-22h10l2 22z" fill="${c}"/><circle cx="0" cy="-28" r="6" fill="#f1c9a5"/><path d="M-6 -29c0-8 12-8 12 0z" fill="#1d1d24"/>`;
const ELHEX={金:'#ffe07a',木:'#7fcf7a',水:'#9cc8ff',火:'#ff8a3a',土:'#d9b07a',魂:'#c890ff'};
const MAPBG=[['#0e2b2c','#17423f'],['#2a1a22','#4a2a30'],['#2a1010','#4f1d14'],['#0c1e2e','#1d3d58'],['#120a22','#2a1648']];
const DGBG={luoxia:['#3a1e2a','#7a3a3a','#f2a06a'],wangu:['#161b19','#2e3a33','#c8d0c0'],fentian:['#2a0e0a','#5a1a10','#ff6a2a'],hanyuan:['#0c1e2e','#1f4a66','#bfe8ff'],tianwai:['#0e0820','#2a1648','#c890ff'],zudi:['#0f2a26','#1f5a4a','#7fe0c0'],xuehe:['#1c0406','#4a0c10','#e2483a']};
const TIANDI=['combat','dg','sect','dong'];
let stYs='train',stKey='',stScene='',stTrib=null,strikeIdx=-1,lastP=0,dgI=-1,stForge={};
const FUCH={fu_huo:'火',fu_lei:'雷',fu_wl:'敕',fu_jin:'金',fu_xw:'玄',fu_xing:'行',fu_ling:'灵',fu_hufa:'护',fu_yushou:'御',fu_pojin:'破'};
const NS='http://www.w3.org/2000/svg';let ANIMS=[];

/* ---- 背景：天空、远山；宗主有自家山门 ---- */
function sectGate(){const t=S.meta.town;if(!(t&&S.sect.own))return '';
return `<g transform="translate(470 92)" opacity=".85"><path d="M-46 14h92l-10-10h-72z" fill="#0b1f20"/><rect x="-36" y="14" width="72" height="26" fill="#123130"/><path d="M-30 -6h60l-8-10h-44z" fill="#0b1f20"/><rect x="-22" y="-6" width="44" height="20" fill="#123130"/><path d="M-14 -24h28l-14-12z" fill="#0b1f20"/><path d="M60 40v-50" stroke="#0b1f20" stroke-width="3"/><path id="ban" d="M60 -10h22l-4 8 4 8h-22z" fill="#2f8f7a"/></g>`}
/* 境界背景：炼气青山竹林、筑基云海、金丹霞光、元婴星河、化神金色天穹 */
const REALMSKY=[['#0e2b2c','#17423f','#f6efd2'],['#123a4a','#1d4f5c','#eaf6ff'],['#3a1e2a','#5a2a30','#ffb070'],['#070d22','#121c3a','#cfe0ff'],['#3a2a10','#4a3818','#fff0b0']];
function realmLayer(){const b=Math.min(S.bt,4);
if(b===0)return `<g opacity=".55" fill="#0f3230">${Array.from({length:9},(_,i)=>{const x=20+i*72+(i%2)*20;return `<path d="M${x} 176V${96+(i*37)%40}" stroke="#1f5a48" stroke-width="3"/><path d="M${x} ${110+(i*37)%40}l-12 -6M${x} ${124+(i*29)%30}l12 -6" stroke="#2f7a5a" stroke-width="2"/>`}).join('')}</g>`;
if(b===1)return `<g fill="#eaf6ff" opacity=".22"><ellipse cx="120" cy="150" rx="170" ry="18"/><ellipse cx="460" cy="140" rx="200" ry="20"/><ellipse cx="300" cy="164" rx="260" ry="14"/></g><g fill="#eaf6ff" opacity=".12"><ellipse cx="200" cy="100" rx="90" ry="10"><animate attributeName="cx" values="200;240;200" dur="18s" repeatCount="indefinite"/></ellipse></g>`;
if(b===2)return `<g opacity=".35">${Array.from({length:7},(_,i)=>`<path d="M560 48L${i*100-20} 220" stroke="#ffb070" stroke-width="${6-i%3*2}" opacity=".5"/>`).join('')}</g><path d="M0 120q160-30 320-10t320-20" stroke="#ff7a8a" stroke-width="16" fill="none" opacity=".18"/>`;
if(b===3)return `<g fill="#cfe0ff">${Array.from({length:46},(_,i)=>`<circle cx="${(i*137)%640}" cy="${(i*53)%140}" r="${i%5?0.9:1.7}" opacity="${.3+(i%4)*.15}"/>`).join('')}</g><path d="M-20 130Q200 20 660 40" stroke="#9cb8ff" stroke-width="40" fill="none" opacity=".09"/><path d="M-20 130Q200 20 660 40" stroke="#ffffff" stroke-width="8" fill="none" opacity=".08"/>`;
return `<g opacity="${fxFull()?.3:.4}">${Array.from({length:9},(_,i)=>`<path d="M320 -20L${i*80} 220" stroke="#ffe07a" stroke-width="3" opacity=".35"/>`).join('')}</g><g fill="#5a4320" opacity=".8"><path d="M70 92q30-10 60 0l-10 14h-40z"/><path d="M500 70q34-12 68 0l-12 16h-44z"/></g>${fxFull()?'':'<circle cx="320" cy="-10" r="90" fill="#fff0b0" opacity=".12"/>'}`}
const BG=(sky,hill,deco=true)=>{const rs=REALMSKY[Math.min(S.bt,4)],own=sky===undefined;sky=sky||rs[0];hill=hill||rs[1];
return `<rect width="640" height="220" fill="${sky}"/>${own?realmLayer():''}<circle cx="560" cy="48" r="22" fill="${own?rs[2]:'#f6efd2'}" opacity="${own&&S.bt>=3?.5:.9}"/><path d="M0 170C40 150 60 80 100 76s40 80 80 82 40-110 90-112 50 100 100 102 50-60 90-62 40 50 80 52 60-40 100-40v62H0Z" fill="${hill}"/>${own&&S.bt===0?realmLayer():''}${own?jieSky():''}${deco?sectGate():''}`};
/* 人物气场：境界越高越盛 */
const AURAC=['#7fe0c0','#9fdcff','#ffd76a','#c890ff','#fff0b0'];
function aura(){if(fxFull())return '';const b=Math.min(S.bt,4),c=AURAC[b],r=26+b*8;let h=`<circle cx="0" cy="-34" r="${r}" fill="${c}" opacity="${.08+b*.03}"><animate attributeName="r" values="${r};${r+5};${r}" dur="3.2s" repeatCount="indefinite"/></circle>`;
if(b>=2)h+=`<g opacity=".55"><circle cx="0" cy="-34" r="${r+8}" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 7"><animateTransform attributeName="transform" type="rotate" from="0 0 -34" to="360 0 -34" dur="14s" repeatCount="indefinite"/></circle></g>${S.meta.noGlow?'<circle cx="0" cy="-30" r="5" fill="#ffd76a" opacity=".85"/>':''}`;
if(b>=3&&S.meta.noGlow)h+=`<g transform="translate(0 -84)" opacity=".8"><circle r="5" fill="#ffe8c0"/><path d="M-4 3l-2 9h12l-2-9z" fill="#ffe8c0"/></g>`;
if(b>=4)h+=`<g opacity=".5">${Array.from({length:12},(_,i)=>`<path d="M0 -34L${Math.round(Math.cos(i/12*6.283)*(r+22))} ${Math.round(-34+Math.sin(i/12*6.283)*(r+22))}" stroke="${c}" stroke-width="1.5"/>`).join('')}</g>`;
return h}
/* 突破过场 */
function btCutscene(){const n=REALMS[S.bt].n;const d=document.createElement('div');d.className='btcut';d.innerHTML=`<div class="pillar" style="--c:${AURAC[Math.min(S.bt,4)]}"></div><div class="btn2">${n}</div><div class="sub">破境而入</div>`;document.body.appendChild(d);document.body.classList.add('btc');setTimeout(()=>{d.remove();document.body.classList.remove('btc')},RM.matches?1200:2800)}
const GRC=[['#1f5550','#2f8f7a'],['#1f4658','#3a7a9a'],['#4a2626','#a0583a'],['#1c2046','#5a4ab0'],['#4a3a1a','#a07a20']];
const ground=()=>{const g=GRC[Math.min(S.bt,4)];return `<rect y="176" width="640" height="44" fill="${g[0]}"/><path d="M0 176h640" stroke="${g[1]}" stroke-width="2"/>`};
/* 战斗场景：全部出战灵兽与随行战傀站在你身后，多了分两排、缩小 */
/* 灵兽站在你左边，战傀在前排挡着；尽量大又不压到人。一两只并肩，三四只分两排（后排垫高、先画）。坐标以 pb（x=120）为原点：左边可用 -84～58，前排 118～250 */
const BSCALE=[1.45,1.5,1.55,1.65,1.75];
function pbZone(a,hi,lo,per,s,wd,up,draw,reg){const out=[];
for(let r=0;r*per<a.length;r++){const row=a.slice(r*per,(r+1)*per),w=row.map(wd),sum=w.reduce((p,q)=>p+q,0),hr=hi-(r%2?14:0),gap=row.length>1?Math.min(4,(hr-lo-sum)/(row.length-1)):0;let x=hr;
row.forEach((o,i)=>{const cx=Math.max(lo+w[i]/2,x-w[i]/2);x-=w[i]+gap;const cy=-r*up-(i%2?5:0);out.push(`<g transform="translate(${cx.toFixed(1)} ${cy})"><g id="pa${reg(o,cx,cy)}"><g transform="scale(${s})">${draw(o)}</g></g></g>`)})}
return out.reverse().join('')}
function partnerSvg(bs,ws){const lo=Math.max(-84,Math.min(-30,stLeft-114)),old=pKeep(),n=bs.length,m=Math.min(6,ws.length),s=n<=1?.98:n<=2?.78:.68,q=m<=2?.95:m<=4?.75:.62;
return pbZone(bs.slice(0,6),58,lo,n<=4?2:3,s,b=>66*BSCALE[b.tier]*s,n<=4?44:34,b=>`<g transform="translate(-32 -60)">${bScene(b)}</g>`,(b,x,y)=>{pReg(old,b.u,b.sp,x,y,s,BSCALE[b.tier]);return b.u})
+pbZone(ws.slice(0,6),250,118,m<=4?2:3,q,()=>44*q,40*q,()=>`<g transform="scale(2)">${MINI('#d9b34a')}<rect x="-8" y="-40" width="16" height="3" rx="1.5" fill="#d0303a"/></g>`,(p,x,y)=>{pReg(old,'p'+p.u,'pup',x,y,q,.8);return 'p'+p.u})}
/* ---- 背景劳作：灵兽、傀儡在一旁干活 ---- */
function workers(){const ws=[];const jobIc=p=>{const a=p.job&&ALLACT[p.job.id||p.job];return a&&SK[a.sk]?`<g transform="translate(-7 -62) scale(.6)">${icon(SK[a.sk].ic,SK[a.sk].c).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`:''};
S.beasts.filter(b=>b.role&&b.role.startsWith('work')).slice(0,2).forEach(b=>ws.push(`<g transform="scale(.5)">${bScene(b)}</g>`));
S.pups.filter(p=>p.job&&p.kind!=='avatar').slice(0,3).forEach(p=>{
if(p.kind==='dz'){const c=typeof curSect==='function'&&inSect()?curSect().c:'#2f8f7a';ws.push(`<g transform="translate(14 0)">${MINI('#e8f1f4')}<path d="M-1 -22l-1 22M1 -22l1 22" stroke="${c}" stroke-width="2"/>${jobIc(p)}</g>`)}
else if(p.kind==='yy'){ws.push(`<g transform="translate(14 0)" opacity=".75"><ellipse cx="0" cy="-16" rx="14" ry="22" fill="#ffd76a" opacity=".25"/>${MINI('#ffe9a8')}<path d="M-5 -35h10" stroke="#f2b632" stroke-width="2"/>${jobIc(p)}</g>`)}
else ws.push(`<g><rect x="-8" y="-30" width="16" height="14" rx="3" fill="#b9874a"/><rect x="-10" y="-16" width="20" height="16" rx="3" fill="#9a7040"/><circle cx="0" cy="-23" r="2.4" fill="#d0303a"/><g transform="translate(14 8)">${jobIc(p)}</g></g>`)});
/* 出战的灵兽平时跟在身边（御兽页已经有它，不重复画） */
const fb=S.view!=='yushou'&&S.beasts.find(b=>b.role==='fight'),W=ws.slice(0,fb?4:5).map(w=>`<g transform="translate(-14 ${w.includes('scale(.5)')?-34:0})">${w}</g>`),xs=[586,534,482,62,118];
const g=W.map((w,i)=>[xs[i],`<g transform="scale(1.45)">${w}</g>`]);if(fb)g.push([232,`<g transform="scale(.8) translate(-32 -60)">${bScene(fb)}</g>`]);
return g.map(([x,w],i)=>`<g id="wk${i}" data-x="${x}" transform="translate(${x} 176)">${w}</g>`).join('')}
/* ---- 洞府随品阶与设施变化 ---- */
function dongDeco(){const d=S.dong,g=d.g;let h='';
if(g>=1)h+=`<path d="M200 176c0-70 50-110 120-110s120 40 120 110" fill="none" stroke="#0b1f20" stroke-width="16" opacity=".8"/>`;
if(g>=2)for(let i=0;i<5;i++)h+=`<path id="cr${i}" d="M${222+i*49} ${120-(i%2)*24}l6-14 6 14-6 8z" fill="#7fe0c0" opacity=".7"/>`;
if(g>=3)h+=`<path d="M266 70h108l-14-14h-80z" fill="#2f8f7a"/><path d="M280 56h80l-40-22z" fill="#2f8f7a"/>`;
if(d.b.lingquan)h+=`<ellipse cx="130" cy="190" rx="44" ry="9" fill="#7fb8f0" opacity=".6"/><ellipse id="rip" cx="130" cy="190" rx="10" ry="2" fill="none" stroke="#e0f4ff" stroke-width="1.5"/>`;
if(d.b.tian)h+=`<g transform="translate(520 188)"><rect x="-36" y="-4" width="72" height="10" fill="#5a3a22"/>${[-24,-8,8,24].map(x=>`<path d="M${x} -4v-12" stroke="#5fae6a" stroke-width="3"/>`).join('')}</g>`;
return h}
function scenery(sky,hill){return `${BG(sky,hill)}${ground()}${workers()}`}

/* ---- 工具与目标 ---- */
function toolSvg(k,c){
if(k==='wood')return `<path d="M-4 0H34l8 0-8 3H-4z" fill="#dfe8ee" stroke="${c}" stroke-width="1"/><path d="M-4 -4v8M-10 0h6" stroke="${c}" stroke-width="3"/><path d="M0 0H36" stroke="${c}" stroke-width="7" opacity=".25" stroke-linecap="round"/>`;
if(k==='mine')return `<rect x="-16" y="-14" width="32" height="24" rx="3" fill="${c}" stroke="#ffe07a" stroke-width="1.5"/><path d="M-9 -14v-8q9-10 18 0v8" fill="${c}" stroke="#ffe07a" stroke-width="1.5"/><path d="M-10 -4h20M-10 3h20M0 -10v18" stroke="#0007" stroke-width="2"/><rect x="-22" y="-18" width="44" height="32" rx="6" fill="none" stroke="#ffe07a" opacity=".35"/>`;
return `<circle r="11" fill="#1f3330" stroke="${c}" stroke-width="2.5"/><circle r="6" fill="none" stroke="${c}" opacity=".6"/><path d="M0 -9l2.5 9L0 9l-2.5-9z" fill="${c}"/><circle r="15" fill="${c}" opacity=".15"/>`}
const actOf=v=>S.act&&S.act.sk===v?ALLACT[S.act.id]:null;
function outItem(v){const a=actOf(v)||[...(ACT[v]||[])].reverse().find(x=>!canDo(x,1));return a&&a.out?Object.keys(a.out)[0]:''}
function outCol(v){const a=actOf(v)||[...(ACT[v]||[])].reverse().find(x=>!canDo(x,1));return a&&a.out?ITEMS[Object.keys(a.out)[0]].c:'#888'}

/* ---- 场景选择 ---- */
const warM=()=>{const t=S.meta&&S.meta.town;return t&&t.march&&(selfMarch()||t.march.mode==='self'||S.view==='sect')?t.march:null};
function sceneOf(){
if(stTrib)return 'trib';if(S.act&&S.act.sk==='combat'&&MONM[S.act.id]&&(MONM[S.act.id].war||MONM[S.act.id].jz))return 'combat';if(warM())return 'war';
if(TIANDI.includes(S.view)&&!(S.act&&S.act.sk!=='combat'&&(S.view==='combat'||S.view==='dg')&&!S.dgRun)){if(S.view==='combat')return S.act&&S.act.sk==='combat'?'combat':'mapidle';if(S.view==='dg')return S.dgRun?'combat':'dgidle';
if(S.view==='sect')return S.act&&S.act.sk==='combat'&&['sect_rival','zongzhu'].includes(S.act.id)?'combat':'sect';return 'dong'}
if(S.view==='yw'&&!(S.act&&S.act.sk!=='combat'))return S.act&&S.act.sk==='combat'?'combat':'mapidle';if(S.act)return S.act.sk;if(SK[S.view])return S.view;return 'cult'}
function combatBg(){if(S.dgRun){const c=DGBG[S.dgRun.id]||DGBG.luoxia;return BG(c[0],c[1],false)+`<g>${Array.from({length:10},(_,i)=>`<circle id="mote${i}" r="${1.5+i%3}" fill="${c[2]}" opacity=".6"/>`).join('')}</g>`}
const id=S.act&&S.act.id;if(MONM[id]&&MONM[id].jz)return `<defs><radialGradient id="jzb2" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#2a3640"/><stop offset="1" stop-color="#0c1014"/></radialGradient></defs><rect width="640" height="220" fill="url(#jzb2)"/><path d="M0 130l70-50 50 30 80-60 60 40 60-30 80 50 70-40 90 50 80-30v130H0z" fill="#141a20"/><g stroke="#5a6a74" stroke-width="2.4">${Array.from({length:22},(_,i)=>{const x=14+i*29,h=16+(i*7)%14,r=((i*37)%30)-15;return `<g transform="translate(${x} 178) rotate(${r})"><path d="M0 0v-${h}"/><path d="M-5 -${h*.3}h10" stroke="#6a5a3a"/></g>`}).join('')}</g>`;if(MONM[id]&&MONM[id].war)return `<defs><linearGradient id="wsky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1418"/><stop offset="1" stop-color="#5a2a1e"/></linearGradient></defs><rect width="640" height="220" fill="url(#wsky2)"/><circle cx="540" cy="40" r="22" fill="#e0703c" opacity=".5"/><path d="M0 150l60-30 70 22 80-40 90 34 70-26 100 30 80-24 90 20v84H0z" fill="#2b1612" opacity=".9"/><g opacity=".55">${Array.from({length:9},(_,i)=>`<g transform="translate(${20+i*14} ${168+(i%2)*4}) scale(.45)"><path d="M-12 0l4-40h16l4 40z" fill="#2f8f7a"/><circle cx="0" cy="-50" r="9" fill="#f1c9a5"/></g><g transform="translate(${620-i*14} ${168+(i%2)*4}) scale(.45)"><path d="M-12 0l4-40h16l4 40z" fill="#7a2a30"/><circle cx="0" cy="-50" r="9" fill="#f1c9a5"/></g>`).join('')}</g>`;if(id==='sect_rival'||id==='zongzhu')return `${BG('#0e2b2c','#17423f')}<g fill="#0b1f20">${Array.from({length:26},(_,i)=>`<circle id="cw${i}" cx="${20+i*24}" cy="${150+(i%3)*5}" r="7"/>`).join('')}</g><rect x="90" y="166" width="460" height="12" fill="#7a5232"/>`;
const mi=MAPS.findIndex(m=>m.mons.includes(id)||m.boss===id);const c=MAPBG[Math.max(0,mi)];return BG(c[0],c[1])}
/* 昼夜：跟本机时间走 */
const todPhase=()=>{const h=new Date().getHours();return h>=20||h<5?'night':h<7?'dawn':h>=17?'dusk':'day'};
function todLayer(){const ph=todPhase();if(ph==='day')return '';if(ph==='night')return `<g class="tod" pointer-events="none"><rect width="640" height="220" fill="#0a1440" opacity=".32"/>${Array.from({length:14},(_,i)=>`<circle class="star" cx="${(i*97)%640}" cy="${8+(i*53)%70}" r="${1+i%2*.6}" fill="#fff" style="animation-delay:${(i*.37)%3}s"/>`).join('')}</g>`;return `<rect class="tod" width="640" height="220" fill="#ff8a3a" opacity=".12" pointer-events="none"/>`}
/* 斩妖天气：寒渊下雪、焚天原火星、落霞谷薄雾、天外魔域紫光 */
function weather(){if(S.dgRun)return '';const id=S.act&&S.act.id,mi=MAPS.findIndex(m=>m.mons.includes(id)||m.boss===id);const W={1:['mist','#ffffff'],2:['ember','#ff7a2a'],3:['snow','#eaf6ff'],4:['ember','#c890ff']}[mi];if(!W)return '';
if(W[0]==='mist')return `<g class="wx mist" pointer-events="none">${[0,1,2].map(i=>`<ellipse cx="${100+i*220}" cy="${150+i*8}" rx="160" ry="16" fill="#fff" opacity=".08" style="animation-delay:${-i*3}s"/>`).join('')}</g>`;
return `<g class="wx ${W[0]}" pointer-events="none">${Array.from({length:22},(_,i)=>`<circle cx="${(i*61)%640}" cy="0" r="${W[0]==='snow'?1.6+i%3*.6:1.2+i%2}" fill="${W[1]}" style="animation-delay:${-(i*.53)%6}s;animation-duration:${4+i%5}s"/>`).join('')}</g>`}
/* 正在服用/炼化的东西，飘在人物前面 */
function ingrFloat(a){if(!a||!a.in)return '';const i=Object.keys(a.in)[0],it=ITEMS[i];return it?`<g id="ingr" transform="translate(392 112)"><circle r="14" fill="${it.c}" opacity=".18"/><g transform="translate(-10 -10) scale(.84)">${icon(it.ic,it.c).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></g>`:''}
const ALCHF=lv=>lv<20?['#ff8a3a','#ffd23a']:lv<40?['#ff4a2a','#ffb03a']:lv<60?['#3a8aff','#bfe8ff']:lv<80?['#a04aff','#e8c8ff']:['#fff0b0','#ffffff'];
/* 炼体各项的画面：举重物、药浴、寒潭、引雷、打木桩、磨皮、火灼、服丹 */
const TIK={t1:['load','rock','#6c7470'],tx0:['load','ding','#b08a4a'],tx4:['load','rock','#c9a650'],tx8:['load','block','#4a4f58'],tx10:['load','block','#2a3a5a'],tx12:['load','rainbow',''],tx13:['load','rock','#8a6a42'],
t2:['bath','','#c88a3a'],t6:['bath','','#b3261e'],t5:['bath','','#7a1020'],t3:['pool','',''],t4:['thunder','','#e6f0ff'],tx9:['thunder','','#d8b0ff'],tx1:['post','',''],tx3:['grind','','#b07ae0'],tx7:['grind','','#ffd76a'],tx5:['fire','',''],tx2:['pill','',''],tx6:['pill','',''],tx11:['pill','','']};
/* 炼法：每项归到五种画面之一，并用所耗材料着色 */
const FAK={fa1:'fa1',fx0:'fa1',fx2:'fa1',fx4:'fa1',fx6:'fa1',fx8:'fa1',fa2:'fa2',fx3:'fa2',fx12:'fa2',fa3:'fa3',fx5:'fa3',fx9:'fa3',fx11:'fa3',fx13:'fa3',fa4:'fa4',fx1:'fa4',fx10:'fa4',fa5:'fa5',fx7:'fa5',fa6:'fa6'};
/* 神识：神游类是元神出窍 */
const ASTRAL=['n4','nx5','nx12','ns2'];
/* 御兽：驯、喂、炼、对练、巡山、操演 */
const YSK={y1:'train',yx2:'spar',yx5:'patrol',yx10:'pack',yx14:'pack',yx3:'refine',yx4:'refine',yx7:'refine',yx18:'refine'};
const inCol=a=>a&&a.in?(ITEMS[Object.keys(a.in)[0]]||{}).c:null;
/* 灵草形态按名字：莲、芝、参、果、花、草 */
function herbSvg(o,col){const n=(ITEMS[o]||{}).n||'';
if(/莲/.test(n))return `<ellipse cx="0" cy="-2" rx="30" ry="6" fill="#3a7aa8" opacity=".6"/><ellipse cx="-14" cy="-4" rx="12" ry="4" fill="#3f8a63"/><path d="M0 -8c-12-4-16-16-10-26 4 8 8 12 10 14 2-2 6-6 10-14 6 10 2 22-10 26z" fill="${col}"/><path d="M0 -10c-4-8-2-18 0-24 2 6 4 16 0 24z" fill="#fff8"/>`;
if(/芝|孢/.test(n))return `<path d="M-3 0v-22h6V0z" fill="#e8d8b0"/><path d="M-22 -20c0-16 44-16 44 0z" fill="${col}"/><path d="M-14 -24h28" stroke="#fff5" stroke-width="2"/>`;
if(/参|还魂/.test(n))return `<path d="M0 0V-30" stroke="#3f8a63" stroke-width="3"/>${[-1,1].map(d=>`<path d="M0 -24c${d*14} -2 ${d*20} -10 ${d*20} -18 ${-d*10} 0 ${-d*18} 8 ${-d*20} 18z" fill="#5fae6a"/>`).join('')}<circle cx="-3" cy="-36" r="4" fill="${col}"/><circle cx="4" cy="-38" r="4" fill="${col}"/><circle cx="0" cy="-43" r="4" fill="${col}"/>`;
if(/果|提/.test(n))return `<path d="M0 0V-26" stroke="#6a4a2a" stroke-width="4"/><circle cx="0" cy="-38" r="20" fill="#3f8a63"/>${[[-9,-36],[8,-42],[2,-28],[11,-30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${col}"/>`).join('')}`;
if(/花/.test(n))return `<path d="M0 0V-30" stroke="#3f8a63" stroke-width="3"/><path d="M0 -12c-14 0-20-9-20-18 11 0 20 7 20 18z" fill="#5fae6a"/>${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-48" rx="5" ry="9" fill="${col}" transform="rotate(${r} 0 -40)"/>`).join('')}<circle cx="0" cy="-40" r="5" fill="#ffe07a"/>`;
return `<path d="M0 0V-34" stroke="#3f8a63" stroke-width="3"/><path d="M0 -12c-14 0-20-9-20-18 11 0 20 7 20 18zM0 -20c14 0 20-9 20-18-11 0-20 7-20 18z" fill="#5fae6a"/><circle cx="0" cy="-40" r="10" fill="${col}"/><circle cx="-3" cy="-43" r="3" fill="#fff9"/>`}
/* 灵木：竹类画竹子，雷击木焦黑带电，其余是树 */
function treeSvg(o,col){const n=(ITEMS[o]||{}).n||'';
if(/竹/.test(n))return [-14,0,14].map((x,k)=>`<path d="M${x} 0V-${110-k*12}" stroke="${col}" stroke-width="7"/>${[30,60,90].map(y=>`<path d="M${x-4} -${y}h8" stroke="#0003" stroke-width="2"/>`).join('')}<path d="M${x} -${90-k*10}l16 -10M${x} -${60-k*6}l-16 -8" stroke="#5fae6a" stroke-width="3"/>`).join('');
if(/雷击/.test(n))return `<rect x="-10" y="-70" width="20" height="70" fill="#3a2a22"/><circle cx="0" cy="-92" r="30" fill="#2a3a2a"/><path d="M-6 -110l8 14-6 2 8 16" stroke="#e6f0ff" stroke-width="2" fill="none"/>`;
const big=/建木|扶桑|不死/.test(n);return `<rect x="-${big?14:10}" y="-${big?80:70}" width="${big?28:20}" height="${big?80:70}" fill="#7a5232"/><circle cx="0" cy="-${big?104:92}" r="${big?40:34}" fill="${col}"/><circle cx="-24" cy="-72" r="20" fill="${col}"/><circle cx="24" cy="-74" r="22" fill="${col}"/>${big?`<circle cx="0" cy="-104" r="46" fill="${col}" opacity=".18"/>`:''}`}
/* 矿：晶、砂、石画晶簇，其余是矿脉 */
function oreSvg(o,col){const n=(ITEMS[o]||{}).n||'';
if(/晶|砂|石|壤/.test(n))return [[-4,-26,16],[16,-40,12],[30,-18,10],[6,-8,8]].map(([x,y,h])=>`<path d="M${x} ${y-h}l${h*.45} ${h}-${h*.45} ${h*.6}-${h*.45}-${h*.6}z" fill="${col}" stroke="#fff6" stroke-width=".8"/>`).join('');
return [[-6,-30,7],[14,-50,6],[22,-14,8],[40,-36,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join('')}
function stageSync(){
const el=document.getElementById('stage');if(!el)return;
const v=sceneOf();const a=S.act?ALLACT[S.act.id]:null;
const key=[S.view==='yw'?'yw':'',todPhase(),SLOTS.map(sl=>S.eq[sl]||'').join('.'),S.sect.id,v,S.bt,S.act?S.act.id:'',S.tools[v]||0,S.dgRun?S.dgRun.id:'',v==='farm'?S.farm.length:'',S.beasts.map(b=>b.role+b.tier).join(),S.pups.map(p=>p.job?1:0).join(),S.dong.g,Object.values(S.dong.b).join(),S.sect.own,S.sect.missionPay,v==='yushou'?(S.beasts[0]?.sp||''):'',!!S.meta.noGlow,JSON.stringify(S.jie||{}),TIANDI.includes(S.view)||!S.act?S.view:'',S.eq.weapon,S.eq.armor,(eqG('weapon')||{}).fm,S.demon,(eqG('weapon')||{}).q,(eqG('armor')||{}).q,(warM()||{}).vid].join('|');
if(key===stKey)return;stKey=key;stScene=v;strikeIdx=-1;
let svg='',cap;
if(v==='war'){const M=warM(),V=RIVALS.find(x=>x.id===M.vid);cap=`${M.mode==='self'?'宗主亲征':'弟子出征'} · ${V.n}`}else if(v==='trib')cap=stTrib.xm?'渡劫 · 天雷与心魔':'渡劫 · 九天雷劫';
else if(v==='combat')cap=S.dgRun?`${DGS.find(d=>d.id===S.dgRun.id).n} · 第 ${S.dgRun.i+1} 关`:MONM[S.act.id]&&MONM[S.act.id].war?'宗门战 · '+MONM[S.act.id].n:MONM[S.act.id]&&MONM[S.act.id].jz?MONM[S.act.id].n:['sect_rival','zongzhu'].includes(S.act.id)?'宗门大比':'斩妖 · '+MONM[S.act.id].n;
else if(v==='mapidle')cap=S.view==='yw'?'妖王 · 选一位妖王':'斩妖 · 选一处地方';else if(v==='dgidle')cap='秘境 · 选一处秘境';else if(v==='sect')cap=sectName()==='宗门'?'拜山入宗':sectName();else if(v==='dong')cap='洞府';
else cap=a&&a.sk===v?actName(a):(SK[v]?SK[v].n:'');
const busy=!!S.act;
if(v==='war'){const M=warM(),V=RIVALS.find(x=>x.id===M.vid),me=M.mode==='self';
const fig=(id,x,c,dir,k)=>`<g id="${id}" data-x="${x}" transform="translate(${x} 182)"><g transform="scale(${dir*.62} .62)"><path d="M-12 0l4-40h16l4 40z" fill="${c}"/><circle cx="0" cy="-50" r="9" fill="#f1c9a5"/><path d="M-9 -52c0-12 18-12 18 0-3-5-15-5-18 0z" fill="#1d1d24"/><path d="M6 -30l26 -22" stroke="${k}" stroke-width="3" stroke-linecap="round"/></g></g>`;
const flag=(x,c,n,id)=>`<g id="${id}" transform="translate(${x} 182)"><path d="M0 0V-120" stroke="#5a3a22" stroke-width="4"/><path d="M0 -118h${x<320?54:-54}v34h${x<320?-54:54}z" fill="${c}"/><text x="${x<320?27:-27}" y="-95" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${n}</text></g>`;
svg=`<defs><linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1418"/><stop offset="1" stop-color="#5a2a1e"/></linearGradient></defs><rect width="640" height="220" fill="url(#wsky)"/><circle cx="520" cy="46" r="26" fill="#e0703c" opacity=".55"/>
<path d="M0 150l60-30 70 22 80-40 90 34 70-26 100 30 80-24 90 20v84H0z" fill="#2b1612" opacity=".9"/><rect y="182" width="640" height="38" fill="#3a2016"/><path d="M0 182h640" stroke="#6a3a22" stroke-width="2"/>
${flag(34,'#2f8f7a',(S.meta.town.name||'我')[0],'wfa')}${flag(606,'#a8323a',V.n[0],'wfb')}
<g id="wdust" opacity=".5">${Array.from({length:8},(_,i)=>`<ellipse id="wd${i}" cx="320" cy="184" rx="14" ry="6" fill="#8a6a50"/>`).join('')}</g>
${Array.from({length:7},(_,i)=>fig('wa'+i,120+i*22,'#2f8f7a',1,'#cfe8ff')).join('')}${Array.from({length:7},(_,i)=>fig('wb'+i,520-i*22,'#7a2a30',-1,'#ffb0a0')).join('')}
${me?`<g id="whero" transform="translate(250 182)">${hero()}</g>`:''}
${[0,1,2].map(i=>`<path id="wsl${i}" d="" stroke="#fff6d0" stroke-width="3" fill="none" stroke-linecap="round" opacity="0"/>`).join('')}
<g transform="translate(170 204)"><rect width="300" height="9" rx="4" fill="#0008"/><rect id="wbar" width="150" height="9" rx="4" fill="#2f8f7a"/><rect x="150" width="150" height="9" rx="4" fill="#a8323a" id="wbar2"/><text x="-6" y="8" text-anchor="end" font-size="10" fill="#bfe8d8">我方</text><text x="306" y="8" font-size="10" fill="#ffb0a0">${V.n}</text></g>
<rect id="flash" width="640" height="220" fill="#fff" opacity="0"/><g id="fx"></g>`}
else if(v==='trib'){svg=`<rect width="640" height="220" fill="#0a0c14"/><g id="cloud">${Array.from({length:9},(_,i)=>`<ellipse cx="${30+i*75}" cy="${18+(i%2)*10}" rx="70" ry="26" fill="#1c2030"/>`).join('')}</g>${ground()}
<g id="xm" opacity="0">${[230,410].map(x=>`<g transform="translate(${x} 176)" opacity=".7"><path d="M-14 0l4-46h20l4 46z" fill="#2a0a14"/><circle cx="0" cy="-58" r="11" fill="#2a0a14"/><circle cx="-4" cy="-60" r="2" fill="#e2483a"/><circle cx="4" cy="-60" r="2" fill="#e2483a"/></g>`).join('')}</g>
<g transform="translate(320 176)">${SITTER('#2f8f7a')}</g><circle id="shield" cx="320" cy="146" r="46" fill="none" stroke="#f2b632" stroke-width="2" opacity=".5"/>
${[0,1,2].map(i=>`<path id="lb${i}" d="" stroke="#e6f0ff" stroke-width="3" fill="none" opacity="0"/>`).join('')}<rect id="flash" width="640" height="220" fill="#fff" opacity="0"/><g id="fx"></g>`}
else if(v==='cult'||v==='shen'){const ia=actOf(v),c=inCol(ia)||(ia&&ia.demon?'#c0303a':v==='shen'?'#c890ff':'#7fe0c0'),astral=v==='shen'&&ia&&ASTRAL.includes(ia.id);svg=`${BG()}<path d="M0 220V180c80-14 160-10 240 0s180 8 260-4 100 0 140 4v40z" fill="#1f5550"/>${dongDeco()}<path d="M230 220l24-44h132l26 44z" fill="#0b1f20"/>${workers()}
<g${fxFull()?' display="none"':''}><circle id="aura" cx="320" cy="150" r="40" fill="${c}" opacity=".15"/><circle id="ring" cx="320" cy="150" r="54" fill="none" stroke="${c}" stroke-width="1.5" opacity=".4"/></g>
<g id="hero" transform="translate(320 176)">${SITTER(v==='shen'?'#8a5ad0':'#2f8f7a')}</g>${ingrFloat(ia)}${astral?`<g id="astral" opacity=".55"><g transform="scale(1.4)">${MINI('#e0c8ff')}</g></g>`:''}
<g>${Array.from({length:12},(_,i)=>`<circle id="q${i}" r="${2+i%3}" fill="${i%4===0?'#f2b632':c}"/>`).join('')}</g><g id="fx"></g>`}
else if(v==='herb'){const col=outCol('herb');svg=`${scenery()}<g transform="translate(400 176)"><path d="M-40 0c10-20 20-24 30-10M40 0c-8-18-20-22-28-8" stroke="#3f8a63" stroke-width="3" fill="none"/></g>
<path id="beam" d="M352 128L400 140" stroke="${col}" stroke-width="3" opacity=".0" stroke-linecap="round"/>
<g id="herb" transform="translate(400 176)"><circle cx="0" cy="-40" r="16" fill="${col}" opacity=".18"/>${herbSvg(outItem('herb'),col)}</g>
<g id="hero" transform="translate(320 176)">${hero(true)}<g id="arm" transform="translate(30 -48)">${toolSvg('herb',TOOLC[S.tools.herb||0])}</g></g><g id="fx"></g>`}
else if(v==='wood'){const col=outCol('wood');svg=`${scenery()}<g id="tgt" transform="translate(440 176)">${treeSvg(outItem('wood'),col)}</g><path d="M428 176h24" stroke="#5a3a22" stroke-width="6"/>
<g id="hero" transform="translate(320 176)">${hero(true)}<path d="M14 -50l8 -10" stroke="#f1c9a5" stroke-width="4" stroke-linecap="round"/></g><g id="fsw" transform="translate(360 100)">${toolSvg('wood',TOOLC[S.tools.wood||0])}</g><g id="fx"></g>`}
else if(v==='mine'){const col=outCol('mine');svg=`${BG('#0c1414','#1a2422')}<path d="M380 176l20-120 80-30 60 20 100 0v130z" fill="#3a403e"/><path d="M400 56l80-30 60 20" stroke="#fff2" stroke-width="2" fill="none"/>${ground()}${workers()}
<g id="tgt" transform="translate(410 150)">${oreSvg(outItem('mine'),col)}</g>
<g id="hero" transform="translate(320 176)">${hero(true)}<path d="M8 -56l4 -16" stroke="#f1c9a5" stroke-width="4" stroke-linecap="round"/></g><g id="seal" transform="translate(425 92)">${toolSvg('mine',TOOLC[S.tools.mine||0])}</g><g id="fx"></g>`}
else if(v==='ti'){const id=a&&a.sk==='ti'?a.id:'t1',K=TIK[id]||TIK.t1,kind=K[0],col=K[2];
if(kind==='load'){const obj=K[1]==='ding'?`<path d="M-30 -106h60l-6 28h-48z" fill="${col}"/><path d="M-38 -112h76v7h-76z" fill="#7a5a2a"/><path d="M-20 -78l-5 10M20 -78l5 10" stroke="${col}" stroke-width="5"/><circle cx="0" cy="-92" r="5" fill="#f2d36b"/>`
:K[1]==='block'?`<rect x="-34" y="-104" width="68" height="30" rx="3" fill="${col}"/><path d="M-34 -96h68M-12 -104v30M14 -104v30" stroke="#0003" stroke-width="2"/>`
:K[1]==='rainbow'?`<path d="M-40 -74c-6-22 14-36 40-36s46 14 40 36z" fill="#8a8a9a"/>${['#ff6a5a','#ffd76a','#7fcf7a','#7fb8f0','#c890ff'].map((c,k)=>`<circle cx="${-26+k*13}" cy="${-86+(k%2)*8}" r="5" fill="${c}"/>`).join('')}`
:`<path d="M-40 -74c-6-22 14-36 40-36s46 14 40 36z" fill="${col}"/><path d="M-20 -90l12 6 10-10" stroke="#0004" stroke-width="2" fill="none"/>`;
svg=`${scenery()}<g id="hero" transform="translate(320 176)"><g transform="scale(1 .86)">${hero(false,true)}</g><path d="M-10 -44l-14-30M10 -44l14-30" stroke="#f1c9a5" stroke-width="6" stroke-linecap="round"/><g id="rock">${obj}</g></g><g id="fx"></g>`}
else if(kind==='thunder')svg=`${BG('#0a0c18','#141a2a')}${ground()}<g id="cloud">${[200,320,440].map(x=>`<ellipse cx="${x}" cy="24" rx="80" ry="22" fill="#1c2030"/>`).join('')}</g><g id="hero" transform="translate(320 176)">${hero()}</g><path id="lb0" d="" stroke="${col}" stroke-width="3" fill="none"/><rect id="flash" width="640" height="220" fill="#fff" opacity="0"/><g id="fx"></g>`;
else if(kind==='post')svg=`${scenery()}<g id="post" transform="translate(372 176)"><rect x="-9" y="-84" width="18" height="84" rx="3" fill="#6a4a2a"/><path d="M-9 -64h-14M-9 -42h-16M9 -54h14" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/></g><g id="hero" transform="translate(312 176)">${hero()}<path id="jab" d="M6 -40h18" stroke="#f1c9a5" stroke-width="6" stroke-linecap="round"/></g><g id="fx"></g>`;
else if(kind==='grind')svg=`${scenery()}<g id="hero" transform="translate(320 176)">${hero()}</g><g id="orb">${[0,1,2,3].map(k=>`<path id="gr${k}" d="M0 -9l6 9-6 9-6-9z" fill="${col}" stroke="#fff6"/>`).join('')}</g><g id="fx"></g>`;
else if(kind==='fire')svg=`${scenery()}<ellipse cx="320" cy="130" rx="36" ry="54" fill="#ff7a2a" opacity=".18" id="fglow"/><g id="hero" transform="translate(320 176)">${hero()}</g>${[-34,0,34].map((x,k)=>`<g id="fl${k}" transform="translate(${320+x} 178)"><path d="M-14 0c0-14 8-18 6-32 10 8 14 16 14 22 2-8 2-12 6-18 4 10 8 16 8 28z" fill="#ff7a2a"/><path d="M-6 0c0-8 4-10 3-18 6 5 8 9 8 13z" fill="#ffd23a"/></g>`).join('')}<g id="fx"></g>`;
else if(kind==='pill')svg=`${scenery()}<circle id="pring" cx="320" cy="140" r="46" fill="none" stroke="#ffd76a" stroke-width="2" opacity=".4"/><g id="hero" transform="translate(320 176)">${SITTER('#c88a3a')}</g>${ingrFloat(a&&a.sk==='ti'?a:null)}<g id="fx"></g>`;
else{const col=kind==='pool'?'#9cc8ff':K[2];svg=`${scenery()}<g transform="translate(320 176)">${kind==='pool'?`<ellipse cx="0" cy="-4" rx="110" ry="16" fill="${col}" opacity=".7"/>${[-80,-40,50,90].map(x=>`<path d="M${x} -10l6-12 6 12z" fill="#e8f6ff"/>`).join('')}`:`<path d="M-56 -40h112l-8 40h-96z" fill="#7a5232"/><ellipse cx="0" cy="-40" rx="56" ry="9" fill="${col}"/>`}
<g id="hero" transform="translate(0 ${kind==='pool'?-8:-36})">${jieGlow(-14)}<circle cx="0" cy="-12" r="11" fill="#f1c9a5"/><path d="M-11 -12c0-15 22-15 22 0-4-6-18-6-22 0z" fill="#1d1d24"/><circle cx="0" cy="-26" r="5" fill="#1d1d24"/><path d="M-5 -11q2-2 4 0M1 -11q2-2 4 0" stroke="#222" stroke-width="1.2" fill="none"/></g>
${[0,1,2,3].map(i=>`<path id="st${i}" d="M${-30+i*20} -50q-6-10 0-20t0-20" stroke="${kind==='pool'?'#e8f6ff':'#fff'}" stroke-width="3" fill="none" opacity=".4"/>`).join('')}</g><g id="fx"></g>`}}
else if(v==='forge'){const fa=actOf('forge')||[...ACT.forge].reverse().find(x=>!canDo(x,1))||ACT.forge[0];
let kind='ingot',col='#e08a4a',ic='ingot';
if(fa.gear){const g=GEAR[fa.gear];kind=g.slot==='weapon'?'blade':'armor';col=g.c||'#cfe7e0';if(fa.gear==='hunfan')kind='banner'}
else if(fa.tool){kind='tool';col=TOOLC[fa.tool.t]||'#9a8a6a';ic=TOOLIC[fa.tool.sk]}
else if(fa.out){const o=Object.keys(fa.out)[0];col=ITEMS[o].c;ic=ITEMS[o].ic;kind=ic==='ingot'?'ingot':'part'}
const piece=kind==='blade'?`<path d="M-34 0h56l10 -3-10-3h-56z" fill="${col}"/><rect x="-44" y="-7" width="10" height="8" fill="#6a4a2a"/><path d="M-34 -9v12" stroke="#c9a640" stroke-width="3"/>`
:kind==='armor'?`<path d="M-22 -2l6-14h32l6 14-8 2-4-6v8h-20v-8l-4 6z" fill="${col}"/>`
:kind==='banner'?`<path d="M-30 -2h50" stroke="#5a3a22" stroke-width="3"/><path d="M-26 -2l4-16h30l-4 16z" fill="${col}"/>`
:kind==='ingot'?'':`<g transform="translate(-14 -24) scale(1.2)">${icon(ic,col).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;
if(kind==='ingot')svg=`${scenery()}<g transform="translate(400 176)"><ellipse cx="0" cy="-1" rx="26" ry="3" fill="#ff5a1a" opacity=".6"/><path d="M-18 -2l30 -6M-14 -8l30 6" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/><g id="ffl"><path d="M-20 -4c-4-8 0-14-1-22 6 4 8 9 8 13 1-7 4-12 8-18 4 7 6 12 5 18 2-4 5-7 8-9 2 8 0 14-3 18z" fill="#ff7a2a"/><path d="M-10 -4c-2-6 1-10 1-14 4 4 4 7 4 9 2-4 3-6 6-9 2 6 2 10-1 14z" fill="#ffd36a"/></g><rect x="-38" y="-32" width="9" height="32" rx="1" fill="#4a4f58"/><rect x="29" y="-32" width="9" height="32" rx="1" fill="#4a4f58"/><rect x="-42" y="-34" width="84" height="4" rx="1" fill="#3a3f48"/><path d="M-34 -56h68l-8 22h-52z" fill="#5c6470"/><ellipse id="melt" cx="0" cy="-56" rx="30" ry="6" fill="#ff8a3a"/></g>
<g transform="translate(480 176)"><rect x="-26" y="-14" width="52" height="14" fill="#3a3f48"/><rect id="ing" x="-20" y="-12" width="40" height="10" rx="2" fill="${col}" opacity="0"/></g><path id="pour" d="M432 121q28 0 46 40" stroke="#ff8a3a" stroke-width="5" fill="none" opacity="0"/>
<g id="hero" transform="translate(320 176)">${hero()}<path d="M6 -40l28 -4" stroke="#f1c9a5" stroke-width="6" stroke-linecap="round"/><g id="tongs" transform="translate(34 -44)"><path d="M0 0l40 -8" stroke="#4a5260" stroke-width="3"/></g></g><g id="fx"></g>`;
else svg=`${scenery()}<g transform="translate(400 176)"><path d="M-46 -40h92l-12 14v26h-68v-26z" fill="#3a3f48"/><g id="hot" transform="translate(0 -42)">${piece}</g><rect id="heat" x="-40" y="-56" width="80" height="16" fill="#ff8a3a" opacity="0"/></g>
<g transform="translate(500 176)"><path d="M-18 0l-4-30h44l-4 30z" fill="#5a6b78"/><ellipse cx="0" cy="-30" rx="22" ry="5" fill="#7fb8f0"/></g><ellipse id="steam" cx="500" cy="120" rx="20" ry="12" fill="#fff" opacity="0"/>
<g id="hero" transform="translate(330 176)">${hero()}<g id="arm" transform="translate(6 -40) rotate(-20)">${toolSvg('forge',TOOLC[0])}</g></g><g id="fx"></g>`;stForge={kind,col}}
else if(v==='fa'){const fa0=a&&a.sk==='fa'?a:null,id=FAK[fa0?fa0.id:'fa1']||'fa1',tc=inCol(fa0),C5=['#ffe07a','#7fcf7a','#9cc8ff','#ff8a3a','#d9b07a'];
const base=`${BG('#101a2a','#1b2c40')}<path d="M0 220V180c80-14 160-10 240 0s180 8 260-4 100 0 140 4v40z" fill="#1f5550"/>${workers()}`;
let extra='';
if(id==='fa1')extra=`<g id="mand" transform="translate(320 120)" opacity=".5">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M0 -46q8 20 0 34q-8-14 0-34z" fill="${tc||'#c890ff'}" transform="rotate(${i*45})"/>`).join('')}<circle r="14" fill="none" stroke="#f2b632" stroke-width="2"/></g>`;
else if(id==='fa2')extra=`<g>${Array.from({length:10},(_,i)=>`<circle id="dr${i}" r="4" fill="${tc||'#9cc8ff'}"/>`).join('')}</g><circle id="core" cx="320" cy="132" r="6" fill="#bfe8ff"/>`;
else if(id==='fa3')extra=`<g>${C5.map((c,i)=>`<circle id="eo${i}" r="9" fill="${c}"/>`).join('')}</g>`;
else if(id==='fa4')extra=`<ellipse cx="320" cy="186" rx="120" ry="16" fill="#7fb8f0" opacity=".6"/><ellipse id="rip" cx="320" cy="186" rx="10" ry="2" fill="none" stroke="#e0f4ff" stroke-width="1.5"/><g id="veins" opacity=".7"><path d="M320 150v-30M306 150l-14-18M334 150l14-18" stroke="#9cc8ff" stroke-width="2" fill="none"/></g>`;
else if(id==='fa5')extra=`<g id="cloud">${[220,320,420].map(x=>`<ellipse cx="${x}" cy="22" rx="80" ry="20" fill="#1c2030"/>`).join('')}</g><path id="lb0" d="" stroke="#e6f0ff" stroke-width="3" fill="none"/><rect id="flash" width="640" height="220" fill="#fff" opacity="0"/>`;
else extra=`<circle id="aura" cx="320" cy="150" r="50" fill="#b3261e" opacity=".2"/>`;
svg=`${base}${extra}<g id="hero" transform="translate(320 176)">${SITTER('#5a7ad0')}</g>${ingrFloat(fa0)}<g id="fx"></g>`}
else if(v==='alch'){const aa=actOf('alch'),pc=aa&&aa.out?ITEMS[Object.keys(aa.out)[0]].c:'#ffd23a',fc=ALCHF(aa?aa.lv:1);svg=`${scenery()}<g id="flame" transform="translate(320 180)"><path d="M-30 0c0-20 14-26 10-46 14 10 20 22 20 30 4-14 2-20 10-30 8 16 20 26 20 46z" fill="${fc[0]}"/><path d="M-14 0c0-12 8-16 6-28 8 6 12 14 12 18 2-8 2-12 6-18 4 10 10 16 10 28z" fill="${fc[1]}"/></g>
<g transform="translate(320 150)"><path d="M-52 -40h104l-10 56h-84z" fill="#b08a4a"/><path d="M-58 -46h116v10h-116z" fill="#8a6a32"/><path d="M-26 -60h52l-6 14h-40z" fill="#8a6a32"/><circle cx="0" cy="-64" r="7" fill="#f2b632"/><path d="M-44 16l-8 22M44 16l8 22" stroke="#6a4a22" stroke-width="6"/></g><circle id="glow" cx="320" cy="100" r="30" fill="${pc}" opacity="0"/><circle id="pill" cx="320" cy="86" r="7" fill="${pc}" opacity="0"/><g id="fx"></g>`}
else if(v==='fu'){const fa=actOf('fu')||[...ACT.fu].reverse().find(x=>!canDo(x,1))||ACT.fu[1],o=fa.out?Object.keys(fa.out)[0]:'fu_huo',it=ITEMS[o];
const desk=`<rect x="200" y="140" width="240" height="14" fill="#7a5232"/><path d="M220 154v22M420 154v22" stroke="#5a3a22" stroke-width="6"/>`;
if(o==='fuzhi')svg=`${scenery()}${desk}<g transform="translate(320 140)">${[0,1,2,3].map(i=>`<rect id="sh${i}" x="-34" y="${-6-i*4}" width="68" height="4" fill="#f2d36b" stroke="#c9a640" stroke-width=".6" opacity="0"/>`).join('')}<rect x="-70" y="-10" width="30" height="10" fill="#5fae6a"/><g id="press" transform="translate(0 -40)"><rect x="-40" y="-10" width="80" height="10" rx="3" fill="#8a6a42"/><path d="M0 -10v-18" stroke="#5a3a22" stroke-width="5"/></g></g><g id="fx"></g>`;
else if(o==='lingmo')svg=`${scenery()}${desk}<g transform="translate(320 140)"><ellipse cx="0" cy="-4" rx="46" ry="10" fill="#2a2a30"/><ellipse id="ink" cx="0" cy="-5" rx="20" ry="4" fill="#1a1a22"/><g id="stick"><rect x="-8" y="-64" width="16" height="58" rx="3" fill="#20202a" stroke="#4a4a5a"/><path d="M-8 -50h16" stroke="#f2b632" stroke-width="2"/></g></g><g id="fx"></g>`;
else{const ch=FUCH[o]||it.n[0],ink=['fu_huo','fu_lei','fu_wl'].includes(o)?'#d0303a':it.c;
svg=`${scenery()}${desk}<g transform="translate(320 104)"><rect x="-32" y="-46" width="64" height="94" fill="#f2d36b" stroke="#c9a640"/><rect x="-26" y="-40" width="52" height="82" fill="none" stroke="${ink}" stroke-width="1.5" stroke-dasharray="300" stroke-dashoffset="300" id="frm"/>
<text id="lt" x="0" y="-26" font-size="10" fill="${ink}" text-anchor="middle" opacity="0">敕令</text><text id="ch" x="0" y="20" font-size="38" font-weight="500" fill="${ink}" fill-opacity="0" stroke="${ink}" stroke-width="1" stroke-dasharray="400" stroke-dashoffset="400" text-anchor="middle">${ch}</text>
<path id="tail" d="M-14 30q14 8 28 0M0 26v14" stroke="${ink}" stroke-width="2" fill="none" stroke-dasharray="80" stroke-dashoffset="80"/></g>
<g id="brush" transform="translate(340 80)"><path d="M0 0l20-40" stroke="#5a3a22" stroke-width="4"/><path d="M0 0l-3 6 6 0z" fill="#1a1a1a"/></g><circle id="seal" cx="320" cy="104" r="40" fill="${it.c}" opacity="0"/><g id="fx"></g>`}}
else if(v==='zhen'){const za=actOf('zhen'),zc=za&&za.out?ITEMS[Object.keys(za.out)[0]].c:'#c890ff';svg=`${BG('#160f26','#251a3d')}<ellipse cx="320" cy="180" rx="200" ry="34" fill="#0b0716"/><g transform="translate(320 180) scale(1 .3)"><circle id="zc1" r="150" fill="none" stroke="${zc}" stroke-width="5" stroke-dasharray="943" stroke-dashoffset="943"/><circle id="zc2" r="100" fill="none" stroke="#7fe0c0" stroke-width="4" stroke-dasharray="629" stroke-dashoffset="629"/><path id="zc3" d="M0 -150L130 75H-130Z M0 150L130 -75H-130Z" fill="none" stroke="#f2b632" stroke-width="4" stroke-dasharray="1600" stroke-dashoffset="1600"/></g><g transform="translate(320 150)">${SITTER('#8a5ad0')}</g><g id="fx"></g>`}
else if(v==='kui'){const ka=actOf('kui'),kc=ka&&ka.pup?(ka.pup.corpse?'#5a7a5a':['#b9874a','#b9874a','#7a8290','#a8e4ff','#ffd76a','#f2b632'][ka.pup.tier]):'#b9874a';svg=`${scenery()}<rect x="250" y="150" width="140" height="10" fill="#7a5232"/><g transform="translate(320 150)"><rect id="kp1" x="-12" y="-70" width="24" height="20" rx="4" fill="${kc}" opacity=".2"/><rect id="kp2" x="-16" y="-48" width="32" height="30" rx="4" fill="${kc}" opacity=".2"/><path id="kp3" d="M-16 -44l-14 20M16 -44l14 20M-8 -18l-4 18M8 -18l4 18" stroke="#5c6470" stroke-width="6" stroke-linecap="round" opacity=".2"/><circle id="kp4" cx="0" cy="-34" r="5" fill="#d0303a" opacity=".2"/></g><g id="fx"></g>`}
else if(v==='farm'){syncPlots();const n=Math.min(8,S.farm.length);svg=`${BG()}<rect y="150" width="640" height="70" fill="#5a3a22"/>${S.farm.slice(0,n).map((p,i)=>{const x=60+i*(520/Math.max(1,n-1||1));return `<g transform="translate(${n===1?320:x} 190)"><ellipse rx="30" ry="8" fill="#3a2414"/><g id="crop${i}"></g></g>`}).join('')}<g id="fx"></g>`}
else if(v==='yushou'){const b=S.beasts[0],ya=actOf('yushou'),yk=ya?(YSK[ya.id]||(ya.in?'feed':'train')):'train',spr=b?bScene(b):'',bm=x=>`<g transform="translate(-40 -84) scale(1.25)">${x}</g>`;
let ex='';if(yk==='feed'&&ya){const it=ITEMS[Object.keys(ya.in)[0]];ex=`<g transform="translate(338 176)"><path d="M-18 -10h36l-5 10h-26z" fill="#8a6a42"/><g transform="translate(-9 -24) scale(.75)">${icon(it.ic,it.c).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></g>`}
else if(yk==='refine')ex=`<circle id="bring" cx="380" cy="130" r="50" fill="none" stroke="${inCol(ya)||'#c890ff'}" stroke-width="3" opacity=".5"/>`;
const pack=yk==='pack'?S.beasts.slice(1,3).map((x,k)=>`<g id="bp${k}" transform="translate(${470+k*60} 176)"><g transform="translate(-24 -50) scale(.75)">${bScene(x)}</g></g>`).join(''):'';
svg=`${scenery()}<g id="hero" transform="translate(250 176)">${hero()}${yk==='train'?'<path id="yarm" d="M8 -44l18 -16" stroke="#f1c9a5" stroke-width="5" stroke-linecap="round"/>':''}</g>${ex}${b?`<g id="bst" transform="translate(380 176)"><g id="bsf">${bm(spr)}</g></g>`:''}${pack}${yk==='refine'?ingrFloat(ya).replace('translate(392 112)','translate(380 60)'):''}<g id="fx"></g>`;stYs=yk}
else if(v==='combat'){svg=`${combatBg()}${ground()}<g id="portal" opacity="0" transform="translate(440 130)"><ellipse rx="34" ry="50" fill="none" stroke="${S.dgRun?(DGBG[S.dgRun.id]||DGBG.luoxia)[2]:'#c890ff'}" stroke-width="5"/><ellipse rx="22" ry="34" fill="#0008"/></g><circle id="jqr" cx="200" cy="130" r="40" fill="#7fb8f0" opacity="0"/><g id="ph" transform="translate(200 176)">${hero(true)}<g id="pw" transform="translate(6 -40) rotate(-35)">${weaponSvg(look(),true)}</g></g><g id="pb" transform="translate(120 176)"></g><ellipse id="mglow" cx="440" cy="128" rx="62" ry="58" fill="#ff4a3a" opacity="0"/><g id="mh" transform="translate(440 176)"></g>
<rect x="160" y="40" width="80" height="6" rx="3" fill="#0008"/><rect id="phb" x="160" y="40" width="80" height="6" rx="3" fill="#e2483a"/><rect x="160" y="49" width="80" height="4" rx="2" fill="#0008"/><rect id="pmb" x="160" y="49" width="80" height="4" rx="2" fill="#7fb8f0"/><rect x="160" y="55" width="80" height="3" rx="1.5" fill="#0008"/><rect id="pzb" x="160" y="55" width="0" height="3" rx="1.5" fill="#f28a3a"/>
<g id="bossv" opacity="0"><rect width="640" height="220" fill="url(#bvg)"/></g><defs><radialGradient id="bvg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#8a0a0a" stop-opacity=".75"/></radialGradient></defs><text id="mnm" x="440" y="68" text-anchor="middle" font-size="12" fill="#fff" stroke="#0009" stroke-width="3" paint-order="stroke"></text><rect x="400" y="40" width="80" height="6" rx="3" fill="#0008"/><rect id="mhb" x="400" y="40" width="0" height="6" rx="3" fill="#e2483a"/><rect x="400" y="49" width="80" height="3" rx="1.5" fill="#0008"/><rect id="mtb" x="400" y="49" width="0" height="3" rx="1.5" fill="#ffb03a"/><g id="fx"></g>`;C.shown=undefined;C.shownB=undefined;dgI=S.dgRun?S.dgRun.i:-1}
else if(v==='mapidle'){const mi=Math.min(S.bt,4),c=MAPBG[mi];svg=`${BG(c[0],c[1])}${ground()}<g id="hero" transform="translate(300 176)">${hero(true)}<g transform="translate(6 -40) rotate(-60)">${weaponSvg(look(),true)}</g></g><path id="grass" d="M380 176q6-16 12 0q6-18 12 0q6-14 12 0" fill="#3f8a63"/><g id="fx"></g>`}
else if(v==='dgidle'){svg=`${BG('#120a22','#2a1648')}${ground()}<g transform="translate(420 120)"><ellipse id="pt1" rx="40" ry="58" fill="none" stroke="#c890ff" stroke-width="5"/><ellipse id="pt2" rx="26" ry="40" fill="none" stroke="#7fe0c0" stroke-width="3"/><ellipse rx="22" ry="34" fill="#0009"/></g><g transform="translate(290 176)">${hero()}</g><g id="fx"></g>`}
else if(v==='sect'){const t=S.meta.town,own=!!(t&&S.sect.own),n=own?Math.min(8,2+Math.floor(t.disc/5)):4,mission=S.sect.missionPay&&S.time<S.sect.mission;
svg=`${BG()}${ground()}<g transform="translate(400 176)"><rect x="-90" y="-50" width="180" height="50" fill="#123130"/><path d="M-110 -50h220l-24-24h-172z" fill="${own?'#2f8f7a':'#0b1f20'}"/><rect x="-20" y="-36" width="40" height="36" fill="#0b1f20"/><path d="M-100 0h200" stroke="#7a5232" stroke-width="4"/>${own?`<text x="0" y="-56" font-size="13" fill="#f2b632" text-anchor="middle">${(t.name||'宗门').slice(0,6)}</text>`:''}</g>
${[200,600].map(x=>`<g transform="translate(${x} 176)"><path d="M0 0v-70" stroke="#5a3a22" stroke-width="3"/><path id="fl${x}" d="M0 -70h26l-5 8 5 8h-26z" fill="${own?'#f2b632':'#2f8f7a'}"/></g>`).join('')}
${Array.from({length:n},(_,i)=>`<g id="dz${i}" transform="translate(${120+i*50} 176)">${MINI(i%3?'#d6e6ea':'#7fd0b8')}</g>`).join('')}
${mission?`<g id="mar">${[0,1,2,3].map(i=>`<g transform="translate(${-i*22} 0)">${i?MINI('#d6e6ea'):`<g transform="scale(.7)">${hero()}</g>`}</g>`).join('')}</g>`:''}<g id="fx"></g>`}
else if(v==='dong'){const d=S.dong,F=DONG.filter(f=>d.b[f.id]>0);
svg=`<rect width="640" height="220" fill="#0c1716"/><path d="M0 0h640v40c-120 30-200-10-320 10S80 20 0 50z" fill="#081010"/>${dongDeco()}<rect y="176" width="640" height="44" fill="#1a2a28"/><path d="M0 176h640" stroke="#2f8f7a" stroke-width="2"/>
<g transform="translate(320 176)">${SITTER('#2f8f7a')}</g>${fxFull()?'':'<circle id="aura" cx="320" cy="150" r="40" fill="#7fe0c0" opacity=".12"/>'}
${F.map((f,i)=>{/* 手机上左侧被状态条挡住，字也看不清：只在右侧排图标，名称等级看下方卡片 */const mb=innerWidth<=760,x=mb?408+i%5*29:i<7?20+i*32:424+(i-7)*34,y=mb?66+(i/5|0)*31:112;return `<g transform="translate(${x} ${y})"><title>${f.n} ${d.b[f.id]} 级</title><circle r="14" fill="#132826" stroke="#2f8f7a"/><g transform="translate(-10 -10) scale(.65)">${icon(f.ic,'#7fd0b8').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>${mb?'':`<text y="28" font-size="10" fill="#93ada6" text-anchor="middle">${f.n.slice(0,2)}${d.b[f.id]}</text>`}</g>`}).join('')}
${F.length?'':'<text x="320" y="60" font-size="13" fill="#93ada6" text-anchor="middle">洞府空空，去建些设施吧</text>'}<g id="fx"></g>`}
if(v==='combat')svg=svg.replace('<g id="fx"></g>',weather()+'<g id="fx"></g>');svg=svg.replace(/<g id="fx"><\/g>(?![\s\S]*<g id="fx">)/,todLayer()+'<g id="fx"></g>');
el.innerHTML=`<svg viewBox="0 0 640 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${svg}</svg><div class="sbat"><div class="sbl"><div class="sbrow"><span>你</span><span id="sbht" data-tipk="st:hp"></span></div><span class="bar"><i id="sbh"></i></span><div class="sbp" id="sbp" hidden><div class="sbrow"><span class="t" id="sbpt"></span></div><span class="bar"><i id="sbpf"></i></span><div class="sbpe" id="sbpe"></div></div></div><div class="sbr" id="sbr" hidden><div class="sbrow"><span id="sbmn"></span><span id="sbmt"></span></div><span class="bar"><i id="sbmh"></i></span></div>${S.view==='cult'?`<div class="sbj">${jieMarks()}</div>`:''}</div><button class="stc" data-stc="1" aria-label="收起场景">${S.meta.stc?'▾':'▴'}</button><span class="cap">${v==='war'||v==='trib'||warFighting()?'':selfMarch()?'宗主亲征中 · ':busy&&(a?a.sk===v:v==='combat')?'正在 · ':busy?'':'待命 · '}${cap}</span>`;
}
function flashMon(reduce){const mh=document.getElementById('mh');if(!mh||reduce)return;mh.dataset.fl=1;mh.style.filter='brightness(2.2)';setTimeout(()=>{mh.style.filter='';delete mh.dataset.fl},80)}
/* 场景画按 slice 铺满：把 640×220 的画面坐标换算成容器内的像素位置 */
/* 窗口窄时两边会被裁。斩妖时把画面往右挪，只留到妖兽右侧，左边的伙伴就不会被切掉；stLeft 是挪完后看得见的最左边 */
let stPan=0,stLeft=0,stPanAt=0;
function panSync(st,now){if(now-stPanAt<400)return;stPanAt=now;const W=st.clientWidth||640,H=st.clientHeight||220,k=Math.max(W/640,H/220),cut=Math.max(0,(640-W/k)/2),pan=Math.round(clamp(640-cut-512,0,cut));stLeft=Math.round(cut-pan);stPan=pan;const v=st.querySelector('svg[viewBox$=" 640 220"]');if(v&&v.getAttribute('viewBox')!==`${-pan} 0 640 220`)v.setAttribute('viewBox',`${-pan} 0 640 220`)}
function stPos(st,x,y){if(stScene==='combat')x+=stPan;const r=st.getBoundingClientRect(),W=r.width||640,H=r.height||220,k=Math.max(W/640,H/220);return [(W-640*k)/2+x*k,H-220*k+y*k,r,k]}
function spawnText(x,y,txt,col,cls){const st=document.getElementById('stage');if(!st||st.hidden)return;const d=document.createElement('div');d.className='dmg'+(cls?' '+cls:'');d.textContent=txt;d.style.color=col;{const q=stPos(st,x,y);d.style.left=q[0]+'px';d.style.top=q[1]+'px'}st.appendChild(d);setTimeout(()=>d.remove(),950)}
function spawnItem(id,x,y){const st=document.getElementById('stage');if(!st||!id)return;let ic=null;if(id.startsWith&&id.startsWith('g:')){const g=GEAR[id.slice(2)];ic=gearArt(id.slice(2))?gArtIc(id.slice(2)):icon(g.slot==='weapon'?'sword':'robe',g.c)}else if(ITEMS[id])ic=icon(ITEMS[id].ic,ITEMS[id].c);if(!ic)return;const d=document.createElement('div');d.className='fly';d.innerHTML=ic;const q=stPos(st,x,y),r=q[2];d.style.left=q[0]+'px';d.style.top=q[1]+'px';d.style.setProperty('--fx',(r.width*.92-q[0])+'px');d.style.setProperty('--fy',(-q[1])+'px');st.appendChild(d);setTimeout(()=>d.remove(),950)}
function burst(x,y,col,n=8){const g=document.getElementById('fx');if(!g)return;for(let i=0;i<n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');const a=Math.random()*Math.PI*2,s=20+Math.random()*30;c.setAttribute('r',2+Math.random()*2.5);c.setAttribute('fill',col);c.setAttribute('cx',x);c.setAttribute('cy',y);c.style.transition='transform .6s ease-out, opacity .6s';g.appendChild(c);requestAnimationFrame(()=>{c.style.transform=`translate(${Math.cos(a)*s}px,${Math.sin(a)*s-10}px)`;c.style.opacity='0'});setTimeout(()=>c.remove(),650)}}
const setA=(id,attr,val)=>{const e=document.getElementById(id);if(e)e.setAttribute(attr,val)};
function armAngle(p){if(p<.7)return -20-90*(p/.7);if(p<.85)return -110+150*((p-.7)/.15);return 40-60*((p-.85)/.15)}
function bolt(x0,y0,y1){let x=x0,d=`M${x} ${y0}`;for(let y=y0+20;y<y1;y+=20){x+=rnd(-16,16);d+=`L${x} ${y}`}return d+`L${x0} ${y1}`}
/* 一个周期内敲 n 次：返回该次敲击的相位；跨过敲击点时触发一次 */
function strikes(p,n,fn){const ph=(p*n)%1,idx=Math.floor(p*n);if(p<lastP)strikeIdx=-1;lastP=p;if(ph>.72&&idx!==strikeIdx){strikeIdx=idx;fn(idx)}return ph}

/* ---- 战斗法术动画：每门法术按类型播放，命中时再跳伤害数字 ---- */
const HX=214,HY=128,MX=440,MY=128;
function anim(dur,html,upd){const fx=document.getElementById('fx');if(!fx)return;const g=document.createElementNS(NS,'g');g.innerHTML=html;fx.appendChild(g);ANIMS.push({t0:performance.now(),dur,g,upd});upd(0,g)}
const kids=g=>g.children,tr=(e,x,y,r=0,sc=1)=>e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${sc.toFixed(2)})`);
const sub=(f,d,w)=>clamp((f-d)/w,0,1);
function playSpell(id,colOverride){const x=SPLM[id]||(typeof BSM!=='undefined'&&BSM[id])||{fx:'ball',el:'火'},c=colOverride||ELHEX[x.el]||'#fff',big=['lingbao','sanmei','longyan','xuanbing','zhenyue','wuxingmie','hunbao'].includes(id);
switch(x.fx){
case 'ball':{const r=big?13:9;anim(460,`<g><circle r="${r*1.8}" fill="${c}" opacity=".25"/><circle r="${r}" fill="${c}"/><circle r="${r*.45}" fill="#fff" opacity=".8"/></g>${[1,2,3].map(i=>`<circle r="${r*(1-i*.22)}" fill="${c}" opacity="${.5-i*.12}"/>`).join('')}`,(f,g)=>{[...kids(g)].forEach((e,i)=>{const ff=Math.max(0,f-i*.05);tr(e,HX+(MX-HX)*ff,HY-46*Math.sin(ff*Math.PI))})});return 460}
case 'breath':anim(800,Array.from({length:18},(_,i)=>`<circle r="${4+i%4*2}" fill="${i%3?c:'#ffd23a'}"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(f,i/18*.45,.5),sp=((i*37)%13-6)*4;tr(e,HX+(MX-HX)*ff,HY+sp*ff,0,.6+ff);e.setAttribute('opacity',ff>0&&ff<1?(1-ff*.6).toFixed(2):0)})});return 380;
case 'shard':anim(560,[0,1,2].map(()=>`<path d="M-12 -3L14 0L-12 3z" fill="${c}" stroke="#fff" stroke-width=".8"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(f,i*.14,.6);tr(e,HX+(MX-HX)*ff,HY-10+i*10,0,1);e.setAttribute('opacity',ff>0&&ff<1?1:0)})});return 420;
case 'rain':anim(760,Array.from({length:8},()=>`<path d="M-3 -14L0 14L3 -14z" fill="${c}" stroke="#fff" stroke-width=".6"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(f,i*.06,.5);tr(e,MX-42+i*12,-20+(MY+12)*ff);e.setAttribute('opacity',ff>0&&ff<1?1:0)})});return 420;
case 'vine':anim(820,['M410 176C380 140 470 130 430 96','M470 176C500 140 410 130 450 92','M440 178C420 150 462 122 440 82'].map(d=>`<path d="${d}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="140" stroke-dashoffset="140"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{e.setAttribute('stroke-dashoffset',(140*(1-sub(f,i*.08,.45))).toFixed(0));e.setAttribute('opacity',(1-sub(f,.75,.25)).toFixed(2))})});return 400;
case 'rock':{const log=id==='luomu',sc=id==='zhenyue'?2:1;anim(620,log?`<rect x="-30" y="-8" width="60" height="16" rx="6" fill="#8a5a32"/>`:`<path d="M-14 -10l10-8 14 4 6 12-8 10-16 2-10-8z" fill="${c}" stroke="#0004" stroke-width="2"/>`,(f,g)=>{const ff=sub(f,0,.6);tr(g,MX,-30+(MY+10)*ff,ff*120,sc);g.setAttribute('opacity',f<.62?1:0)});return 380}
case 'spike':anim(520,[-30,-10,10,30].map(x=>`<path d="M${MX+x-7} 176L${MX+x} 140L${MX+x+7} 176z" fill="${c}" stroke="#0004"/>`).join(''),(f,g)=>{const k=f<.4?f/.4:f<.7?1:1-(f-.7)/.3;g.setAttribute('transform',`translate(0 ${(176*(1-k)).toFixed(1)}) scale(1 ${k.toFixed(2)})`)});return 220;
case 'sword':case 'thread':{const n=id==='jianqi'?5:id==='gengjin'?3:x.fx==='thread'?3:1;
if(x.fx==='thread'){anim(560,[0,1,2].map(i=>`<path d="M${HX} ${HY-20+i*12}Q330 ${70+i*30} ${MX} ${MY-10+i*8}" stroke="#ffe07a" stroke-width="1.5" fill="none" stroke-dasharray="260" stroke-dashoffset="260"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{e.setAttribute('stroke-dashoffset',(260*(1-sub(f,i*.06,.5))).toFixed(0));e.setAttribute('opacity',(1-sub(f,.8,.2)).toFixed(2))})});return 330}
anim(620,Array.from({length:n},()=>`<g><path d="M-16 -2h26l8 2-8 2h-26z" fill="#e8f6ff" stroke="${c}" stroke-width="1"/><rect x="-22" y="-3" width="6" height="6" fill="#c9a640"/></g>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(f,i*.07,.55),sx=HX-30+i*8,sy=70+i*10,ex=MX-10,ey=MY-6+(i-(n-1)/2)*8;
const xx=f<i*.07?sx:sx+(ex-sx)*ff,yy=f<i*.07?sy:sy+(ey-sy)*ff-30*Math.sin(ff*Math.PI);tr(e,xx,yy,ff<.05?-40:Math.atan2(ey-sy,ex-sx)*57,1);e.setAttribute('opacity',f<.9?1:(1-(f-.9)*10).toFixed(2))})});return 480}
case 'bolt':case 'bolt5':{const cs=x.fx==='bolt5'?['#ffe07a','#7fcf7a','#9cc8ff','#ff8a3a','#d9b07a']:[c],dd=cs.map((_,i)=>bolt(MX-((cs.length-1)*12)+i*24,0,MY+12));
anim(x.fx==='bolt5'?900:460,`<rect width="640" height="220" fill="#fff" opacity="0"/>`+cs.map((cc,i)=>`<path d="${dd[i]}" stroke="${cc}" stroke-width="4" fill="none"/>`).join(''),(f,g)=>{const ks=[...kids(g)];const per=1/cs.length;ks[0].setAttribute('opacity',((f%per)/per<.15?.35:0).toFixed(2));
ks.slice(1).forEach((e,i)=>{const on=f>=i*per&&f<i*per+per*.8;e.setAttribute('opacity',on?(Math.random()>.2?1:.4):0)})});return 120}
case 'soul':anim(720,[0,1,2].map(()=>`<ellipse cx="${MX}" cy="${MY}" fill="none" stroke="${c}" stroke-width="3"/>`).join('')+`<path d="M${MX-14} ${MY-60}q14-10 28 0q-14 10-28 0z" fill="${c}"/><circle cx="${MX}" cy="${MY-60}" r="4" fill="#fff"/>`,(f,g)=>{const ks=[...kids(g)];ks.slice(0,3).forEach((e,i)=>{const ff=sub(f,i*.15,.55);e.setAttribute('rx',(70*(1-ff)+4).toFixed(1));e.setAttribute('ry',(40*(1-ff)+3).toFixed(1));e.setAttribute('opacity',ff>0&&ff<1?(.4+ff*.6).toFixed(2):0)});ks.slice(3).forEach(e=>e.setAttribute('opacity',(Math.sin(f*Math.PI)).toFixed(2)))});return 560;
case 'blood':anim(640,`<path d="M${HX} ${HY}C280 60 330 190 380 110S420 120 ${MX} ${MY}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="320" stroke-dashoffset="320"/><path d="M${HX} ${HY}C280 60 330 190 380 110S420 120 ${MX} ${MY}" stroke="#ffb0a0" stroke-width="2" fill="none" stroke-dasharray="320" stroke-dashoffset="320"/>`,(f,g)=>{[...kids(g)].forEach(e=>{e.setAttribute('stroke-dashoffset',(320*(1-sub(f,0,.7))).toFixed(0));e.setAttribute('opacity',(1-sub(f,.8,.2)).toFixed(2))})});return 450;
case 'circle':anim(760,`<ellipse cx="${MX}" cy="176" fill="none" stroke="${c}" stroke-width="3"/><ellipse cx="${MX}" cy="176" fill="none" stroke="#f2b632" stroke-width="2" stroke-dasharray="6 6"/>${[-40,-14,14,40].map(x=>`<rect x="${MX+x-3}" y="90" width="6" height="86" fill="${c}"/>`).join('')}`,(f,g)=>{const ks=[...kids(g)],k=sub(f,0,.35);ks[0].setAttribute('rx',(60*k).toFixed(1));ks[0].setAttribute('ry',(14*k).toFixed(1));ks[1].setAttribute('rx',(46*k).toFixed(1));ks[1].setAttribute('ry',(10*k).toFixed(1));ks[1].setAttribute('stroke-dashoffset',(f*60).toFixed(0));
ks.slice(2).forEach(e=>{const b=sub(f,.3,.2);e.setAttribute('opacity',(b*(1-sub(f,.75,.25))*.7).toFixed(2));e.setAttribute('transform',`translate(0 ${(86*(1-b)).toFixed(1)}) scale(1 ${b.toFixed(2)})`)});ks[0].setAttribute('opacity',(1-sub(f,.8,.2)).toFixed(2))});return 320;
case 'ring':anim(560,[0,1,2].map(()=>`<ellipse fill="none" stroke="${c}" stroke-width="4"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(f,i*.12,.6);e.setAttribute('cx',(HX+20+(MX-HX-20)*ff).toFixed(1));e.setAttribute('cy',HY);e.setAttribute('rx',(10+20*ff).toFixed(1));e.setAttribute('ry',(26+30*ff).toFixed(1));e.setAttribute('opacity',ff>0&&ff<1?(1-ff*.7).toFixed(2):0)})});return 420;
case 'fist':anim(420,`<g><circle r="12" fill="#ffe07a" opacity=".5"/><circle r="7" fill="#fff"/></g>`+[0,1,2].map(()=>`<ellipse fill="none" stroke="#ffe07a" stroke-width="3"/>`).join(''),(f,g)=>{const ks=[...kids(g)],hit=f>.35;tr(ks[0],MX-20,MY-4,0,hit?1+f:0);ks[0].setAttribute('opacity',hit?(1-f).toFixed(2):0);
ks.slice(1).forEach((e,i)=>{const ff=sub(f,.35+i*.1,.4);e.setAttribute('cx',MX-14);e.setAttribute('cy',MY-4);e.setAttribute('rx',(6+28*ff).toFixed(1));e.setAttribute('ry',(10+40*ff).toFixed(1));e.setAttribute('opacity',ff>0&&ff<1?(1-ff).toFixed(2):0)})});return 150;
case 'qslash':anim(300,[0,1,2].map(i=>`<path d="M${MX-30} ${MY-34+i*22}L${MX+26} ${MY-24+i*22}" stroke="${i==1?'#fff':'#bfe8ff'}" stroke-width="${i==1?3:2}" stroke-linecap="round" stroke-dasharray="60" stroke-dashoffset="60"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{e.setAttribute('stroke-dashoffset',(60*(1-sub(f,i*.12,.3))).toFixed(0));e.setAttribute('opacity',(1-sub(f,.6,.4)).toFixed(2))})});return 120;
case 'heavy':anim(760,`<circle cx="${HX+20}" cy="${HY-30}" fill="#ffe07a" opacity=".6"/><path d="M${MX-60} ${MY-70}Q${MX+20} ${MY-20} ${MX-20} ${MY+56}" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="190" stroke-dashoffset="190"/><path d="M${MX-60} ${MY-70}Q${MX+20} ${MY-20} ${MX-20} ${MY+56}" stroke="#ffcf6a" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="190" stroke-dashoffset="190"/>`,(f,g)=>{const ks=[...kids(g)],ch=sub(f,0,.45);ks[0].setAttribute('r',(4+16*ch).toFixed(1));ks[0].setAttribute('opacity',f<.5?(.3+.5*ch).toFixed(2):0);[ks[1],ks[2]].forEach(e=>{e.setAttribute('stroke-dashoffset',(190*(1-sub(f,.5,.18))).toFixed(0));e.setAttribute('opacity',(1-sub(f,.78,.22)).toFixed(2))})});return 520;
case 'fsword':anim(900,`<g><path d="M-16 -2h26l8 2-8 2h-26z" fill="#e8f6ff" stroke="${c}" stroke-width="1"/><rect x="-22" y="-3" width="6" height="6" fill="#c9a640"/></g>`,(f,g)=>{const e=g.firstChild,sx=HX+6,sy=HY-40,ex=MX-14,ey=MY-6;if(f<.5){const ff=f/.5;tr(e,sx+(ex-sx)*ff,sy+(ey-sy)*ff-34*Math.sin(ff*Math.PI),Math.atan2(ey-sy,ex-sx)*57,1)}else{const ff=(f-.5)/.5;tr(e,ex+(sx-ex)*ff,ey+(sy-ey)*ff+26*Math.sin(ff*Math.PI),180+Math.atan2(sy-ey,sx-ex)*57-180+ff*360,1)}e.setAttribute('opacity',f<.95?1:0)});return 440;
case 'slash':anim(420,[0,1].map(i=>`<path d="M${MX-40} ${MY-50+i*10}Q${MX+10} ${MY-10+i*10} ${MX-10} ${MY+40+i*10}" stroke="${i?'#bfe8ff':'#fff'}" stroke-width="${i?3:6}" fill="none" stroke-linecap="round" stroke-dasharray="130" stroke-dashoffset="130"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{e.setAttribute('stroke-dashoffset',(130*(1-sub(f,.15+i*.05,.35))).toFixed(0));e.setAttribute('opacity',(1-sub(f,.65,.35)).toFixed(2))})});return 200;
case 'kick':anim(460,`<path d="M${MX-60} 170Q${MX} 140 ${MX+50} 172" stroke="#ffe07a" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="140" stroke-dashoffset="140"/><ellipse cx="${MX}" cy="176" fill="#d9b07a" opacity=".5"/>`,(f,g)=>{const ks=[...kids(g)];ks[0].setAttribute('stroke-dashoffset',(140*(1-sub(f,.2,.35))).toFixed(0));ks[0].setAttribute('opacity',(1-sub(f,.6,.4)).toFixed(2));ks[1].setAttribute('rx',(50*sub(f,.4,.5)).toFixed(1));ks[1].setAttribute('ry',(8*sub(f,.4,.5)).toFixed(1));ks[1].setAttribute('opacity',(.5*(1-sub(f,.6,.4))).toFixed(2))});return 240;
case 'step':anim(700,[0,1,2].map(i=>`<g opacity="0"><g transform="translate(0 0)">${hero(false,false,fxFull())}</g></g>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{const ff=sub(f,i*.12,.6);tr(e,HX-14-i*18+ff*6,176,0,1);e.setAttribute('opacity',ff>0&&ff<1?(.35*(1-ff)).toFixed(2):0)})});return 0;
case 'claw':anim(460,[0,1,2].map(i=>`<path d="M${MX-30+i*14} ${MY-40}l26 70" stroke="#ff8a8a" stroke-width="4" stroke-linecap="round" stroke-dasharray="80" stroke-dashoffset="80"/>`).join(''),(f,g)=>{[...kids(g)].forEach((e,i)=>{e.setAttribute('stroke-dashoffset',(80*(1-sub(f,.2+i*.05,.3))).toFixed(0));e.setAttribute('opacity',(1-sub(f,.65,.35)).toFixed(2))})});return 220;
case 'palm':anim(480,`<g><path d="M-14 16v-22c0-4 6-4 6 0v-10c0-4 6-4 6 0v-4c0-4 6-4 6 0v4c0-4 6-4 6 0v12l6-6c3-3 7 0 5 3l-11 17c-3 5-7 6-12 6h-6c-4 0-6-2-6-6z" fill="${c}" stroke="#fff" stroke-width="1.5"/></g>`,(f,g)=>{const ff=sub(f,0,.85);tr(g,HX+(MX-HX)*ff,HY-6,90,1+ff*1.6);g.setAttribute('opacity',f<.88?(.6+ff*.4).toFixed(2):0)});return 410}
return 300}
function playTalisman(c,el){anim(520,`<g><rect x="-9" y="-14" width="18" height="28" fill="#f2d36b" stroke="#c9a640"/><path d="M0 -9v18M-5 -4h10" stroke="${c}" stroke-width="2"/></g>`,(f,g)=>{const ff=sub(f,0,.85);tr(g,HX+(MX-HX)*ff,HY-50*Math.sin(ff*Math.PI),ff*720,1);g.setAttribute('opacity',f<.88?1:0)});return 450}
let lastTickAt=performance.now();
function frame(now){
/* 脚本还没全部载入时先不画：ui2.js 晚到一步，进度条会报错，被存档保护当成读档失败 */
requestAnimationFrame(frame);if(document.readyState==='loading')return;smoothBars(now);if(typeof marchLive==='function')marchLive();
const st=document.getElementById('stage');if(document.hidden||!st||st.hidden)return;
const reduce=RM.matches||!!S.meta.rm;
if(stTrib&&now-stTrib.at>3600){stTrib=null;stKey=''}
if(stKey==='')stageSync();
while(FX.length){const f=FX.shift();
if(f.k==='trib'){if(!reduce){stTrib={at:now,ok:f.ok,xm:f.xm};stKey='';stageSync()}continue}
if(reduce)continue;
if(f.k==='done'){{const a=S.act&&ALLACT[S.act.id];if(a&&a.sk===f.sk&&!reduce){spawnText(560,62,`+${Math.round(xpGain(a))} ${a.sk==='cult'?'修为':'经验'}`,'#bff3e6');if(f.id&&ITEMS[f.id])setTimeout(()=>spawnText(560,92,`+${ITEMS[f.id].n}`,ITEMS[f.id].c),160)}}if(stScene==='cult'||stScene==='shen')burst(320,150,stScene==='shen'?'#e0c8ff':'#bff3e6',12);else if(stScene==='herb')spawnItem(f.id,380,130);else if(stScene==='wood'){burst(400,110,'#7fcf7a',10);spawnItem(f.id,400,120)}else if(stScene==='mine')spawnItem(f.id,430,120);else if(stScene==='forge'){spawnItem(f.id,400,110)}else if(stScene==='ti')burst(320,110,'#ffd76a',8);else if(stScene==='fa')burst(320,130,'#c890ff',12);else if(stScene==='alch'){burst(320,90,'#ffd23a',14);spawnItem(f.id,320,80)}else if(stScene==='fu'||stScene==='zhen'||stScene==='kui'){burst(320,100,'#f2b632',12);spawnItem(f.id,320,90)}}
else if(f.k==='war'){if(stScene==='war'){const M=warM();if(M){const fa=M.hpA/M.hpAm,fb=M.hpB/M.hpBm,fr=170+clamp(fa/(fa+fb+1e-9),.05,.95)*300;spawnText(Math.min(600,fr+60),58+rnd(0,40),'-'+fmt(f.a),'#ffd23a');spawnText(Math.max(40,fr-60),58+rnd(0,40),'-'+fmt(f.b),'#ff8a8a')}}}
else if(f.k==='txt'&&stScene!=='combat')spawnText(320,52,f.v,f.c,'big');
else if(f.k==='item')spawnItem(f.id,380,110);
else if(f.k==='harvest'&&stScene==='farm'){burst(320,160,'#7fcf7a',12);spawnItem(f.id,320,150)}
else if(f.k==='burn'&&stScene==='alch'){burst(320,90,'#333',16);spawnText(320,70,'炸炉','#ccc')}
else if(f.k==='insight')spawnText(320,204,f.t||'有所得','#f2b632');
else if(stScene==='combat'){
if(f.k==='dmg'){if(f.who==='m'){if(f.crit&&f.v){spawnText(440,74,'暴击 -'+f.v,'#ff6a3a','big');burst(440,130,'#ff6a3a',12);if(!reduce){st.style.transform='translate(-4px,2px)';setTimeout(()=>st.style.transform='',110)}}else spawnText(440,80,f.v?'-'+f.v:'闪避','#ffd23a');if(f.v){burst(440,130,'#ffd23a',5);flashMon(reduce)}}else{spawnText(200,80,f.v?'-'+f.v:'闪避','#ff8a8a');if(f.v){st.style.transform='translate(3px,-2px)';setTimeout(()=>st.style.transform='',90)}}}
else if(f.k==='spell'){const col=f.wu?'#ffe07a':ELHEX[f.el]||'#fff',d=playSpell(f.id,f.wu?'#ffe07a':null);if(SPLM[f.id]&&SPLM[f.id].dodge){spawnText(200,60,f.n,'#bfe8ff');continue}if(f.miss){setTimeout(()=>spawnText(f.bs?470:440,f.bs?84:60,f.bs?'未中':`${f.n} · 未中`,'#9fb8b0'),d);continue}setTimeout(()=>{if(f.bs)spawnText(470,84,`${f.crit?'暴击 ':''}-${f.v}`,f.crit?'#ff6a3a':col,f.crit?'big':'');else spawnText(440,60,`${f.crit?'暴击 · ':''}${f.n} -${f.v}`,f.crit?'#ff6a3a':col,f.crit?'big':'');burst(440,120,col,f.bs?6:10);const mh=document.getElementById('mh');if(mh&&!reduce){mh.style.filter='brightness(1.8)';setTimeout(()=>mh.style.filter='',90)}},d)}
else if(f.k==='fu'){const d=playTalisman(f.c||'#d0303a',f.el);setTimeout(()=>{spawnText(440,60,`${f.n} -${f.v}`,'#f2d36b');burst(440,120,f.c||'#f2d36b',10)},d)}
else if(f.k==='mpup'){spawnText(200,70,'+'+f.v+' 灵力','#7fb8f0')}
else if(f.k==='yb'){if(!reduce){const fx=document.getElementById('fx');burst(440,120,'#ff9a3a',24);burst(440,120,'#fff2c0',12)}spawnText(440,50,'妖宝 · '+f.n,'#ff9a3a','big')}
else if(f.k==='beast'||f.k==='pup'||f.k==='bhurt')partnerFx(f,now);
else if(f.k==='txt')spawnText(f.who==='p'?200:440,50,f.v,f.c);
else if(f.k==='heal')spawnText(200,60,'服丹','#7fe0c0');
else if(f.k==='kill')burst(440,130,'#bff3e6',14);}
else if(f.k==='bt'){burst(320,140,'#f2b632',30);btCutscene()}}
ANIMS=ANIMS.filter(an=>{if(!an.g.isConnected)return false;const f=(now-an.t0)/an.dur;if(f>=1){an.g.remove();return false}an.upd(f,an.g);return true});
const t=now/1000,act=S.act;
st.querySelectorAll('.bm').forEach(e=>e.setAttribute('opacity',(.15+.2*Math.sin(t*4)).toFixed(2)));
let p=0;const active=act&&act.sk===stScene&&act.sk!=='combat';
if(active){const a=ALLACT[act.id];if(a)p=clamp((S.prog+(now-lastTickAt)/1000)/dur(a),0,1)}
{const hud=document.getElementById('sbp');if(hud){const a=act&&act.sk!=='combat'&&ALLACT[act.id];hud.hidden=!a;if(a){const d=dur(a);document.getElementById('sbpf').style.width=(p*100).toFixed(1)+'%';const o=a.out&&Object.keys(a.out)[0];const tx=`${a.n||(o?ITEMS[o].n:SK[a.sk].n)} · 还剩 ${Math.max(0,d*(1-p)).toFixed(1)} 秒 · 每次 +${fmt(Math.round(effXpEach(a)))} ${a.sk==='cult'?'修为':'经验'}`;const ht=document.getElementById('sbpt');if(ht.textContent!==tx)ht.textContent=tx;const pe=document.getElementById('sbpe'),nw=performance.now();if(pe&&typeof effHud==='function'&&(!pe._t||nw-pe._t>1000||pe.dataset.h==='')){pe._t=nw;const h=effHud();if(pe.dataset.h!==h){const ox=pe.querySelector('.effx'),st=ox?ox.scrollTop:0;pe.dataset.h=h;setH(pe,h);effFit(pe,st)}}}}}
if(stScene!=='yushou')setA('ingr','transform',`translate(392 ${(112+Math.sin(t*2)*5).toFixed(1)})`);setA('astral','transform',`translate(320 ${(96+Math.sin(t*1.2)*10).toFixed(1)})`);
// 背景劳作的灵兽与傀儡
for(let i=0;i<6;i++){const e=document.getElementById('wk'+i);if(e)e.setAttribute('transform',`translate(${+e.dataset.x+Math.sin(t*.8+i)*6} ${176-Math.abs(Math.sin(t*3+i))*4})`)}
setA('ban','d',`M60 -10h22l${-4+Math.sin(t*3)*2} 8 ${4+Math.sin(t*3)*2} 8h-22z`);
if(stScene==='war'){const M=warM();if(M){const sd=M.seed||0,fa=clamp(M.hpA/M.hpAm,0,1),fb=clamp(M.hpB/M.hpBm,0,1);
let m=clamp(fa/(fa+fb+1e-9)+Math.sin(t*1.3+sd)*.03,.05,.95);
const front=170+m*300;setA('wbar','width',(m*300).toFixed(1));setA('wbar2','x',(m*300).toFixed(1));setA('wbar2','width',((1-m)*300).toFixed(1));
for(let i=0;i<7;i++){const ph=t*5+i*1.3,lunge=Math.max(0,Math.sin(ph))*14;setA('wa'+i,'transform',`translate(${(front-26-i*20+lunge).toFixed(1)} ${(182-Math.abs(Math.sin(ph*1.1))*5).toFixed(1)})`);setA('wb'+i,'transform',`translate(${(front+26+i*20-Math.max(0,Math.sin(ph+1.7))*14).toFixed(1)} ${(182-Math.abs(Math.sin(ph*1.2+1))*5).toFixed(1)})`)}
for(let i=0;i<8;i++)setA('wd'+i,'transform',`translate(${(front-320+Math.sin(t*1.7+i)*40).toFixed(1)} ${(Math.sin(t*3+i)*2).toFixed(1)}) scale(${(1+((t*.6+i*.13)%1)*1.6).toFixed(2)})`);
const ht=t*1.4%3,jump=ht<.6?Math.sin(ht/.6*Math.PI)*46:0;setA('whero','transform',`translate(${(front-60+(ht<.6?ht/.6*40:0)).toFixed(1)} ${(182-jump).toFixed(1)})`);
const k=Math.floor(now/380);if(k!==window.WARK){window.WARK=k;if(!reduce){const i=k%3,x=front+rnd(-24,24),y=rnd(120,160);setA('wsl'+i,'d',`M${x-26} ${y-20}Q${x} ${y+10} ${x+28} ${y-12}`);burst(x,y,k%2?'#fff2c0':'#ff9a6a',6);if(selfMarch()&&ht<.62&&ht>.5){burst(front,130,'#bff3e6',16);setA('flash','opacity',.25)}}}
for(let i=0;i<3;i++){const e=document.getElementById('wsl'+i);if(e)e.setAttribute('opacity',k%3===i?(1-(now%380)/380).toFixed(2):0)}
{const fl=document.getElementById('flash');if(fl)fl.setAttribute('opacity',Math.max(0,(+fl.getAttribute('opacity')||0)-.03).toFixed(2))}
setA('wfa','transform',`translate(34 182) rotate(${Math.sin(t*2)*1.5})`);setA('wfb','transform',`translate(606 182) rotate(${Math.sin(t*2+1)*1.5})`)}}
else if(stScene==='trib'){const e=now-stTrib.at;
setA('cloud','transform',`translate(${Math.sin(t*2)*4} 0)`);
const k=Math.floor(e/700),ph=(e%700)/700;
for(let i=0;i<3;i++){if(ph<.08&&k%3===i&&!reduce){setA('lb'+i,'d',bolt(320+rnd(-30,30),30,130));burst(320,130,'#e6f0ff',10)}setA('lb'+i,'opacity',k%3===i?Math.max(0,1-ph*2.5).toFixed(2):0)}
setA('flash','opacity',ph<.1?(.5*(1-ph*10)).toFixed(2):0);
setA('shield','opacity',(.3+.3*Math.sin(t*10)).toFixed(2));
setA('xm','opacity',stTrib.xm?(.4+.4*Math.sin(t*4)).toFixed(2):0);
if(e>3200)setA('shield','stroke',stTrib.ok?'#f2b632':'#e2483a');}
else if(stScene==='cult'||stScene==='shen'){const ap=active?p:(t*.15)%1;
setA('aura','r',40+28*ap);setA('aura','opacity',(active?.12+.3*ap:.1).toFixed(2));setA('ring','r',54+6*Math.sin(t*2));setA('hero','transform',`translate(320 ${176+Math.sin(t*1.6)*1.5})`);
for(let i=0;i<12;i++){const f=(ap*(active?1:.6)+i/12)%1,ang=i*.5236+t*.25,cl=fxFull(),r=cl?92+60*(1-f):130*(1-f);setA('q'+i,'cx',(320+Math.cos(ang)*r).toFixed(1));setA('q'+i,'cy',(140+Math.sin(ang)*r*.55).toFixed(1));setA('q'+i,'opacity',(f<.15?f/.15:cl?(1-f)*.8:1-f*.6).toFixed(2))}
for(let i=0;i<5;i++)setA('cr'+i,'opacity',(.45+.35*Math.sin(t*2+i)).toFixed(2));
setA('rip','rx',(10+((t*12)%34)).toFixed(1));setA('rip','opacity',(1-((t*12)%34)/34).toFixed(2))}
else if(stScene==='herb'){// 托起灵盘，灵光牵引灵草
const q=active?p:(Math.sin(t)*.5+.5)*.3;setA('arm','transform',`translate(30 ${-48+Math.sin(t*2)*2}) rotate(${(t*60%360).toFixed(0)})`);
setA('beam','opacity',active?(.25+.35*Math.abs(Math.sin(t*4))).toFixed(2):'0');
const lift=active&&q>.7?(q-.7)/.3:0;setA('herb','transform',`translate(${400-lift*40} ${176-lift*60}) rotate(${(Math.sin(t*2)*4).toFixed(1)})`);setA('herb','opacity',(1-lift*.7).toFixed(2))}
else if(stScene==='wood'){// 御剑斩木：飞剑盘旋，两斩一倒
const ph=active&&!reduce?strikes(p<.8?p/.8:.99,2,()=>{burst(432,130,'#d9b07a',6)}):.3;
let x,y,r;if(active&&ph>.6){const k=(ph-.6)/.4;x=360+70*k;y=100+30*k;r=20}else{const a=t*3;x=360+Math.cos(a)*22;y=96+Math.sin(a)*10;r=Math.cos(a)*15}
setA('fsw','transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`);
const fall=active&&p>.82?Math.min(1,(p-.82)/.15):0;setA('tgt','transform',`translate(440 176) rotate(${(fall*75).toFixed(1)})`);setA('tgt','opacity',(1-Math.max(0,fall-.8)*4).toFixed(2))}
else if(stScene==='mine'){// 祭出开山印，三次镇压，碎石飞溅
const ph=active&&!reduce?strikes(p,3,()=>{burst(420,120,'#ffe07a',7)}):.2;
const y=active?(ph<.65?92-10*(ph/.65):82+30*((ph-.65)/.35)):92+Math.sin(t*1.5)*3;/* 宽屏会裁掉画面上沿约 50，开山印不能再高 */setA('seal','transform',`translate(425 ${y.toFixed(1)}) scale(${active?1.2:1})`);
setA('tgt','transform',`translate(${410+(active&&ph>.85?Math.sin(now/15)*2:0)} 150)`)}
else if(stScene==='forge'&&stForge.kind==='ingot'){// 熔矿、倒模、出锭
setA('ffl','transform',`scale(${(1+Math.sin(t*12)*.04).toFixed(3)} ${(1+Math.sin(t*9)*.12+(active?.15:0)).toFixed(3)})`);setA('melt','fill',active?`hsl(${20+20*p},100%,${50+15*p}%)`:'#a0522d');
const pour=active&&p>.55&&p<.85?1:0;setA('pour','opacity',pour);setA('tongs','transform',`translate(34 -44) rotate(${active&&p>.5&&p<.9?-18:0})`);
setA('ing','opacity',active?clamp((p-.6)/.3,0,1).toFixed(2):.3);if(active&&p>.86&&strikeIdx!==9){strikeIdx=9;burst(480,160,stForge.col,8)}if(active&&p<.5)strikeIdx=-1}
else if(stScene==='forge'){// 锤三下，火星四溅，最后淬火；砧上是正在炼的那件
const q=active?Math.min(p/.85,.999):0;const ph=active&&!reduce&&p<.85?strikes(q,3,()=>{burst(392,126,'#ffd23a',9)}):.2;
const ang=active&&p<.85?(ph<.6?-20-90*(ph/.6):-110+140*((ph-.6)/.4)):-20+Math.sin(t*1.5)*4;setA('arm','transform',`translate(6 -40) rotate(${ang.toFixed(1)})`);
setA('heat','opacity',active&&p<.85?(.35*(1-q)).toFixed(2):0);setA('hot','transform',`translate(0 ${-42-(active&&p>.9?(p-.9)/.1*20:0)})`);
const sm=active&&p>.85?(p-.85)/.15:0;setA('steam','opacity',(sm*.7*(1-sm*.5)).toFixed(2));setA('steam','cy',(140-sm*30).toFixed(1));setA('steam','rx',(16+sm*20).toFixed(1))}
else if(stScene==='ti'){const id=act&&act.sk==='ti'?act.id:'t1',kind=(TIK[id]||TIK.t1)[0];
if(kind==='load'){const b=active?Math.sin(p*Math.PI*6)*4:Math.sin(t*2)*2;setA('hero','transform',`translate(320 ${(176+Math.abs(b)).toFixed(1)})`);setA('rock','transform',`translate(0 ${(Math.abs(b)*.5).toFixed(1)})`)}
else if(kind==='thunder'){const ph=active&&!reduce?strikes(p,3,()=>{setA('lb0','d',bolt(320+rnd(-10,10),20,110));burst(320,120,'#e6f0ff',8)}):0;const hit=ph>=.72?1-(ph-.72)/.28:0;setA('lb0','opacity',hit.toFixed(2));setA('flash','opacity',(hit>.8?.3:0));setA('hero','transform',`translate(${320+(hit>.5?Math.sin(now/20)*2:0)} 176)`)}
else if(kind==='post'){const ph=active&&!reduce?strikes(p,4,()=>{burst(364,128,'#c8a070',6)}):.2;const ext=ph>.6&&ph<.85?(ph-.6)/.25:ph>=.85?1-(ph-.85)/.15:0;setA('jab','d',`M6 -40h${(18+ext*22).toFixed(1)}`);setA('post','transform',`translate(372 176) rotate(${(ext>.8?Math.sin(now/15)*2:0).toFixed(1)})`)}
else if(kind==='grind'){const sp=active?2.4:.6;for(let k=0;k<4;k++){const an=t*sp+k*Math.PI/2;setA('gr'+k,'transform',`translate(${(320+Math.cos(an)*38).toFixed(1)} ${(130+Math.sin(an)*14).toFixed(1)}) rotate(${(t*120)%360})`)}if(active&&!reduce)strikes(p,3,()=>burst(320+rnd(-14,14),120,'#ffffff',5))}
else if(kind==='fire'){for(let k=0;k<3;k++)setA('fl'+k,'transform',`translate(${320+(k-1)*34} 178) scale(${(1+Math.sin(t*9+k)*.08).toFixed(3)} ${(1+(active?.25:0)+Math.sin(t*7+k*2)*.14).toFixed(3)})`);setA('fglow','opacity',(active?.22+.12*Math.sin(t*6):.1).toFixed(2))}
else if(kind==='pill'){setA('pring','r',(46+(active?p*14:0)+Math.sin(t*2)*2).toFixed(1));setA('pring','opacity',(active?.6-.4*p:.25).toFixed(2))}
else{for(let i=0;i<4;i++){setA('st'+i,'opacity',(.2+.3*Math.sin(t*2+i)).toFixed(2));setA('st'+i,'transform',`translate(0 ${(-((t*14+i*7)%20)).toFixed(1)})`)}setA('hero','transform',`translate(0 ${((kind==='pool'?-8:-36)+Math.sin(t*1.5)*2).toFixed(1)})`)}}
else if(stScene==='fa'){const id=FAK[act&&act.sk==='fa'?act.id:'fa1']||'fa1',sp=active?1:.3;
if(id==='fa1'){setA('mand','transform',`translate(320 120) rotate(${(t*20*sp)%360}) scale(${(1+.1*Math.sin(t*2)).toFixed(2)})`);setA('mand','opacity',(active?.35+.4*p:.25).toFixed(2))}
else if(id==='fa2'){for(let i=0;i<10;i++){const f=((t*.4*sp)+i/10)%1,a=i*.63+t*.5,r=120*(1-f);setA('dr'+i,'cx',(320+Math.cos(a)*r).toFixed(1));setA('dr'+i,'cy',(132+Math.sin(a)*r*.5).toFixed(1));setA('dr'+i,'opacity',(f<.1?f*10:1).toFixed(2))}setA('core','r',(6+(active?p*8:0)).toFixed(1))}
else if(id==='fa3'){for(let i=0;i<5;i++){const a=t*sp*1.2+i*1.2566;setA('eo'+i,'cx',(320+Math.cos(a)*80).toFixed(1));setA('eo'+i,'cy',(120+Math.sin(a)*30).toFixed(1));setA('eo'+i,'r',(7+2*Math.sin(t*3+i)).toFixed(1))}}
else if(id==='fa4'){setA('rip','rx',(10+((t*14)%110)).toFixed(1));setA('rip','opacity',(1-((t*14)%110)/110).toFixed(2));setA('veins','opacity',(.3+.5*(active?p:.2)).toFixed(2))}
else if(id==='fa5'){const ph=active&&!reduce?strikes(p,2,()=>{setA('lb0','d',bolt(320+rnd(-8,8),20,100));burst(320,110,'#e6f0ff',8)}):0;const hit=ph>=.72?1-(ph-.72)/.28:0;setA('lb0','opacity',hit.toFixed(2));setA('flash','opacity',hit>.8?.3:0)}
else{setA('aura','r',(50+10*Math.sin(t*3)).toFixed(1))}
setA('hero','transform',`translate(320 ${176+Math.sin(t*1.6)*1.5})`)}
else if(stScene==='alch'){const s=active?.8+.5*p:.7;setA('flame','transform',`translate(320 180) scale(${(s+Math.sin(t*12)*.05).toFixed(3)})`);setA('glow','opacity',active&&p>.85?((p-.85)/.15*.6).toFixed(2):0);setA('pill','opacity',active&&p>.88?1:0);setA('pill','cy',(86-(active&&p>.88?(p-.88)/.12*30:0)).toFixed(1))}
else if(stScene==='fu'){const q=active?p:0;
if(document.getElementById('press')){setA('press','transform',`translate(0 ${-40+Math.abs(Math.sin(q*Math.PI*4))*24})`);for(let i=0;i<4;i++)setA('sh'+i,'opacity',q>i*.22+.1?1:0)}
else if(document.getElementById('stick')){const a=t*(active?6:1.5);setA('stick','transform',`translate(${Math.cos(a)*14} ${Math.sin(a)*3})`);setA('ink','rx',(20+(active?q*12:0)).toFixed(1))}
else{setA('frm','stroke-dashoffset',(300*(1-clamp(q/.2,0,1))).toFixed(0));setA('lt','opacity',clamp((q-.2)/.1,0,1).toFixed(2));
const cq=clamp((q-.3)/.45,0,1);setA('ch','stroke-dashoffset',(400*(1-cq)).toFixed(0));setA('ch','fill-opacity',clamp((q-.7)/.1,0,1).toFixed(2));setA('tail','stroke-dashoffset',(80*(1-clamp((q-.78)/.1,0,1))).toFixed(0));
setA('seal','opacity',q>.9?(.5*(1-(q-.9)/.1)).toFixed(2):0);
const bx=q<.2?296+28*Math.sin(q*30):q<.75?300+Math.sin(q*40)*16:310,by=q<.2?70+q*300:q<.75?70+cq*44:118;setA('brush','transform',`translate(${active?bx.toFixed(1):340} ${active?(by-6+Math.sin(t*20)*1.5).toFixed(1):80})`)}}
else if(stScene==='zhen'){const q=active?p:0;setA('zc1','stroke-dashoffset',(943*(1-clamp(q*3,0,1))).toFixed(0));setA('zc2','stroke-dashoffset',(629*(1-clamp(q*3-1,0,1))).toFixed(0));setA('zc3','stroke-dashoffset',(1600*(1-clamp(q*3-2,0,1))).toFixed(0))}
else if(stScene==='kui'){const q=active?p:0;['kp1','kp2','kp3','kp4'].forEach((id,i)=>setA(id,'opacity',(.2+.8*clamp(q*4-i,0,1)).toFixed(2)))}
else if(stScene==='farm'){S.farm.slice(0,8).forEach((pl,i)=>{const g=document.getElementById('crop'+i);if(!g)return;if(!pl.seed){g.innerHTML='';return}const c=CROPS[pl.seed],f=clamp(pl.t/c.t,0,1),h=6+40*f,col=ITEMS[c.out].c;g.innerHTML=`<path d="M0 0V${-h}" stroke="#3f8a63" stroke-width="3"/><path d="M0 ${-h*.4}c-10 0-14-6-14-12 8 0 14 5 14 12zM0 ${-h*.6}c10 0 14-6 14-12-8 0-14 5-14 12z" fill="#5fae6a"/>${f>=1?`<circle cx="0" cy="${-h-6}" r="8" fill="${col}"/>`:''}`})}
else if(stScene==='yushou'){const k=stYs;
if(k==='feed'){const d=active?Math.max(0,Math.sin(t*5))*10:0;setA('bst','transform',`translate(${380-d*.6} ${176+d*.4}) rotate(${(-d*.8).toFixed(1)})`)}
else if(k==='spar'){const ph=active&&!reduce?strikes(p,4,()=>burst(315,130,'#ffd76a',6)):.2;const L1=ph>.55&&ph<.85?Math.sin((ph-.55)/.3*Math.PI):0;setA('hero','transform',`translate(${250+L1*30} 176)`);setA('bst','transform',`translate(${380-(ph<.5?Math.sin(ph/.5*Math.PI)*36:0)} 176)`)}
else if(k==='patrol'){const x=380+Math.sin(t*(active?.9:.4))*150,dir=Math.cos(t*(active?.9:.4))>0?1:-1;setA('bst','transform',`translate(${x.toFixed(1)} ${176-Math.abs(Math.sin(t*6))*4})`);setA('bsf','transform',`scale(${-dir} 1)`)}
else if(k==='pack'){const j=active?12:4;setA('bst','transform',`translate(380 ${176-Math.abs(Math.sin(t*4))*j})`);for(let i=0;i<2;i++)setA('bp'+i,'transform',`translate(${470+i*60} ${176-Math.abs(Math.sin(t*4+1+i))*j})`)}
else if(k==='refine'){setA('bst','transform',`translate(380 ${176-Math.sin(t*1.5)*4})`);setA('bring','r',(50+(active?p*16:0)+Math.sin(t*3)*3).toFixed(1));setA('bring','opacity',(active?.7-.5*p:.3).toFixed(2));setA('ingr','transform',`translate(380 ${(60+(active?p*50:0)).toFixed(1)})`)}
else{setA('bst','transform',`translate(380 ${176-Math.abs(Math.sin(t*3))*(active?16:6)})`);setA('yarm','d',`M8 -44l18 ${(-16-Math.sin(t*4)*8).toFixed(1)}`)}}
else if(stScene==='mapidle'){setA('hero','transform',`translate(${300+Math.sin(t*.7)*30} 176)`);setA('grass','transform',`skewX(${(Math.sin(t*2)*6).toFixed(1)})`)}
else if(stScene==='dgidle'){setA('pt1','transform',`rotate(${(t*40)%360})`);setA('pt2','transform',`rotate(${(-t*60)%360})`);setA('pt1','rx',(40+Math.sin(t*2)*3).toFixed(1))}
else if(stScene==='sect'){const own=S.sect.own&&S.meta.town;
for(let i=0;i<8;i++){const e=document.getElementById('dz'+i);if(!e)continue;const x=120+i*50+Math.sin(t*.5+i*1.7)*22;e.setAttribute('transform',`translate(${x.toFixed(1)} ${176-Math.abs(Math.sin(t*4+i))*2})`)}
[200,600].forEach(x=>setA('fl'+x,'d',`M0 -70h26l${-5+Math.sin(t*3+x)*2} 8 ${5+Math.sin(t*3+x)*2} 8h-26z`));
const mx=((t*30)%760)-60;setA('mar','transform',`translate(${mx.toFixed(1)} 176)`)}
else if(stScene==='dong'){setA('aura','r',(40+8*Math.sin(t*1.5)).toFixed(1));for(let i=0;i<5;i++)setA('cr'+i,'opacity',(.45+.35*Math.sin(t*2+i)).toFixed(2));setA('rip','rx',(10+((t*12)%34)).toFixed(1));setA('rip','opacity',(1-((t*12)%34)/34).toFixed(2))}
else if(stScene==='combat'){
const m=act&&act.sk==='combat'?C.mon:null;
if(m!==C.shown){if(C.shown&&!m&&!reduce){burst(440,130,'#fff',14);spawnText(440,100,'斩','#ffe07a')}C.shown=m;const g=document.getElementById('mh');if(g)g.innerHTML=m?`<g class="mspawn" transform="translate(-58 -116) scale(1.8)">${sprBody(m)}</g>`:'';const nm=document.getElementById('mnm');if(nm)nm.textContent=m?(m.boss?'首领 · ':'')+m.n:'';setA('bossv','opacity',m&&m.boss?1:0)}
setA('portal','opacity',S.dgRun&&!m?(.6+.3*Math.sin(t*6)).toFixed(2):0);setA('portal','transform',`translate(440 130) rotate(${(t*30)%360})`);
if(S.dgRun&&S.dgRun.i!==dgI){dgI=S.dgRun.i;if(!reduce){spawnText(320,40,`第 ${dgI+1} 关`,(DGBG[S.dgRun.id]||DGBG.luoxia)[2]);burst(440,130,(DGBG[S.dgRun.id]||DGBG.luoxia)[2],16)}const cp=st.querySelector('.cap');if(cp)cp.textContent=`正在 · ${DGS.find(d=>d.id===S.dgRun.id).n} · 第 ${dgI+1} 关`}
for(let i=0;i<10;i++)setA('mote'+i,'cx',((i*67+t*(10+i*3))%660-10).toFixed(1)),setA('mote'+i,'cy',(40+((i*37+t*(6+i))%140)).toFixed(1));
for(let i=0;i<26;i++)setA('cw'+i,'cy',(150+(i%3)*5-Math.abs(Math.sin(t*5+i))*3).toFixed(1));
panSync(st,now);const fbs=S.beasts.filter(b=>b.role==='fight'&&b.inj<=S.time),fws=S.pups.filter(p=>p.kind==='war'&&p.fight),fk=fbs.map(b=>b.u+':'+b.tier).join()+'|'+fws.map(p=>p.u).join()+'|'+stLeft;if(fk!==C.shownB){C.shownB=fk;const g=document.getElementById('pb');if(g)g.innerHTML=partnerSvg(fbs,fws)}
const lunge=(at,dir)=>{const d=now-at;return d<320&&!reduce?Math.sin(Math.PI*d/320)*70*dir:0};
setA('ph','transform',`translate(${200+lunge(C.pAt,1)} ${176+Math.sin(t*2)*1.5})`);setA('pw','transform',`translate(6 -40) rotate(${(-35+(now-C.pAt<320&&!reduce?Math.sin(Math.PI*(now-C.pAt)/320)*70:0)).toFixed(1)})`);
setA('mh','transform',`translate(${440+lunge(C.mAt,-1)+knockX(now)} ${176+Math.sin(t*2.4+1)*2})`);
setA('pb','transform','translate(120 176)');partnerFrame(now,t,reduce);
setA('phb','width',(80*clamp(S.hp/maxHp(),0,1)).toFixed(1));setA('pmb','width',(80*clamp(S.mp/maxMp(),0,1)).toFixed(1));setA('pzb','width',(80*clamp((C.zy||0)/zyMax(),0,1)).toFixed(1));
setA('jqr','opacity',C.jq?(.18+.1*Math.sin(t*6)).toFixed(2):0);setA('jqr','r',C.jq?(40+Math.sin(t*3)*4).toFixed(1):40);setA('mhb','width',m?(80*clamp(C.mhp/m.hp,0,1)).toFixed(1):0);const mtp=m?clamp(((C.mt||0)+(act&&!C.frozen&&!C.stun?(now-lastTickAt)/1000:0))/m.spd,0,1):0;setA('mtb','width',(80*mtp).toFixed(1));if(m&&m.boss&&!reduce)setA('bossv','opacity',(.75+.25*Math.sin(t*3)).toFixed(2));
/* 怪物蓄力：出手前身后泛红 */setA('mglow','opacity',m&&!reduce&&mtp>.75?((mtp-.75)*1.6).toFixed(2):0)}
}
requestAnimationFrame(frame);
