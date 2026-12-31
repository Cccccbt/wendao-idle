/* ===================== 五类加成（v0.210.0，规格 58、66） =====================
   你打出的每一下 = 威力 × 境界的底 × 修行 × 熟练 × 大道 ×（1+装备本身）×（1+灵根根骨）×（1+铭刻共鸣）×（1+独特效果）×（1+功法和其他）［× 人王剑］。
   同一类里相加，类和类相乘。招式、招牌打出的、灼烧中毒、反踢反震、战法、大招、攻击符都吃；灵兽、战傀自己打的不吃。
   写「本系法术」「本门武技」的看这一下是哪一路；五行灭绝、万武归宗这种没有自己那一路的，按你排了的几系、几门取平均。
   recalc 时来源按大类归到这五类里（WLC），没归类的伤害条目会记进 WLBAD，tests/wulei.test.js 查它是空的：以后加新来源要先归类。
   数全在 bal.js 的 BAL.wl 和各来源自己的数据里；这里每一类都有一个列出来源的函数，结算和界面用同一份。 */
/* 会加伤害的键 */
const DMGK=/^(dmg|spell|melee|wuElDmg|bossDmg|mobDmg|soul)$|^(el|men)_/;
/* 大类 → 归哪一类：r 灵根根骨，u 独特效果，o 功法和其他；x 修行（人人都有的），l 轮回（跨世的）和说好先照旧的几处，这两种留在原来的地方加 */
const WLC={功法:'o',劫档:'o',洞府:'o',阵法:'o',丹药:'o',灵根:'r',体质:'r',后天体质:'r',先天道体:'r',妖宝:'u',法宝特效:'u',
 神识:'x',炼体阶段:'x',炼法阶段:'x',神识阶段:'x',五行亲和:'x',根底:'x',
 道果:'l',前世道果:'l',跨世挑战:'l',人界收集:'l',转世身份:'l',劫后收获:'l',妖兽研究:'l',奇缘:'l',成就:'l'};
let WLB={r:[],u:[],o:[]},WLN=0,WLBAD=new Set();
/* recalc 用：这一条该不该归进五类。功法里对首领、对小妖的三部先照旧 */
function wlPut(src,nm,k,v,g){const c=WLC[src];if(!c){WLBAD.add(src+'·'+k);return false}if(c==='x'||c==='l'||src==='功法'&&/^(boss|mob)Dmg$/.test(k))return false;if(v)WLB[c].push({src,nm,k,v,g});return true}
const wlReset=()=>{WLB={r:[],u:[],o:[]};WLN++};

/* ---------- 这一下是哪一路 ---------- */
/* 不走招式的那几下算哪一路 */
const WLCAT={反震:'土',冰爆:'水',剑意斩:'剑',反踢:'腿',噬妖藤:'木',悬剑阵:'剑',大手印:'掌'};
let HITP='';/* 攻击符的五行 */
const wlOwn=fa=>fa?lianEls():wuMens();
function wlPath(fa){if(HITP)return HITP;if(WLCAT[HITCAT])return WLCAT[HITCAT];if(fa){const s=HITSP||(CAST&&CAST.k==='fa'?CAST:null);return !s||s.dz?'':s.el||''}
 if(HITMEN)return HITMEN;const s=CAST;return s&&s.k==='wu'&&!s.dz?menOf(s):''}
/* 一条「本系」「本门」给这一下多少份：对上了 1；没有自己那一路的按你排的几路平均 */
const wlFit=(q,p,fa)=>{if(p)return q===p?1:0;const l=wlOwn(fa);return l.includes(q)?1/l.length:0};
function wlK(k,fa,p,m){if(k==='dmg')return 1;if(k==='spell')return fa?1:0;if(k==='melee'||k==='wuElDmg')return fa?0:1;if(k==='soul')return p==='魂'?1:0;
 if(k==='bossDmg')return m&&m.boss?1:0;if(k==='mobDmg')return m&&!m.boss&&!m.pile?1:0;const q=k.slice(k.indexOf('_')+1);return fa===FA5.includes(q)?wlFit(q,p,fa):0}

