/* ===================== 五类加成的界面（v0.210.0，规格 58 第十二节、规格 66 第七节） =====================
   算法和来源都在 wulei.js，这里只画：法宝那行「攻击 +N」，装备合计左边的五条，每条的悬停，来源悬停和招式详情里的倍率行。
   五条写着的数就是结算用的数；「最多」是本境界做满能到的。 */
/* 每类一个图标、一个颜色 */
const WLI={
g:['装备本身','#ffd76a','<path d="M20.500 2.500L10.500 14.500 8.500 12.500z" fill="#ffd76a"/><path d="M20.500 2.500L9.800 13.800 8.500 12.500z" fill="#fff3c0"/><path d="M5.500 12l6.500 6.500M7 17.500L3.500 21" stroke="#a8682a" stroke-width="2.300" stroke-linecap="round" fill="none"/><path d="M3.500 21c-1.500.5-1.500 1-1 2" stroke="#e2483a" stroke-width="1.500" fill="none" stroke-linecap="round"/>'],
r:['灵根根骨','#7fdc72','<path d="M12 14V7" stroke="#4fae5a" stroke-width="2"/><path d="M12 8.500Q5 9 4.500 3 11 2.500 12 8.500zM12 8Q18.500 8 19.500 2.500 13 2.500 12 8z" fill="#7fdc92"/><path d="M12 13v8M12 14.500Q8 15 5.500 20M12 14.500Q16 15 18.500 20M9 16.500l-5 .5M15 16.500l5 .5" stroke="#c9955a" stroke-width="1.700" stroke-linecap="round" fill="none"/>'],
k:['铭刻共鸣','#b99aff','<path d="M14.500 3.500l6 6L11 19l-6-6z" fill="#b99aff"/><path d="M14.500 3.500l3 3L8 16l-3-3z" fill="#e4d6ff"/><path d="M5 13l6 6-7.500 1.500z" fill="#7a5ad0"/><path d="M3 22.500h18" stroke="#ff9a5a" stroke-width="1.700" stroke-linecap="round"/>'],
u:['独特效果','#ff8a5a','<circle cx="12" cy="12" r="10" fill="none" stroke="#8a4636" stroke-width="1.500"/><circle cx="12" cy="12" r="7.300" fill="#ff7a4a"/><path d="M13.500 5.800q3.500 5.500 0 12" stroke="#ffc9a8" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="9" cy="9" r="1.700" fill="#ffe4d0"/>'],
o:['功法和其他','#6fc4ff','<path d="M12 5.500Q7.500 2.500 2 4v15q5.500-1.500 10 1.500z" fill="#7fd0b8"/><path d="M12 5.500q4.500-3 10-1.500v15q-5.500-1.500-10 1.500z" fill="#5fb8a0"/><path d="M5 8.500h4M5 12h4M15 8.500h4M15 12h4" stroke="#e8fff6" stroke-width="1.300" stroke-linecap="round"/>'],
d:['大道','#ffe08a','<circle cx="12" cy="12" r="9" fill="none" stroke="#e8c25a" stroke-width="1.500"/><path d="M12 3.500l2.200 6.300 6.300 2.200-6.300 2.200L12 20.500l-2.200-6.300L3.500 12l6.300-2.200z" fill="#ffe9a8"/><circle cx="12" cy="12" r="2.300" fill="#8a6a1a"/>'],
w:['人王剑','#ffc23a','<path d="M12 1.500l2 3.500v10h-4V5z" fill="#ffe48a" stroke="#8a5a10" stroke-width=".8"/><path d="M6.500 15h11v2.300h-11z" fill="#e2483a"/><path d="M11 17.300h2v4.200h-2z" fill="#a8682a"/><path d="M4 8.500l-2 1M4 5l-2-1M20 8.500l2 1M20 5l2-1" stroke="#ffd76a" stroke-width="1.400" stroke-linecap="round"/>'],
x:['修行','#8fe0b0','<path d="M12 3.500a3 3 0 0 1 0 6 3 3 0 0 1 0-6z" fill="#e6c7a0"/><path d="M12 10q5 .5 5.500 6l3 3.500q-4 2-8.500 2t-8.500-2l3-3.500q.5-5.500 5.500-6z" fill="#6fb8a0"/><path d="M8 17.500q4 2 8 0" stroke="#e8fff6" stroke-width="1.300" fill="none" stroke-linecap="round"/>'],
c:['满足条件','#ff9ad0','<path d="M4 12.500l5 5L20 6" stroke="#ff9ad0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="17.500" r="3.300" fill="none" stroke="#ffd0ea" stroke-width="1.500"/>']};
const wli=k=>`<svg viewBox="0 0 24 24" class="ori wli" aria-hidden="true">${WLI[k][2]}</svg>`;
const SLT=['','一','二','三','四','五','六'];
/* 劫淬：锤砧上一道雷纹 */const jlI='<svg viewBox="0 0 24 24" class="ori" aria-hidden="true"><path d="M3 15h15l3-2v3l-4 2.500v3H7v-3L3 17z" fill="#6a7f9a" stroke="#c8dcf5" stroke-width=".9"/><path d="M14 1.500L8 9h4l-2.500 5.500L17 7h-4z" fill="#9cd4ff" stroke="#eaf6ff" stroke-width=".7"/></svg>';
/* ---------- 法宝那一行 ---------- */
/* 这个部位加不加伤害 */
const gHasD=b=>!!BAL.wl.atk.gear[GEAR[b].slot];
/* 点数怎么写：+40 */
const atP=v=>'+'+fmt(Math.round(v));
/* 攻击的图标：兵器两边都加，别的只加一边 */
const gAtkI=g=>({weapon:()=>wli('g'),off:()=>asi('atkf'),neck:()=>asi('atkf'),hand:()=>asi('atkw'),ring:()=>asi('atkw')})[GEAR[g.b].slot]();
/* 一件的几样各给多少：[名, 数] */
const gDmgRows=g=>{const w=BAL.wl.atk.gear[GEAR[g.b].slot];if(!w)return [];const a=wlG3(g),t=atkT(g)-1;return [[tuI+`${SLT[t+1]}阶${GEAR[g.b].rw===2?'，随境界长':'凡品'}`,w.b[t]],[qIc(a[0])+`${QN[a[0]]}，每品 +${w.q[t]}`,a[0]*w.q[t]],[icon('ding','#f2b632')+`祭炼 ${a[1]} 层，每层 +${w.j[t]}`,a[1]*w.j[t]],[jlI+`劫淬 ${a[2]} 次，每次 +${w.j[t]}`,a[2]*w.j[t]]].filter(r=>r[1])};
const gDmgH=g=>gHasD(g.b)?`<span class="gdm">${gAtkI(g)}${gAtkN(g)} ${atP(wlG(g))}</span>`:'';
/* 升品、升阶、祭炼以后：每一项从多少到多少，没变的不写。o 是改了哪几样 */
const gDiff=(g,o)=>{const h={...g,...o},a=gStat(g),b=gStat(h),L=[];if(gHasD(g.b))L.push([gAtkI(g)+gAtkN(g),wlG(g),wlG(h)]);
 for(const [k,n,m] of [['def','防御',1],['hp','气血',1],['eva','身法',EVK]])if(a[k]||b[k])L.push([asi(k)+n,a[k]*m,b[k]*m]);if(gAcc(g))L.push([asi(ACCI[GEAR[g.b].slot])+gAccN(g),gAcc(g),gAcc(h)]);
 const f=v=>v<100?n2(v):fmt(Math.round(v));return L.filter(r=>Math.abs(r[1]-r[2])>.004).map(r=>tpR(r[0],`${f(r[1])} 到 <b>${f(r[2])}</b>`)).join('')};

