/* 平衡实验室：新方案里、线上还没有的规矩（规格 57）。每一条都由 LABV 里的一个数开关，那个数是 0（或线上原来的数）时和线上一模一样。
   装在游戏脚本后面、sim.js 前面，后台线程和「亲手打」共用。两个大招写进游戏以后，这里对应的那几条就可以拿掉。 */
const labB=()=>Math.min(4,Math.max(0,S.bt));
let LABMV=null,LABFIN=0;const LABSET={o:null,s:null};
/* 大招（线上是五行圆转）放了几次、占首领气血几成：labDz 记账，worker.js 每场取走 */let LABDZ={n:0,d:0};const labDz=r=>{LABDZ.n++;if(C.mon)LABDZ.d+=Math.max(0,r)/C.mon.hp};
const labNo=(...n)=>n.some(x=>LABV.miss.includes(x));
/* 元素链每环、破绽：每个境界一张表，写法和九路统一那一版一样。线上现在是不分境界的一个数，先铺成一样的 */
if(typeof LIAN.ring==='number'){const r=LIAN.ring,s=LIAN.sheng,R=LABV.ring=Array.from({length:5},()=>[r,r,r,r]);LIAN.shX=s/r;
 const v=()=>R[labB()][Math.min(5,Math.max(2,lianEls().length))-2];Object.defineProperty(LIAN,'ring',{get:v});Object.defineProperty(LIAN,'sheng',{get:()=>v()*LIAN.shX})}
else LABV.ring=LIAN.ring;
if(typeof LIAN.poz[2]==='number'){const p=LIAN.poz,T=LABV.poz=Array.from({length:5},()=>[...p]);Object.defineProperty(LIAN,'poz',{get:()=>T[labB()]})}else LABV.poz=LIAN.poz;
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
/* 每招出手前后：记下是哪一招；碎冰另补一击；四门凑齐放万武归宗 */
const labDao=new Set(['拳','掌','腿','剑']);
/* 打中了（打在护盾上也算）。四门各中过一次就记下来，等这一招收完再放 */
function LABHIT(sp,wu){if(!wu){labCold(sp);return}if(!labDao.has(sp.men)||!(LABV.dz.ww[labB()]>0)||wuMens().length<4)return;if(LABSET.o!==C.wm||!LABSET.s){LABSET.o=C.wm;LABSET.s=new Set()}LABSET.s.add(sp.men);if(LABSET.s.size>=4){LABSET.s=new Set();LABSET.go=1}}
{const o=spCast;spCast=(sid,sp,wu,cost,m)=>{const s0=C.sui,fz=C.frozen;LABMV=sp;try{o(sid,sp,wu,cost,m)}finally{LABMV=null}
 const sn=LABV.sui[labB()];if(sn>0&&fz>0&&!s0&&C.sui&&C.mhp>0){HITCAT='碎冰';const lv=splLv(sid);hitMon(labFaD(sn,lv,'水')*elMult('水',m),'fa',{});HITCAT=''}
 if(LABSET.go){LABSET.go=0;labWan(m)}}}
/* 水修新打法。寒意：LABV.hy 是每秒出手用时给几层，每一招水法打中都给，慢招给得多，取代原来「带寒意的招一次固定几层」；凑够整层再给。
   冰爆：LABV.bz 是冰封结束那一刻炸一下的威力，写了它就取代碎冰（冰封时多挨的那一下不再加重，也不另补一击） */
const labCh0=chillAdd,labHy=sp=>LABV.hy[labB()]>0&&sp&&sp.k==='fa'&&sp.el==='水'&&!sp.aux;
chillAdd=(n,m)=>{if(labHy(LABMV))return;labChill(n,m)};
function labChill(n,m){const f=C.frozen;labCh0(n,m);if(LABV.bz[labB()]>0&&f<=0&&C.frozen>0)C.sui=1}
function labCold(sp){const m=C.mon;if(!m||C.mhp<=0||!labHy(sp))return;const t=(C.hyR||0)+LABV.hy[labB()]*sp.cd/ORD.d,i=Math.floor(t+1e-9);C.hyR=t-i;if(i>0)labChill(i,m)}
function LABTHAW(m){const n=LABV.bz[labB()];if(!(n>0)||!C.mon||C.mhp<=0||!lianEls().includes('水'))return;HITCAT='冰爆';const r=hitMon(labFaD(n,labLv('水',false),'水')*elMult('水',m),'fa',{});HITCAT='';S.st.bingbao=(S.st.bingbao||0)+1;labFx('冰爆','bingbao',r)}
/* 腿修反踢：排了腿法的人每闪开妖兽一击，立刻追加一脚，威力是 LABV.tk。必中，不占出手时间、不耗战意，照样给妖兽叠失衡 */
function LABKICK(m){const n=LABV.tk[labB()];if(!(n>0)||!C.mon||C.mhp<=0||!wuMens().includes('腿'))return;
 HITMEN='腿';HITCAT='反踢';const r=hitMon(n*(1+L('ti')*.03)*labL9(labLv('腿',true),'腿')*rmP(false,'腿')*wuP()*guMen('腿')*(1+(B.wuElDmg||0)+(B.men_腿||0)),'ti',{});HITMEN='';HITCAT='';S.st.fanti=(S.st.fanti||0)+1;labFx('反踢','fanti',r)}
