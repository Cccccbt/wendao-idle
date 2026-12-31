/* ===================== 满配（v0.217.0） =====================
   「自动搭配」里的另一页：把手上有的法宝都养满、学会的招都练满，再挑出最强的一套法宝和招式，看以后该养哪几件。只看，不换。
   只用手上有的（C 2026-12-31「要的是有的装备拉满」）：没有的法宝、没学会的招不算；学会的招练满能进化的，按进化后的算。
   满到哪一步：品质极品，阶位升到本境界炼得出的最高一阶（手上更高的照旧），祭炼到顶（筑基起，十层），铭刻随便挑；修炼、炼法、炼体、神识都到本境界的顶，关隘全过。
   兵器成了哪一形就是哪一形；只有人王能随意换形。灵根根骨、功法、宗门、丹药、灵兽照他现在的。
   搜法和自动搭配同一套（ordauto.js aoSearch 真打），只是在一份养满的假存档 AFV 上算，算完假存档就扔掉。
   照谁打：满配时小妖一下就倒、首领也只撑几秒，拿它们比，快的慢的看不出差别。所以打 60 秒木桩比每秒伤害；首领那套把木桩当首领，对首领才有的加成也算。
   不跟着眼下选的走，算一次记在 S.atf；换了境界、灵根根骨、宗门、游戏版本就作废，得了新法宝新招的先摆着旧的，再算一遍。 */
