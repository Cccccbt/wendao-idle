/* ===================== 元素链、专精、破绽、辅助招（v0.171.0，规格 32B） =====================
   法术讲先后：换一系出手接一环，环数最多等于顺序里排了几系；每环让出手的那一招更痛，顺着相生接的一环算双份，
   相克相接的那一招必定暴击；五系顺相生接满五环，补一次收尾一击，清零重接。
   只排一系法术、只排一门武技时没有链和破绽，换成专精：招牌每次多叠一层，层数上限高两层。
   辅助法术不算系：不接环也不断链，和武技、战法夹在中间一样；只排一系伤害法术、再带别系辅助，仍是专精（v0.199）。
   武技讲同时：妖兽身上带着几种武道的伤，武技就痛几分，与先后无关。
   两边互不打断：武技、基础战法、通用招夹在中间，既不加环也不断链。数值都在 data.js 的 LIAN。 */
/* 顺序里真会出手的伤害法术有哪几系、武技有哪几门（按出手先后，不重复） */
/* tf、tw：顺序里法术、武技各占多少出手用时（只看比例） */let LNC={o:null,f:[],w:[],tf:0,tw:0};
function lianOf(){const o=ordPlan();if(LNC.o===o)return LNC;const f=[],w=[];let tf=0,tw=0;o.forEach(x=>{if(!x.on)return;const sp=SPLM[x.id],p=x.k==='fa'?sp.el:sp.men;if(x.k==='fa')tf+=sp.cd;else tw+=sp.cd;if(sp.aux||!(x.k==='fa'?FA5:MENS).includes(p))return;const L=x.k==='fa'?f:w;if(!L.includes(p))L.push(p)});return LNC={o,f,w,tf,tw}}
const lianEls=()=>lianOf().f,wuMens=()=>lianOf().w;
/* 专精：法术全是这一系，或武技全是这一门 */
const deepOn=p=>{const l=FA5.includes(p)?lianEls():wuMens();return l.length===1&&l[0]===p},deepN=p=>deepOn(p)?LIAN.deepN:0,deepC=p=>deepOn(p)?LIAN.deepC:0;
/* 一种状态最多几层；满层触发的也看它 */
const stCap=p=>({火:5+(B.burnCap||0)+zxCap(),水:5,木:WUK.poisCap+(B.poisonCap||0)+mkv('木','cap'),拳:5,掌:5+(B.pojiaCap||0)+mkv('掌','cap'),腿:5,剑:5+(B.jhCap||0)}[p]||0)+deepC(p);
/* 第一次触发可以早一点的：水、拳 */
const stFull=(p,n0,used)=>used?stCap(p):Math.min(stCap(p),n0);
const lianRel=(a,b)=>SHENG[a]===b?'sheng':KE[a]===b||KE[b]===a?'ke':'plain';
/* 链的状态 C.ln：el 上一招是哪一系，r 已接的环 [{el,k}]，最多留环数上限那么多 */
const lianNew=()=>({el:'',r:[],fin:0}),lianMax=()=>{const n=lianEls().length;return n>1?n+(B.ts_liuhen?1:0):0};
const lianSum=r=>r.reduce((a,x)=>a+tsRing(x,r.length),0);
/* 一招法术接上链：改链的状态，返回这一招的加成、是否必暴击、是否接满一圈 */
function lianStep(ln,el){const mx=lianMax();if(!mx||!FA5.includes(el))return {m:0,ke:false,fin:false};
 let ke=false;ln.nw=0;if(ln.el&&ln.el!==el){ln.nw=1;ln.c=(ln.c||0)+1;const k=lianRel(ln.el,el);ke=k==='ke';ln.r.push({el,k});if(ln===C.ln&&B.ts_liangyi)tsC().ly=(tsC().ly||0)+1;while(ln.r.length>mx)ln.r.shift()}ln.el=el;
 const sh=ln.r.length&&ln.nw&&ln.r[ln.r.length-1].k==='sheng',m=lianSum(ln.r),fin=lianEls().length===5&&(ln.c||0)>=5&&ln.r.slice(-5).every(x=>x.k==='sheng');if(fin){ln.c=0;const q=tsLeft();ln.r=q?ln.r.slice(-q):[];ln.fin++}return {m,ke,fin,sh}}
