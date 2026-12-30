/* 平衡实验室：新方案里、线上还没有的规矩（规格 57）。每一条都由 LABV 里的一个数开关，那个数是 0（或线上原来的数）时和线上一模一样。
   装在游戏脚本后面、sim.js 前面，后台线程和「亲手打」共用。两个大招写进游戏以后，这里对应的那几条就可以拿掉。 */
const labB=()=>Math.min(4,Math.max(0,S.bt));
let LABMV=null;const labDao=new Set(['拳','掌','腿','剑']);
/* 大招放了几次、占首领气血几成、每次凑了几种、乘到几倍：worker.js 每场取走 */let LABDZ={n:0,d:0,f:0,x:0,n9:0,d9:0};
const labNo=(...n)=>n.some(x=>LABV.miss.includes(x));
/* 两个大招是单独的技能（C 2026-12-28 定）：和别的招一样排进顺序、占一格、轮到才出手，有自己的威力、出手用时、消耗，也能合并招位，每多占一位 +10%（C 2026-12-28 18:43 定）。
   五行灭绝看前面接上过几种五行（出过手就算），万武归宗看打中过几门武道，多一种就多乘一次。打中以后都重新数。五行灭绝照样吃手上元素链的加成，自己不接环也不断链。
   威力是 LABV.dz，每个境界各写各的；0 是这一组数里没有这一招。各系各门的练度、灵根根骨、铭刻取平均，万武归宗照样吃破绽的加成 */
const LDZN={wx:5,ww:4};
SPL.push({id:'dz_wx',n:'五行灭绝',k:'fa',el:'',dz:'wx',cost:40,cd:9,kw:{}},{id:'dz_ww',n:'万武归宗',k:'wu',men:'',dz:'ww',zy:50,cd:9,kw:{}});SPL.slice(-2).forEach(x=>{SPLM[x.id]=x;Object.defineProperty(x,'dmg',{get:()=>LABV.dz[x.dz][labB()],enumerable:true})});
MVI.dz_wx=MVI.lian_fin;MVI.dz_ww=()=>`<g transform="scale(1.333)">${TSUI.sm[2]}</g>`;MVA.dz_wx=MVA.lian_fin;MVA.dz_ww=MVA.wanjian||MVA.pojun;
/* 上一次大招以后接上过哪几系、打中过哪几门；换一只妖兽重新数 */
const labDzS=q=>{if(C.dzO!==C.wm){C.dzO=C.wm;C.dzS={}}return C.dzS[q]=C.dzS[q]||new Set()};
/* 多一种就多乘一次（C 2026-12-28 定）：底 × 倍数的（种数减一）次方 */const labDzX=(q,k)=>Math.pow(LABV.dzm[q],Math.max(0,k-1));
function labDzD(sp,lv){const q=sp.dz,n=LABV.dz[q][labB()],E=q==='wx'?lianEls():wuMens(),k=labDzS(q).size,x=labDzX(q,k);LABDZ.f+=k;LABDZ.x+=x;C.dzL={...C.dzL,[q]:x};if(!E.length||!k)return 0;
 return (q==='wx'?labAvg(E,e=>labFaD(n,lv,e)*(1+labOwn('el_',e))*(hasEl(e)?1+RTB*(B.elx?2:1):1))*(1+(k>4?resoF().fin:0))*(LABV.dza?1/* 算系以后和别的法术一样在 spCast 里吃链，这里不再乘一遍 */:(1+lianSum(C.ln.r))*lianF())
  :labAvg(E,p=>n*(1+L('ti')*.03)*labL9(lv,p)*rmP(false,p)*wuP()*guMen(p)*(1+(B.wuElDmg||0)+labOwn('men_',p)))*(1+pozM(pozN()))*wuF())*x}