const AF={gear:.3,kinds:6,alt:8,z:.02,lean:.06};
/* 首领木桩：和木桩一样，只是算首领。平时那套用平常的木桩 */
const afTar=k=>k==='b'?{...dpPile(),id:'_pileb'+S.bt,pile:0,boss:1}:null;
const afSig=()=>[VERSION,S.bt,S.hd?'h':[...(S.root||[])].sort().join(''),[...(S.gu||[])].sort().join(''),JSON.stringify([S.rootP||0,S.guP||0]),inSect()?S.sect.id:''].join('|');
/* 本境界同一路的白板最高炼得出几阶 */
function afTier(sl,p){for(let t=6;t>0;t--){const id=BLKID(sl,t,p);if(id&&rOf('g:'+id)<=S.bt)return t}return 0}
/* 学会的招，练满能进化的接着进化（到这个境界进化得了的那一式为止）；只留最后那一式 */
function afSpl(){const h=new Set(S.spl);for(const id of h){const e=SPLM[id]&&SPLM[id].evo;if(e&&evoOk(e))h.add(e)}return [...h].map(i=>SPLM[i]).filter(x=>x&&!x.gone&&!x.dodge&&!x.demon&&mvOpen(x)&&!(x.evo&&h.has(x.evo))).map(x=>x.id)}
/* 每个境界验证过的强排法（来自平衡实验室 lab/plan.js 第八版定稿）；招*几 是占几个招位，bs: 是基础战法 */
const AFS=[
 'liuyun*2 d9_剑 bs:guizang;liuyun*3 d9_剑 bs:guizang;gengjin gengjin d9_金 bs:jiuxiao;gengjin*3 bs:b_leiji;bingzhui d9_水 bingzhui bs:hanpozhen;bingzhui*3 bs:bingzhen;d9_木*2 tengfu bs:wanmuci;tengfu*3 bs:qingmu;huoqiu d9_火 huoqiu;huoqiu*3 bs:yanbao;d9_土 luoshi*2 bs:shanyue;luoshi*3 bs:shanyue;d9_拳*2 bengquan bs:guiyuan;bengquan*3 bs:yanqiang;d9_掌 kaishan kaishan bs:shanyue;kaishan*3 bs:lingdan;saotang saotang d9_腿 bs:lingdan;saotang*3 bs:shanyue;d9_剑 liuyun*2 bs:guizang;liuyun*3 bs:cangfeng;huoqiu gengjin*2;gengjin bingzhui luoshi bs:huodan;kaishan*2 saotang;bengquan kaishan saotang;kaishan gengjin huhuo saotang bs:cangfeng',
 'lieshan lieyan xuanfeng*2 d9_木 d9_腿 d9_火 bs:huodan;lieyan lieshan xuanfeng*2 d9_木 d9_腿 d9_火 bs:huodan;jianqi d9_金 jinren jianqi bs:jiuxiao;jinren*4 bs:b_leiji;hanbing kongshui d9_水 kongshui bs:bingzhen;kongshui*4 bs:hanpozhen;d9_木 chanling*3;chanling*4 bs:wanmuci;lieyan d9_火*2 d9_火 bs:yanbao;lieyan*4 bs:huodan;d9_土 feiyan*3 bs:shanyue;feiyan*4 bs:shanyue;d9_拳 lieshi lieshi lieshi bs:lingdan;lieshi*4 bs:lingbaozhu;d9_掌 cuiyue*2 cuiyue;zhenshan*4 bs:hanshan;xuanfeng xuanfeng d9_腿 xuanfeng bs:lingdan;xuanfeng*4 bs:hanshan;jinghong jinghong d9_剑 jinghong bs:guizang;tiangang*4 bs:guizang;lieyan jianqi*3;jianqi*2 hanbing qingteng bs:bingzhen;kongshui lieyan feiyan jianqi;cuiyue*3 xuanfeng;lieshan cuiyue xuanfeng*2 bs:pojunj;lieshan zhenshan d9_腿 tiangang;cuiyue tiangang lieshi xuanfeng bs:pojunj;hanbing danhuo feiyan jianqi cuiyue bs:hanshan',
 'zhenshan pojun chuanyun*2 tianhe dz_ww d9_腿 bs:lingbaozhu;zhenshan*2 pojun chuanyun*2 tianhe dz_ww d9_腿 bs:lingbaozhu;d9_火*3 d9_腿 fentianhuo chuanyun d9_木;d9_火*4 d9_腿 fentianhuo chuanyun d9_木;qianren qianren*3 d9_金 qianren bs:jiuxiao;qianren*6 bs:jiuxiao;bingpo*2 d9_水 bingpo bingpo*2 bs:bingzhen;bingpo*6 bs:bingzhen;d9_木 wanmu*5;wanmu*6 bs:wanmuci;fentianhuo aux_huo d9_火*4;fentianhuo*6 bs:yanbao;yuling*5 d9_土 bs:yanqiang;shanbeng*6 bs:shanyue;d9_拳 pojun pojun pojun pojun pojun bs:lingbaozhu;pojun*6 bs:guiyuan;d9_掌 fantian*3 fantian*2;fantian*6 bs:hanshan;chuanyun*5 d9_腿 bs:hanshan;chuanyun*6 bs:hanshan;tianhe*2 tianhe d9_剑 tianhe*2 bs:guizang;tianhe*6 bs:guizang;longyan*3 qianren*2 aux_huo bs:yanqiang;aux_jin qianren longyan*2 xiaokun aux_huo bs:bingzhen;longyan*2 shanbeng qianren kongshui aux_huo bs:lingdan;shanbeng jinren aux_tu bingzhui wanmu longyan bs:qingmu;shanbeng*2 yujian kongshui qingteng longyan bs:b_leiji;fantian*5 chuanyun bs:bengyue;chuanyun*2 fantian*2 pojun*2 bs:hanshan;chuanyun pojun fantian tianhe dz_ww*2 bs:guiyuan;longzhua*2 pojun*2 chuanyun tianhe bs:bengyue;qianren bingpo longyan pojun longzhua*2 yuling tatian bs:guiyuan',
 'zhenshan pojun tatian jinghong dz_ww*2 d9_腿 bs:guizang;zhenshan pojun lianhuan aux_huo tianhe dz_ww*3 bs:lingbaozhu;zhenshan tianhe chuanyun aux_huo pojun dz_ww*3 bs:lingbaozhu;zhenshan pojun chuanyun tianhe dz_ww*2 d9_腿 bs:guizang;aux_jin qianren*4 d9_金 qianren bs:lingdan;qianren*7 bs:lingdan;d9_水 aux_shui xuanbing*5 bs:hanpozhen;xuanbing*7 bs:hanpozhen;d9_木 wanmu*6 bs:wanmuci;wanmu*7 bs:wanmuci;aux_huo fentianhuo d9_火*5 bs:yanbao;fentianhuo*7 bs:huodan;aux_tu yuling*5 d9_土 bs:shanyue;zhenyue*7 bs:yanqiang;d9_拳 pojun pojun pojun pojun pojun pojun bs:shanyue;pojun*7 bs:lingbaozhu;d9_掌 fantian*3 fantian*3;longzhua*7 bs:hanshan;chuanyun*5 chuanyun d9_腿 bs:hanshan;chuanyun*7 bs:hanshan;tianhe*5 d9_剑*2 bs:guizang;tianhe*7 bs:fenguang;zhenyue*5 fentianhuo aux_huo bs:lingbaozhu;zhenyue*3 qianren xuanbing aux_huo aux_jin bs:qingmu;qianren aux_jin xuanbing*2 longyan*2 zhenyue;hanbing tengfu shanbeng jinren aux_huo lieyan dz_wx*2 bs:wanmuci;tengfu huoqiu qianren bingpo shanbeng dz_wx*2;zhenyue*2 qianren longyan xuanbing qingteng aux_huo bs:wanmuci;fantian*6 tatian;pojun wanjian*5 chuanyun bs:lingdan;pojun fantian chuanyun tianhe dz_ww*3 bs:guiyuan;pojun fantian*3 chuanyun*2 wanjian bs:lingdan;qianren chuanyun kongshui zhenyue dz_wx*2 luomu danhuo bs:qingmu',
 'd9_木 shanbeng yujian bingzhui aux_huo lieyan dz_wx*4 bs:hanpozhen;d9_木 shanbeng yujian bingzhui aux_huo*2 lieyan dz_wx*4 bs:hanpozhen;zhenshan pojun tatian tianhe dz_ww*5 d9_腿 bs:fenguang;qianren*5 aux_jin d9_金 qianren*2 bs:jiuxiao;qianren*9 bs:b_leiji;xuanbing*7 aux_shui d9_水 bs:bingzhen;bingpo*9 bs:bingzhen;d9_木 wanmu*8 bs:qingmu;wanmu*9 bs:qingmu;fentianhuo aux_huo d9_火*7 bs:guiyuan;fentianhuo*9 bs:huodan;aux_tu d9_土 yuling*7 bs:guiyuan;shanbeng*9 bs:lingdan;d9_拳 pojun pojun pojun pojun pojun pojun pojun pojun bs:lingbaozhu;pojun*9 bs:lingdan;d9_掌 xuehedj*7 xuehedj bs:yanqiang;xuehedj*9 bs:lingdan;chuanyun*4 chuanyun*4 d9_腿 bs:shanyue;chuanyun*9 bs:shanyue;tianhe*7 d9_剑*2 bs:guizang;tianhe*9 bs:cangfeng;longyan*6 qianren*2 aux_jin bs:huodan;aux_jin yuling*3 qianren*3 xuanbing aux_huo bs:pugong;longyan*2 zhenyue*3 aux_shui aux_jin qianren xuanbing bs:wanmuci;tengfu huoqiu qianren bingpo shanbeng dz_wx*4;wanmu danhuo*2 qianren xuanbing*2 zhenyue*2 aux_jin bs:lingdan;tatian xuehedj*8 bs:cangfeng;pojun xuehedj*7 chuanyun bs:lingdan;zhenshan pojun tatian tianhe dz_ww*5 bs:bengyue;chuanyun fantian*5 tianhe pojun bs:lingdan;shanbeng wanjian longyan qianren*2 chuanyun*3 xuanbing qingteng dz_wx bs:pugong'].map(x=>x.split(';'));