/* 多系、多门同修时每一招的底子（强度表见 BALANCE.md） */
const lianBt=()=>Math.min(4,Math.max(0,S.bt));
/* 一环加多少：看境界、看顺序里排了几系，排得越多每环越值钱；没排够两系的照两系报 */
const lianV=(k,n=lianEls().length)=>LIAN.ring[lianBt()][Math.min(5,Math.max(2,n))-2]*(k==='sheng'?LIAN.shX:1);
const lianF=()=>{const l=lianEls(),n=l.length;if(n<2)return 1;return (n===2&&lianRel(l[0],l[1])==='ke'?LIAN.ke2:LIAN.f[n-2])[lianBt()]};
const wuF=()=>{const n=wuMens().length;return n<2?1:LIAN.w[n-2][lianBt()]};
/* 破绽：这几秒里挨过几门武技（只数排进顺序的那几门；崩解、倒地、剑意斩把层数用掉了也还算着）。正在打的这一门也算（v0.194：一场只打几秒，不然前几招都是空的） */
const pozL=()=>{const W=C.wm||{},l=wuMens();return l.length>1?l.filter(m=>m===HITMEN&&!HITBS||W[m]!=null&&(C.ft||0)-W[m]<pozT()):[]},pozT=()=>LIAN.pozT*(1+resoW().t)*(B.ts_chansi?1+tv('ts_chansi'):1),pozN=()=>pozL().length,pozM=n=>(LIAN.poz[lianBt()][Math.min(4,n)]||0)+(n>1?resoW().m*(n-1):0)+(n>1&&B.ts_chansi?tv('ts_chansi2')*(n-1):0)+(n>=4&&B.ts_wanxia?tv('ts_wanxia'):0);
/* 辅助招的效果：筑基、金丹、元婴、化神各一个数 */
const auxV=x=>x.v[Math.min(3,Math.max(0,S.bt-1))];
function auxDo(x){const v=auxV(x);
 if(x.aux==='mp')S.mp=Math.min(maxMp(),S.mp+maxMp()*v);
 else if(x.aux==='cd')C.fast={n:x.n2,v};
 else if(x.aux==='hp'){const mx=maxHp();S.hp=Math.min(mx,S.hp+mx*v)}
 else if(x.aux==='sh')C.sh=Math.max(C.sh||0,Math.min((C.sh||0)+maxHp()*v,maxHp()*LIAN.shMax));
 else if(x.aux==='dm')C.zhu={n:x.n2,v}}
/* 助燃：接下来几招的伤害；锐金：接下来几招的出手用时 */
const zhuUse=()=>{const z=C.zhu;if(!z||!z.n)return 1;z.n--;return 1+z.v},fastUse=()=>{const z=C.fast;if(!z||!z.n)return 1;z.n--;return 1-z.v};
/* 锐金期间法术的灵耗按同样的比例少（法修缺的多半是灵力，只快不省等于没用） */
const fastMp=()=>C.fast&&C.fast.n?1-C.fast.v:1;
/* 收尾一击：约等于顺序里最重的那一招法术，不耗灵力，必中 */
function lianFin(m){let d=0;spSet().forEach(id=>{const x=SPLM[id];if(x.k==='fa'&&x.dmg&&FA5.includes(x.el))d=Math.max(d,spRaw(x))});if(!d||!C.mon||C.mhp<=0)return;
 HITCAT='五行圆转';let r=hitMon(d*LIAN.fin*(1+resoF().fin)*lianF(),'fa',{});if(B.ts_wuxinglun&&C.mhp>0)r+=hitMon(d*LIAN.fin*(1+resoF().fin)*lianF()*tv('ts_wuxinglun'),'fa',{});HITCAT='';if(B.ts_hunyuan)S.mp=Math.min(maxMp(),S.mp+maxMp()*tv('ts_hunyuan'));S.st.lianFin=(S.st.lianFin||0)+1;if(!gains)FX.push({k:'spell',v:r,n:'五行圆转',el:'',id:'lian_fin',wu:0,crit:C.wc})}