/* 元素链每环、破绽每多一门：各一个固定的数，不分境界、不分几系几门（C 2026-12-28 定）。0 是照游戏里原来那张表 */
if(typeof LIAN.ring==='number'){LABV.rg=LIAN.ring;LIAN.shX=LIAN.sheng/LIAN.ring;Object.defineProperty(LIAN,'ring',{get:()=>LABV.rg});Object.defineProperty(LIAN,'sheng',{get:()=>LABV.rg*LIAN.shX})}
else{const R=LIAN.ring;Object.defineProperty(LIAN,'ring',{get:()=>LABV.rg>=0?Array.from({length:5},()=>Array(4).fill(LABV.rg)):R})}
{const P=LIAN.poz,by=Array.isArray(P[0]);Object.defineProperty(LIAN,'poz',{get:()=>{const v=LABV.pz,L=v>=0?[0,0,v,v*2,v*3]:null/* 小于 0 是没改过，照游戏里的表；0 就是真关掉 */;return by?L?Array(5).fill(L):P:L||P}})}
/* 专精新规则（C 2026-12-28 定）：LABV.za 开了，整个顺序只排一路才算专精，辅助招、基础战法、大招和不入系不入门的招不算一路；
   没专精的人用到各路招牌效果时只拿 LABV.zf（法术）、LABV.zw（武技）那么多；正好只排两路时另算，拿 zf2、zw2（C 2026-12-28 定）。za 关着时照线上：法术只排一系、武技只排一门，各算各的 */
let LZP={};const labPaths=()=>{const o=ordPlan();if(LZP.o===o)return LZP.s;const s=new Set();o.forEach(x=>{const y=SPLM[x.id],p=x.k==='wu'?y.men:y.el;if(x.on&&!y.aux&&!y.dz&&(x.k==='wu'?labDao.has(p):FA5.includes(p)))s.add(p)});LZP={o,s};return s};
const labDeep=fa=>LABV.za?labPaths().size<=1:(fa?lianEls():wuMens()).length<=1;
const LZJ=['burnK','det','comboP','pojia','zhen','beng','poisK','dushi','tuRf','jyzK'],labZj=p=>{const fa=FA5.includes(p),two=labPaths().size===2,r=fa?two?LABV.zf2:LABV.zf:two?LABV.zw2:LABV.zw;return r===1||labDeep(fa)?1:r};
if(!labNo('一次叠几层')){const o=deepOn;deepOn=p=>LABV.za?labPaths().size===1&&labPaths().has(p):o(p)}
if(!labNo('招牌效果')){const o=wk;wk=k=>LZJ.includes(k)?o(k)*labZj(SGK[k]):o(k)}
/* 本境界的底：五个数，九路共用。写了就取代「各路各境界的底子」那 45 个暗系数 */
if(!labNo('本境界的底')){const o=rmP;rmP=(fa,key)=>{const d=LABV.di[labB()];return d>0?d*duF():o(fa,key)}}
/* 高级法宝升阶的新算法（九路统一那一版）：新阶白板，加上原件比原阶白板多出的那一点；线上是整件按白板的新旧之比放大，多出的那一点也跟着翻倍 */
if(typeof TJWAS==='undefined'){const o=tierBase;tierBase=g=>{const b=GEAR[g.b];if(!LABV.tj||!g.t||g.t===b.tier||mkBlank(g.b)&&!b.from&&!b.zc)return o(g);const sl=b.slot,p=sl==='weapon'?(b.wt||(FA5.includes(wtOf(g))?wtOf(g):'剑')):null,nb=GEAR[BLKID(sl,g.t,b.atk?'剑':p)],ob=GEAR[BLKID(sl,b.tier,b.atk?'剑':p)];if(!nb||!ob)return b;
 const r=Object.assign({},b,{tier:g.t});['atk','def','hp','mp','sp','wsp','crit','dodge'].forEach(k=>{if(b[k]&&nb[k])r[k]=Math.max(0,+(nb[k]+b[k]-(ob[k]||0)).toFixed(4))});return r}}
/* 武技只算招上写的威力：不再另加拳脚攻击、兵器攻击。兵器改成给百分比（每点攻击加多少；0.63% 时一把兵器和同阶法器给法术的差不多）；
   战法、灼烧、中毒的底子也不再看兵器和等级，一律当作 100 分再乘倍率，和招式一样吃等级、熟练、九层和本境界的底（剑意斩是 360 分乘倍率） */