/* ---------- 五条 ---------- */
const wlSide=()=>{const o=[];if(lianEls().length)o.push(true);if(wuMens().length)o.push(false);return o.length?o:[true,false]},wlP1=fa=>{const l=wlOwn(fa);return l.length===1?l[0]:''},wlSN=fa=>fa?'法术':'武技';
/* 本境界做满是多少；装备本身按高一阶的极品、祭满、兵器淬满三次 */
const wlMax=k=>{const b=balB(),W=BAL.wl;if(k==='g'){const t=b+1;return ['weapon','off','neck'].reduce((a,x)=>{const w=W.atk.gear[x];return a+w.b[t]+3*w.q[t]+(b?(x==='weapon'?13:10)*w.j[t]:0)},0)/atkB()}
 return k==='k'?9*W.mk.each+Object.values(W.mk.add).reduce((a,v)=>a+v,0)+.14:k==='d'?W.dao*LAWSTEP.length:k==='w'?W.rw.ci*2:W.max[k][b]};
/* 一类在一边现在是多少；独特效果按现在的对手是首领还是小妖 */
const uqM=()=>({boss:uqTg()==='boss'}),wlV=(k,fa)=>wlSt(fa,wlP1(fa),k==='u'?uqM():null)[k];
const wlShown=()=>['g','r','k','u','o'].filter(k=>k==='u'||wlMax(k)>0),wlP=v=>(v<0?'-':'+')+pct(Math.abs(v));
/* 独特效果没有上限，不画长条：写现在加了多少，下面排身上那几件，没起效的变暗；要打起来才看得出的写几件 */
const uqVar=x=>x.w&&!x.why&&!TSST[x.b]&&(uqOf(x.b).zs||GEAR[x.b].ts);
function wlBarU(){const s=wlSide(),V=s.map(f=>wlV('u',f)),two=V.length>1&&Math.abs(V[0]-V[1])>5e-4,P=uqPlan(),t=uqTg(),L=P.L.filter(x=>x.w),n=L.filter(uqVar).length;
 return `<div class="wlb" data-tipk="wl:u" style="--c:${WLI.u[1]}">${wli('u')}<div><span class="wlh"><b>${WLI.u[0]}</b><em>${(two?V:[V[0]]).map((v,i)=>`${two?`<i>${wlSN(s[i])[0]}</i>`:''}<b>+${pct(v)}</b>`).join(' ')}${n?`<small> 另 ${n} 件看打法</small>`:''}</em></span>${L.length?`<span class="wlu">${L.map(x=>`<i class="${x.why||(x.k&&x.k!==t)?'off':''}">${gArtIc(x.b)}</i>`).join('')}</span>`:''}</div></div>`}
