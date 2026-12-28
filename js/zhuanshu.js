/* ===================== 专属妖宝的打法（规格 53）：共用的规矩，和火修五件 =====================
   同一路五件是五种打法，数值不随境界变，都在 data.js 的 ZXV；戴着哪件看 B 里的 zx_<打法> 键。水木土金在 js/zsfa.js，拳掌腿剑在 js/zswu.js。
   core.js 只在几个节点上叫这里的 zx 开头的函数，每件做什么写在 ZXH[打法] 里，一个节点一个函数，都是 (z,v,…)：z 是 C.zx，v 是这件在 ZXV 里的数。
     付出：wait 要不要先攒着、cost 灵力战意、time 出手用时；出招：pre 打出去之前改伤害、after 打中以后、end 一招放完（没打中也算）、pad 垫了一下基础战法；
     招牌：frz 冰封、beng 崩解、down 踢倒、jyz 剑意斩、combo 金法连击；挨打：sure 这一下必定闪开、guard 替挨、sh 盾挡下、hurt 打中了你；
     时间：sec 每秒、pois 毒每跳、tick 每一刻、mon 换了一只。wait、cost、time、pre、after 只在轮到本路的招时叫。
   「上一招」是最近一次打中的本路伤害招式，没算暴击之前的数，法修记在 C.zx.d、武修记在 C.zx.w。
   给画面的事件是 FX 里 k:'zx' 的几条，e 说是哪一种，画在 js/zsfx.js。 */
const zx=k=>!!B['zx_'+k];
/* 打法 → 哪一件、哪一路 */
const ZXG=Object.fromEntries(Object.entries(ZXID).map(([id,k])=>[k,id])),zxP9=k=>ZSB[ZXG[k]][0],zxWu=k=>!FA5.includes(zxP9(k));
/* 身上戴着哪几种打法：法器、护手各一件 */
let ZXW={b:null,l:[]};const zxWorn=()=>ZXW.b===B?ZXW.l:(ZXW={b:B,l:Object.values(ZXID).filter(zx)}).l;
/* 每件自己的计数。火：fox 每团狐火 {i 编号, t 还有几秒咬, n 还剩几口}，fi 编到几号，sun 日头几格，st 满格后数到几秒，cd 火灵心还要等几秒，pay 这一招是扣气血放的
   水：ice 冰棱几枚，icn 这一招刚冰封，dew 露珠几滴，dcd 露珠还要等几秒，dw 这一招用了露珠，tl 水位几格，tide 潮水还剩几秒　木：bam 竹节，sc 没毒完的 [{d 每秒, n 还有几秒}]，bf 冰蝶，seed 种子里存了多少，sn 第几招
   土：ab 盾挡下多少，soul 石魂在不在　金：fang 狼牙，bone 骨针亮着，mo 天魔替你抢一步
   拳：mane 连了几拳，qk 余震 [{t,d}]，first 这只妖兽还没挨过这一拳，shade 每个影子还陪几拳，shn 刚崩解出来的　掌：tear 这一掌撕甲，palm 暗劲 [{t,d}]，wt 垫了几秒，tj 画了几掌，cir 圆成了，deep 裂纹，idle 几秒没打中，dd 往下掉的计时
   腿：lc 第几招，dg 出了几次腿，kc 踢倒前踢了几招，dn 刚踢倒，im 残影　剑：sh 第几道剑意斩，ft 飞剑走了几秒，dr 拔剑还要等几秒，star 星光还剩几秒 */
const zxNew=()=>({d:0,dp:'',w:0,wp:'',fox:[],fi:0,sun:0,st:0,cd:0,pay:0,ice:0,icn:0,dew:0,dcd:0,dw:0,tl:0,tide:0,bam:0,sc:[],bf:0,seed:0,sn:0,ab:0,soul:0,fang:0,bone:0,mo:0,
 mane:0,qk:[],first:1,shade:[],shn:0,tear:0,palm:[],wt:0,tj:0,cir:0,deep:0,idle:0,dd:0,lc:0,dg:0,kc:0,dn:0,im:0,sh:0,ft:0,dr:0,star:0}),zxC=()=>C.zx=C.zx||zxNew();
