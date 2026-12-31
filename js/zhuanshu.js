/* ===================== 专属妖宝的打法（规格 53、58）：共用的规矩，和火修五件 =====================
   同一路五件是五种打法，数值不随境界变，都在 bal.js 的 BAL.zx。身上戴几件起效几件（法器一件、护腕一件）。
   core.js 只在几个节点上叫这里的 zx 开头的函数，每件做什么写在 ZXH[打法] 里，一个节点一个函数，都是 (z,v,…)：z 是 C.zx，v 是这件在 ZXV 里的数。
     付出：wait 要不要先攒着、cost 灵力战意、time 出手用时；出招：pre 打出去之前改伤害、after 打中以后、end 一招放完（没打中也算）、pad 垫了一下基础战法；
     招牌：frz 冰封、beng 崩解、down 踢倒、jyz 剑意斩、combo 金法连击；挨打：sure 这一下必定闪开、guard 替挨、sh 盾挡下、hurt 打中了你；
     时间：sec 每秒、pois 毒每跳、tick 每一刻、mon 换了一只。wait、cost、time、pre、after 只在轮到本路的招时叫。
   写「伤害 +N%」的用 zxAdd 记进这一招的独特效果，和别的独特效果相加；妖宝自己打出的那几下照样吃五类加成。
   zxAdd 另记一份是哪件加的，结算完把这一下里妖宝那份单列进 C.fd（zxFd），伤害图、伤害统计才看得到；只管记账，不改伤害。
   「上一招」是最近一次打中的本路伤害招式（大招也算，五行灭绝、万武归宗每一路都算），没算暴击、元素链和五类加成之前的数，法修记在 C.zx.d、武修记在 C.zx.w。
   给画面的事件是 FX 里 k:'zx' 的几条，e 说是哪一种，画在 js/zsfx.js。 */
/* 哪一件是哪种打法 */const ZXID={yb_huzhu:'fox',zs_huo2:'crow',yb_huoxin:'blood',zs_huo4:'ghost',zs_huo5:'sun',
zs_shui1:'ice',zs_shui2:'wave',zs_shui3:'dew',zs_shui4:'frost',zs_shui5:'tide',
zs_mu1:'bamboo',zs_mu2:'snake',zs_mu3:'scorp',zs_mu4:'moth',zs_mu5:'seed',
zs_tu1:'stone',zs_tu2:'debt',zs_tu3:'lava',zs_tu4:'soul',zs_tu5:'core',
zs_jin1:'fang',zs_jin2:'bone',zs_jin3:'eagle',zs_jin4:'ao',zs_jin5:'mo',
zs_quan1:'iron',zs_quan2:'mane',zs_quan3:'quake',zs_quan4:'armor',zs_quan5:'shade',
zs_zhang1:'tear',zs_zhang2:'palm',zs_zhang3:'gecko',zs_zhang4:'taiji',zs_zhang5:'deep',
zs_tui1:'sweep',zs_tui2:'dodge',zs_tui3:'stomp',zs_tui4:'swift',zs_tui5:'ghosts',
zs_jian1:'shadow',zs_jian2:'fly',zs_jian3:'draw',zs_jian4:'bleed',zs_jian5:'star'};
const ZXV=BAL.zx;
/* 法宝上写一条 zx_打法，效果文字、图鉴、坊市都从这里取说明（zstip.js） */for(const id in ZXID)GEAR[id].yb={['zx_'+ZXID[id]]:1};