if(!labNo('武技加成')){const o=wuP;wuP=()=>LABV.own?1+(B.melee||0)+aff('atkp')+gSum('wsp')+wAtk()*LABV.wq:o()}
const labFaP=()=>1+(B.spell||0)+gSum('sp')+swordSp();
if(!labNo('持续伤害的底')){const o=meleeMax;meleeMax=()=>LABV.own?100*(1+L('fa')*.03)*labL9(Math.min(9,...ordOn().filter(e=>e.k==='fa'&&!SPLM[e.id].aux).map(e=>splLv(e.id))),'')*rmP(true,'')*labFaP():o()}
{const o=bsAvg;bsAvg=b=>{if(!LABV.own)return o(b);const bb=wBsb(eqG('weapon'));return 100*labL9(bsLv(b.id),b.el||menOf(b))*(b.ty==='fa'?(1+L('fa')*.03)*rmP(true,b.el)*labFaP():(1+L('ti')*.03)*rmP(false,menOf(b))*wuP()*guMul(b))*bsMul(b)*(1+(bb[b.id]||bb[b.adv]||0))}}
/* 每招一次叠几层：LABV.sn[招] 是比线上多几层。带小数的攒着，凑够一层再给，不掷骰子 */
const labPath=sp=>sp.k==='wu'?sp.men:sp.el;
if(!labNo('一次叠几层')){const o=deepN;deepN=p=>{let n=o(p);const x=LABMV&&LABV.sn[LABMV.id];if(x&&labPath(LABMV)===p){const R=C.snR=C.snR||{},t=(R[p]||0)+x,i=Math.floor(t+1e-9);R[p]=t-i;n+=i}return n}}
/* 招式九层才给的那几样（火法多叠一层灼烧、金法连击几率 +20%、武技暴击 +10%）给几成：LABV.k9 开了每练一层给九分之一，关着是九层一次给。
   法术炼法 80 级直接给满。灼烧只认整层，带小数的攒着，凑够一层再给。水法、木法招招都带寒气和毒，多的这一份在游戏里本来就不起作用 */
const labK9=lv=>LABV.k9?Math.min(9,lv)/9:lv>=9?1:0,labK9f=(lv,x)=>{const g=faIdx()>=5?1:labK9(lv);if(x!=='burn'||g>=1||!g)return g;const t=(C.k9R||0)+g,i=Math.floor(t+1e-9);C.k9R=t-i;return i};
/* 每招出手前后：记下是哪一招；碎冰另补一击；记大招打了多少 */
/* 筑基首领的白骨甲（C 2026-12-28 定）：掌法照旧每掌八成几率碎一层，别的招、基础战法每打中 LABV.gj 次碎一层，0 是只有掌法能碎。
   一次出手连着打几下只算一次；灼烧中毒跳伤、反震、反踢、冰爆、剑意斩、灵兽、战傀、符都不算 */