/* 这件的「上一招」。中途换成别路的妖宝，先前记的不算 */
const zxD=k=>{const z=zxC(),p=zxP9(k);return zxWu(k)?z.wp&&z.wp!==p?0:z.w:z.dp&&z.dp!==p?0:z.d};
/* 一招是不是这件管的那一路 */
const zxMine=(k,sp)=>zxWu(k)?sp.k==='wu'&&sp.men===zxP9(k):sp.k==='fa'&&sp.el===zxP9(k);
/* ---------- 妖宝自己打出的 ---------- */
const ZXN={fox:'狐火',crow:'火鸦',ghost:'幽火',sun:'金乌',ice:'冰棱',wave:'寒浪',bamboo:'竹刺',snake:'蛇影',scorp:'蝎毒',moth:'蝶群',seed:'种子',stone:'石盾',debt:'还力',lava:'岩浆',soul:'石魂',fang:'狼牙',
 iron:'还拳',quake:'余震',shade:'影拳',tear:'撕甲',palm:'暗劲',taiji:'推圆',sweep:'扫尾',stomp:'踏下',ghosts:'残影',fly:'飞剑',draw:'拔剑',bleed:'渗血'};
const zxFx=(e,o)=>{if(!gains)FX.push({k:'zx',e,...o})};
/* 打出 d 这么多：不叠状态、不算哪一招打的，也不用掉裂隙。会暴击 */
function zxBlowD(k,d){if(!C.mon||C.mhp<=0||!(d>0))return 0;const o=[HITSP,HITMEN,HITCAT,C.wc,C.rift,WUEXTRA];HITSP=null;HITMEN='';HITCAT=ZXN[k];C.rift=0;WUEXTRA=0;
 const r=hitMon(d,zxWu(k)?'ti':'fa',{});[HITSP,HITMEN,HITCAT,C.wc,C.rift,WUEXTRA]=o;return r}
/* 妖兽还站着。攒够了却正好把它打死的，留到下一只再用，不白费 */
const zxUp=()=>!!C.mon&&C.mhp>0;
/* 上一招的几成，再乘 x 份 */
const zxBlow=(k,x=1)=>zxBlowD(k,zxD(k)*ZXV[k].v*x);
/* 打完带上飘字 */
const zxSay=(k,v,n)=>{if(v>0)zxFx('hit',{w:k,v,n});return v},zxHit=(k,x)=>zxSay(k,zxBlow(k,x),x),zxHitD=(k,d)=>zxSay(k,zxBlowD(k,d));
/* 直接扣气血的：数已经是打出去之后的（崩解、种子），不再过一遍加成，也不会暴击 */
function zxRaw(k,e){e=mDir(Math.round(e));if(!C.mon||C.mhp<=0||!(e>0))return 0;C.mhp-=e;const s=zxWu(k)?'ti':'fa';C.dmgBy[s]=(C.dmgBy[s]||0)+e;C.fd[ZXN[k]]=(C.fd[ZXN[k]]||0)+e;return zxSay(k,e)}
/* 护在你身上的那几下，头顶飘一句 */
const zxPop=(v,c)=>{if(!gains)FX.push({k:'txt',who:'p',v,c})};
/* ---------- 节点：core.js 叫的就是这些 ---------- */
const ZXH={};
const zxEach=(h,...a)=>{for(const k of zxWorn()){const f=(ZXH[k]||{})[h];if(f)f(zxC(),ZXV[k],...a)}};
/* 只问管这一招的那件；没有就用 d0 */
const zxAsk=(h,sp,d0,...a)=>{for(const k of zxWorn()){const f=(ZXH[k]||{})[h];if(f&&zxMine(k,sp))return f(zxC(),ZXV[k],...a)}return d0};
const zxWait=(sp,c)=>zxAsk('wait',sp,false,c,sp),zxCost=(sp,c)=>zxAsk('cost',sp,c,c,sp),zxTime=(sp,t)=>zxAsk('time',sp,t,t,sp);
const zxAfter=(sp,r)=>zxAsk('after',sp,0,r,sp),zxEnd=sp=>zxEach('end',sp),zxPad=(b,t)=>zxEach('pad',t,b);
/* 打中了：先记下这一招，再改这一招的伤害，返回改过的 */
function zxHold(sp,d){const z=zxC();for(const k of zxWorn())if(zxMine(k,sp)){if(zxWu(k)){z.w=d;z.wp=zxP9(k)}else{z.d=d;z.dp=zxP9(k)}}return zxAsk('pre',sp,d,d,sp)}
const zxFrz=()=>zxEach('frz'),zxNoFrz=()=>zx('frost'),zxBeng=e=>zxEach('beng',e),zxDown=()=>zxEach('down'),zxSh=a=>zxEach('sh',a),zxHurt=()=>zxEach('hurt'),zxSec=()=>zxEach('sec'),zxMon=()=>zxEach('mon');
/* 剑意斩这一道乘多少 */
const zxJyz=()=>{let m=1;for(const k of zxWorn()){const f=(ZXH[k]||{}).jyz;if(f)m*=f(zxC(),ZXV[k])}return m};
/* 毒这一跳乘多少 */
const zxPois=()=>{let m=1;for(const k of zxWorn()){const f=(ZXH[k]||{}).pois;if(f)m*=f(zxC(),ZXV[k])||1}return m};
/* 妖兽这一下是不是必定闪开（问到就用掉） */
const zxSure=()=>zxWorn().some(k=>{const f=(ZXH[k]||{}).sure;return f&&f(zxC(),ZXV[k])});
/* 妖兽这一下有没有被替挨掉 */
const zxGuard=()=>zxWorn().some(k=>{const f=(ZXH[k]||{}).guard;return f&&f(zxC(),ZXV[k])});
/* 金法连击怎么打：go 还打不打下一下（n 已打几下，mx 最多几下，hit 掷一次），x 这一下乘多少，kw 附带，on 打完一下，end 打完了 */
const ZXJ={go:(n,mx,hit)=>n<mx&&hit(),x:()=>1,kw:k=>k,on(){},end(){}};
function zxJin(sp){for(const k of zxWorn())if(ZXH[k]&&ZXH[k].combo&&zxMine(k,sp))return {...ZXJ,...ZXH[k].combo(zxC(),ZXV[k])};return ZXJ}

