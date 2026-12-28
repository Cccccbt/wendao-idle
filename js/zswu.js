/* ===================== 专属妖宝：拳、掌、腿、剑二十件（规格 53 第七节） =====================
   节点的意思见 js/zhuanshu.js 开头，数都在 data.js 的 ZXV。 */

/* ---------- 拳 ---------- */
/* 铁背拳扣：妖兽打中你一次，还上一拳 */
ZXH.iron={hurt(){zxHit('iron')}};
/* 灰鬃拳扣：连着放拳法越放越快越省；放别的招清零，垫基础战法减半 */
ZXH.mane={cost:(z,v,c)=>c*(1-v.v*z.mane),time:(z,v,t)=>t/(1+v.v*z.mane),end(z,v,sp){z.mane=zxMine('mane',sp)?Math.min(v.max,z.mane+1):0},pad(z){z.mane=Math.floor(z.mane/2)}};
/* 炎魔拳扣：崩解之后每秒再震一次，一次比一次重；又崩解就从头震，没震完的作废 */
ZXH.quake={mon(z){z.qk=[]},beng(z,v,e){z.qk=Array.from({length:v.n},(_,i)=>({t:i+1,d:e*ZXV.quake.v*(i+1)}))},tick(z,v,dt){if(!z.qk.length)return;for(const x of z.qk){x.t-=dt;if(x.t<=0)zxRaw('quake',x.d)}z.qk=z.qk.filter(x=>x.t>0)}};
/* 冰甲拳扣：攒够两拳的战意并成一拳；每只妖兽打中头一拳之前不用攒，有多少战意花多少 */
const zxArm=(v,c)=>Math.min(zyMax()-.01,v.n*c);
ZXH.armor={mon(z){z.first=1},wait:(z,v,c)=>!z.first&&(C.zy||0)<zxArm(v,c),cost:(z,v,c)=>Math.min(C.zy||0,v.n*c),pre:(z,v,d)=>d*(1+ZXV.armor.v),after(z){z.first=0}};
/* 影魔拳扣：崩解一次多一个影子，陪你打接下来五拳；崩解的那一拳不算 */
ZXH.shade={beng(z){z.shn++},after(z,v){const n=z.shade.length;if(n&&zxUp()){z.shade=z.shade.map(x=>x-1).filter(x=>x>0);zxHit('shade',n)}while(z.shn>0){z.shn--;z.shade.push(v.n);if(z.shade.length>v.max)z.shade.shift()}}};

/* ---------- 掌 ---------- */
/* 龟纹掌托：破甲叠满后，下一掌撕下一半甲，多打一记重的 */
ZXH.tear={pre(z,v,d){z.tear=wsOf('掌')>=stCap('掌')?1:0;return d},after(z,v){if(!z.tear)return;z.tear=0;C.ws.掌=Math.floor(wsOf('掌')*v.keep);zxHit('tear')}};
/* 寒蟾掌托：每掌埋一道暗劲，三秒后发作 */
ZXH.palm={mon(z){z.palm=[]},after(z,v){z.palm.push({t:v.t,d:z.w*ZXV.palm.v})},tick(z,v,dt){if(!z.palm.length)return;let q=0;for(const x of z.palm){x.t-=dt;if(x.t<=0)q+=x.d}z.palm=z.palm.filter(x=>x.t>0);zxHitD('palm',q)}};
/* 石蜥掌托：垫基础战法的工夫攒进下一掌 */
ZXH.gecko={pad(z,v,t){z.wt=Math.min(v.max,z.wt+t)},pre(z,v,d){const n=z.wt;z.wt=0;return d*(1+ZXV.gecko.v*n)}};
/* 玄龟掌托：四掌画成一圆，化掉下一次挨打，把力推回去 */
ZXH.taiji={after(z,v){if(++z.tj>=v.n){z.tj=0;z.cir=1}},guard(z){if(!z.cir)return false;z.cir=0;zxPop('圆转化力','#9fe0c8');zxHit('taiji');return true}};
/* 魔将掌托：破甲叠满后每掌再深一层，停手就往下掉 */
ZXH.deep={mon(z){z.deep=z.idle=z.dd=0},pre:(z,v,d)=>d*(1+ZXV.deep.v*z.deep),after(z,v){z.idle=z.dd=0;if(wsOf('掌')>=stCap('掌'))z.deep=Math.min(v.max,z.deep+1)},tick(z,v,dt){z.idle+=dt;if(z.idle<=v.t||!z.deep)return;z.dd+=dt*v.dn;while(z.dd>=1&&z.deep){z.dd--;z.deep--}}};

