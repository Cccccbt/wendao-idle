/* ===================== 专属妖宝的新打法（规格 53） =====================
   同一路五件是五种打法，数值不随境界变，都在 data.js 的 ZXV；戴着哪件看 B 里的 zx_<打法> 键。
   core.js 只在几个节点上叫这里：付灵力（zxPay）、出招（zxCast、zxMul、zxHold、zxDone）、灼烧点着与炸开（zxLit、zxBoom）、妖兽抬手（zxPeck）、每一刻（zxTick）。
   「上一招火法」是最近一次打中的火系伤害法术，没算暴击和引爆之前的数，记在 C.zx.d。
   给画面的事件是 FX 里 k:'zx' 的几条，e 说是哪一种，画在 js/zsfx.js。 */
const zx=k=>!!B['zx_'+k];
/* d 上一招火法，fox 每团狐火 {i 编号, t 还有几秒咬, n 还剩几口}，fi 编到几号，sun 日头几格，st 满格后数到几秒，cd 火灵心还要等几秒，pay 这一招是扣气血放的 */
const zxNew=()=>({d:0,fox:[],fi:0,sun:0,st:0,cd:0,pay:0}),zxC=()=>C.zx=C.zx||zxNew();
/* 和别处的火系加成相加：上一招火法里已经乘过 1+B.el_火，这里除掉 */
const zxV=k=>ZXV[k].v*ZXB/(1+(B.el_火||0));
/* 妖宝自己打出的一下：不叠状态、不算哪一招打的，也不用掉裂隙 */
const ZXN={fox:'狐火',crow:'火鸦',ghost:'幽火',sun:'金乌'};
function zxBlow(k,x=1){const z=zxC(),d=z.d*zxV(k)*x;if(!C.mon||C.mhp<=0||!(d>0))return 0;const o=[HITSP,HITMEN,HITCAT,C.wc,C.rift];HITSP=null;HITMEN='';HITCAT=ZXN[k];C.rift=0;
 const r=hitMon(d,'fa',{});[HITSP,HITMEN,HITCAT,C.wc,C.rift]=o;return r}