/* 打法 → 哪一件、哪一路 */
const ZXG=Object.fromEntries(Object.entries(ZXID).map(([id,k])=>[k,id])),zxP9=k=>ZSB[ZXG[k]][0],zxWu=k=>!FA5.includes(zxP9(k));
/* 起效的几种打法（没有就是空表） */
let ZXW={l:[]};function zxWorn(){const o=ordPlan(),t=uqTg();if(ZXW.o===o&&ZXW.n===WLN&&ZXW.m===MKC&&ZXW.t===t)return ZXW.l;return (ZXW={o,n:WLN,m:MKC,t,l:zsWorn().filter(g=>uqOn(g.b)).map(g=>ZXID[g.b])}).l}
const zx=k=>zxWorn().includes(k),zxCrit=()=>B.crit||0;
/* 每件自己的计数。火：fox 每团狐火 {i 编号, t 还有几秒咬, n 还剩几口}，fi 编到几号，sun 日头几格，st 满格后数到几秒，cd 火灵心还要等几秒，pay 这一招是扣气血放的
   水：ice 冰棱几枚，icn 这一招刚冰封，dew 露珠几滴，dcd 露珠还要等几秒，dw 这一招用了露珠，tl 水位几格，tide 潮水还剩几秒　木：bam 竹节，sc 没毒完的 [{d 每秒, n 还有几秒}]，bf 冰蝶，seed 种子里存了多少，sn 第几招
   土：ab 盾挡下多少，soul 石魂在不在　金：fang 狼牙，bone 骨针亮着，mo 天魔替你抢一步
   拳：mane 连了几拳，qk 余震 [{t,d}]，first 这只妖兽还没挨过这一拳，shade 每个影子还陪几拳，shn 刚崩解出来的　掌：tear 这一掌撕甲，palm 暗劲 [{t,d}]，wt 垫了几秒，tj 画了几掌，cir 圆成了，deep 裂纹，idle 几秒没打中，dd 往下掉的计时
   腿：lc 第几招，dg 出了几次腿，kc 踢倒前踢了几招，dn 刚踢倒，im 残影　剑：sh 第几道剑意斩，ft 飞剑走了几秒，dr 拔剑还要等几秒，star 星光还剩几秒 */
const zxNew=()=>({d:0,dp:'',w:0,wp:'',fox:[],fi:0,sun:0,st:0,cd:0,pay:0,ice:0,icn:0,dew:0,dcd:0,dw:0,tl:0,tide:0,bam:0,sc:[],bf:0,seed:0,sn:0,ab:0,irn:0,soul:0,son:0,sto:0,fang:0,bone:0,mo:0,
 mane:0,qk:[],first:1,shade:[],shn:0,tear:0,palm:[],wt:0,tj:0,cir:0,deep:0,idle:0,dd:0,lc:0,dg:0,kc:0,dn:0,im:0,sh:0,ft:0,dr:0,star:0}),zxC=()=>C.zx=C.zx||zxNew();
/* 这件的「上一招」。中途换成别路的妖宝，先前记的不算 */
const zxD=k=>{const z=zxC(),p=zxP9(k);return zxWu(k)?z.wp&&z.wp!==p?0:z.w:z.dp&&z.dp!==p?0:z.d};
/* 一招是不是这件管的那一路 */
const zxMine=(k,sp)=>isP(sp,zxP9(k));
/* ---------- 妖宝自己打出的 ---------- */
const ZXN={fox:'狐火',crow:'火鸦',ghost:'幽火',sun:'金乌',ice:'冰棱',wave:'寒浪',bamboo:'竹刺',snake:'蛇影',scorp:'蝎毒',moth:'蝶群',seed:'种子',stone:'石盾',debt:'还力',lava:'岩浆',soul:'石魂',fang:'狼牙',
 iron:'还拳',quake:'余震',shade:'影拳',tear:'撕甲',palm:'暗劲',taiji:'推圆',sweep:'扫尾',stomp:'踏下',ghosts:'残影',dodge:'雷影',fly:'飞剑',draw:'拔剑',bleed:'渗血',
 /* 并进招式里的：不单独打一下，记账时从招式那一下里拆出来 */blood:'火灵心',dew:'露珠',tide:'涨潮',core:'星石',bone:'骨针',eagle:'鹰瞳',ao:'雪獒',armor:'冰甲',gecko:'石纹',deep:'裂纹',swift:'寒蛟',shadow:'剑影'};