function wlBar(k){if(k==='u')return wlBarU();const s=wlSide(),V=s.map(f=>wlV(k,f)),two=V.length>1&&Math.abs(V[0]-V[1])>5e-4,mx=wlMax(k),L=two?V:[Math.max(...V)],full=L.every(v=>v>=mx-1e-6),N=v=>k==='g'?atP(v*atkB()):pct(Math.abs(v));
 const num=v=>`<b class="${v<0?'neg':v>=mx-1e-6?'mx':''}">${k==='g'?'':v<0?'-':'+'}${N(v)}</b>`,bar=v=>`<i class="wlt"><i style="width:${(clamp(v/mx,0,1)*100).toFixed(1)}%"></i></i>`;
 return `<div class="wlb${full?' full':''}" data-tipk="wl:${k}" style="--c:${WLI[k][1]}">${wli(k)}<div><span class="wlh"><b>${k==='g'?'装备攻击':WLI[k][0]}</b><em>${two?'':num(L[0])}<small> / ${k==='g'?fmt(Math.round(mx*atkB())):pct(mx)}</small></em></span>${two?L.map((v,i)=>`<span class="wll"><i>${wlSN(s[i])[0]}</i>${bar(v)}${num(v)}</span>`).join(''):bar(L[0])}</div></div>`}
/* 总的那一行：几类乘起来是多少倍 */
function wlTot(){const s=wlSide(),T=s.map(f=>wlShow(f,wlP1(f))),two=T.length>1&&Math.abs(T[0]-T[1])>.005;
 return `<div class="wltt" data-tipk="wl:all"><span>伤害加成</span>${(two?T:[T[0]]).map((v,i)=>`${two?`<i>${wlSN(s[i])[0]}</i>`:''}<b>×${v.toFixed(2)}</b>`).join('')}</div>`}
/* 大道、人王剑单独一乘，有了才列 */
const wlMore=()=>[...(wlDao()>0?['d']:[]),...(rwKingOn()?['w']:[])];
const wlBars=()=>`<div class="wlbs">${wlTot()}${[...wlShown(),...wlMore()].map(wlBar).join('')}</div>`;

