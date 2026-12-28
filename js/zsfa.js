/* ===================== 专属妖宝：水、木、土、金二十件（规格 53 第六节） =====================
   节点的意思见 js/zhuanshu.js 开头，数都在 data.js 的 ZXV。 */
/* 厚土诀护盾最厚多少，盾厚薄都按它折算 */
const zxShX=()=>Math.min(1,(C.sh||0)/tuCap());

/* ---------- 水 ---------- */
/* 石龟寒珠：冰封一次留三枚冰棱，之后每打中一招水法射一枚；刚冰封的那一招不射 */
ZXH.ice={frz(z,v){z.ice=Math.min(v.max,z.ice+v.n);z.icn=1},pre(z,v,d){z.icn=0;return d},after(z){if(z.ice>0&&!z.icn&&zxUp()){z.ice--;zxHit('ice')}}};
/* 蛟涎珠：抗控那几秒里，水法把寒气全化成浪 */
ZXH.wave={after(){const n=C.chill||0;if(n>0&&C.ccImm>0&&C.frozen<=0){C.chill=0;zxHit('wave',n)}}};
/* 赤蚁露珠：冰封一次一滴；灵力不够时用一滴白放一招，这一招更痛 */
ZXH.dew={frz(z,v){z.dew=Math.min(v.max,z.dew+1)},cost(z,v,c,sp){if(S.mp>=c||!z.dew||z.dcd>0||sp.aux)return c;z.dew--;z.dcd=v.cd;z.dw=1;return 0},pre:(z,v,d)=>z.dw?d*(1+ZXV.dew.v):d,end(z){z.dw=0}};
/* 冰魄水珠：不再冰封（zxNoFrz），每层寒气让水法出手更快 */
ZXH.frost={time:(z,v,t)=>t/(1+v.v*(C.chill||0))};
/* 虚空水珠：放三招水法（辅助招也算）攒满，涨潮几秒；潮里不再攒 */
ZXH.tide={pre:(z,v,d)=>z.tide>0?d*(1+ZXV.tide.v):d,end(z,v,sp){if(z.tide>0||!zxMine('tide',sp))return;if(++z.tl>=v.n){z.tl=0;z.tide=v.t}}};

/* ---------- 木 ---------- */
/* 竹影青珠：毒每跳长一节，按节数刺；换妖兽重长 */
ZXH.bamboo={mon(z){z.bam=0},pois(z,v){z.bam=Math.min(v.max,z.bam+1);zxHit('bamboo',z.bam)}};
/* 碧鳞珠：毒跳伤能暴击，暴击再添一层毒，蛇影咬一口 */
ZXH.snake={pois(z,v){if(Math.random()>=(B.crit||0)+aff('crit')+gSum('crit')+v.crit)return 1;C.poison=Math.min(stCap('木'),C.poison+1);zxHit('snake');return 1.8+(B.critDmg||0)}};
/* 蝎尾青珠：木法不当场掉血，分几秒毒完，总数更多；中毒层数的加成按毒发时算 */
ZXH.scorp={mon(z){z.sc=[]},pre(z,v,d){z.sc.push({d:d*(1+ZXV.scorp.v)/v.t,n:v.t});return 1},sec(z){let q=0;for(const x of z.sc){q+=x.d;x.n--}z.sc=z.sc.filter(x=>x.n>0);zxHitD('scorp',q*(1+wk('dushi')*(C.poison||0)))}};
/* 这一招有多少毒进体内（画面上代替那一下的伤害数字） */const zxSoak=sp=>{const l=zxC().sc,x=zx('scorp')&&zxMine('scorp',sp)&&l[l.length-1];return x?Math.round(x.d*x.n):0};
/* 冰蝶青珠：毒每跳按层数回气血；满血时攒成蝶群，攒够扑一次 */
ZXH.moth={pois(z,v){const mx=maxHp();if(S.hp<mx){S.hp=Math.min(mx,S.hp+mx*v.hp*C.poison);zxFx('act',{w:'moth',n:C.poison});return}z.bf+=C.poison;if(z.bf>=v.n){z.bf-=v.n;zxHit('moth')}}};
/* 噬星青珠：种子记下木法打出的伤害，每第三招全放；换妖兽不丢 */
ZXH.seed={after(z,v,r){z.seed+=r*ZXV.seed.v;if(++z.sn<v.n||!zxUp())return;const e=z.seed;z.sn=0;z.seed=0;zxRaw('seed',e)}};

/* ---------- 土 ---------- */
/* 山魈石心：盾有一半厚，下一招土法就把整面盾砸出去 */
ZXH.stone={pre(z,v,d){const f=zxShX();if(f>=v.lo){C.sh=0;zxHit('stone',f)}return d}};
/* 幽壤珠：盾挡下的伤害记着，下一招土法还回去，按挡了几份气血上限算 */
ZXH.debt={sh(z,v,a){z.ab+=a},after(z,v){if(!zxUp())return;const n=Math.min(v.max,z.ab/(maxHp()*v.per));z.ab=0;if(n>0)zxHit('debt',n)}};
/* 熔岩核：盾每秒化掉一点，烫一下；剩得不够就按剩多少算 */
ZXH.lava={sec(z,v){const f=maxHp()*v.hp,x=Math.min(C.sh||0,f);if(x>0){C.sh-=x;zxHit('lava',x/f)}}};
/* 阴魂土珠：盾被打破，石魂替你挨下一次出手，再还一拳 */
ZXH.soul={sh(z,v,a){if(a>0&&C.sh<=0)z.soul=1},guard(z){if(!z.soul)return false;z.soul=0;zxPop('石魂替你挡下','#d9b07a');zxHit('soul');return true}};
/* 星核土珠：盾越厚土法越痛 */
ZXH.core={pre:(z,v,d)=>d*(1+ZXV.core.v*zxShX())};

/* ---------- 金：都在连击里做文章 ---------- */
/* 狼瞳金珠：连击每多一下攒一颗，满五颗咬一口 */
ZXH.fang={combo:(z,v)=>({on(n){if(n>v.max)return;if(++z.fang>=v.n&&zxUp()){z.fang-=v.n;zxHit('fang')}}})};
/* 骨金珠：一招没连上，下一招必定多打一下，这一下更重 */
ZXH.bone={combo(z){const s=z.bone;return {go:(n,mx,hit)=>s&&!n||n<mx&&hit(),x:n=>s&&!n?1+ZXV.bone.v:1,end(n){z.bone=n?0:1}}}};
/* 鹰瞳金珠：连击一下比一下重 */
ZXH.eagle={combo:(z,v)=>({x:n=>1+(n?v.v2:v.v),on(n){zxFx('act',{w:'eagle',n,late:1})}})};
/* 雪獒金珠：连击更容易暴击，暴击就多追一下（不占连击次数，不用再掷） */
ZXH.ao={combo(z,v){let owe=0,got=0,ex=0;return {go(n,mx,hit){if(owe){owe--;ex++;zxFx('act',{w:'ao',late:1});return true}return n-ex<mx&&hit()},kw:k=>({...k,crit:(k.crit||0)+v.v}),on(n,cr){if(cr&&got<v.max){got++;owe++}}}}};
/* 天魔金珠：打出连击，下一招金法又快又省 */
ZXH.mo={combo:z=>({end(n){if(n)z.mo=1}}),cost:(z,v,c)=>z.mo?c*(1-v.v):c,time(z,v,t){if(!z.mo)return t;z.mo=0;return t*(1-v.v)}};