/* 只让出手更快、更省的，没有伤害可拆 */
const ZXFAST={frost:'只让水法出手更快',mo:'只让金法出手更快、更省灵力',mane:'只让拳法出手更快、更省战意',star:'只让剑法不耗战意'};
const ZXINL=['blood','dew','tide','core','bone','eagle','ao','armor','gecko','deep','swift','shadow'],zxIn=k=>ZXINL.includes(k);
/* ---------- 记账：这一下里有多少是妖宝的 ----------
   ZU 是妖宝给这一下加的独特效果，ZK 是哪件；UX 存、清、还原的地方 ZU 都跟着。占的份 = 加的 ÷（1 + 独特效果合计），也就是不戴它会少打的那些。
   hitMon 的 kw 还能带：zs、zk 这一下是照前一招算的（反震、大手印、崩解），前一招里妖宝占几成；zf 这一下有几成是妖宝白送的；zc 暴击率里有多少是妖宝给的。 */
let ZU=0,ZK='';
function zxAdd(k,v){if(v){uqAdd(v);ZU+=v;ZK=k}}
/* 现在这一招里妖宝占几成，留给照它算的那几下 */
const zxShare=(fa,sp)=>ZU?{zs:ZU/(1+wlSt(fa,wlSpP(sp),C.mon).u+UX),zk:ZK}:null;
/* 把 e 记到 cat 名下，妖宝那几成记到妖宝名下 */
function zxFd(cat,e,zs,zk){const q=zs&&e>0?Math.round(e*zs):0;C.fd[cat]=(C.fd[cat]||0)+e-q;if(q){const n=ZXN[zk];C.fd[n]=(C.fd[n]||0)+q}}
const zxFx=(e,o)=>{if(!gains)FX.push({k:'zx',e,...o})};
/* 打出 d 这么多：不叠状态、不算哪一招打的，也不用掉裂隙。会暴击 */
function zxBlowD(k,d){if(!C.mon||C.mhp<=0||!(d>0))return 0;const o=[HITSP,HITMEN,HITCAT,C.wc,C.rift,WUEXTRA,UX,ZU];HITSP=null;HITMEN='';HITCAT=ZXN[k];C.rift=0;WUEXTRA=UX=ZU=0;
 const h9=D9H;D9H=0;const r=hitMon(d,zxWu(k)?'ti':'fa',{});D9H=h9;[HITSP,HITMEN,HITCAT,C.wc,C.rift,WUEXTRA,UX,ZU]=o;return r}
/* 妖兽还站着。攒够了却正好把它打死的，留到下一只再用，不白费 */
const zxUp=()=>!!C.mon&&C.mhp>0;
/* 上一招的几成，再乘 x 份 */
const zxBlow=(k,x=1)=>zxBlowD(k,zxD(k)*ZXV[k].v*x);
/* 打完带上飘字 */
const zxSay=(k,v,n)=>{if(v>0)zxFx('hit',{w:k,v,n});return v},zxHit=(k,x)=>zxSay(k,zxBlow(k,x),x),zxHitD=(k,d)=>zxSay(k,zxBlowD(k,d));
/* 直接扣气血的：数已经是打出去之后的（崩解、种子），不再过一遍加成，也不会暴击 */
function zxRaw(k,e){e=mDir(Math.round(e));if(!C.mon||C.mhp<=0||!(e>0))return 0;C.mhp-=e;wjAdd(e);const s=zxWu(k)?'ti':'fa';C.dmgBy[s]=(C.dmgBy[s]||0)+e;C.fd[ZXN[k]]=(C.fd[ZXN[k]]||0)+e;return zxSay(k,e)}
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
/* q 是算上这一招另加的独特效果以后的数，记成「上一招」；lm 是吃到的元素链加成，记的时候除掉（武技的破绽本来就没算进去），不然五系戴单修的妖宝白拿一份链 */
function zxHold(sp,q,d,lm=1){const z=zxC();for(const k of zxWorn())if(zxMine(k,sp)){if(zxWu(k)){z.w=q;z.wp=zxP9(k)}else{z.d=q/lm;z.dp=zxP9(k);z.dhb=hbM(C.hb||1)}}return zxAsk('pre',sp,d,d,sp)}
const zxFrz=()=>zxEach('frz'),zxNoFrz=()=>zx('frost'),zxBeng=e=>zxEach('beng',e),zxDown=()=>zxEach('down'),zxSh=a=>zxEach('sh',a),zxHurt=()=>zxEach('hurt'),zxSec=()=>zxEach('sec'),zxMon=()=>zxEach('mon');
/* 剑意斩这一道伤害多几成 */
const zxJyz=()=>{let m=0;for(const k of zxWorn()){const f=(ZXH[k]||{}).jyz;if(f)m+=f(zxC(),ZXV[k])}return m};
/* 毒这一跳乘多少 */
const zxPois=()=>{let m=1;for(const k of zxWorn()){const f=(ZXH[k]||{}).pois;if(f)m*=f(zxC(),ZXV[k])||1}return m};
/* 妖兽这一下是不是必定闪开（问到就用掉） */
const zxSure=()=>zxWorn().some(k=>{const f=(ZXH[k]||{}).sure;return f&&f(zxC(),ZXV[k])});
/* 妖兽这一下有没有被替挨掉 */
const zxGuard=()=>zxWorn().some(k=>{const f=(ZXH[k]||{}).guard;return f&&f(zxC(),ZXV[k])});
/* 金法连击怎么打：go 还打不打下一下（n 已打几下，mx 最多几下，hit 掷一次），x 这一下伤害多几成，kw 附带，free 这一下有几成是妖宝白送的（p 是本来就会打出它的几率），on 打完一下，end 打完了 */
const ZXJ={go:(n,mx,hit)=>n<mx&&hit(),x:()=>0,kw:k=>k,free:()=>0,on(){},end(){}};
function zxJin(sp){for(const k of zxWorn())if(ZXH[k]&&ZXH[k].combo&&zxMine(k,sp))return {...ZXJ,...ZXH[k].combo(zxC(),ZXV[k]),k};return ZXJ}