/* ===================== 火修五件 ===================== */
/* 灼烧上限多几层 */
const zxCap=()=>zx('ghost')?ZXV.ghost.cap:0;
/* 幽火 n 层炸开，是攒满那一下的几倍：按层数的平方 */
const zxGh=n=>(n/ZXV.ghost.n)**2;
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
const zxMul=sp=>zxC().pay&&zxFire(sp)?1+ZXV.blood.v:1;
/* ---------- 幽泉火珠、金乌炎珠：看放的是火法还是别的 ---------- */
/* 一出手：放别的（别系法术、武技、任何辅助招）就把攒够的幽火炸掉 */
function zxCast(sp){const n=C.burn||0;if(!zx('ghost')||zxFire(sp)||n<ZXV.ghost.n||!(zxC().d>0))return;C.burn=0;const v=zxBlow('ghost',zxGh(n));S.st.det=(S.st.det||0)+1;mkHeal('火');zxFx('ghost',{n,v})}
/* 妖兽身上的灼烧不少于日头格数。新妖兽要等对它放出头一招才点着，开场不白送 */
const zxFloor=()=>zx('sun')?zxC().sun:0;
/* 一招放完，返回它是不是扣气血放的。没打中的（miss）日头不升也不落，但照样点着 */
function zxDone(sp,miss){const z=zxC(),p=z.pay;z.pay=0;if(zx('sun')&&!sp.aux){const v=ZXV.sun;if(!miss)z.sun=zxFire(sp)?Math.min(v.n,z.sun+1):Math.max(0,z.sun-v.dn);if(C.mon&&C.mhp>0&&C.burn<z.sun){C.burn=z.sun;zxFx('relit',{n:z.sun})}}return p}
ZXH.sun={mon(z){z.st=0}};

/* ===================== 每一刻 ===================== */
/* 两只妖兽之间也照走的：各件的间隔，潮水、星光还剩几秒 */
const ZXT=['cd','dcd','tide','star'],zxGap=dt=>{const z=zxC();for(const k of ZXT)if(z[k]>0)z[k]=Math.max(0,z[k]-dt)};
function zxTick(dt){const z=zxC();zxGap(dt);if(!C.mon||C.mhp<=0)return;
 if(zx('fox')&&z.fox.length){for(const f of z.fox){f.t-=dt;if(f.t>0)continue;f.t+=ZXV.fox.t;f.n--;zxFx('fox',{i:f.i,n:f.n,v:zxBlow('fox')});if(C.mhp<=0)break}z.fox=z.fox.filter(f=>f.n>0)}
 if(zx('sun')&&z.sun>=ZXV.sun.n&&(z.st+=dt)>=ZXV.sun.t){z.st-=ZXV.sun.t;const v=zxBlow('sun');if(v)zxFx('sun',{v})}
 zxEach('tick',dt)}