/* ---------- 一、装备本身 ---------- */
const wlSlots=fa=>['weapon',...(fa?['off','neck']:['hand','ring'])];
/* 一件的三样：升了几品、比本境高几阶、祭炼加劫淬几层 */
const wlG3=g=>[g.q||0,clamp(GEAR[g.b].rw===2?1:gT(g)-(S.bt+1),-2,1),Math.min(10,(g.jx||0)+(g.jl||0))];
const wlG=g=>{const w=BAL.wl.gear[GEAR[g.b].slot];if(!w)return 0;const a=wlG3(g);return a[0]*w[0]+a[1]*w[1]+a[2]*w[2]};
const wlGear=fa=>wlSlots(fa).reduce((a,sl)=>{const g=eqG(sl);return a+(g?wlG(g):0)},0);

/* ---------- 二、灵根根骨 ---------- */
/* 提纯、淬骨每次 per，圆满 full，都只管自己那一路；旧的特殊体质并进来 */
function wlRtRows(){const o=[],R=BAL.wl.rt,ry=(S.gw||{}).ry||{},gy=(S.gw||{}).gy||{};
 for(const e in (S.rootP||{}))if(S.rootP[e])o.push({src:'灵根',nm:e+'灵根提纯',k:'el_'+e,v:R.per*S.rootP[e]});for(const e in ry)if(ry[e]&&S.root.includes(e))o.push({src:'灵根',nm:e+'灵根圆满',k:'el_'+e,v:R.full});
 for(const p in (S.guP||{}))if(S.guP[p]&&guHas(p))o.push({src:'根骨',nm:p+'门淬骨',k:'men_'+p,v:R.per*S.guP[p]});for(const p in gy)if(gy[p]&&guHas(p))o.push({src:'根骨',nm:p+'门圆满',k:'men_'+p,v:R.full});
 return [...o,...WLB.r]}

/* ---------- 三、铭刻共鸣 ---------- */
/* 顺序里排了哪几路（辅助招不算） */
const mkUsed=()=>new Set([...lianEls(),...wuMens()]);
const wlMkSlot=sl=>BAL.wl.mk.each+(BAL.wl.mk.add[sl]||0);
/* 同一路满三件、五件给多少；铭了几种系、几种门给多少 */
const wlSame=p=>{const n=MKC[p]||0,K=BAL.wl.mk;return n>=3?K.r3+(n>=5?K.r5[p]||0:0):0},wlMix=fa=>{const n=(fa?FA5:MENS).filter(p=>MKC[p]).length;return {n,v:(fa?BAL.wl.mk.f:BAL.wl.mk.w)[n]||0}};
function wlMk(fa,p){let s=0;const u=mkUsed();for(const sl of SLOTS){const g=eqG(sl),q=gMk(g);if(q&&u.has(q)&&knowPath(q))s+=wlMkSlot(sl)}return s+wlReso(fa,p)}
/* 共鸣：同一路和几种路，写着的数哪个大用哪个（一样大用几种路的） */
const wlReso=(fa,p)=>{if(NO5)return 0;const r=resoCalc()[fa?'f':'w'];if(r.on==='mix')return r.mix;if(p)return wlSame(p);const l=wlOwn(fa);return l.length?l.reduce((a,q)=>a+wlSame(q),0)/l.length:0};

/* ---------- 四、独特效果 ---------- */
/* 一件的独特效果：w 占多少分量（0 不占），k 只对谁（boss、mob、空着都算），zs 专属妖宝 */
function uqOf(b){const G=GEAR[b];if(G._uq)return G._uq;const W=BAL.wl.uq;let r={w:0,k:''};if(ZSB[b])r={w:W.zs,k:'',zs:1};else if(G.ts)r={w:TSW[b]==='zs'?W.zs:TSW[b]?W.n:0,k:''};
 else{const o=G.yb||G.fx||{},ks=Object.keys(o);if(o.bossDmg)r={w:W.only,k:'boss'};else if(o.mobDmg)r={w:W.only,k:'mob'};else if(ks.some(k=>DMGK.test(k)))r={w:W.n,k:''};else if(o.crit)r={w:W.n,k:'',crit:o.crit}}return G._uq=r}