/* ===================== 火修五件 ===================== */
/* 灼烧上限多几层 */
const zxCap=()=>zx('ghost')?ZXV.ghost.cap:0;
/* 幽火 n 层炸开，是攒满那一下的几倍：按层数的平方 */
const zxGh=n=>(n/ZXV.ghost.n)**2;
const zxFire=sp=>isP(sp,'火')&&!sp.aux;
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
const zxMul=sp=>{if(zxC().pay&&zxFire(sp))zxAdd('blood',ZXV.blood.v)};
/* 幽火叠满了，红莲业火的第二遍炸几成 */const zxGh2=()=>zx('ghost')?ZXV.ghost.x:1;
/* ---------- 幽泉火珠、金乌炎珠：看放的是火法还是别的 ---------- */
/* 一出手：放别的（别系法术、五行灭绝、武技、任何辅助招）就把攒够的幽火炸掉 */
function zxCast(sp){const n=C.burn||0;if(!zx('ghost')||zxFire(sp)&&!sp.dz||n<ZXV.ghost.n||!(zxC().d>0))return;C.burn=0;/* 只按一格的威力算：合并七位的火法配一招别的，不然一炸顶十招 */const v=zxBlow('ghost',zxGh(n)/(zxC().dhb||1));S.st.det=(S.st.det||0)+1;mkHeal('火');zxFx('ghost',{n,v})}
/* 妖兽身上的灼烧不少于日头格数。新妖兽要等对它放出头一招才点着，开场不白送 */
const zxFloor=()=>zx('sun')?zxC().sun:0;
/* 一招放完，返回它是不是扣气血放的。没打中的（miss）日头不升，但照样点着；放别的招日头不落 */
function zxDone(sp,miss){const z=zxC(),p=z.pay;z.pay=0;if(zx('sun')&&!sp.aux){const v=ZXV.sun;if(!miss&&zxFire(sp))z.sun=Math.min(v.n,z.sun+1);{const f=Math.min(z.sun,v.fl);if(C.mon&&C.mhp>0&&C.burn<f)C.burn=f}}return p}
ZXH.sun={mon(z){z.st=0}};