const zxFx=(e,o)=>{if(!gains)FX.push({k:'zx',e,...o})};
/* 灼烧上限多几层 */
const zxCap=()=>zx('ghost')?ZXV.ghost.cap:0;
const zxFire=sp=>sp.k==='fa'&&sp.el==='火'&&!sp.aux;
/* ---------- 狐火珠 ---------- */
/* 灼爆、引爆一次多一团，满了顶掉最早的那团 */
function zxBoom(){const z=zxC();if(!zx('fox')||!(z.d>0))return;const v=ZXV.fox,i=++z.fi;z.fox.push({i,t:v.t,n:v.n});if(z.fox.length>v.max)z.fox.shift();zxFx('foxin',{i})}
/* ---------- 鸦火珠 ---------- */
function zxCrow(e){const n=C.burn||0;if(!zx('crow')||!n)return;const v=zxBlow('crow',n);if(v)zxFx(e,{n,v})}
const zxLit=()=>zxCrow('lit'),zxPeck=()=>{if(!zx('crow'))return false;zxCrow('peck');return C.mhp<=0};
/* ---------- 火灵心 ---------- */
/* 灵力不够这一招火法、气血又够，就扣气血照放。返回真表示扣了 */
const zxHeart=()=>zx('blood')&&!(zxC().cd>0)&&S.hp>maxHp()*ZXV.blood.lo;
function zxPay(sp,cost){if(!zxFire(sp)||S.mp>=cost||!zxHeart())return false;const z=zxC(),v=ZXV.blood;z.cd=v.cd;z.pay=1;const n=maxHp()*v.hp;S.hp-=n;zxFx('blood',{v:n});return true}
const zxMul=sp=>zxC().pay&&zxFire(sp)?1+zxV('blood'):1;
/* ---------- 幽泉火珠、金乌炎珠：看放的是火法还是别的 ---------- */
/* 一出手：放别的（别系法术、武技、任何辅助招）就把攒够的幽火炸掉 */
function zxCast(sp){const n=C.burn||0;if(!zx('ghost')||zxFire(sp)||n<ZXV.ghost.n||!(zxC().d>0))return;C.burn=0;const v=zxBlow('ghost',n*n);S.st.det=(S.st.det||0)+1;mkHeal('火');zxFx('ghost',{n,v})}
/* 打中了：记下这一招火法 */
function zxHold(sp,d){if(zxFire(sp))zxC().d=d}
/* 妖兽身上的灼烧不少于日头格数。新妖兽要等对它放出头一招才点着，开场不白送 */
const zxFloor=()=>zx('sun')?zxC().sun:0;
/* 一招放完，返回它是不是扣气血放的。没打中的（miss）日头不升也不落，但照样点着 */
function zxDone(sp,miss){const z=zxC(),p=z.pay;z.pay=0;if(zx('sun')&&!sp.aux){const v=ZXV.sun;if(!miss)z.sun=zxFire(sp)?Math.min(v.n,z.sun+1):Math.max(0,z.sun-v.dn);if(C.mon&&C.mhp>0&&C.burn<z.sun){C.burn=z.sun;zxFx('relit',{n:z.sun})}}return p}
/* ---------- 每一刻 ---------- */
/* 两只妖兽之间只走火灵心的间隔 */
const zxGap=dt=>{const z=zxC();if(z.cd>0)z.cd=Math.max(0,z.cd-dt)};
function zxTick(dt){const z=zxC();zxGap(dt);if(!C.mon||C.mhp<=0)return;
 if(zx('fox')&&z.fox.length){for(const f of z.fox){f.t-=dt;if(f.t>0)continue;f.t+=ZXV.fox.t;f.n--;zxFx('fox',{i:f.i,n:f.n,v:zxBlow('fox')});if(C.mhp<=0)break}z.fox=z.fox.filter(f=>f.n>0)}
 if(zx('sun')&&z.sun>=ZXV.sun.n&&(z.st+=dt)>=ZXV.sun.t){z.st-=ZXV.sun.t;const v=zxBlow('sun');if(v)zxFx('sun',{v})}}

/* ---------- 一句话的说明（悬停和状态标签在 js/zsfx.js） ---------- */
const ZXG=Object.fromEntries(Object.entries(ZXID).map(([id,k])=>[k,id]));
/* 按「上一招火法去掉火系加成」报数，这样写出来的数戴什么都不变 */
const zxP=(k,x=1)=>pct(ZXV[k].v*ZXB*x);
const ZXTX={fox:v=>`灼烧每炸一次（灼爆或引爆）多一团狐火绕身，最多 ${v.max} 团，每团每 ${v.t} 秒咬妖兽一口，每口打上一招火法的 ${zxP('fox')}，咬满 ${v.n} 口散去`,
crow:()=>`妖兽头一次被点着时、它每次出手时，身上每层灼烧都化作火鸦啄它一口，每口打上一招火法的 ${zxP('crow')}`,
blood:v=>`灵力不够放火法时，扣 ${pct(v.hp)} 气血照样放出，这一招的火系伤害加成多 ${zxP('blood')}，每 ${v.cd} 秒最多一次，气血不高于 ${pct(v.lo)} 时不扣`,
ghost:v=>`灼烧上限多 ${v.cap} 层，不再灼爆、引爆，攒到 ${v.n} 层后放一招别的（别系法术、武技、辅助招），幽火全炸，${v.n} 层打上一招火法的 ${zxP('ghost',v.n*v.n)}，层数越多炸得越狠`,
sun:v=>`每打中一招火法日头升一格，最多 ${v.n} 格，出招后妖兽身上的灼烧不少于日头格数，打中一招别的落 ${v.dn} 格，满格时金乌每 ${v.t} 秒扑下来一次，打上一招火法的 ${zxP('sun')}`};
const zxTxt=k=>ZXTX[k](ZXV[k]).replace(/，/g,'，\u2060');