function labGj(men){const b=C.bm;if(!LABV.gj||!b||!b.ar||men==='掌')return;b.gj=(b.gj||0)+1;if(b.gj>=LABV.gj){b.gj=0;b.ar--;ft('骨甲碎','#d8c8a8')}}
{let hit=0;const h=hitMon,o=doBasic;hitMon=(d,src,kw)=>{if(HITBS)hit=1;return h(d,src,kw)};doBasic=(b,m)=>{hit=0;const r=o(b,m);if(hit&&C.mon===m&&C.mhp>0)labGj(menOf(b));return r}}
for(const k in BOSSM)if(BOSSM[k].armor){const t=BOSSM[k].tip;Object.defineProperty(BOSSM[k],'tip',{get:()=>LABV.gj?`开场披两层白骨甲，每 4 秒再加一层（最多 5 层，每层减伤 10%）；掌法打中多半会击碎一层，其他招式每打中 ${LABV.gj} 次击碎一层`:t,enumerable:true})}
/* 打中了（打在护盾上也算）：记下是哪一系、哪一门；大招打中就清掉重新数 */
function LABHIT(sp,wu){labGj(sp.men);if(sp.dz){labDzS(sp.dz).clear();return}const p=labPath(sp);if(wu&&labDao.has(p))labDzS('ww').add(p);if(!wu)labCold(sp)}
{const o=spCast;spCast=(sid,sp,wu,cost,m)=>{const s0=C.sui,fz=C.frozen;LABMV=sp;const h0=C.mhp;/* 接链看出手，没打中也算接上，和元素链一样 */if(!wu&&!sp.dz&&FA5.includes(sp.el)&&!(sp.aux&&LABV.ax))labDzS('wx').add(sp.el);try{o(sid,sp,wu,cost,m)}finally{LABMV=null}if(sp.dz){/* 亲手打时，飘字写上乘到几倍 */if(typeof FX!=='undefined'){const f=FX.findLast(x=>x.id===sid);if(f&&f.n===sp.n)f.n+=` ×${+C.dzL[sp.dz].toFixed(1)}`}LABDZ.n++;LABDZ.d+=Math.max(0,Math.min(h0,h0-C.mhp))/m.hp}
 const sn=LABV.sui[labB()];if(sn>0&&fz>0&&!s0&&C.sui&&C.mhp>0){HITCAT='碎冰';const lv=splLv(sid);hitMon(labFaD(sn,lv,'水')*elMult('水',m,1),'fa',{});HITCAT=''}}}
/* 水修新打法。寒意：LABV.hy 是每秒出手用时给几层，每一招水法打中都给，慢招给得多，取代原来「带寒意的招一次固定几层」；凑够整层再给。
   冰爆：LABV.bz 是冰封结束那一刻炸一下的威力，写了它就取代碎冰（冰封时多挨的那一下不再加重，也不另补一击） */
const labCh0=chillAdd,labHy=sp=>LABV.hy[labB()]>0&&sp&&sp.k==='fa'&&sp.el==='水'&&!sp.aux;
chillAdd=(n,m)=>{if(labHy(LABMV))return;labChill(n,m)};
function labChill(n,m){const f=C.frozen;labCh0(n,m);if(LABV.bz[labB()]>0&&f<=0&&C.frozen>0)C.sui=1}
function labCold(sp){const m=C.mon;if(!m||C.mhp<=0||!labHy(sp))return;const t=(C.hyR||0)+LABV.hy[labB()]*sp.cd/ORD.d,i=Math.floor(t+1e-9);C.hyR=t-i;if(i>0)labChill(i,m)}
function LABTHAW(m){const n=LABV.bz[labB()];if(!(n>0)||!C.mon||C.mhp<=0||!lianEls().includes('水'))return;HITCAT='冰爆';const r=hitMon(labFaD(n,labLv('水',false),'水')*labZj('水')*elMult('水',m,1),'fa',{});HITCAT='';S.st.bingbao=(S.st.bingbao||0)+1;labFx('冰爆','bingbao',r)}
/* 腿修反踢：排了腿法的人每闪开妖兽一击，立刻追加一脚，威力是 LABV.tk。必中，不占出手时间、不耗战意，照样给妖兽叠失衡 */
function LABKICK(m){const n=LABV.tk[labB()];if(!(n>0)||!C.mon||C.mhp<=0||!wuMens().includes('腿'))return;
 HITMEN='腿';HITCAT='反踢';const r=hitMon(n*labZj('腿')*(1+L('ti')*.03)*labL9(labLv('腿',true),'腿')*rmP(false,'腿')*wuP()*guMen('腿')*(1+(B.wuElDmg||0)+(B.men_腿||0)),'ti',{});HITMEN='';HITCAT='';S.st.fanti=(S.st.fanti||0)+1;labFx('反踢','fanti',r)}