/* ===================== 每一刻 ===================== */
/* 两只妖兽之间也照走的：各件的间隔，潮水、星光还剩几秒 */
const ZXT=['cd','dcd','tide','star'],zxGap=dt=>{const z=zxC();for(const k of ZXT)if(z[k]>0)z[k]=Math.max(0,z[k]-dt)};
function zxTick(dt){const z=zxC();zxGap(dt);if(!C.mon||C.mhp<=0)return;
 if(zx('fox')&&z.fox.length){for(const f of z.fox){f.t-=dt;if(f.t>0)continue;f.t+=ZXV.fox.t;f.n--;zxFx('fox',{i:f.i,n:f.n,v:zxBlow('fox')});if(C.mhp<=0)break}z.fox=z.fox.filter(f=>f.n>0)}
 if(zx('sun')&&z.sun>=ZXV.sun.n&&(z.st+=dt)>=ZXV.sun.t){z.st-=ZXV.sun.t;const v=zxBlow('sun');if(v)zxFx('sun',{v})}
 zxEach('tick',dt)}

/* ===================== 专属妖宝：水、木、土、金二十件（规格 53 第六节） =====================
   节点的意思见开头，数都在 bal.js 的 BAL.zx。 */
/* 厚土诀护盾最厚多少，盾厚薄都按它折算 */
const zxShX=()=>Math.min(1,(C.sh||0)/tuCap());

/* ---------- 水 ---------- */
/* 石龟寒珠：冰封一次留三枚冰棱，之后每打中一招水法射一枚；刚冰封的那一招不射 */
ZXH.ice={frz(z,v){z.ice=Math.min(v.max,z.ice+v.n);z.icn=1},pre(z,v,d){z.icn=0;return d},after(z,v){if(C.chill>=stCap('水')&&C.ccImm>0)z.ice=Math.min(v.max,z.ice+v.m);if(z.ice>0&&!z.icn&&zxUp()){z.ice--;zxHit('ice')}}};
/* 蛟涎珠：抗控那几秒里，水法把寒气全化成浪 */
ZXH.wave={after(){const n=C.chill||0;if(n>0&&C.ccImm>0&&C.frozen<=0)zxHit('wave',n)}};
/* 赤蚁露珠：冰封一次一滴；灵力不够时用一滴白放一招，这一招更痛 */
ZXH.dew={after(z,v){if(C.chill>=stCap('水')&&C.ccImm>0)z.dew=Math.min(v.max,z.dew+1)},frz(z,v){z.dew=Math.min(v.max,z.dew+1)},cost(z,v,c,sp){if(!z.dew||z.dcd>0||sp.aux)return c;z.dew--;z.dcd=v.cd;z.dw=1;return 0},pre:(z,v,d)=>z.dw?(zxAdd('dew',ZXV.dew.v),d):d,end(z){z.dw=0}};
/* 冰魄水珠：不再冰封（zxNoFrz），每层寒气让水法出手更快 */
ZXH.frost={time:(z,v,t)=>t/(1+v.v*(C.chill||0))};
/* 虚空水珠：放三招水法（辅助招也算）攒满，涨潮几秒；潮里不再攒 */
ZXH.tide={pre:(z,v,d)=>z.tide>0?(zxAdd('tide',ZXV.tide.v),d):d,end(z,v,sp){if(z.tide>0||!zxMine('tide',sp))return;if(++z.tl>=v.n){z.tl=0;z.tide=v.t}}};

/* ---------- 木 ---------- */
/* 竹影青珠：毒每跳长一节，按节数刺；换妖兽重长 */
ZXH.bamboo={mon(z){z.bam=0},pois(z,v){z.bam=Math.min(v.max,z.bam+1);zxHit('bamboo',z.bam)}};
/* 碧鳞珠：毒跳伤能暴击，暴击再添一层毒，蛇影咬一口 */
ZXH.snake={pois(z,v){if(Math.random()>=zxCrit()+v.crit)return 1;C.poison=Math.min(stCap('木'),C.poison+1);zxHit('snake');return 1.8+(B.critDmg||0)}};
/* 蝎尾青珠：木法不当场掉血，分几秒毒完，总数更多；中毒层数的加成按毒发时算 */
ZXH.scorp={mon(z){z.sc=[]},pre(z,v,d,sp){uqAdd(ZXV.scorp.v);z.sc.push({d:d*uqR(true,sp)/v.t,n:v.t});return 1},sec(z){let q=0;for(const x of z.sc){q+=x.d;x.n--}z.sc=z.sc.filter(x=>x.n>0);zxHitD('scorp',q*(1+wk('dushi')*(C.poison||0)))}};
/* 这一招有多少毒进体内（画面上代替那一下的伤害数字） */const zxSoak=sp=>{const l=zxC().sc,x=zx('scorp')&&zxMine('scorp',sp)&&l[l.length-1];return x?Math.round(x.d*x.n):0};
/* 冰蝶青珠：毒每跳按层数回气血；满血时攒成蝶群，攒够扑一次 */
ZXH.moth={pois(z,v){const mx=maxHp();if(S.hp<mx){S.hp=Math.min(mx,S.hp+mx*v.hp*C.poison);zxFx('act',{w:'moth',n:C.poison});return}z.bf+=C.poison;if(z.bf>=v.n){z.bf-=v.n;zxHit('moth')}}};
/* 噬星青珠：种子记下木法打出的伤害，每第三招全放；换妖兽不丢 */
ZXH.seed={after(z,v,r){z.seed+=r*ZXV.seed.v;if(++z.sn<v.n||!zxUp())return;const e=z.seed;z.sn=0;z.seed=0;zxRaw('seed',e)}};