/* 学会的战法，练满能进阶的也算 */
const afBs=()=>{const h=new Set(BASIC.filter(b=>bsHas(b.id)).map(b=>b.id));for(const id of h){const e=BSM[id]&&BSM[id].evo;if(e&&BSM[e])h.add(e)}return [...h]};
/* 手上的一件养满是什么样 */
function afMax(x){const G=GEAR[x.b],g={...x,q:Math.max(3,x.q||0)};if(S.bt>=1)g.jx=Math.max(x.jx||0,jxCap(x));if(G.rw!==2){const t=afTier(G.slot,G.slot==='weapon'?wtOf(x):null);if(t>gT(x))g.t=t}return g}
/* 每个部位手上有哪几种，每种一件：有自己效果的各算各的；没效果的养满了都一样，同一形只留一件。一样的留眼下养得最好的 */
function afPool(){const P={};for(const sl of SLOTS){const m=new Map();for(const g of S.gear){const G=GEAR[g.b];if(!G||G.slot!==sl)continue;const own=atSp(g.b)||!mkBlank(g.b)||G.from||G.zc,k=(own?g.b:'')+'|'+(sl==='weapon'&&G.rw!==2?wtOf(g):''),v=[wlG(afMax(g)),g.jl||0,gT(g),g.q||0,g.jx||0,S.eq[sl]===g.u?1:0],o=m.get(k),i=o?v.findIndex((x,i)=>Math.abs(x-o.v[i])>1e-9):0;if(!o||i>=0&&v[i]>o.v[i])m.set(k,{g,v,k})}P[sl]=[...m.values()]}return P}
/* 手上有哪些：得了新的、学了新招就变，养一养不变 */
const afHand=()=>[...Object.values(afPool()).flat().map(x=>x.k+(x.g.jl||0)).sort(),...afSpl().sort(),...afBs().sort()].join();
/* 摆满的假存档：现在的存档抄一份，等级、招式、战法都到顶。法宝不放进去，用到哪件造哪件 */
function afSave(){const V=JSON.parse(JSON.stringify(S)),c=LVCAP[S.bt];Object.defineProperty(V,'pool',{value:afPool()});/* 不列出来，抄存档时就不带它 */for(const k of ['ti','fa','shen'])if(gateOk(k))V.xp[k]=Math.max(V.xp[k]||0,xpT(k)[c-1]);V.xp.cult=Math.max(V.xp.cult||0,xpT('cult')[c-1]);
 const n=k=>gateOk(k)?STG[k].filter(g=>g.lv<=c&&!(g.bt>S.bt)).length:(S.stg||{})[k]||0;V.stg={ti:n('ti'),fa:n('fa'),shen:n('shen')};
 V.spl=afSpl();V.shm={};V.spl.forEach(i=>V.shm[i]=MOVEXP[9]);V.bsl=afBs();V.bsm={};V.bsl.forEach(i=>V.bsm[i]=BSXP[9]);
 V.spells=S.spells.map(i=>{while(!V.spl.includes(i)&&SPLM[i]&&SPLM[i].evo)i=SPLM[i].evo;return i}).filter((i,j,a)=>V.spl.includes(i));if(V.spells.length!==S.spells.length)V.spn=V.spells.map(()=>1);
 V.eq={};V.gear=[];V.gear.toJSON=()=>[];/* 推算每场都抄一份存档，造出来的几百件不跟着抄 */return V}