/* 现在的出招顺序用得上吗。用不上的不占分量，返回一句为什么 */
const dzIn=q=>ordPlan().some(e=>e.on&&SPLM[e.id].dz===q);
const TSNEED={ts_wuxinglun:()=>dzIn('wx')?'':'要把五行灭绝排进顺序',ts_huihuan:()=>dzIn('wx')?'':'要把五行灭绝排进顺序',ts_hunyuan:()=>dzIn('wx')?'':'要把五行灭绝排进顺序',ts_wuding:()=>dzIn('ww')?'':'要把万武归宗排进顺序',
 ts_zhoutian:()=>lianEls().length===5?'':'五系还没排齐',ts_taiji:()=>lianEls().length===5||wuMens().length===4?'':'五系、四门都还没排齐',ts_chunyang:()=>(MKC[lianEls()[0]]||0)>=SLOTS.length?'':'要九件都铭同一系',ts_guiyi:()=>(MKC[lianEls()[0]]||0)>=SLOTS.length?'':'要九件都铭同一系',
 ts_sixiang:()=>lianEls().length>=4?'':'要排四系以上',ts_sancai:()=>lianEls().length>=2?'':'要排两系以上',ts_bailie:()=>wuMens().length>=3?'':'要排三门以上',ts_chansi:()=>'',ts_wanxia:()=>wuMens().length===4?'':'四门还没排齐',
 ts_shengke:()=>{if(tsBoth())return '';const v=Object.values(lianLinks());return v.includes('sheng')?'整圈都顺相生，用不上':'顺序里还没有顺相生的一环'}};
function uqWhy(b){const G=GEAR[b],u=uqOf(b);if(u.zs){const p=ZSB[b][0];return wlOwn(FA5.includes(p)).includes(p)?'':`顺序里没有${p}${FA5.includes(p)?'系法术':'门武技'}`}
 if(G.ts){const s=TSM[b].sc;return !tsUp(s)?TSUI[s][1]:TSNEED[b]?TSNEED[b]():''}
 const o=G.yb||G.fx||{},f=lianEls(),w=wuMens();if(!f.length&&!w.length)return '';const ks=Object.keys(o).filter(k=>DMGK.test(k));if(!ks.length)return '';
 return ks.some(k=>k==='spell'?f.length:k==='melee'||k==='wuElDmg'?w.length:/^el_/.test(k)?f.includes(k.slice(3)):/^men_/.test(k)?w.includes(k.slice(4)):1)?'':'顺序里没有这一路的招'}
/* 专属妖宝全身只算一件：S.zxu 自己选的那件，没选过就是先戴上的（S.zxw 记着戴上的先后） */
/* 换上、脱下以后把先后记下来（recalc 里调） */const zsSync=()=>{const l=SLOTS.map(eqG).filter(g=>g&&ZSB[g.b]).map(g=>g.u),q=(S.zxw||[]).filter(u=>l.includes(u));l.forEach(u=>q.includes(u)||q.push(u));if(q.length||S.zxw)S.zxw=q;if(S.zxu&&!l.includes(S.zxu))delete S.zxu};
function zsWorn(){const l=SLOTS.map(eqG).filter(g=>g&&ZSB[g.b]),q=S.zxw||[];return l.sort((a,b)=>(q.indexOf(a.u)+1||99)-(q.indexOf(b.u)+1||99))}
const zsCur=()=>{const l=zsWorn();return l.find(g=>g.u===S.zxu)||l[0]||null};
function zsPick(u){const g=S.gear.find(x=>x.u===u);if(!g||!ZSB[g.b])return;S.zxu=u;WLN++;log(`专属妖宝换成${gName(g)}起效${C.mon?'，下一只妖兽开始':''}`,'good');force=dirty=true}
/* 分量排给谁：boss、mob 各算一份，都不超过上限；自己点过的先排（S.uqp），再从大到小 */
let UQC={};
function uqPlan(){const o=ordPlan();if(UQC.o===o&&UQC.n===WLN&&UQC.m===MKC)return UQC;UQC={o,n:WLN,m:MKC,L:[],boss:new Set(),mob:new Set(),sum:{boss:0,mob:0}};const z=zsCur(),pr=S.uqp||[];
 SLOTS.forEach(sl=>{const g=eqG(sl);if(!g)return;const u=uqOf(g.b);if(u.zs&&g!==z)return;const why=uqWhy(g.b),x={g,b:g.b,w:u.w,k:u.k,why};UQC.L.push(x)});
 const L=UQC.L.filter(x=>x.w&&!x.why).sort((a,b)=>((pr.indexOf(a.g.u)+1||99)-(pr.indexOf(b.g.u)+1||99))||b.w-a.w);
 for(const t of ['boss','mob'])for(const x of L)if((!x.k||x.k===t)&&UQC.sum[t]+x.w<=BAL.wl.uq.cap+1e-9){UQC.sum[t]+=x.w;UQC[t].add(x.b)}
 for(const x of UQC.L)if(!x.w){UQC.boss.add(x.b);UQC.mob.add(x.b)}return UQC}