/* ---------- 土 ---------- */
/* 山魈石心：盾有一半厚，下一招土法就把整面盾砸出去 */
ZXH.stone={mon(z){z.sto=-99},pre(z,v,d){const f=zxShX();if(f>=v.lo&&!(C.ft-z.sto<v.t)){z.sto=C.ft;C.sh=0;zxHit('stone',v.fl?1:f)}return d}};
/* 幽壤珠：盾挡下的伤害记着，下一招土法还回去，按挡了几份气血上限算 */
ZXH.debt={sh(z,v,a){z.ab+=a},after(z,v){if(!zxUp())return;const n=Math.min(v.max,z.ab/(maxHp()*v.per));z.ab=0;if(n>0)zxHit('debt',n)}};
/* 熔岩核：盾每秒化掉一点，烫一下；剩得不够就按剩多少算 */
ZXH.lava={sec(z,v){const f=maxHp()*v.hp,x=Math.min(C.sh||0,f);if(x>0){C.sh-=x;zxHit('lava',x/f)}}};
/* 阴魂土珠：盾被打破，石魂替你挨下一次出手，再还一拳 */
ZXH.soul={sh(z,v,a){if(a>0&&!z.soul&&++z.son>=v.n){z.son=0;z.soul=1}},guard(z){if(!z.soul)return false;z.soul=0;zxPop('石魂替你挡下','#d9b07a');zxHit('soul');return true}};
/* 星核土珠：盾越厚土法越痛 */
ZXH.core={pre:(z,v,d)=>(zxAdd('core',ZXV.core.v*zxShX()),d)};

/* ---------- 金：都在连击里做文章 ---------- */
/* 狼瞳金珠：连击每多一下攒一颗，满几颗咬一口 */
ZXH.fang={combo:(z,v)=>({on(n){if(n>v.max)return;if(++z.fang>=v.n&&zxUp()){z.fang-=v.n;zxHit('fang')}}})};
/* 骨金珠：一招没连上，下一招必定多打一下，这一下更重 */
ZXH.bone={combo(z){const s=z.bone;return {go:(n,mx,hit)=>s&&!n||n<mx&&hit(),x:n=>s&&!n?ZXV.bone.v:0,free:(n,p)=>s&&!n?1-p:0,end(n){z.bone=n?0:1}}}};
/* 鹰瞳金珠：连击一下比一下重 */
ZXH.eagle={combo:(z,v)=>({x:n=>n?v.v2:v.v,on(n){zxFx('act',{w:'eagle',n,late:1})}})};
/* 雪獒金珠：连击更容易暴击，暴击就多追一下（不占连击次数，不用再掷） */
ZXH.ao={combo(z,v){let owe=0,got=0,ex=0,fr=0;return {go(n,mx,hit){fr=0;if(owe){owe--;ex++;fr=1;zxFx('act',{w:'ao',late:1});return true}return n-ex<mx&&hit()},kw:k=>({...k,crit:(k.crit||0)+v.v,zc:v.v}),free:()=>fr,on(n,cr){if(cr&&got<v.max){got++;owe++}}}}};
/* 天魔金珠：打出连击，下一招金法又快又省 */
ZXH.mo={combo:z=>({end(n){if(n)z.mo=1}}),cost:(z,v,c)=>z.mo?c*(1-v.v):c,time(z,v,t){if(!z.mo)return t;z.mo=0;return t*(1-v.v)}};