/* 在假存档上做一件事，做完换回来 */
function afIn(V,f){const s=S;S=V;recalc0();try{return f()}finally{S=s;recalc0()}}
/* 假存档上的一套搜法，接口同 atKit */
function afKit(V,w,last){const tar=afTar(w),{ehp,val,sig}=atEst(null,w,tar),I=new Map(),F=new Map(),Z=new Map(),PL=new Map(),bt=V.bt,P=V.pool;
 /* 造一件养满的：x 手上的哪件，p 铭哪一路，f 人王化成哪一形。编号都是负的，不会和真的撞 */
 const it=(x,p,f)=>{const rw=GEAR[x.b].rw===2,k=[x.u,rw?'':p,rw?f:''].join();if(I.has(k))return I.get(k);const g={...afMax(x),u:-(I.size+1),o:x};if(rw)g.fm=f;else if(p&&p!==gMk(g)&&mkAble(g)){delete g.mk;if(p!==mkOwn(g)){g.mk=p;g.mks=[p]}}V.gear.push(g);I.set(k,g.u);return g.u};
 /* 这套排法走哪几路 */
 const use=()=>{const u=[...mkUsed()].filter(p=>P9.includes(p));return u.length?u:[V.root&&V.root[0]||V.gu&&V.gu[0]||'剑']};
 const form=U=>U.includes('剑')?'剑':U[0];
 const bOf=u=>V.gear.find(g=>g.u===u),all=(sl,U,p)=>P[sl].map(x=>it(x.g,p,form(U)));
 const mks=(u,U)=>{const g=bOf(u);return U.map(p=>it(g.o,p,p))};
 /* 从每个部位第一件起，每个部位先挑哪一件、再挑铭哪一路，来回几遍到不再变 */
 const climb=(U,e)=>{S.eq=e;recalc0();for(let r=0;r<4;r++){let ch=0;for(const sl of SLOTS){const o=e[sl];let b=o,bv=0;const t=u=>{e[sl]=u;recalc0();const v=val();if(v>bv*(1+1e-6)){bv=v;b=u}};if(o)t(o);const p=o?gMk(bOf(o))||U[0]:U[0];for(const u of all(sl,U,U.includes(p)?p:U[0]))if(u!==o)t(u);if(b&&U.length>1)for(const u of mks(b,U))if(u!==b)t(u);e[sl]=b;recalc0();if(b!==o)ch++}if(!ch)break}return [e,val()]};
 const start=(U,f)=>Object.fromEntries(SLOTS.map((sl,i)=>[sl,P[sl].length?it(P[sl][0].g,f(i),form(U)):null]));
 const U0=use(),K={full:1,tar,sig,kinds:AF.kinds,learn(l,e){F.set(sig(l),e)},
  /* 起点：上回算出来的那套（再算一次只会更好），和平衡时一套套真打验证过的强排法里走得了的 */seed:()=>[...(last&&last.l.every(i=>V.spl.includes(i)&&mvOpen(SPLM[i]))?[{l:last.l,s:last.s,b:last.b,e:Object.fromEntries(SLOTS.map((sl,i)=>{const g=last.g[i],x=g&&P[sl].find(x=>x.g.b===g.b);return [sl,x?it(x.g,gMk(g),g.fm):P[sl].length?it(P[sl][0].g,U0[0],form(U0)):null]}))}]:[]),...AFS[bt].map(t=>{const w=t.split(' '),q=w.filter(x=>!x.startsWith('bs:')).map(x=>x.split('*')),b=(w.find(x=>x.startsWith('bs:'))||'').slice(3);return {l:q.map(x=>x[0]),s:q.map(x=>+x[1]||1),b:b&&V.bsl.includes(b)&&mvOpen(BSM[b])?b:''}}).filter(x=>x.l.every(i=>V.spl.includes(i)&&mvOpen(SPLM[i])))],g:AF.gear,V,gear:e=>SLOTS.map(sl=>e[sl]&&V.gear.find(g=>g.u===e[sl])).filter(Boolean),e0:null,
  fit(l){const k=sig(l);if(!F.has(k))F.set(k,atWith({},l,()=>{const U=use(l),L=[climb(U,start(U,()=>U[0]))];if(U.length>1)L.push(climb(U,start(U,i=>U[i%U.length])));return {...L.sort((a,b)=>b[1]-a[1])[0][0]}}));return F.get(k)},
  alt(e,sl,l){const k=atK(e)+'|'+sl+'|'+sig(l);if(!Z.has(k))Z.set(k,atWith(e,l,()=>{const U=use(l),o=e[sl],p=o&&gMk(bOf(o)),L=[...new Set([...all(sl,U,U.includes(p)?p:U[0]),...(o?mks(o,U):[])])].filter(u=>u!==o).map(u=>{S.eq={...e,[sl]:u};recalc0();const b=bOf(u).b;return {u,v:val(),x:atSp(b)&&!uqWhy(b)}}).sort((a,b)=>b.v-a.v);return [...new Set([...L.slice(0,AT.alt),...L.filter(x=>x.x).slice(0,AF.alt)].map(x=>x.u))]}));return Z.get(k).map(u=>({...e,[sl]:u}))},
  mut(e,l,pick){const L=this.alt(e,pick(SLOTS),l);return L.length?pick(L):null},
  bs(b,e){return BSM[b].wq&&!(e.weapon&&wtOf(bOf(e.weapon))==='剑')?bsBase().id:b},
  z(e){const k='z'+atK(e);if(!Z.has(k))Z.set(k,Math.pow(atWith(e,null,ehp),AF.z));return Z.get(k)}};
 K.e0=K.fit(ordOn().map(x=>x.id));return K}