const uqTg=m=>{m=m||C.mon||(S.act&&S.act.sk==='combat'?curMon():null);return m&&m.boss?'boss':'mob'};
const uqOn=(b,m)=>uqPlan()[uqTg(m)].has(b);
/* 满了没生效的那几件：对这种对手 */
const uqFull=(b,t)=>{const x=uqPlan().L.find(x=>x.b===b);return !!x&&x.w>0&&!x.why&&(!x.k||x.k===t)&&!UQC[t].has(b)};
function uqPick(u){S.uqp=[u,...(S.uqp||[]).filter(x=>x!==u&&S.gear.some(g=>g.u===x))].slice(0,9);WLN++;const g=S.gear.find(x=>x.u===u);if(g)log(`${gName(g)}的独特效果排到最前`,'good');force=dirty=true}
/* 加暴击的件满了不算 */
const uqCrit=m=>{let v=0;for(const x of uqPlan().L){const u=uqOf(x.b);if(u.crit&&!UQC[uqTg(m)].has(x.b))v+=u.crit}return v};
/* 写死的几条（法宝自己写着「伤害 +N%」的）；看顺序就知道有没有的特殊装备也在这里 */
const TSST={ts_zhoutian:'spell',ts_shengke:'spell',ts_chunyang:'spell',ts_taiji:'dmg',ts_bengshan:'melee'};
function wlUqRows(m){const o=[],on=uqPlan()[uqTg(m)];for(const r of WLB.u){if(r.g&&on.has(r.g.b))o.push(r)}for(const x of UQC.L)if(TSST[x.b]&&on.has(x.b)&&!x.why)o.push({src:'法宝特效',nm:gNm(x.g),k:TSST[x.b],v:tv(x.b),g:x.g});return o}
/* 打起来才知道有没有的几条：sp 是哪一招（没有就空） */
function uDyn(fa,sp){let v=0;if(!UQTS.length)return 0;const c=tsC();if(fa){
  if(UQTS.includes('ts_sixiang')&&C.ln&&C.ln.r.length>=4&&ts('ts_sixiang'))v+=tv('ts_sixiang');if(UQTS.includes('ts_liuhen')&&C.ln&&lianEls().length>1&&C.ln.r.length>=lianEls().length&&ts('ts_liuhen'))v+=tv('ts_liuhen');
  if(c.hh>0&&ts('ts_huihuan'))v+=tv('ts_huihuan');if(sp&&sp.dz==='wx'&&ts('ts_wuxinglun'))v+=tv('ts_wuxinglun');if(sp&&c.dn&&ts('ts_dayan'))v+=tv('ts_dayan')}
 else{const n=pozN();if(n>=3){if(ts('ts_bailie'))v+=tv('ts_bailie');if(ts('ts_chansi'))v+=tv('ts_chansi')}if(n>=4&&ts('ts_wanxia'))v+=tv('ts_wanxia');if(sp&&sp.dz==='ww'&&ts('ts_wuding'))v+=tv('ts_wuding')}
 if(sp&&c.dl&&ts('ts_yinyang'))v+=tv('ts_yinyang');return v}
let UQTS=[];/* 身上戴着的特殊装备，recalc 时记 */
/* 正在打的这一招另外加的（专属妖宝加在一招上的、特殊装备加在一招上的），和别的独特效果相加；放完一招清零 */
let UX=0;const uqAdd=v=>{UX+=v};
/* 把一招另加的那份算成乘多少，给记「上一招」、反震、补一击用：它们打出去时还会再乘一遍写死的那几条 */
const uqR=(fa,sp)=>{const u=1+wlSt(fa,wlSpP(sp),C.mon).u;return (u+UX)/u},wlSpP=sp=>!sp||sp.dz?'':sp.k==='fa'?sp.el:menOf(sp);