/* ---------- 每条的悬停 ---------- */
const wlRow=(ic,n,sub,v,cls)=>`<div class="wlr ${cls||''}">${ic}<span><b>${n}</b>${sub?`<small>${sub}</small>`:''}</span><em>${v}</em></div>`;
const wlLeft=(k,t)=>{const d=wlMax(k)-Math.max(...wlSide().map(f=>wlV(k,f)));return d>1e-4?wlRow(`<span class="wlx">${wli(k)}</span>`,`还差 ${pct(d)}`,t,''):''};
/* 同名的并成一行；一条只给几路里的一路时写平均后的 */
const wlList=(rows,m)=>{const o={},s=wlSide();for(const r of rows){const v=Math.max(...s.map(f=>r.v*wlK(r.k,f,wlP1(f),m))),q=o[r.src+r.nm]=o[r.src+r.nm]||{src:r.src,nm:r.nm,v:0,off:0};q.v+=v;if(!v)q.off+=r.v}return Object.values(o).sort((a,b)=>b.v-a.v)};
const WLT0='同一类里相加，类和类相乘。';
const WLTIP={
all:()=>tpP('这几条乘起来，就是你打出的每一下另外乘多少。招式、战法、灼烧中毒、反踢反震、大招、攻击符都吃'+(S.bt>2?'；灵兽、战傀不吃':S.bt?'；灵兽不吃':'')+'。')+[...wlShown(),...wlMore()].map(k=>tpR(wli(k)+WLI[k][0],wlSide().map(f=>{return '×'+(1+wlV(k,f)).toFixed(2)}).filter((v,i,a)=>a.indexOf(v)===i).join(' / '),'fxe')).join('')+tpP('打起来才有的几条（要看连到第几环、放到第几招的）不在这里，招式详情和战斗日志里写。','dim'),
g:()=>{const T=[...new Set(wlSide().flatMap(wlSlots))],L=T.map(eqG).filter(Boolean),b=balB(),d=(wlMax('g')-Math.max(...wlSide().map(wlGear)))*atkB();let q=0,t=0,j=0;const e=T.length-L.length;for(const g of L){const a=wlG3(g);q+=3-a[0];if(atkT(g)<b+2)t++;if(b)j+=10-a[1]}
 return tpP('一招打多少，按你的攻击算：境界自带一份，法宝往上加。法术看兵器、法器、玉佩，武技看兵器、护腕、灵戒。')+wlSide().map(f=>tpR(asi(f?'atkf':'atkw')+wlSN(f)+'攻击',`${fmt(atkB()+wlPt(f))}（×${(1+wlGear(f)).toFixed(2)}）`,'fxe')).join('')+wlRow(wli('x'),realmName()+'自带','不穿法宝也有',fmt(atkB()),'')
 +T.map(sl=>{const g=eqG(sl);return g?wlRow(gIc(g,sl),gName(g),gDmgRows(g).map(r=>`${r[0].replace(/<svg.*?<\/svg>|<i class="ic".*?<\/i>/g,'')} ${atP(r[1])}`).join('　'),atP(wlG(g)),''):wlRow(gIc(null,sl),GSLOTN[sl]+'没穿',`${SLT[b+1]}阶凡品有 ${atP(BAL.wl.atk.gear[sl].b[b])}`,'—','off')}).join('')
 +(d>.5?wlRow(`<span class="wlx">${wli('g')}</span>`,`还差 ${fmt(Math.round(d))}`,[e&&`${e} 件没穿`,t&&`${t} 件能升到高一阶`,q&&`再升 ${q} 品`,j&&`再祭炼 ${j} 层`].filter(Boolean).join('，'),''):'')},
r:()=>tpP(WLT0+'提纯、淬骨、圆满只管自己那一路，出招顺序里排了几路就取平均。')+(wlList(wlRtRows()).map(r=>wlRow(wli('r'),r.nm,r.v?'':'顺序里没有这一路的招',r.v?wlP(r.v):'—',r.v?'':'off')).join('')||tpP('还没有提纯、淬骨','dim'))+wlLeft('r','到「根骨灵根」提纯、淬骨'),
k:()=>{const u=mkUsed(),L=SLOTS.map(eqG).filter(g=>g&&gMk(g)),R=resoCalc();return tpP(WLT0+'铭的是出招顺序里有的路才算，九路一样多。')+L.map(g=>{const p=gMk(g),ok=u.has(p)&&knowPath(p),sl=GEAR[g.b].slot;return wlRow(gIc(g,sl),gName(g),ok?'':knowPath(p)?`顺序里没有${p}${FA5.includes(p)?'系法术':'门武技'}`:'还不会这一路的招',ok?wlP(wlMkSlot(sl)):'—',ok?'':'off')}).join('')
 +wlSide().map(f=>{const v=wlReso(f,wlP1(f)),r=R[f?'f':'w'];return v?wlRow(tsi(f?'wx':'sm'),r.on==='mix'?`${f?'五行':'四门'}共鸣`:`${f?'同系':'同门'}共鸣`,r.on==='mix'?`铭了 ${r.n} 种`:'',wlP(v)):''}).join('')+wlLeft('k','九件都铭在用的路上，再凑齐共鸣')},
u:()=>{const P=uqPlan(),t=uqTg(),R=wlUqRows(uqM());return tpP(WLT0+`戴着、出招顺序对得上就都生效。现在看的是对${t==='boss'?'首领':'小妖'}。`)
 +P.L.filter(x=>x.w).map(x=>{const y=x.why||(x.k&&x.k!==t?`只对${x.k==='boss'?'首领':'小妖'}`:''),v=Math.max(...wlSide().map(f=>R.filter(r=>r.g===x.g).reduce((a,r)=>a+r.v*wlK(r.k,f,wlP1(f),uqM()),0))),c=((GEAR[x.b].yb||GEAR[x.b].fx||{}).crit)||0;return wlRow(gIc(x.g,GEAR[x.b].slot),gName(x.g),y||(uqVar(x)?'打起来才加，招式详情和战斗日志里写':''),y?'—':v?wlP(v):c?`暴击 +${pct(c)}`:'看打法',y?'off':'')}).join('')},
o:()=>{const m=C.mon||null,q=wlRes(m);return tpP(WLT0)+(wlList(wlOtRows(),m).filter(r=>r.v||r.off).map(r=>wlRow(wli('o'),r.nm,r.nm===r.src?'':r.src+(r.v?'':'，顺序里没有这一路的招'),r.v?wlP(r.v):'—',r.v?'':'off')).join('')||tpP('还没有','dim'))+(q?wlRow(icon('paw','#d9a07a'),'妖兽研究',`只对${m.n}`,wlP(q)):'')+wlLeft('o',`功法、${S.bt?'宗门、':''}丹药、${S.bt?'阵法、':''}妖兽研究都算在这里`)},
d:()=>tpP('单独一乘，法术武技都吃。')+LAWSTEP.filter(x=>x[1]()).map(x=>wlRow(wli('d'),x[0],'',wlP(BAL.wl.dao))).join(''),
w:()=>tpP('人王剑在手时，你打出的全部伤害单独再乘一次。')+wlRow(wli('w'),'剑上','',wlP(BAL.wl.rw.ci))+(S.meta.colTot?wlRow(wli('w'),'人道之力','藏珍收集越多越高',wlP(rdPow())):'')+(rwN()?wlRow(wli('w'),'万剑归宗',`得过 ${rwN()} 种飞剑，每 2 秒把这 2 秒打出的再打出这么多`,wlP(BAL.wl.rw.sword*rwN())):'')};
TIPS.wl=k=>{const f=WLTIP[k];if(!f)return '';const s=wlSide();return `<div class="wltip">${k==='all'?tpH('伤害加成',''):tpH(wli(k)+(k==='g'?'装备攻击':WLI[k][0]),`${s.map(x=>wlV(k,x)).filter((v,i,a)=>a.findIndex(y=>Math.abs(y-v)<5e-4)===i).map(k==='g'?v=>atP(v*atkB()):wlP).join(' / ')} ${k==='u'?'':' / '+(k==='g'?fmt(Math.round(wlMax(k)*atkB())):pct(wlMax(k)))}`)}${f()}</div>`};