/* 一套结果记成存得住的样子：每件只记是哪件、铭什么、成什么形 */
const afPack=(V,c)=>({l:[...c.l],s:[...c.s],b:c.b,g:SLOTS.map(sl=>{const g=c.e[sl]&&V.gear.find(x=>x.u===c.e[sl]);if(!g)return null;const {u,o,af,mks,...r}=g;return r})});
/* 一口气算完（测试用） */
function afRun(k,seed=1,last){return ordWith(k,()=>{const V=afSave();return afIn(V,()=>{const r=aoRun(seed,null,afKit(V,k,last));return {...afPack(V,r),d:r.d,n:r.n}})})}
/* 现在这身、这套顺序打同一个木桩 */
function* afBase(k){const t=afTar(k);let s=0;for(let i=0;i<40;i++){const r=dpFight(i*104729+500009,DPT,null,.1,t);s+=r?r.d:0;yield {n:i+1,p:(i+1)/40}}return {d:s/40}}

/* ---------- 分帧算 ---------- */
/* AFJ 正在算的 {k, st 0 先打现在这套 1 搜满配, top 眼下最好的}；AFB 现在这套真打的 {sig,bt,d} */
let AFJ=null,AFB={},ATV='own';
const afGot=k=>{const r=(S.atf||{})[k];return r&&r.sig===afSig()?r:null},/* 算完以后手上又多了、少了 */afOld=r=>!!r&&r.h!==afHand(),afNow=k=>AFB[k]&&AFB[k].sig===atSig()&&AFB[k].bt===S.bt?AFB[k]:null;
const afStop=()=>{AFJ=null};
/* 打开这一页：没算过就开始算；算过了只把现在这套再打一遍 */
function afAuto(){if(AFJ||ATJ||AOJ)return;if(!afGot(OSV)||afOld(afGot(OSV)))afGo(OSV);else if(!afNow(OSV))afGo(OSV,1)}
function afGo(k,base){if(ATJ)ATJ=null;if(AOJ)AOJ=null;aoUpEnd();AFJ={k,sig:afSig(),base,/* 再算一次换一批随机数 */sd:1+((afGot(k)||{}).r||0),st:afNow(k)&&!base?1:0,n:0,p:0,g:null,top:null};atSync();setTimeout(afStep,30,AFJ)}
function afStep(J){if(AFJ!==J)return;if(afSig()!==J.sig){AFJ=null;atSync();return}const t=performance.now(),go=()=>{let r;do r=J.g.next();while(!r.done&&performance.now()-t<45);return r};let r;
 if(!J.st){if(!J.g)J.bs=atSig();else if(atSig()!==J.bs){/* 先打的这一遍里换了东西，从头打 */J.g=null;J.bs=atSig()}r=ordWith(J.k,()=>{if(!J.g)J.g=afBase(J.k);return go()});if(r.done){AFB[J.k]={sig:J.bs,bt:S.bt,...r.value};J.g=null;J.st=1;J.n0=J.n;if(J.base){AFJ=null;atSync();return}}else{J.n=r.value.n;J.p=.06*r.value.p}}
 else{if(!J.V)J.V=ordWith(J.k,afSave),J.h=afHand();r=afIn(J.V,()=>{if(!J.g){const K=afKit(J.V,J.k,afGot(J.k));K.see=c=>{const k=aoKey(c);if(J.tk!==k){J.tk=k;J.top=afPack(J.V,c);J.dr=1}};J.g=aoSearch(J.sd,null,K)}return go()});
  if(r.done){const v=r.value;AFJ=null;(S.atf=S.atf||{})[J.k]={sig:J.sig,h:J.h,...afPack(J.V,v),n:v.n,d:v.d,r:J.sd};dirty=true;atSync();return}J.p=Math.max(J.p,.06+.94*Math.min(1,r.value.p));J.n=(J.n0||0)+r.value.n}
 if(J.dr){J.dr=0;atSync()}else{document.querySelectorAll('.afp i').forEach(e=>e.style.width=(J.p*100).toFixed(1)+'%');document.querySelectorAll('.afn').forEach(e=>e.textContent=fmt(J.n))}setTimeout(afStep,6,J)}