/* ---------- 腿 ---------- */
/* 豹筋缠带：每三招腿法白送一记扫尾 */
ZXH.sweep={after(z,v){if(++z.lc>=v.n&&zxUp()){z.lc=0;zxHit('sweep')}}};
/* 雷豹缠带：每出六次腿法（没打中也算），妖兽下一次出手必定闪开；最多存一次，没用掉的留到下一只。
   闪开之后的反踢由腿修招牌打（新平衡大版本加的那条），这里只管闪开，和播「化成雷绕到侧面踢」的画面 */
ZXH.dodge={end(z,v,sp){if(zxMine('dodge',sp))z.dg=Math.min(v.n,z.dg+1)},sure(z,v){if(z.dg<v.n)return false;z.dg=0;zxFx('act',{w:'dodge'});return true}};
/* 赤雀缠带：踢倒的那一下踏下来，之前踢得越多越重；换妖兽不清 */
ZXH.stomp={down(z){z.dn=1},after(z,v){z.kc=Math.min(v.max,z.kc+1);if(!z.dn)return;z.dn=0;if(!zxUp())return;const n=z.kc;z.kc=0;zxHit('stomp',n)}};
/* 寒蛟缠带：出手比妖兽快多少，腿法就痛多少 */
const zxSwift=(v,sp,m=C.mon)=>clamp(m.spd/monRate(m)/spT(sp.id)-1,0,v.max);
ZXH.swift={pre:(z,v,d,sp)=>d*(1+ZXV.swift.v*zxSwift(v,sp))};
/* 魇蹄缠带：每招腿法留一道残影，垫基础战法时踢出一道 */
ZXH.ghosts={after(z,v){z.im=Math.min(v.max,z.im+1)},pad(z){if(z.im>0&&zxHit('ghosts'))z.im--}};

/* ---------- 剑 ---------- */
/* 青翎剑穗：每第三道剑意斩，背后两道剑影一起斩下。这一份直接乘 */
ZXH.shadow={jyz(z,v){if(++z.sh<v.n)return 1;z.sh=0;return 1+v.v}};
/* 骨刃剑穗：飞剑自己刺，剑意越高越快 */
ZXH.fly={tick(z,v,dt){if(!(zxD('fly')>0)||!armed())return;z.ft+=dt*(1+(C.jy||0)/v.per);if(z.ft>=v.t){z.ft-=v.t;zxHit('fly')}}};
/* 雷翎剑穗：每只妖兽的第一剑、之后每隔几秒一剑，是拔剑斩 */
ZXH.draw={mon(z){z.dr=0},tick(z,v,dt){if(z.dr>0)z.dr-=dt},after(z,v){if(z.dr>0)return;z.dr=v.t;zxHit('draw')}};
/* 冰棱剑穗：剑痕每秒往外渗血；剑意斩不再吃剑痕、也不用掉（zxScar） */
const zxScar=()=>zx('bleed');
ZXH.bleed={sec(){const n=wsOf('剑');if(n)zxHit('bleed',n)}};
/* 星陨剑穗：剑意斩之后几秒剑法不耗战意 */
ZXH.star={jyz(z,v){z.star=v.t;return 1},cost:(z,v,c)=>z.star>0?0:c};