/* ===================== 界面 ===================== */
const LIANMV={id:'lian_fin',n:'五行圆转',k:'fa',el:''},SHO=['金','水','木','火','土'];/* 顺相生走一圈 */
/* 相克送的暴击乘多少（自己打出的暴击另算，不叠加），和 core.js hitMon 同一套 */
const keX=()=>1+LIAN.keCr+(ts('ts_nike')?tv('ts_nike'):0);
const LREL={sheng:['相生','这一环加倍'],ke:['相克','这一招打中必定暴击 ×'+(1+LIAN.keCr).toFixed(2)],plain:['换系','接一环']};
/* 辅助招做什么：说明、战斗里飘的字 */
/* 辅助招的效果逐条列出，每条一个图标：[图标, 名, 值] */
const auxRows=x=>{const p=pct(auxV(x)),n=x.n2?`接下来 ${x.n2} 招`:'';return {mp:[[asi('mp'),'立刻回灵力','上限的 '+p]],cd:[[ori('clk'),n+'出手用时','-'+p],[asi('mp'),n+'法术灵耗','-'+p]],hp:[[asi('hp'),'立刻回气血','上限的 '+p]],sh:[[fxIc('sh'),'凝护盾','气血上限的 '+p],[fxIc('msh'),'最多叠到',pct(LIAN.shMax)]],dm:[[fxIc('zhu'),n+'伤害','+'+p]]}[x.aux]||[]};
const auxTxt=x=>{const p=pct(auxV(x));return {mp:`立刻回灵力上限的 ${p}`,cd:`接下来 ${x.n2} 招出手用时、灵耗都 -${p}`,hp:`立刻回气血上限的 ${p}`,sh:`凝护盾，厚气血上限的 ${p}（最多叠到 ${pct(LIAN.shMax)}）`,dm:`接下来 ${x.n2} 招伤害 +${p}`}[x.aux]||''};
const auxPop=x=>{const v=auxV(x);return {mp:`灵力 +${fmt(Math.round(maxMp()*v))}`,cd:`出手、灵耗 -${pct(v)}`,hp:`气血 +${fmt(Math.round(maxHp()*v))}`,sh:`护盾 +${fmt(Math.round(maxHp()*v))}`,dm:`伤害 +${pct(v)}`}[x.aux]||x.n};
/* 过这一关悟出哪些 */const auxGate=n=>{const L=SPL.filter(x=>x.aux&&S.root.includes(x.el)===(n===AUXG[0]));return `辅助法术${L.map(x=>`「${x.n}」`).join('')}`};
/* 接链的只有打伤害的五系法术 */const lianSp=id=>{const x=SPLM[id];return x.k==='fa'&&!x.aux&&FA5.includes(x.el)};
/* 顺序里每招法术和前一招法术的关系（首尾相接）：{招位下标: sheng|ke|plain}；只有一系时是空的 */
function lianLinks(){const o={};if(!lianMax())return o;const F=ordOn().filter(e=>lianSp(e.id));F.forEach((e,i)=>{const a=SPLM[F[(i+F.length-1)%F.length].id].el,b=SPLM[e.id].el;if(a!==b)o[e.i]=lianRel(a,b)});return o}
/* 链转起来以后平均每招加多少、一轮几次相克、几次圆转 */
function lianAvg(){const F=ordOn().filter(e=>lianSp(e.id)).map(e=>SPLM[e.id]);if(!lianMax())return null;const ln=lianNew();let m=0,n=0,ke=0,fin=0;for(let r=0;r<12;r++)F.forEach(x=>{const s=lianStep(ln,x.el);if(r<2)return;if(x.dmg){m+=s.m;n++}if(s.ke)ke++;if(s.fin)fin++});return {m:n?m/n:0,ke:ke/10,fin:fin/10}}
/* 按相生重排：每轮各系出一招，同系多出来的紧挨着放；武技和用不了的留在原来的格子。返回新顺序，.sn 是跟着招走的占位数 */
function lianSorted(){const on=ordOn().filter(e=>e.k==='fa'),L=on.map(e=>e.i),by={},no=[],sn=spnL();L.forEach(i=>{const e=SPLM[S.spells[i]].el;FA5.includes(e)?(by[e]=by[e]||[]).push(i):no.push(i)});const es=SHO.filter(e=>by[e]);if(es.length<2)return null;
 const r=Math.min(...es.map(e=>by[e].length)),o=[];for(let k=0;k<r;k++)es.forEach(e=>{const n=by[e].length,a=Math.floor(k*n/r),b=Math.floor((k+1)*n/r);o.push(...by[e].slice(a,b))});
 const q=[...o,...no],s=[...S.spells];s.sn=[...sn];on.forEach((e,i)=>{s[e.i]=S.spells[q[i]];s.sn[e.i]=sn[q[i]]});return s}