/* ---------- 养到哪了 ---------- */
/* 一件：{k:'ok' 养满了, 'up' 还要养, 'no' 算完以后没了, l 还差哪几样} */
function afHas(g){const TN=['','一','二','三','四','五','六'],rw=GEAR[g.b].rw===2,lack=x=>[(x.q||0)<g.q&&(n=>{const h=upHave(x);return h>=n?`融 ${n} 件同件到${QN[g.q]}`:`还缺 ${n-h} 件同件（升到${QN[g.q]}）`})(upNeed(x,g.q)),gT(x)<gT(g)&&`升到${TN[gT(g)]}阶`,S.bt>=1&&(x.jx||0)<jxCap(x)&&`祭炼到 ${jxCap(x)} 层`,gMk(x)!==gMk(g)&&(rw?`化成${gMk(g)}的形态`:`铭「${gMk(g)}」`)].filter(Boolean);
 const L=S.gear.filter(x=>x.b===g.b&&(rw||wtOf(x)===wtOf(g))).map(x=>({x,l:lack(x)})).sort((a,b)=>a.l.length-b.l.length)[0];return L?{k:L.l.length?'up':'ok',l:L.l,x:L.x}:{k:'no',l:[]}}
function afMv(id,bs){let p=bs?BSM[id]:SPLM[id];const L=bs?BASIC:SPL,has=i=>bs?bsHas(i):S.spl.includes(i),lv=bs?bsLv(id):splLv(id);if(has(id))return p.src==='dz'||lv>=9?{k:'ok'}:{k:'up',t:`现在${LAYERN[lv]}`};while(p=L.find(x=>x.evo===p.id))if(has(p.id))return {k:'up',t:`「${p.n}」练满后进化`};return {k:'no'}}
const AFT={ok:['ok','养满了','g'],up:['up','要养','y'],no:['bag','没了','']},afI=k=>k==='ok'?ori('ok'):k==='up'?tuI:icon('bag','#b9a7a0');
const afG=(g,i)=>({u:-1,af:[],...g});