const labL9=(lv,p)=>(1+lv*LABV.lay)*(lv<9?1:typeof L9B!=='undefined'?1.3*(1+(L9B[p]??LABV.l9o)):L9);
const labFaD=(n,lv,el)=>n*(1+L('fa')*.03)*labL9(lv,el)*rmP(true,el)*labFaP();
/* 一路的加成里去掉专属妖宝给的那一份 */
const labOwn=(k,e)=>{let v=B[k+e]||0;if(typeof ZSG!=='undefined'){const Z=new Set(ZSG.map(z=>z[e]));for(const sl of SLOTS){const g=eqG(sl);if(g&&Z.has(g.b))v-=((GEAR[g.b].yb||{})[k+e]||0)+((GEAR[g.b].fx||{})[k+e]||0)}}return Math.max(0,v)};
const labLv=(p,wu)=>{let l=9;ordOn().forEach(e=>{const x=SPLM[e.id];if(!x.aux&&(e.k==='wu')===wu&&labPath(x)===p)l=Math.min(l,splLv(e.id))});return l},labAvg=(l,f)=>l.reduce((a,x)=>a+f(x),0)/l.length;
const labFx=(n,id,v)=>{if(!gains)FX.push({k:'spell',v,n,el:'',id,wu:0,crit:C.wc})};
/* 有五行灭绝这一招的境界，五行圆转就不再有 */
{const o=lianFin;lianFin=m=>{if(!(LABV.dz.wx[labB()]>0))o(m)}}
/* 相克那一环的说明：游戏里装的时候就写死了，跟着「相克必暴击加伤」走 */Object.defineProperty(LREL.ke,1,{get:()=>'这一招打中必定暴击 ×'+(1+LIAN.keCr).toFixed(2),configurable:true});
/* 去掉相克（C 12-30 12:09、13:18）：「相克必暴击加伤」是 0 时，元素链里相克的两系挨着只算换了一系，不必定暴击、不记暴击；逆克珠、生克盘换成新效果（规格 58 第四节）。不是 0 时都照线上 */
const labKe0=()=>!(LIAN.keCr>0),
 /* 法术被妖兽的五行克住时乘多少：平时 0.8，戴着逆克珠补回一截，最多补平 */labBk=()=>labKe0()&&ts('ts_nike')?Math.min(1,.8+tv('ts_nike')):.8,
 /* 生克盘：排好的顺序里，既有顺着相生接的一环，又有不顺相生接的一环 */labMix=()=>{const o=lianOf();if(o.mix==null){const v=Object.values(lianLinks());o.mix=v.includes('sheng')&&v.some(x=>x!=='sheng')?'':v.includes('sheng')?'整圈都顺相生，用不上':'顺序里还没有顺相生的一环'}return o.mix},
 /* 这两件现在为什么没起效，起效了是空的 */labTsNo=id=>{if(!labKe0())return '';if(id==='ts_shengke')return labMix();if(id==='ts_nike'){const m=keTgt();return m&&lianEls().some(e=>KE[m.el]===e)?'':'眼前这只不克你的法术'}return ''};
if(!LABV.miss.includes('相克')){const o=lianRel;lianRel=(a,b)=>{const k=o(a,b);return k==='ke'&&labKe0()?'plain':k};
 const N={nike:v=>`法术被妖兽的五行克住时，伤害 ×${Math.min(1,.8+v).toFixed(2)}（不戴是 ×0.80）`,shengke:v=>`顺序里既有顺着相生接的一环，又有不顺相生接的一环时，法术伤害 +${pct(v)}`};for(const k in N){const t=TSTX[k];TSTX[k]=v=>labKe0()?N[k](v):t(v)}
 /* 逆克珠只练一系也有用，不再归元素链 */Object.defineProperty(TSM.ts_nike,'sc',{get:()=>labKe0()?'all':'lian',configurable:true});
 const h=tsHit;tsHit=(k,sp,kw,ln)=>h(k,sp,kw,ln)*(k==='fa'&&B.ts_shengke&&labKe0()&&!labMix()?1+tv('ts_shengke'):1)}
/* 灵气爆的说明写明乘几：放的那一刻灵力剩几成，加 0.5（规矩和线上一样，只是写出来） */if(SPLM.lingbao)Object.defineProperty(SPLM.lingbao,'d',{get:()=>`放的时候灵力越满越痛：灵力满是 ×1.5，见底是 ×0.5，现在是 ×${(clamp((S.mp||0)/maxMp(),0,1)+.5).toFixed(2)}`,enumerable:true,configurable:true});