/* ---------- 来源悬停、招式详情里的倍率行 ---------- */
/* 一路对一种对手：[{n 名, v 倍, s 来自}]，乘起来就是 wlMul 的数（打起来才有的那几条不算） */
function wlMulRows(fa,p,m){const x=wlSt(fa,p,m||{pile:1}),top=l=>{const o={};for(const r of l){const v=r.v*wlK(r.k,fa,p,m||{pile:1});if(v)o[r.nm]=(o[r.nm]||0)+v}return sNames(o,sp1,4)};
 return [['g',x.g,wlSlots(fa).map(eqG).filter(Boolean).map(g=>`${gNm(g)} ${atP(wlG(g))}`).join('、')+`；${realmName()}自带 ${fmt(atkB())}`],['r',x.r,top(wlRtRows())],['k',x.k,''],['u',x.u,top(wlUqRows(m||{pile:1}))],['o',x.o,top(wlOtRows())],['d',x.d,''],['w',x.w,'']].filter(r=>Math.abs(r[1])>1e-9).map(([k,v,s])=>({n:wli(k)+WLI[k][0],v:1+v,s}))}
/* 三招满足条件时多打的那一份 */
const cxRow=x=>x.cx&&cxNow(x.cx)?[{n:wli('c')+'满足条件',v:1+BAL.cx.v,s:cxTxt(x.cx)}]:[];
const cxM=x=>x.cx&&cxNow(x.cx)?1+BAL.cx.v:1;

/* ---------- 法宝的独门效果：起不起效 ---------- */
/* 穿在身上又没起效的，返回为什么 */
const fxDead=g=>{if(S.eq[GEAR[g.b].slot]!==g.u)return '';return uqWhy(g.b)};
/* 铭刻给什么：伤害，法衣另回血，云靴另带出场招牌 */
const mkTxt=(sl,p)=>`伤害 +${pct(wlMkSlot(sl))}`+(MKCAT[sl]&&mkVal(MKCAT[sl],p)?'，'+mkDesc(MKCAT[sl],p,mkVal(MKCAT[sl],p)):'');