/* ---------- 界面 ---------- */
/* 弹窗顶上：看手上的，还是看满配 */
function afTop(){return `<h3>${ori('fit')}自动搭配<span class="seg afs" role="tablist">${[['own','bag','手上的','从现有的法宝和学会的招里挑，看过再换'],['full','full','满配','手上有的法宝都养满、学会的招都练满，看哪一套最强\n只看，不换']].map(x=>`<button role="tab" aria-selected="${ATV===x[0]}" class="${ATV===x[0]?'on':''}" data-at="v${x[0]}"${tipA(x[3])}>${x[1]==='bag'?icon('bag','#d9b07a'):`<svg viewBox="0 0 24 24" class="ori" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400l-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.9z" fill="#ffd76a" stroke="#8a6420" stroke-width="1.200" stroke-linejoin="round"/></svg>`}${x[2]}</button>`).join('')}</span></h3>`}
/* 归这一页管的按钮 */
function afClick(k){if(k==='vown'||k==='vfull'){ATV=k.slice(1);if(ATV==='own'){afStop();force=dirty=true}atSync();if(ATV==='full')afAuto();return true}
 if(ATV!=='full')return false;if(k==='w'||k==='b'){if(OSV!==k){OSV=k;afStop();ATR=null;force=dirty=true}atSync();afAuto();return true}if(k==='go'){afGo(OSV);return true}if(k==='stop'){afStop();atSync();return true}return false}
function afCell(sl,g0){if(!g0)return `<div class="ats"><small>${GSLOTN[sl]}</small><span class="atx"><span class="atg no">${slotIc(sl)}</span></span><b>空着</b></div>`;const g=afG(g0),h=afHas(g),T=AFT[h.k];
 return `<div class="ats af-${h.k}" tabindex="0" data-tipk="afg:${sl}"><small>${GSLOTN[sl]}</small><span class="atx"><span class="atg">${gIc(g,sl)}</span></span><b style="color:${QC[g.q]}">${gNm(g)}</b><em class="aft ${T[2]}">${afI(h.k)}${T[1]}</em></div>`}
/* 眼下摆着的是哪一份：算好的，或算到一半最好的 */
const afCur=()=>AFJ&&AFJ.st?AFJ.top||(AFJ.k===OSV?afGot(OSV):null):afGot(OSV);
TIPS.afg=sl=>{const r=afCur(),g0=r&&r.g[SLOTS.indexOf(sl)];if(!g0)return '';const g=afG(g0),h=afHas(g),i=SLOTS.indexOf(sl),L=r.g.map((x,j)=>x&&{...afG(x),u:-1-j}).filter(Boolean),/* 照穿着这一身、排着这个顺序写，铭刻、共鸣、条件才对得上 */V={...S,gear:L,eq:Object.fromEntries(SLOTS.map((q,j)=>[q,r.g[j]?-1-j:null])),spl:[...new Set([...S.spl,...r.l])],spells:[...r.l],spn:[...r.s],bs:r.b},t=afIn(V,()=>TIPS.st('g:'+(-1-i)));
 return t+`<div class="tts">${afI(h.k)} ${h.k==='ok'?'养满了':h.k==='up'?'还要：'+h.l.join('、'):'算完以后不在手上了'}</div>`};
function afRow(r){const cell=(id,i,bs)=>{const h=afMv(id,bs),T=AFT[h.k],n=bs?1:r.s[i];return `<span class="atv${bs?' bs':''} af-${h.k}"${tipA(`${bs?'基础战法':ORK[aoK(id)]}「${ordName(id)}」${bs?'：灵力或战意不够时打它':''}${n>1?`\n${hbTip(n)}`:''}\n${T[1]}${h.t?`：${h.t}`:''}`)}>${ordIc(id)}<b>${ordName(id)}</b>${n>1?`<i>${ori('hb')}${n}</i>`:''}${bs?`<i>${ori('bs')}</i>`:''}<em class="aft ${T[2]}">${afI(h.k)}</em></span>`};
 return `<div class="atm">${r.l.map((id,i)=>cell(id,i)).join(`<i class="ata">${ori('right')}</i>`)}${cell(r.b,0,1)}</div>`}