/* ===================== 专属妖宝：拳、掌、腿、剑二十件（规格 53 第七节） =====================
   节点的意思见开头，数都在 bal.js 的 BAL.zx。 */

/* ---------- 拳 ---------- */
/* 铁背拳扣：妖兽打中你一次，还上一拳 */
ZXH.iron={hurt(z){z.irn=1},after(z){if(z.irn&&zxUp()){z.irn=0;zxHit('iron')}}};
/* 灰鬃拳扣：拳法越放越快越省；夹着放别的招、垫基础战法都不掉 */
ZXH.mane={cost:(z,v,c)=>c*(1-v.v*z.mane),time:(z,v,t)=>t/(1+v.v*z.mane),end(z,v,sp){if(zxMine('mane',sp))z.mane=Math.min(v.max,z.mane+1)}};
/* 炎魔拳扣：崩解之后每秒再震一次，一次比一次重；又崩解就从头震，没震完的作废 */
ZXH.quake={mon(z){z.qk=[]},beng(z,v,e){z.qk=Array.from({length:v.n},(_,i)=>({t:i+1,d:e*ZXV.quake.v*(i+1)}))},tick(z,v,dt){if(!z.qk.length)return;for(const x of z.qk){x.t-=dt;if(x.t<=0)zxRaw('quake',x.d)}z.qk=z.qk.filter(x=>x.t>0)}};
/* 冰甲拳扣：攒够两拳的战意并成一拳；每只妖兽打中头一拳之前不用攒，有多少战意花多少 */
const zxArm=(v,c)=>Math.min(zyMax()-.01,v.n*c);
ZXH.armor={mon(z){z.first=1},wait:(z,v,c)=>!z.first&&(C.zy||0)<zxArm(v,c),cost:(z,v,c)=>Math.min(C.zy||0,v.n*c),pre:(z,v,d)=>(zxAdd('armor',ZXV.armor.v),d),after(z){z.first=0}};
/* 影魔拳扣：崩解一次多一个影子，陪你打接下来五拳；崩解的那一拳不算 */
ZXH.shade={beng(z){z.shn++},after(z,v){const n=z.shade.length;if(n&&zxUp()){z.shade=z.shade.map(x=>x-1).filter(x=>x>0);zxHit('shade',n)}while(z.shn>0){z.shn--;z.shade.push(v.n);if(z.shade.length>v.max)z.shade.shift()}}};

/* ---------- 掌 ---------- */
/* 龟纹掌托：破甲叠满后，下一掌撕下一半甲，多打一记重的 */
ZXH.tear={pre(z,v,d){z.tear=wsOf('掌')>=stCap('掌')?1:0;return d},after(z,v){if(!z.tear)return;z.tear=0;C.ws.掌=Math.floor(wsOf('掌')*v.keep);zxHit('tear')}};
/* 寒蟾掌托：每掌埋一道暗劲，三秒后发作 */
ZXH.palm={mon(z){z.palm=[]},after(z,v){z.palm.push({t:v.t,d:z.w*ZXV.palm.v})},tick(z,v,dt){if(!z.palm.length)return;let q=0;for(const x of z.palm){x.t-=dt;if(x.t<=0)q+=x.d}z.palm=z.palm.filter(x=>x.t>0);zxHitD('palm',q)}};
/* 石蜥掌托：垫基础战法的工夫攒进下一掌 */
ZXH.gecko={pad(z,v,t){z.wt=Math.min(v.max,z.wt+t)},pre(z,v,d){const n=z.wt;z.wt=0;return (zxAdd('gecko',ZXV.gecko.v*n),d)}};
/* 玄龟掌托：四掌画成一圆，化掉下一次挨打，把力推回去 */
ZXH.taiji={after(z,v){if(++z.tj>=v.n){z.tj=0;z.cir=1}},guard(z){if(!z.cir)return false;z.cir=0;zxPop('圆转化力','#9fe0c8');zxHit('taiji');return true}};
/* 魔将掌托：破甲叠满后每掌再深一层，停手就往下掉 */
ZXH.deep={mon(z){z.deep=z.idle=z.dd=0},pre:(z,v,d)=>(zxAdd('deep',ZXV.deep.v*z.deep),d),after(z,v){z.idle=z.dd=0;if(wsOf('掌')>=stCap('掌'))z.deep=Math.min(v.max,z.deep+1)},tick(z,v,dt){z.idle+=dt;if(z.idle<=v.t||!z.deep)return;z.dd+=dt*v.dn;while(z.dd>=1&&z.deep){z.dd--;z.deep--}}};