const labL9=(lv,p)=>(1+lv*LABV.lay)*(lv<9?1:typeof L9B!=='undefined'?1.3*(1+(L9B[p]??LABV.l9o)):L9);
const labFaD=(n,lv,el)=>n*(1+L('fa')*.03)*labL9(lv,el)*rmP(true,el)*labFaP();
/* 一路的加成里去掉专属妖宝给的那一份 */
const labOwn=(k,e)=>{let v=B[k+e]||0;if(typeof ZSG!=='undefined'){const Z=new Set(ZSG.map(z=>z[e]));for(const sl of SLOTS){const g=eqG(sl);if(g&&Z.has(g.b))v-=((GEAR[g.b].yb||{})[k+e]||0)+((GEAR[g.b].fx||{})[k+e]||0)}}return Math.max(0,v)};
const labLv=(p,wu)=>{let l=9;ordOn().forEach(e=>{const x=SPLM[e.id];if(!x.aux&&(e.k==='wu')===wu&&labPath(x)===p)l=Math.min(l,splLv(e.id))});return l},labAvg=(l,f)=>l.reduce((a,x)=>a+f(x),0)/l.length;
const labFx=(n,id,v)=>{if(!gains)FX.push({k:'spell',v,n,el:'',id,wu:0,crit:C.wc})};
/* 五行灭绝：顺着相生接满五环的那一刻自动放出，取代五行圆转那一击。五系的练度、灵根、铭刻取平均，乘上这一刻链上五环的全部加成；不吃五行克制和专属妖宝 */
{const o=lianStep;lianStep=(ln,el)=>{const r=o(ln,el);if(r.fin&&ln===C.ln)LABFIN=r.m;return r}}
{const o=lianFin;lianFin=m=>{const n=LABV.dz.wx[labB()];if(!(n>0)){const h=C.mhp;o(m);labDz(h-C.mhp);return}if(!C.mon||C.mhp<=0)return;
 const E=lianEls(),d=labAvg(E,e=>labFaD(n,labLv(e,false),e)*(1+labOwn('el_',e))*(hasEl(e)?1+RTB*(B.elx?2:1):1))*(1+LABFIN)*(1+resoF().fin)*lianF();
 HITCAT='五行灭绝';let r=hitMon(d,'fa',{});if(B.ts_wuxinglun&&C.mhp>0)r+=hitMon(d*tv('ts_wuxinglun'),'fa',{});HITCAT='';if(B.ts_hunyuan)S.mp=Math.min(maxMp(),S.mp+maxMp()*tv('ts_hunyuan'));labDz(r);S.st.lianFin=(S.st.lianFin||0)+1;labFx('五行灭绝','lian_fin',r)}}
/* 万武归宗：四门武技各打中过一次的那一刻自动追加一击，然后重新数。按这一刻妖兽身上几门的伤算破绽，不上状态 */
function labWan(m){const n=LABV.dz.ww[labB()];if(!C.mon||C.mhp<=0)return;
 const d=labAvg(wuMens(),p=>n*(1+L('ti')*.03)*labL9(labLv(p,true),p)*rmP(false,p)*wuP()*guMen(p)*(1+(B.wuElDmg||0)+labOwn('men_',p)))*(1+pozM(pozN()))*wuF();
 HITCAT='万武归宗';const r=hitMon(d,'ti',{});HITCAT='';labDz(r);S.st.wanwu=(S.st.wanwu||0)+1;labFx('万武归宗','wanwu',r)}