function afBody(){const k=OSV,J=AFJ&&AFJ.k===k?AFJ:null,R=afGot(k),r=afCur(),B0=afNow(k),busy=J&&J.st===1,TN=['','一','二','三','四','五','六'];
 const seg=`<div class="atk"><span class="seg" role="tablist">${['w','b'].map(x=>`<button role="tab" aria-selected="${x===k}" class="${x===k?'on':''}" data-at="${x}"${tipA(x==='w'?'打木桩，比每秒伤害':'打木桩，对首领才有的加成也算上')}>${ori(OSN[x][1])}${OSN[x][0]}</button>`).join('')}</span><span class="vch"${tipA('打 60 秒，比每秒伤害\n满配时妖兽、首领几秒就倒，分不出哪套更强')}>${ori('pile')}木桩</span></div>`;
 const cap=`<div class="afc">${[[qIc(3),'极品','每件都升到极品'],[tuI,`${TN[Math.max(...SLOTS.map(sl=>afTier(sl,sl==='weapon'?'剑':null)))]}阶`,'升到本境界炼得出的最高一阶，手上更高的照旧'],S.bt>=1&&[icon('ding','#f2b632'),'祭炼十层','每件都祭炼到顶'],[ori('auto'),'招式九层','学会的招和战法都练满，能进化的按进化后算'],[icon(SK.cult.ic,SK.cult.c),`${LVCAP[S.bt]} 级`,'修炼、炼法、炼体、神识都到本境界的顶\n灵根根骨、功法、宗门、丹药照你现在的']].filter(Boolean).map(x=>`<span class="vch"${tipA(x[2])}>${x[0]}${x[1]}</span>`).join('')}</div>`;
 const mid=J?`<div class="atr">${ori('fit')}<span class="aob afp"><i style="width:${(J.p*100).toFixed(1)}%"></i></span><small${tipA('在一份养满的假存档上真打，不动你的东西\n下面摆的是眼下找到最好的，还会变')}>${busy&&J.top?'眼下最好 · ':''}已试打 <b class="afn">${fmt(J.n)}</b> 场</small></div>`:'';
 const old=!J&&afOld(R),c={ok:0,up:0,no:0};if(r)r.g.forEach(g=>{if(g)c[afHas(afG(g)).k]++});
 const res=R&&!busy?`<span class="vch g"${tipA(`试打了 ${fmt(R.n)} 场挑出来的，打的是${DPTIP}${k==='b'?'\n对首领才有的加成也算':''}${B0?`\n你现在这套每秒 ${fmt(Math.round(B0.d))}`:''}`)}>${ori('dps')}<small>每秒伤害</small>${fmt(Math.round(R.d))}</span>${B0&&B0.d?`<span class="vch y"${tipA(`满配是现在的几倍\n现在 ${fmt(Math.round(B0.d))}，满配 ${fmt(Math.round(R.d))}`)}>${tuI}是现在的 ${n2(R.d/B0.d)} 倍</span>`:''}`:'';
 return `${afTop()}${seg}${cap}${mid}${old?`<div class="atr"><span class="vch y"${tipA('法宝或招式和算的时候不一样了')}>${ori('off')}手上有变，再算一次</span></div>`:''}${r?`<h4>${icon('gear','#7fd0b8')}法宝${['ok','up','no'].map(x=>c[x]?`<span class="vch ${AFT[x][2]}">${afI(x)}${AFT[x][1]} ${c[x]}</span>`:'').join('')}</h4><div class="atgs afgs">${SLOTS.map((sl,i)=>afCell(sl,r.g[i])).join('')}</div><div class="ato"><h4>${ori(OSN[k][1])}${OSN[k][0]}${res}</h4>${afRow(r)}</div>`:J?`<div class="atgs afgs">${SLOTS.map(sl=>`<div class="ats"><small>${GSLOTN[sl]}</small><span class="atx"><span class="atg no">${slotIc(sl)}</span></span><b>…</b></div>`).join('')}</div>`:''}
<div class="acts">${J?`<button class="btn" data-at="stop">${ori('out')}停下</button>`:`<button class="btn${R?'':' pri'}" data-at="go"${tipA('边算边摆出来，战斗照常进行\n算好会记住，得了新法宝、新招，换了境界、灵根根骨或宗门再重算')}>${ori('fit')}${R?'再算一次':'开始算'}</button>`}</div>`}