/* ---------- 五、功法和其他 ---------- */
/* 宗门四项：入门或开宗；师承按职位、道统按层，取高的；专属玩法；长老或镇宗之宝。哪个宗门都给自己打的全部伤害 */
const SPLAY={ql:()=>Math.max(...['dan','jian','zhen'].map(qlLv)),wf:()=>wfLv(),dd:()=>dhLv(),xh:()=>xhLv(),yl:()=>Math.max(0,...Object.keys(S.ylq||{}).map(ylqLv)),tj:()=>S.jz?Math.min(5,Math.floor(Math.min(1,(S.jz.jy||0)/jzCap(JZMAX))*5+1e-9)):0};
function wlSectRows(){const o=[],K=BAL.wl.sect,t=myTown(),i=inSect()&&!t,add=(nm,v)=>{if(v)o.push({src:'宗门',nm,k:'dmg',v})};
 if(t)add('开宗立派',K.in);else if(i)add('入门',K.in);
 const a=i&&S.sect.master?Math.min(3,S.sect.rank||0):0,l=t?dtLv(t):0,b=l>=5?3:l>=3?2:l>=2?1:0;if(a||b)add(b>a?'道统':'师承',K.rank[Math.max(a,b)-1]);
 let n=0,nm='';for(const id in SPLAY)if(sOn(id)){const x=SPLAY[id]();if(x>n){n=x;nm=SECTM[id].n}}add(nm+'专属玩法',n*K.play);
 if(i&&S.sect.rank>=4)add('长老',K.top);else if(t&&ZZB.some(z=>t.zz&&t.zz[z.id]))add('镇宗之宝',K.top);return o}
/* 妖兽研究：只对这一只 */
const wlRes=m=>m?resB(m).dmg:0;
const wlOtRows=()=>[...WLB.o,...wlSectRows()];

/* ---------- 大道、人王剑 ---------- */
const wlDao=()=>S.law&&LAWM[S.law]&&LAWM[S.law].dao?BAL.wl.dao*lawPts():0;
const wlKing=()=>rwKingOn()?BAL.wl.rw.ci+(S.meta.colTot?rdPow():0):0;

/* ---------- 合起来 ---------- */
let WLT={k:{}};
/* 一路在一种对手面前的各类合计，不含打起来才知道的那几条和妖兽研究 */
function wlSt(fa,p,m){const o=ordPlan();if(WLT.o!==o||WLT.n!==WLN||WLT.m!==MKC||WLT.b!==S.bt)WLT={o,n:WLN,m:MKC,b:S.bt,k:{}};const k=(fa?1:0)+(p||'')+(m?m.pile?2:m.boss?1:0:3);if(WLT.k[k])return WLT.k[k];
 const s=l=>l.reduce((a,r)=>a+r.v*wlK(r.k,fa,p,m),0),x={g:wlGear(fa),r:s(wlRtRows()),k:wlMk(fa,p),u:s(wlUqRows(m)),o:s(wlOtRows()),d:wlDao(),w:wlKing()};x.s=(1+x.g)*(1+x.r)*(1+x.k)*(1+x.d)*(1+x.w);return WLT.k[k]=x}
/* 这一下乘多少 */
function wlMul(fa,p,m,sp,ux=0){const x=wlSt(fa,p,m),u=x.u+uDyn(fa,sp)+ux,o=x.o+wlRes(m);if(BH){bm('wg',1+x.g);bm('wr',1+x.r);bm('wk',1+x.k);bm('wu',1+u);bm('wo',1+o);bm('wd',1+x.d);bm('ww',1+x.w)}return x.s*(1+u)*(1+o)}
/* 显示用：没有对手时的总倍数 */
const wlShow=(fa,p,m)=>{const x=wlSt(fa,p,m||{pile:1});return x.s*(1+x.u)*(1+x.o)};
/* ---------- 人王剑 · 万剑归宗 ---------- */
/* 你自己打出的伤害记一笔（灵兽、战傀不算），每 2 秒把这两秒打出的再打出一份 */
const wjAdd=e=>{if(e>0&&KON)C.wjD=(C.wjD||0)+e};let KON=false;
function wjTick(dt){if(!rwKingOn())return;C.wj=(C.wj||0)+dt;if(C.wj<2)return;C.wj=0;const n=rwN(),q=C.wjD||0;C.wjD=0;if(!n||!q)return;let e=Math.round(q*BAL.wl.rw.sword*n);if(C.msh>0){const a=Math.min(C.msh,e);C.msh-=a;e-=a}e=mDir(e);if(!(e>0))return;C.mhp-=e;C.dmgBy.ti=(C.dmgBy.ti||0)+e;C.fd['万剑归宗']=(C.fd['万剑归宗']||0)+e;ft('万剑 '+fmt(e),'#ffe27a')}