/* 五行环：外圈是相生、里面的五角是相克；亮着的是你排的几系，粗线是顺序里真接上的环。live 时照战斗里的链画 */
function lianRing(live){const els=lianEls(),P=SHO.map((e,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return [60+44*Math.cos(a),60+44*Math.sin(a)]}),ix=e=>SHO.indexOf(e),use={};
 if(!live){const F=ordOn().filter(e=>lianSp(e.id)).map(e=>SPLM[e.id].el);F.forEach((b,i)=>{const a=F[(i+F.length-1)%F.length];if(a!==b)use[a+b]=lianRel(a,b)})}
 const seg=(a,b,k)=>{const [x1,y1]=P[ix(a)],[x2,y2]=P[ix(b)],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,u=use[a+b]||(k==='ke'&&use[b+a]);return `<line class="${k}${u?' on':''}" data-e="${a}${b}" x1="${(x1+ux*15).toFixed(1)}" y1="${(y1+uy*15).toFixed(1)}" x2="${(x2-ux*17).toFixed(1)}" y2="${(y2-uy*17).toFixed(1)}" marker-end="url(#lr${k}${u?1:0})"/>`};
 const nd=SHO.map((e,i)=>{const [x,y]=P[i],on=els.includes(e);return `<g class="lrn${on?' on':''}" data-n="${e}"${live?'':tipA(`${e}生${SHENG[e]}：${e}后面接${SHENG[e]}，这一环加倍 +${pct(lianV('sheng'))}\n${e}克${KE[e]}：两系相接必定暴击；${e}系法术打${KE[e]}属妖兽 ×1.30，打${keBy(e)}属 ×0.80`)}><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" style="--e:${ELC[e]}"/><text x="${x.toFixed(1)}" y="${(y+4.7).toFixed(1)}">${e}</text></g>`}).join('');
 const mk=(id,c)=>`<marker id="lr${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0,0L10,5L0,10z" fill="${c}"/></marker>`,mx=lianMax();
 return `<div class="lring${live?' live':''}" ${live?'id="lring"':''}${tipA(live?(mx?'五行环：亮着的是已经接上的环':'只排了一系，没有元素链'):'五行环：外圈箭头是相生，里面的是相克。亮着的是你排的几系，粗线是顺序里接上的环')}><svg viewBox="0 0 120 120"><defs>${mk('sheng0','#4c625e')}${mk('sheng1','#8fe08a')}${mk('ke0','#4a4140')}${mk('ke1','#ff8a6a')}</defs>${SHO.map(e=>seg(e,KE[e],'ke')).join('')}${SHO.map(e=>seg(e,SHENG[e],'sheng')).join('')}${nd}${live?`<text class="lrc" x="60" y="65">${mx?'0':''}</text>`:''}</svg></div>`}
/* 战斗里逐帧：接上的环亮起来，中间写现在几环 */
function lianLive(){const e=document.getElementById('lring');if(!e)return;const ln=C.ln||{r:[],el:''},mx=lianMax(),k=ln.r.map(x=>x.el+x.k[0]).join('')+'|'+ln.el+'|'+mx+'|'+ln.fin;if(e.dataset.k===k)return;e.dataset.k=k;
 const on=ln.r.map(x=>x.el);e.querySelectorAll('.lrn').forEach(g=>{const q=g.dataset.n;g.setAttribute('class','lrn'+(on.includes(q)?' on':'')+(ln.el===q?' cur':''))});
 const L=ln.r,a=[];L.forEach((x,i)=>{if(i)a.push(L[i-1].el+x.el)});e.querySelectorAll('line').forEach(l=>{const d=l.dataset.e,u=a.includes(d)||l.classList.contains('ke')&&a.includes(d[1]+d[0]),t=l.classList.contains('ke')?'ke':'sheng';l.setAttribute('class',t+(u?' on':''));l.setAttribute('marker-end',`url(#lr${t}${u?1:0})`)});
 const t=e.querySelector('.lrc');if(t)t.textContent=mx?L.length:'';e.dataset.tip=!mx?'只排了一系，没有元素链':`元素链 ${L.length} / ${mx} 环：法术伤害 +${pct(lianSum(L))}\n${L.map(x=>`${x.el}（${LREL[x.k][0]}）`).join(' → ')||'换一系出手就接上第一环'}${lianEls().length===5?`\n五环都顺着相生时补一击「五行圆转」${ln.fin?`，这一场已经 ${ln.fin} 次`:''}`:''}`}