/* ---------- 腿 ---------- */
/* 豹筋缠带：每三招腿法白送一记扫尾 */
ZXH.sweep={after(z,v){if(++z.lc>=v.n&&zxUp()){z.lc=0;zxHitD('sweep',wuDmg(balV(BAL.tk),pathLv('腿',true))*guMen('腿')*(1+(B.wuElDmg||0)+(B.men_腿||0))*v.v)}}};
/* 雷豹缠带：每出六次腿法（没打中也算），妖兽下一次出手必定闪开；最多存一次，没用掉的留到下一只。
   闪开之后的反踢由腿修招牌打（新平衡大版本加的那条），这里只管闪开，和播「化成雷绕到侧面踢」的画面 */
ZXH.dodge={end(z,v,sp){if(zxMine('dodge',sp))z.dg=Math.min(v.n,z.dg+1)},sure(z,v){if(z.dg<v.n)return false;z.dg=0;zxHit('dodge');return true}};
/* 赤雀缠带：踢倒的那一下踏下来，之前踢得越多越重；换妖兽不清 */
ZXH.stomp={down(z){z.dn=1},after(z,v){z.kc=Math.min(v.max,z.kc+1);if(!z.dn)return;z.dn=0;if(!zxUp())return;const n=z.kc;z.kc=0;zxHit('stomp',n)}};
/* 寒蛟缠带：出手比妖兽快多少，腿法就痛多少 */
const zxSwift=(v,sp,m=C.mon)=>clamp(m.spd/monRate(m)/spT(sp.id)-1,0,v.max);
ZXH.swift={pre:(z,v,d,sp)=>(zxAdd('swift',ZXV.swift.v*zxSwift(v,sp)),d)};
/* 魇蹄缠带：每招腿法留一道残影，垫基础战法时踢出一道 */
ZXH.ghosts={after(z,v){z.im=Math.min(v.max,z.im+1)},pad(z){if(z.im>0&&zxHit('ghosts'))z.im--}};

/* ---------- 剑 ---------- */
/* 青翎剑穗：每第三道剑意斩，背后两道剑影一起斩下。这一份直接乘 */
ZXH.shadow={jyz(z,v){if(++z.sh<v.n)return 0;z.sh=0;return v.v}};
/* 骨刃剑穗：飞剑自己刺，剑意越高越快 */
ZXH.fly={tick(z,v,dt){if(!(zxD('fly')>0)||!armed())return;z.ft+=dt*(1+(C.jy||0)/v.per);if(z.ft>=v.t){z.ft-=v.t;zxHit('fly')}}};
/* 雷翎剑穗：每只妖兽的第一剑、之后每隔几秒一剑，是拔剑斩 */
ZXH.draw={mon(z){z.dr=0},tick(z,v,dt){if(z.dr>0)z.dr-=dt},after(z,v){if(z.dr>0)return;z.dr=v.t;zxHit('draw')}};
/* 冰棱剑穗：剑痕每秒往外渗血；剑意斩不再吃剑痕、也不用掉（zxScar） */
const zxScar=()=>zx('bleed');
ZXH.bleed={sec(){const n=wsOf('剑');if(n)zxHit('bleed',n)}};
/* 星陨剑穗：剑意斩之后几秒剑法不耗战意 */
ZXH.star={jyz(z,v){z.star=v.t;return 0},cost:(z,v,c)=>z.star>0?0:c};


for(const k in ZXN)if(ZXG[k])WLCAT[ZXN[k]]=zxP9(k);
