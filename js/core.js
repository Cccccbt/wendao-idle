/* ===================== 状态与规则 ===================== */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const fmt=n=>Math.floor(n).toLocaleString('zh-CN');
/* 界面数字统一两位小数（v0.129.11）：整数照常显示，带小数的一律两位；时间、倍率固定两位用 toFixed(2)；件数、灵石、气血、伤害本来就是整数，仍用 fmt */
const n2=x=>{const v=Math.round(x*100)/100;return v%1?v.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2}):(v||0).toLocaleString('zh-CN')};
const pct=x=>n2(x*100)+'%';
const TESTMODE=(()=>{try{return localStorage.getItem('wendao-mode')==='test'}catch(e){return false}})();
const KEY=TESTMODE?'wendao-test-v5':'wendao-full-v5';let TSPD=1,NOSAVE=false;
const PSPD=2.4;

function freshMeta(){return {guide:{i:0,off:true,done:true},hg:{i:0,off:false,done:false},sg:{d:{},p:{},cur:null,off:false},gc:{},seen:{},help:{},lit:{},lives:1,daoxin:0,perks:{},relic:null,codex:{items:{},mons:{},forms:{}},town:null,seed:null,home:false,ach:{},st:{kills:0,acts:0,by:{},trib:0,maxHit:0,dg:0,dmg:0,gain:0}}}
function freshLife(meta){
const xp={};for(const k in SK)xp[k]=0;
return {v:5,sv:VERSION,meta,gold:20,xp,bt:0,root:[],bank:{huichun:5},gear:[],eq:{weapon:null,armor:null},benming:null,
mxp:{},pool:{},yf:{},tools:{herb:0,wood:0,mine:0},act:null,prog:0,hp:100,mp:50,food:'huichun',kills:{},view:'cult',
pets:{},loot:null,fights:[],retreat:0,queue:[],fq:{l:[],on:0,end:'stay',bf:1},goal:null,qEnd:'back',qBack:null,pend:[],presets:[null,null,null,null,null],mut:{},hd:false,body:null,rootP:{},guP:{},gw:{jp:{},sui:0,awk:{},old:{mut:{},body:{}}},daohao:'',tested:0,rr:TESTMODE?99:2,rb:TESTMODE?99:2,grade:{},jie:{},jieV:1,law:null,spells:['huoqiu','bengquan'],spl:['huoqiu','bingzhui','tengfu','luoshi','gengjin','bengquan','kaishan','liuyun','saotang','youshen'],shm:{},fuA:null,fuD:null,aid:{},aidT:{},zl:[],zc:[],buffs:{wudao:0,juling:0,shenxing:0},
farm:[],beasts:[],pups:[],uid:1,tame:false,stg:{ti:0,shen:0},
gf:[],gfe:{main:[null],aux:[null,null],move:[null]},gfm:{},dao:[],daoe:[],
dong:{g:0,b:{jingshi:0,danfang:0,qishi:0,fushi:0,zhentai:0,tian:0,shouyuan:0,kuifang:0,lingquan:0,chuwu:0}},
sect:{id:null,ex:[],cd:0,rank:0,contrib:0,ctotal:0,master:null,q:[],left:false,own:false,mission:0,passiveT:0,bijiT:0,faction:0},
age:16,yanshou:0,dun:0,clue:false,dead:false,lhSet:null,lost:null,
dgc:{clears:{},firsts:{}},dgRun:null,orders:[],ordT:0,time:0,
st:{chalV:1,kills:0,burns:0,forged:0,tamed:0,pups:0,harvest:0,fuUsed:0,zhenPlaced:0,acts:{},elKills:{},tribLow:0,bigFight:0,refused:0},
warned:{},last:Date.now()};
}
let S;
/* 读档、迁移、备份、出错保护都在 save.js */
S=loadSave();
const save=()=>{if(NOSAVE||LOADFAIL)return;S.last=Date.now();if(TESTMODE)S.tst=1;/* 测试模式动过的存档：正式模式不收 */S.logs=LOG.slice(0,30);writeSave(S)};

/* ---------- 基础取值 ---------- */
const L=k=>lvl(S.xp[k],xpT(k));
const rm=()=>1+S.bt*.5;
/* 炼体七关折成肉身重数（规格 31A）：前三关只抵原来的两关，空手阶位、气血、战意照旧 */
const BODYW=[0,1,1,2,3,4,4,5,5,6,6],bodyIdx=()=>BODYW[Math.min(10,(S.stg||{}).ti||0)];
const faIdx=()=>{let i=0;FABODY.forEach((b,j)=>{if(L('fa')>=b.lv)i=j});return i};
const lvCap=k=>k==='cult'?REALMS[S.bt].cap:LVCAP[S.bt];
const zyMax=()=>100+bodyIdx()*20;
const gearOf=u=>S.gear.find(g=>g.u===u);
const eqG=sl=>S.eq[sl]?gearOf(S.eq[sl]):null;
/* v0.114 九种兵器：wtOf 取兵器所属的路（人王按当前形态）；armed = 手里拿的是剑（拳套掌套胫甲、法修兵器都不算持兵刃） */
const wtOf=g=>{if(!g)return null;const b=GEAR[g.b];if(b.slot!=='weapon')return null;return b.rw===2?(g.fm||'剑'):(g.fm||b.wt||'剑')};
const wT=()=>wtOf(eqG('weapon')),armed=()=>wT()==='剑';
/* 人王：当前形态那一路的基础战法 +25% */const wBsb=w=>{if(!w)return {};const b=GEAR[w.b];if(b.rw!==2||wtOf(w)==='剑')return b.bsb||{};const p=wtOf(w),o={};BASIC.forEach(x=>{if(x.ty==='fa'?x.el===p:(x.men===p||(x.men==='auto'&&p==='拳')))o[x.id]=.25});return o};
/* v0.171 有那系灵根、那门根骨才能用那一路的招（规格 32「五之四」）。不入系不入门的通用招、神魂法术、普通攻击不受限。没有的叫「未通」：照样算学会，排进顺序也不出手 */
const ownPath=p=>FA5.includes(p)?hasEl(p):MENS.includes(p)?guHas(p):true;
const mvPathOf=x=>!x?'':(x.k||x.ty)==='wu'?x.men==='auto'?'':x.men||'':x.el||'',mvOpen=x=>ownPath(mvPathOf(x));
const lockWhy=x=>{const p=mvPathOf(x);return FA5.includes(p)?`未通：缺${p}灵根，在「根骨灵根」页引灵补上就能用`:`未通：缺${p}门根骨，在「根骨灵根」页通脉补上就能用`};
const knowPath=p=>ownPath(p)&&S.spl.some(id=>{const x=SPLM[id];return x&&!x.gone&&(x.k==='wu'?x.men===p:x.el===p)});
/* 铭刻：g.mk 当前铭的路，g.mks 铭过的路；人王自带当前形态那一路 */
const gMk=g=>{if(!g)return null;const b=GEAR[g.b];if(g.mk)return g.mk;if(ADVMK[g.b])return ADVMK[g.b];if(b.slot==='weapon'&&(b.rw||b.nr||b.fx||b.yb||b.arch))return wtOf(g);return null};/* v0.115 高级法宝自带固定铭刻：兵器按成形那一路，其余按 ADVMK */
const mkBlank=b=>{const G=GEAR[b];return !!G&&!G.fx&&!G.yb&&!G.nr&&!G.rw&&!G.arch};
/* v0.129.9 C「所有的都要能改」：除人王（切形态）外每件都能改铭，只换铭刻的路，外形、五行、独门效果不动。
   mkOwn 高级法宝自带的那一路，不花钱、随时切回，不铭时就是它 */
const mkAble=g=>!!g&&GEAR[g.b].rw!==2,mkOwn=g=>mkAble(g)&&!mkBlank(g.b)?gMk({...g,mk:null}):null,mkHas=(g,p)=>p===mkOwn(g)||(g.mks||[]).includes(p);
const mkPaths=g=>{const sl=MKSL[GEAR[g.b].slot],o=mkOwn(g);return o&&!sl.includes(o)?[o,...sl]:sl};
const mkVal=(c,p)=>{const v=c==='dmg'||c==='cd'?MKV[c]:c==='cost'?MKV.cost[FA5.includes(p)?0:1]:MKV[c][p];return Array.isArray(v)?v[Math.min(4,Math.max(0,S.bt))]:v};/* 法衣回血按境界分档 */
let MKC={},MKX={};const mkv=(p,c)=>(MKX[p]&&MKX[p][c])||0,r5=p=>!NO5&&(MKC[p]||0)>=5&&resoSame(p);let NO5=0;
const mkHeal=p=>{tsSig(p);const h=mkv(p,'heal');if(!h||!C.mon)return;const mx=maxHp(),e=Math.min(mx-S.hp,mx*h);C.mkhP=(C.mkhP||0)+h;if(e>0){S.hp+=e;C.mkh=(C.mkh||0)+e}};/* 法衣铭刻：招牌触发时回一点血 */
const mkX1=p=>Math.random()<mkv(p,'rate')?1:0;
const jxK=()=>{const h=S.eq&&S.eq.hand!=null&&S.gear.find(x=>x.u===S.eq.hand);return h&&h.b==='zc_qihun'?GEAR.zc_qihun.fx.jxK:.025};/* 器魂护腕：全身祭炼每层 +2.8%（原 +2.5%） */
const gT=g=>g.t||GEAR[g.b].tier;
/* v0.115 升阶：基础属性换成新阶同部位白板的；高级法宝按白板新旧阶之比放大 */
function tierBase(g){const b=GEAR[g.b];if(!g.t||g.t===b.tier)return b;const sl=b.slot,p=sl==='weapon'?(b.wt||(FA5.includes(wtOf(g))?wtOf(g):'剑')):null,nb=GEAR[BLKID(sl,g.t,b.atk?'剑':p)],ob=GEAR[BLKID(sl,b.tier,b.atk?'剑':p)];if(!nb||!ob)return b;if(mkBlank(g.b)&&!b.from&&!b.zc)return Object.assign({},b,{atk:nb.atk,def:nb.def,hp:nb.hp,mp:nb.mp,sp:nb.sp,wsp:nb.wsp,crit:nb.crit,dodge:nb.dodge,tier:g.t});
 const ks=['atk','def','hp','mp','sp','wsp','crit','dodge'],pk=ks.find(k=>ob[k]&&nb[k]),r=pk?nb[pk]/ob[pk]:1,o=Object.assign({},b,{tier:g.t});ks.forEach(k=>{if(b[k])o[k]=b[k]*(ob[k]&&nb[k]?nb[k]/ob[k]:r)});return o}
/* 独门效果里的固定值（闪避点数）升阶按新阶 ÷ 原阶放大 */
const fxTier=(g,o)=>{const b=GEAR[g.b];if(!o||!g.t||!o.eva)return o;return Object.assign({},o,{eva:o.eva*g.t/b.tier})};
/* 一件装备的总倍数：品质、人王、强化、祭炼 */
const gMul=(g,b,jk)=>(1+.1*g.q)*(b.rw===2?.3+.175*S.bt:1)*(1+.08*(g.jl||0))*(1+jk*(g.jx||0));
function gStat(g){const b=tierBase(g),m=gMul(g,b,jxK());return {atk:(b.atk||0)*m,def:(b.def||0)*m,hp:(b.hp||0)*m,mp:(b.mp||0)*m,sp:(b.sp||0)*m,wsp:(b.wsp||0)*m,crit:(b.crit||0)*m,dodge:(b.dodge||0)*m,el:b.el,...(g.fm&&b.slot==='weapon'?{el:FA5.includes(g.fm)?g.fm:''}:{}),...(b.slot==='weapon'&&b.atk&&FA5.includes(wtOf(g))?{atk:0,sp:WSP[Math.min(6,b.tier)-1]*b.atk/GEAR[SWB[Math.min(6,b.tier)-1]].atk*m,el:wtOf(g)}:{})}}
/* 只算要的那一项，不为每件装备现拼一整份属性：气血、灵力上限每一步都要读，离线结算的时间大半花在这里。结果和 gStat(g)[k] 一样 */
const gearNum=(g,k,jk)=>{const b=tierBase(g),m=gMul(g,b,jk);if((k==='atk'||k==='sp')&&b.slot==='weapon'&&b.atk&&FA5.includes(wtOf(g)))return k==='atk'?0:WSP[Math.min(6,b.tier)-1]*b.atk/GEAR[SWB[Math.min(6,b.tier)-1]].atk*m;return (b[k]||0)*m};
const gSum=k=>{const jk=jxK();let a=0;for(const sl of SLOTS){const g=eqG(sl);if(g)a+=gearNum(g,k,jk)}return a};
function aff(k){let s=0;SLOTS.forEach(sl=>{const g=eqG(sl);if(g)g.af.forEach(a=>{if(a.k===k)s+=a.v})});return s/100}
const wAtk=()=>gSum('atk');/* 拳掌腿法不靠兵器，靠肉身：炼体等级 × 肉身重数 *//* 境界补正：金丹起境界越高，低阶法术底子越厚（底数越低补得越多）；同系共鸣：法术栏里每多一门同系法术，该系法术 +6%（最多 +30%） */
const spBase=sp=>sp.dmg+Math.max(0,25*Math.max(0,S.bt-1)*(1-sp.dmg/400));
const wxmMul=()=>.4+.12*new Set(spSet().map(id=>SPLM[id]).filter(x=>x&&x.k==='fa'&&ELS.includes(x.el)).map(x=>x.el)).size;const fistAtk=()=>L('ti')*bodyIdx()*[.2,.3,.45,.7,1][Math.min(4,S.bt)];
const aDef=()=>gSum('def');
const aHp=()=>gSum('hp');
const wEl=()=>eqG('weapon')?gStat(eqG('weapon')).el:null;
const lifespan=()=>Math.round((REALMS[S.bt].life+bodyIdx()*15+S.yanshou*10)*(1+(B.lifep||0)));
const cultCap=()=>REALMS[S.bt].cap>=99?XPC[98]:XPC[REALMS[S.bt].cap]-1;
const shenCap=()=>10+L('shen')+S.bt*5+(B.shenCap||0);
const shenUsed=()=>S.pups.filter(p=>p.fight).reduce((a,p)=>a+(p.corpse?15:p.tier*5),0)+S.zc.length*5;
const lifeSlots=()=>1+Math.floor(S.dong.b.zhentai/2);
const plotN=()=>2+S.dong.b.tian;
/* 坐骑：只在秘境赶路和带队办差时有用，两样都要金丹，之前不列这个职责 */
const mtFx=b=>1+b.tier*.25,mtCan=b=>b.tier>=1||!!MONM[b.sp].fly,mtOpen=()=>S.bt>=GATE.dg,misT=m=>600/(m||1);
const beastCap=()=>3+S.dong.b.shouyuan*2+(dtOn(myTown(),'shou',5)?2:0);
const fightBeastCap=()=>1+Math.floor(L('yushou')/25);
const pupCap=()=>S.dong.b.kuifang+Math.floor(L('kui')/20);
/* ---------- 出招顺序（v0.169.0，规格 32A） ----------
   S.spells 就是这条顺序，只有法术和武技，编号可以重复。
   基础战法不在顺序里（v0.184）：单独选一种，存在 S.bs；轮到的招灵力或战意不够时、或一招没排时，就打它。不耗灵力，自己不带任何状态。
   招位分两种：法位跟炼法走、武位跟炼体走，各 2 个起每破一境加 1 个，最多 6 个。
   转化（v0.193，原来叫错位）：两个空着的同类招位能变成一个对立的招位。招放不下时自动转；也能先手动转好空着，记在 S.ocv（正数：武位转成几个法位，负数反过来），空位不够就自动作废，不会占住原来的位。排不下的留在顺序里但不出手。
   合并招位（v0.188，规格 39；v0.193 加大，规格 49）：一招可以多占空招位，每多一位直接伤害 +ORD.hb。S.spn 和 S.spells 平行，记玩家给每招设的占位数；
   先让所有招各占一位排下，本侧剩下的空位按先后分给设了多占的招；本侧用完了还想多占的，再拿对面的空位，两个算一位。
   所以加招、少了招位时大招位自己缩小。辅助招、身法不能多占。条目里 x 是放在转化来的位上，n 是一共占几位，c 是并进来的几位里有几位是转化来的。 */
const ordHas=id=>!!SPLM[id],slotSeg=k=>Math.min(S.bt,rSeg(L(k))),faSlots=()=>2+slotSeg('fa'),wuSlots=()=>2+slotSeg('ti');
let ORDC={k:'',v:[]};
/* 每招设的占位数；和顺序对不上（老存档、直接改了 S.spells）就都算一位 */
const spnL=()=>{const n=S.spn;return Array.isArray(n)&&n.length===S.spells.length?n:S.spells.map(()=>1)};
/* 能不能多占：打伤害的招才行 */
const hbOk=id=>{const x=SPLM[id];return !!x&&!x.aux&&!x.dodge&&!!x.dmg};
/* 占 n 位的直接伤害倍数 */
const hbM=n=>1+ORD.hb*(Math.max(1,n||1)-1);
function ordPlan(list=S.spells,sn=list===S.spells?spnL():[]){const nF=faSlots(),nW=wuSlots(),k=nF+'|'+nW+'|'+S.spl.length+'|'+(S.hd?'h':S.root)+'|'+S.gu+'|'+(list||[]).join()+'|'+sn.join();if(ORDC.k===k)return ORDC.v;
 const o=(list||[]).map((id,i)=>{const sp=SPLM[id];return sp&&!sp.gone&&S.spl.includes(id)?{i,id,k:sp.k==='wu'?'wu':'fa',lk:!mvOpen(sp)}:null}).filter(Boolean);{const u={};o.forEach(x=>{if(x.k==='fa'&&SPLM[x.id].aux){if(u[x.id])x.du=1;u[x.id]=1}})}/* 每种辅助招一轮只排一次 */
 const F=o.filter(x=>x.k==='fa'&&!x.lk&&!x.du),W=o.filter(x=>x.k==='wu'&&!x.lk),fit=(A,n,B2,m)=>{let sp=B2.length<=m?Math.floor((m-B2.length)/2):0;A.forEach((x,j)=>{x.on=j<n;if(!x.on&&sp>0){sp--;x.on=x.x=true}})};
 fit(F,nF,W,nW);fit(W,nW,F,nF);
 const grow=(A,n,B2)=>{let sp=n-A.filter(x=>x.on&&!x.x).length-B2.filter(x=>x.x).length*2;A.forEach(x=>{x.n=1;if(!x.on||x.x||!hbOk(x.id))return;const a=clamp((sn[x.i]||1)-1,0,Math.max(0,sp));x.n+=a;sp-=a})};grow(F,nF,W);grow(W,nW,F);
 const cross=(A,B2,m)=>{let sp=Math.floor((m-B2.reduce((t,x)=>t+(x.on&&!x.x?x.n-(x.c||0):0),0)-A.filter(x=>x.x).length*2)/2);A.forEach(x=>{x.c=0;if(!x.on||!hbOk(x.id))return;const a=clamp((sn[x.i]||1)-x.n,0,Math.max(0,sp));x.n+=a;x.c=a;sp-=a})};cross(F,W,nW);cross(W,F,nF);
 ORDC={k,v:o};return o}
/* 顺序里第 i 格实际占几位 */
const spanAt=i=>{const e=ordPlan().find(x=>x.i===i);return e&&e.on?e.n||1:1};
const ordOn=()=>ordPlan().filter(x=>x.on);
/* 正在出手的招式（不含排不下的）；算专精时同一招排几次只算一次 */
const spOn=()=>ordOn().map(x=>x.id),spSet=()=>[...new Set(spOn())];
const ordFree=()=>ordFreeOf(ordOn()),ordFreeIn=(l,s)=>ordFreeOf(ordPlan(l,s).filter(x=>x.on));
function ordFreeOf(l){const f=l.filter(x=>x.k==='fa'),w=l.filter(x=>x.k==='wu'),us=(a,b)=>a.reduce((s,x)=>s+(x.x?0:(x.n||1)-(x.c||0)),0)+b.reduce((s,x)=>s+(x.x?2:0)+(x.c||0)*2,0),uF=us(f,w),uW=us(w,f);return {fa:faSlots()-uF,wu:wuSlots()-uW}};
/* 手动转好还空着的位：k 是原来的类、n 是转成了几个；ocvUse 是已经被招占着的转化位 */
const ocvN=()=>{const v=S.ocv|0,k=v>0?'wu':'fa';return {k,n:v?clamp(Math.abs(v),0,Math.max(0,Math.floor(ordFree()[k]/2))):0}};
const ocvUse=k=>ordOn().reduce((a,x)=>a+(x.k===k?0:(x.x?1:0)+(x.c||0)),0);
function ocvSet(k,n){S.ocv=n>0?(k==='wu'?n:-n):0}
/* 还能不能再排一招：'' 能，'x' 要转化两个对立空位，其余是原因 */
const ordCan=id=>{const f=ordFree();if(!mvOpen(SPLM[id]))return lockWhy(SPLM[id]);if(SPLM[id].aux&&(S.spells||[]).includes(id))return '每种辅助招一轮只能排一次';const k=SPLM[id].k==='wu'?'wu':'fa',o=k==='fa'?'wu':'fa';if(f[k]>0)return '';if(f[o]>1)return 'x';if(ordOn().some(x=>x.n>1&&(x.k===k||x.c)))return `${k==='fa'?'法位':'武位'}都占着，先把合并的大招位调小`;return `${k==='fa'?'法位':'武位'}已满，也没有两个空着的${k==='fa'?'武位':'法位'}可以转化`};
/* sn 占位数；不给的话，顺序没变就照旧，变了都按一位 */
function ordSet(l,bs,sn){if(!sn)sn=l.join()===S.spells.join()?spnL():l.map(()=>1);if(typeof dpMark==='function'&&!gains&&(S.view==='combat'||S.view==='zs')){dpMark();if(l.join()!==S.spells.join()||sn.join()!==spnL().join())sgDo('chg')}if((S.aom||S.aoq)&&(l.join()!==S.spells.join()||sn.join()!==spnL().join()||bs&&bs!==S.bs)){delete S.aom;aoUpEnd()}if(bs)S.bs=bs;const cv=ocvN(),cu=ocvUse(cv.k);S.spn=sn.filter((_,i)=>ordHas(l[i]));S.spells=l.filter(ordHas);C.oi=0;C.ln=lianNew();C.zhu=C.fast=null;C.pad='';if(!C.mon)C.ow=0;recalc();if(cv.n){ocvSet(cv.k,cv.n-Math.max(0,ocvUse(cv.k)-cu));const z=ocvN();ocvSet(z.k,z.n)}force=dirty=true}
/* 新学会的招：有本类空位就排到最后 */
function ordPut(id){if(S.spells.includes(id)||ordCan(id)!=='')return false;const n=spnL().filter((_,i)=>S.spells[i]);S.spells=[...S.spells.filter(Boolean),id];S.spn=[...n,1];return true}
/* 保底：排着的招全用不了（换了灵根根骨、转世、老存档），就把自己灵根根骨的开局招排进去。开局那两招还没动过就直接换掉 */
const TRUNK={火:'huoqiu',水:'bingzhui',木:'tengfu',土:'luoshi',金:'gengjin',拳:'bengquan',掌:'kaishan',腿:'saotang',剑:'liuyun'};
function ordFix(){const l=ordPlan();const df=(S.spells||[]).join()==='huoqiu,bengquan';if(!l.some(x=>x.lk)||!df&&l.some(x=>x.on))return;
 const mine=k=>k.filter(ownPath).map(p=>{let id=TRUNK[p];while(SPLM[id].evo&&S.spl.includes(SPLM[id].evo))id=SPLM[id].evo;return id}).filter(id=>S.spl.includes(id)).slice(0,1),add=[...mine(ELS),...mine(MENS)];if(!add.length)return;
 if(df)S.spells=[];add.forEach(ordPut)}
const layerOf=x=>{x=x||0;let l=0;while(l<9&&x>=LAYERXP[l+1])l++;return l};
const splLv=id=>{const x=S.shm[id]||0;let l=0;while(l<9&&x>=MOVEXP[l+1])l++;return l};
const kindN=x=>x.k==='wu'?'武技':'法术';
function learnSpell(id,msg){const x=SPLM[id];if(!x||S.spl.includes(id))return false;S.spl.push(id);gotIt('sp',id,{w:msg});log(msg||`习得${kindN(x)}「${x.n}」`,'good');force=true;if(!gains)FX.push({k:'insight',t:insT()});
/* 会改流派的（多一系、多一门、筑基起单修变兼修）和辅助招不自动排，免得破了专精 */const l=x.k==='wu'?wuMens():lianEls(),q=x.k==='wu'?x.men:x.el;if(!x.aux&&(l.length?l.includes(q)||!P9.includes(q):!S.bt||!spOn().length))ordPut(id);return true}
function checkSpells(){if(S.gf&&!S.gf.includes('sf_youshen'))S.gf.push('sf_youshen');/* v0.113 身法入功法：游身步开局即会 */SPL.forEach(x=>{if(S.spl.includes(x.id)||x.gone)return;if(x.src==='start')S.spl.push(x.id);else if(x.src==='skill'&&L(x.sk)>=x.lv&&(!SK[x.sk].req||S.bt>=SK[x.sk].req))learnSpell(x.id,`你在${SK[x.sk].n}中悟出了${kindN(x)}「${x.n}」！`);else if(x.src==='stg'&&S.bt>=1&&((S.stg||{}).fa||0)>=(S.root.includes(x.el)?AUXG[0]:AUXG[1]))learnSpell(x.id,`炼法破关，悟出辅助法术「${x.n}」！`)})}
function bookDrop(x,why){if(S.spl.includes(x.id)||has('mj_'+x.id))return;add('mj_'+x.id,1);log(`${why}：《${x.n}》玉简！去储物袋参悟。`,'good');force=true}
const bookReq=x=>x.k==='wu'?L('ti'):L('fa');
function canwu(id){const x=SPLM[id];if(!x||S.spl.includes(id)||!has('mj_'+id))return '';if(x.gone){const g=GF.find(y=>y.mv===id);return g&&!S.gf.includes(g.id)?'ok':''}if(bookReq(x)<x.need)return `需${x.k==='wu'?'炼体':'炼法'} ${x.need} 级`;return 'ok'}
function canwuDo(id){if(canwu(id)!=='ok')return;const x=SPLM[id];add('mj_'+id,-1);if(x.gone){const g=GF.find(y=>y.mv===id);learnGf(g.id,`参悟《${x.n}》，得身法功法《${g.n}》！`);return}learnSpell(id,`参悟《${x.n}》，学会${kindN(x)}「${x.n}」！`)}
/* 九层圆满：基础招式进化，栏位里自动换成进阶版 */
function evoMove(id){const x=SPLM[id];if(!x||!x.evo||S.spl.includes(x.evo))return;const y=SPLM[x.evo];S.spl.push(y.id);gotIt('sp',y.id,{w:`「${x.n}」九层圆满进阶`});S.spells=S.spells.map(z=>z===id?y.id:z);log(`「${x.n}」圆满，进化为「${y.n}」！`,'good');force=true;if(!gains)FX.push({k:'insight',t:insT()})}
const dongMax=()=>(S.dong.g+1)*3;
const gearSeenN=()=>Object.keys(S.meta.codex.items).filter(k=>k.startsWith('g_')&&GEAR[k.slice(2)]).length;
const mstM=()=>1+(S.dong.b.wudaotai||0)*.05;
/* 洞天灵根：种下后随时间生长（离线也长），跨世保留；静室、灵泉越高长得越快 */
const LGT=[7200,28800,86400,259200,720000],LGN=['灵种','幼苗','灵株','灵树','千年灵根','万年灵根'],LGB=[{xp_cult:.03},{hpp:.05},{},{xp_all:.03},{lifep:.05,bt:.02}],LGD=['修炼经验 +3%','气血 +5%','每 6 小时结一枚悟道茶','全部经验 +3%','寿元 +5%、渡劫雷威 -2%，每 6 小时另结灵晶 ×3'];
const lgRate=()=>1+((S.dong.b.jingshi||0)+(S.dong.b.lingquan||0))*.1;
const lgLv=()=>{const g=S.meta.lg;if(!g)return -1;let l=0;while(l<5&&g.p>=LGT[l])l++;return l};
function lgTick(){const g=S.meta.lg;if(!g)return;if(g.last==null||g.last>S.time)g.last=S.time;const dt=S.time-g.last;if(dt<=0)return;g.last=S.time;const l0=lgLv();g.p+=dt*lgRate();const l=lgLv();if(l>l0){recalc();log(`洞天灵根长成「${LGN[l]}」：${LGD[l-1]}`,'good');if(!gains)FX.push({k:'insight',t:`灵根长成 ${LGN[l]}`})}
if(l>=3&&l0>=3){g.fa=(g.fa||0)+dt;while(g.fa>=21600){g.fa-=21600;add('wudao',1);if(l>=5)add('lingjing',3);log(`洞天灵根结出${l>=5?'悟道茶与灵晶':'一枚悟道茶'}`,'good')}}}
function lgPlant(){if(S.meta.lg){log('洞天灵根已经种下了','warn');return}if(!has('lg_seed')){log('还没有洞天灵种','warn');return}add('lg_seed',-1);S.meta.lg={p:0,last:S.time,fa:0};log('你在洞府灵眼处种下洞天灵种。它会一直生长，转世也不会枯萎。','good');if(!gains)FX.push({k:'insight',t:'种下 洞天灵种'});force=true}
function lgRoll(sk){if(sk!=='herb'||S.meta.lg||has('lg_seed')||L('herb')<50)return;S.pity=S.pity||{};S.pity.lg_seed=(S.pity.lg_seed||0)+1;if(Math.random()<.002||S.pity.lg_seed>=800){S.pity.lg_seed=0;add('lg_seed',1);log('采药时在灵脉深处寻得一枚「洞天灵种」！去洞府种下','good');if(!gains)FX.push({k:'insight',t:'得 洞天灵种'})}}
const rankIdx=()=>S.sect.rank;
const curSect=()=>S.sect&&S.sect.id?SECTM[S.sect.id]:null;
const inSect=()=>{const x=curSect();return !!x&&!S.sect.left};
const sectName=()=>S.sect.own&&S.meta.town?S.meta.town.name:inSect()?curSect().n:'宗门';
function sectReq(x){if((S.sect.ex||[]).includes(x.id))return '你曾叛出此宗，不再收你';if(S.cc&&S.cc[x.id]&&S.cc[x.id].shut)return '你强夺过此宗传承，山门与宝库对你关闭';if(S.time<(S.sect.cd||0))return `刚离开宗门，${Math.ceil((S.sect.cd-S.time)/60)} 分钟后才能再拜山`;const r=x.req;if(!r)return '';if(r.sk&&L(r.sk)<r.lv)return `需${SK[r.sk].n} ${r.lv} 级（现 ${L(r.sk)}）`;if(r.k==='kills'&&S.st.kills<r.n)return `需斩妖 ${r.n} 只（现 ${S.st.kills}）`;return ''}
function sectReqTxt(x){const r=x.req;if(!r)return '无考核';if(r.sk)return `${SK[r.sk].n} ${r.lv} 级`;if(r.k==='kills')return `斩妖 ${r.n} 只`;return ''}
function joinSect(id){const x=SECTM[id];if(!x||S.bt<1||sectReq(x)||S.sect.own)return;S.st.joined=1;Object.assign(S.sect,{id,rank:0,contrib:0,ctotal:0,master:null,faction:0,left:false,q:[]});while(S.sect.q.length<3)S.sect.q.push(genQuest());recalc();log(`你拜入${x.n}，成为外门弟子。`,'good');force=true}
function leaveSect(){const x=curSect();if(!x||S.sect.own)return;S.sect.ex=[...(S.sect.ex||[]),x.id];Object.assign(S.sect,{id:null,rank:0,contrib:0,ctotal:0,master:null,faction:0,q:[],cd:S.time+1800});recalc();log(`你离开了${x.n}，身份与贡献一笔勾销。`,'warn');force=true}
const hasTown=()=>!!S.meta.town;

/* ---------- 加成汇总 ---------- */
let B={};
const gfMl=id=>layerOf(S.gfm[id]);
const isCombatGf=g=>Object.keys(g.p).some(k=>COMBATK.includes(k)||['critDmg','mobDmg','mvcd','dodge'].includes(k)||k.startsWith('el_')||k.startsWith('kw_'));
/* 功法熟练度按类别自动涨：战斗类随斩妖、修炼类随打坐、技艺类随对应技艺的动作；一部从学会到九层约 18 小时 */
const GFHOUR=18;
function gfKind(g){if(g._k)return g._k;let k='cult';if(isCombatGf(g))k='war';else{const ks=Object.keys(g.p),sk=ks.map(x=>/^(xp|spd|cuts?|dbl|yld|low)_/.test(x)&&x!=='xp_all'&&x!=='xp_cult'?x.replace(/^[a-z]+_/,''):null).find(x=>x&&SK[x]);if(sk)k=sk}return g._k=k}
const gfMult=id=>1+Math.floor(gfMl(id)/3)/3;
/* 已学功法九层与当前层数下的各类别合计（未封顶），再按类别封顶 */
function gfRaw(){const a={};S.gf.forEach(id=>{const g=GFM[id];if(!g)return;const m=gfMult(id);for(const k in g.p)a[k]=(a[k]||0)+g.p[k]*m});return a}
function gfCapFor(k,a){if(k==='spell')return GFCAPSPELL;if(k.startsWith('el_'))return Math.max(0,GFCAPSPELL-Math.min(a.spell||0,GFCAPSPELL));return gfCapOf(k)}
function gfCapped(a){const o={};for(const k in a){const c=gfCapFor(k,a);o[k]=c==null?a[k]:Math.min(a[k],c)}return o}
function gfGrow(kind,amt){let ch=false;S.gf.forEach(id=>{const g=GFM[id];if(!g||gfKind(g)!==kind)return;const l0=gfMl(id);S.gfm[id]=Math.min(LAYERXP[9],(S.gfm[id]||0)+amt);if(gfMl(id)!==l0)ch=true});if(ch){GF.filter(g=>g.src==='gfevo'&&!S.gf.includes(g.id)&&gfMl(g.from)>=9).forEach(g=>learnGf(g.id,`《${GFM[g.from].n}》九层圆满，悟出《${g.n}》！`));recalc()}}
/* 加成来源：BS[键][大类]=合计；BX[键][大类][具体名字]=数值（v0.117 悬停看来源用，见 js/src.js） */
let BS={},BX={};
/* 间隔百分比逐条相乘，没有上限也到不了 0：BC[键]=剩下的比例，BCL[键]=[大类, 名字, 数值] 供悬停列来源 */
let BC={},BCL={};
/* 法宝上的单路伤害：键、一件法宝给的各路（含品质放大）、身上各路最高的那件 [值, uid]、某件的某一路是不是被身上更高的一件压下 */
let PATHTOP={};const isPath=k=>/^(el|men)_/.test(k),gPath=g=>{const G=GEAR[g.b],r=[];for(const k in G.yb||{})if(isPath(k))r.push([k,G.yb[k]]);for(const k in G.fx||{})if(isPath(k))r.push([k,G.fx[k]*(1+.1*g.q)]);return r};
const pathOff=(g,k)=>isPath(k)&&S.eq[GEAR[g.b].slot]===g.u&&!!PATHTOP[k]&&PATHTOP[k][1]!==g.u;
function recalc(){recalc0();ordFix()}
function recalc0(){
if(!S.stg){let i=0;STG.ti.forEach((g,j)=>{if(!g.bt&&L('ti')>=g.lv)i=j+1});S.stg={ti:i,shen:0}}
if(!S.meta.res){S.meta.res={};for(const k in (S.kills||{}))S.meta.res[k]=S.kills[k]}
B={};BS={};BX={};BC={};BCL={};let SRC='功法';const ad=(o,m=1,nm='')=>{for(const k in o){const v=o[k]*m;B[k]=(B[k]||0)+v;if(v&&k.startsWith('cut_')){BC[k]=(BC[k]||1)*(1-v);(BCL[k]=BCL[k]||[]).push([SRC,nm,v])}if(v){(BS[k]=BS[k]||{})[SRC]=(BS[k][SRC]||0)+v;if(nm){const x=BX[k]=BX[k]||{},y=x[SRC]=x[SRC]||{};y[nm]=(y[nm]||0)+v}}}};
const ym=1;
/* 神识：耳目通明，暴击、闪避更准，炼丹更容易一炉出双份 */
SRC='神识';{const n=L('shen');ad({crit:n*.001,dodge:n*.001,dbl_alch:n*SHDBL})}SRC='功法';
SRC='剑冢';if(S.jz&&S.jz.jy>0){const j=jzB();ad({melee:j.melee,crit:j.crit})}SRC='根底';ad({mpRegen:.1,xp_cult:.05});SRC='功法';
{const raw=gfRaw();ad(gfCapped(raw))}
SRC='招式';if(S.spl.includes('kongshui'))ad({low_farm:1},1,'控水术');SRC='道果';
S.daoe.forEach(id=>{const d=DAO.find(x=>x.id===id);if(d)ad(d.b,1,d.n)});
SRC='劫档';for(const i in (S.jie||{})){const t=S.jie[i],J=JIE[i];if(!J||t==null)continue;ad(J.b(t),1,J.names[t]);if(+i<4){const g=J.g[t];ad({dmg:g[0],xp_all:g[1]},1,J.names[t])}}
SRC='前世道果';if(S.meta.ymG)ad({dmg:S.meta.ymG[0]||0,xp_all:S.meta.ymG[1]||0});
SRC='法则';if(S.law&&LAWM[S.law]){const lm=lawMul();LAWM[S.law].nodes.slice(0,lawPts()).forEach(n=>ad(n.b,lm,LAWM[S.law].n))}
SRC='灵根';for(const e in (S.mut||{}))if(S.mut[e]&&MUT[e])ad(mutB(e),1,MUT[e].n+'灵根');SRC='灵根圆满';for(const e in ((S.gw||{}).ry||{}))if(S.gw.ry[e]&&S.root.includes(e)&&YMB[e])ad(YMB[e].b,1,e);SRC='根骨圆满';for(const m in ((S.gw||{}).gy||{}))if(S.gw.gy[m]&&guHas(m)&&GYB[m])ad(GYB[m].b,1,m);SRC='灵根';for(const e in (S.rootP||{}))ad({['el_'+e]:GROW.per*S.rootP[e]},1,'提纯');
SRC='体质';if(S.body&&TIZHIM[S.body])ad(tzB(S.body),1,TIZHIM[S.body].n);SRC='后天体质';if(S.body2&&S.body2!==S.body&&(S.bodies||[]).includes(S.body2)&&TIZHIM[S.body2])ad(tzB(S.body2),1,TIZHIM[S.body2].n);SRC='先天道体';if(S.gw&&S.gw.dt&&S.body!=='daoti')ad(TZB2.daoti.b);SRC='五行亲和';ELS.forEach(e=>{const t=elAffT(e);if(t)ad({['el_'+e]:.04*t})});SRC='灵根';if(isHundun())ad({'el_金':.3,'el_木':.3,'el_水':.3,'el_火':.3,'el_土':.3});
SRC='宗门';if(S.sect&&S.sect.own&&S.meta.town&&S.meta.town.site==='lei')ad({trib:.03});SRC='灵兽契约';if(sOn('yl'))for(const sp in (S.ylq||{}))if(ylqLv(sp)>=5){const el=MONM[sp]&&MONM[sp].el;if(el)ad({['el_'+el]:.05},1,MONM[sp].n);ad({beast:.03},1,MONM[sp]&&MONM[sp].n)}SRC='跨世挑战';for(const id in (S.meta.chal||{}))if(CHM[id])ad(CHM[id].b,1,CHM[id].n);if(S.meta.old28)ad(S.meta.old28.b,1,'旧日所成');SRC='人界收集';for(const id in (S.meta.colc||{}))if(COLG[id])ad(COLG[id].b);for(let i=0;i<(S.meta.colm||0);i++)ad(COLM[i].b,1,COLM[i].n);SRC='人道之力';if(rwKingOn()&&S.meta.colTot)ad({dmg:rdPow()});SRC='转世身份';if(S.ident&&IDM[S.ident])ad(IDM[S.ident].b,1,IDM[S.ident].n);SRC='洞府聚灵';if(S.lsz&&S.bt>=2)ad({xp_all:LSZB[S.lsz]},1,'聚灵阵'+LSZN[S.lsz]);SRC='劫后收获';for(const k in (S.tg||{}))if(TGK[k]&&TGK[k].b)ad(TGK[k].b,S.tg[k],TGK[k].n);SRC='镇宗之宝';{const t=myTown();if(t&&t.zz)ZZB.forEach(z=>{if(t.zz[z.id])ad(z.b,1,z.n)})}SRC='宗门道统';{const t=myTown(),D=t&&DT[t.idea];if(D){const l=dtLv(t);ad(D.pb,l,D.n);if(l>=5){const o={...D.t5};delete o.cap;ad(o,1,D.n+'大成')}}}SRC='洞府';DONG.forEach(f=>S.dong.b[f.id]=S.dong.b[f.id]||0);const db=S.dong.b;{const gn=Math.min(100,gearSeenN());ad({xp_shen:dongB('yanghun',db.yanghun)},1,'养魂池');ad({xp_ti:dongB('leichi',db.leichi),trib:db.leichi*.01},1,'雷池');ad({hpp:gn*db.cangzhen*.0001,dmg:gn*db.cangzhen*.0001},1,'藏珍阁')}{const l=lgLv();if(l>=1){SRC='洞天灵根';LGB.slice(0,l).forEach((b,i)=>ad(b,1,LGN[i+1]));SRC='洞府'}}ad({xp_cult:dongB('jingshi',db.jingshi),xp_shen:dongB('jingshi',db.jingshi)},1,'静室');ad({spd_alch:dongB('danfang',db.danfang),sv_alch:dongS('danfang',db.danfang)},1,'丹房');ad({spd_forge:dongB('qishi',db.qishi),sv_forge:dongS('qishi',db.qishi),quality:db.qishi*.1},1,'器室');ad({spd_fu:dongB('fushi',db.fushi),sv_fu:dongS('fushi',db.fushi)},1,'符室');ad({hp:db.lingquan*25},1,'灵泉');
SRC='妖兽研究';{const r=resDone();ad({mobDmg:Math.max(r.mob*RESMOB,(S.meta.resOld||0)*.01),bossDmg:r.boss*RESBOSS})}for(const k in STG){SRC=STGSRC[k];STG[k].slice(0,(S.stg||{})[k]||0).forEach(g=>ad(g.b,1,g.n))}SRC='奇缘';if(S.qyB)ad(S.qyB);SRC='青岚三峰';if(sOn('ql')){let mn=5;for(const k in QLF){const l=qlLv(k);ad(QLF[k].b,l,QLF[k].n);mn=Math.min(mn,l)}ad({dmg:QLALL*mn},1,'三峰同修')}SRC='符文研究';if(sOn('wf'))WFB.slice(0,wfLv()).forEach((b,i)=>ad(b,1,WFN[i+1]));SRC='丹火淬体';if(sOn('dd'))DHB.slice(0,dhLv()).forEach((b,i)=>ad(b,1,DHN[i+1]));SRC='血河掌势';if(sOn('xh'))XHB.slice(0,xhLv()).forEach((b,i)=>ad(b,1,XHN[i+1]));SRC='至宝';ZBAO.forEach(z=>{if(has(z.id))ad(z.b,1,z.n)});SRC='阵法';S.zl.forEach(z=>ad(ITEMS[z.id].zb,1,ITEMS[z.id].n));S.zc.forEach(z=>ad(ITEMS[z.id].zb,1+(B.war||0),ITEMS[z.id].n));
SRC='灵感';for(const sk in SK){const p=poolPct(sk);POOLT(sk).forEach(([t,b])=>{if(p>=t)ad(b)})}
/* 身上法宝给的同一路伤害（el_、men_）只取最高的一件，不相加（规格 38）；被压下的在悬停里置灰，见 pathOff */
{const T=PATHTOP={};SLOTS.forEach(sl=>{const g=eqG(sl);if(g)for(const [k,v] of gPath(g))if(!T[k]||v>T[k][0]+1e-9)T[k]=[v,g.u]});
const put=(g,o,m)=>{const r={};for(const k in o)if(!isPath(k)||T[k][1]===g.u)r[k]=o[k];ad(r,m,gNm(g))};
SRC='妖宝';SLOTS.forEach(sl=>{const g=eqG(sl);if(g&&GEAR[g.b].yb)put(g,fxTier(g,GEAR[g.b].yb),1)});SRC='法宝特效';SLOTS.forEach(sl=>{const g=eqG(sl);if(g&&GEAR[g.b].fx)put(g,fxTier(g,GEAR[g.b].fx),1+.1*g.q)})}
SRC='铭刻';MKC={};MKX={};SLOTS.forEach(sl=>{const g=eqG(sl),p=gMk(g);if(!p||!knowPath(p))return;MKC[p]=(MKC[p]||0)+1;const c=MKCAT[sl],v=mkVal(c,p);MKX[p]=MKX[p]||{};MKX[p][c]=(MKX[p][c]||0)+v});
for(const p in MKX)if(MKX[p].dmg)ad({[(FA5.includes(p)?'el_':'men_')+p]:MKX[p].dmg},1,'铭'+p);
SRC='共鸣';for(const p in MKC){if(NO5||!resoSame(p))continue;if(MKC[p]>=3)ad({['sg_'+p]:RES3[p]},1,p+'三件');if(MKC[p]>=3&&RES3D[p])ad({[(FA5.includes(p)?'el_':'men_')+p]:RES3D[p]},1,p+'三件');if(MKC[p]>=5&&RES5D[p])ad({[(FA5.includes(p)?'el_':'men_')+p]:RES5D[p]},1,p+'五件')}SRC='宗门';if(inSect()){const x=curSect();ad(x.b,1,x.n);if(x.el&&S.root.includes(x.el))ad(sectAff(x),1,'灵根相合');if(S.sect.master){const m=MASTERS.find(y=>y.id===S.sect.master&&y.sect===x.id);if(m)ad(m.b,1,'师承'+m.n)}}if(ccP('xh'))ad(SECTM.xh.b,1,'血河宗传承');
if(inSect())ad({xp_all:RANKXP[Math.min(4,S.sect.rank)]},1,'门中职级');
SRC='道心天赋';const pk=S.meta.perks;ad({xp_all:(pk.wisdom||0)*WISP});SRC='成就';ad(achBonus());SRC='灵兽';
const mt=S.beasts.find(b=>b.role==='mount');if(mt)ad({mount:mtFx(mt)});
SRC='丹药';BUFSIG=bufSig();if(buffOn('juling'))ad({xp_cult:.25,xp_ti:.25},1,'聚灵符');
if(buffOn('shenxing'))ad({spd_herb:.25,spd_wood:.25,spd_mine:.25},1,'神行符');for(const k in BUFFB)if(buffOn(k))ad(BUFFB[k],1,bufIt(k).n);
SRC='加成格';AIDON.forEach(id=>ad(ITEMS[id].aid.b,1,ITEMS[id].n));
}
const poolMax=sk=>Math.max(1,sk==='farm'?Object.keys(CROPS).length:(ACT[sk]||[]).length)*900;
/* 灵感四档（v0.158）：有产出的十门依次给间隔固定值、间隔百分比、双倍、收获量；修行四门没有产出，给经验、速度、间隔 */
const NOOUT=['cult','ti','fa','shen'];
const POOLT=k=>NOOUT.includes(k)?[[.1,{['xp_'+k]:.05}],[.25,{['spd_'+k]:.05}],[.5,{['cut_'+k]:.03}],[.95,{['xp_'+k]:.1,['spd_'+k]:.05}]]:[[.1,{['cuts_'+k]:k==='farm'?10:.1}],[.25,{['cut_'+k]:.03}],[.5,{['dbl_'+k]:.05}],[.95,{['yld_'+k]:.05,...(LOWK.includes(k)?{['low_'+k]:k==='farm'?1:['herb','wood','mine'].includes(k)?.1:.05}:{})}]];
const poolPct=sk=>clamp((S.pool[sk]||0)/poolMax(sk),0,1);
const isHundun=()=>!!S.hd;
/* 根基分：突破时决定品阶（0~100） */
/* 劫档（v0.90）：S.jie[次] = 渡过的档 0/1/2，次 0～4 = 筑基小劫、金丹小劫、元婴天劫、化神天劫、圆满劫 */
const jieT=i=>(S.jie||{})[i];
const jieName=i=>jieT(i)==null?'':JIE[i].names[jieT(i)];
/* 外显（顶条颜色、角色灵光、境界卡放大的那枚）看哪一次突破：当前境界那次；圆满劫渡过后看圆满劫；炼气期为 -1 */
const jieCur=()=>S.bt>=4&&jieT(4)!=null?4:S.bt-1;
const jieCurT=()=>{const t=jieT(jieCur());return t==null?-1:t};
const lawMul=()=>jieT(3)==null?1:JIE[3].law[jieT(3)];
/* 一档的全部奖励文字 */
function jieRwd(i,t){const J=JIE[i],g=J.g[t],o=[`${J.names[t]}：${J.d(t)}`];if(g[0])o.push(`伤害 +${pct(g[0])}、全部经验 +${pct(g[1])}${i===4?'（下一世生效）':''}`);if(t===2)o.push(`道心 +${J.dx3}，功法《${GFM[J.gf].n}》，记入见闻录`);return o}
/* 渡过第 i 次突破的 t 档：记档、发放第三档的道心与功法 */
function jieGrant(i,t){S.jie=S.jie||{};S.jie[i]=t;S.meta.jieMax=S.meta.jieMax||{};S.meta.jieMax[i]=Math.max(S.meta.jieMax[i]??-1,t);const J=JIE[i];if(t===2){S.meta.daoxin+=J.dx3;S.meta.jie3=S.meta.jie3||{};S.meta.jie3[i]=1;learnGf(J.gf,`渡过${TRIB[i].n}第三档，劫云中垂下一卷《${GFM[J.gf].n}》，你参悟了它！`)}
recalc();return `<p class="grd">渡过第${'一二三'[t]}档 · 成就 <b>${J.names[t]}</b></p><ul class="tl">${jieRwd(i,t).slice(1).map(x=>`<li>${x}</li>`).join('')}</ul>`}
/* 降雷威：原来加突破成功率的（功法、顿悟、单灵根、护法符）每 1% = 雷威 -1%，合计最多 -10% */
const jieCut=(hf,pf)=>Math.min(.1,(B.bt||0)+(S.dun||0)+(isHundun()?.1:0)+(hf?.05:0)+(pf?.05:0));
/* 护法傀：先用阶位低的 */
const hufaPup=()=>S.pups.filter(p=>p.kind==='hufa').sort((a,b)=>a.tier-b.tier)[0];
/* 大道五层：金丹得雏形（第 1 层，元婴前可改道）→ 元婴定向（第 2 层，修炼 70 级第 3 层）→ 化神掌握（第 4 层，修炼 90 级第 5 层） */
const LAWSTEP=[['踏入金丹',()=>S.bt>=2],['踏入元婴',()=>S.bt>=3],['修炼 70 级',()=>S.bt>=3&&L('cult')>=70],['踏入化神',()=>S.bt>=4],['修炼 90 级',()=>S.bt>=4&&L('cult')>=90]];
const lawPts=()=>{let n=0;for(const [,f] of LAWSTEP){if(f())n++;else break}return n};
const lawLocked=()=>S.bt>=3;
const rootB=k=>{if(isHundun())return RB[1];const e=S.root.find(e=>ELEMSK[e].includes(k));if(!e)return 0;return RBC*(S.mut&&S.mut[e]?1.5:1)+.05*((S.rootP||{})[e]||0)};
const hasEl=el=>isHundun()||S.root.includes(el);
function xpMul(k){let m=1+(B['xp_'+k]||0)+(B.xp_all||0)+rootB(k);return Math.max(.1,m)*(buffOn('wudao')?1.5:1)}
/* 修为系数：每个境界的修为线比前一个长（只作用于修为）；按本境界比例给的修为不受影响 */
const cultDiv=()=>CULTK[Math.min(4,S.bt||0)];
/* 熟练度（v0.135.0）：每个动作一份独立的经验值 S.mxp[动作]，和技艺经验一样按表查等级，满级 99，不看做过几次。
   表 MXT[l] = 升到 l 级累计要的熟练度：前 30 级 10×l²，之后每级比上一级多 7%，99 级约 93 万。所有动作共用这一张表。 */
const MLMAX=99,MLK=30,MXT=[0];for(let l=1;l<=MLMAX;l++)MXT[l]=l<=MLK?10*l*l:MXT[l-1]+Math.round(10*(2*MLK+1)*1.07**(l-1-MLK));
const mlvOf=x=>{let l=0;while(l<MLMAX&&x>=MXT[l+1])l++;return l},mlv=id=>mlvOf(S.mxp[id]||0);
/* 做一次给多少：越费时、越高级给得越多（工具、傀儡、关隘不算熟练度） */
const mGain=a=>a.tool||a.pup||a.stg?0:Math.max(1,Math.round(a.t*4*(1+a.lv/100)));
/* 技艺到本境界上限后多出来的经验转成熟练度：多出「这个动作一次的基础经验」那么多，就多得一次熟练度的 MOVK */
const MOVK=.5,mOver=(a,ov)=>ov>0&&axp(a)>0?ov/axp(a)*mGain(a)*MOVK:0;
/* 好处：前 30 级每级用时 -0.5%、炸炉 -1.5%；之后每级用时 -0.07%、炸炉 -0.15%，满级用时约 -19.8%、炸炉约 -55% */
const mCut=(l,a,b)=>Math.min(l,MLK)*a+Math.max(0,l-MLK)*b,mSpd=l=>mCut(l,.005,.0007),mBurnCut=l=>mCut(l,.015,.0015);
/* 本级进度：lv 等级，cur 本级已得，need 本级共需，p 百分比 */
const mastP=id=>{const x=S.mxp[id]||0,lv=mlvOf(x),full=lv>=MLMAX,need=full?0:MXT[lv+1]-MXT[lv],cur=full?0:x-MXT[lv];return {x,lv,full,cur,need,p:full?100:cur/need*100}};
const mastTxt=id=>{const m=mastP(id);return `熟练度 ${m.lv} 级 · ${m.full?'已满级':`${n2(m.cur)}/${fmt(m.need)}`}`};
/* 加熟练度；本体在线升级时记一笔（帮手和离线不记，免得刷屏） */
function mastAdd(a,x,quiet){if(!x)return;const o=mlv(a.id);S.mxp[a.id]=(S.mxp[a.id]||0)+x;const l=mlv(a.id);if(l>o&&!quiet)log(`「${actName(a)}」熟练度升到 ${l} 级${l>=MLMAX?'，已满级':''}`,'up')}
/* ---------- 间隔、双倍、收获量（v0.158） ----------
   键：cuts_ 每次少几秒，cut_ 间隔百分比（逐条相乘），dbl_ 双倍几率（过 100% 的部分变三倍几率），
   low_ 每次多几件（只给低于当前境界的产物，灵田不限），yld_ 收获量百分比。都没有上限，平衡只调单条数值。
   用时 =（本底 − 固定秒）× 间隔 × 工具 × 熟练度 ÷ 速度；每次所得 =（本底 + 固定件）× 收获量 × 双倍 */
const LOWK=['herb','wood','mine','farm','alch','forge','fu','zhen'];
const cutF=k=>BC['cut_'+k]||1,cutS=k=>B['cuts_'+k]||0;
/* 至宝、人王剑、工具、关隘、身外化身不多出 */
const noMul=a=>!!(a.zbao||a.stg||a.tool||a.gin||(a.pup&&a.pup.kind==='avatar'));
const mulN=p=>1+Math.floor(p)+(Math.random()<p-Math.floor(p)?1:0);
const lowAct=a=>S.bt>0&&a.lv<=LVCAP[S.bt-1];
const outN=(a,o)=>noMul(a)?a.out[o]:(a.out[o]+(lowAct(a)?B['low_'+a.sk]||0:0))*(1+(B['yld_'+a.sk]||0));
/* 每次平均所得（含双倍，不含炸炉），显示用 */
const outE=(a,o)=>outN(a,o)*(noMul(a)?1:1+(B['dbl_'+a.sk]||0));
/* 不满一件的零头攒着，攒够一件一起给 */
function yAcc(k,q){if(Number.isInteger(q))return q;const x=(S.yf[k]||0)+q,n=Math.floor(x+1e-9);S.yf[k]=Math.max(0,x-n);return n}
const farmT=c=>Math.max(1,c.t-cutS('farm'))*cutF('farm')/(1+(B.spd_farm||0)+(B.spd_all||0));
/* 一次收获平均几株（不含施肥） */
const farmQ=()=>(4.5+(B.low_farm||0))*farmY()*(1+(B.dbl_farm||0));
const farmY=()=>1+(B.farm||0)+(B.yld_farm||0);
function dur(a){const sk=a.sk;return Math.max(.1,a.t-cutS(sk))*cutF(sk)*(1-((S.tools[sk]||0)*.1))*(1-mSpd(mlv(a.id)))/(1+(B['spd_'+sk]||0)+(B.spd_all||0))}
const maxHp=()=>Math.round((80+L('ti')*8+L('cult')*3+S.bt*100+aHp()+bodyIdx()*30+(B.hp||0))*(1+(B.hpp||0)+aff('hpp')+tsHpK()));
/* v0.129 灵力：战斗中按上限的固定比例回，不够时跳过这一招试下一招，都放不出就用基础战法，从不停手。
   比例、耗灵系数、丹药都在 data.js 的 MPB；不斗法时每秒回 5% */
/* 法术耗灵按境界定价：MPB.u 是本境界一招的价，贵重的招略贵；各系另按 MPB.el 补（金丹水系只有三招可用，不加价就几乎不受限）；一招最多占上限的 MPB.cap */
/* 基准灵耗随炼法等级在本境界里慢慢涨到顶，刚破境只涨三成半，免得一破境就放不起招 */const mpU=b=>{const u=MPB.u;if(!b)return u[0];const t=Math.min(1,Math.max(0,(L('fa')-LVCAP[b-1])/(LVCAP[b]-LVCAP[b-1])));return u[b-1]+(u[b]-u[b-1])*(.35+.65*t)};
const spCost=sp=>{const b=Math.min(4,S.bt);return Math.round(Math.min(mpU(b)*Math.pow(sp.cost/MPB.c0[b],.3)*((MPB.el[sp.el]||{})[b]||1),maxMp()*MPB.cap[b])*(1-Math.min(.5,B.mpSave||0)))};/* 放一次实际付的灵力：再算招式六层的七五折和本路省灵铭刻；招式卡、悬停、收支、出招都用它 */
const spPay=x=>spCost(x)*(splLv(x.id)>=6?.75:1)*(1-mkv(x.el,'cost'));
const mpRegen=inFight=>inFight?maxMp()*MPB.rg*(1+(B.mpRegen||0)+(ts('ts_shouzhong')?tv('ts_shouzhong'):0)):maxMp()*.05;
const maxMp=()=>Math.round((50+L('cult')*2+S.bt*60+L('fa')*5+gSum('mp'))*(1+faIdx()*.12)*(1+(B.mpp||0)+tsMpK()));
const redT=()=>Math.min(.65,L('ti')*.003+(B.red||0)+aff('redp'));
/* 以剑御法：飞剑攻击也加法术威力（每点攻击 +0.4%） */
const swordSp=()=>!armed()||S.jz&&S.jz.in?0:wAtk()*.004*(1+jzB().sp);
/* ---------- 天剑阁 · 剑冢：本命飞剑入冢温养，积累剑意 ---------- */
const JZMAX=9;
const jzS=()=>{S.jz=S.jz||{L:1,jy:0,in:false,best:0};return S.jz};
const jzCap=L=>Math.round(300*Math.pow(L,1.3));
const jzBm=()=>eqG('weapon');/* v0.114 本命取消：剑冢温养当前装备的兵器 */
const jzRate=()=>{const g=jzBm(),z=jzS();return Math.round((60+30*z.L)*(1+(g?g.q:0)*.15)*(1+(B.jzr||0)))};
const jzB=()=>{const j=S.jz?S.jz.jy:0,k=j/1000;return {melee:k*.02,crit:k*.004,sp:k*.05,cut:k*.05}};
function jzWhy(){if(!ccP('tj')){if(!inSect()||S.sect.id!=='tj')return '天剑阁门人方可入剑冢';if(S.sect.rank<1)return '内门弟子方可入剑冢'}if(!jzBm())return '先在储物袋里把一件法宝认作本命';return ''}
function jzTick(dt){const z=S.jz;if(!z||!z.in)return;if(jzWhy()){z.in=false;return}const c=jzCap(z.L);if(z.jy>=c)return;const old=Math.floor(z.jy/100);z.jy=Math.min(c,z.jy+jzRate()*dt/3600);if(Math.floor(z.jy/100)!==old)recalc();if(z.jy>=c&&!gains)log(`剑意已满第 ${z.L} 层，可以挑战剑冢守灵了`,'good')}
function jzToggle(){const z=jzS(),w=jzWhy();if(w&&!z.in){log(w,'warn');return}if(!z.in&&S.act&&S.act.sk==='combat'&&MONM[S.act.id]&&MONM[S.act.id].jz){log('正与守灵交手，剑不能离手','warn');return}z.in=!z.in;log(z.in?`${gName(jzBm())}没入剑冢，开始温养。温养期间飞剑御法、斩雷不可用`:`${gName(jzBm())}破冢而出，回到你手中`,'good');recalc();force=true}
function jzGuard(L){const m=MONM.jz_guard;m.n=`剑冢守灵 · 第 ${L} 层`;m.hp=Math.round(1800*Math.pow(L,1.7));m.atk=Math.round(35*Math.pow(L,1.25));m.def=Math.round(45*Math.pow(L,1.3));m.xp=Math.round(m.hp/5);m.L=L;return m}
function jzFight(){const z=jzS(),w=jzWhy();if(w){log(w,'warn');return}if(z.L>JZMAX){log('剑冢九层已尽','good');return}if(z.jy<jzCap(z.L)){log(`剑意未满（${Math.floor(z.jy)}/${jzCap(z.L)}），守灵不会现身`,'warn');return}if(z.in){log('守灵只认出鞘之剑：先出剑','warn');return}if(selfMarch()){log('宗主亲征中，无暇他顾','warn');return}
jzGuard(z.L);stop();S.loot={g:0,n:0,it:{}};S.act={sk:'combat',id:'jz_guard'};S.dgRun=null;resetC();S.view='combat';log(`你踏入剑冢第 ${z.L} 层，守灵持剑而立`,'good');force=true}
function jzWin(m){const z=jzS();const L=m.L||z.L;z.best=Math.max(z.best,L);add('lingjing',L);if(L>=z.L)z.L=Math.min(JZMAX+1,L+1);log(`斩破剑冢第 ${L} 层守灵！得灵晶 ×${L}${z.L<=JZMAX?`；剑意上限升到 ${fmt(jzCap(z.L))}，温养更快`:'。剑冢九层尽数踏破'}`,'good');S.meta.st.jzMax=Math.max(S.meta.st.jzMax||0,L);stop();if(S.view==='combat')S.view='sect';recalc();force=true}
const meleeMax=()=>(4+L('ti')*.6+wAtk()*1.3)*rm()*(1+(B.melee||0)+aff('atkp'));
function power(){return Math.round(L('cult')*2+L('ti')*2+L('fa')*2+S.spl.reduce((a,id)=>a+splLv(id)*3,0)+wAtk()*3+aDef()*2+S.bt*30+S.beasts.filter(b=>b.role==='fight').length*15)}
function realmName(){const r=REALMS[S.bt],lv=L('cult'),lo=S.bt?REALMS[S.bt-1].cap+1:1;if(S.xp.cult>=cultCap())return r.n+'大圆满';const f=(lv-lo)/Math.max(1,r.cap-lo);return r.n+(f<.34?'初期':f<.67?'中期':'后期')}

/* ---------- 日志与物品 ---------- */
let LOG=Array.isArray(S.logs)?S.logs.slice(0,30):[],dirty=true,force=true,gains=null,capLogged=false;
/* 收获记到哪：离线结算中记进 gains；页面在后台时记进 S.away.g，回来一并报（见 offline） */
let gOff=false;const GN=()=>gOff?null:gains||(S.away?S.away.g:null);
const FX=[];
/* 「顿悟」提示改成直接写出得到了什么：取刚写进札记的那句里的名字 */
function insT(){const m=(LOG[0]&&LOG[0].m)||'',ns=[...m.matchAll(/[「《]([^」》]+)[」》]/g)].map(x=>x[0]);const last=ns[ns.length-1]||'';
const v=/进化为/.test(m)?'进化':/进阶为/.test(m)?'进阶':/炼成体质/.test(m)?'炼成':/成就达成/.test(m)?'成就':/灵兽/.test(m)?'收服':/觉醒|异变/.test(m)?'觉醒':'习得';return last?v+' '+last:'有所得'}
function log(m,cls=''){if(gains&&cls!=='up'&&cls!=='good')return;LOG.unshift({m,cls});if(LOG.length>40)LOG.length=40;dirty=true}
/* 见闻录记一件物品；头一回得到时记下时间、境界、第几世（物品图鉴用） */
function cxSee(k){const m=S.meta,c=m.codex.items;if(!c[k]){(m.itf=m.itf||{})[k]=[Date.now(),S.bt,m.lives||1];c[k]=1}}
/* ---------- 重要获得（v0.142）：得到功法、招式、器谱、妖宝、灵兽这类东西时登记，界面在 js/got.js ----------
   所有来路都汇到 add、gearAdd、learnGf、learnSpell、addBeast 这几个口子，在口子上登记，新加的来路不用另写。
   GOTM：开局、转世布置初始物品时不登记；GOTOF：离线结算期间只收进这张单子，回来时一起列；页面在后台时收进 S.away.gl */
const GOTQ=[],GOTL={},GOTMAX=80,GOTGAP=600e3;let GOTM=true,GOTOF=null,GSRC='';
/* 物品的分量：3 一世难得一件、2 每次都提、1 只在头一回得到时提、0 普通材料不提 */
let GITR=null;
function gotRank(id){if(!GITR){GITR={lingjing:1,leijie:1,xilingguo:2,yanshou:2,lingmai:2,lg_seed:3,tongling_egg:3,xuehe_clue:3};Object.values(SPMAT).forEach(x=>GITR[x[0]]=2)}
 if(GITR[id])return GITR[id];if(/^(mj|df|ccf|cb|k|by)_/.test(id)||/_jp$/.test(id)||ITEMS[id]&&ITEMS[id].use==='mutate')return 2;return /^(pu|zt|zb|zk)_/.test(id)?3:0}
/* 从哪来：点按钮得到的写所在页面，其余写当时在做的事 */
function gotFrom(){const e=typeof event==='undefined'?null:event;if(e&&/click|change/.test(e.type)){const n=NAV.find(x=>x[0]===S.view);return n&&n[1]||(SK[S.view]&&SK[S.view].n)||''}return GSRC}
function gotIt(k,x,o={}){if(GOTM)return;const L=S.meta.got=S.meta.got||[],now=Date.now(),n=o.n||1,key=k+':'+x;
 const e={k,x,n,t:now,w:String(o.w||gotFrom()||'').replace(/[！!]$/,'')};if(o.g){e.q=o.g.q;if(o.g.fm)e.f=o.g.fm}
 /* 十分钟内又得到同一样：并进原来那一行，挪到最前 */
 const i=L.slice(0,12).findIndex(y=>y.k===k&&y.x===x&&now-y.t<GOTGAP);if(i>=0){e.n+=L[i].n;L.splice(i,1)}L.unshift(e);if(L.length>GOTMAX)L.length=GOTMAX;S.meta.gotN=Math.min(GOTMAX,(S.meta.gotN||0)+(i<0?1:0));dirty=true;
 const F=GOTOF||S.away&&S.away.gl;if(F){const y=F.find(y=>y.k===k&&y.x===x);if(y)y.n+=n;else F.push({...e,n,r:o.r||2});return}
 if(o.rep){if(GOTL[key]&&now-GOTL[key]<GOTGAP)return;GOTL[key]=now}
 const y=GOTQ.find(y=>y.k===k&&y.x===x);if(y)y.n+=n;else GOTQ.push({...e,n,r:o.r||2,g:o.g,at:performance.now()})}
/* 已经用大图展示过的，不再弹卡片 */
const gotShown=(k,x)=>{const i=GOTQ.findIndex(y=>y.k===k&&y.x===x);if(i>=0)GOTQ.splice(i,1)};
/* 法宝：珍藏每件都提；妖宝头一件、或品质比手上的都高才提（刷久了一小时能掉二十来件）；自己打的特效法宝只提头一件；寻常法宝不提 */
function gotGear(g){const G=GEAR[g.b],zc=isZC(g.b);if(!zc){if(!G.yb&&!G.fx)return;if(S.meta.codex.items['g_'+g.b]&&!(G.yb&&!S.gear.some(y=>y!==g&&y.b===g.b&&y.q>=g.q)))return}gotIt('g',g.b,{g,r:zc?3:2})}
/* 本境界每只普通妖兽头一回斩掉，多给 ZSF[境界] 片：赶主线的人打到首领前也合得出一件。老存档没记过的，下一次斩掉时补 */
function zspFirst(m){const s=mapOfMon(m.id);if(s<0||s>4||m.boss||m.war||m.jz||m.qy||S.dgRun||(S.zsf=S.zsf||{})[m.id])return;S.zsf[m.id]=1;add(zspOf(s),ZSF[s]);log(`头一回斩掉${m.n}，多得${ITEMS[zspOf(s)].n} ×${ZSF[s]}`,'good')}
/* 妖宝碎片：头一回得到提一次，头一回攒够一件再提一次，之后不提 */
function zspGot(id,n,nw){const z=S.meta.zsp=S.meta.zsp||{};if((S.bank[id]||0)>=ZSNEED){if(!z[id]){z[id]=1;gotIt('i',id,{n,r:2})}}else if(nw)gotIt('i',id,{n,r:2})}
function add(id,n){
const nw=n>0&&!S.meta.codex.items[id];

S.bank[id]=(S.bank[id]||0)+n;if(S.bank[id]<=0)delete S.bank[id];
if(n>0){if(isZsp(id))zspGot(id,n,nw);cxSee(id);const G=GN();if(G)G.items[id]=(G.items[id]||0)+n;const gr=gotRank(id);if(gr>1||gr&&nw)gotIt('i',id,{n,r:gr,rep:gr<3})}
return true}
const has=(id,n=1)=>(S.bank[id]||0)>=n;
/* 一次动作的底数：不耗材料的练法随这一门的等级段涨（data.js 的 XPS），其余是定值 */
const axp=a=>a.xps?a.xps[Math.max(0,LVCAP.findIndex(c=>L(a.sk)<=c))]:a.xp;
const xpGain=a=>axp(a)*xpMul(a.sk)*aidX(a);
/* 经验修正明细（悬停说明用） */
function xpBreak(a){const k=a.sk,u=k==='cult'?'修为':'经验',pc=v=>(v>=0?'+':'')+pct(v),L1=[`基础 ${n2(axp(a))} ${u}`],add=[];
const src=key=>{const o=BS[key]||{};for(const n in o)if(Math.abs(o[n])>1e-4)add.push(`${n}（${key==='xp_all'?'全部经验':SK[k].n}）${pc(o[n])}`)};src('xp_'+k);src('xp_all');
const rb=rootB(k);if(rb)add.push(`灵根亲和 ${pc(rb)}`);
const sum=(B['xp_'+k]||0)+(B.xp_all||0)+rb;L1.push(...(add.length?add:['（暂无百分比加成）']),`加成合计 ${pc(sum)} → ×${Math.max(.1,1+sum).toFixed(2)}`);
if(buffOn('wudao'))L1.push('悟道丹药效 ×1.50');
aidXR(a).forEach(r=>L1.push(`${r.n} ×${r.v.toFixed(2)}`));
L1.push(`每次实得 ${n2(xpGain(a))} ${u}`);return L1.join('\n')}
/* 返回超出上限没记进技艺的经验 */
function gainXp(k,n){let n0=0;
if(!n)return 0;const o=L(k);n=n*xpMul(k)*(k!=='cult'&&o<((S.meta.bestLv||{})[k]||0)?1+.1*(S.meta.perks.chongxiu||0):1);
if(k==='cult'){const c=cultCap(),b=S.xp.cult;S.xp.cult=Math.min(S.xp.cult+n,Math.max(c,b));n0=n;n=S.xp.cult-b;
if(S.xp.cult>=c&&b<c&&!capLogged){capLogged=true;log(S.bt<4?`修为已至${REALMS[S.bt].n}大圆满，可在修炼页渡${TRIB[S.bt].n}。`:jieT(4)==null?'你已化神大圆满，可在修炼页渡圆满劫，渡过后才能轮回转世。':'你已化神大圆满，可去轮回页轮回转世。','good');force=true}}
else{const c=lvCap(k)>=99?XPT[98]:XPT[lvCap(k)]-1,b=S.xp[k];S.xp[k]=Math.min(S.xp[k]+n,Math.max(c,b));n0=n;n=S.xp[k]-b}
{const G=GN();if(G&&n>0)G.xp[k]=(G.xp[k]||0)+n}
const nl=L(k);if(nl>o){const lp0=k==='cult'&&S.law?lawPts():0;checkSpells();if(k==='cult'&&S.law){recalc();const lp=lawPts();if(lp>lp0&&!gains)log(`${LAWM[S.law].n}领悟第 ${lp} 层：${LAWM[S.law].nodes[lp-1].d}`,'good')}log(`${SK[k].n}精进至 ${nl} 级`,'up');force=true;if(k==='ti'||k==='cult')S.hp=Math.min(S.hp,maxHp())}
return Math.max(0,n0-n)}
/* 法宝囊不设上限；可选：新得的低品质法宝自动卖出（妖宝除外，默认关闭）；炼出来都是凡品，所以每种留一件，免得刚炼好就卖掉 */
const gearPrice=g=>Math.round((GEARV[g.b]||gT(g)*40)*(1+.3*g.q));
const gearFree=g=>!Object.values(S.eq).includes(g.u);
function gearAdd(g){fmShape(g);S.gear.push(g);const th=S.meta.gsell==null?-1:S.meta.gsell;if(!GEAR[g.b].yb&&!rwKeep(g)&&g.q<th&&gearFree(g)&&S.gear.some(x=>x!==g&&x.b===g.b)){S.gear=S.gear.filter(x=>x!==g);const v=gearPrice(g);S.gold+=v;g.sold=1;gearSoldLog(1,v);return}gotGear(g)}
let gsN=0,gsV=0,gsT=0;function gearSoldLog(n,v){gsN+=n;gsV+=v;if(gains)return;clearTimeout(gsT);gsT=setTimeout(()=>{if(gsN)log(`法宝囊：自动卖出 ${gsN} 件低品质法宝，得灵石 ${fmt(gsV)}`,'');gsN=0;gsV=0},400)}
/* v0.115 高级兵器到手时按主修成形（剑修不变），成形后不再变；宗门兵器、人王不走这条 */
const fmAble=b=>{const G=GEAR[b];return !!G&&G.slot==='weapon'&&!G.sect&&G.rw!==2&&!G.wt&&!!(G.fx||G.yb||G.nr||G.rw||G.arch)};
/* 成形看主修：招式槽里最多的那一路（基础战法不算）；没有招式时看手上兵器 */
const fmPath=()=>{const c={};spOn().forEach(id=>{const x=SPLM[id];const p=x.k==='wu'?x.men:x.el;if(P9.includes(p))c[p]=(c[p]||0)+1});const ks=Object.keys(c).sort((a,b)=>c[b]-c[a]);return ks[0]||mainPath()};
function fmShape(g){if(g.fm||!fmAble(g.b))return;const p=fmPath();g.fm=p;if(p!=='剑'&&!gains)log(`「${GEAR[g.b].n}」随你的主修成形为「${fmName(GEAR[g.b].n,p)}」`,'good')}
/* v0.115 珍藏到手：统一入口，第一次得到有居中展示（每存档一次） */
function zcGive(b,why,q){if(!GEAR[b])return null;const g={u:S.uid++,b,q:q==null?2:q,af:[]};gearAdd(g);cxSee('g_'+b);zcSeen(g,why);force=true;return g}
function zcSeen(g,why){if(!isZC(g.b))return;S.meta.zcs=S.meta.zcs||{};const k=g.b;if(S.meta.zcs[k])return;S.meta.zcs[k]={t:Date.now(),bt:S.bt,why:why||''};log(`★ 得珍藏「${gName(g)}」${why?'（'+why+'）':''}`,'good');if(!gains&&typeof zcShow==='function'){gotShown('g',k);zcShow(g,why)}}
/* v0.188 炼出来一律凡品，品质只靠升品往上升；只有两种例外：合铸的极品，一世只能炼一件的珍藏上品 */
const qlFix=a=>a.gin?3:a.gear&&GEAR[a.gear].zc?2:null;
/* 「炼器品质」加成改成磨石效力：升品要的磨石 ÷（1 + 各处合计 × QLK） */
const QLK=.1,qlDiv=()=>1+(B.quality||0)*QLK;
function newGear(b,q=0){
const g={u:S.uid++,b,q,af:[]};gearAdd(g);S.st.forged++;cxSee('g_'+b);zcSeen(g,'');return g}
function rollAff(n){const pool=[...AFFIX].sort(()=>Math.random()-.5);return pool.slice(0,n).map(a=>({k:a.k,v:rnd(a.r[0],a.r[1])}))}
function dropYb(b,m){const r=Math.random(),q=r<.05?3:r<.2?2:r<.5?1:0;const g={u:S.uid++,b,q,af:[]};gearAdd(g);if(isZC(b)){zcSeen(g,'斩'+m.n);}cxSee('g_'+b);S.st.yb=(S.st.yb||0)+1;
log(`★ ${m.n}遗下妖宝「${gName(g)}」！`,'good');if(!gains){FX.push({k:'yb',c:GEAR[b].c,n:gName(g)})}force=true;return g}
/* ---------- v0.56 妖兽专属材料（保底）、升品、人王剑谱 ---------- */
for(const id in GEAR){const G=GEAR[id];if(GEARV[id])continue;if(G.sect)GEARV[id]=5000;else if(G.ts)GEARV[id]=Math.round(Object.keys(GEAR).filter(k=>GEAR[k].ts&&GEARV[k]&&GEAR[k].tier===G.tier).reduce((m,k)=>Math.max(m,GEARV[k]),gT({b:id})*40));else if(G.rw===1)GEARV[id]=30000;else if(G.rw===2)GEARV[id]=200000}
function puGet(id,why){if(has(id))return;add(id,1);log(`${why}，得「${ITEMS[id].n}」！炼器里可以${id==='pu_renwang'?'铸人王剑':'合铸'+ITEMS[id].n.replace('谱','')}了`,'good');force=true}
function zbRoll(sk){const z=ZBAO.find(z=>z.isk===sk);if(!z||has(z.pu)||has(z.id)||L(sk)<75||(S.st.acts[sk]||0)<z.need)return;S.pity=S.pity||{};S.pity[z.pu]=(S.pity[z.pu]||0)+1;if(Math.random()<.002||S.pity[z.pu]>=1250){S.pity[z.pu]=0;add(z.pu,1);log(`${z.why}，得「${ITEMS[z.pu].n}」！${SK[z.sk].n}里可以炼制${z.n}了`,'good');force=true}}
function puRoll(id,p,why){if(has(id))return;S.pity=S.pity||{};S.pity[id]=(S.pity[id]||0)+1;if(Math.random()<p||S.pity[id]>=Math.ceil(2.5/p)){S.pity[id]=0;puGet(id,why)}}
function dfGet(id,why){if(id==='dfroll'){const miss=DFROLL.filter(x=>!has(x));if(!miss.length)return;id=pick(miss);why='开炉时丹火忽现异象，你从中悟出一张丹方'}if(has(id))return;add(id,1);log(`${why}，得「${ITEMS[id].n}」！炼丹里可以炼${ITEMS[id].n.replace('丹方','')}了`,'good');if(!gains){FX.push({k:'insight',t:'得 「'+ITEMS[id].n+'」'})}force=true}
function dfRoll(id,p,why){if(has(id))return;S.pity=S.pity||{};S.pity[id]=(S.pity[id]||0)+1;if(Math.random()<p||S.pity[id]>=Math.ceil(2.5/p)){S.pity[id]=0;dfGet(id,why)}}
const RESX=new Set(['sect_rival','zongzhu',...MON.filter(m=>m.qy).map(m=>m.id)]);const RESMON=()=>MON.filter(m=>!RESX.has(m.id));
const resK=id=>((S.meta.res||{})[id]||0);
function resLv(m){if(typeof m==='string')m=MONM[m];if(!m||RESX.has(m.id)||!MONM[m.id])return 0;const T=resT(m),k=resK(m.id);let l=0;while(l<5&&k>=T[l])l++;return l}
const resNext=m=>{const l=resLv(m);return l>=5?0:resT(m)[l]};
/* 斩妖双倍：只翻妖丹、妖材，精魄、本源、灵髓、灵晶这些稀罕物不翻 */
const killD=id=>!B.dbl_kill||isZsp(id)||/_jp$|^by_|sui$|^leijie$|^lingjing$|^xilingguo$/.test(id)&&!/^(shisui|xueaosui|hansui)$/.test(id)?0:B.dbl_kill;
function resB(m){const l=resLv(m);return {dmg:l>=5?.15:l>=3?.1:l>=1?.05:0,red:l>=5?.15:l>=3?.1:0,drop:l>=5?.3:l>=2?.15:0,sp:l>=3?.3:0,rare:l>=4?2:1,tame:l>=4?.2:0}}
function resDone(){let mob=0,boss=0;RESMON().forEach(m=>{if(resLv(m)>=5)m.boss?boss++:mob++});return {mob,boss}}
function resKill(m){if(RESX.has(m.id)||!MONM[m.id])return;S.meta.res=S.meta.res||{};const l0=resLv(m);S.meta.res[m.id]=(S.meta.res[m.id]||0)+1;const l=resLv(m);if(l>l0){if(l>=5)recalc();log(`妖兽研究 · ${m.n}达到「${RESN[l]}」：${RESD[l-1]}`,'good');if(!gains)FX.push({k:'insight',t:`研究 ${m.n}·${RESN[l]}`})}}
/* ---------- 奇缘 ---------- */
const qySk=q=>q.sk==='combat'?'cult':q.sk,qyLvOk=q=>L(qySk(q))>=q.lv,qyLvT=q=>q.sk==='combat'?`斩妖，修炼 ${q.lv} 级`:`${SK[q.sk].n} ${q.lv} 级`;
/* 第 n 次动作的开启几率 p×(1+n/200)，第 QYMAX 次必开。开启只出一条消息，技艺页右上角的卷轴亮起 */
function qyRoll(a){S.qy=S.qy||{};for(const q of QYC){if(q.sk!==a.sk||S.qy[q.id]||!qyLvOk(q)||q.gear&&!a.gear)continue;S.pity=S.pity||{};const k='qy_'+q.id,n=S.pity[k]=(S.pity[k]||0)+1;if(n>=QYMAX||Math.random()<q.p*(1+n/200)){S.pity[k]=0;S.qy[q.id]={s:0,t0:S.time,b0:qyBase(q.steps[0])};gotIt('qy',q.id,{r:2,w:q.start});log(`★ 奇缘「${q.n}」：${q.start}……`,'good');force=true}}}
const qyBase=st=>st&&st.cnt?st.cnt():0;
function qyStep(id){const q=QYCM[id],st=S.qy&&S.qy[id];if(!q||!st||st.done)return null;return q.steps[st.s]}
function qyWhy(id){const st=qyStep(id);if(!st)return '已完成';if(st.need)return st.need();if(st.cost){for(const k in st.cost)if(!has(k,st.cost[k]))return `缺少${ITEMS[k].n}`;return ''}if(st.wait)return S.time-S.qy[id].t0>=st.wait?'':'时辰未到';if(st.cnt)return st.cnt()-S.qy[id].b0>=st.n?'':'尚未完成';return ''}
function qyAdv(id){const q=QYCM[id],o=S.qy[id];o.s++;if(o.s>=q.steps.length){o.done=1;gotIt('qy',id+'*',{r:3,w:q.rd});S.qyB=S.qyB||{};for(const k in q.b)S.qyB[k]=(S.qyB[k]||0)+q.b[k];for(const k in q.items)add(k,q.items[k]);let ex='';if(q.gf){const g=q.gf.find(x=>!S.gf.includes(x));if(g){learnGf(g);ex=`《${GFM[g].n}》`}else{for(const k in q.gfx)add(k,q.gfx[k]);ex='，功法早已学会，改得'+Object.entries(q.gfx).map(([k,n])=>`${ITEMS[k].n} ×${n}`).join('、')}}if(ZCQY[id])(GEAR[ZCQY[id]].ts?tsGive:zcGive)(ZCQY[id],q.n+'圆满');if(q.daoxin)S.meta.daoxin+=q.daoxin;S.meta.qy=S.meta.qy||{};S.meta.qy[id]=(S.meta.qy[id]||0)+1;recalc();const ky=Object.keys(q.items).find(k=>k.startsWith('k_'));log(`★ 奇缘「${q.n}」圆满：${q.rd}${ex}${ky?`。秘境「${DGS.find(d=>d.key===ky).n}」已出现`:''}`,'good');if(!gains)FX.push({k:'insight',t:`奇缘圆满 「${q.n}」`})}else{o.t0=S.time;o.b0=qyBase(q.steps[o.s]);log(`奇缘「${q.n}」：${q.steps[o.s].t}`,'good')}force=true}
function qyGo(id){const st=qyStep(id);if(!st||qyWhy(id)&&!st.fight)return;if(st.fight){if(S.act&&S.act.id===st.fight)return;S.qyF=id;fight(st.fight);return}if(st.cost)for(const k in st.cost)add(k,-st.cost[k]);qyAdv(id)}
function qyWin(m){if(!m.qy)return;for(const id in (S.qy||{})){const st=qyStep(id);if(st&&st.fight===m.id){qyAdv(id);stop();return}}stop()}
function qyCheck(){for(const id in (S.qy||{})){const st=qyStep(id);if(st&&(st.wait||st.cnt)&&!qyWhy(id))qyAdv(id)}}
function spDrop(m){const rr=resB(m).rare;if(DFDROP[m.id])dfRoll(DFDROP[m.id][0],DFDROP[m.id][1]*rr,`${m.n}的精血里凝着一卷丹方`);GF.filter(g=>g.src==='boss'&&g.boss===m.id&&!S.gf.includes(g.id)&&(S.kills[m.id]||0)+1>=g.nth).forEach(g=>learnGf(g.id,`${m.n}身死，遗藏中有一卷《${g.n}》，你参悟了它！`));if(PUDROP[m.id])puRoll(PUDROP[m.id][0],PUDROP[m.id][1]*rr,`${m.n}身死，遗下一卷剑谱`);const x=SPMAT[m.id];if(!x)return;const [id,p]=x;S.pity=S.pity||{};S.pity[id]=(S.pity[id]||0)+1;
if(Math.random()<p*(1+(B.drop||0)+resB(m).sp)||S.pity[id]>=Math.ceil(2.5/p)){S.pity[id]=0;add(id,1);S.loot=S.loot||{g:0,n:0,it:{}};S.loot.it[id]=(S.loot.it[id]||0)+1;if(!gains){FX.push({k:'item',id});log(`${m.n}遗下${ITEMS[id].n}`,'good')}}}
const pityLeft=mid=>{const x=SPMAT[mid];if(!x)return 0;return Math.max(0,Math.ceil(2.5/x[1])-((S.pity||{})[x[0]]||0))};
/* 人王剑方子：gin 里的飞剑从法宝囊里取闲置的（品质最低的先用） */
const rwN=()=>Math.min(25,Object.keys(S.meta.codex.items).filter(k=>k.startsWith('g_')&&GEAR[k.slice(2)]&&GEAR[k.slice(2)].slot==='weapon').length);
/* 后期灵石去处（v0.75）：法宝祭炼、洞府灵石聚灵、坊市天材地宝 */
/* v0.115 升阶：吃一件高一阶、同部位（兵器同种）的白板，最高六阶；人王不能升 */
const jxCum=(t,l)=>{let c=0;for(let i=0;i<l;i++)c+=JXBASE[Math.min(6,t)]*1.6**i;return Math.round(c)};
/* 祭炼一层要的灵晶（t 阶位，l 现在几层）：二阶及以下减半，筑基挖得少；从 a 层到 b 层合计 */
const jxLj=(t,l)=>t<=2?Math.max(1,l+1>>1):l+1,jxLjs=(t,a,b)=>{let n=0;for(let i=a;i<b;i++)n+=jxLj(t,i);return n};
/* 取回祭炼：灵石按标价退八成（不看当时有没有用淬锋石），灵晶全退 */
const JXBK=.8,jxBack=g=>{const l=g.jx||0;return {gold:Math.floor(jxCum(gT(g),l)*JXBK+1e-6),lj:jxLjs(gT(g),0,l)}};
/* 法宝离手（卖掉、融掉、当胚子、合铸、送人）都走这里：身上的祭炼自动取回 */
function gearOut(xs){xs=xs.filter(Boolean);S.gear=S.gear.filter(x=>!xs.includes(x));const k={gold:0,lj:0};xs.forEach(g=>{const b=jxBack(g);k.gold+=b.gold;k.lj+=b.lj;g.jx=0});if(k.lj)jxPay(k);return k}
function jxPay(k,t){S.gold+=k.gold;if(k.lj)add('lingjing',k.lj);if(k.gold)mkLog('祭炼取回',k.gold);if(!t)log(`取回祭炼：灵石 ${fmt(k.gold)}、灵晶 ×${k.lj}`,'good')}
/* 旧件 g 的祭炼转到同部位的 h：从 h 现在的层数往上祭，祭到够得着的最高层；返回 {l0 原来几层,l 转后几层,gold、lj 剩下还给你的} */
function jxTo(g,h){const k=jxBack(g),t=gT(h),l0=h.jx||0;let l=l0;while(l<JXMAX&&jxCum(t,l+1)-jxCum(t,l0)<=k.gold&&jxLjs(t,l0,l+1)<=k.lj)l++;return {l0,l,gold:k.gold-(jxCum(t,l)-jxCum(t,l0)),lj:k.lj-jxLjs(t,l0,l)}}
const jxToL=g=>S.gear.filter(h=>h!==g&&GEAR[h.b].slot===GEAR[g.b].slot&&(h.jx||0)<JXMAX).sort((a,b)=>(gearFree(a)?1:0)-(gearFree(b)?1:0)||gT(b)-gT(a)||b.q-a.q);
/* 转祭炼；不给 v 就是只取回 */
function jxMove(u,v){const g=gearOf(u);if(!g||!g.jx||S.bt<1)return;if(mkLock()){log('首领战中不能转祭炼','warn');return}
if(v==null){const k=jxBack(g);g.jx=0;jxPay(k,1);log(`「${gName(g)}」的祭炼取回：灵石 ${fmt(k.gold)}、灵晶 ×${k.lj}`,'good')}
else{const h=gearOf(v);if(!h||h===g||GEAR[h.b].slot!==GEAR[g.b].slot)return;const k=jxTo(g,h);if(k.l<=k.l0){log('这点祭炼不够它再上一层','warn');return}g.jx=0;h.jx=k.l;S.st.jxMove=(S.st.jxMove||0)+1;jxPay(k,1);log(`「${gName(g)}」的祭炼转到「${gName(h)}」：第 ${k.l0} 层升到第 ${k.l} 层${k.gold||k.lj?`，还剩灵石 ${fmt(k.gold)}、灵晶 ×${k.lj}`:''}`,'good');if(!gains)FX.push({k:'insight',t:`祭炼 ${gNm(h)} · 第 ${h.jx} 层`})}
recalc();force=dirty=true}
/* 升阶：吃一件高一阶白板，再补三样差价：品质补原阶磨石（白板品质不低于这件就免），铭过的补一份铭刻材料和灵石的差，祭炼补灵石和灵晶的差（不够就保留到付得起的层，多出的灵晶退还） */
const TUST=[0,2,5,10],mkPaid=g=>{const o=mkOwn(g);return (g.mks||[]).concat(g.mk||[]).some(p=>p&&p!==o)};
function tuInfo(g){const b=GEAR[g.b],t=gT(g);if(b.rw===2||t>=6)return null;const p=b.slot==='weapon'?wtOf(g):null,id=BLKID(b.slot,t+1,p);if(!id)return null;
 const used=x=>x.mk||x.jx||x.jl?1:0,cs=S.gear.filter(x=>x.b===id&&x!==g&&gT(x)===t+1&&gearFree(x)).sort((a,c)=>used(a)-used(c)||(a.q<g.q?1:0)-(c.q<g.q?1:0)||a.q-c.q);
 const d=cs[0]||null,st=g.q&&!(d&&d.q>=g.q)?{k:upMat(t),n:TUST[g.q]}:null,A=mkCostT(b.slot,t),Z=mkCostT(b.slot,t+1),mk=mkPaid(g)?{k:Z.k,n:Z.n-A.n,gold:Math.max(0,Z.gold-A.gold)}:null,back=d?jxBack(d):{gold:0,lj:0};
 const own=S.gold+back.gold-(mk?mk.gold:0),l=g.jx||0,ljH=(S.bank.lingjing||0)+back.lj;let keep=l,pay=0,lj=0,up;while(1){up=jxUp(t,l,keep);pay=up.gold;lj=jxLjs(t+1,0,keep)-jxLjs(t,0,l);if(!keep||pay<=own&&lj<=ljH)break;keep--}
 const lack=[];if(!d)lack.push('d');if(st&&!has(st.k,st.n))lack.push('st');if(mk&&!has(mk.k,mk.n))lack.push('mk');if(own<0)lack.push('gold');
 return {id,d,t1:t+1,keep,pay,cf:up.cf,save:up.save,st,mk,back,lack,lj,lose:d?[(d.mk||(d.mks||[]).length)&&'铭刻',d.jl&&'劫淬'].filter(Boolean):[]}}
/* 升阶补祭炼的灵石差：t 阶 l 层变成 t+1 阶 k 层。有淬锋石就从最高一层往下用，一层一颗，那层的差价省两成；省的不超过实际要补的，免得取回时多退 */
function jxUp(t,l,k){const p=Math.max(0,jxCum(t+1,k)-jxCum(t,l)),d=JXBASE[t+1]-JXBASE[t];let left=p,n=0;for(let i=k-1;i>=0&&left>0&&n<(S.bank.cuifeng||0);i--){left-=Math.min(left,d*1.6**i);n++}const gold=Math.ceil(p-(p-left)*.2-1e-6);return {gold,cf:n,save:p-gold}}
const tuLack=k=>k.lack.map(x=>x==='d'?`高一阶白板「${GEAR[k.id].n}」`:x==='gold'?`${fmt(k.mk.gold)} 灵石`:`${ITEMS[k[x].k].n} ×${k[x].n}`).join('、');
function tierUp(u,ok){const g=S.gear.find(x=>x.u===u);if(!g)return;const k=tuInfo(g);if(!k)return;if(k.lack.length){log(`升阶还缺${tuLack(k)}`,'warn');return}
 const cut=k.keep<(g.jx||0);if(!ok&&(k.lose.length||k.back.lj||cut)){modal(`<h3>升阶 · ${gName(g)}</h3>${k.lose.length?`<p class="tno">要吃掉的${gName(k.d)}带着${k.lose.join('、')}，投入作废。</p>`:''}${k.back.lj?`<p>${gArtIc(k.d.b)} ${gName(k.d)}祭炼过 ${k.d.jx} 层，自动取回 ${jxChips(k.back)}</p>`:''}${cut?`<p class="tno">灵石或灵晶不够补全祭炼差价，祭炼保留到第 ${k.keep} 层${k.lj<0?`，多出的灵晶退 ×${-k.lj}`:''}。</p>`:''}`,()=>tierUp(u,1),'升阶');return}
 gearOut([k.d]);const mg=k.mk?k.mk.gold:0;S.gold-=k.pay+mg;if(k.pay)mkLog('祭炼',-k.pay);if(k.st)add(k.st.k,-k.st.n);if(k.mk)add(k.mk.k,-k.mk.n);if(k.lj)add('lingjing',-k.lj);if(k.cf)add('cuifeng',-k.cf);g.t=k.t1;g.q=Math.max(g.q,k.d.q);g.jx=k.keep;S.st.tierUp=(S.st.tierUp||0)+1;recalc();
 const paid=[k.st&&`${ITEMS[k.st.k].n} ×${k.st.n}`,k.mk&&`${ITEMS[k.mk.k].n} ×${k.mk.n}`,k.pay+mg&&`${fmt(k.pay+mg)} 灵石`,k.lj>0&&`灵晶 ×${k.lj}`,k.cf&&`淬锋石 ×${k.cf}`].filter(Boolean);log(`「${gNm(g)}」升为${['','一','二','三','四','五','六'][g.t]}阶${paid.length?`，补${paid.join('、')}`:''}`,'good');force=dirty=true}
const JXMAX=10,jxCost=g=>{const t=gT(g)||1,l=g.jx||0,b=JXBASE[Math.min(6,t)]*1.6**l,cf=has('cuifeng');return {gold:cf?Math.ceil(b*.8):Math.round(b),lj:jxLj(t,l),cf}};
function jxGear(u){const g=gearOf(u);if(!g||S.bt<1)return;if((g.jx||0)>=JXMAX){log('已祭炼十层','warn');return}const k=jxCost(g);if(S.gold<k.gold||!has('lingjing',k.lj)){log(`祭炼要 ${fmt(k.gold)} 灵石、灵晶 ×${k.lj}`,'warn');return}
S.gold-=k.gold;add('lingjing',-k.lj);if(k.cf)add('cuifeng',-1);mkLog('祭炼',-k.gold);g.jx=(g.jx||0)+1;recalc();log(`以灵石祭炼「${gName(g)}」至第 ${g.jx} 层：属性 +${n2(g.jx*2.5)}%`,'good');if(!gains)FX.push({k:'insight',t:`祭炼 ${GEAR[g.b].n} · 第 ${g.jx} 层`});force=true}
const LSZN=['不开','少量','充足','奢侈','豪奢','倾阵'],LSZB=[0,.04,.08,.12,.15,.18],LSZK=[0,1,3,7,12,20];
const lszCost=l=>Math.round(LSZK[l]*1200*(S.bt+1)**2*(LSZM[Math.min(S.bt,4)]||1));
/* 第四档要静室 ≥ 9 级（洞天品阶），第五档另要元婴及以上；不够条件的档不显示 */
const lszAvail=i=>i<=3?S.bt>=2:i===4?S.bt>=2&&(S.dong.b.jingshi||0)>=9:S.bt>=3&&(S.dong.b.jingshi||0)>=9;
const lszMaxTier=()=>{let m=0;for(let i=1;i<LSZK.length;i++)if(lszAvail(i))m=i;return m};
function lszSet(l){l=clamp(+l||0,0,LSZK.length-1);if(S.bt<2||!lszAvail(l))l=0;if(l&&S.gold<lszCost(l)/60){log('灵石不够，聚灵阵撑不起来','warn');l=0}S.lsz=l;recalc();if(l)log(`洞府以灵石聚灵（${LSZN[l]}）：每小时耗 ${fmt(lszCost(l))} 灵石，全部经验 +${pct(LSZB[l])}`,'');force=true}
/* 灵石不够一小时的量时降到付得起的最高档（连一档也付不起一小时就退到一档撑到真的耗尽） */
function lszDown(l,why){let k=l-1;while(k>0&&(!lszAvail(k)||S.gold<lszCost(k)))k--;if(k<1)k=1;if(k>=l)return l;S.lsz=k;recalc();log(`${why}，聚灵阵降到「${LSZN[k]}」`,'warn');return k}
function lszTick(dt){let l=S.lsz||0;if(!l)return;if(S.bt<2){S.lsz=0;recalc();return}if(!lszAvail(l)){let k=l;while(k>0&&!lszAvail(k))k--;S.lsz=k;recalc();l=k;if(!l)return}
if(l>1&&S.gold<lszCost(l))l=lszDown(l,'灵石不够一小时的量');
let c=lszCost(l)*dt/3600;if(l>1&&S.gold<c){l=lszDown(l,'灵石不够这一段的量');c=lszCost(l)*dt/3600}
S.lszA=(S.lszA||0)+c;if(S.lszA<1)return;const n=Math.floor(S.lszA);S.lszA-=n;
if(S.gold<n){S.lsz=0;S.lszA=0;recalc();log('灵石耗尽，洞府聚灵阵熄了','warn');return}S.gold-=n;if(GN())GN().gold-=n;S.lszL=(S.lszL||0)+n;if(S.lszL>=lszCost(l)/60){mkLog('洞府聚灵',-S.lszL);S.lszL=0}}
const EL_JP={金:'jin_jp',木:'mu_jp',水:'shui_jp',火:'huo_jp',土:'tu_jp'};
const rwKingOn=()=>{const w=eqG('weapon');return !!w&&GEAR[w.b].rw===2};
const rwFree=b=>S.gear.filter(g=>g.b===b&&gearFree(g)).sort((x,y)=>x.q-y.q)[0];
const RWUSE={};ACT.forge.forEach(a=>(a.gin||[]).forEach(b=>RWUSE[b]=a));
const rwKeep=g=>isZC(g.b)||!!RWUSE[g.b]&&S.gear.filter(x=>x.b===g.b).length<=1;/* v0.115 珍藏永不自动卖出 */
/* 升品：确定性提升品质，不洗练随机词条。每档磨石 = 阶位 ×（现在的品质档 + 1）÷ 磨石效力；愿意融一件闲置的同件再减半，最后进一，最少一颗。只要一颗时融了也省不了，就不提融。一阶、二阶用磨锋砂，三阶用星砂磨石，四阶用赤阳磨石，五阶用星髓磨石，六阶用混元磨石 */
const upMat=t=>['mofengsha','mofengsha','xingshamoshi','chiyangmoshi','xingsuimoshi','hunyuanmoshi'][Math.min(6,t)-1];
/* 可融的同件：同一种法宝，不论阶位品质；先用没下过本钱、品质低的 */
const gearPut=x=>(x.mk||(x.mks||[]).length||x.jx||x.jl||x.t?1:0),upDup=g=>S.gear.filter(x=>x!==g&&x.b===g.b&&gearFree(x)).sort((a,b)=>gearPut(a)-gearPut(b)||a.q-b.q||gT(a)-gT(b))[0];
const upCost=g=>{const t=gT(g),b=t*(g.q+1),x=b/qlDiv(),n=Math.max(1,Math.ceil(x-1e-9)),m=Math.max(1,Math.ceil(x/2-1e-9));return {d:m<n?upDup(g):null,k:upMat(t),b,n,m}};
/* melt：1 融同件，0 只用磨石；不写而手上有同件时先问，不替玩家决定 */
function gearUp(u,melt){const g=gearOf(u);if(!g||g.q>=3)return;const c=upCost(g);if(melt==null){if(c.d&&has(c.k,c.m)){upAsk(g);return}melt=0}if(melt&&!c.d)return;const n=melt?c.m:c.n;if(!has(c.k,n)){log(`升品需${ITEMS[c.k].n} ×${n}`,'warn');return}
add(c.k,-n);if(melt)gearOut([c.d]);g.q++;S.st.gearUp=(S.st.gearUp||0)+1;log(`「${gNm(g)}」升为${QN[g.q]}${melt?`（融了一件${gName(c.d)}）`:''}`,'good');recalc();force=true}
/* ---------- v0.114 铭刻（规格 25）：每件铭一路；铭过的路记在 mks，切回不花钱；首领战中不能改 ---------- */
const mkCost=g=>mkCostT(GEAR[g.b].slot,gT(g)),mkCostT=(sl,t0)=>{const t=Math.min(6,t0),big=sl==='weapon'||sl==='armor',k=MKMAT[t-1][big?1:0],n=(big?1+t:2+t)*(t>=6?2:1);return {k,n,gold:Math.round(INC[[0,0,1,2,3,4][t-1]]*.05)}};
const mkLock=()=>!!(S.act&&S.act.sk==='combat'&&C.mon&&(C.mon.boss||C.mon.yw));
const mainPath=()=>{const w=wT();if((w&&w!=='剑'||armed())&&ownPath(w))return w;const c={};spOn().forEach(id=>{const x=SPLM[id];const p=x.k==='wu'?x.men:x.el;if(P9.includes(p))c[p]=(c[p]||0)+1});const ks=Object.keys(c).sort((a,b)=>c[b]-c[a]);return ks[0]||S.root.find(e=>FA5.includes(e))||(S.gu||[])[0]||'拳'};
function mkDo(u,p){const g=gearOf(u);if(!g)return;if(mkLock()){log('首领战中不能改铭刻','warn');return}
const own=mkOwn(g);if(!p||p===own){g.mk=null;log(own?`「${gName(g)}」回到自带的${own}`:`「${gName(g)}」不再铭刻`,'');recalc();force=true;return}
if(!mkAble(g)||!mkPaths(g).includes(p))return;if(!knowPath(p)){log(ownPath(p)?`还不会${p}这一路的招，铭不了`:`没有${p}${FA5.includes(p)?'灵根':'门根骨'}，铭不了`,'warn');return}
g.mks=g.mks||[];if(!g.mks.includes(p)){const c=mkCost(g);if(!has(c.k,c.n)||S.gold<c.gold){log(`铭刻${p}需${ITEMS[c.k].n} ×${c.n}、${fmt(c.gold)} 灵石`,'warn');return}add(c.k,-c.n);S.gold-=c.gold;g.mks.push(p);S.st.mk=(S.st.mk||0)+1;log(`「${gName(g)}」铭上${p}`,'good')}else log(`「${gName(g)}」切回${p}`,'');
g.mk=p;recalc();force=true}
function rwForm(u,p){const g=gearOf(u);if(!g||GEAR[g.b].rw!==2||!P9.includes(p))return;if(mkLock()){log('首领战中不能切换形态','warn');return}g.fm=p;log(`人王化为${RWN[p]}`,'good');recalc();force=true}
/* 先尝后造：九尾狐王首破送一件铭好主修那一路的一阶玉佩或护腕（每存档一次） */
function mkSample(){if(S.meta.mkS)return;S.meta.mkS=1;const p=mainPath(),fa=FA5.includes(p),g={u:S.uid++,b:fa?'wenyupei':'tonghuwan',q:1,af:[],mk:p,mks:[p]};S.gear.push(g);gotIt('g',g.b,{g,w:'九尾狐王的残魂'});log(`九尾狐王的残魂里凝着一件铭好「${p}」的${GEAR[g.b].n}，已收进法宝囊`,'good')}
const affText=a=>AFFIX.find(x=>x.k===a.k).n.replace('{v}',a.v);
const gNm=g=>GEAR[g.b].rw===2?RWN[wtOf(g)]:g.fm?fmName(GEAR[g.b].n,g.fm):GEAR[g.b].n;const gName=g=>`${QN[g.q]}·${gNm(g)}`;

/* ---------- 动作 ---------- */
function stop(){S.dgBack=null;if(S.ccDef){S.ccDef=null;S.act=null;ccInvGo(false)}if(typeof warFighting==='function'&&warFighting())warOut(false);S.act=null;S.prog=0;C.mon=null;S.dgRun=null;dirty=true;force=true}
/* 修为圆满时，耗材的修炼动作默认不再进行（玉简里可改） */
const capStop=()=>S.xp.cult>=cultCap()&&!S.meta.capGo;
/* 过了「神念分身」这道关，身外化身多一具 */
const AVG=STG.shen.findIndex(g=>g.n==='神念分身');const avCap=()=>2+((S.stg||{}).shen>AVG?1:0);const avN=()=>S.pups.filter(p=>p.kind==='avatar').length;
/* 做这件要几级：专属妖宝不看炼器等级，碎片只有本境界的妖兽掉，那就是门槛（a.lv 只用来排在哪一段） */
const aLv=a=>a.zs?1:a.lv;
function canDo(a,noMat){if(a.gear&&GEAR[a.gear]&&GEAR[a.gear].zc&&S.gear.some(x=>x.b===a.gear))return '已有一件';if(!noMat&&selfMarch())return '宗主亲征中';if(a.pup&&a.pup.kind==='avatar'&&avN()>=avCap())return `身外化身最多 ${avCap()} 具`;if(a.sk==='cult'&&a.in&&capStop())return '修为已圆满，不再耗材';if(!gateOk(a.sk))return `需${REALMS[GATE[a.sk]].n}境界`;if(a.shen&&L('shen')<a.shen)return `需神识 ${a.shen} 级感应`;if(SK[a.sk].req&&S.bt<SK[a.sk].req)return `需${REALMS[SK[a.sk].req].n}境界`;if(a.req&&S.bt<a.req)return `需${REALMS[a.req].n}境界`;if(L(a.sk)<aLv(a))return `需要${SK[a.sk].n} ${a.lv} 级`;if(a.tool&&S.tools[a.tool.sk]>=a.tool.t)return '已拥有';if(a.stg){const c=(S.stg||{})[a.stg.sk]||0;if(c>a.stg.i)return '已过此关';if(c<a.stg.i)return `先过「${STG[a.stg.sk][a.stg.i-1].n}」`;if(STG[a.stg.sk][a.stg.i].bt&&S.bt<STG[a.stg.sk][a.stg.i].bt)return `需渡过${REALMS[STG[a.stg.sk][a.stg.i].bt].n}劫`}if(a.zbao&&has(Object.keys(a.out)[0]))return '已炼成';if(a.sk==='yushou'&&!S.beasts.length)return '需要至少一只灵兽';if(a.dong&&!S.dong.b[a.dong])return '需要洞府灵泉';if(a.in&&!noMat)for(const k in a.in)if(!has(k,a.in[k]))return `缺少${ITEMS[k].n}`;if(a.pu&&!has(a.pu))return `需要${ITEMS[a.pu].n}`;if(a.cc&&!ccRec(a.cc))return `需得${SECTM[a.cc].n}秘方`;if(a.gin&&!noMat)for(const b of a.gin)if(!rwFree(b))return `缺少${GEAR[b].n}（闲置的）`;return ''}
/* 自己停下（缺材料、撤离、战败、做完一次性的事）：排着队或在做队列里的一项时，不闲着，由 goalTick 接下一项。玩家自己点停止走 stop */
function halt(){if(S.fq.on){C.fqd=oneShot()?2:1;stop();return}const q=S.queue.length||S.goal&&S.goal.type!=='none'&&goalAlive(S.goal);stop();if(q)C.qgo=1}
function start(id){const a=ALLACT[id];if(a&&selfMarch()){log('宗主亲征中，无暇他顾','warn');return}if(!a||canDo(a))return;if(S.act&&S.act.id===id){stop();return}S.act={sk:a.sk,id};S.prog=0;C.mon=null;S.dgRun=null;force=true}
function useLife(){if(!S.zl.length)return;S.zl.forEach(z=>z.ch--);const gone=S.zl.filter(z=>z.ch<=0);if(gone.length){S.zl=S.zl.filter(z=>z.ch>0);gone.forEach(z=>log(`${ITEMS[z.id].n}灵力耗尽，阵法消散`,'warn'));recalc();force=true}}
function useWar(){if(!S.zc.length)return;S.zc.forEach(z=>z.ch--);const gone=S.zc.filter(z=>z.ch<=0);if(gone.length){S.zc=S.zc.filter(z=>z.ch>0);gone.forEach(z=>log(`${ITEMS[z.id].n}灵力耗尽`,'warn'));recalc();force=true}}
/* 神识：每级炼丹双倍几率；不管炸炉。再高元婴的卖丹收入会超过斩妖，见 tests/danjia.test.js */
const SHDBL=.0006;
/* 炸炉返料按期望给：零头按几率补一份，只用一份的材料也返得到 */
const refN=x=>Math.floor(x)+(Math.random()<x%1?1:0);
/* 熟练度：同一张丹方越熟，炸炉率按比例越低 */
const mBurn=a=>1-mBurnCut(mlv(a.id));
const burnP=a=>Math.min(.3,Math.max(0,.3-(L('alch')-a.lv)*.02))*(1-Math.min(.9,B.burnRed||0))*mBurn(a);
/* ---------- 丹鼎谷 · 丹火淬体：炼丹时以炉火养身，全部丹方共用一份进度，满层气血 +10%、全部伤害 +5%（v0.154） ---------- */
const lvBy=(T,p)=>{let l=0;while(l<T.length&&p>=T[l])l++;return l};
const DHT=[200,800,2000,5000,12000],DHN=['未入门','暖身','通脉','培元','固本','丹火大成'],DHB=[1,2,3,4,5].map(()=>({hpp:.02,dmg:.01})),dhLv=()=>lvBy(DHT,S.dhz||0);
function dhPt(n){if(!sOn('dd'))return;const l0=dhLv();S.dhz=(S.dhz||0)+n;const l=dhLv();if(l>l0){recalc();if(!gains)log(`丹鼎谷丹火淬体进至「${DHN[l]}」：${fxText(DHB[l-1])}`,'good')}}
/* ---------- 血河宗 · 血河掌势：出过掌的斩妖每只 1 点，满层掌法伤害 +10% ---------- */
const XHT=[50,200,500,1250,3000],XHN=['未入门','起势','叠浪','奔涌','倒卷','血河大成'],XHB=[1,2,3,4,5].map(()=>({men_掌:.02})),xhLv=()=>lvBy(XHT,S.xhz||0);
function xhPt(n){if(!sOn('xh'))return;const l0=xhLv();S.xhz=(S.xhz||0)+n;const l=xhLv();if(l>l0){recalc();if(!gains)log(`血河宗血河掌势进至「${XHN[l]}」：${fxText(XHB[l-1])}`,'good')}}
/* ---------- 宗门专属玩法：满层都是战斗加成（v0.153.0）；青岚宗三峰轮修、万符门符文研究、丹鼎谷丹火淬体、血河宗掌势、御灵山灵兽契约 ---------- */
const W0=w=>w?.5:1;
const sOn=id=>inSect()&&S.sect.id===id&&S.sect.rank>=1||ccP(id);
const QLT=[300,1000,3000,8000,20000],QLALL=.005,QLF={dan:{n:'丹峰',sk:'炼丹、寻灵草',b:{pillEff:.04}},jian:{n:'剑峰',sk:'斩妖、炼器',b:{melee:.03,crit:.005}},zhen:{n:'阵峰',get sk(){return S.bt<2?'制符、神识':'布阵、制符、神识'},b:{red:.005,zch:.05}}};
const qlLv=k=>{const p=(S.qlf||{})[k]||0;let l=0;while(l<5&&p>=QLT[l])l++;return l};
function qlPt(k,n){if(!sOn('ql'))return;S.qlf=S.qlf||{dan:0,jian:0,zhen:0};const l0=qlLv(k);S.qlf[k]+=n*(1+(B.sfeng||0));if(qlLv(k)>l0){recalc();if(!gains)log(`青岚宗${QLF[k].n}修行进至第 ${qlLv(k)} 层：${fxText(QLF[k].b)}（每层）`,'good')}}
const WFT=[200,800,2000,5000,12000],WFN=['未入门','符力','灵文','省符','阵符相合','符道通玄'],WFB=[{fu:.1},{spell:.03},{fuSave:.15},{spell:.02,zch:.25},{fu:.2,spell:.05}];
const wfLv=()=>{const p=S.wfr||0;let l=0;while(l<5&&p>=WFT[l])l++;return l};
function wfPt(n){if(!sOn('wf'))return;const l0=wfLv();S.wfr=(S.wfr||0)+n;if(wfLv()>l0){recalc();if(!gains)log(`万符门符文研究进至「${WFN[wfLv()]}」：${fxText(WFB[wfLv()-1])}`,'good')}}
const fuUse=id=>{if(Math.random()>=(B.fuSave||0))add(id,-1);else if(!gains)FX.push({k:'txt',who:'p',v:'省符',c:'#c9a6ff'});S.st.fuUsed++;wfPt(2)};
/* 御灵山灵兽契约：每种灵兽单独积累契约（出战出手 +1、御兽练习 +3、喂养 +5），五层加成这种灵兽。离宗保留，加成只在御灵山内门起生效 */
const YLQT=[100,500,2000,6000,15000],YLQN=['未结契','结契','通灵','同心','护主','人兽合一'],YLQD=['此种灵兽攻击 +10%','气血 +15%','出手间隔 3 秒 → 2.50 秒','攻击再 +15%，重伤休养时间减半','你的此系（妖兽五行）伤害 +5%，全部灵兽伤害 +3%'];
const ylqLv=sp=>{const p=(S.ylq||{})[sp]||0;let l=0;while(l<5&&p>=YLQT[l])l++;return l};
const ylqOn=(sp,l)=>sOn('yl')&&ylqLv(sp)>=l;
function ylqPt(sp,n){if(!sOn('yl'))return;if(buffOn('tongling'))n*=2;S.ylq=S.ylq||{};const l0=ylqLv(sp);S.ylq[sp]=(S.ylq[sp]||0)+n;const l=ylqLv(sp);if(l>l0){if(l>=5)recalc();if(!gains){log(`与${MONM[sp].n}的契约进至「${YLQN[l]}」：${YLQD[l-1]}`,'good');FX.push({k:'insight',t:`契约 ${MONM[sp].n} · ${YLQN[l]}`})}}}
function complete(a,w){GSRC=actName(a);if(a.in&&['cult','ti','shen','fa'].includes(a.sk)&&Object.keys(a.in).some(i=>itCat(i)==='pill'))S.st.pill=1;if(a.sk==='yushou'&&sOn('yl'))S.beasts.filter(b=>b.role==='fight').forEach(b=>ylqPt(b.sp,3*W0(w)));if(sOn('ql')){const k=['alch','herb'].includes(a.sk)?'dan':a.sk==='forge'?'jian':['zhen','fu','shen'].includes(a.sk)?'zhen':null;if(k)qlPt(k,W0(w))}if(a.sk==='fu'&&a.out)wfPt(W0(w));qyRoll(a);zbRoll(a.sk);zzRoll(a.sk,.0015,1500);lgRoll(a.sk);if(a.sk==='alch'&&L('alch')>=15){const miss=DFROLL.filter(x=>!has(x));if(miss.length)dfRoll('dfroll',.005,'')}
const W=!!w;
if(a.sk==='cult'&&a.in&&capStop()){if(!W){log(`修为已至${REALMS[S.bt].n}大圆满，「${actName(a)}」不再耗材，已停下${S.queue.length?'，转下一项':''}`,'warn');halt()}else w.job=null;return false}
if(a.in){for(const i in a.in)if(!has(i,a.in[i])){if(!W){log(`缺少${ITEMS[i].n}，已停止${a.n||SK[a.sk].n}`,'warn');halt()}else w.job=null;return false}
if(Math.random()<Math.min(.5,B['sv_'+a.sk]||0)){S.st.dfSave=(S.st.dfSave||0)+1;if(!W&&!gains)FX.push({k:'txt',who:'p',v:'省料',c:'#f2d36b'})}else for(const i in a.in)add(i,-a.in[i])}
if(a.gin){for(const b of a.gin)if(!rwFree(b)){if(!W){log(`缺少闲置的${GEAR[b].n}，已停止${actName(a)}`,'warn');halt()}else w.job=null;return false}gearOut(a.gin.map(b=>rwFree(b)))}
if(S.track&&S.track.includes(a.id)){S.track=S.track.filter(x=>x!==a.id);log(`追踪目标「${actName(a)}」已完成`,'good')}const gq=a.gear&&qlFix(a)||0;mastAdd(a,mGain(a),W||gains);if(!W)(S.sd=S.sd||{})[a.id]=1;{const MS=S.meta.st;MS.acts++;MS.by[a.sk]=(MS.by[a.sk]||0)+1}if(!W&&S.goal&&S.goal.id===a.id)S.goal.done=(S.goal.done||0)+1;/* 帮手做的不算进本体的次数 */S.pool[a.sk]=Math.min(poolMax(a.sk),(S.pool[a.sk]||0)+1);
S.st.acts[a.id]=(S.st.acts[a.id]||0)+1;S.st.acts[a.sk]=(S.st.acts[a.sk]||0)+1;
if(!W){const q=LAYERXP[9]/(GFHOUR*3600)*a.t*mstM();if(a.sk==='cult')gfGrow('cult',q);gfGrow(a.sk,q)}
checkInsight(a.sk);
if(a.sk==='alch'){const fail=burnP(a);if(Math.random()<fail){S.st.burns++;litNote('burn',a.id);dhPt(W?1:2);gainXp('alch',1);if(B.burnRefund&&a.in)for(const i in a.in)add(i,refN(a.in[i]*B.burnRefund));if(!W&&!gains){log(`丹炉炸了，${actName(a)}没炼成……`);FX.push({k:'burn'})}dirty=true;return true}S.st.ok=S.st.ok||{};S.st.ok[a.id]=(S.st.ok[a.id]||0)+1;dhPt(W0(W));
if(Math.random()<.25)add('yaozha',1)}
let got=null;const dbl=noMul(a)?1:mulN(B['dbl_'+a.sk]||0),more=(a.gear||a.pup)&&!noMul(a)?yAcc((a.gear?'g:':'p:')+a.sk,1+(B['yld_'+a.sk]||0))*dbl:1;
if(a.out)for(const o in a.out){add(o,yAcc(o,outN(a,o))*dbl);got=o}
if(a.gear){const g=newGear(a.gear,gq);for(let i=1;i<more;i++){const h=newGear(a.gear,gq);if(!W&&!gains)log(`多出一件${gName(h)}`,'good')}if(!W&&GEAR[a.gear].slot==='weapon'&&L('forge')>=60&&!a.gin)puRoll('pu_hongchen',.008,'一位老铸剑师看你炼剑良久，临走留下一卷红尘剑谱');if(RWB.every(b=>S.gear.some(x=>x.b===b.g)))puGet('pu_renwang','五柄合剑同时鸣动，剑意交汇，你悟出了人王剑的铸法');if(a.gin){S.meta.st.rwKing=S.meta.st.rwKing||(a.gear==='rw_renwang'?1:0);if(!W&&!gains)modal(`<h3>${GEAR[a.gear].n}</h3><p>${a.gin.map(b=>GEAR[b].n).join('、')}合而为一。</p><ul class="tl"><li>${gStatTxt(g)}${GEAR[a.gear].rw===2?'（随境界解封，化神时全开）':''}</li><li><b>特效</b>${fxText(GEAR[a.gear].fx)}</li>${GEAR[a.gear].rw===2?`<li><b>万剑归宗</b>每 2 秒，你得到过的每种飞剑化作剑影追击一次（现有 ${rwN()} 种）</li><li><b>人道之力</b>按人界总收集加伤害，现 +${pct(rdPow())}（见闻录集满最多 +30%）</li>`:''}</ul>`)}if(!W&&!gains)log(`炼成${gName(g)}${g.af.length?'（'+g.af.map(affText).join('，')+'）':''}`,g.q>=2?'good':'');got='g:'+a.gear}
if(a.zbao){const z=ZBM[Object.keys(a.out)[0]];S.meta.zt=S.meta.zt||[];if(!S.meta.zt.includes(z.id))S.meta.zt.push(z.id);recalc();log(`至宝「${z.n}」炼成！${fxText(z.b)}`,'good');if(!W&&!gains){modal(`<h3>至宝 · ${z.n}</h3><p>${z.d}</p><p class="tool">${fxText(z.b)}</p><p class="tool">留在储物袋里即生效。转世后至宝不随身，但图谱铭于道心，下一世仍可重炼。</p>`);halt()}force=true}
if(a.stg){S.stg=S.stg||{};const g=STG[a.stg.sk][a.stg.i];S.stg[a.stg.sk]=a.stg.i+1;recalc();gainXp(a.sk,a.xp);log(`${SK[a.sk].n}破关，进入「${g.n}」：${fxText(g.b)}`,'good');if(!W&&!gains){FX.push({k:'insight',t:`破关 「${g.n}」`});modal(`<h3>${SK[a.sk].n} · ${g.n}</h3><p>${g.d}。</p><p class="tool">${fxText(g.b)}</p>`);halt()}force=true;return false}
if(a.tool){S.tools[a.tool.sk]=a.tool.t;log(`炼成${TOOLN[a.tool.sk][a.tool.t]}，${SK[a.tool.sk].n}速度 +${a.tool.t*10}%`,'good');gainXp(a.sk,a.xp);if(!W)halt();return false}
if(a.pup){for(let i=0;i<more;i++){const p={u:S.uid++,kind:a.pup.kind,tier:a.pup.tier,corpse:a.pup.corpse||0,dur:100,job:null,prog:0,fight:false};S.pups.push(p);S.st.pups++;log(`${i?'多造出一具':'造出'}${pupName(p)}`,'good')}force=true}
if(a.seed&&Math.random()<.03)add(a.seed,1);
if(a.sk==='wood'&&Math.random()<.025){const sd=Object.keys(CROPS).filter(s=>L('farm')>=CROPS[s].lv);add(pick(sd),1)}
if(a.sk==='mine'){if(Math.random()<.06)add('zhusha',1);if(Math.random()<.012*(1+a.lv*.18)*(1+(B.lingjing||0))){add('lingjing',1);if(!W&&!gains){log('挖到了一枚灵晶！','good');FX.push({k:'item',id:'lingjing'})}}}
if(a.sk==='shen'&&L('shen')>=30&&!a.stg){if(Math.random()<.01)add('lingmai',1);if(!S.clue&&Math.random()<.03){S.clue=true;add('xuehe_clue',1);log('神识远游，你瞥见一座血色的秘境……隐藏秘境「血河秘境」已出现在秘境列表。','good');force=true}}

{const x=W?1:aidX(a);mastAdd(a,mOver(a,gainXp(a.sk,axp(a)*(W?.5:1)*x)/x),W||gains)}
if(!W){useLife();if(!gains)FX.push({k:'done',id:got,sk:a.sk})}
dirty=true;return true}
function checkInsight(sk){GF.filter(g=>g.src==='insight'&&g.isk===sk&&!S.gf.includes(g.id)).forEach(g=>{if((S.st.acts[sk]||0)>=g.need)learnGf(g.id,`你在${SK[sk].n}中豁然开朗，悟出了《${g.n}》！`)})}
/* 悟法丹：指定一部未圆满的功法加熟练度（下拉选） */
const GFPILL=LAYERXP[9]*.1;
function gfPillPick(id){const it=ITEMS[id],list=S.gf.filter(x=>GFM[x]&&gfMl(x)<9);if(!list.length){log('没有可以增长熟练度的功法。','warn');return}
modal(`<h3>服下${it.n}</h3><p class="tool">选一部功法，增加 ${GFPILL} 点熟练度。</p><div class="ctrl"><label>功法 <select id="gfpillsel">${list.map(x=>`<option value="${x}">${GFM[x].n} · ${LAYERN[gfMl(x)]}</option>`).join('')}</select></label></div>`,()=>{const v=$('#gfpillsel').value;if(!GFM[v]||!has(id)||gfMl(v)>=9)return;add(id,-1);S.gfm[v]=Math.min(LAYERXP[9],(S.gfm[v]||0)+GFPILL);recalc();log(`服下${it.n}，《${GFM[v].n}》增 ${GFPILL} 熟练度`,'good');force=dirty=true},'服下')}
function learnGf(id,msg){if(S.gf.includes(id))return;S.gf.push(id);gotIt('gf',id,{r:3,w:msg});recalc();log(msg||`习得《${GFM[id].n}》`,'good');force=true;if(!gains)FX.push({k:'insight',t:insT()});}
/* 新功法：对应槽位空着就问一句要不要装上（有弹窗开着就等它关掉） */
function useItem(id){
const it=ITEMS[id];if(!it||!has(id))return;if(itCat(id)==='pill')S.st.pill=1;
if(it.use==='gfxp'){gfPillPick(id);return}
if(it.use==='mvxp'){add(id,-1);const sp=spSet();sp.forEach(x=>{S.shm[x]=(S.shm[x]||0)+20;if(splLv(x)>=9&&SPLM[x].evo)evoMove(x)});const b=curBs();S.bsm=S.bsm||{};S.bsm[b.id]=(S.bsm[b.id]||0)+149;bsGain(b);log(`服下${it.n}：招式各增 20 熟练度，${b.n}增 150 熟练度`,'good');force=true;return}
if(it.use==='tixp'){add(id,-1);const l=L('ti');gainXp('ti',Math.round((XPD[Math.min(l+1,XPD.length-1)]-XPD[l])*it.tx));log(`服下${it.n}，气血翻涌，炼体大进`,'good');return}
if(it.use==='lgplant'){lgPlant();return}if(it.use==='beastxp'){const fb=S.beasts.filter(b=>b.role==='fight');if(!fb.length){log('没有出战的灵兽。','warn');return}add(id,-1);fb.forEach(b=>beastXp(b,300));log(`喂下${it.n}，出战灵兽各得 300 经验`,'good');return}
if(it.use==='elaff'){add(id,-1);S.st.elKills=S.st.elKills||{};S.st.elKills[it.el]=(S.st.elKills[it.el]||0)+150;recalc();checkAch();log(`服下${it.n}，${it.el}系亲和 +150（第 ${elAffT(it.el)} 档）`,'good');return}
if(it.use==='aid'){aidSet(it.aid.k,id);return}
if(it.use==='buff'){add(id,-1);S.buffs[it.bf]=(S.buffs[it.bf]||0)+it.uses;recalc();log(`使用了${it.n}`,'good')}
else if(it.use==='egg'){eggPick(id);return}
else if(it.use==='yanshou'){if(S.yanshou>=5){log('延寿丹已服满五颗，再服无效','warn');return}add(id,-1);S.yanshou++;log(`寿元 +10 年，现为 ${lifespan()} 年`,'good')}
else if(it.use==='xisui'){log('洗髓丹如今不再重测灵根，只用于「易筋」换一门根骨（金丹起，在「根骨灵根」页）。','warn');return}
else if(it.use==='xiling'){if(S.root.length<=1||isHundun()){log('灵根已经精纯到极致。','warn');return}modal(`<h3>洗灵果</h3><p>去掉哪一系灵根？</p><div class="acts">${S.root.map(e=>`<button class="btn" data-xiling="${e}">去掉${S.mut[e]?MUT[e].n:e}灵根</button>`).join('')}</div>`);return}
else if(it.use==='jingpo'){gwOpen('root');return}
else if(it.use==='mutate'){gwOpen('root');return}
else if(it.use==='lingmai'){if(S.dong.g>=3){log('洞府已是小世界，无需再迁','warn');return}add(id,-1);S.dong.g++;log(`按图迁居，洞府升为${DONGG[S.dong.g]}！`,'good')}
force=true}
const actName=a=>a.n||(a.out?ITEMS[Object.keys(a.out)[0]].n:a.gear?GEAR[a.gear].n:a.tool?TOOLN[a.tool.sk][a.tool.t]:a.pup?(a.pup.kind==='avatar'?'身外化身':a.pup.corpse?'炼尸傀':PUPN[a.pup.tier]+(PUPK[a.pup.kind]||'')):SK[a.sk].n);
const rootHtml=(nb)=>(isHundun()?`<span class="el hd" title="混沌灵根"><svg viewBox="0 0 24 24" class="hdsv"><path d="M12.84 1.53A10.5 10.5 0 0 1 21.69 7.97" stroke="#f2e2a0" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M22.21 9.56A10.5 10.5 0 0 1 18.83 19.97" stroke="#7fcf7a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M17.47 20.96A10.5 10.5 0 0 1 6.53 20.96" stroke="#7fb8f0" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M5.17 19.97A10.5 10.5 0 0 1 1.79 9.56" stroke="#ff7a5a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M2.31 7.97A10.5 10.5 0 0 1 11.16 1.53" stroke="#d9b07a" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="12" cy="12" r="7.2" fill="#10181a"/><path d="M12 4.8a7.2 7.2 0 0 1 0 14.4a3.6 3.6 0 0 1 0-7.2a3.6 3.6 0 0 0 0-7.2z" fill="#ffe9a8"/><circle cx="12" cy="8.4" r="1.2" fill="#10181a"/><circle cx="12" cy="15.6" r="1.2" fill="#ffe9a8"/></svg></span>`:S.root.map(e=>S.mut&&S.mut[e]?`<span class="el mu" style="background:${MUT[e].c}">${MUT[e].n}</span>`:`<span class="el" style="background:${ELC[e]}">${e}${(S.rootP||{})[e]?'<sup>'+'+'.repeat(S.rootP[e])+'</sup>':''}</span>`).join(''))+(S.body&&!nb?`<span class="tz" style="border-color:${TIZHIM[S.body].c};color:${TIZHIM[S.body].c}">${TIZHIM[S.body].n}</span>`:'')+(body2On()&&!nb?`<span class="tz" title="后天体质" style="border-color:${TIZHIM[S.body2].c};color:${TIZHIM[S.body2].c}">${TIZHIM[S.body2].n}</span>`:'');
const rootName=()=>isHundun()?'混沌灵根':(Object.keys(S.mut||{}).length?'变异':'')+RN[S.root.length];
function textBias(t){const b={el:{},n:0};if(!t)return b;const cnt=str=>[...t].filter(c=>str.includes(c)).length;
for(const e in HINT.el){b.el[e]=cnt(HINT.el[e]);b.n+=b.el[e]}
b.pure=Object.values(b.el).filter(v=>v>0).length===1;return b}
function rollRoot(R=Math.random,bias){const n0=()=>{const r=R();return r<.05?1:r<.2?2:r<.6?3:r<.9?4:5};let n=5;const tries=(bias&&bias.pure?1:0);/* v0.95 灵根改良作废（不再影响测灵） */for(let i=0;i<=tries;i++)n=Math.min(n,n0());
const pool=[...ELS],out=[];for(let k=0;k<n;k++){const w=pool.map(e=>1+3*((bias&&bias.el[e])||0));let r=R()*w.reduce((a,b)=>a+b,0),idx=0;for(;idx<pool.length-1;idx++){r-=w[idx];if(r<=0)break}out.push(pool.splice(idx,1)[0])}return out}
/* v0.86：测灵只定灵根的系，不再出异变、混沌（改由培养线后天获得） */
function rollRootOnly(R=Math.random,bias){return {root:rollRoot(R,bias),mut:{},hd:false}}
/* 验骨：通一门 50%、两门 35%、三门 15% */
function rollGu(R=Math.random){const r=R();const n=r<GU_ODDS[0]?1:r<GU_ODDS[0]+GU_ODDS[1]?2:3;const pool=[...MENS],out=[];for(let k=0;k<n;k++)out.push(pool.splice(Math.floor(R()*pool.length),1)[0]);return MENS.filter(m=>out.includes(m))}
const biasTxt=(t,kind)=>{if(!t||kind!=='root')return '';const b=textBias(t);const es=ELS.filter(e=>b.el[e]);
return es.length?`心念感应：偏向${es.join('、')}${b.pure?'（心念专一，灵根更纯）':''}`:'心念平和，未引动天地异象'};
/* 以文字为种：同一段文字永远测出同样的结果 */
function seedRng(text,salt){let h1=0xdeadbeef^salt.length,h2=0x41c6ce57;const t=text+'|'+salt;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);let a=h1>>>0;
return ()=>{a|=0;a=a+0x6D2B79F5|0;let t2=Math.imul(a^a>>>15,1|a);t2=t2+Math.imul(t2^t2>>>7,61|t2)^t2;return((t2^t2>>>14)>>>0)/4294967296}}
function rollFull(){return {...rollRootOnly(),body:null,gu:rollGu(),rootP:{}}}
/* 前世传承（测灵根/测体质后也要套上） */
function fateFix(){/* v0.95 前世传承：测出前世那一系/通前世那一门，就带上前世的提纯/淬骨次数 */const RP=S.fixRP,GP=S.fixGP;if(RP&&!isHundun()&&S.root.includes(RP.e)){S.rootP=S.rootP||{};S.rootP[RP.e]=Math.max(S.rootP[RP.e]||0,RP.n)}if(GP&&(S.gu||[]).includes(GP.m)){S.guP=S.guP||{};S.guP[GP.m]=Math.max(S.guP[GP.m]||0,GP.n)}if(S.fixTi&&MENS.includes(S.fixTi)){const g=gwS();if(guHas(S.fixTi))g.gy[S.fixTi]=1}else if(S.fixTi&&TIZHIM[S.fixTi]){const g=gwS();if(S.fixTi==='daoti'){g.dt=1;S.gu=[...MENS]}else{S.bodies=S.bodies||[];if(!S.bodies.includes(S.fixTi))S.bodies.push(S.fixTi);S.body2=S.fixTi}}recalc()}
/* ---------- v0.101 灵根根骨密令（规格 18） ----------
   SECRET 里整句匹配的道号。root=定灵根，gu=定根骨，g1=根骨只通一门（随机），ni=逆命。
   S.mi={r,g}：这一世的灵根、根骨各由哪条密令定下（测灵碑/验骨台显示「天机感应」依据它；g 有值时不能重验）。S.ni=本世逆命名。 */
const secOf=t=>t&&Object.prototype.hasOwnProperty.call(SECRET,t)?SECRET[t]:null;
const MI=()=>S.mi=S.mi||{r:'',g:'',rn:'',gn:''};
function tjRec(name){const M=S.meta;M.tj=M.tj||{};const o=M.tj[name]=M.tj[name]||{l:M.lives||1,n:0};o.n++}
/* 前世传承的那一系/那一门必须在密令结果里：不在就换掉最后一项 */
function secFit(list,need){if(!need||list.includes(need))return {l:list,sw:false};const l=[...list];l[l.length-1]=need;return {l,sw:true}}
const hasInh=()=>!!(S.inhU||S.fixRP||S.fixGP||S.fixTi);
/* 「身无长物」：撤掉这一世带来的遗物、遗泽和前世传承（灵石另归零） */
function wipeInherit(){const U=S.inhU||{};
if(U.relic!=null){const i=S.gear.findIndex(g=>g.u===U.relic);if(i>=0){for(const sl in S.eq)if(S.eq[sl]===U.relic)S.eq[sl]=null;S.gear.splice(i,1)}}
(U.undo||[]).forEach(([t,v,had,p])=>{
if(t==='gf'){if(!had){S.gf=S.gf.filter(x=>x!==v);delete S.gfm[v];for(const k in S.gfe)S.gfe[k]=(S.gfe[k]||[]).map(x=>x===v?null:x)}else S.gfm[v]=p||0}
else if(t==='sp'){if(!had){S.spl=S.spl.filter(x=>x!==v);delete S.shm[v];S.spn=spnL().filter((_,i)=>S.spells[i]!==v);S.spells=S.spells.filter(x=>x!==v)}else S.shm[v]=p||0}
else if(t==='bd'){if(!had){S.bodies=(S.bodies||[]).filter(x=>x!==v);if(S.body2===v)S.body2=null}}
else if(t==='bs'){S.beasts=S.beasts.filter(b=>b.u!==v)}
else if(t==='it'){add(v,-1)}});
if(S.fixTi){const v=S.fixTi;S.bodies=(S.bodies||[]).filter(x=>x!==v);if(S.body2===v)S.body2=null;if(v==='daoti'&&S.gw)S.gw.dt=0}
delete S.fixRP;delete S.fixGP;delete S.fixTi;S.rootP={};S.guP={};S.inhU=null;recalc()}
let PENDT='';
/* 测灵根（测灵碑按下手掌）。opt.ok=已确认「身无长物」，opt.plain=取消确认，当普通道号 */
function rootTest(t,opt){opt=opt||{};let sec=opt.plain?null:secOf(t);
if(sec&&sec.ni&&S.bt>0){log('逆命只能在初入仙途时立下，这一世已过炼气，天机不应。','warn');sec=null}
if(sec&&sec.ni==='身无长物'&&hasInh()&&!opt.ok){PENDT=t;modal(`<h3>身无长物</h3><p>这一世不带前世之物：已选的遗物、遗泽与前世传承作废（道心不退），开局灵石归零。</p><div class="acts"><button class="btn gold" data-nigo="1">确认逆命</button><button class="btn" data-nono="1">取消，当作普通道号</button></div>`);return}
if(S.tested&1){if(!canRe('rr'))return;S.rr--}S.tested|=1;S.daohao=t;
const mi=MI();mi.r=mi.rn='';S.ni='';
if(sec&&sec.root){let rl=[...sec.root],sw=false;if(S.fixRP&&!sec.ni){const f=secFit(rl,S.fixRP.e);rl=f.l;sw=f.sw}
applyRoot({root:rl,mut:{},hd:false});mi.r=t;if(sw)mi.rn=`前世因果未了，${S.fixRP.e}一系随你而来`;
if(sec.gu||sec.g1){let g=sec.gu?[...sec.gu]:[MENS[Math.floor(Math.random()*MENS.length)]],gsw=false;if(S.fixGP&&!sec.ni){const f=secFit(g,S.fixGP.m);g=MENS.filter(m=>f.l.includes(m));gsw=f.sw}else if(S.fixGP&&sec.g1&&!g.includes(S.fixGP.m)){g=[S.fixGP.m];gsw=true}
S.gu=g;mi.g=t;if(gsw)mi.gn=`前世因果未了，${S.fixGP.m}门随你而来`}
tjRec(t);if(sec.ni){S.ni=sec.ni;if(sec.ni==='身无长物'){wipeInherit();S.gold=0}}}
else applyRoot(t?rollRootOnly(sec?Math.random:seedRng(t,'root'),textBias(t)):rollRootOnly());/* 密令没定灵根时照常随机（字义感应照常），不按道号定死 */
fateFix();save();rootReveal()}
/* 验骨（验骨台）。定了根骨的密令不能重验 */
function bodyTest(t){const mi=MI(),lock=!!mi.g;
if(lock){S.tested|=2;fateFix();save();bodyReveal();return}
let sec=secOf(t);if(sec&&sec.ni)sec=null;
if(S.tested&2){if(!canRe('rb'))return;S.rb--}S.tested|=2;if(t)S.daohao=t;
if(sec&&sec.gu){let g=[...sec.gu],sw=false;if(S.fixGP){const f=secFit(g,S.fixGP.m);g=MENS.filter(m=>f.l.includes(m));sw=f.sw}
S.gu=g;mi.g=t;mi.gn=sw?`前世因果未了，${S.fixGP.m}门随你而来`:'';tjRec(t)}
else S.gu=t&&!sec?rollGu(seedRng(t,'gu')):rollGu();
fateFix();save();bodyReveal()}
function applyRoot(o){S.root=o.root;S.mut=o.mut;S.hd=!!o.hd;S.rootP=o.rootP||{};if('body' in o)S.body=o.body;if(o.gu)S.gu=[...o.gu];recalc()}
function tryAwaken(el){if(isHundun()||!S.root.includes(el)||(S.mut||{})[el])return;S.mut=S.mut||{};S.mut[el]=1;recalc();log(`灵根异变！${el}灵根觉醒为${MUT[el].n}灵根。`,'good');modal(`<h3>灵根觉醒</h3><p>体内${el}灵根翻涌异变，化作<b style="color:${MUT[el].c}">${MUT[el].n}灵根</b>。</p><p>${mutD(el)}；${SK[ELEMSK[el][0]].n}等同系技艺加成提升一半。</p>`)}

/* ---------- 阵法 ---------- */
function placeZhen(id){const it=ITEMS[id];if(!it||!has(id))return;
const ch=Math.round(300*(1+(B.zch||0)));
if(it.zl==='life'){const ex=S.zl.find(z=>z.id===id);if(ex){add(id,-1);ex.ch+=ch}else{if(S.zl.length>=lifeSlots()){log(`阵台只能同时维持 ${lifeSlots()} 座生活阵`,'warn');return}add(id,-1);S.zl.push({id,ch})}}
else if(it.zl==='war'){const ex=S.zc.find(z=>z.id===id);if(ex){add(id,-1);ex.ch+=ch}else{if(shenUsed()+5>shenCap()){log('神识不足，维持不了更多战斗阵','warn');return}add(id,-1);S.zc.push({id,ch})}}
S.st.zhenPlaced++;recalc();log(`布下${it.n}（${ch} 次）`,'good');force=true}

/* ---------- 灵兽 ---------- */
const bLvCap=b=>(b.tier+1)*10;
const bName=b=>MONM[b.sp].n;
/* 灵兽按妖兽原本的气血攻击算（v0.84 妖兽重标定不影响灵兽） */const bAtk=b=>BEASTM[Math.min(4,S.bt)]*(6+(MONM[b.sp].ba||MONM[b.sp].atk)*.3)*(1+b.lv*.08)*(1+b.tier*.6)*(1+(B.beast||0))*(b.old&&b.old.atk||1)*(1+(ylqOn(b.sp,1)?.1:0)+(ylqOn(b.sp,4)?.15:0));
const bMaxHp=b=>Math.round((40+(MONM[b.sp].bh||MONM[b.sp].hp)*.15)*(1+b.lv*.1)*(1+b.tier*.6)*(ylqOn(b.sp,2)?1.15:1));
/* b.old：v0.118 以前选过形态的灵兽，形态带来的特技和攻击照旧（新进化不再给） */
/* 灵兽特技（v0.120.0 起每种一个，互不共用；与妖兽自己的 kw 无关）。kw 走通用命中效果，其余在 bStrike / bHurt / monHit 里结算；n、ic 给界面用 */
const BSK={
shanxiao:{n:'裂石',ic:['rock','#d9b07a'],kw:{pierce:1},m:1.04},
shigui:{n:'缩壳',ic:['shell','#b8b48a'],cut:.2},
yaoqin:{n:'追猎',ic:['kick','#7fd0a0'],hp:.3,m:2},
chan:{n:'吐珠',ic:['pearl','#9fd8e8'],every:4,heal:.08},
hunya:{n:'衔灵',ic:['plume','#a88ae8'],mp:.015},
fox:{n:'狐火',ic:['ball','#ff8a3a'],kw:{burn:2},m:1.16},
wolf:{n:'连咬',ic:['claw','#f2d36b'],p:.4,m:.8},
snake:{n:'蟒毒',ic:['vine','#7fcf7a'],kw:{poison:1},m:1.04},
skel:{n:'骨刺',ic:['thread','#ece6d8'],m:.9},
jiao:{n:'翻浪',ic:['breath','#5ac0d8'],t:.8},
huoling:{n:'炉心',ic:['blood','#ff7a3a'],x:.07,max:5},
shixie:{n:'石肤',ic:['ring','#b8a47a'],p:.45,cut:.5},
leiying:{n:'雷击',ic:['bolt','#ffe07a'],kw:{thunder:.4}},
bingpo:{n:'冰封',ic:['shard','#bfe6ff'],p:1,n1:1,fz:1},
yinhun:{n:'震魂',ic:['soul','#c890ff'],kw:{stun:.8}},
haishou:{n:'玄甲',ic:['circle','#5aa0b0'],every:4,sh:.08,cap:.2},
tianmo:{n:'噬元',ic:['palm','#e2483a'],kw:{steal:.1},x:.04,max:.28},
xingshou:{n:'坠星',ic:['bolt5','#b9a4ff'],every:4,m:2.2},
jinwu:{n:'烈日',ic:['step','#ffd23a'],hp:.5,m:1.6},
huoweixie:{n:'尾刺',ic:['sting','#a8c04a'],every:3,m:1.9},
chiyanque:{n:'焚羽',ic:['ember','#ff7a3a'],kw:{burn:1},m:1.2},
xueao:{n:'护主',ic:['guard','#cfe4f6'],hp:.5,cut:.4},
bingjingdie:{n:'迷粉',ic:['powder','#bfeaff'],p:.5,cut:.37},
shixingchong:{n:'残食',ic:['gnaw','#a8c0ff'],x:.8},
xukongyao:{n:'裂空',ic:['rift','#5ad0e0'],every:3,add:.14}};
const bSk=b=>BSK[b.sp]||{n:'',kw:{}};
function bKw(b){return {...(bSk(b).kw||{}),...(b.old&&b.old.kw||{})}}
/* 每只灵兽自己的计数：第几击、炉心层数；换首领或重新开战时清零 */
const bCnt=b=>{C.bk=C.bk||{};return C.bk[b.u]=C.bk[b.u]||{n:0,h:0}};
/* 灵兽打一下（平时出手与围攻共用） */
function bStrike(b,m,mul){const k=bKw(b),K=bSk(b),c=bCnt(b),d=bAtk(b)*mul*elMult(MONM[b.sp].el,m),big=K.every&&++c.n>=K.every;let x=1,trig=big,lv=c.h,say='',fz=0;if(big)c.n=0;/* trig、lv、say 只给场景动画用 */
if(k.thunder){k.thunder=Math.random()<k.thunder?1:0;trig=trig||!!k.thunder}
if(b.sp==='xingshou'&&big){x=K.m;say='坠星'}
if(b.sp==='huoweixie'&&big){x=K.m;say='尾刺'}
if(b.sp==='jinwu'&&C.mhp>m.hp*K.hp){x=K.m;trig=true}
if(b.sp==='yaoqin'&&C.mhp<m.hp*K.hp){x=K.m;trig=true;say='追猎'}
fxQ();const st0=C.stun;
if(b.sp==='chiyanque'&&C.burn>0){x=K.m;trig=true}
if(b.sp==='shixingchong'){const q=1-C.mhp/m.hp;x=1+K.x*q;trig=q>.5}
if(b.sp==='shanxiao'||b.sp==='fox'&&C.burn>0||b.sp==='snake'&&C.poison>0)x=K.m;
if(b.sp==='huoling'){x=1+K.x*c.h;c.h=Math.min(K.max,c.h+1)}
let r=hitMon(d*x,'yushou',k);if(b.sp==='yinhun'&&st0<=0&&C.stun>0)trig=true;
if(C.mon&&C.mhp>0){
if(b.sp==='wolf'&&Math.random()<K.p){r+=hitMon(d*K.m,'yushou',k);trig=true;say='连咬'}
if(b.sp==='bingpo'&&Math.random()<K.p){const f0=C.frozen;chillAdd(K.n1,m);trig=true;if(f0<=0&&C.frozen>0){C.frozen*=K.fz;fz=1}}/* 灵兽冻住的时间比你的水法短 */
if(b.sp==='jiao')C.mt=Math.max(0,C.mt-K.t*(m.boss?.5:1));
if(b.sp==='tianmo')C.weak=Math.min(K.max,(C.weak||0)+K.x);
if(b.sp==='bingjingdie'&&Math.random()<K.p){C.dust=K.cut;trig=true}
/* 虚空鳐裂空：撕开的裂隙让你下一次出手更重，用掉才没，几只出战也只算一只 */if(b.sp==='xukongyao'&&big&&S.beasts.find(x=>x.sp==='xukongyao'&&x.role==='fight'&&x.inj<=S.time)===b){C.rift=K.add;say='裂空'}}
if(b.sp==='chan'&&big){const h=Math.round(maxHp()*K.heal);S.hp=Math.min(maxHp(),S.hp+h);say='吐珠'}
/* 噬魂鸦几只出战也只算一只回灵 */if(b.sp==='hunya'&&S.beasts.find(x=>x.sp==='hunya'&&x.role==='fight'&&x.inj<=S.time)===b)S.mp=Math.min(maxMp(),S.mp+maxMp()*K.mp);
if(b.sp==='haishou'&&big){const mx=maxHp();C.sh=Math.max(C.sh||0,Math.min(mx*K.cap,(C.sh||0)+mx*K.sh));say='玄甲'}
fxBy(`${bName(b)}${K.n?' · '+K.n:''}`);ylqPt(b.sp,1);if(!gains)FX.push({k:'beast',v:r,u:b.u,sp:b.sp,tier:b.tier,trig,lv,fz,t:say})}
/* 灵兽挨打 d：石肤减半；炉心熄一层；骨刺弹回所受伤害再补上自身攻击 */
function bHurt(b,m,d){const K=bSk(b);let back=0;if(b.sp==='shixie')d=Math.max(1,Math.round(d*(1-K.cut)));if(b.sp==='huoling'){const c=bCnt(b);c.h=Math.max(0,c.h-1)}
if(b.sp==='skel'&&C.mon&&C.mhp>0)back=hitMon((d+bAtk(b)*K.m)*elMult(MONM[b.sp].el,m),'yushou',{});
b.hp-=d;if(!gains){C.mAt=performance.now();FX.push({k:'bhurt',u:b.u,v:d,back:back&&fmt(back),down:b.hp<=0})}}
/* 石甲龟在场：你挨的每一下由它的石壳挡下一部分，几只也只算一次 */
const guiCut=()=>S.beasts.some(b=>b.sp==='shigui'&&b.role==='fight'&&b.inj<=S.time)?BSK.shigui.cut:0;
/* 雪獒护主：你气血不足一半时替你挡下一部分，几只也只算一次 */
const aoCut=()=>S.hp<maxHp()*BSK.xueao.hp&&S.beasts.some(b=>b.sp==='xueao'&&b.role==='fight'&&b.inj<=S.time)?BSK.xueao.cut:0;
/* 冰晶蝶迷粉：沾粉的妖兽下一次打中你时伤害减少，打中才散，不叠加 */
const dustCut=()=>{const c=C.dust||0;C.dust=0;return c};
/* 妖兽这一下打谁：平时三成几率打出战灵兽；有石蜥时提到四成五，多出来的都由石蜥挡 */
function bTaker(){const fb=S.beasts.filter(b=>b.role==='fight'&&b.inj<=S.time);if(!fb.length)return null;const r=Math.random(),sx=fb.filter(b=>b.sp==='shixie');
if(r<.3)return pick(fb);return sx.length&&r<BSK.shixie.p?pick(sx):null}
function addBeast(sp){if(S.beasts.length>=beastCap()){log('灵兽园已满','warn');return null}const b={u:S.uid++,sp,lv:1,xp:0,tier:0,hp:0,inj:0,role:'idle'};b.hp=bMaxHp(b);S.beasts.push(b);gotIt('b',sp);S.st.tamed++;S.meta.codex.forms[sp]=1;return b}
/* 通灵兽蛋：从斩过、可收服的妖兽里选一种，耗一张对应的御兽符认主，破壳即灵兽阶 */
function eggPick(id){if(S.beasts.length>=beastCap()){log('灵兽园已满，先腾出位置再孵化','warn');return}const L1=TAMEM().filter(m=>S.meta.codex.mons[m.id]);if(!L1.length){log('还没有斩过可收服的妖兽。','warn');return}
modal(`<h3>孵化${ITEMS[id].n}</h3><p>选一种妖兽，用一张御兽符让它认主，破壳就是灵兽阶。</p><div class="acts egg">${L1.map(m=>{const f=tameFu(m),i=f||tameNeed(m);return `<button class="btn" data-hatch="${m.id}" ${f?'':'disabled'} title="${ITEMS[i].n}：${f?'耗 1 张，现有 '+fmt(S.bank[i]):'没有'}">${sprite(m)}${m.n}${icon(ITEMS[i].ic,ITEMS[i].c)}${fmt(S.bank[i]||0)}</button>`}).join('')}</div>`)}
function eggHatch(sp){if(!has('tongling_egg')||!TAMEM().some(m=>m.id===sp))return;if(!tameFu(MONM[sp])){log(`孵化${MONM[sp].n}要一张${ITEMS[tameNeed(MONM[sp])].n}`,'warn');return}const b=addBeast(sp);if(!b)return;fuTake(MONM[sp]);add('tongling_egg',-1);b.tier=1;b.hp=bMaxHp(b);formSeen(b);log(`通灵兽蛋破壳，得灵兽「${bName(b)}」！`,'good');if(!gains)FX.push({k:'insight',t:`孵化 ${bName(b)}`});recalc();force=true}
function beastXp(b,n){if(b.lv>=bLvCap(b))return;n*=1+(S.dong.b.yanghun||0)*.05;b.xp+=n;while(b.lv<bLvCap(b)&&b.xp>=b.lv*50){b.xp-=b.lv*50;b.lv++;if(!gains)log(`${bName(b)}成长到 ${b.lv} 级`)}b.hp=Math.min(b.hp,bMaxHp(b))}
function feed(u,item){const b=S.beasts.find(x=>x.u===u);if(!b||!has(item))return;const v={linggu:10,yaorou:25,yulumi:40,chidao:70,yusuimi:120,shoudan:150,lingshoudan:400,yulingdan:700,huaxingdan:1200,xianlingdao:200,wanshoudan5:2000}[item];if(!v)return;
add(item,-1);beastXp(b,v);ylqPt(b.sp,5);gainXp('yushou',v/5);force=true}
const BTN=['凡兽','灵兽','妖兽','圣兽','神兽'],evoNeed=b=>(b.tier+1)*2;
const formSeen=b=>{for(let i=0;i<=b.tier;i++)S.meta.codex.forms[i?b.sp+':'+i:b.sp]=1};
function evoUp(b){b.tier++;b.hp=bMaxHp(b);formSeen(b);gainXp('yushou',200*b.tier);log(`${MONM[b.sp].n}进化为${BTN[b.tier]}！`,'good');if(!gains)FX.push({k:'insight',t:`${MONM[b.sp].n} · ${BTN[b.tier]}`});recalc();force=true}
function evolve(u){const b=S.beasts.find(x=>x.u===u);if(!b||b.tier>=4||b.lv<bLvCap(b))return;const n=evoNeed(b);
if(!has('shoudan',n)){log(`进化需要兽丹 ×${n}`,'warn');return}
add('shoudan',-n);evoUp(b)}
function setRole(u,role){const b=S.beasts.find(x=>x.u===u);if(!b)return;
if(role==='fight'&&S.beasts.filter(x=>x.role==='fight').length>=fightBeastCap()){log(`御兽等级只够同时带 ${fightBeastCap()} 只出战`,'warn');return}
if(role==='mount'){if(!mtCan(b)){log('灵兽需进化一次（或天生善飞）才能当坐骑','warn');return}S.beasts.forEach(x=>{if(x.role==='mount')x.role='idle'})}
if(role==='guard'&&(!hasTown()||S.beasts.filter(x=>x.role==='guard').length>=(S.meta.town?.b.shoufeng||0))){log('灵兽峰位置不够','warn');return}
b.role=role;recalc();force=true}

/* ---------- 灵兽副产物 ---------- */
const bypF=b=>.1+.9*clamp(((b.lv-1)/49+ylqLv(b.sp)/5)/2,0,1);
const bypRate=b=>BYP[b.sp]?BYP[b.sp][1]*bypF(b)*(1+(B.byp||0))*(1+(B.yld_yushou||0))*(1+(B.dbl_yushou||0)):0;
function bypTick(dt){S.beasts.forEach(b=>{const r=bypRate(b);if(r>0)b.byp=Math.min(r*BYPCAP,(b.byp||0)+r*dt/3600);else b.byp=0})}
function bypTake(u){let n=0;S.beasts.forEach(b=>{if(u!=null&&b.u!==u)return;const q=Math.floor(b.byp||0);if(q<1||!BYP[b.sp])return;if(add(BYP[b.sp][0],q)){b.byp-=q;n++;if(gains){}}});if(n)force=true;return n}
/* ---------- 妖兽对症 ---------- */
const WARM=['z_mi','z_liangyi','z_hunyuan'],WARS=['z_sha','z_wanjian','z_dutian','z_zhuxian'];
function dzOn(code){
if(code==='fuD')return !!(S.fuD&&has(S.fuD));
if(code==='zhM')return S.zc.some(z=>WARM.includes(z.id));
if(code==='zhS')return S.zc.some(z=>WARS.includes(z.id));
if(code==='hp')return !!(S.food&&has(S.food));
if(code==='kui')return S.pups.some(p=>p.fight&&p.dur>0);
if(code.startsWith('el:'))return S.beasts.some(b=>b.role==='fight'&&b.inj<=S.time&&MONM[b.sp].el===code.slice(3));
return false}
function dzHit(m){const z=DZK[m&&m.id];return !!z&&z.some(([c])=>dzOn(c))}
/* 带着的对症配件里减伤最高的一样（两样不叠加） */
function dzCut(m){const z=DZK[m&&m.id];if(!z)return 0;let r=0;z.forEach(([c])=>{if(dzOn(c))r=Math.max(r,dzW(c))});return r}
/* ---------- 傀儡 ---------- */
const PUPN=['','木傀','铁傀','玄晶傀','金身傀','神机傀'];
const PUPK={labor:'·劳作',war:'·战傀',craft:'·工匠',dan:'·丹房',qi:'·器室',hufa:'·护法'};
/* 加工类傀儡各管哪几门：丹房管炼丹制符，器室管炼器布阵；工匠傀是旧制的，四门都会 */
const PUPW={dan:['alch','fu'],qi:['forge','zhen'],craft:['alch','forge','fu','zhen']},pupWork=p=>p.kind==='labor'||!!PUPW[p.kind];
const pupName=p=>p.kind==='dz'?'宗门弟子':p.kind==='yy'?'元婴分身':p.kind==='avatar'?'身外化身':p.corpse?'炼尸傀':PUPN[p.tier]+(PUPK[p.kind]||'');
const PUPE=[0,.5,.65,.8,.95,1.1];/* 一到五阶傀儡的干活效率 */
const pupEff=p=>klMul(p)*pupEff0(p);
const pupEff0=p=>p.kind==='dz'?Math.min(1,.6+GYE[gyLv(S.meta.town)]):p.kind==='yy'?JIE[2].eff[jieT(2)||0]:p.kind==='avatar'?1:PUPE[p.tier]+(B.pupEff||0);
/* ---------- 口粮（规格 31B）----------
   低于当前境界那一段的草、木、矿投给干活的帮手（弟子、劳作傀、丹房傀、器室傀、工匠傀）当口粮：一件折「段数 × 5 秒」，
   有口粮时他们出活快 25%。干活的力气合计超过 4 份时，口粮按比例多耗。最多攒 8 小时，离线照样消耗 */
const KLMAX=28800,KLB=.25,KLSEC=5,KLPOW=4;
const klWork=p=>p.kind==='dz'||pupWork(p),klOn=p=>klWork(p)&&!!p.job&&(p.kind==='dz'||p.dur>0);
const klMul=p=>S.kl>0&&klWork(p)?1+KLB:1;
const klRate=()=>{const w=S.pups.filter(klOn).reduce((a,p)=>a+pupEff0(p),0);return w?Math.max(1,w/KLPOW):0};
const klSeg=a=>LVCAP.findIndex(c=>a.lv<=c);
const klList=()=>GATHER.flatMap(k=>ACT[k].filter(a=>klSeg(a)<S.bt).map(a=>({k,id:Object.keys(a.out)[0],s:KLSEC*(klSeg(a)+1)}))).filter(x=>has(x.id));
/* 投 n 件（0 = 投到满），最多投到储量上限 */
function klPut(id,n){const x=klList().find(y=>y.id===id);if(!x)return;const q=Math.min(S.bank[id]||0,n||1e9,Math.floor((KLMAX-(S.kl||0))/x.s));if(q<1){log('口粮已经满了');return}add(id,-q);S.kl=Math.min(KLMAX,(S.kl||0)+q*x.s);log(`投 ${ITEMS[id].n} ×${fmt(q)} 当口粮，够吃 ${tFmt(S.kl/(klRate()||1))}`,'good');force=true}
const klTick=dt=>{if(S.kl>0){S.kl=Math.max(0,S.kl-dt*klRate());if(S.kl<=0&&!gains)log('口粮吃完了，帮手出活恢复原速','warn')}};
const pupLvCap=p=>p.kind==='dz'?40:p.kind==='avatar'||p.kind==='yy'?99:[0,20,40,60,99,99][p.tier];
/* 采集代劳：本体做过一次才能派（速度与经验沿用原规则） */
const sdOk=a=>!!(S.sd&&S.sd[a.id]);
/* ---------- 帮手分工（v0.106.0 规格 19）：一类事只归一种帮手 ----------
   弟子：40 级以下采集与令符；劳作傀：只采集；工匠傀：只加工（须本体做成过）；
   丹房傀：炼丹制符；器室傀：炼器布阵；护法傀：渡劫时挡雷，用一次就碎；
   元婴分身：只练炼体、炼法、神识，不超过本体修炼等级；身外化身：只历练（斩妖、重复打秘境，见下）。 */
const YYSK=['ti','fa','shen'];
const yyCap=k=>L(k)>=L('cult');
/* 破境丹（ui.js 的 BTPILL 同一份名单） */
const isBtPill=a=>a.sk==='alch'&&!!a.out&&Object.keys(a.out).some(o=>['zhuji','jinyuan','ningying','huashen'].includes(o));
const hasMat=a=>!a.in||Object.keys(a.in).every(i=>has(i,a.in[i]));
const pupDuty=p=>({dz:'只做 40 级以下、你亲手做过的采集和令符',labor:'只做采集（你亲手做过的），等级到傀的阶位上限',craft:'只做你亲手做成过的方子',dan:'只炼丹、制符，且是你亲手做成过的方子',qi:'只炼器、布阵，且是你亲手做成过的方子',hufa:'渡劫时替你挡雷，雷威 -5%，挡完一次就碎',yy:'只修炼体、炼法、神识，不超过本体修炼等级',avatar:'替你斩妖、重复打秘境，半速，不得经验和稀有之物',war:'随你出战，不干活'})[p.kind]||'';
/* 分身：该门不耗材、能做的里等级最高的基础动作 */
const yyOk=a=>!canDo(a,1)&&!a.tool&&!a.self&&!a.stg;
function yyBase(k){return ACT[k].filter(a=>!a.in&&yyOk(a)).sort((x,y)=>y.lv-x.lv)[0]||null}
/* 三门轮修时选的动作：仓库里有料的、每秒经验最高的；都没料就做基础动作 */
function yyPick(k){return ACT[k].filter(a=>yyOk(a)&&hasMat(a)).sort((x,y)=>axp(y)/dur(y)-axp(x)/dur(x))[0]||yyBase(k)}
function yyRot(p){const ks=YYSK.filter(k=>!yyCap(k)&&ACT[k].some(yyOk)).sort((a,b)=>L(a)-L(b));
 if(!ks.length){if(p.job){p.job=null;p.prog=0;log('三门都已与本体修炼齐平，分身先歇着，本体修炼升级后自动继续','warn')}return}
 const a=yyPick(ks[0]);const id=a?a.id:null;if(id!==p.job){p.job=id;p.prog=0}}
function pupJobs(p){
if(p.kind==='war'||p.kind==='avatar'||p.kind==='hufa')return [];
const out=[];
if(p.kind==='dz'){GATHER.forEach(k=>ACT[k].forEach(a=>{if(!canDo(a,1)&&!a.tool&&!a.self&&a.lv<=40&&sdOk(a))out.push(a)}));ACT.fu.forEach(a=>{if(a.lf&&!canDo(a,1)&&a.lv<=40)out.push(a)});return out}
if(p.kind==='yy'){YYSK.forEach(k=>ACT[k].forEach(a=>{if(yyOk(a))out.push(a)}));return out}
if(p.kind==='labor'){GATHER.forEach(k=>ACT[k].forEach(a=>{if(!canDo(a,1)&&!a.self&&a.lv<=pupLvCap(p)&&sdOk(a))out.push(a)}));return out}
/* 工匠傀：方子等级到阶位上限，须本体亲手做成过；破境丹、工具、本命法宝、祭炼不做 */
(PUPW[p.kind]||[]).forEach(k=>ACT[k].forEach(a=>{if(!canDo(a,1)&&!a.tool&&!a.zbao&&!a.gin&&!isBtPill(a)&&a.lv<=pupLvCap(p)&&sdOk(a))out.push(a)}));
return out}
function setJob(u,id){if(id==='__keep')return;const p=S.pups.find(x=>x.u===u);if(!p)return;
if(p.kind==='avatar'){avSet(p,id);return}
if(p.kind==='yy'&&id==='__rot'){p.rot=1;p.rq=0;p.job=null;p.prog=0;yyRot(p);force=true;return}
if(id){const a=ALLACT[id];if(!a||!pupJobs(p).some(x=>x.id===id)){log(`${pupName(p)}${pupDuty(p)}，不能派「${a?actName(a):id}」`,'warn');return}
 if(p.kind==='yy'&&yyCap(a.sk)){log(`分身的${SK[a.sk].n}已与本体修炼齐平，先提升修炼`,'warn');return}}
if(id&&!p.job&&!['avatar','yy','dz'].includes(p.kind)&&S.pups.filter(x=>x.job&&!['avatar','yy','dz'].includes(x.kind)).length>=pupCap()){log(`傀儡房只能同时驱使 ${pupCap()} 具傀儡`,'warn');return}
if(p.kind==='yy')p.rot=0;
p.job=id||null;p.prog=0;force=true}
function setPupFight(u,on){const p=S.pups.find(x=>x.u===u);if(!p||p.kind!=='war')return;if(on&&shenUsed()+(p.corpse?15:p.tier*5)>shenCap()){log('神识不足','warn');return}p.fight=on;force=true}
const dzCap=()=>S.bt<1?0:(S.sect&&S.sect.own?3:inSect()?(S.sect.rank>=3?2:S.sect.rank>=1?1:0):0);
function syncDz(){const n=dzCap(),have=S.pups.filter(p=>p.kind==='dz');for(let i=have.length;i<n;i++)S.pups.push({u:S.uid++,kind:'dz',tier:1,corpse:0,dur:100,job:null,prog:0,fight:false});if(have.length>n){const drop=new Set(have.slice(n).map(p=>p.u));S.pups=S.pups.filter(p=>!drop.has(p.u))}}
function tickPups(dt){syncDz();avBud(dt);tickPups0(dt);klTick(dt)}
function tickPups0(dt){S.pups.forEach(p=>{
if(p.kind==='avatar'){avTick(p,dt);return}
if(p.kind==='yy'){const ja=p.job&&ALLACT[p.job];if(p.rot){if(!ja||yyCap(ja.sk))yyRot(p)}else if(ja&&yyCap(ja.sk)){p.job=null;p.prog=0;log(`分身所修${SK[ja.sk].n}已与本体齐平，转为待命`,'warn')}}
if(!p.job||p.dur<=0)return;const a0=ALLACT[p.job];if(!a0||canDo(a0,1)){p.job=null;return}
/* 分身缺料：改做该门不耗材的基础动作，不停工 */
const a=p.kind==='yy'&&!hasMat(a0)?yyBase(a0.sk):a0;if(!a){p.job=null;return}
p.prog+=dt*pupEff(p);let d=dur(a);let guard=0;
while(p.job&&p.prog>=d&&guard++<50){p.prog-=d;const fee=['avatar','yy','dz'].includes(p.kind)?0:p.tier;if(S.gold<fee){p.job=null;log(`灵石不足，${pupName(p)}停工了`,'warn');break}S.gold-=fee;if(!complete(a,p))break;if(!['avatar','yy','dz'].includes(p.kind)){p.dur=Math.max(0,p.dur-.2);if(p.dur<=0){p.job=null;log(`${pupName(p)}磨损殆尽，需要维修`,'warn')}}
 if(p.kind==='yy'){if(p.rot){yyRot(p);break}if(yyCap(a.sk)){p.job=null;p.prog=0;log(`分身所修${SK[a.sk].n}已与本体齐平，转为待命`,'warn');break}}}})}

/* ---------- 身外化身历练（规格 19）：不打实时战斗，按本体最近实测战绩半速折算 ----------
   斩妖：本体斩满 20 只且有实测（S.mrec）的普通妖兽；每只用时 = 本体实测 ÷ 0.5，只给灵石和掉落。
   秘境：本体首破后又完整通关过（S.dgc.rec）；每趟耗一张令符，用时 = 本体最近通关 ÷ 0.5。
   收益上限：全部化身合计每小时（灵石 + 掉落价值）≤ 本体斩妖实测每小时收入（S.avb）。 */
const AVSPD=.5,AVMIN=20,AVAGG=600;
const mrec=id=>(S.mrec||{})[id];
const dgRec=id=>((S.dgc||{}).rec||{})[id];
const avOn=()=>S.pups.some(p=>p.kind==='avatar'&&p.av);
const avTaken=(p,t,id)=>S.pups.some(x=>x!==p&&x.kind==='avatar'&&x.av&&x.av.t===t&&x.av.id===id);
const AVMON=()=>MAPS.flatMap(mp=>mp.mons).map(id=>MONM[id]).filter(m=>m&&m.cls&&!m.boss);
function avMonWhy(m,p){if(!m||m.boss||m.yw||!m.cls)return '首领、妖王不可派';const k=S.kills[m.id]||0;if(k<AVMIN)return `本体斩 ${k}/${AVMIN} 只`;if(!mrec(m.id))return '需亲手再打 5 只';if(avTaken(p,'m',m.id))return '已有化身在打';if(S.act&&S.act.sk==='combat'&&!S.dgRun&&S.act.id===m.id&&!(p.av&&p.av.id===m.id))return '本体正在打';return ''}
function avDgWhy(d,p){const c=S.dgc||{};if(!(c.firsts||{})[d.id])return '本体还没首破';if(((c.clears||{})[d.id]||0)<2||!dgRec(d.id))return '需亲手再通关一次';if(avTaken(p,'d',d.id))return '已有化身在打';return ''}
/* 差遣下拉用：{id,n,t,ok,why,sub} */
function avJobs(p){const o=[];AVMON().forEach(m=>{const w=avMonWhy(m,p);if(w&&(S.kills[m.id]||0)<1)return;const r=mrec(m.id);o.push({id:'m:'+m.id,t:'m',n:m.n,why:w,sub:r?`约 ${Math.round(3600/(r.s/AVSPD))} 只/时`:''})});
 DGS.forEach(d=>{if(!((S.dgc||{}).firsts||{})[d.id])return;const w=avDgWhy(d,p),r=dgRec(d.id),lf='lf'+(d.req+1);o.push({id:'d:'+d.id,t:'d',n:d.n,why:w,sub:r?`每趟 ${tFmt(r.t/AVSPD)} · ${ITEMS[lf].n} ${fmt(S.bank[lf]||0)}`:''})});return o}
function avSet(p,id){if(!id){p.av=null;force=true;return}const [t,k]=String(id).split(':');
 if(t==='m'){const m=MONM[k],w=avMonWhy(m,p);if(w){log(`身外化身不能去打${m?m.n:k}：${w}`,'warn');return}p.av={t,id:k,p:0,pf:0,n:0}}
 else if(t==='d'){const d=DGS.find(x=>x.id===k),w=d?avDgWhy(d,p):'没有这座秘境';if(w){log(`身外化身不能去${d?d.n:k}：${w}`,'warn');return}p.av={t,id:k,p:0,on:0,n:0}}
 else{log(`身外化身${pupDuty(p)}，不能派别的活`,'warn');return}
 p.job=null;force=true}
/* 本体斩妖实测收入：只在斩普通妖兽或闯秘境时累计，按一小时指数衰减；不在斩妖时停在最近的值 */
const avbS=()=>S.avb=S.avb||{v:0,t:0,bud:0};
function avFightOk(){if(!S.act||S.act.sk!=='combat')return false;if(S.dgRun)return true;const m=MONM[S.act.id];return !!m&&!!m.cls&&!m.boss&&!m.yw&&!m.cc&&!m.war&&!m.jz&&!m.qy}
function avBaseAdd(v){if(avFightOk())avbS().v+=v}
const avDropV=(id,q)=>(ITEMS[id]?ITEMS[id].v:0)*q;
function avRate(){const b=avbS();if(b.t>=60)return b.v/b.t;let r=0;AVMON().forEach(m=>{const x=mrec(m.id);if(!x)return;const v=(m.gold[0]+m.gold[1])/2+(m.drops||[]).reduce((a,[id,pp,q])=>a+avDropV(id,q)*pp,0);r=Math.max(r,v/x.s)});return r}
function avBud(dt){const b=avbS();if(avFightOk()){const k=Math.exp(-dt/3600);b.v*=k;b.t=b.t*k+dt}if(!avOn())return;{const k=Math.exp(-dt/3600);b.pv=(b.pv||0)*k;b.wv=(b.wv||0)*k;b.pt=(b.pt||0)*k+dt}const r=avRate();b.bud=Math.min(r*3600,(b.bud||0)+r*dt)}
/* 发放：先灵石后物品，超出上限的部分不发 */
function avPay(p,gold,items,what){const b=avbS(),A=S.avAgg=S.avAgg||{t0:S.time,g:0,it:{},k:0,d:0,w:0};let left=b.bud||0;
 const g=Math.min(gold,Math.floor(left));left-=g;let wd=gold-g;S.gold+=g;A.g+=g;
 GSRC='身外化身历练';const G=GN(),G0=gains;gains=null;gOff=true;const got=[];
 items.forEach(([id,q])=>{const v=avDropV(id,q);if(v>left){wd+=v;return}left-=v;add(id,q);A.it[id]=(A.it[id]||0)+q;got.push([id,q])});gains=G0;gOff=false;b.pv=(b.pv||0)+(b.bud||0)-left;b.wv=(b.wv||0)+wd;b.bud=left;
 if(G){const X=G.av=G.av||{gold:0,items:{},k:0,d:0,w:0};X.gold+=g;got.forEach(([id,q])=>X.items[id]=(X.items[id]||0)+q);X[what]++;X.w+=wd}A.w+=wd;
 A[what]++;if(S.time-A.t0>=AVAGG)avFlush()}
/* 化身所得占本体上限的比例（最近一小时，衰减口径）；有未发的部分算作已到顶 */
function avUse(){const b=avbS(),r=avRate();if(!r||!(b.pt>0))return 0;return (b.wv||0)>1?1:Math.min(1,(b.pv||0)/b.pt/r)}
function avFlush(){const A=S.avAgg;if(!A)return;if(A.k||A.d){const it=Object.entries(A.it).slice(0,6).map(([id,n])=>`${ITEMS[id].n}×${fmt(n)}`).join('、');log(`化身历练（近 ${Math.round((S.time-A.t0)/60)} 分钟）：${A.k?`斩妖 ${A.k} 只`:''}${A.k&&A.d?'、':''}${A.d?`秘境 ${A.d} 趟`:''}，得灵石 ${fmt(A.g)}${it?'、'+it:''}${A.w>0?`；超出本体收益上限未发约 ${fmt(Math.round(A.w))}`:''}`)}S.avAgg={t0:S.time,g:0,it:{},k:0,d:0,w:0}}
function avAlt(m,p){const mp=MAPS[mapOfMon(m.id)];if(!mp)return null;return [...mp.mons].reverse().map(id=>MONM[id]).find(x=>x&&!mrec(x.id)?.ph&&!avMonWhy(x,p))||null}
function avKill(m,p){const g=rnd(m.gold[0],m.gold[1]),it=[];(m.drops||[]).forEach(([id,pp,q])=>{if(Math.random()<pp*(1+(B.drop||0)))it.push([id,q])});avPay(p,g,it,'k')}
function avChest(d,r,p){const g=rnd(d.gold[0],d.gold[1])+Math.floor((r.mg||0)/2),it=[];d.loot.forEach(([id,pp,q])=>{if(Math.random()<pp*(1+(B.drop||0)*.5))it.push([id,q])});avPay(p,g,it,'d')}
function avTick(p,dt){const v=p.av;if(!v)return;let guard=0;
 if(v.t==='m'){let m=MONM[v.id],r=mrec(v.id);if(!m||!r){p.av=null;return}
  if(S.act&&S.act.sk==='combat'&&!S.dgRun&&S.act.id===m.id)return;/* 本体正在打同一只：化身暂停 */
  v.p+=dt;const T=r.s/AVSPD;
  while(v.p>=T&&guard++<50){v.p-=T;
   if(r.ph>0){v.pf=(v.pf||0)+r.ph*r.s/3600;const k=Math.floor(v.pf),f=S.food;
    if(k>0){if(!f||(S.bank[f]||0)-potC().hk<k){const alt=avAlt(m,p);log(`回复丹不够了，身外化身${alt?`改打同图的${alt.n}`:'从'+m.n+'处回来，转为待命'}`,'warn');if(alt)p.av={t:'m',id:alt.id,p:0,pf:0,n:0};else p.av=null;force=true;return}
     add(f,-k);v.pf-=k}}
   avKill(m,p);v.n++}
  return}
 const d=DGS.find(x=>x.id===v.id),r=dgRec(v.id);if(!d||!r){p.av=null;return}const lf='lf'+(d.req+1),T=r.t/AVSPD;
 v.p+=dt;
 for(;guard<50;guard++){if(!v.on){if(!has(lf)){log(`${ITEMS[lf].n}用完了，身外化身从${d.n}回来，转为待命`,'warn');p.av=null;force=true;return}add(lf,-1);v.on=1}
  if(v.p<T)break;v.p-=T;v.on=0;v.n++;avChest(d,r,p)}}

/* ---------- 灵田 ---------- */
function syncPlots(){while(S.farm.length<plotN())S.farm.push({seed:null,t:0,fert:false})}
function plant(i,seed){syncPlots();const p=S.farm[i];if(!p||p.seed||!has(seed)||L('farm')<CROPS[seed].lv)return;add(seed,-1);p.seed=seed;p.t=0;p.fert=false;force=true}
function fert(i){const p=S.farm[i];if(!p||!p.seed||p.fert||!has('yaozha'))return;add('yaozha',-1);p.fert=true;force=true}
function harvest(i){const p=S.farm[i];if(!p||!p.seed)return false;const c=CROPS[p.seed];if(p.t<farmT(c))return false;
const q=Math.round((rnd(3,6)+(B.low_farm||0))*(farmY()+(p.fert?.5:0)))*mulN(B.dbl_farm||0);add(c.out,q);if(Math.random()<.35)add(p.seed,1);gainXp('farm',c.xp);S.st.harvest++;S.pool.farm=Math.min(poolMax('farm'),(S.pool.farm||0)+1);
if(!gains)FX.push({k:'harvest',id:c.out});p.seed=null;p.t=0;p.fert=false;force=true;return true}
function harvestAll(){syncPlots();S.farm.forEach((p,i)=>{const s=p.seed;if(harvest(i)&&has(s))plant(i,s)})}

/* ---------- 战斗 ---------- */
const C={mon:null,mhp:0,msh:0,oi:0,ow:0,ol:1,pad:'',mt:0,ft:0,fuT:0,fresh:1,capS:-1,stA:0,rfA:0,bt:{},kt:0,burn:0,poison:0,dotT:0,frozen:0,stun:0,ccImm:0,sh:0,fsh:0,dmgBy:{},taken:0,resp:.5,pAt:0,mAt:0,sumT:0,lastEl:null,cyc:0,heal:0};
function elMult(el,m){if(!el||el==='魂')return 1;let x=1+(B['el_'+el]||0);if(KE[el]===m.el){x*=1.3;litKe(m,'五行克制')}else if(KE[m.el]===el){x*=.8;litKe(m,'被克制')}if(hasEl(el))x*=1+RTB*(B.elx?2:1);
const af=S.dgRun?DGS.find(d=>d.id===S.dgRun.id).afx:[];if(af.includes('huomai')){if(el==='火')x*=1.3;if(el==='水')x*=.8}return x}
function curMon(){if(S.dgRun){const d=DGS.find(x=>x.id===S.dgRun.id);const list=[...d.list];if(S.dgRun.hidden)list.splice(list.length-1,0,'__hidden');const id=list[S.dgRun.i];return id==='__hidden'?null:dgMon(id)}return MONM[S.act.id]}
/* v0.151 秘境里的妖兽另有一套气血攻击和所得（DGM），不跟野外一起变 */
const DGMC={},dgMon=id=>DGMC[id]||(DGMC[id]=DGM[id]?Object.assign({},MONM[id],{/* 秘境里的不用野外那只的准头身法 */acc:undefined,eva:undefined,hp:DGM[id][0],atk:DGM[id][1],xp:DGM[id][2],gold:DGM[id][3]}):MONM[id]);
/* 四处地方（规格 31A）：打赢上一处的第二只妖兽，下一处才开；首领守在最后一处。没有 zs 的地图不分处 */
const zOfMon=id=>{const mp=MAPS[mapOfMon(id)];if(!mp||!mp.zs)return 0;return mp.boss===id?mp.zs.length-1:Math.max(0,mp.zs.findIndex(z=>z.mons.includes(id)))};
const zKey=(mp,zi)=>{const l=mp.zs[zi-1].mons;return l[l.length-1]};
const zOpen=(mi,zi)=>{const mp=MAPS[mi];if(!mp||!mp.zs||!zi)return true;return ((S.zo||{})[mi]||0)>=zi||(S.kills[zKey(mp,zi)]||0)>0};
const mOpen=id=>{const i=mapOfMon(id);return i<0||zOpen(i,zOfMon(id))};
const mLockTxt=id=>{const mp=MAPS[mapOfMon(id)];return `打赢${MONM[zKey(mp,zOfMon(id))].n}后打开${mp.zs[zOfMon(id)].n}`};
/* 等首领时刷哪只：已开放的里头，最大一击不到吃丹线一半的最靠后一只；都太凶就刷第一只 */
const loopMon=mp=>{if(!mp.zs)return mp.mons[mp.mons.length-1];const l=mp.mons.filter(id=>mOpen(id)&&mxHit(MONM[id])<hpLine()*.5);return l[l.length-1]||mp.mons[0]};
/* 现在正在这张图上刷的寻常妖兽；没在刷、在秘境里、在打首领或在别的图，都是 null */
const farmMon=mp=>S.act&&S.act.sk==='combat'&&!S.dgRun&&mp.mons.includes(S.act.id)?S.act.id:null;
/* 斩了首领回去刷哪只：打首领之前正在刷的那只（S.bossFrom），没有或已打不了就用默认的 loopMon */
const backMon=mp=>{const id=S.bossFrom;return id&&MONM[id]&&mp.mons.includes(id)&&S.bt>=mp.req&&mOpen(id)?id:loopMon(mp)};
/* 首领不在寻常斩妖之列：本地妖兽斩满 BOSSN 只才会现身 */
const BOSSN=30;const mapKills=mp=>mp.mons.reduce((a,id)=>a+(S.kills[id]||0),0);/* 首领每次现身都要先在本地斩妖 BOSSN 只；斩了首领计数清零 */
const mpK=mp=>MAPS.indexOf(mp);
const bossC=mp=>{S.bossC=S.bossC||{};const k=mpK(mp);if(S.bossC[k]==null)S.bossC[k]=Math.min(BOSSN,mapKills(mp));return S.bossC[k]};
const bossOk=mp=>bossC(mp)>=BOSSN;
function bossKill(m){const mp=MAPS.find(x=>x.boss===m.id);if(!mp||S.dgRun)return;tsBoss(m);bossC(mp);S.bossC[mpK(mp)]=0;const nm=backMon(mp);S.bossFrom=null;S.bossLoop=mpK(mp);S.act.id=nm;if(!gains)log(`${m.n}遁去。在${mp.n}再斩 ${BOSSN} 只妖兽，它才会再现身（接着斩${MONM[nm].n}）`,'warn');force=true}
function bossCount(m){const mp=MAPS.find(x=>x.mons.includes(m.id));if(!mp||S.dgRun||!mp.boss)return;const c=bossC(mp);if(c<BOSSN)S.bossC[mpK(mp)]=c+1;if(S.bossLoop===mpK(mp)&&S.bossC[mpK(mp)]>=BOSSN&&S.act&&S.act.sk==='combat'){S.bossFrom=farmMon(mp);S.act.id=mp.boss;S.bossLoop=null;S.sbo=S.fq.on?null:mp.boss;if(!gains)log(`${MONM[mp.boss].n}再度现身！`,'good');force=true}}
/* 自动退怪的记录（M05）：正在打的是退回后的那只才算数，自己点开打就清掉 */
const fbkNow=()=>{const f=S.fbk;return f&&f.w==='丹'&&S.act&&S.act.sk==='combat'&&!S.dgRun&&S.act.id===f.to&&MONM[f.f]?f:null};
function fbkTip(f){return `${ITEMS[f.it]?ITEMS[f.it].n:'疗伤丹'}用尽（保留数之外），从${MONM[f.f].n}退回来打${MONM[f.to].n}。备好丹再点原来那只就行`}
function fight(id){/* 疗伤当中自己又点了刚打赢你的那只：算再打一次，不收手 */if(S.quit===id&&S.act&&S.act.id===id){S.quit=null;return}S.quit=null;S.fbk=S.bossLoop=S.sbo=S.sbx=null;/* 自己点了某只就一直打它；首领现身时去不去看「先打首领」（soloBoss） */if(MONM[id]&&MONM[id].yw){ywFight(id);return}if(MONM[id]&&MONM[id].cc){if(S.act&&S.act.id===id)stop();return}if(selfMarch()){log('宗主亲征中，无暇他顾','warn');return}{const m0=MONM[arguments[0]],mp0=m0&&m0.boss&&MAPS.find(x=>x.boss===m0.id);if(mp0&&!bossOk(mp0)){log(`${m0.n}尚未现身：先在${mp0.n}斩妖 ${BOSSN} 只。`,'warn');return}}if(!(S.act&&S.act.sk==='combat'))S.loot={g:0,n:0,it:{}};const m=MONM[id];if(!m)return;const mp=MAPS.find(x=>x.mons.includes(id)||x.boss===id);if(mp&&S.bt<mp.req)return;if(mp&&!mOpen(id)){log(mLockTxt(id),'warn');return}if(S.act&&S.act.sk==='combat'&&S.act.id===id&&!S.dgRun){stop();return}
S.bossFrom=mp&&mp.boss===id?farmMon(mp):null;S.act={sk:'combat',id};S.dgRun=null;resetC();force=true}
/* 令符用完：退出秘境，回到进来之前做的事 */
function dgLeave(d){const b=S.dgBack,bf=S.bossFrom,so=S.sbo;log(`${ITEMS['lf'+(d.req+1)].n}用完了，退出${d.n}${b?'，回到之前的事':''}`,'warn');stop();if(b){if(b.sk==='combat'){if(MONM[b.id])fight(b.id);if(MONM[b.id]&&MONM[b.id].boss){S.bossFrom=bf;S.sbo=so}}else start(b.id)}force=true}
function enterDg(id){gcnt('dg');if(selfMarch()){log('宗主亲征中，无暇他顾','warn');return}S.loot={g:0,n:0,it:{}};const d=DGS.find(x=>x.id===id);if(!d)return;
if(S.dgRun&&S.dgRun.id===id){stop();return}
if(S.bt<d.req){log(`需${REALMS[d.req].n}境界`,'warn');return}
if(d.sect&&(!inSect()||S.sect.rank<d.sect)&&!hasTown()){log('宗门秘境需真传弟子以上身份','warn');return}
if(d.clue&&!S.clue)return;if(d.key&&!has(d.key))return;
const lf='lf'+(d.req+1);if(!has(lf)){log(`${d.n}要一张${ITEMS[lf].n}才能进入（制符页可以做）`,'warn');return}
if(d.seal){if(has('z_pojin'))add('z_pojin',-1);else if(has('fu_pojin'))add('fu_pojin',-1);else{log(`${d.n}有禁制，需要破禁阵盘或破禁符`,'warn');return}}
add(lf,-1);const prev=S.dgRun?S.dgBack:(S.act?{sk:S.act.sk,id:S.act.id}:null);
S.act={sk:'combat',id:d.list[0]};S.dgBack=prev;S.dgRun={id,i:0,hidden:L('shen')>=d.hidden?.shen,t0:S.time,mg:0};resetC();if(S.dgRun.hidden)log(`神识扫过，你察觉到${d.n}中一处隐藏关卡……`,'good');force=true}
let HITCAT='',HITSP=null,HITBS=0;
/* ---------- 基础战法 ---------- */
/* 出手用时：放完这一招要等多久才轮到下一招。原来缩短冷却的加成都改成缩短它 */const spT=sid=>{const sp=SPLM[sid],lv=splLv(sid),wu=sp.k==='wu',cdx=(S.dgRun&&DGS.find(d=>d.id===S.dgRun.id).afx.includes('luan')?1.5:1)*(1-(B.cdr||0));return sp.cd/ORD.d*(1-mkv(wu?sp.men:sp.el,'cd'))*(wu?1:cdx)*(lv>=3?.9:1)*(!wu&&faIdx()>=4?.9:1)*(sp.dodge?1-(B.mvcd||0):1)};
const bsLine=root=>{const o=[];let id=root;while(id){o.push(id);id=SPLM[id]&&SPLM[id].evo}return o};
const elAffT=e=>ELAFF.filter(x=>((S.st.elKills||{})[e]||0)>=x).length;
const houP=id=>{let p=0;try{p=HOUTZ[id].p(S)}catch(e){}return Math.min(1,p*((S.meta.bodyHad||[]).includes(id)?2:1)/(1-.15*((S.meta.perks||{}).xingti||0)))};/* 前世炼成过的体质，事迹减半 */
function bodyCheck(){S.bodies=S.bodies||[];const g=gwS();g.tzN=g.tzN||{};for(const id in HOUTZ){if(S.bodies.includes(id)||id===S.body||g.tzN[id])continue;if(houP(id)>=1){g.tzN[id]=1;log(`「${TIZHIM[id].n}」的事迹已做满。金丹起备齐材料，可在「根骨灵根」页炼成。`,'good')}}}
const mutOld=e=>!!(S.gw&&S.gw.old&&S.gw.old.mut&&S.gw.old.mut[e]),mutB=e=>mutOld(e)?MUT[e].b:MUTB2[e].b,mutD=e=>mutOld(e)?MUT[e].d:MUTB2[e].d;
const tzOld=id=>!!(S.gw&&S.gw.old&&S.gw.old.body&&S.gw.old.body[id])||!TZB2[id],tzB=id=>tzOld(id)?TIZHIM[id].b:TZB2[id].b,tzD=id=>tzOld(id)?TIZHIM[id].d:TZB2[id].d;
const body2On=()=>S.body2&&S.body2!==S.body&&(S.bodies||[]).includes(S.body2)&&TIZHIM[S.body2]?S.body2:null;
function bossBreak(why){const b=C.bm;if(!b||!b.cast)return;b.cast=null;b.t=0;C.stun=Math.max(C.stun||0,1);S.st.interrupt=(S.st.interrupt||0)+1;ft('打断！'+(why||''),'#ffe07a');if(!gains)log(`打断了${C.mon.n}的蓄力`,'')}
/* 首领机制：返回 true 表示正在蓄力，本帧不普通出手 */
function bossTick(m,dt){const M=BOSSM[m.id];if(!M||!C.bm)return false;const b=C.bm,r=C.mhp/m.hp;b.t+=dt;
if(M.armor&&b.t>=M.armor){b.t=0;if(b.ar<5){b.ar++;ft('白骨甲 ×'+b.ar,'#d8c8a8')}}
if(M.shell){if(b.sh>0){b.sh-=dt;const hr=m.hp*.01*dt*((C.poison||0)>=5?.5:1);C.mhp=Math.min(m.hp,C.mhp+hr)}else if(b.t>=(b.ns?M.shell:M.shf)){b.t=0;b.ns++;b.sh=4;ft('缩进玄甲','#7ff0d0')}}
if(M.p2&&b.ph===1&&r<=M.p2){b.ph=2;ft('魔影现身','#c890ff');if(!gains)log(`${m.n}召出魔影助战`,'warn')}
if(M.p3&&b.ph===2&&r<=M.p3){b.ph=3;b.t=0;ft('天魔解体','#ff6a3a');if(!gains)log(`${m.n}天魔解体，开始蓄力天魔焰！`,'warn')}
if(b.ph>=2&&M.p2){C.sumT=(C.sumT||0)+dt;if(C.sumT>=6){C.sumT=0;monHit(m,.5,'魔影')}}
if(M.cn&&(!M.p3||b.ph>=3)){if(b.cast){b.cast.t+=dt;if(b.cast.t>=M.cast){b.cast=null;b.t=0;monHit(m,M.mult,M.cn);if(M.burn){fxQ();C.pburn=3;fxBy(M.cn)}}return !!b.cast||true}
if(b.t>=(b.nc?M.every:M.first)&&C.frozen<=0&&C.stun<=0){b.nc++;b.cast={t:0,d:0};ft('蓄力：'+M.cn,'#ff8a8a');return true}}
return false}
const bsLv=id=>{const x=(S.bsm||{})[id]||0;let l=0;while(l<9&&x>=BSXP[l+1])l++;return l};
/* 妖兽出手条推进速度：寒气减速、首领狂暴加速（界面插值也用它） */const monRate=m=>Math.max(.25,1-wk('chill')*(C.chill||0))*Math.max(.25,1-wk('shiheng')*wsOf('腿'))*(BOSSM[m.id]&&BOSSM[m.id].enrage&&C.mhp/m.hp<=BOSSM[m.id].enrage?1.3:1)*(C.thaw>0?1-WUK.thaw:1);/* 水五件：解冻后出手慢一会儿 */
/* 妖兽被控住（倒地、冰封、震魂）：出手条与蓄力条都停在原处；界面补帧用 monStep，和 combat 里的结算同一套 */
const monHeld=()=>C.down>0||C.frozen>0||C.stun>0;
const monStep=m=>monHeld()||(C.bm&&C.bm.cast)?0:monRate(m);
const bsIv=b=>b.iv*ORD.bs*(bsLv(b.id)>=3?.95:1);
const zyPay=x=>x.zy*ORD.zy*(splLv(x.id)>=6?.75:1)*(1-mkv(x.men,'cost'));
function bsGain(b){S.bsm=S.bsm||{};const l0=bsLv(b.id);S.bsm[b.id]=(S.bsm[b.id]||0)+mstM();const l=bsLv(b.id);if(l>l0){if(!gains&&l<9)log(`「${b.n}」熟练度到${LAYERN[l]}`,'');if(l>=9&&b.evo&&!S.bsl.includes(b.evo)){const a=BSM[b.evo];S.bsl.push(a.id);gotIt('bs',a.id,{w:`「${b.n}」九层圆满进阶`});if(S.bs===b.id)S.bs=a.id;if(S.bs2===b.id&&!bsCost(a)&&!a.hpc)S.bs2=a.id;log(`基础战法「${b.n}」九层圆满，进阶为「${a.n}」！${a.d}`,'good');force=true;if(!gains)FX.push({k:'insight',t:insT()})}}}
const bsHas=id=>id==='pugong'||(S.bsl||[]).includes(id);
function bsCheck(){S.bsl=S.bsl||['pugong'];const st=S.st,ok={jifeng:()=>(st.swingW||0)>=300,pojunj:()=>(st.swingW||0)>=1000&&L('ti')>=25,cangfeng:()=>(inSect()&&S.sect.id==='tj')||(st.jyz||0)>=50,b_yujian:()=>L('shen')>=30,hanshan:()=>L('ti')>=20,lingdan:()=>L('fa')>=15,b_leiji:()=>S.spl.includes('zhangxin')};
for(const b of BASIC){if(S.bsl.includes(b.id)||b.adv)continue;let g=ok[b.id]?ok[b.id]():false;if(b.line){const ln=bsLine(b.line);if(ln.slice(1).some(x=>S.spl.includes(x))||(S.spl.includes(b.line)&&splLv(b.line)>=3))g=true}
if(g){S.bsl.push(b.id);gotIt('bs',b.id,{w:'修行中领悟'});log(`领悟基础战法「${b.n}」：${b.d}。可在招式配置里换上`,'good');force=true}}}
const bsOk=b=>!!b&&bsHas(b.id)&&(!b.wq||armed())&&mvOpen(b);
/* 选中的那一种；用不了（换了兵器、灵根根骨）就打普通攻击 */
const bsBase=()=>bsHas('guiyuan')?BSM.guiyuan:BSM.pugong,curBs=()=>{const b=BSM[S.bs];return bsOk(b)?b:bsBase()};
/* 灵力或战意不够时打哪一招：就是选中的战法。法术类战法不攒战意，等战意时换普通攻击，不然永远攒不够 */
const padBs=w=>{const b=curBs();return w==='zy'&&b.ty==='fa'?bsBase():b};
const bsBon=b=>{const w=eqG('weapon');return 1+wBsb(w)[b.id]||0};
/* 三路境界系数：法术 / 空手武技 / 持兵器武技各自的底数（取代通用 rm） */
const rmP=(fa,key)=>{const i=Math.min(4,Math.max(0,S.bt));const r=key&&RMK9[key];const v=r?r[i]:RMK[fa?'fa':armed()?'jian':'quan'][i];return v*duF()};
/* 体法同修的底子（v0.176，规格 33）：没有「算不算兼修」的判定，也不看两门差几级。顺序里另一路占的出手时间越多，系数越往标定值靠：
   只排一路时是 1，两路时间对半时取满（RMKE 按系 × RMKD 按门 × LIAN.duF、duW 按排了几系几门）。标定目标见 BALANCE.md */
const duMix=()=>{const l=lianOf();return Math.min(1,2*Math.min(l.tf,l.tw)/((l.tf+l.tw)||1))};
const duF=()=>{const m=duMix();if(!m)return 1;const i=lianBt(),E=lianEls(),W=wuMens(),av=(l,T)=>l.length?l.reduce((a,k)=>a+T[k][i],0)/l.length:1;return 1+(av(E,RMKE)*av(W,RMKD)*(E.length>1?LIAN.duF[E.length-2][i]:1)*(W.length>1?LIAN.duW[W.length-2][i]:1)-1)*m};
/* v0.113 九路境界系数：法术按系、武技按门；不入系的走通用行 */
/* 根骨：武技的门在根骨里，伤害 +15% */
const guHas=m=>(S.gu||[]).includes(m);
const menOf=x=>!x||!x.men?'':x.men==='auto'?(armed()?'剑':'拳'):x.men;
const guMen=m=>m&&guHas(m)?1+GUB+GROW.per*((S.guP||{})[m]||0):1;/* 同门 +15%，淬骨每次再 +5% */
const guMul=x=>guMen(menOf(x))*(1+(B.wuElDmg||0)+(B['men_'+menOf(x)]||0));
const wuP=()=>1+(B.melee||0)+aff('atkp')+gSum('wsp');
/* 专精（v0.112 法术同系共鸣与武技同门专精合并）、五门状态；体法合一：炼体炼法取低者，每十级全部伤害 +2% */
const tfHe=()=>Math.floor(Math.min(L('ti'),L('fa'))/10)*WUK.tfh*(ts('ts_liangyip')?1+tv('ts_liangyip'):1);
let HITMEN='',WUEXTRA=0;
/* v0.113 灵根圆满、根骨圆满：本路招牌各项数值 ×(1+sg_路) */const SGK={burnK:'火',det:'火',chill:'水',poisK:'木',dushi:'木',shK:'土',shMax:'土',tuRf:'土',comboP:'金',zhen:'拳',beng:'拳',pojia:'掌',shiheng:'腿',down:'腿',jyzK:'剑',jianhen:'剑'};const wk=k=>WUK[k]*(1+(B['sg_'+SGK[k]]||0)+tsSg(SGK[k]));
const wsOf=m=>(C.ws||{})[m]||0;
const wuPow=()=>(10+wAtk()*2+fistAtk()*(armed()?1:2))*(1+L('ti')*.03)*rmP(false)*wuP();
function wuStack(men,m,d,crit){C.ws=C.ws||{拳:0,掌:0,腿:0,剑:0};(C.wm=C.wm||{})[men]=C.ft||0;const W=C.ws,n=1+WUEXTRA+deepN(men),mx=stCap(men);
 if(men==='拳'){W.拳=Math.min(mx,W.拳+n+mkX1('拳'));if(W.拳>=stFull('拳',WUK.beng0,C.bjN)){C.bjN=(C.bjN||0)+1;const e=Math.round(d*(wk('beng')+(B.bengUp||0))*(1+mkv('拳','cap')));W.拳=r5('拳')?2:0;mkHeal('拳');C.mhp-=e;C.fd['崩解']=(C.fd['崩解']||0)+e;S.st.beng=(S.st.beng||0)+1;ft('崩解 '+fmt(e),'#e8b06a')}}
 else if(men==='掌'){mkHeal('掌');W.掌=Math.min(mx,W.掌+n+mkX1('掌')+(W.掌?0:WUK.pojia0))}
 else if(men==='腿'){W.腿=Math.min(mx,W.腿+n*WUK.tuiN);/* v0.113 抗性期间失衡照叠，满层等抗性过了再倒地 */if(W.腿>=mx&&(C.downImm||0)<=0&&wk('down')){{W.腿=0;C.down=(wk('down')+(B.downT||0)+mkv('腿','cap')+(C.tdN?0:mkv('腿','pre')))*(m.boss?WUK.ccBoss:1);C.tdN=1;C.downImm=WUK.downImm*(1-mkv('腿','rate'))+C.down;mkHeal('腿');S.st.down=(S.st.down||0)+1;if(C.bm&&C.bm.cast)bossBreak('（倒地）');ft('倒地','#e8c56a')}}}
 else if(men==='剑'){W.剑=Math.min(mx,W.剑+n)}}
const bsMul=b=>b.mul*(b.ty==='fa'?ORD.bsF[Math.min(4,S.bt)]:1);
function bsAvg(b){const w=eqG('weapon');let A;
if(b.ty==='fa')A=(16+L('fa')*1.8)*(1+L('fa')*.03)*rmP(true,b.el)*(1+(B.spell||0)+gSum('sp')+swordSp());
else{A=(b.fist?10+L('ti')+wAtk():10+wAtk()*2)*(1+L('ti')*.03)*rmP(false,menOf(b))*wuP()*guMul(b);if(b.fist)A*=(1+L('ti')*.005)*(w?1:1.3);if(b.shen)A*=1+L('shen')*.005}
const bb=wBsb(w);return A*bsMul(b)*(1+.03*bsLv(b.id))*(1+(bb[b.id]||bb[b.adv]||0))}
function jyCheck(){if(C.jy>=20&&C.mon&&C.mhp>0&&wk('jyzK')){C.jy=0;S.st.jyz=(S.st.jyz||0)+1;HITCAT='剑意斩';const jh=wsOf('剑');if(C.ws)C.ws.剑=r5('剑')?2:0;mkHeal('剑');const e=hitMon((1+mkv('剑','cap'))*(180+wAtk()*3)*(1+L('ti')*.03)*rmP(false,'剑')*wuP()*2*(guHas('剑')?1+GUB:1)*(1+wk('jianhen')*jh)*wk('jyzK'),'ti',{pierce:.3,crit:.2});HITCAT='';ft('剑意斩 '+fmt(e),'#e8f6ff')}}
/* 命中：命中率 = 攻方准头 ÷（攻方准头 + 守方身法），结算与界面显示共用（v0.146.0；v0.187.0 把系数折进显示的数）。你的准头 hitAcc、身法 myEva，妖兽的准头 foeAcc、身法 foeEva；EVK 是身法点数折成身法的系数；基础武技最低 10%，其余最低 15% */
const hitAcc=fa=>fa?L('fa')*2+L('shen')+S.bt*10+20:L('cult')+L('ti')+wAtk()*1.5+S.bt*10+10;
/* v0.190 妖兽自己的准头 acc、身法 eva（规格 47，先只填炼气九只）；没填的照旧按攻击、防御折算 */const foeAcc=m=>m.acc??m.atk+10,foeEva=m=>m.eva??m.def*.7;
const hitCh=(m,fa,el,lo=.15)=>{const a=hitAcc(fa);return clamp(a/(a+foeEva(m))+(KE[el]===m.el?.1:0),lo,.95)};
const EVK=.8,evaPt=()=>L('cult')+aDef()*1.5+S.bt*10+(B.eva||0)+10,myEva=()=>evaPt()*EVK,dodgeR=()=>Math.max(.4,1-gSum('dodge')-(B.dodge||0));
const monCh=m=>clamp(foeAcc(m)/(foeAcc(m)+myEva()),.1,.95)*(C.dodgeT>0?.35:1)*dodgeR()*(1-tsEva());
/* 战法自己不上状态：不叠灼烧、寒气、中毒、震伤这些，不凝护盾；兵器和功法附带的照旧 */
function doBasic(b,m){bsGain(b);const fa=b.ty==='fa',w=eqG('weapon');if(fa)S.st.faUse=1;
const ch=hitCh(m,fa,fa?b.el:'',fa?.15:.1);
const el=fa?b.el:wEl(),A=bsAvg(b);
const k=fa?{}:meleeKw();if(fa)for(const x of ['burn','freeze','thunder','stun','poison'])if(B['kw_'+x])k[x]=(k[x]||0)+B['kw_'+x];
fxQ();let tot=0,nh=0;C.wc=0;HITCAT=b.n;HITMEN=fa?'':menOf(b);HITBS=1;const l6=bsLv(b.id)>=6?1.25:1;HITSP=fa?{k:'fa',el:b.el}:b.heavy?{k:'wu'}:null;
const one=()=>{if(Math.random()<ch){const d=A*(.6+.8*Math.random())*(fa?elMult(el,m):1);tot+=hitMon(d,fa?'fa':'ti',k);nh++}};
for(let h=0;h<(b.hits||1);h++)one();{const cb=((k.combo||0)*wk('comboP')+(fa?0:aff('combo')))*comboRamp();let n=0;while(n<2&&nh&&Math.random()<cb){one();n++}}
HITBS=0;HITSP=null;HITCAT='';HITMEN='';
if(tot>0&&!fa)C.zy=Math.min(zyMax(),(C.zy||0)+(10+bodyIdx()*2)*b.iv/2.4*ORD.zyg*(b.zym||1)*l6*tsZy());/* v0.112 法术不再攒战意 */
if(armed()&&!fa){S.st.swingW=(S.st.swingW||0)+1;if(tot>0&&b.jy){C.jy=(C.jy||0)+b.jy*l6*(C.wc?2:1)*(1+mkv('剑','rate'));jyCheck()}}
C.lastEl=el||C.lastEl;fxBy(b.n);
if(!gains)FX.push({k:'spell',v:tot,n:b.n,el,id:b.id,wu:!fa,crit:C.wc,bs:1,miss:tot<=0})}

const ft=(v,c)=>{if(!gains)FX.push({k:'txt',who:'m',v,c})};
/* 状态来源（v0.129.8）：出招前 fxQ 记下各状态，出招后 fxBy(招名) 把变多的记到这一招名下。只供悬停说明用，不影响数值、不进存档；离线结算不记 */
const FXG={mburn:()=>C.burn,mpoison:()=>C.poison,mshock:()=>C.shock,mchill:()=>C.chill,mfrozen:()=>C.frozen,mstun:()=>C.stun,mdown:()=>C.down,mzhen:()=>wsOf('拳'),mpojia:()=>wsOf('掌'),mshiheng:()=>wsOf('腿'),mjianhen:()=>wsOf('剑'),mweak:()=>C.weak,psh:()=>C.sh+C.fsh,pjy:()=>C.jy,pstep:()=>C.dodgeT,ppburn:()=>C.pburn,ppfz:()=>C.pfz};
let FXV=null;
function fxQ(){if(gains)return;const s=C.src=C.src||{};FXV={};for(const k in FXG){const v=FXG[k]()||0;FXV[k]=v;if(v<=0)delete s[k]}}
function fxBy(n){if(gains||!FXV)return;for(const k in FXG){const v=FXG[k]()||0;if(v>FXV[k]+1e-9){const s=C.src[k]=C.src[k]||{n:[]};s.n=[n,...s.n.filter(x=>x!==n)].slice(0,3);s.d=v}FXV[k]=v}}
function resetC(){Object.assign(C,{ts:tsNew(),lastFa:'',ks:0,gx:0,ln:lianNew(),zhu:null,fast:null,tuLast:0,ws:{拳:0,掌:0,腿:0,剑:0},down:0,downImm:0,jieshi:0,lastMen:null,wuT:{},yqCd:0,zyB:0,zyBurst:false,fd:{},ft:0,fuT:0,fresh:1,capS:-1,stA:0,rfA:0,zy:0,dodgeT:0,mon:null,mhp:0,msh:0,oi:0,ow:0,ol:1,pad:'',mt:0,bt:{},kt:0,burn:0,poison:0,dotT:0,frozen:0,stun:0,ccImm:0,dmgBy:{},taken:0,resp:.5,sumT:0,heal:0,fl:0,fw:0,flId:null})}
/* 法宝威压：高阶妖兽与首领有护体罡气、凶威，法宝阶位不够就破不开、扛不住 */
const monTier=m=>{if(!m||m.war||m.jz)return 0;if(m.yw)return m.ywMap+1;if(m.cc)return m.ccT+1;const i=MAPS.findIndex(x=>x.mons.includes(m.id)||x.boss===m.id);if(i<0)return 0;return m.boss?i+1:Math.max(0,i-1)};
const gTier=sl=>{const g=eqG(sl);if(sl==='weapon'&&!(g&&(armed()||FA5.includes(wT()))))return Math.max(g?gT(g):0,bodyIdx());return g?gT(g):0};/* 空手（含拳套掌套胫甲）：阶位取兵器阶位与肉身重数较高者 *//* 空手：肉身即兵器，阶位 = 肉身重数 */
function gearPen(m){const t=monTier(m),dw=Math.max(0,t-gTier('weapon')),da=Math.max(0,t-gTier('armor')),bo=m&&m.boss;return {dw,da,out:dw?Math.pow(bo?.7:.75,dw):1,inn:1+da*(bo?.5:.25)}}
function hitMon(d,src,kw){if(src==='fa'&&HITCAT!=='反震')C.faT=S.time;
const m=C.mon;if(!m||d<=0)return 0;d*=gearPen(m).out;if(C.rift&&(src==='ti'||src==='fa')&&HITCAT!=='反震'){d*=1+C.rift;C.rift=0}
kw={...(kw||{})};
const pc=Math.min(1,(kw.pierce||0)+(HITMEN==='掌'?WUK.zhangPc:0));/* v0.113 破防归掌：掌门武技击碎骨甲、穿透护体 */
if(C.bm){if(C.bm.ar){d*=1-.1*C.bm.ar;if(pc&&Math.random()<Math.min(1,pc+.2)){C.bm.ar--;ft('骨甲碎','#d8c8a8')}}if(C.bm.sh>0)d*=.3}
/* 联动 · 碎冰：武技打在冰封的敌人身上，冰碎重创 */
if(C.frozen>0&&!C.sui&&HITSP&&HITSP.k==='fa'&&HITSP.el==='水'&&WUK.sui){d*=WUK.sui;/* v0.113 碎冰只归水法，每次冰封碎一次，不打断冰封 */S.st.suibing=(S.st.suibing||0)+1;C.sui=1;ft('碎冰','#bfe8ff')}
/* 联动 · 毒蚀：木系法术每层毒 +6% */
if(HITSP&&HITSP.el==='木'&&C.poison)d*=1+wk('dushi')*C.poison;
/* 联动 · 引爆：高阶火法引爆全部灼烧，每层 +40% */
if(HITSP&&HITSP.det&&C.burn){d*=(1+wk('det')*C.burn)*(1+mkv('火','cap'));ft('引爆×'+C.burn,'#ff8a3a');C.burn=r5('火')?Math.floor(C.burn/2):0;mkHeal('火');S.st.det=(S.st.det||0)+1}
if(Math.random()<(kw.crit||0)+(B.crit||0)+(C.shock||0)*.04+aff('crit')+gSum('crit')+(HITMEN&&ts('ts_guanxi')&&pozN()>=2?tv('ts_guanxi'):0)){d*=1.8+(B.critDmg||0)+(kw.ke&&ts('ts_nike')?tv('ts_nike'):0);C.crits=(C.crits||0)+1;C.wc=1;kw.__c=1}else if(kw.ke){d*=1+LIAN.keCr+(ts('ts_nike')?tv('ts_nike'):0);C.crits=(C.crits||0)+1;C.wc=1;kw.__c=1}
{const W=C.ws||{};if(HITMEN)d*=(1+pozM(pozN()))*wuF();if(HITMEN&&W.拳)d*=1+wk('zhen')*W.拳;if(W.掌&&src==='ti')d*=1+wk('pojia')*W.掌}/* v0.112 破甲只对武技 */
d*=(1+tfHe())*(1+tsAll());d*=1+(B.dmg||0)+(m.pile?0:m.boss?(B.bossDmg||0):(B.mobDmg||0))+resB(m).dmg;
const th=kw.thunder||0;if(th&&Math.random()<th){{const cap=5+(B.shockCap||0);if((C.shock||0)===cap-1)S.st.shock5=(S.st.shock5||0)+1;C.shock=Math.min(cap,(C.shock||0)+1)}let e=d*.4*(C.frozen>0?2:1);if(S.dgRun&&DGS.find(x=>x.id===S.dgRun.id).afx.includes('leiyu'))e*=1.5;d+=e}
d=Math.round(d);
if(kw.pierce)d=Math.round(d*(1+.25*kw.pierce));if(C.msh>0){const sh=d*(1-pc*.7),a=Math.min(C.msh,sh);C.msh-=a;d-=Math.round(a)}
if(C.yw){const r=ywHit(d,src);if(r<0)return -r-1;d=r}
if(C.bm&&C.bm.cast){C.bm.cast.d+=d;if(C.bm.cast.d>=m.hp*.06)bossBreak()}C.mhp-=d;if(HITMEN==='掌')C.zh=1;if(HITMEN&&!HITBS){if(d>0)wuStack(HITMEN,m,d,kw.__c);else(C.wm=C.wm||{})[HITMEN]=C.ft||0/* 打在护盾上也算这一门打中 */}C.dmgBy[src]=(C.dmgBy[src]||0)+d+1;{const cat=HITCAT||({ti:'普攻',fa:'法术',shen:'法术',fu:'符箓',yushou:'灵兽',kui:'战傀'})[src]||'其他';C.fd[cat]=(C.fd[cat]||0)+d;const MS=S.meta.st;if(d>MS.maxHit)MS.maxHit=Math.round(d);MS.dmg+=d}
if(kw.burn&&wk('burnK')&&Math.random()<Math.min(1,kw.burn)){{const bc=stCap('火');C.burn=Math.min(bc,C.burn+Math.max(1,Math.floor(kw.burn))+deepN('火')+mkX1('火')+(C.burnN?0:WUK.burn0));C.burnN=1;if(C.burn>=bc){const e=mDir(Math.round(meleeMax()*.3*bc*4*wk('burnK')));C.mhp-=e*(1+mkv('火','cap'));C.burn=r5('火')?Math.floor(bc/2):0;mkHeal('火');if(!gains)FX.push({k:'txt',who:'m',v:'灼爆 '+e,c:'#ff8a3a'})}}}
if(kw.poison&&wk('poisK')&&Math.random()<Math.min(1,kw.poison)){const pc=stCap('木');if(C.poison===pc-1)S.st.pois10=(S.st.pois10||0)+1;if(C.poison>=pc)mkHeal('木');C.poison=Math.min(pc,C.poison+1+deepN('木')+mkX1('木'))}
const fz=(kw.freeze||0)+(S.dgRun&&DGS.find(x=>x.id===S.dgRun.id).afx.includes('hantan')?.1:0);
if(C.bm&&C.bm.cast&&kw.stun&&Math.random()<kw.stun)bossBreak('（控制）');const ccOk=C.frozen<=0&&C.stun<=0&&(C.ccImm||0)<=0,ccM=m.boss?.5:1;if(fz)chillAdd(WUK.chillN,m);/* v0.113 水法命中叠一层寒气 */else if(ccOk&&kw.stun&&Math.random()<kw.stun){C.stun=1*ccM;C.ccN=(C.ccN||0)+1}
if(C.yw&&HITSP&&HITSP.k==='fa'&&ywFaSt())C.yw.fa=1;
/* 吸血：总比例最多 25%，单次最多回 4% 气血，打首领减半；吸血回复与妖兽反震各自每秒合计不超过气血上限 0.5%，超出作废 */capTick();const st=Math.min(.25,(kw.steal||0)+(src==='ti'?aff('steal')+(B.stealWu||0):0)+(B.steal||0))*(m.boss?.5:1);if(st){const mx=maxHp(),h=Math.min(d*st,mx*.04,Math.max(0,mx*.005-C.stA));if(h>0){const g=Math.min(h,Math.max(0,mx-S.hp)),ov=h-g;S.hp+=g;let sg=0;/* 联动 · 血盾：满血时吸来的血一半凝成护盾 */if(ov>0){const s0=C.sh||0;C.sh=Math.min(mx*.15,s0+ov*.5);sg=Math.max(0,C.sh-s0)}C.stA+=g+sg}}
{const rf=(m.kw||{}).reflect;if(rf&&d>0){const e=Math.min(maxHp()*.03,d*rf*.3,Math.max(0,maxHp()*.005-C.rfA));if(e>0){C.rfA+=e;S.hp=Math.max(1,S.hp-e);C.taken+=e}}}
return d}
/* 土：命中凝护体罡气（气血上限 shK，上限 shMax，圆满再 +5%） *//* v0.113 水系招牌：寒气每层让妖兽慢一点，满五层、抗性已过就冰封；寒气满了先留着 *//* v0.113 起手：金系连击开战后几秒内逐渐打满；水系每场第一次冰封只要 WUK.chill0 层寒气 */const jinMax=()=>(r5('金')?3:2)+deepC('金'),comboRamp=()=>WUK.comboRamp&&!mkv('金','pre')?Math.min(1,(C.ft||0)/WUK.comboRamp):1;
function chillAdd(n,m){C.chill=Math.min(stCap('水'),(C.chill||0)+n+deepN('水')+mkX1('水'));if(C.chill>=stFull('水',WUK.chill0,C.frN)&&C.frozen<=0&&C.stun<=0&&(C.ccImm||0)<=0&&wk('frz')){if(C.bm&&C.bm.cast)bossBreak('（冰封）');C.frozen=(WUK.frz+(B.frzT||0)+mkv('水','cap'))*(m.boss?WUK.ccBoss:1);C.sui=0;mkHeal('水');C.ccN=(C.ccN||0)+1;ft('冰封','#bfe8ff');C.chill=0}}
function tuShield(){const mx=maxHp();C.sh=Math.max(C.sh||0,Math.min(mx*(wk('shMax')+deepC('土')*wk('shK')+(B.shCap||0)+mkv('土','cap')),(C.sh||0)+mx*wk('shK')*(1+deepN('土'))*(1+mkv('土','rate'))));mkHeal('土')}
/* 吸血、反震按秒记账 */function capTick(){const s=Math.floor(S.time);if(C.capS!==s){C.capS=s;C.stA=0;C.rfA=0}}
function meleeKw(){const k={burn:aff('burn'),freeze:aff('freeze'),thunder:aff('thunder'),crit:aff('crit'),steal:0};
for(const x of ['burn','freeze','thunder','stun','combo','pierce','poison'])if(B['kw_'+x])k[x]=(k[x]||0)+B['kw_'+x];for(const x of ['burn','freeze','thunder','poison'])if(B['wkw_'+x])k[x]=(k[x]||0)+B['wkw_'+x];
const w=eqG('weapon');if(w&&GEAR[w.b].kw)Object.assign(k,GEAR[w.b].kw);return k}
/* v0.122.3 两只妖兽之间空 1.2 秒，好让旧的倒完、新的浮现。最后半秒之前，出手计时、冷却、灵力照走，所以刷怪总体不变慢 */
function gapTick(dt){const mpx=maxMp();S.mp=Math.min(mpx,S.mp+dt*mpRegen(true));
C.ow=Math.max(0,C.ow-dt);if(rwKingOn())C.wj=(C.wj||0)+dt;
S.beasts.forEach(b=>{if(b.role==='fight'&&b.inj<=S.time)C.bt[b.u]=(C.bt[b.u]||0)+dt});if(S.pups.some(p=>p.fight))C.kt+=dt;if(S.fuA&&has(S.fuA))C.fuT=(C.fuT||0)+dt}
const ELKW={火:{burn:1},水:{freeze:.2},木:{poison:1},金:{combo:.2}};/* v0.113 土、魂不再附带眩晕，金由雷击改为连击 */
/* 轮到哪一招就放哪一招，返回它的出手用时。放不起就打一下基础战法，顺序停在原处；一招没排就一直打它 */
function ordGo(m){const l=ordOn(),n=l.length,pad=w=>{const b=padBs(w);C.pad=w;C.bsCur=b.id;doBasic(b,m);return bsIv(b)};
for(let k=0;k<n;k++){const i=(C.oi+k)%n,e=l[i],go=()=>{C.oi=(i+1)%n;C.pad='';C.oF=[e.i,performance.now()];C.hb=e.n||1};C.oi=i;
 const sp=SPLM[e.id],wu=e.k==='wu';if(sp.cc&&ccSealed(sp.cc,2))continue;
 if(wu&&(S.zyStrat||'now')==='full'&&!C.zyBurst){if((C.zy||0)>=zyMax())C.zyBurst=true;else return pad('zy')}
 const cost=(wu?zyPay(sp):spPay(sp)*fastMp())*tsCost(e.k,sp);if(wu?(C.zy||0)<cost:S.mp<cost){if(wu)C.zyBurst=false;else{mpLow();tsC().pad=1}return pad(wu?'zy':'mp')}
 const t=spT(e.id)*fastUse()*tsTime(e.k,sp);go();spCast(e.id,sp,wu,cost,m);tsAfter(e.k,sp);if(C.finQ){C.finQ=0;lianFin(m)}return t}
return pad('')}
function mpLow(){C.mpLow=S.time;if(!S.meta.tipMp&&!gains){S.meta.tipMp=1;log('灵力不够放这一招，先打基础战法，攒够了再放。灵力会自己回上来；灵力上限越高回得越快。','warn')}}
/* 一招法术的底子：还没算灵根克制、链、暴击 */const spRaw=sp=>{const lv=splLv(sp.id);return spBase(sp)*(1+L('fa')*.03)*(1+lv*.15)*(lv>=9?1.3*(1+(L9B[sp.el]||0)):1)*rmP(true,sp.el)*(1+(B.spell||0)+gSum('sp')+swordSp()+(sp.soul?(B.soul||0):0))};
function spCast(sid,sp,wu,cost,m){const lv=splLv(sid),mpr=S.mp/maxMp(),zyF=wu&&(C.zy||0)>=zyMax();if(wu)C.zy-=cost;else{S.mp-=cost;S.st.faUse=1}
S.shm[sid]=(S.shm[sid]||0)+mstM();if(splLv(sid)>=9&&sp.evo)evoMove(sid);
if(sp.dodge){fxQ();C.dodgeT=sp.dodge+(lv>=9?1:0);fxBy(sp.n);if(!gains)FX.push({k:'spell',v:0,n:sp.n,el:'',id:sid,wu:1});return}
if(sp.aux){sgDo('aux');if(lianStep(C.ln,sp.el).fin)C.finQ=1;fxQ();auxDo(sp);if(ts('ts_zhouliu'))tsC().zl=2;fxBy(sp.n);C.lastEl=sp.el;if(!gains)FX.push({k:'spell',v:0,n:sp.n,el:sp.el,id:sid,wu:0,aux:1});return}
const ln=wu?null:lianStep(C.ln,sp.el),zu=zhuUse();if(ln&&ln.m>0)sgDo('ring');if(wu&&pozN()>1)sgDo('poz');let d,wxb=zu;
if(wu){if(zyF&&sp.dmg){wxb*=1+WUK.zyFull;WUEXTRA=2}if(!C.ks&&ts('ts_kaishan')){WUEXTRA+=2;wxb*=1+tv('ts_kaishan')}C.ks=1}
if(wu)d=(spBase(sp)+(sp.wq?wAtk()*2:fistAtk()*(armed()?1:2)+(armed()?0:wAtk()*2)))*(!sp.wq&&!armed()?1.25:1)*(1+L('ti')*.03)*(1+lv*.15)*(lv>=9?1.3*(1+(L9B[menOf(sp)]||0)):1)*rmP(false,menOf(sp))*wuP()*guMul(sp);
else d=spRaw(sp)*elMult(sp.el,m);
d*=wxb;if(!wu&&FA5.includes(sp.el))d*=(1+ln.m)*lianF();if(sid==='fuhuo')d*=1+(B.fu||0)+L('fu')*.02;if(sid==='qiansi')d*=1+(B.war||0);if(sid==='shouhou')d*=1+(B.beast||0);if(sid==='lingbao')d*=mpr+.5;if(sid==='zhenshan')d+=maxHp()*.05;if(sp.cc){d*=ccSpMul(sid);if(C.xhX){d+=C.xhX;C.xhX=0}}
const kw={...(sp.kw||{})};if(ln&&ln.ke)kw.ke=1;if(!wu&&(lv>=9||faIdx()>=5))for(const x in ELKW[sp.el])kw[x]=(kw[x]||0)+ELKW[sp.el][x];
if(wu&&lv>=9)kw.crit=(kw.crit||0)+.1;if(wu)for(const x of ['burn','freeze','thunder','poison'])if(B['wkw_'+x])kw[x]=(kw[x]||0)+B['wkw_'+x];for(const x of ['burn','freeze','thunder','stun'])if(B['kw_'+x])kw[x]=(kw[x]||0)+B['kw_'+x];
d*=tsHit(wu?'wu':'fa',sp,kw,ln);/* 法术不是必中：法修看炼法与神识，武技看修为与炼体；克制对方五行时更准 */
C.wc=0;const sCh=hitCh(m,!wu,sp.el);
if(Math.random()>=sCh){WUEXTRA=0;if(ln&&ln.fin)C.finQ=1;C.lastEl=sp.el;if(!gains)FX.push({k:'spell',v:0,miss:1,n:sp.n,el:sp.el,id:sid,wu});return}
if(wu&&L('ti')>=40)d+=maxHp()*.02;/* 联动 · 气血：炼体 40 级起武技附带气血上限 2% */
if((C.hb||1)>1)d*=hbM(C.hb);/* 合并招位：只加直接伤害，灼烧中毒这些持续伤害不走这里 */
fxQ();HITSP=sp;HITCAT=wu?'武技':'';HITMEN=wu?sp.men:'';let r=hitMon(d,wu?'ti':sp.soul?'shen':'fa',kw);HITSP=null;if(sid==='yuling'&&r>0)ccPack(m);
if(!wu&&sp.el==='土'&&r>0){C.tuLast=d;tuShield()}/* 土：命中凝护体罡气，盾在时挨打反震 */
if(sp.wq&&r>0&&armed()){C.jy=(C.jy||0)+5*(1+mkv('剑','rate'));jyCheck()}{const cb=((kw.combo||0)*wk('comboP')+(!wu&&sp.el==='金'?(B.comboUp||0):0))*comboRamp();let n=0;const g5=!wu&&sp.el==='金',cx=g5?1+mkv('金','rate')+deepN('金')*WUK.deepJin:1;while(n<(g5?jinMax():2)&&Math.random()<cb*cx){r+=hitMon(d*WUK.comboR*(g5?1+mkv('金','cap'):1),wu?'ti':'fa',kw);n++;if(g5)mkHeal('金')}}/* 金：连击，一招多打几下 */HITCAT='';HITMEN='';WUEXTRA=0;
C.lastEl=sp.el;fxBy(sp.n);if(!gains)FX.push({k:'spell',v:r,n:sp.n,el:sp.el,id:sid,wu,crit:C.wc});if(ln&&ln.fin)C.finQ=1;tsMore(wu?'wu':'fa',sp,d,r>0)}
function combat(dt){
let m=curMon();
if(!C.mon&&C.heal>0){C.heal=Math.max(0,C.heal-dt);S.hp=Math.max(1,maxHp()*(1-C.heal/20));if(C.heal<=0){S.hp=maxHp();S.mp=maxMp();C.resp=0}dirty=true;return}
if(S.quit){if(!S.act||S.act.id!==S.quit)S.quit=null;else if(!C.mon){quitNow();return}}
if(!C.mon){if(C.gx&&C.resp>.5)gapTick(dt);C.resp-=dt*(S.dgRun?1+(B.mount||0):1);/* 坐骑脚程：秘境里赶路快这么多 */if(C.resp<=0){C.gx=0;
if(S.dgRun&&!m){dgHiddenChest();return}
if(m&&pillOutRetreat(m)){if(!S.act||S.act.sk!=='combat')return;m=curMon()}
/* 妖兽身上的状态每只都清；出手计时、招式冷却、战意、灵兽战傀与攻击符计时在普通妖兽之间保留（出手不清零），
   换目标、战败、首领出场才清零；首领开场带五成战意。v0.122.2 起溢出的伤害不再带到下一只 */
fxQ();C.mon=m;C.zh=0;C.weak=0;C.dust=0;C.rift=0;C.tuLast=0;/* v0.113 反震只认这一场里土法打出的伤害 */C.yw=(m.yw||m.ccb)?{sh:0,hun:[],bl:0,bt:0,ts:0,tl:0,th:0,rage:false,lk:0}:null;C.ws={拳:0,掌:0,腿:0,剑:0};C.wm={};{const w=wuMens();tsC().first=1;C.ks=0;if(ts('ts_wuding'))w.forEach(p=>C.wm[p]=0)}if(RSO.o!==ordPlan())recalc();C.down=0;C.downImm=0;C.bm={t:0,ar:(BOSSM[m.id]&&BOSSM[m.id].ar0)||0,sh:0,cast:null,ph:1,nc:0,ns:0};C.pburn=0;C.pfz=0;C.chill=0;C.frN=0;C.bjN=0;C.burnN=0;C.shock=0;C.chain=0;C.lastSp=null;C.wxT={};C.wxCd=0;C.dodgeT=0;C.fd={};C.ft=0;C.mhp=m.hp;C.msh=m.mech==='shield'?m.hp*.2:0;C.mt=0;C.burn=mkv('火','pre');C.poison=mkv('木','pre');C.chill=mkv('水','pre');C.tdN=0;C.thaw=0;C.mkh=0;C.mkhP=0;C.frozen=0;C.stun=0;if(C.carry&&!m.boss&&!m.yw){C.poison=Math.max(C.poison,C.carry.p||0);C.ws.掌=Math.max(C.ws.掌,C.carry.z||0)}C.carry=null;C.ws.拳=mkv('拳','pre');C.ws.掌=Math.max(C.ws.掌,mkv('掌','pre'));if(mkv('剑','pre'))C.jy=Math.max(C.jy||0,mkv('剑','pre'));if(mkv('土','pre'))C.sh=Math.max(C.sh||0,maxHp()*mkv('土','pre'));C.ccImm=0;C.dmgBy={};C.taken=0;C.sumT=0;if(FXV&&!gains){for(const k in FXG)if(k[0]==='m'){delete C.src[k];FXV[k]=0}fxBy('铭刻')}
if(m.boss||C.fresh){C.ln=lianNew();C.zhu=C.fast=null;C.oi=0;C.ow=0;C.pad='';C.zy=0;C.bt={};C.bk={};C.kt=0;C.fuT=0;C.jieshi=0;C.lastMen=null;C.wuT={};C.yqCd=0;C.zyB=0;C.zyBurst=false}C.fresh=0;
if(m.boss)C.zy=zyMax()*.5;
dirty=true}return}
if(C.dodgeT>0)C.dodgeT-=dt;if(C.mon)C.ft=(C.ft||0)+dt;const mpx=maxMp();S.mp=Math.min(mpx,S.mp+dt*mpRegen(true));
// 持续伤害
if(C.pfz>0){C.pfz-=dt;for(const k in C.wm)C.wm[k]+=dt/* 被控住出不了手，破绽不计时 */}C.dotT+=dt;if(C.dotT>=1){C.dotT-=1;if(C.pburn>0){C.pburn--;const e=Math.round(m.atk*(wildBig(m)?.15:.4)*(1-redT()));S.hp=Math.max(1,S.hp-e);C.taken+=e}if(S.hp<hpLine())eat();const base=meleeMax()*.15;if(C.burn){const d=mDir(Math.round(base*C.burn*wk('burnK')));C.mhp-=d;C.dmgBy.fa=(C.dmgBy.fa||0)+d;C.fd['持续伤害']=(C.fd['持续伤害']||0)+d}if(C.poison){const d=mDir(Math.round(base*.6*C.poison*wk('poisK')*rmP(true,'木')));/* v0.113 毒伤吃木系境界系数 */C.mhp-=d;C.dmgBy.fa=(C.dmgBy.fa||0)+d;C.fd['持续伤害']=(C.fd['持续伤害']||0)+d}}
if(C.yw&&ywTick(m,dt))return;
if(C.mhp<=0){win(m);return}
// 出招：按顺序一招一招来，放完等它的出手用时走完才轮到下一招
if(!(C.pfz>0)){C.ow-=dt*(C.down>0&&r5('腿')?1.3:1);for(let g=0;C.ow<=1e-9&&g<3;g++){C.ol=ordGo(m);C.ow+=C.ol;if(C.mhp<=0){win(m);return}}}
// 人王剑 · 万剑归宗
if(rwKingOn()){C.wj=(C.wj||0)+dt;if(C.wj>=2){C.wj=0;const n=rwN();if(n){HITCAT='万剑归宗';const d=hitMon(wAtk()*.03*n*rm()*(1+(B.melee||0)),'ti',{});HITCAT='';if(!gains)FX.push({k:'txt',who:'m',v:'万剑 '+fmt(d),c:'#ffe27a'})}if(C.mhp<=0){win(m);return}}}
// 符
if(S.fuA&&has(S.fuA)){C.fuT=(C.fuT||0)+dt;if(C.fuT>=6&&S.mp>=5){C.fuT=0;S.mp-=5;const it=ITEMS[S.fuA];fuUse(S.fuA);
const d=it.pw*(1+L('fu')*.02)*(1+(B.fu||0))*elMult(it.el,m);fxQ();const r=hitMon(d,'fu',{thunder:it.el==='金'?.5:0,burn:it.el==='火'?1:0});fxBy(it.n);if(!gains)FX.push({k:'fu',v:r,n:it.n,c:it.c,el:it.el})}}
if(C.mhp<=0){win(m);return}
// 灵兽
S.beasts.filter(b=>b.role==='fight'&&b.inj<=S.time).forEach(b=>{C.bt[b.u]=(C.bt[b.u]||0)+dt;if(C.bt[b.u]>=(ylqOn(b.sp,3)?2.5:3)&&S.mp>=2){C.bt[b.u]=0;S.mp-=2;if(C.mhp>0)bStrike(b,m,1);beastXp(b,1)}});
if(C.mhp<=0){win(m);return}
// 战傀
const wp=S.pups.filter(p=>p.fight);if(wp.length){C.kt+=dt;if(C.kt>=3){C.kt=0;wp.forEach(p=>{const r=hitMon(p.tier*20*(1+L('kui')*.03)*rm()*PUPM[Math.min(4,S.bt)]*(p.corpse?1.5:1)*(1+(B.war||0)),'kui',{});if(!gains)FX.push({k:'pup',v:r,u:p.u,corpse:p.corpse})})}}
if(C.mhp<=0){win(m);return}
// 妖兽出手
if(S.hp>0&&S.hp<hpLine())eat();/* 反震、自损、灼身掉到线下也先补 */
if(C.downImm>0)C.downImm-=dt;if(C.thaw>0)C.thaw-=dt;
/* 控制结束后有一段抗性，不能连锁控死：冰封后 WUK.frzImm 秒，首领一样；震魂后 2 秒，首领 3 秒 */if(C.down>0||C.frozen>0)C.zy=Math.min(zyMax(),(C.zy||0)+dt*8/m.spd*tsZy());/* v0.113 妖兽被控时照常攒战意，控制不让武技变慢 */if(C.down>0){C.down-=dt}else if(C.frozen>0){C.frozen-=dt;if(C.frozen<=0){C.ccImm=WUK.frzImm;if(r5('水'))C.thaw=2}}else if(C.stun>0){C.stun-=dt;if(C.stun<=0)C.ccImm=m.boss?3:2}else{if(C.ccImm>0)C.ccImm-=dt;
if(!bossTick(m,dt))C.mt+=dt*monRate(m);if(m.mech==='summon'){C.sumT+=dt;if(C.sumT>=8){C.sumT=0;monHit(m,.5,'召唤')}}
if(C.mt>=m.spd){C.mt-=m.spd;monHit(m,1)}}
}
/* 野外妖兽和首领按 HITR.h、HITR.hp 掷；秘境、妖王、宗门的对手打出攻击的四成到六成半 */
const wildMon=m=>!m.boss&&MONT[m.id]!=null&&!S.dgRun,monRoll=m=>{if(wildBig(m))return m.atk*(Math.random()<HITR.hp?1:HITR.h[0]+(HITR.h[1]-HITR.h[0])*Math.random());return rnd(HITR.b[0]*m.atk,HITR.b[1]*m.atk)};
/* v0.156 门槛看「最大一击」（C 2026-12-24：敌人最大攻击低于吃丹线，丹够就能过，属性越高越快）。
   野外的妖兽和首领：m.atk 就是最大一击，蓄力大招必是最大一击；吃丹会一口气吃回线上（eat），所以最大一击低于吃丹线就不会死。
   mxHit 是对你的最大一击（算上防御、减伤、法衣差阶、研究、对症），hpLine 是吃丹线 */
const wildBig=m=>!S.dgRun&&!m.war&&!m.jz&&!m.qy&&MONT[m.id]!=null;
const hpLine=()=>maxHp()*potC().hp/100;
const mxHit=m=>{const M=BOSSM[m.id],d=Math.round(m.atk*defR(monBt(m))*gearPen(m).inn*(1-redT())*(1-resB(m).red)*(1-dzCut(m))*(1-guiCut())),t=(m.kw||{}).thunder?d+Math.round(d*.3):d/* 雷属那三成是单独取整再加的，这里照着算，免得少算 1 点 */;return m.boss&&!(M&&M.enrage)?Math.min(t,Math.round(maxHp()*.6)):t};
/* 防御按比例减伤：防御越高减得越多，但减不到零。基准跟着妖兽所在的境界走，不在图上的对手按自己的境界 */
const defR=bt=>1/(1+aDef()/DEFK[bt]),monBt=m=>MONT[m.id]??m.ywMap??Math.min(4,S.bt);
/* 护盾替气血挨打，返回挡下多少。法术、灵兽、吸血凝成的护盾（C.sh）全额挡；护身符的护盾（C.fsh）单独记，每下只挡 FUDK 成，
   v0.154 起这样改：以前全额挡、破了就补，带着它同境界打怪几乎不掉血 */
const shTake=d=>{const a=Math.min(C.sh||0,d);C.sh-=a;const b=Math.min(C.fsh||0,(d-a)*FUDK);C.fsh-=b;return a+b};
function monHit(m,mult,tag){
const big=wildBig(m),cn=big&&!!tag&&!!BOSSM[m.id]&&tag===BOSSM[m.id].cn;if(cn)mult=1;
const ch=monCh(m);
if(C.weak)mult*=1-C.weak;/* 天魔噬元 */const tk=bTaker();
if(tk){const b=tk;if(Math.random()<ch){const d=Math.max(1,Math.round(monRoll(m)*mult*(wildMon(m)?.5:.8)));bHurt(b,m,d);if(b.hp<=0){b.hp=bMaxHp(b);b.inj=S.time+600/(1+S.dong.b.lingquan*.2)*(ylqOn(b.sp,4)?.5:1);log(`${bName(b)}重伤，回灵兽园休养`,'warn');force=true}}else if(!gains){C.mAt=performance.now();FX.push({k:'bhurt',u:b.u,miss:1})}return}
let d=0;/* 闪没闪开只掷一次：闪开得 12 战意，挨打得 8 */if(Math.random()>=ch){C.zy=Math.min(zyMax(),(C.zy||0)+12*tsZy());gwAwk('木')}
else{C.zy=Math.min(zyMax(),(C.zy||0)+8*tsZy());d=Math.max(1,Math.round((cn?m.atk:monRoll(m))*mult*defR(monBt(m))*ywAtkM()*gearPen(m).inn*(1-redT())*tsRed()*(1-resB(m).red)*(1-dzCut(m))*(1-guiCut())*(1-aoCut())*(1-dustCut())));
if(C.sh<=0&&C.fsh<=0&&S.fuD&&has(S.fuD)){const it=ITEMS[S.fuD];fuUse(S.fuD);fxQ();C.fsh=Math.round(it.pw*(1+L('fu')*.02)*(1+(B.fu||0)));C.fshM=C.fsh;C.fshN=it.n;fxBy(it.n)}
if(C.sh>0||C.fsh>0){const a=shTake(d);d=Math.round(d-a);if(a>0&&C.tuLast&&wk('tuRf')&&C.mon){HITCAT='反震';const e=hitMon(C.tuLast*wk('tuRf')*(C.sh<=0&&r5('土')?2:1),'fa',{});HITCAT='';ft((C.sh<=0&&r5('土')?'盾碎反震 ':'反震 ')+fmt(e),'#d9b07a')}}
/* 首领单次伤害（含蓄力大招、感电追加）最多打掉气血上限 60%，狂暴阶段不限 */const bcap=m.boss&&!(BOSSM[m.id]&&BOSSM[m.id].enrage&&C.mhp/m.hp<=BOSSM[m.id].enrage)&&!(C.yw&&C.yw.rage)?Math.round(maxHp()*.6):Infinity;d=Math.min(d,bcap);
S.hp-=d;C.taken+=d;if(d>0&&C.yw)ywBite(m,d);
/* 妖兽技艺 */const mk=m.kw||{};if(d>0){if(mk.burn&&Math.random()<.3)C.pburn=3;if(mk.thunder&&Math.random()<.3){const e=Math.min(Math.round(d*.3),bcap-d);S.hp-=e;C.taken+=e}if((mk.freeze||mk.stun)&&Math.random()<Math.min(.3,(mk.freeze||0)+(mk.stun||0))&&!(C.pfz>0)){C.pfz=1;ft('你被'+(mk.freeze?'冰封':'震魂'),'#bfe8ff')}if(mk.steal&&C.mon)C.mhp=Math.min(m.hp,C.mhp+d*mk.steal*3)}
const rf=(B.kw_reflect||0)+aff('reflect');if(rf&&d>0)hitMon(d*rf*(C.sh>0||C.fsh>0?1.5:1)*3,'ti',{})}
if(!gains){C.mAt=performance.now();FX.push({k:'dmg',who:'p',v:d,tag})}
if(S.hp>0&&S.hp<hpLine())eat();
if(S.hp>0&&S.retreat&&S.hp/maxHp()<S.retreat){log(`气血低于 ${Math.round(S.retreat*100)}%，自动撤离。${S.dgRun?'这趟秘境到此为止，已得的东西都在。':''}`,'warn');if(!soloBack(m))halt();return}
if(S.hp<=0&&m.war){S.hp=Math.round(maxHp()*.3);log(`你被${m.n}重创`,'warn');warOut(true);stop();return}if(S.hp<=0){if(S.dgRun){/* v0.98.1 记下这一趟败在哪只、它还剩几成气血，秘境入口悬停可看 */const d=DGS.find(x=>x.id===S.dgRun.id);if(d){S.dgc.last=S.dgc.last||{};S.dgc.last[d.id]={ok:0,m:m.n,boss:!!m.boss,mhp:Math.max(0,Math.min(1,(C.mhp||0)/(m.hp||1))),i:S.dgRun.i+1,n:d.list.length+(S.dgRun.hidden?1:0),t:S.time}}}bossRec(m,0);loseAt(m,d,tag);if(typeof smpLose==='function')smpLose(m);if(defeatWild(m))return;S.hp=maxHp();log(`你被${m.n}重创，遁回洞府疗伤。${S.dgRun?'这一趟秘境到此为止，已得的东西都在。':''}`,'warn');if(!soloBack(m,1))halt()}}
/* ---------- 妖王（规格 09A）：第四类妖兽，每图一只；一次挑战耗一份引子，打完（胜负）即停，离线不打 ---------- */
const ywOf=id=>YW.find(y=>y.id===id)||(MONM[id]&&MONM[id].ccb?CCS[MONM[id].cc].zb:undefined);
const ywCur=()=>C.yw&&C.mon&&(C.mon.yw||C.mon.ccb)?ywOf(C.mon.id):null;
const ywBoss=y=>MONM[MAPS[y.map].boss];
const ywOpen=y=>(S.kills[MAPS[y.map].boss]||0)>=YWOPEN;
const ywWins=()=>YW.filter(y=>(S.kills[y.id]||0)>0).length;
/* 金乌：身上同时有法术状态和武技状态时受到的全部伤害加成 */
const ywFaSt=()=>C.burn>0||C.poison>0||C.frozen>0||C.chill>0||(C.faT!=null&&S.time-C.faT<=3);/* v0.113 法术状态：灼烧、中毒、寒气冰封，或 3 秒内被法术打中（土金两系没有挂在妖兽身上的状态） */
/* 法术状态要是法术打上去的（武技附带的灼烧、震魂等不算）：法术命中带状态时记一笔，状态全消就清掉 */
const ywDualOn=()=>{const W=C.ws||{};if(!ywFaSt())C.yw.fa=0;return !!C.yw.fa&&(W.拳>0||W.掌>0||W.腿>0||W.剑>0)};
const ywZhen=()=>S.zc.some(z=>{const b=(ITEMS[z.id]||{}).zb||{};return !!(b.red||b.eva)});
function ywWhy(y){const mp=MAPS[y.map];if(S.bt<mp.req)return `需${REALMS[mp.req].n}境界`;if(!ywOpen(y))return `${ywBoss(y).n}本世已斩 ${S.kills[mp.boss]||0}/${YWOPEN} 次`;
for(const [id,n] of y.yin)if(!has(id,n))return `引子不够：${ITEMS[id].n} ${fmt(S.bank[id]||0)}/${n}`;if(S.gold<YWYIN[y.map])return `引子不够：灵石 ${fmt(S.gold)}/${fmt(YWYIN[y.map])}`;return ''}
function ywFight(id){const y=ywOf(id);if(!y)return;gcnt('yw');if(selfMarch()){log('宗主亲征中，无暇他顾','warn');return}
if(S.act&&S.act.sk==='combat'&&S.act.id===id){stop();return}
const w=ywWhy(y);if(w){log(`${y.n}：${w}`,'warn');return}
y.yin.forEach(([k,n])=>add(k,-n));S.gold-=YWYIN[y.map];S.loot={g:0,n:0,it:{}};S.act={sk:'combat',id};S.dgRun=null;S.dgBack=null;resetC();S.hp=maxHp();S.mp=maxMp();log(`献上引子，${y.n}现身！`,'warn');force=true}
function ywWin(m){const y=ywOf(m.id);if(!y)return;const n=S.kills[m.id]||0,mp=MAPS[y.map];S.yw=S.yw||{};
if(n===1){const got=[];if(!S.gf.includes(y.gf)){learnGf(y.gf,`斩${y.n}，悟得《${GFM[y.gf].n}》`);got.push(`《${GFM[y.gf].n}》`)}if(!has(y.pu)){add(y.pu,1);got.push(ITEMS[y.pu].n)}if(TSYW[y.id])tsGive(TSYW[y.id],`首斩${y.n}`);
 if(S.bt<=mp.req){S.meta.daoxin+=YWDX[y.map];S.meta.ywT=S.meta.ywT||{};S.meta.ywT[y.i]=1;got.push(`道心 ${YWDX[y.map]}（同阶首破，记入见闻录）`)}
 log(`首斩${y.n}！得 ${got.join('、')}`,'good');if(!gains)FX.push({k:'insight',t:`斩 ${y.n}`})}
else{const by='by_'+mp.boss,got=[];add(by,3);got.push(`${ITEMS[by].n} ×3`);if(n%3===0){add(y.sui,1);got.push(ITEMS[y.sui].n)}log(`斩${y.n}（第 ${n} 次），得 ${got.join('、')}`,'good')}
const yc=[...ycOf(m.id,y.map),zspOf(y.map)];yc.forEach(i=>add(i,10));log(`另得 ${yc.map(i=>`${ITEMS[i].n} ×10`).join('、')}`,'good');
S.meta.codex.mons[m.id]=1;force=true}
function ywHurt(e,tag,c){e=Math.round(e);e-=Math.round(shTake(e));if(e<=0)return false;S.hp-=e;C.taken+=e;if(!gains)FX.push({k:'dmg',who:'p',v:e,tag});
if(S.hp>0&&S.hp<hpLine())eat();if(S.hp<=0){bossRec(C.mon,0);loseAt(C.mon,e,tag);S.hp=maxHp();log(`你被${C.mon.n}${tag?'的'+tag:''}重创，遁回洞府疗伤。${C.mon.yw?'引子已经耗掉了':''}`,'warn');halt();return true}return false}
/* 每帧：狂暴、流血、水盾、落雷、分魂。返回 true 表示战斗已结束 */
function ywTick(m,dt){const Y=C.yw,y=ywOf(m.id);if(!Y||!y)return false;const M=y.mech,t=C.ft||0;
if(!Y.rage&&t>=y.rage){Y.rage=true;ft('狂暴','#ff4a4a');if(!gains)log(`${y.n}狂暴了，攻击 ×3，此后每 10 秒再涨一倍！`,'warn')}
if(M.bleed&&Y.bl>0){Y.bt+=dt;if(Y.bt>=1){Y.bt-=1;if(ywHurt(maxHp()*M.bleed*Y.bl,'流血'))return true}}
if(M.shield){Y.ts+=dt;if(Y.ts>=M.shEvery){Y.ts-=M.shEvery;Y.sh+=m.hp*M.shield;ft('水盾','#7fb8f0')}}
if(M.bolt){Y.tl+=dt;if(Y.tl>=M.boltEvery){Y.tl-=M.boltEvery;ft('落雷','#ffe07a');if(ywHurt(maxHp()*M.bolt*(ywZhen()?1-M.zhenCut:1),'落雷'))return true}}
if(M.hunN){Y.th+=dt;if(Y.th>=M.hunEvery){Y.th-=M.hunEvery;for(let k=0;k<M.hunN;k++)Y.hun.push(1);ft('分魂 ×'+M.hunN,'#c890ff')}}
/* 宗主特色机制（规格 09B） */
if(M.burnP&&Y.zs>0){Y.zt=(Y.zt||0)+dt;if(Y.zt>=1){Y.zt-=1;if(ywHurt(maxHp()*M.burnP*Y.zs,'灼身'))return true}}
if(M.detEvery){Y.zd=(Y.zd||0)+dt;if(Y.zd>=M.detEvery){Y.zd-=M.detEvery;if(Y.zs>0){const n=Y.zs;Y.zs=0;ft('丹火引爆 ×'+n,'#ff8a3a');if(ywHurt(maxHp()*M.detK*n,'丹火引爆'))return true}}}
if(M.pack){Y.pk=(Y.pk||0)+dt;if(Y.pk>=M.packEvery){Y.pk-=M.packEvery;ft('万兽合击','#d9b07a');monHit(m,M.pack,'合击');if(!S.act||C.mon!==m)return true}}
if(M.heal){Y.hl=(Y.hl||0)+dt;if(Y.hl>=M.healEvery){Y.hl-=M.healEvery;const k=(C.poison||0)>=M.healPoison?.5:1;C.mhp=Math.min(m.hp,C.mhp+m.hp*M.heal*k);ft('青木回春','#7fd08a')}}
if(M.xhEvery){Y.xt=(Y.xt||0)+dt;if(Y.xt>=M.xhEvery){Y.xt-=M.xhEvery;C.mhp=Math.max(1,C.mhp-m.hp*M.xhCost);Y.xh=1;ft('血河倒卷','#c0303a')}}
return false}
/* 打在妖王身上的一击：分魂吸走灵兽战傀的伤害、有分魂时本体减伤、水盾先挡（攻击符打盾 ×3）。返回 <0 表示这一击打在分魂上（值 = -(伤害+1)） */
function ywHit(d,src){const Y=C.yw,y=ywOf(C.mon.id);if(!Y||!y)return d;const M=y.mech;
if(M.dual&&ywDualOn()){d*=1+M.dual;Y.lk++}
if(Y.hun.length){if(src==='yushou'||src==='kui'){Y.hun.shift();ft('分魂散','#c890ff');C.fd['分魂']=(C.fd['分魂']||0)+1;return -1}d=d*(1-M.hunCut)}
if(Y.sh>0){const k=src==='fu'?M.fuK:1,e=d*k,a=Math.min(Y.sh,e);Y.sh-=a;d=(e-a)/k;if(Y.sh<=0){Y.sh=0;ft('水盾破','#7fb8f0')}}
return Math.round(d)}
/* 不经 hitMon 的直接伤害（持续伤害、引燃、罡劲、灼爆）也吃水盾与分魂减伤 */
function mDir(e){if(!C.yw)return e;const r=ywHit(e,'dot');return r<0?0:r}
/* 狂暴递增：到狂暴时间攻击 ×3，此后每 10 秒倍数再 +1（妖王与宗主都适用） */
const ywRageM=()=>{const Y=C.yw,y=ywCur();if(!Y||!Y.rage||!y)return 1;return 3+Math.floor(Math.max(0,(C.ft||0)-y.rage)/(y.mech.rageStep||10))};
const ywAtkM=()=>{const Y=C.yw;if(!Y)return 1;const y=ywCur(),M=y?y.mech:{};return ywRageM()*(M.shield&&Y.sh>0?1+M.shAtk:1)*(M.jsMax&&Y.js>=M.jsMax?M.jsMul:1)*(M.xhEvery&&Y.xh?M.xhMul:1)};
function ywBite(m,d){const Y=C.yw,y=ywOf(m.id);if(!Y||!y)return;const M=y.mech;if(M.bleed&&Y.bl<M.bleedMax){Y.bl++;Y.bt=Math.min(Y.bt,.99)}
if(M.burnP)Y.zs=Math.min(M.burnMax,(Y.zs||0)+1);if(M.jsMax){if((Y.js||0)>=M.jsMax){Y.js=0;ft('万剑归一','#bfe8ff')}else Y.js=(Y.js||0)+1}if(M.xhEvery&&Y.xh){Y.xh=0;C.mhp=Math.min(m.hp,C.mhp+d*M.xhSteal)}}
function ywPill(){const Y=C.yw,y=ywCur();if(Y&&y&&y.mech.bleed&&Y.bl>0){Y.bl=Math.max(0,Y.bl-y.mech.pillClr);ft('止血','#7fcf7a')}}
/* ---------- 规格 09B 宗门传承：夺取三场（真传/长老/宗主）、传承生效、守宗 ----------
   S.cc[宗] = {n 已胜几场（=已得几份）, seal 被封存的份（1..3）, cd 论道冷却到, mode 'lun'论道/'qiang'强夺, hate 记仇, shut 宝库关闭, g 封存的兵器} 一世有效 */
const ccS=id=>{S.cc=S.cc||{};return S.cc[id]=S.cc[id]||{n:0,seal:[],cd:0,mode:'lun',hate:0,shut:0}};
const ccOwn=id=>inSect()&&S.sect.id===id;
const ccSealed=(id,k)=>{const c=(S.cc||{})[id];return !!c&&c.seal.includes(k)};
const ccHas=(id,k)=>{const c=(S.cc||{})[id];return !!c&&c.n>=k&&!c.seal.includes(k)};
const ccP=id=>ccHas(id,3)&&!ccOwn(id);
const ccRec=id=>has('ccf_'+id)||ccHas(id,2);
const ccSects=()=>Object.keys(S.cc||{}).filter(id=>S.cc[id].n>0);
const ccHeld=()=>ccSects().reduce((a,id)=>a+S.cc[id].n-S.cc[id].seal.length,0);
const ccMode=id=>ccS(id).mode;
/* 下一场是第几场：0 真传、1 长老、2 宗主；三份都得且有封存时可再战宗主取回；-1 无 */
function ccNext(id){const c=ccS(id);if(c.n<3)return c.n;return c.seal.length?2:-1}
const ccGearGift=()=>S.gear.filter(g=>(gT(g)||1)>=4&&!Object.values(S.eq).includes(g.u)&&!GEAR[g.b].sect&&!GEAR[g.b].rw&&!g.cc);
const ccGiftTxt=id=>{const [it,n]=CCS[id].gift;return `${it==='gear:4'?'闲置的四阶以上法宝':ITEMS[it].n} ×${n}`};
function ccGiftWhy(id){const [it,n]=CCS[id].gift;if(it==='gear:4'){const k=ccGearGift().length;return k>=n?'':`献礼不够：闲置的四阶以上法宝 ${k}/${n}`}return has(it,n)?'':`献礼不够：${ITEMS[it].n} ${fmt(S.bank[it]||0)}/${n}`}
function ccGiftPay(id){const [it,n]=CCS[id].gift;if(it==='gear:4'){const us=ccGearGift().sort((a,b)=>(GEARV[a.b]||0)-(GEARV[b.b]||0)).slice(0,n);gearOut(us)}else add(it,-n)}
function ccWhy(id,noGift){const Z=CCS[id],c=ccS(id);if(ccOwn(id))return '本宗传承不用夺';if(S.bt<Z.t)return `需${REALMS[Z.t].n}境界`;const k=ccNext(id);if(k<0)return '三份传承都在你手里';
 if(!c.n&&ccSects().length>=CCMAX)return `一世最多夺 ${CCMAX} 家（已夺 ${ccSects().length} 家）`;
 if(ccMode(id)==='lun'&&!noGift){if(S.time<c.cd)return `论道冷却，${tFmt(c.cd-S.time)}后`;const g=ccGiftWhy(id);if(g)return g}return ''}
function ccFight(id){gcnt('cc');if(selfMarch()){log('宗主亲征中，无暇他顾','warn');return}const k=ccNext(id),mid=k>=0?`cc_${id}_${CCSTG[k][0]}`:null;
 if(mid&&S.act&&S.act.sk==='combat'&&S.act.id===mid){stop();return}
 const w=ccWhy(id);if(w){log(`${SECTM[id].n}：${w}`,'warn');return}const c=ccS(id),mode=ccMode(id);
 if(mode==='lun'){ccGiftPay(id);c.cd=S.time+CCCD}
 S.ccFt={id,k,mode};S.loot={g:0,n:0,it:{}};S.act={sk:'combat',id:mid};S.dgRun=null;S.dgBack=null;resetC();S.hp=maxHp();S.mp=maxMp();
 log(mode==='lun'?`你献上${ccGiftTxt(id)}，与${MONM[mid].n}论道切磋`:`你闯上${SECTM[id].n}山门强夺传承，${MONM[mid].n}拦在面前`,mode==='lun'?'good':'warn');force=true}
const gotCc=(id,k)=>gotIt('cc',id+':'+k,{r:3,w:'胜'+SECTM[id].n+CCSTG[k][1]});
const ccRecOut=id=>ITEMS[Object.keys(ALLACT[CCS[id].rec].out)[0]];
function ccWin(m){const id=m.cc,c=ccS(id),x=SECTM[id],k=CCSTG.findIndex(z=>z[0]===m.ccK),mode=S.ccFt&&S.ccFt.id===id?S.ccFt.mode:ccMode(id),got=[];S.ccFt=null;
 if(c.n===k){c.n=k+1;S.meta.ccN=S.meta.ccN||{};S.meta.ccN[id]=(S.meta.ccN[id]||0)+1;
  if(k===0&&GEAR['sw_'+id]){const g={u:S.uid++,b:'sw_'+id,q:2,af:[],cc:id};gearAdd(g);cxSee('g_sw_'+id);zcSeen(g,'胜'+SECTM[id].n+'真传弟子');got.push(`镇派兵器「${gName(g)}」`)}
  if(k===1){const mv=SPLM[CCS[id].mv];if(!S.spl.includes(mv.id)&&!has('mj_'+mv.id)){add('mj_'+mv.id,1);got.push(`《${mv.n}》玉简`)}got.push(`「${ccRecOut(id).n}」的方子`);gotCc(id,1)}
  if(k===2){recalc();got.push(`${x.n}专属玩法在你身上生效`);gotCc(id,2)}}
 if(k===2&&c.seal.length){ccUnseal(id);got.push('取回被封存的传承')}
 if(mode==='qiang'){const L=ccLoot(id);if(L.length){const it=pick(L);add(it,1);got.push(ITEMS[it].n)}c.hate=1;c.shut=1}
 log(`胜${m.n}！得 ${got.join('、')||'切磋心得'}`,'good');if(!gains)FX.push({k:'insight',t:`${x.n} · ${CCSTG[k][2]}`});S.meta.codex.mons[m.id]=1;force=true}
/* 守宗失利：封存这家最高的一份（兵器谱被封就收走兵器，取回时原样还回） */
function ccSeal(id){const c=ccS(id);for(let k=c.n;k>=1;k--)if(!c.seal.includes(k)){c.seal.push(k);if(k===1){if(S.lost&&S.lost.g.cc===id){c.g=S.lost.g;S.lost=null}/* 正好被妖兽夺走的那件，也算被封存 */const g=S.gear.find(z=>z.cc===id);if(g){for(const sl in S.eq)if(S.eq[sl]===g.u)S.eq[sl]=null;S.gear=S.gear.filter(z=>z!==g);c.g=g}}recalc();return k}return 0}
function ccUnseal(id){const c=ccS(id);if(c.g){S.gear.push(c.g);c.g=null}c.seal=[];recalc()}
/* 新招 */
function ccSpMul(sid){if(sid==='fuhai'){const n=Object.keys(ITEMS).filter(k=>ITEMS[k].fk&&has(k)).length;return 1+.1*Math.min(5,n)}
 if(sid==='wanjian'){const n=wsOf('剑');if(C.ws)C.ws.剑=0;if(n)ft('剑痕 ×'+n,'#e8f6ff');return 1+.25*n}
 if(sid==='xuehedj'){const c=Math.max(0,Math.min(S.hp-1,maxHp()*.1));S.hp-=c;C.xhX=c}return 1}
function ccPack(m){S.beasts.filter(b=>b.role==='fight'&&b.inj<=S.time).forEach(b=>{if(C.mon!==m||C.mhp<=0)return;bStrike(b,m,1.5)})}
/* 守宗：自建宗门且握有夺来的传承才会被来犯。平时 24 小时一次，记仇的宗 12 小时一次；来犯的是握有其传承的宗之一（记仇的权重 ×2） */
const ccInvPow=id=>Math.round(CCBASE[CCS[id].t]*(1+CCK*ccHeld()));
function ccInvPick(){const ids=ccSects().filter(id=>S.cc[id].n>S.cc[id].seal.length);if(!ids.length)return null;const w=ids.map(id=>S.cc[id].hate?2:1);let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<ids.length;i++){r-=w[i];if(r<0)return ids[i]}return ids[ids.length-1]}
function ccInvTick(){if(!hasTown()||!S.sect.own||!ccHeld()){S.ccInv=null;return}let I=S.ccInv;
 if(!I||!S.cc[I.v]||S.cc[I.v].n<=S.cc[I.v].seal.length){const v=ccInvPick();S.ccInv={v,at:S.time+(S.cc[v].hate?CCHATE:CCINV)};return}
 if(S.time<I.at||S.ccDef)return;
 if(!gains&&typeof document!=='undefined'&&!document.hidden&&!I.ask){I.ask=S.time+CCASK;if(typeof ccInvCard==='function')ccInvCard();return}
 if(I.ask&&!gains&&S.time<I.ask)return;ccInvGo(false)}
function ccInvGo(won){const I=S.ccInv,t=S.meta.town;if(!I||!t)return;const v=I.v,x=SECTM[v],ep=ccInvPow(v),mp=townDef(t);S.ccInv=null;if(typeof modalClose==='function')modalClose('ccinv');
 if(won||mp>=ep){t.sw+=3;log(`${x.n}来犯（战力 ${fmt(ep)}），被${won?'你亲手':t.name}击退，声望 +3`,'good')}
 else if(S.time<(S.ccProt||0)){log(`${x.n}来犯（战力 ${fmt(ep)}，防守 ${fmt(mp)}），宗门元气未复，来敌未能得手`,'warn')}
 else if(gains&&S.ccOff){log(`${x.n}来犯（战力 ${fmt(ep)}），${t.name}苦守未失`,'warn')}
 else{const k=ccSeal(v),lost=Math.floor((t.gold||0)*CCLOSE);t.gold-=lost;S.ccProt=S.time+CCPROT;if(gains)S.ccOff=1;S.st.ccLost=(S.st.ccLost||0)+1;log(`${x.n}来犯（战力 ${fmt(ep)}，防守 ${fmt(mp)}）！${t.name}失守：${x.n}的「${CCSTG[k-1][2]}」被封存（再胜${CCS[v].zn}取回），库银被劫 ${fmt(lost)}`,'warn')}
 force=true}
/* 在线时亲自迎战：对手是来犯宗的传功长老；胜则击退，败或离阵就交给防守值结算 */
function ccDefFight(){const I=S.ccInv;if(!I||S.ccDef)return;if(selfMarch()){log('宗主亲征在外，回不来','warn');return}stop();const mid=`cc_${I.v}_z`;S.ccDef={v:I.v};S.loot={g:0,n:0,it:{}};S.act={sk:'combat',id:mid};S.dgRun=null;resetC();S.hp=maxHp();S.mp=maxMp();log(`你亲自迎战${SECTM[I.v].n}来犯之敌！`,'warn');force=true}
/* 缺丹时退到哪：上一处的第一只；第一处就退到上一张图里已打开的最后一处；青岚山脚退到山魈。没处退返回 null */
function backMob(m){const mi=mapOfMon(m.id);if(m.boss||mi<0)return null;const zi=zOfMon(m.id);if(zi)return MONM[MAPS[mi].zs[zi-1].mons[0]];
 if(mi){const zs=MAPS[mi-1].zs;let k=zs.length-1;while(k&&!zOpen(mi-1,k))k--;return MONM[zs[k].mons[0]]}const f=MAPS[0].mons[0];return m.id===f?null:MONM[f]}
/* 设置了自动服的疗伤丹已用尽，气血掉到吃丹线下：退回上一处（丹补上不自动切回）。已经退下来的不再因缺丹接着退 */
function pillOutRetreat(m){if(!wildMon(m)||S.hp>=hpLine()||!S.act||S.act.sk!=='combat'||S.act.id!==m.id||!S.food)return false;if((S.bank[S.food]||0)>potC().hk)return false;const out=potC().out||'easy';if(out==='hard'||out==='easy'&&fbkNow())return false;
 if(out==='stop'){log(`${ITEMS[S.food].n}用尽，从${m.n}处停手静候`,'warn');if(S.fq.on){halt();return true}stop();S.fbk=null;if(S.goal&&S.goal.f)S.goal=null;if(!S.goal&&S.queue.length)nextInQueue();return true}
 const pm=backMob(m);if(!pm)return false;S.act.id=pm.id;S.fbk={f:m.id,to:pm.id,w:'丹',it:S.food,t:S.time};if(!gains)log(`${ITEMS[S.food].n}用尽，退回去打${pm.n}`,'warn');return true}
/* v0.192 野外普通妖兽输一次就停下斩妖（C 定「直接停下」）：照旧疗伤 20 秒回满，但不再打它，也不退回上一处。
   S.quit=打赢你的那只：疗伤完由 quitNow 收手，挂机队列、战斗队列后面还有别的就接着做，没有就静候，不走「队列做完」那一步。
   记在 S 上是为了疗伤当中刷新页面也不会又打上去。在线、离线同一段 */
function defeatWild(m){if(m.boss||m.war||m.jz||m.qy||S.dgRun||!S.act||S.act.sk!=='combat'||S.act.id!==m.id)return false;
 C.mon=null;C.fresh=1;C.heal=20;litNote('def');S.hp=1;S.mp=Math.min(S.mp,maxMp());S.fbk=null;S.quit=m.id;koNote(m);
 if(!gains)log(`败给${m.n}，停手疗伤`,'warn');dirty=true;force=true;return true}
function quitNow(){C.koNow=S.quit;S.quit=null;
 if(S.fq.on||S.queue.length||(S.pend||[]).length)halt();else{stop();S.goal=null;S.qBack=null}dirty=true;force=true}
/* 疗伤丹服用规则：阈值、保留颗数 */
const potC=()=>{S.pot=S.pot||{};const p=S.pot;if(p.hp==null||p.hp>40)p.hp=40;/* v0.156 吃丹线最高四成 */if(p.hk==null)p.hk=0;return p};
/* 实测滚动统计：最近 20 只的耗时与耗丹，只在内存里，不进存档 */
const MSTAT={};let LASTWIN=0,PILLN=0;
function mstatRec(m){if(gains||m.boss||!m.cls)return;const dt=S.time-LASTWIN;LASTWIN=S.time;const pn=PILLN;PILLN=0;if(dt<=0||dt>60)return;const a=MSTAT[m.id]=MSTAT[m.id]||[];a.push([dt,pn]);if(a.length>20)a.shift();if(a.length>=5){const t=mstat(m.id);(S.mrec=S.mrec||{})[m.id]={s:+t.sec.toFixed(2),ph:+t.ph.toFixed(2)}}}
const mstat=id=>{const a=MSTAT[id];if(!a||!a.length)return null;const t=a.reduce((x,y)=>x+y[0],0),p=a.reduce((x,y)=>x+y[1],0);return{sec:t/a.length,ph:p/t*3600}};
/* 一口气吃到回到吃丹线上（v0.156）：每颗照常计数 */
function eat(){const f=S.food;if(!f)return;const ln=hpLine(),h=ITEMS[f].heal*(1+(B.pillEff||0));let n=0;while(n<60&&(S.bank[f]||0)>potC().hk&&(n===0||S.hp<ln)){add(f,-1);PILLN++;ywPill();S.st.pill=1;S.hp=Math.min(maxHp(),S.hp+h);n++}if(n&&!gains)FX.push({k:'heal'})}
function bossRec(m,win){if(!m||!(m.boss||m.yw)||m.war||m.jz||m.qy||m.cc||m.ccb||S.dgRun)return;const R=S.meta.bossRec=S.meta.bossRec||{},r=R[m.id]=R[m.id]||{},t=Math.round(C.ft||0);r.last={w:win?1:0,t,h:Math.max(0,Math.round((win?S.hp/maxHp():C.mhp/m.hp)*100))};if(win&&(!r.best||t<r.best))r.best=t}
/* v0.124 斗法感悟：筑基起，斩妖直接长修为和神识（规格 28，取代旧版的转化收益）。
   一只普通妖兽 = 本境界修为跨度 × KXP（第二处起打得慢，×1.8），首领十倍；低一个境界的妖兽减半，再低再减半；神识拿六成 */
const realmSpan=()=>Math.max(1,(REALMS[S.bt].cap>=99?XPD[98]:XPD[REALMS[S.bt].cap]-1)-(S.bt?XPD[REALMS[S.bt-1].cap]:0));/* 按原始曲线算，乘 cultDiv 就是现在的修为 */
const KXP=.000125,MONT={};MAPS.forEach((x,i)=>x.mons.concat(x.boss||[]).forEach(id=>{MONT[id]=x.req}));
const killXpN=m=>S.bt<1||MONT[m.id]==null?0:cultDiv()*realmSpan()*KXP*(m.boss?10:zOfMon(m.id)?1.8:1)*.5**Math.max(0,S.bt-MONT[m.id]);
/* 显示用：斩一只得多少修为（含当前修为加成）；修为圆满后不再长 */
const killXpS=m=>S.xp.cult>=cultCap()?0:killXpN(m)*(1+(B.kxp||0))*xpMul('cult');
/* 显示用：斩一只得多少神识经验 */
const killShS=m=>killXpN(m)*(1+(B.kxp||0))*.6*xpMul('shen');
function killXp(m){const n=killXpN(m)*(1+(B.kxp||0));if(!n)return;gainXp('cult',n);gainXp('shen',n*.6)}
function win(m){loseWin(m);GSRC='斩'+m.n;if(!S.dgRun&&!m.yw&&!m.cc&&!m.war&&!m.jz&&!m.qy){C.cycK=1;fqKill(m)}if(m.id==='huwang'&&!S.meta.mkS&&!m.war&&!m.jz&&!m.qy)mkSample();if(!m.boss&&(r5('木')||r5('掌')))C.carry={p:r5('木')?Math.floor((C.poison||0)/2):0,z:r5('掌')?Math.floor(wsOf('掌')/2):0};/* 木、掌五件：一半毒层、破甲带到下一只普通妖兽 */bossRec(m,1);const _g0=growPre(m);mstatRec(m);koWin(m);if(wildMon(m))S.hp=Math.min(maxHp(),S.hp+maxHp()*TIAOXI);/* v0.151 调息 */S.meta.st.kills++;if(m.boss&&!m.war&&!m.jz&&!m.qy)zzRoll(null,.05,20,`斩${m.n}，得其镇压之印`,[ZZM.ta]);if(MAPS[3]&&MAPS[3].mons.includes(m.id))gwAwk('水');{const tot=Object.values(C.fd||{}).reduce((a,b)=>a+b,0);if(tot>0&&C.ft>0){S.fights.unshift({n:m.n,t:+C.ft.toFixed(2),fd:{...C.fd}});S.fights.length=Math.min(S.fights.length,10)}}
const g=rnd(m.gold[0],m.gold[1]);S.gold+=g;if(GN())GN().gold+=g;S.loot=S.loot||{g:0,n:0,it:{}};S.loot.g+=g;S.loot.n++;avBaseAdd(g);if(S.dgRun)S.dgRun.mg=(S.dgRun.mg||0)+g;
const got=[];SPL.filter(x=>x.boss===m.id).forEach(x=>{if(Math.random()<x.p)bookDrop(x,`${m.n}遗下一枚玉简`)});(m.drops||[]).forEach(([id,p,q])=>{if(isZsp(id)&&(S.dgRun||m.war||m.jz||m.qy))return;if(Math.random()<p*(1+(B.drop||0)+resB(m).drop)){const n=q*(killD(id)?mulN(killD(id)):1);if(add(id,n)){avBaseAdd(avDropV(id,q));got.push(ITEMS[id].n+(n>1?'×'+n:''));S.loot.it[id]=(S.loot.it[id]||0)+n;if(!gains)FX.push({k:'item',id})}}});
if(m.id==='shanxiao'&&S.bt<1&&(S.bank.yd1||0)+(S.st.acts.x2||0)<3){add('yd1',1);if(!gains)log('得一阶妖丹（新手保底）','good')}
if(m.gd){const pk='yb:'+m.gd[0];S.pity=S.pity||{};S.pity[pk]=(S.pity[pk]||0)+1;if(Math.random()<m.gd[1]*(1+(B.drop||0))||S.pity[pk]>=Math.ceil(3/m.gd[1])){S.pity[pk]=0;dropYb(m.gd[0],m)}}spDrop(m);zspFirst(m);const first=!S.kills[m.id];growWin(m,first,_g0);S.kills[m.id]=(S.kills[m.id]||0)+1;if(first&&!S.dgRun){const mi=mapOfMon(m.id),mp=MAPS[mi],zi=mp&&mp.zs?zOfMon(m.id)+1:0;if(zi&&!m.boss&&zi<mp.zs.length&&zKey(mp,zi)===m.id&&((S.zo||{})[mi]||0)<zi){log(`打赢了${m.n}，${mp.n}的${mp.zs[zi].n}可以去了`,'good');force=true}}if(typeof smpKill==='function')smpKill(m,first);S.st.kills++;resKill(m);if(!m.war&&!m.jz&&!m.qy)qyRoll({sk:'combat'});qyWin(m);qlPt('jian',1);if(C.zh)xhPt(1);C.zh=0;if(KEYDROP[m.id]){const [k,p,why]=KEYDROP[m.id];if(!has(k)){S.pity=S.pity||{};S.pity[k]=(S.pity[k]||0)+1;if(Math.random()<p||S.pity[k]>=Math.ceil(2.5/p)){S.pity[k]=0;add(k,1);log(`${why}！秘境「${DGS.find(d=>d.key===k).n}」已出现在秘境列表`,'good');force=true}}}S.meta.codex.mons[m.id]=1;
if(C.lastEl&&C.lastEl!=='魂')S.st.elKills[C.lastEl]=(S.st.elKills[C.lastEl]||0)+1;
const tot=Object.values(C.dmgBy).reduce((a,b)=>a+b,0)||1;const xpv=m.xp;
killXp(m);/* 炼体、炼法只能自己修行，斗法不加经验 */for(const k in C.dmgBy)if(k!=='ti'&&k!=='fa')gainXp(k,xpv*C.dmgBy[k]/tot);
if(C.taken>=3000)S.st.bigFight=1;
S.beasts.filter(b=>b.role==='fight').forEach(b=>beastXp(b,Math.ceil(xpv/10)));
gfGrow('war',mstM());
useWar();cntUse('combat',0,S.act);
// 收服
const tfu=S.tame&&!m.boss&&!m.nt&&S.beasts.length<beastCap()?tameFu(m):null;
if(tfu){fuTake(m);const ch=Math.min(.8,.25+L('yushou')*.01+resB(m).tame);if(Math.random()<ch){const b=addBeast(m.id);if(b){gainXp('yushou',m.xp);log(`收服了一只${m.n}！`,'good');force=true}}else if(!gains)log(`${m.n}挣脱了御兽符`)}
// 宗门差事
// 顿悟
if((m.boss&&first)||S.hp<maxHp()*.15){if(Math.random()<.1){if(S.xp.cult>=cultCap()){S.dun=Math.min(.2,S.dun+.05);log(`生死之间，你忽有所悟，瓶颈松动（渡劫雷威 -${pct(S.dun)}）`,'good')}else{gainXp('cult',m.xp*2);log('战中顿悟，修为大涨！','good')}}}
if(!gains&&!m.war&&!m.yw&&!m.cc)log(`斩杀${m.n}，得灵石 ${g}${got.length?'、'+got.join('、'):''}`,got.length?'good':'');
if(m.boss&&first)force=true;
if(m.id==='sect_rival'||m.id==='zongzhu'){becomeLeader(m.id==='zongzhu'?'cuan':'ji');stop();return}
if(m.yw){C.mon=null;if(!gains)FX.push({k:'kill'});ywWin(m);S.fq.on?halt():stop();return}if(m.cc){C.mon=null;if(!gains)FX.push({k:'kill'});if(S.ccDef&&S.ccDef.v===m.cc){S.ccDef=null;ccInvGo(true)}else ccWin(m);S.fq.on?halt():stop();return}if(m.jz){C.mon=null;if(!gains)FX.push({k:'kill'});jzWin(m);return}if(m.war){C.mon=null;C.resp=1.2;dirty=true;if(!gains)FX.push({k:'kill'});warKill(m);return}
if(!gains)FX.push({k:'kill'});
if(m.boss&&!m.war&&!m.jz&&!['sect_rival','zongzhu'].includes(m.id))bossKill(m);else if(!m.boss)bossCount(m);
if(S.dgRun){const d=DGS.find(x=>x.id===S.dgRun.id);S.dgRun.i++;const len=d.list.length+(S.dgRun.hidden?1:0);let lfOut=false;if(S.dgRun.i>=len){dgChest(d);S.dgRun.i=0;S.dgRun.hidden=L('shen')>=d.hidden?.shen;const lf='lf'+(d.req+1);if(has(lf))add(lf,-1);else lfOut=true}if(lfOut){C.mon=null;dirty=true;dgLeave(d);return}const nm=curMon();if(nm)S.act.id=nm.id}
C.mon=null;C.resp=1.2;C.gx=1;dirty=true}
function dgHiddenChest(){const d=DGS.find(x=>x.id===S.dgRun.id);GSRC=d.n+' · 隐藏关卡';const got=[];(d.hidden.loot||[]).forEach(([id,p,q])=>{if(id==='xuehe_clue'&&S.clue)return;if(Math.random()<p){add(id,q);got.push(ITEMS[id].n);if(id==='xuehe_clue'){S.clue=true;log('隐藏关卡的残碑上刻着「血河」二字……隐藏秘境「血河秘境」已出现。','good')}}});
log(`隐藏关卡的宝藏：${got.length?got.join('、'):'空空如也'}`,'good');S.dgRun.i++;const nm=curMon();if(nm)S.act.id=nm.id;C.resp=1;force=true}
function dgChest(d){GSRC=d.n+' · 宝箱';
const g=rnd(d.gold[0],d.gold[1]);S.gold+=g;if(GN())GN().gold+=g;avBaseAdd(g);
const got=[];SPL.filter(x=>x.dg===d.id).forEach(x=>{if(!S.dgc.firsts[d.id]||Math.random()<x.p)bookDrop(x,'宝箱里有一枚玉简')});d.loot.forEach(([id,p,q])=>{if(Math.random()<p*(1+(B.drop||0)*.5)){if(add(id,q)){got.push(ITEMS[id].n);avBaseAdd(avDropV(id,q))}}});
if(d.beast&&Math.random()<.05&&S.beasts.length<beastCap()){const m=MONM[d.beast];if(!tameFu(m))log(`宝箱后窜出一只${m.n}幼崽，你身上没有${ITEMS[tameNeed(m)].n}，被它跑了`,'warn');else if(addBeast(m.id)){fuTake(m);got.push(m.n+'幼崽（用了一张御兽符）')}}
if(PUDG[d.id])puRoll('pu_taigu',PUDG[d.id],`${d.n}宝箱底层压着一卷太古剑谱`);if(ZCDG[d.id]&&!S.gear.some(x=>x.b===ZCDG[d.id]))puRoll('pu_'+ZCDG[d.id],.1,`${d.n}宝箱夹层里藏着一卷${GEAR[ZCDG[d.id]].n}器谱`);if(DGRELIC[d.id]){const id=DGRELIC[d.id];S.pity=S.pity||{};S.pity[id]=(S.pity[id]||0)+1;if(Math.random()<.25||S.pity[id]>=4){S.pity[id]=0;add(id,1);got.push(ITEMS[id].n);if(!gains)log(`宝箱深处埋着一截${ITEMS[id].n}，可在炼器里修复`,'good')}}
S.dgc.clears[d.id]=(S.dgc.clears[d.id]||0)+1;S.dgc.last=S.dgc.last||{};S.dgc.last[d.id]={ok:1,t:S.time};
/* 规格 19：记下本体这一趟完整通关的用时和沿途小怪灵石，供身外化身折算 */
if(S.dgRun&&S.dgRun.id===d.id&&S.dgRun.t0!=null){S.dgc.rec=S.dgc.rec||{};S.dgc.rec[d.id]={t:Math.max(10,Math.round(S.time-S.dgRun.t0)),mg:S.dgRun.mg||0};S.dgRun.t0=S.time;S.dgRun.mg=0}
S.meta.st.dg++;if(!S.dgc.firsts[d.id]){S.dgc.firsts[d.id]=1;(TSDGS[d.id]||[]).forEach(b=>tsGive(b,`首次通关${d.n}`));if(d.first.gf)learnGf(d.first.gf,`首次通关${d.n}，得传承《${GFM[d.first.gf].n}》！`);}
log(`通关${d.n}！宝箱：${fmt(g)} 灵石${got.length?'、'+got.join('、'):''}`,'good');force=true}

/* ---------- 突破与渡劫 ---------- */
function checks(){const c=S.xp.cult>=cultCap();if(S.bt>=4&&jieT(4)!=null)return [];return [{t:`修为达到${REALMS[S.bt].n}大圆满`,ok:c}]}
/* 能否轮回：化神并渡过圆满劫 */
const canAsc=()=>S.bt>=4&&jieT(4)!=null;
/* ================= 天劫 =================
   每道雷依次经过：护法阵吸收 → 减免（相乘，最低保留两成五）→ 法衣防御 → 灵力护盾 → 护身符 → 气血。
   每层挡了多少都记下来，结算时逐项列出。 */
const TBREST=8,SHR=1;/* 燃灵：1 点灵力化 1 点护盾 *//* 每道雷蓄势秒数 */
const tribMul=c=>Math.max(.25,(1-redT())*(c.usePill?.85:1)*(1-Math.min(.5,B.trib||0))*(c.war?.8:1));
const fuDefs=()=>Object.keys(ITEMS).filter(k=>ITEMS[k].fk==='def'&&has(k)).sort((a,b)=>ITEMS[b].pw-ITEMS[a].pw);
const fuShield=k=>Math.round(ITEMS[k].pw*(1+L('fu')*.02)*(1+(B.fu||0)));
const tribPill=()=>['zhuji','jinyuan','ningying','huashen','huashen'][S.bt];
const bF=(k,f)=>BOLTN[k][4].includes(f);
const shenRed=()=>Math.min(.5,L('shen')/200);
const dxBase=()=>Math.round((200+L('shen')*12)*(S.daoe&&S.daoe.includes('daoxin')?1.3:1));
/* v0.115 九种兵器都能斩雷（25A 前法修都持剑）：法器按同阶剑的攻击折算 */
const wCutAtk=()=>{const g=eqG('weapon');if(!g)return 0;if(armed())return wAtk();const st=gStat(g);if(st.atk)return wAtk();const t=Math.min(6,gT(g));return wAtk()+st.sp/WSP[t-1]*GEAR[SWB[t-1]].atk};
const swordCut=P=>eqG('weapon')&&!(S.jz&&S.jz.in)?Math.round(Math.min(Math.round(P*.2),Math.round(wCutAtk()*3))*(1+jzB().cut)):0;
const rootAff=k=>{const e=BOLTN[k][2];return e&&S.root.includes(e)?.15:0};
function tribNew(sim,tier){aidMute();const TB=TRIB[S.bt],usePill=has(tribPill()),useZ=has('z_hufa'),useHf=!!TB.small&&has('fu_hufa'),usePf=!!hufaPup();tier=tier==null?(S.jieSel||0):tier;
const T={sim,bt:S.bt,tier,useHf,usePf,cut:jieCut(useHf,usePf),i:0,t:0,hp:maxHp(),mp:maxMp(),hpMax:maxHp(),mpMax:maxMp(),usePill,useZ,war:S.pups.some(p=>p.fight),
zd:useZ?Math.round(TB.z*(1+L('zhen')*.012)):0,zMax:0,msh:0,fsh:0,bsh:0,auto:true,cdF:0,fuUsed:[],food:0,heal:0,cuiti:0,burn:0,seal:0,
dx:dxBase(),dxMax:dxBase(),
tot:{p:0,j:0,g:0,z:0,r:0,d:0,m:0,f:0,hp:0},ev:[],bolts:[],pow:[],done:false,ok:false,
fu:fuDefs().reduce((o,k)=>(o[k]=S.bank[k],o),{}),fd:S.food&&has(S.food)?S.bank[S.food]:0};
T.zMax=T.zd;const list=[...TB.b[tier]];
/* 劫后感悟每层 -5%；降雷威（功法、顿悟、单灵根、护法符、护法傀）最多 -10%，只降天雷不降心魔 */
const ws=1-Math.min(4,S.jw||0)*.05;T.pow=list.map(([p,k])=>[Math.round(p*ws*(k==='xin'?1:1-T.cut)),k]);T.hasDx=list.some(b=>b[1]==='xin'||bF(b[1],'h'));return T}
/* 一道雷落下，r 为雷势浮动。层层抵挡，各层挡了多少记在 L1 */
function tribStrike(T,r){const [P0,k]=T.pow[T.i],P=Math.round(P0*r),L1={i:T.i,k,P,j:0,g:0,z:0,r:0,d:0,m:0,f:0,hp:0};let x=P;
if(bF(k,'x')){/* 心魔：神识减免 → 灵力护盾挡一半 → 道心 */const sr=Math.round(x*shenRed());x-=sr;L1.r=sr;const ma=Math.min(T.msh+T.bsh,Math.round(x*.5));let left=ma;const ub=Math.min(T.bsh,left);T.bsh-=ub;left-=ub;T.msh-=left;x-=ma;L1.m=ma;x=Math.max(0,Math.round(x));T.dx-=x;L1.dxd=x;T.xmDx=T.dx/T.dxMax/* 心魔一段过后剩下的道心 */}
else{const pi=bF(k,'p');
const ja=swordCut(x);x-=ja;L1.j=ja;
const ga=Math.round(x*rootAff(k));x-=ga;L1.g=ga;
const za=Math.min(T.zd,Math.round(x*(pi?.175:.35)));T.zd-=za;x-=za;L1.z=za;
const rm=Math.round(x*(1-tribMul(T)));x-=rm;L1.r=rm;
const da=Math.min(Math.round(aDef()*2*(pi?.5:1)),Math.round(x*.25));x-=da;L1.d=da;
const ba=Math.min(T.bsh,x);T.bsh-=ba;x-=ba;const ma=Math.min(T.msh,x);T.msh-=ma;x-=ma;L1.m=ma+ba;L1.bl=ba;
const fa=Math.min(T.fsh,Math.round(x*.6));T.fsh-=fa;x-=fa;L1.f=fa;
x=Math.max(0,Math.round(x));T.hp-=x;L1.hp=x;
if(bF(k,'d')){const dr=Math.min(T.mp,Math.round(P*.3));T.mp-=dr;L1.mpd=dr}
if(bF(k,'h')){const dd=Math.round(P*.25*(1-shenRed()));T.dx-=dd;L1.dxd=dd}
if(bF(k,'s'))T.seal=TBREST;if(bF(k,'b'))T.burn=4}
for(const q of ['j','g','z','r','d','m','f','hp'])T.tot[q]+=L1[q];T.tot.p+=P;T.bolts.push(L1);T.i++;
if(T.hp>0&&T.dx>0&&!bF(k,'x')&&!T.seal){const ct=Math.round(T.hpMax*Math.min(.08,L('ti')/1000));if(ct>0){T.hp=Math.min(T.hpMax,T.hp+ct);T.cuiti+=ct;L1.ct=ct}}
if(!T.sim)T.ev.push({k:'hit',b:L1});
if(T.hp<=0||T.dx<=0){T.done=true;T.ok=false;T.xmFail=T.dx<=0}else if(T.i>=T.pow.length){T.done=true;T.ok=true}return L1}
/* 预估下一道雷落到护盾层时还剩多少 */
function tribNeed(T,r=1){const [P0,k]=T.pow[T.i];let x=P0*r;if(bF(k,'x'))return x*(1-shenRed());const pi=bF(k,'p');x-=swordCut(x);x*=1-rootAff(k);x-=Math.min(T.zd,x*(pi?.175:.35));x*=tribMul(T);x-=Math.min(aDef()*2*(pi?.5:1),x*.25);return Math.max(0,x)}
/* 手动或自动的应劫手段 */
function tribEat(T){if(!T.fd||T.hp>=T.hpMax||T.seal>0)return false;const h=ITEMS[S.food].heal;T.fd--;T.food++;const hv=Math.min(h,T.hpMax-T.hp);T.heal+=hv;if(!T.sim)T.ev.push({k:'heal',v:hv});T.hp=Math.min(T.hpMax,T.hp+h);T.cdF=1.5;if(!T.sim){add(S.food,-1);S.st.pill=1;FX.push({k:'heal'})}return true}
function tribBurn(T,amt){amt=Math.min(T.mp,Math.round(amt));if(amt<=0)return false;T.mp-=amt;T.msh+=Math.round(amt*SHR);if(!T.sim)T.ev.push({k:'burn',v:Math.round(amt*SHR)});return true}
function tribFu(T){const k=Object.keys(T.fu).filter(k=>T.fu[k]>0).sort((a,b)=>ITEMS[b].pw-ITEMS[a].pw)[0];if(!k)return false;T.fu[k]--;T.fsh+=fuShield(k);T.fuUsed.push(k);if(!T.sim)T.ev.push({k:'fu',v:fuShield(k),n:ITEMS[k].n});if(!T.sim)add(k,-1);return true}
/* 自动应劫：疗伤、燃灵成盾、危急时祭符 */
function tribAuto(T,ph){if(T.hp<T.hpMax*.6&&T.cdF<=0)tribEat(T);
if(ph>=.75&&!T.prep){T.prep=true;const k=T.pow[T.i][1],xin=bF(k,'x'),need=tribNeed(T,1.05),last=T.i===T.pow.length-1||bF((T.pow[T.i+1]||[0,'lei'])[1],'x');
if(xin){const gap=need-T.dx*.7;if(gap>0)tribBurn(T,Math.min(gap*2-T.msh,T.mp))}
else{if(T.fsh<need*.6&&(need-T.msh-T.bsh>T.hp*.5||last))tribFu(T);
const keep=T.hasDx&&T.pow.slice(T.i+1).some(b=>bF(b[1],'x'))?.4:.2;
const gap=need-T.msh-T.bsh-Math.min(T.fsh,need*.6);if(gap>0)tribBurn(T,Math.min(gap/SHR,T.mp-T.mpMax*keep))}}}
/* 每 dt 秒推进一次 */
function tribStep(T,dt){if(T.done)return;T.t+=dt;T.cdF-=dt;
if(T.seal>0)T.seal-=dt;else T.hp=Math.min(T.hpMax,T.hp+T.hpMax*.01*dt);T.mp=Math.min(T.mpMax,T.mp+T.mpMax*MPB.trib*dt);
if(T.burn>0){const b=T.hpMax*.03*Math.min(dt,T.burn);T.burn-=dt;T.hp-=b;T.burnT=(T.burnT||0)+b;if(T.hp<=0){T.done=true;T.ok=false;T.burnDie=true;return}}
const ph=T.t/TBREST;if(T.auto)tribAuto(T,ph);if(T.t>=TBREST){T.t=0;T.prep=false;return tribStrike(T,T.sim?T.simR:.97+Math.random()*.06)}}
/* 渡劫预估：按自动应劫跑一遍 */
function tribSim(r,tier){const T=tribNew(true,tier);T.simR=r;let g=0;while(!T.done&&g++<9999)tribStep(T,.25);return T}
/* 推演按雷势浮动的两端（±3%）和正中各跑一遍 */
function tribEst(tier){if(!TRIB[S.bt])return null;const a=tribSim(1,tier),w=tribSim(1.03,tier),b=tribSim(.97,tier);return {a,w,b,hp:maxHp()}}
/* 余力：气血与道心取低 */
const tribLeft=T=>Math.min(T.hp/T.hpMax,T.hasDx?T.dx/T.dxMax:1);
const tribRate=T=>!T.ok?'渡劫失败':T.tot.hp===0&&tribLeft(T)>=.5?'毫发无伤':tribLeft(T)>=.5?'从容渡劫':tribLeft(T)>=.1?'有惊无险':'险象环生';
/* 实战：开始 / 推进 / 结束 */
/* 账簿：每 20 秒记一次快照，保留最近 15 分钟，用来算实测每小时收益 */
let LED=[];function ledSnap(){LED.push({t:S.time,g:S.gold,xp:{...S.xp},b:{...S.bank},k:S.st.kills});const cut=S.time-900;while(LED.length>2&&LED[0].t<cut)LED.shift()}
function ledRates(){if(LED.length<2)return null;const a=LED[0],z=LED[LED.length-1],h=(z.t-a.t)/3600;if(h<1/60)return null;const xp={},it={};
for(const k in z.xp){const d=(z.xp[k]||0)-(a.xp[k]||0);if(d>0)xp[k]=d/h}const ks=new Set([...Object.keys(a.b),...Object.keys(z.b)]);ks.forEach(k=>{const d=(z.b[k]||0)-(a.b[k]||0);if(d)it[k]=d/h});
return {min:(z.t-a.t)/60,gold:(z.g-a.g)/h,kills:(z.k-a.k)/h,xp,it}}
/* 灵力收支（斗法中）：全力放每秒要多少、每秒回多少、能放出几成 */
/* 一轮：把整条顺序放一遍要多久、耗多少灵力和战意（不算垫手） */
function ordStat(){let t=0,zy=0;const mp=[];ordOn().forEach(x=>{const sp=SPLM[x.id];if(sp.cc&&ccSealed(sp.cc,2))return;t+=spT(x.id);if(x.k==='wu')zy+=zyPay(sp);else mp.push([sp.n,spPay(sp)])});return {t,zy,mp,mpS:mp.reduce((a,x)=>a+x[1],0)}}
function mpBudget(){const mx=maxMp(),rg=mpRegen(true),o=ordStat();let sp=0;const ls=[];if(o.t>0)o.mp.forEach(([n,c])=>{const v=c/o.t;sp+=v;ls.push([n,c,v])});
return {mx,rg,sp,net:rg-sp,ls,first:sp>rg?mx/(sp-rg):Infinity,out:sp?Math.min(1,rg/sp):1}}
let TRB=null;
/* 渡劫中途关掉网页：退回阵盘和破境丹，当作没渡 */
if(S.tribPend){if(S.tribPend.p)add(S.tribPend.p,1);if(S.tribPend.z)add('z_hufa',1);if(S.tribPend.hf)add('fu_hufa',1);if(S.tribPend.pf)S.pups.push({u:S.uid++,kind:'hufa',tier:S.tribPend.pf,corpse:0,dur:100,job:null,prog:0,fight:false});S.tribPend=null;setTimeout(()=>log('上次渡劫中途离开，劫云散去，阵盘与丹药已退回。','warn'),0)}
function tribStart(){if(selfMarch()){log('宗主亲征中，回山后再渡劫','warn');return}const cs=checks();if(!cs.length||!cs.every(c=>c.ok)||TRB||!TRIB[S.bt])return;const T=tribNew(false);if(T.usePill)add(tribPill(),-1);if(T.useZ)add('z_hufa',-1);if(T.useHf)add('fu_hufa',-1);let pf=0;if(T.usePf){const p=hufaPup();pf=p.tier;S.pups=S.pups.filter(x=>x!==p)}S.tribPend={p:T.usePill?tribPill():null,z:T.useZ,hf:T.useHf,pf};if(C.mon)stop();TRB=T;S.meta.st.tribTry=(S.meta.st.tribTry||0)+1;force=dirty=true}
function tribTick(dt){const T=TRB;if(!T||T.done)return;const r=tribStep(T,dt);if(r)force=true;if(T.done)tribEnd()}
/* 渡劫差异化：按这次渡劫靠什么扛过来，得到对应的劫后收获（本世累计，每次渡劫可得多项） */
const TGK={jian:{n:'剑胚淬雷',c:T=>T.tot.j>=T.tot.p*.15&&!!eqG('weapon'),d:'兵器斩下一成五以上的雷力',g:'所用兵器淬雷一次：属性 +8%（每件最多三次）'},
lei:{n:'引雷入体',c:T=>T.tot.g>=T.tot.p*.12,d:'灵根化去一成二以上的雷劲',b:{el_金:.05,mpRegen:.05}},
ti:{n:'雷劫淬体',c:T=>L('ti')>=40&&T.cuiti>=T.hpMax*.2,d:'炼体 40 级以上，淬体回复超过两成气血',b:{hpp:.04,red:.01}},
xin:{n:'道心通明',c:T=>T.hasDx&&T.dx>=T.dxMax*.6,d:'心魔劫后道心仍有六成',b:{xp_shen:.05,bt:.01}},
fa:{n:'燃灵御雷',c:T=>T.tot.m>=T.tot.p*.3,d:'灵力燃成的护盾挡下三成以上',b:{spell:.03,xp_fa:.05}},
zhen:{n:'阵悟天机',c:T=>T.tot.z>=T.tot.p*.15,d:'护法大阵挡下一成五以上',b:{zch:.1,xp_zhen:.05}},
fu:{n:'符悟雷文',c:T=>T.tot.f>=T.tot.p*.1,d:'符箓挡下一成以上',b:{fu:.1,xp_fu:.05}},
dan:{n:'药力化劫',c:T=>T.food>=3,d:'劫中服丹三次以上',b:{xp_alch:.05,hpp:.02}}};
function tribGain(T){const got=[];S.tg=S.tg||{};for(const k in TGK){const g=TGK[k];if(!g.c(T))continue;if(k==='jian'){const w=eqG('weapon');if(!w||(w.jl||0)>=3)continue;w.jl=(w.jl||0)+1;got.push(`${g.n}：「${gName(w)}」第 ${w.jl} 次淬雷，属性 +8%`);continue}S.tg[k]=(S.tg[k]||0)+1;got.push(`${g.n}：${fxText(g.b)}`)}if(got.length){recalc();log('劫后收获：'+got.join('；'),'good')}return got}
function tribEnd(){const T=TRB,next=REALMS[T.bt+1],TB=TRIB[T.bt];S.tribPend=null;if(T.usePill||T.food)S.st.pill=1;/* 劫中服丹、破境丹（成败都算）都破「不服丹」 */S.mp=Math.max(0,Math.round(T.mp));
S.st.tribDmg=(S.st.tribDmg||0)+T.tot.hp;S.st.zhan=(S.st.zhan||0)+T.tot.j;
if(!T.ok){S.hp=1;S.jw=Math.min(4,(S.jw||0)+1);log(`渡${TB.n}失败，身受重伤。劫后感悟 ${S.jw} 层：下次天雷 -${S.jw*5}%`,'warn');force=dirty=true;return}
S.meta.st.trib++;gwAwk('金');if(tribLeft(T)<.1)S.st.tribLow=1;S.jw=0;if(T.hasDx&&T.dx>=T.dxMax*.5)S.st.xinOk=1;if(T.bt===3&&T.xmDx>=.3)S.st.xmDx=1;if(T.tot.m>T.tot.p*.3)S.st.wanfa=1;if(T.tot.hp===0)S.st.wushang=1;
const tx=Math.round(T.tot.hp*2);if(tx)gainXp('ti',tx);T.tx=tx;T.rate=tribRate(T);S.meta.tribR=S.meta.tribR||{};S.meta.tribR[T.bt]=T.rate;
let extra='';const fb=S.beasts.find(b=>b.role==='fight'&&b.tier>=2&&b.tier<4);if(fb){if(fb.lv>=bLvCap(fb)){evoUp(fb);extra=`<p>${bName(fb)}陪你扛过天劫，不耗兽丹进化为「${BTN[fb.tier]}」！</p>`}else{const l=fb.lv;fb.lv=Math.min(bLvCap(fb),l+5);fb.hp=bMaxHp(fb);extra=`<p>${bName(fb)}陪你扛过天劫，长了 ${fb.lv-l} 级。</p>`}}
{const tg=tribGain(T);if(tg.length)extra+=`<h4>劫后收获</h4><ul class="tl">${tg.map(x=>`<li>${x}</li>`).join('')}</ul>`}
if(TB.yuan){const gx=jieGrant(4,T.tier);if(T.tier>=2){zcGive('zc_jieyun','化神圆满劫扛过最高一档');S.meta.jyRe=1;S.jyReT=1}S.dun=0;S.hp=maxHp();S.mp=maxMp();log(`渡过圆满劫，成就${JIE[4].names[T.tier]}。可以去轮回页轮回转世了。`,'good');T.okHtml=`<h3>圆满劫已渡</h3>${extra}${gx}<p>道果已成，可以去轮回页轮回转世。</p>`;force=dirty=true;return}
if(typeof smpTrib==='function')extra+=smpTrib(T.bt);T.okHtml=finishBreak(T.usePill,extra,true,T.tier);force=dirty=true}
function tribClose(){const T=TRB;TRB=null;if(T&&T.ok&&T.okHtml){FX.push({k:'bt'});modal(T.okHtml)}force=dirty=true}
/* v0.90 起五次突破都是劫：筑基、金丹为小劫 */
function breakthrough(){tribStart()}
/* 突破成功的共同收尾，返回成功弹窗内容 */
function finishBreak(usePill,extra,noFx,tier){if(usePill)S.st.pill=1;const next=REALMS[S.bt+1],bi=S.bt;
S.bt++;let gx=jieGrant(bi,tier||0);if(S.bt===3&&!S.pups.some(p=>p.kind==='yy')){S.pups.push({u:S.uid++,kind:'yy',tier:5,corpse:0,dur:100,job:null,prog:0,fight:false});gx+='<p>元婴可离体：多了一个<b>元婴分身</b>，可替你修炼体、炼法、神识（不超过本体修炼等级，在右栏「同时在做」里差遣）。</p>'}if(S.bt===4)gx+='<p>化神之后，可于修炼页参悟一条大道（法则），随修为精进逐层领悟。化神大圆满后还要渡圆满劫，渡过才能轮回。</p>';S.dun=0;capLogged=false;S.hp=maxHp();S.mp=maxMp();
const okHtml=(`<h3>渡劫成功</h3>${extra}<p>你踏入了 <b>${next.n}</b> 境界！伤害 ×${rm().toFixed(2)}，气血上限 +100。</p><p></p><div class="unl"><span>${sysIcon('combat')}新地图「${MAPS[S.bt].n}」</span><span>${sysIcon('zs')}招位上限 +1（法位随炼法、武位随炼体）</span>${S.bt===2?`<span>${sysIcon('dao')}大道雏形</span>`:''}${S.bt===4?`<span>${sysIcon('kui')}身外化身傀儡图</span>`:''}</div>${(()=>{const ks=Object.keys(GATE).filter(k=>GATE[k]===S.bt);return ks.length?`<ul class="unl2">${ks.map(k=>`<li>${sysIcon(k)}<b>${(SK[k]&&SK[k].n)||({sect:'宗门',dong:'洞府',dg:'秘境',dao:'道果'}[k])}</b><span>${SYSLINE[k]||''}</span></li>`).join('')}</ul>`:''})()}${gx}`);
log(`突破成功，晋入${next.n}！`,'good');if(S.law&&lawPts()>0&&!gains)log(`${LAWM[S.law].n}领悟第 ${lawPts()} 层`,'good');if(!noFx)FX.push({k:'bt'});recalc();checkDao();return okHtml}


/* ---------- 道果 ---------- */
function checkDao(){DAO.forEach(d=>{if(!S.dao.includes(d.id)&&d.c(S)){S.dao.push(d.id);gotIt('dao',d.id,{r:2,w:d.d});log(`道果成就：「${d.n}」！去道果页装配。`,'good');force=true}})}
const daoSlots=()=>1+S.bt;

/* ---------- 宗门 ---------- */
function genQuest(){
const sc=curSect(),kq=sc?sc.kq:.4;if(Math.random()>=kq){const pool=[];(sc&&sc.qs&&Math.random()<.75?sc.qs:['herb','wood','mine','alch','forge','fu']).forEach(k=>ACT[k].forEach(a=>{if(!canDo(a)&&a.out)pool.push(a)}));
const a=pick(pool),id=Object.keys(a.out)[0],craft=!GATHER.includes(a.sk),n=craft?rnd(2,5):rnd(10,30),v=ITEMS[id].v;return {t:'item',id,n,c:Math.ceil(v*n*.6)+5,g:Math.ceil(v*n*.8)}}
const pool=MON.filter(m=>!m.boss&&MAPS.some(x=>x.mons.includes(m.id)&&x.req<=S.bt)),m=pick(pool),n=rnd(5,15);
return {t:'kill',id:m.id,n,start:S.kills[m.id]||0,c:Math.ceil(m.xp*n/12)+5,g:Math.ceil((m.gold[0]+m.gold[1])/2*n*.5)}}
const qProg=q=>q.t==='item'?(S.bank[q.id]||0):(S.kills[q.id]||0)-q.start;
function addContrib(n){S.sect.contrib+=n;S.sect.ctotal+=n}
function canPromote(){const r=S.sect.rank,nx=RANKS[r+1];return r<4&&nx&&S.sect.ctotal>=nx.at&&S.bt>=nx.bt}
function becomeLeader(how){
if(how==='cuan'){S.sect.ctotal=Math.floor(S.sect.ctotal/2)}
S.sect.rank=5;S.sect.own=true;
if(!S.meta.town)S.meta.town=newTown((curSect()||{n:'青岚宗'}).n,2);
if(how==='cuan'){S.meta.town.disc=Math.floor(S.meta.town.disc*.7);S.meta.town.sw=Math.max(0,S.meta.town.sw-30)}
modal(`<h3>${how==='cuan'?'篡位成功':'继任宗主'}</h3><p>${how==='cuan'?'你逼宫成功，老宗主黯然离去。一部分弟子不服而出走，宗门声望受损。':'你在宗门大比中力压群雄，老宗主将宗主令交到你手中。'}</p><p>宗门经营已开放。</p>`);
log(how==='cuan'?'你篡位成为宗主！':'你继任成为宗主！','good');force=true}
/* 开宗立派：命名、选址、理念，要筹备灵石与建材 */
const SITES=[{id:'qing',n:'青山福地',d:'灵田峰产出 +20%'},{id:'chi',n:'赤铜山脉',d:'矿脉、林场产出 +25%'},{id:'huo',n:'地火洞天',d:'丹堂、器堂产出 +20%'},{id:'shou',n:'万兽山谷',d:'灵兽守山战力翻倍'},{id:'lei',n:'雷鸣山脉',d:'宗主渡劫天雷减免 +3%'},{id:'dao',n:'海外仙岛',d:'外敌来犯的战力 -20%'}];
const IDEAS=[{id:'jing',n:'清静无为',d:'气运每次结算多 +1'},{id:'jian',n:'以剑证道',d:'宗门战力 +20%'},{id:'dan',n:'丹道济世',d:'丹堂产出 +30%'},{id:'fa',n:'万法归一',d:'藏经阁传承效果 +50%'},{id:'qiang',n:'弱肉强食',d:'击退外敌、吞并宗门所得库银翻倍'},{id:'qi',n:'百炼成宗',d:'器堂产出 +30%'},{id:'shou',n:'御兽立宗',d:'守山灵兽战力 +50%'},{id:'shang',n:'商道立宗',d:'库银收入 +20%'}];
/* 道统：自建宗门按理念走的长期路线。只有当前理念积累，改易理念后各路进度保留 */
const DTT=[300,1200,3500,8000,16000],DTN=['未立','初立','小成','大成','鼎盛','圆满'];
const DT={
jing:{n:'清静道统',src:'祖师殿等级、宗门气运、闭关的亲传弟子',role:'cult',pts:t=>t.b.zushi*2+t.qy/25,pb:{xp_cult:.04,xp_shen:.02},t3:'宗门气运不会低于 40',t5:{bt:.03,xp_all:.03}},
jian:{n:'剑道传承',src:'演武场等级、守山的亲传弟子、宗门战胜利',role:'guard',pts:t=>t.b.yanwu*2,pb:{melee:.03,crit:.005},t3:'演武场战力 ×1.50',t5:{dmg:.05,critDmg:.1}},
dan:{n:'丹道产业',src:'丹堂等级、丹堂的亲传弟子',role:'dan',pts:t=>t.b.dantang*2,pb:{xp_alch:.04,dbl_alch:.01},t3:'丹堂每次结算另产培元丹（丹堂等级 ÷ 3）',t5:{burnRed:.2,spd_alch:.1}},
qi:{n:'百炼传承',src:'器堂等级、器堂的亲传弟子',role:'forge',pts:t=>t.b.qitang*2,pb:{xp_forge:.04,quality:.1},t3:'器堂每次结算另产灵晶（器堂等级 ÷ 3）',t5:{dbl_forge:.05,quality:.3}},
shou:{n:'御兽传承',src:'灵兽峰等级、守山灵兽、灵田峰的亲传弟子',role:'farm',pts:t=>t.b.shoufeng*2+S.beasts.filter(x=>x.role==='guard').length*2,pb:{beast:.04,xp_yushou:.03},t3:'灵兽峰每次结算产兽丹（灵兽峰等级 ÷ 2）',t5:{beast:.1,cap:2}},
shang:{n:'商道',src:'占领的城池、经商的亲传弟子、库银收入',role:'trade',pts:t=>Object.keys(t.regions).filter(r=>(REGIONS.find(x=>x.id===r)||{}).t==='city').length*4+(t.lastInc||0)/40,pb:{sellp:.03},t3:'库银收入再 +25%',t5:{ordp:.2,sellp:.05}},
qiang:{n:'霸道',src:'占领的疆土、宗门战胜利、击退外敌',role:'guard',pts:t=>Object.keys(t.regions).length*2,pb:{mobDmg:.03,bossDmg:.02},t3:'外敌来犯时宗门战力 +30%',t5:{dmg:.05,steal:.02}},
fa:{n:'万法传承',src:'藏经阁等级、闭关的亲传弟子',role:'cult',pts:t=>t.b.cangjing*2,pb:{spell:.03,xp_fa:.03},t3:'藏经阁传承效果再 ×1.50',t5:{xp_all:.04,mpSave:.05}}};
/* 镇宗之宝：自建宗门的长期目标。信物要从宗门战、首领、百艺高阶里偶得（有保底），得到信物后才出现在宗门页；建成后随宗门跨世 */
const ZZB=[
{id:'jian',n:'镇宗神剑',ic:'sword',c:'#bfe8ff',key:'剑魄',kic:'sword',src:'宗门战获胜后在敌宗剑冢中得到',cost:{gold:30000,items:{xingding:30,lingjing:20}},rk:2,d:'宗门战力 +30%',b:{melee:.05,crit:.02}},
{id:'shu',n:'万年灵树',ic:'herb',c:'#7fcf7a',key:'建木种子',kic:'seed',sk:['herb'],src:'寻灵草 60 级后采药偶得',cost:{gold:20000,items:{jianmu:40,lingzhi:20}},rk:1,d:'灵田峰产出 ×1.50，每次结算另产九叶灵芝 1',b:{farm:.15}},
{id:'zhen',n:'护山大阵',ic:'pan',c:'#c890ff',key:'阵枢',kic:'pan',sk:['zhen'],src:'布阵 60 级后布阵偶得',cost:{gold:25000,items:{z_zhoutian:2,lingjing:20}},rk:1,d:'外敌来犯时宗门战力 ×1.50',b:{red:.03}},
{id:'quan',n:'天地灵泉',ic:'gem',c:'#7fd8ff',key:'灵泉眼',kic:'gem',sk:['mine'],src:'掘灵矿 60 级后采矿偶得',cost:{gold:25000,items:{xingding:20,lingjing:30}},rk:2,d:'亲传弟子成长 +30%，宗门气运每次结算 +1',b:{mpRegen:.1}},
{id:'ta',n:'炼妖塔',ic:'seal',c:'#e2483a',key:'镇妖印',kic:'seal',src:'斩杀首领偶得',cost:{gold:30000,items:{yaogu:100,yaohun:30}},rk:2,d:'每次结算产一阶妖骨 3、一阶妖血 2、二阶妖魂 1',b:{mobDmg:.05}},
{id:'bei',n:'悟道碑',ic:'stone',c:'#e8d8a8',key:'悟道石',kic:'stone',sk:['cult','shen'],src:'修炼或神识 60 级后偶有所悟',cost:{gold:40000,items:{lingjing:40,xingding:20}},rk:3,d:'藏经阁传承 ×1.50',b:{xp_all:.05}}];
const ZZM=Object.fromEntries(ZZB.map(z=>[z.id,z]));
ZZB.forEach(z=>{z.k='zk_'+z.id;ITEMS[z.k]={n:z.key,ic:z.kic,c:z.c,v:3000,zzk:1,d:`镇宗之宝「${z.n}」的信物，留在储物袋里即可，不可出售。去自建宗门的宗门页建造。来源：${z.src}（有保底）。`}});
const zzOn=(t,id)=>!!(t&&t.zz&&t.zz[id]);
function zzGet(z,why){add(z.k,1);log(`${why}，得「${z.key}」！可以在宗门页建造镇宗之宝「${z.n}」了`,'good');if(!gains)FX.push({k:'insight',t:`得 ${z.key}（${z.n}信物）`});force=true}
function zzRoll(sk,p0,pity,why,list){const t=S.meta.town;if(!t)return;(list||ZZB.filter(z=>(z.sk||[]).includes(sk)&&L(sk)>=60)).forEach(z=>{if(zzOn(t,z.id)||has(z.k))return;S.pity=S.pity||{};S.pity[z.k]=(S.pity[z.k]||0)+1;if(Math.random()<p0||S.pity[z.k]>=pity){S.pity[z.k]=0;zzGet(z,why||`${SK[sk].n}时偶有所得`)}})}
function zzBuild(id){const t=S.meta.town,z=ZZM[id];if(!t||!z||zzOn(t,id))return;if(!has(z.k)){log(`还没有「${z.key}」`,'warn');return}if((t.rk||0)<z.rk){log(`宗门品阶要到${TRANK[z.rk][0]}`,'warn');return}const g=z.cost.gold;if((t.gold||0)+S.gold<g){log(`需要 ${fmt(g)} 灵石（先用库银）`,'warn');return}const lack=Object.entries(z.cost.items).filter(([i,n])=>!has(i,n));if(lack.length){log('缺少 '+lack.map(([i,n])=>`${ITEMS[i].n} ×${n}`).join('、'),'warn');return}
{const f=Math.min(t.gold||0,g);t.gold-=f;S.gold-=g-f}Object.entries(z.cost.items).forEach(([i,n])=>add(i,-n));add(z.k,-1);t.zz=t.zz||{};t.zz[id]=1;recalc();log(`${t.name}立起镇宗之宝「${z.n}」！`,'good');if(!gains)FX.push({k:'insight',t:`立 镇宗之宝 ${z.n}`});force=true}
ITEMS.lg_seed={n:'洞天灵种',ic:'seed',c:'#9fe0a0',v:5000,zzk:1,use:'lgplant',d:'种在洞府灵眼处，长成洞天灵根。灵根一直生长（离线也长），{4|转世不枯萎，}越长加成越多。来源：寻灵草 50 级后采药偶得（有保底）。'};
const myTown=()=>S.sect&&S.sect.own&&S.meta.town||null;
const dtLv=(t,id)=>{const p=((t&&t.dt)||{})[id||(t&&t.idea)]||0;let l=0;while(l<5&&p>=DTT[l])l++;return l};
const dtOn=(t,id,l)=>t&&t.idea===id&&dtLv(t,id)>=l;
function dtPt(t,n){if(!t||!t.idea||!DT[t.idea]||n<=0)return;t.dt=t.dt||{};const l0=dtLv(t);t.dt[t.idea]=(t.dt[t.idea]||0)+n;const l=dtLv(t);if(l>l0){recalc();if(!gains)log(`${t.name}${DT[t.idea].n}进至「${DTN[l]}」`,'good')}}
function dtTick(t){const D=DT[t.idea];if(!D)return;dtPt(t,D.pts(t)+(t.dz||[]).reduce((a,d)=>a+(d.role===D.role?d.lv/10:0),0))}
const ideaCost=t=>2000*((t.rk||0)+1);
function ideaSet(id){const t=S.meta.town;if(!t||!IDEAS.find(x=>x.id===id))return;if(t.idea===id){log('这已是本宗理念，先在下拉菜单里选另一种','warn');force=true;return}const c=t.idea?ideaCost(t):0;if((t.gold||0)<c){log(`改易理念要 ${fmt(c)} 库银`,'warn');return}t.gold-=c;const o=IDEAS.find(x=>x.id===t.idea);t.idea=id;recalc();log(`${t.name}${o?`由「${o.n}」`:''}改立「${IDEAS.find(x=>x.id===id).n}」为宗门理念。${DT[id].n}${(t.dt||{})[id]?'接续前缘':'从头积累'}。`,'good');force=true}
const FOUNDC=()=>({gold:3000,items:[['zhu',100],['tongding',20]]});
const foundLack=()=>{const c=FOUNDC(),l=[];if(S.gold<c.gold)l.push(`灵石 ${fmt(c.gold)}`);c.items.forEach(([id,n])=>{if(!has(id,n))l.push(`${ITEMS[id].n} ×${n}`)});return l};
const tSite=t=>t&&t.site,tIdea=t=>t&&t.idea;
function selfFound(o){if(S.bt<2)return;if(!S.meta.town){o=o||{};if(foundLack().length)return;const c=FOUNDC();S.gold-=c.gold;c.items.forEach(([id,n])=>add(id,-n));
const nm=((o.name||'').trim().slice(0,6)||(S.daohao?S.daohao.slice(0,2):'长生'))+(o.suf||'宗');S.meta.town=newTown(nm,0);Object.assign(S.meta.town,{site:o.site||null,idea:o.idea||null,founder:S.daohao||'无名',founded:S.meta.lives,rk:0});
if(o.site==='lei')recalc()}
const was=curSect();S.sect.left=true;S.sect.own=true;S.sect.master=null;recalc();const t=S.meta.town,st=SITES.find(x=>x.id===t.site);
log(was?`你叛出${was.n}，于${st?st.n:'荒山'}开宗立派，立「${t.name}」。`:`你以散修之身于${st?st.n:'荒山'}开宗立派，立「${t.name}」。`,'good');
if(!gains)modal(`<h3>开宗立派</h3><p class="fdtx">你于${st?st.n:'荒山'}之巅立下山门，传道于天下。<br>自此，人界多了一座名为「<b>${t.name}</b>」的宗门。</p><ul class="tl"><li>开山祖师：${esc(t.founder)}</li>${st?`<li>立宗之地：${st.n}（${st.d}）</li>`:''}${t.idea?`<li>宗门理念：${IDEAS.find(x=>x.id===t.idea).n}（${IDEAS.find(x=>x.id===t.idea).d}）</li>`:''}<li>宗门品阶：九品 · 草创山门</li></ul>`);force=true}
/* 宗门品阶：九品到一品，按灵脉、声望、弟子、宗主境界、建筑总等级晋升 */
const TRANK=[['九品','草创山门'],['八品','小型宗门'],['七品','地方宗门'],['六品','一方势力'],['五品','名门大派'],['四品','一域霸主'],['三品','超级宗门'],['二品','修仙圣地'],['一品','人界仙门']];
const TRREQ=i=>({lm:[1,1,2,2,3,3,4,5,6][i],sw:[0,20,50,100,200,400,700,1000,1500][i],disc:[0,10,20,30,40,55,70,85,100][i],bt:[2,2,2,3,3,3,4,4,4][i],bl:[0,3,8,15,24,35,48,63,80][i],jd:[0,0,0,0,1,1,2,3,3][i]});
const tBl=t=>Object.values(t.b).reduce((a,b)=>a+b,0);
function trCheck(t,i){const r=TRREQ(i);return [['灵脉',t.lm,r.lm,'阶'],['声望',t.sw,r.sw,''],['弟子',t.disc,r.disc,'名'],['宗主境界',S.bt,r.bt,''],['建筑总等级',tBl(t),r.bl,''],...(r.jd?[['金丹以上核心弟子',(t.dz||[]).filter(d=>d.lv>40).length,r.jd,'名']]:[])].map(([n,v,need,u])=>[n,v,need,u,v>=need])}
function trTick(t){t.rk=t.rk||0;if(t.rk>=8)return;if(trCheck(t,t.rk+1).every(x=>x[4])){t.rk++;if(!gains)log(`${t.name}晋升${TRANK[t.rk][0]}宗门「${TRANK[t.rk][1]}」！收入 +${t.rk*8}%，居所上限 +${t.rk*5}`,'good');force=true}}
function newTown(name,l){const b={};TOWNB.forEach(x=>b[x.id]=l?Math.min(l,2):0);b.juchu=Math.max(1,b.juchu);return {name,lm:1,disc:l?20:5,qy:60,sw:l?30:5,b,tick:0,acc:0,regions:{},rivals:{},guard:[],pfight:true,ev:0,gold:l?3000:600}}
const townCap=t=>10+t.b.juchu*10+(t.rk||0)*5;
/* 每次结算（60 秒）的收支：弟子干活上缴、城池赋税、声望香火；俸禄每名弟子 1 灵石 */
function townFlow(t){const ts=[1,1.5,.7][Math.floor(t.tick/15)%3],cities=Object.keys(t.regions).filter(r=>(REGIONS.find(x=>x.id===r)||{}).t==='city').length;const inc=Math.round((4+t.disc*1.3*ts*(t.qy>=30?1:.6)+cities*15+t.sw*.2)*(1+(t.rk||0)*.08+allyN(t)*.1+(tIdea(t)==='shang'?.2:0)+(dtOn(t,'shang',3)?.25:0))+vassalInc(t));return {inc,out:t.disc,net:inc-t.disc}}
function townGive(n){const t=S.meta.town;if(!t)return;n=Math.min(n,S.gold);if(n<=0)return;S.gold-=n;t.gold=(t.gold||0)+n;t.owe=0;log(`拨给宗门 ${fmt(n)} 灵石`,'');force=true}
function townTake(n){const t=S.meta.town;if(!t)return;n=Math.min(n,t.gold||0);if(n<=0)return;t.gold-=n;S.gold+=n;log(`从宗门库银提取 ${fmt(n)} 灵石`,'');force=true}
function townPower(t){const g=S.beasts.filter(x=>x.role==='guard').length;return Math.round((t.b.yanwu*30*(dtOn(t,'jian',3)?1.5:1)+t.b.hushan*40+t.disc*2+dzPower(t)+g*50*(tSite(t)==='shou'?2:1)*(tIdea(t)==='shou'?1.5:1)+(t.pfight?power():0))*(1+(tIdea(t)==='jian'?.2:0)+(t.rk||0)*.1+(zzOn(t,'jian')?.3:0)))}
/* 宗门供养（规格 16）：自建宗门后在宗门页选档，每次结算从库银扣，不够用宗主灵石补，再不够降档；金丹以下不能供养 */
const GYN=['不供养','薄供','厚供','倾囊'],GYM=[1,1.2,1.4,1.7],GYD=[0,.1,.2,.35],GYE=[0,.05,.1,.15];
const GYC=[[0,2.5,7,16],[0,4.5,12,28],[0,8,22,48]];
const gyLv=t=>S.bt>=2?(t&&t.gy)||0:0;
const gyCost=l=>Math.round(GYC[clamp(S.bt-2,0,2)][l]*10000);
function gyPay(t){let l=gyLv(t);if(!t||!(t.gy>0))return;if(S.bt<2){t.gy=0;return}
const lo=l;while(l>0&&(t.gold||0)+S.gold<Math.round(gyCost(l)/60))l--;
if(l!==lo){t.gy=l;recalc();log(l?`库银和灵石都不够供养，宗门供养降到「${GYN[l]}」`:'库银和灵石都不够供养，宗门供养停了','warn')}
if(!l)return;const c=Math.round(gyCost(l)/60),a=Math.min(t.gold||0,c),b=c-a;t.gold=(t.gold||0)-a;if(b>0){S.gold-=b;if(GN())GN().gold-=b;mkLog('宗门',-b)}}
function gySet(l){const t=S.meta.town;if(!t)return;l=clamp(+l||0,0,3);if(S.bt<2)l=0;t.gy=l;recalc();if(l)log(`宗门供养「${GYN[l]}」：每小时耗 ${fmt(gyCost(l))} 灵石，弟子产出 ×${GYM[l]}，守宗防守 +${pct(GYD[l])}，弟子代劳效率 +${pct(GYE[l])}`,'');force=true}
const townDef=t=>Math.round((1+GYD[gyLv(t)])*(townPower(t)*(dtOn(t,'qiang',3)?1.3:1)*(zzOn(t,'zhen')?1.5:1)+t.b.hushan*40+RIVALS.reduce((a,V)=>a+(relOf(t,V.id)==='ally'?V.pow*.3:0),0)));
/* v0.122.4 外敌战力：每来一次强两成五，到「境界基数 ×（1 + 品阶 ×10%）」封顶。金丹起的基数与夺传承后的来犯（CCBASE）同一把尺子；以前没有上限，八十来次就滚到几十亿 */
const FOEBASE=[80,200,CCBASE[2],CCBASE[3],CCBASE[4]];
const foeCap=t=>FOEBASE[Math.min(4,S.bt)]*(1+(t.rk||0)*.1);
const foePow=(t,n)=>Math.round(Math.min(foeCap(t),80*1.25**Math.min(n,99))*(tSite(t)==='dao'?.8:1));
function townTick(){const t=S.meta.town;if(!t)return;t.tick++;gyPay(t);const gm=GYM[gyLv(t)];
const phase=Math.floor(t.tick/15)%3,ts=[1,1.5,.7][phase];
const need=TOWNB.reduce((a,x)=>a+(x.need||0)*t.b[x.id],0)||1;const eff=Math.min(1,(t.disc+t.b.kuidian*3)/need)*ts*(1+(t.b.cangjing*5*(tIdea(t)==='fa'?(dtOn(t,'fa',3)?2.25:1.5):1)*(zzOn(t,'bei')?1.5:1))/100);
const herbs=['ningl','chiyan','xuanbing','lingzhi'],ores=['chitong','xuantie','hanjing','xingchen'],woods=['zhu','wutong','leiji','jianmu'],ings=['tongding','tieding','handing','xingding'];
const tier=l=>Math.min(3,Math.floor(l/3));
const put=(id,n)=>{n=Math.floor(n);if(gm>1&&n>0){/* 供养加成：在原来的整数产出上乘，零头存着下次补，长期恰好是倍数 */t.gyc=t.gyc||{};const x=(t.gyc[id]||0)+n*(gm-1),e=Math.floor(x);t.gyc[id]=x-e;n+=e}if(n>0)add(id,n)};
const sm=k=>1+({herb:tSite(t)==='qing'?.2:0,ore:tSite(t)==='chi'?.25:0,craft:(tSite(t)==='huo'?.2:0)}[k]||0),dm=1+(tIdea(t)==='dan'?.3:0);
const dzm=r=>1+dzSum(t,r);put(herbs[tier(t.b.tianfeng)],t.b.tianfeng*3*eff*sm('herb')*dzm('farm')*(zzOn(t,'shu')?1.5:1));if(zzOn(t,'shu'))put('lingzhi',1);if(zzOn(t,'ta')){put('yaogu',3);put('yaoxue',2);put('yaohun',1)}put(ores[tier(t.b.kuangmai)],t.b.kuangmai*3*eff*sm('ore'));put(woods[tier(t.b.linchang)],t.b.linchang*3*eff*sm('ore'));
put('huichun',t.b.dantang*eff*sm('craft')*dm*dzm('dan'));put('juqi',Math.floor(t.b.dantang/2)*eff*sm('craft')*dm*dzm('dan'));put(ings[tier(t.b.qitang)],t.b.qitang*eff*sm('craft')*dzm('forge')*(tIdea(t)==='qi'?1.3:1));if(dtOn(t,'dan',3))put('huiyuan',t.b.dantang/3*eff);if(dtOn(t,'qi',3))put('lingjing',t.b.qitang/3*eff);if(dtOn(t,'shou',3))put('shoudan',t.b.shoufeng/2*eff);
const reg=Object.keys(t.regions);reg.forEach(r=>{const R=REGIONS.find(x=>x.id===r);if(R.t==='nest'){put('yaogu',2);put('yaorou',2)}});
/* 宗门库银：收入进库，俸禄从库里出，不动宗主自己的灵石 */if(t.gold==null)t.gold=600;const tf=townFlow(t);t.gold+=tf.inc;t.lastInc=tf.inc;t.lastOut=tf.out;
if(t.gold>=tf.out){t.gold-=tf.out;t.owe=0;t.qy=Math.min(100,t.qy+1+t.b.zushi+(tIdea(t)==='jing'?1:0)+(zzOn(t,'quan')?1:0))}else{t.gold=0;t.owe=(t.owe||0)+1;t.qy=Math.max(0,t.qy-3);if(t.owe===1&&!gains)log(`${t.name}库银见底，弟子俸禄发不出来了。去宗门大殿拨些灵石。`,'warn')}
if(dtOn(t,'jing',3))t.qy=Math.max(40,t.qy);if(t.qy<30)t.disc=Math.floor(t.disc*.95);
const cap=townCap(t);if(t.disc>cap)t.disc=cap;if(t.qy>=50&&t.disc<cap&&t.gold>=tf.out*10)t.disc=Math.min(cap,t.disc+Math.max(1,Math.floor(t.sw/20))+reg.filter(r=>REGIONS.find(x=>x.id===r).t==='city').length*2);
if(t.tick%20===0){t.ev++;const ep=foePow(t,t.ev),mp=townDef(t);const evn=Math.random()<.5?'妖兽攻山':'他宗来犯';
if(mp>=ep){t.sw+=5;if(tIdea(t)==='qiang')dtPt(t,40);t.gold+=ep*(tIdea(t)==='qiang'?2:1);log(`${evn}（敌方战力 ${fmt(ep)}）被击退，宗门声望 +5`,'good')}else{t.qy=Math.max(0,t.qy-15);t.gold=Math.floor(t.gold*.8);log(`${evn}（敌方战力 ${fmt(ep)}）！宗门失利，气运大跌，库银被劫两成`,'warn')}}
dzTick(t);dtTick(t);trTick(t);dirty=true}
function townUp(id){const t=S.meta.town;const l=t.b[id];if(l>=t.lm*3){log('灵脉品阶不足，先扩张灵脉','warn');return}const c=Math.round(300*1.7**l);const mat=DONGMAT[Math.min(3,Math.floor(l/3))][0],q=5+l*3;
if((t.gold||0)+S.gold<c||!has(mat,q)){log(`需要 ${fmt(c)} 灵石（先用库银）和${ITEMS[mat].n} ×${q}`,'warn');return}{const fromT=Math.min(t.gold||0,c);t.gold-=fromT;S.gold-=c-fromT}add(mat,-q);t.b[id]++;force=true}
function claim(rid){const t=S.meta.town,R=REGIONS.find(x=>x.id===rid);if(t.regions[rid])return;if(t.disc<5){log('派遣占领至少要 5 名弟子','warn');return}if(townPower(t)<R.pow){log(`宗门战力不足 ${R.pow}`,'warn');return}t.regions[rid]=1;if(R.t==='lingmai')t.lm++;log(`占领${R.n}`,'good');force=true}
function annex(vid){const t=S.meta.town,V=RIVALS.find(x=>x.id===vid);if(t.rivals[vid])return;t.rivals[vid]=1;t.rel[vid]='annex';const room=Math.max(0,townCap(t)-t.disc),take=Math.min(20,room),left=20-take;t.disc+=take;t.gold=(t.gold||0)+(left*80+V.pow)*(tIdea(t)==='qiang'?2:1);t.sw+=20;t.lm++;log(`吞并了${V.n}！收编弟子 ${take} 名${left?`，居所住不下的 ${left} 名遣散，库银 +${fmt(left*80+V.pow)}`:`，库银 +${fmt(V.pow)}`}`,'good');force=true}

/* ---------- 宗门战：看胜率、选出征方式；战胜后选处置 ---------- */
const relOf=(t,id)=>{t.rel=t.rel||{};if(t.rivals&&t.rivals[id]&&!t.rel[id])t.rel[id]='annex';return t.rel[id]||null};
const RELN={annex:'已吞并',vassal:'附庸',ally:'盟友',ruin:'已覆灭'};
const rivalPow=(t,V)=>Math.round(V.pow*(1+((t.raided||{})[V.id]||0)*.3));
const warFuN=()=>Object.keys(ITEMS).filter(k=>ITEMS[k].fk==='atk'&&has(k)).reduce((a,k)=>a+S.bank[k],0);
function warPow(t,fu){let p=townPower(t)-(t.pfight?power():0)*(1+(tIdea(t)==='jian'?.2:0)+(t.rk||0)*.1);if(fu&&warFuN()>=5)p*=1.15;if(S.pups.some(x=>x.fight))p*=1.1;return Math.max(1,Math.round(p))}
/* 两军对垒：各有兵力（=战力×30），每息互相杀伤；出征时各掷一次士气（天时地利），所以有输有赢 */
const WARHP=30,WARDPS=.1,MORALE=[.6,1.4];
/* 双方各有兵力（显示为战力×30）；每息各掉 0.33%×√(对方/己方) 左右，势均力敌约五分钟分胜负 */
const WARR=.0033;
function warChance(my,ep){const r=my/ep;let w=0;for(let i=0;i<400;i++)if(r*rnd(MORALE[0],MORALE[1])>rnd(MORALE[0],MORALE[1]))w++;return w/400}
const warEstT=(my,ep)=>{const q=Math.sqrt(my/ep);return Math.round(1/WARR*Math.min(q,1/q))};
const warCost=V=>V.pow;
/* 敌宗出战之人：弟子 ×3、长老 ×2、宗主 */
const WARSEQ=['d','d','d','z','z','b'],WARKN={d:'弟子',z:'长老',b:'宗主'},WARHIT={d:.08,z:.12};
const warMonId=(vid,k)=>`w_${vid}_${k}`;
function warScale(t,V){const f=1+((t.raided||{})[V.id]||0)*.3;['d','z','b'].forEach(k=>{const m=MONM[warMonId(V.id,k)];if(!m._b)m._b=[m.hp,m.atk,m.def];m.hp=Math.round(m._b[0]*f);m.atk=Math.round(m._b[1]*f);m.def=Math.round(m._b[2]*f)})}
const selfMarch=()=>{const t=S.meta&&S.meta.town;return !!(t&&t.march&&t.march.mode==='self'&&!t.march.out)};
const warFighting=()=>selfMarch()&&S.act&&S.act.sk==='combat'&&MONM[S.act.id]&&MONM[S.act.id].war;
function warGo(vid,mode,fu){const t=S.meta.town,V=RIVALS.find(x=>x.id===vid);if(!t||!V||relOf(t,vid))return null;if(t.march){log('已有一支队伍在外征战','warn');return null}if(t.warWin){log('先处置上一个战败的宗门','warn');return null}if((t.warCd||0)>S.time){log(`宗门元气未复，${tFmt(t.warCd-S.time)}后才能再战`,'warn');return null}
if(mode==='self'&&TRB)return null;
const c=mode==='dz'?warCost(V):0;if((t.gold||0)<c){log(`出征要 ${fmt(c)} 库银作军资`,'warn');return null}
const ep=rivalPow(t,V),my=warPow(t,fu),ch=warChance(my,ep);t.gold-=c;
if(fu&&warFuN()>=5){let n=5;Object.keys(ITEMS).filter(k=>ITEMS[k].fk==='atk'&&has(k)).forEach(k=>{const u=Math.min(n,S.bank[k]);add(k,-u);n-=u})}
if(mode==='self'){stop();S.goal=null;S.queue&&(S.queue.length=0)}
t.march={vid,mode,ch,ep,my,a:rnd(MORALE[0],MORALE[1]),b:rnd(MORALE[0],MORALE[1]),hpA:my*WARHP,hpAm:my*WARHP,hpB:ep*WARHP,hpBm:ep*WARHP,t0:S.time,acc:0,seq:0,kills:[],seed:Math.random()*99,d0:t.disc};
if(mode==='self'){warScale(t,V);S.loot={g:0,n:0,it:{}};S.act={sk:'combat',id:warMonId(vid,WARSEQ[0])};S.dgRun=null;resetC();log(`你亲率${t.name}弟子杀向${V.n}。阵斩敌宗宗主即刻得胜；你若倒下或离阵，就只剩弟子苦战`,'good')}
else log(`${t.name}弟子出征${V.n}，约 ${tFmt(warEstT(my,ep))} 分出胜负`,'good');
force=true;return {ch}}
/* 斩杀敌将：削敌方兵力，斩宗主即胜 */
function warKill(m){const t=S.meta.town,M=t.march;if(!M||M.out)return;const k=WARSEQ[M.seq];M.kills.push(m.n);
if(k==='b'){M.hpB=0;log(`你阵斩${m.n}，敌阵大溃！`,'good');marchEnd(true);return}
const cut=M.hpBm*WARHIT[k];M.hpB=Math.max(1,M.hpB-cut);if(!gains)FX.push({k:'txt',who:'m',v:`敌阵 -${fmt(cut)}`,c:'#ffd23a'});
M.seq++;S.act.id=warMonId(M.vid,WARSEQ[M.seq]);force=true;log(`斩${m.n}，敌方兵力 -${fmt(cut)}。下一个：${MONM[S.act.id].n}`,'good')}
/* 你倒下或离阵 */
function warOut(fell){const t=S.meta&&S.meta.town,M=t&&t.march;if(!M||M.mode!=='self'||M.out)return;M.out=fell?2:1;if(fell){M.hpA=Math.max(1,M.hpA-M.hpAm*.2);log('宗主重伤退阵，弟子士气大挫（我方兵力 -20%）','warn')}else log('你离开了战阵，弟子们继续苦战','warn');force=true}
function marchEnd(win){const t=S.meta.town,M=t.march,V=RIVALS.find(x=>x.id===M.vid),wf=warFighting();t.march=null;if(wf)stop();
const lost=Math.min(t.disc,Math.round(M.d0*(1-Math.max(0,M.hpA)/M.hpAm)*(win?.12:.25)));t.disc-=lost;
t.lastWar={vid:M.vid,mode:M.mode,ch:M.ch,ep:M.ep,my:M.my,win,lost,kills:M.kills,dur:Math.round(S.time-M.t0),out:M.out||0};
if(win){t.warWin=M.vid;if(['jian','qiang'].includes(tIdea(t)))dtPt(t,150);log(`宗门战：${t.name}击败了${V.n}，折损弟子 ${lost} 人`,'good')}
else{t.warCd=S.time+1800;t.qy=Math.max(0,t.qy-15);t.sw=Math.max(0,t.sw-5);log(`宗门战：${t.name}败给了${V.n}，折损弟子 ${lost} 人，气运 -15、声望 -5`,'warn')}
if(typeof warFx==='function'&&!gains&&!document.hidden)setTimeout(()=>warFx(win,M.vid),30);force=true}
function marchBack(){const t=S.meta.town;if(!t||!t.march)return;const V=RIVALS.find(x=>x.id===t.march.vid),wf=warFighting();t.march=null;if(wf)stop();t.warCd=S.time+600;log(`从${V.n}撤兵，军资不退`,'warn');force=true}
function marchTick(dt){const t=S.meta&&S.meta.town,M=t&&t.march;if(!M)return;M.acc+=dt;
while(M.acc>=1&&t.march){M.acc-=1;const q=Math.sqrt(M.my/M.ep),lead=selfMarch()?1.2:1,dB=M.hpBm*WARR*q*M.a*lead*rnd(.6,1.4),dA=M.hpAm*WARR/q*M.b*rnd(.6,1.4);M.hpB-=dB;M.hpA-=dA;
if(!gains)FX.push({k:'war',a:Math.round(dB),b:Math.round(dA)});
if(M.hpB<=0){marchEnd(true);return}if(M.hpA<=0){marchEnd(false);return}if(S.time-M.t0>1500){marchEnd(M.hpA/M.hpAm>M.hpB/M.hpBm);return}}
if(Math.floor(S.time)%2===0)force=true}
/* 战后处置 */
const WARRES=[['annex','吞并','收编弟子、灵脉 +1、声望 +20','管理更多弟子'],['vassal','收为附庸','每次结算上缴库银','对方仍在，声望 +10'],['raid','掠夺','一次得大量库银和灵晶','对方下次战力 +30%'],['ally','结盟','宗门收入 +10%，外敌来犯时盟友助战','不得疆域'],['ruin','覆灭','最多的战利品，声望 +30（震慑）','此宗从此除名，不得疆域']];
function warRes(vid,k){const t=S.meta.town,V=RIVALS.find(x=>x.id===vid);if(!t||t.warWin!==vid)return;zzRoll(null,.35,3,`攻破${V.n}山门，在其剑冢中寻得剑魄`,[ZZM.jian]);if(Math.random()<.3)puGet('pu_tiangang',`${V.n}藏经阁里缴获一卷天罡剑谱`);t.warWin=null;t.rel=t.rel||{};const P=V.pow,qm=tIdea(t)==='qiang'?2:1;
if(k==='annex'){annex(vid);return}
if(k==='vassal'){t.rel[vid]='vassal';t.sw+=10;log(`${V.n}俯首称臣，成为${t.name}的附庸`,'good')}
if(k==='raid'){t.gold+=P*8*qm;add('lingjing',3+S.bt);t.raided=t.raided||{};t.raided[vid]=(t.raided[vid]||0)+1;log(`掠夺${V.n}：库银 +${fmt(P*8*qm)}、灵晶 ×${3+S.bt}`,'warn')}
if(k==='ally'){t.rel[vid]='ally';t.sw+=15;log(`与${V.n}结为盟好`,'good')}
if(k==='ruin'){t.rel[vid]='ruin';t.gold+=P*12*qm;add('lingjing',10+S.bt*3);t.sw+=30;log(`${V.n}山门被焚，从此除名。库银 +${fmt(P*12*qm)}`,'warn')}
checkDao();force=true}
const vassalInc=t=>RIVALS.reduce((a,V)=>a+(relOf(t,V.id)==='vassal'?Math.round(V.pow*.04):0),0);
const allyN=t=>RIVALS.filter(V=>relOf(t,V.id)==='ally').length;
/* ================= 核心弟子 =================
   自建宗门的亲传弟子：有名字、灵根、天赋、悟性，随宗门结算修炼成长；可分派职责、赐丹赐宝传功、立继承人，跨世仍在。 */
const DZSUR='林苏叶陈沈顾秦楚萧韩柳白江许陆云宋温谢唐'.split(''),DZGIV=['青禾','若雪','长风','明远','清歌','知秋','子墨','听澜','星河','怀瑾','望舒','语冰','惊鸿','南乔','思远','慕白','含章','映雪','书遥','承影'];
const DZT=[{id:'dan',n:'丹道奇才',d:'丹堂职责效果 ×1.60'},{id:'qi',n:'器道天成',d:'器堂职责效果 ×1.60'},{id:'nong',n:'灵植妙手',d:'灵田职责效果 ×1.60'},{id:'shang',n:'经商奇才',d:'经商职责效果 ×1.60'},{id:'jian',n:'天生剑骨',d:'守山职责效果 ×1.60'},{id:'tian',n:'天命之子',d:'宗门气运每次结算 +1'},{id:'wu',n:'过目不忘',d:'成长 +30%'},{id:'hou',n:'厚积薄发',d:'金丹前成长 -30%，金丹后 ×2'},{id:'xin',n:'心性沉稳',d:'突破必定成功'}];
const DZTM=Object.fromEntries(DZT.map(x=>[x.id,x]));
const DZR=[['cult','闭关修炼','成长全速'],['dan','丹堂','丹堂产出提高'],['forge','器堂','器堂产出提高'],['farm','灵田峰','灵田产出提高'],['trade','经商','每次结算为库银赚灵石'],['guard','守山','宗门战力提高']];
const DZRT={dan:'dan',forge:'qi',farm:'nong',trade:'shang',guard:'jian'};
const dzCapN=t=>3+((t.rk||0)>=3?1:0)+((t.rk||0)>=6?1:0);
const dzBt=d=>d.lv>80?4:d.lv>60?3:d.lv>40?2:d.lv>20?1:0;
const dzRealm=d=>REALMS[dzBt(d)].n+' '+d.lv+' 级';
function dzNew(){const nr=Math.random()<.15?1:Math.random()<.5?2:3,root=[...ELS].sort(()=>Math.random()-.5).slice(0,nr),tl=[pick(DZT).id];if(Math.random()<.3){const x=pick(DZT).id;if(!tl.includes(x))tl.push(x)}
return {id:S.uid++,n:pick(DZSUR)+pick(DZGIV),age:rnd(12,20),root,tl,wx:rnd(45,100),lv:1,xp:0,role:'cult',gf:null,gift:0}}
const dzHas=(d,id)=>d.tl.includes(id);
/* 每次结算的成长量 */
function dzGrow(d){const rm={1:1.4,2:1.2,3:1}[d.root.length]||1,b=dzBt(d);let g=8*(1+d.lv*.08)*(d.wx/70)*rm*(d.role==='cult'?1:.6)*(dzHas(d,'wu')?1.3:1)*(dzHas(d,'hou')?(b>=2?2:.7):1)*(d.gf?1.2:1)*(dzElder(d)?1.2:1)*(zzOn(S.meta.town,'quan')?1.3:1);return g}
function dzXp(d,n){const cap=Math.min(99,REALMS[Math.min(4,S.bt)].cap);d.xp+=n;while(d.lv<cap&&d.xp>=XPD[d.lv]){if([20,40,60,80].includes(d.lv)){const ok=dzHas(d,'xin')||Math.random()<.4+d.wx/250;if(!ok){d.xp=XPD[d.lv]-1;break}if(!gains)log(`弟子${d.n}突破${REALMS[dzBt({lv:d.lv+1})].n}！`,'good')}d.lv++}if(d.lv>=cap)d.xp=Math.min(d.xp,XPD[cap]-1)}
const dzElder=d=>{const t=S.meta.town,D=t&&DT[t.idea];return !!D&&d.role===D.role&&dtLv(t)>=4};
const dzMul=(d,role)=>d.role===role?d.lv/50*(dzHas(d,DZRT[role])?1.6:1)*(dzElder(d)?1.5:1):0;
const dzSum=(t,role)=>(t.dz||[]).reduce((a,d)=>a+dzMul(d,role),0);
function dzTick(t){t.dz=t.dz||[];t.dz.forEach(d=>{dzXp(d,dzGrow(d));if(d.role==='trade')t.gold+=Math.round(d.lv*.6*(dzHas(d,'shang')?1.6:1));if(dzHas(d,'tian'))t.qy=Math.min(100,t.qy+1)});
if(t.cAt==null||t.cAt>S.time+7*3600||S.time>=t.cAt){t.cands=[dzNew(),dzNew(),dzNew()];t.cAt=S.time+6*3600}}
function dzEnsure(t){if(t.cAt==null||!t.cands||!t.cands.length){t.cands=[dzNew(),dzNew(),dzNew()];t.cAt=S.time+6*3600}}
const dzCost=t=>500*((t.rk||0)+1);
function dzRecruit(i){const t=S.meta.town;if(!t||!t.cands||!t.cands[i])return;if((t.dz||[]).length>=dzCapN(t)){log(`核心弟子已满（${dzCapN(t)} 人），宗门品阶升到六品、三品时各多一个名额`,'warn');return}const c=dzCost(t);if((t.gold||0)<c){log(`收徒要 ${fmt(c)} 库银`,'warn');return}t.gold-=c;const d=t.cands.splice(i,1)[0];t.dz=t.dz||[];t.dz.push(d);log(`${d.n}拜入${t.name}，成为你的亲传弟子。`,'good');force=true}
function dzGivePill(did,id){const t=S.meta.town,d=(t.dz||[]).find(x=>x.id===did);if(!d||!has(id))return;const v=cultVal(id);if(!v)return;add(id,-1);dzXp(d,v*.8);d.gift++;force=true}
function dzGiveGear(did,u){const t=S.meta.town,d=(t.dz||[]).find(x=>x.id===did),g=gearOf(u);if(!d||!g||!gearFree(g))return;gearOut([g]);d.gp=(d.gp||0)+Math.round(gearPrice(g)/20);d.gift++;log(`把「${gName(g)}」赐给了${d.n}`,'');force=true}
function dzTeach(did,gid){const t=S.meta.town,d=(t.dz||[]).find(x=>x.id===did);if(!d||!S.gf.includes(gid))return;d.gf=gid;log(`你把《${GFM[gid].n}》传给了${d.n}，成长 +20%`,'good');force=true}
const dzPower=t=>(t.dz||[]).reduce((a,d)=>a+d.lv*3*(d.role==='guard'?(dzHas(d,'jian')?3.2:2):1)+(d.gp||0),0);
/* 转世：弟子在你不在的岁月里继续修行（按一天的成长算），继承人执掌宗门 */
function dzRebirth(t){(t.dz||[]).forEach(d=>{for(let i=0;i<1440;i++)dzXp(d,dzGrow(d));d.age+=30});const h=(t.dz||[]).find(d=>d.heir);if(h){t.lead=h.id;t.reunion=1}}
/* ================= 坊市 =================
   商铺（常驻 / 限量 / 珍宝）、势力收购单（分品质、可锁定、一键安排生产）、委托（自动卖出 / 自动补货）、坊市声望。 */
const mk=()=>{S.mk=S.mk||{};const m=S.mk;m.rep=m.rep||0;m.stock=m.stock||{};m.tre=m.tre||[];m.ord=m.ord||[];m.sell=m.sell||{};m.buy=m.buy||{};m.minG=m.minG||0;m.tl=m.tl||[];if(m.rsAt==null)m.rsAt=0;if(m.trAt==null)m.trAt=0;if(m.oAt==null)m.oAt=0;if(m.aT==null)m.aT=0;return m};
const REPN=[[0,'无名之辈'],[50,'小有名气'],[150,'声名鹊起'],[400,'名动一方'],[1000,'万商敬仰']];
const repLv=()=>{const r=mk().rep;let i=0;REPN.forEach((x,j)=>{if(r>=x[0])i=j});return i};
const mkDisc=()=>repLv()*.03,mkBonus=()=>repLv()*.05;
const mkTier=()=>Math.min(3,S.bt);
/* 常驻货：按境界开放的基础材料与常用丹符，价钱是市价的 2.50 倍（比自己做贵，省时间） */
function mkBase(){const t=mkTier(),t0=S.bt,H=['ningl','chiyan','xuanbing','lingzhi'],W=['zhu','wutong','leiji','jianmu'],O=['chitong','xuantie','hanjing','xingchen'],I=['tongding','tieding','handing','xingding'];
const l=[];for(let i=0;i<=t;i++)l.push(H[i],W[i],O[i]);if(t>=1)l.push(I[0]);if(t>=2)l.push(I[1]);
/* v0.99 破境丹用料常驻：筑基丹的百年灵芝（炼气期）、金元丹的月华草（筑基期）、凝婴丹的朱果（金丹期）、化神丹的玄冥芝（元婴期） */l.push('bainian');if(t>=1)l.push('yuehua');if(t>=2)l.push('zhuguo','lingjing');if(t>=3)l.push('xuanmingzhi');
l.push('huichun','juqi','fuzhi');if(t>=1)l.push('s_ningl','s_linggu','s_jingxinlan','s_youtan','s_yulumi','qingxin','lingmo','zhusha','huiyuan');if(t>=2)l.push('s_ningxiang','s_chidao');if(t>=3)l.push('dahuan','s_chenhunlan','s_yusuimi');if(t>=4)l.push('s_wangyoulan','s_xianlingdao');
/* 灵种筑基起才卖（灵田那时才开），本境界还参悟不了的玉简不摆 */SHOP.forEach(x=>{if(t0||!/^s_/.test(x[0]))l.push(x[0])});return [...new Set(l)].filter(id=>ITEMS[id]&&ITEMS[id].v>0&&!(/^mj_/.test(id)&&SPLM[id.slice(3)]&&rSeg(SPLM[id.slice(3)].need||1)>t0))}
/* bv：突破丹的买价另按它算，卖价下调时买价不跟着便宜 */
const mkPrice=(id,m=2.5)=>Math.max(1,Math.ceil((ITEMS[id].bv||ITEMS[id].v)*m*mkMul(id)*(1-mkDisc())));
/* 限量货：突破丹、阵盘、灵晶等，每 6 小时补货 */
function mkLim(){const bt=S.bt,l=[[['zhuji','jinyuan','ningying','huashen'][Math.min(3,bt)],2],['z_hufa',2],['lingjing',30],['fu_hufa',3],['yd'+Math.min(5,bt+1),20]];if(bt>=2)l.push(['xuelian',100],['fu_xw',20]);if(bt>=3)l.push(['fu_taiyi',10],['wudao',2]);return l.filter(([id])=>ITEMS[id]&&!(id==='lingjing'&&bt>=2))}
function mkRestock(){const m=mk();m.stock={};mkLim().forEach(([id,n])=>m.stock[id]=n);m.rsAt=S.time+6*3600}
/* 珍宝：每 4 小时换一批 4 件，可能是稀有材料、没学过的玉简或好法宝 */
function mkTreasure(){const m=mk(),bt=S.bt,pool=['xisui','wudao','lingmai','leijie','lingjing','yaohun','s_xuelian','xilingguo'].filter(id=>ITEMS[id]&&rOf('i:'+id)<=bt);
const books=Object.keys(ITEMS).filter(k=>k.startsWith('mj_')&&!SHOP.some(x=>x[0]===k)&&!S.spl.includes(k.slice(3))&&SPLM[k.slice(3)]&&!SPLM[k.slice(3)].cc&&!SPLM[k.slice(3)].gone&&(!SPLM[k.slice(3)].req||SPLM[k.slice(3)].req<=bt)&&rOf('i:'+k)<=bt);
const jp=[]; /* v0.91 精魄不再进坊市：灵石买不到「第一次」 */
const out=[];for(let i=0;i<4;i++){const r=Math.random();if(jp.length&&r<.15){const id=pick(jp);out.push({id,n:1,p:mkPrice(id,40)});continue}if(r<.3){const ids=Object.keys(GEAR).filter(k=>!GEAR[k].yb&&!GEAR[k].nr&&GEAR[k].tier===Math.min(5,bt+1));if(ids.length){const b=pick(ids),q=Math.random()<.3?3:2;out.push({g:1,b,q,p:Math.round(gearPrice({b,q})*3)});continue}}
if(r<.5&&books.length){const id=pick(books);out.push({id,n:1,p:mkPrice(id,3)});continue}const id=pick(pool);const n=id==='lingjing'?5+bt*3:1;out.push({id,n,p:mkPrice(id,3.5)*n})}m.tre=out;m.trAt=S.time+4*3600}
function mkBuy(id,n){const m=mk(),lim=m.stock[id]!=null&&mkLim().some(x=>x[0]===id);const p=lim?mkPrice(id,3):mkPrice(id);n=Math.min(n,lim?m.stock[id]:Infinity,Math.floor(S.gold/p));if(n<=0)return 0;S.gold-=p*n;add(id,n);if(lim)m.stock[id]-=n;mkLog('买入',-p*n);force=true;return n}
function mkBuyT(i){const m=mk(),t=m.tre[i];if(!t||S.gold<t.p)return;S.gold-=t.p;if(t.g){const g={u:S.uid++,b:t.b,q:t.q,af:[]};gearAdd(g);cxSee('g_'+t.b);log(`坊市买下「${gName(g)}」`,'good')}else{add(t.id,t.n);log(`坊市买下${ITEMS[t.id].n}${t.n>1?'×'+t.n:''}`,'good')}m.tre.splice(i,1);mkLog('珍宝',-t.p);force=true}
/* 收购单：六家势力，各收自己用得上的东西 */
const FACS=[{n:'丹鼎谷',sk:['herb','alch','farm'],t:'门中丹会将至，急收灵草丹药'},{n:'天剑阁',sk:['mine','forge'],t:'剑阁整修兵库，收矿料与法宝坯料'},{n:'万符门',sk:['fu','zhen','wood'],t:'符阵大比在即，收符箓阵材'},{n:'御灵山',sk:['yushou','kui'],t:'灵兽园扩建，收兽粮妖材'},{n:'散修联盟',sk:['alch','fu'],t:'前线吃紧，收疗伤丹与护身符'},{n:'青岚宗',sk:['cult','shen','herb'],t:'弟子闭关，收修炼用的丹材'}];
const OTIER=[['普通',1.2,'#cfd7e0'],['良品',1.5,'#7fd0a0'],['上品',2,'#6fb8ff'],['极品',3,'#f2b632']];
function mkOrderGen(){const bt=S.bt,f=pick(FACS);let pool=[];f.sk.forEach(k=>(ACT[k]||[]).forEach(a=>{if(a.out&&!canDo(a,1)&&a.lv<=L(k)+5)for(const o in a.out)if(ITEMS[o]&&ITEMS[o].v>0&&!noTrade(o))pool.push(o)}));
if(f.n==='御灵山')pool.push('yaogu',S.bt>=1?'yaorou':'yaopi');if(f.n==='散修联盟')pool.push('huichun');pool=[...new Set(pool)].filter(id=>ITEMS[id]&&!noTrade(id)&&S.meta.codex.items[id]);if(!pool.length)pool=['ningl','zhu','chitong'].filter(id=>ITEMS[id]);
const r=Math.random(),ti=r<.5?0:r<.8?1:r<.95?2:3,ni=Math.min(pool.length,1+Math.floor(Math.random()*3)),V=200*(bt+1)**2*(1+ti*.5)*(.6+Math.random()*.8);
const items=[...pool].sort(()=>Math.random()-.5).slice(0,ni).map(id=>[id,Math.max(5,Math.round(V/ni/ITEMS[id].v/5)*5)]);
const val=items.reduce((a,[id,n])=>a+ITEMS[id].v*mkMul(id)*n,0);return {f:f.n,t:`${f.n}近日急需${items.map(([id])=>ITEMS[id].n).join('、')}`,ti,items,g:Math.round(val*OTIER[ti][1]),rep:[2,4,8,15][ti],lock:false}}
function mkOrdersFill(force){const m=mk();if(force)m.ord=m.ord.filter(o=>o.lock);while(m.ord.length<6)m.ord.push(mkOrderGen());m.oAt=S.time+2*3600}
function mkDeliver(i){const m=mk(),o=m.ord[i];if(!o||!o.items.every(([id,n])=>has(id,n)))return;o.items.forEach(([id,n])=>add(id,-n));const g=Math.round(o.g*(1+mkBonus()+(B.ordp||0)));S.gold+=g;m.rep+=o.rep;if(o.f==='散修联盟')S.st.sxl=(S.st.sxl||0)+1;mkLog('收购单',g);
let ex='';if(o.ti>=2){add('lingjing',2+S.bt);ex+=`、灵晶 ×${2+S.bt}`}if(o.ti>=3){add('wudao',1);add('xisui',1);ex+='、悟道茶、洗髓丹'}
log(`交付${o.f}${OTIER[o.ti][0]}收购单：灵石 +${fmt(g)}、坊市声望 +${o.rep}${ex}`,'good');m.ord.splice(i,1);m.ord.push(mkOrderGen());checkDao();force=true}
/* 一键安排生产：缺的东西按能做的方子排进挂机队列 */
function planItems(list){const miss=[],plan=[],virt={...S.bank};
const prod=id=>Object.values(ALLACT).filter(x=>x.out&&x.out[id]&&!canDo(x,1)&&!x.self).sort((p,q)=>q.lv-p.lv)[0];
/* 递归：先把原料排在前面（最多三层） */
const need=(id,n,dep)=>{const lack=n-(virt[id]||0);if(lack<=0){virt[id]-=n;return}virt[id]=0;const a=prod(id);if(!a){miss.push(ITEMS[id].n);return}const per=a.out[id]*(a.sk==='alch'?1-burnP(a):1),c=Math.ceil(lack/per);
if(a.in&&dep<3)for(const k in a.in)need(k,a.in[k]*c,dep+1);plan.push({id:a.id,g:{type:'n',v:c}})};
list.forEach(([id,n])=>need(id,n,0));return {plan,miss}}
function mkPlan(i){const m=mk(),o=m.ord[i];if(!o)return;const {plan,miss}=planItems(o.items);const qr=qAddBulk(plan);
log(plan.length?`已排进队列 ${qr.q} 项${qr.p?`、待排 ${qr.p} 项`:''}（含前置采集）${miss.length?`；${[...new Set(miss)].join('、')}做不了，只能另找或去商铺买`:''}`:`${[...new Set(miss)].join('、')}现在做不了，去商铺看看`,'');if(!S.act&&plan.length)nextInQueue();force=true}
function mkLog(k,v){const m=mk();m.tl.push([S.time,k,Math.round(v)]);const cut=S.time-3600;while(m.tl.length&&m.tl[0][0]<cut)m.tl.shift()}
/* 委托：每 30 秒检查一次，超出保留数的自动卖，低于下限的自动补 */
function mkAuto(){const m=mk();let sold=0,cost=0;for(const id in m.sell){const keep=m.sell[id],have=S.bank[id]||0;if(ITEMS[id]&&!noTrade(id)&&have>keep){const n=have-keep,v=sellP(id)*n;add(id,-n);S.gold+=v;sold+=v}}
const base=mkBase();for(const id in m.buy){const [lo,to,mx]=m.buy[id];if(!base.includes(id))continue;const have=S.bank[id]||0,p=mkPrice(id);if(have>=lo||p>mx)continue;const n=Math.min(to-have,Math.floor((S.gold-m.minG)/p));if(n>0){S.gold-=n*p;add(id,n);cost+=n*p}}
if(sold)mkLog('自动卖出',sold);if(cost)mkLog('自动补货',-cost)}
function mkTick(dt){const m=mk();mkEvTick();aucTick();if(S.time>=m.rsAt)mkRestock();if(S.time>=m.trAt)mkTreasure();if(S.time>=m.oAt||m.ord.length<6)mkOrdersFill(S.time>=m.oAt);m.aT+=dt;if(m.aT>=30){m.aT=0;mkAuto()}}
/* ---------- 行情：每 6 小时一件市场大事，影响各类货物的买卖价 ---------- */
const MKEV=[{n:'风平浪静',d:'各类货价平稳',m:{}},{n:'丹道大会',d:'各派丹师云集，灵草抢手',m:{herb:.3}},{n:'妖兽围城',d:'前线吃紧，丹药紧俏',m:{pill:.5,fu:.5}},{n:'新矿脉现世',d:'矿料大量涌入',m:{ore:-.25}},{n:'诸派混战',d:'各派备战，法宝大涨',m:{gear:.4,fu:.2}},{n:'灵气复苏',d:'天材地宝随处可见',m:{herb:-.2}},{n:'山野大旱',d:'灵草歉收',m:{herb:.45}},{n:'兽潮将至',d:'各派备战，妖材被高价收购',m:{yao:.4}},{n:'突破之潮',d:'众修冲关，丹药大涨',m:{pill:.35}}];
let ITCAT=null;function itCat(id){if(!ITCAT){ITCAT={};const map={herb:'herb',farm:'herb',mine:'ore',wood:'ore',forge:'ore',alch:'pill',fu:'fu',zhen:'fu'};Object.values(ALLACT).forEach(a=>{if(a.out&&map[a.sk])for(const o in a.out)if(!ITCAT[o])ITCAT[o]=map[a.sk]})}
if(/^y[dy]\d/.test(id)||/^yao(pi|xue|gu|hun)\d?$/.test(id)||['yaorou','yaozha'].includes(id))return 'yao';return ITCAT[id]||'other'}
const CATN={herb:'灵草',ore:'矿木',pill:'丹药',fu:'符阵',yao:'妖材',gear:'法宝'};
function mkEvTick(){const m=mk();if(m.evAt==null||S.time>=m.evAt||m.evAt>S.time+7*3600){m.ev=Math.random()<.25?0:1+Math.floor(Math.random()*(MKEV.length-1));m.evAt=S.time+6*3600;if(m.ev&&!gains)log(`坊市行情：${MKEV[m.ev].n}——${MKEV[m.ev].d}`,'')}}
const mkMul=id=>{const m=mk(),e=MKEV[m.ev||0];return clamp(1+(e.m[itCat(id)]||0),.5,1.5)};
/* 卖给坊市的价：市价 × 行情 */
const sellP=id=>Math.max(1,Math.round(ITEMS[id].v*mkMul(id)*(1+(B.sellp||0))));
/* ---------- 拍卖会：筑基起每 12 小时一场，委托出价，结束时价高者得，没拍到全额退还 ---------- */
const AUCN=['小型拍卖会','万宝拍卖会','天宝拍卖会','人界顶级拍卖会'];const BIDDERS=['天剑阁长老','丹鼎谷谷主','神秘黑袍人','散修联盟盟主','万符门执事','御灵山真传','某位隐世老怪','血河宗使者'];
function aucGen(){const bt=S.bt,lots=[];for(let i=0;i<5;i++){const r=Math.random();let L;
if(r<.4){const ids=Object.keys(GEAR).filter(k=>!GEAR[k].yb&&!GEAR[k].nr&&GEAR[k].tier===Math.min(5,bt+1));const b=pick(ids);L={g:1,b,q:3,af:[]}}
else if(r<.55){const ids=Object.keys(YB).filter(k=>YB[k].tier<=bt+1);const b=pick(ids.length?ids:Object.keys(YB));L={g:1,b,q:Math.random()<.4?3:2,af:null}}
else if(r<.75){const p=['zhuji','jinyuan','ningying','huashen'][Math.min(3,bt)];L={id:pick([p,'xilingguo','xisui','wudao','lingmai'].filter(k=>rOf('i:'+k)<=bt)),n:1}}
else if(r<.9){const bk=Object.keys(ITEMS).filter(k=>k.startsWith('mj_')&&SPLM[k.slice(3)]&&!S.spl.includes(k.slice(3))&&!SPLM[k.slice(3)].gone&&!SPLM[k.slice(3)].cc&&rOf('i:'+k)<=bt);L=bk.length?{id:pick(bk),n:1}:{id:'wudao',n:2}}
else if(r<.95&&bt>=2){const ids=RWB.find(b=>b.id==='tiangang').s.filter(k=>!(inSect()&&curSect().id===GEAR[k].sect));L={g:1,b:pick(ids),q:2,af:[]}}
else L={id:'lingjing',n:20+bt*15};
const base=L.g?(GEARV[L.b]||400)*(1+.3*L.q)*(L.af==null?1.5:1):ITEMS[L.id].v*L.n;L.st=Math.round(base*1.5/10)*10;L.npc=Math.round(L.st*(1.3+Math.random()*1.2));L.who=pick(BIDDERS);L.my=0;lots.push(L)}
const m=mk();m.auc={lots,t0:S.time,t1:S.time+12*3600,n:AUCN[Math.min(3,Math.max(0,bt-1))]}}
const aucCur=L=>{const a=mk().auc,f=clamp((S.time-a.t0)/(a.t1-a.t0),0,1);return Math.round(L.st+(L.npc-L.st)*Math.pow(f,.7))};
function aucBid(i){const a=mk().auc;if(!a)return;const L=a.lots[i];if(!L||L.done)return;const want=Math.round(Math.max(aucCur(L),L.my)*1.15/10)*10,add_=want-L.my;if(S.gold<add_){log(`灵石不够，出价要再冻结 ${fmt(add_)}`,'warn');return}S.gold-=add_;L.my=want;force=true}
function aucCancel(i){const a=mk().auc,L=a&&a.lots[i];if(!L||L.done||!L.my)return;if(L.my>=aucCur(L)){log('你正领先，拍卖结束前不能撤价','warn');return}S.gold+=L.my;L.my=0;force=true}
function aucEnd(){const m=mk(),a=m.auc;if(!a)return;a.lots.forEach(L=>{if(!L.my||L.done)return;if(L.my>=L.npc){const pay=Math.min(L.my,Math.round(L.npc*1.05));S.gold+=L.my-pay;mkLog('拍卖',-pay);if(L.g){const g={u:S.uid++,b:L.b,q:L.q,af:L.af||[]};gearAdd(g);cxSee('g_'+L.b);log(`${a.n}：你以 ${fmt(pay)} 灵石拍得「${gName(g)}」`,'good')}else{add(L.id,L.n);log(`${a.n}：你以 ${fmt(pay)} 灵石拍得${ITEMS[L.id].n}${L.n>1?'×'+L.n:''}`,'good')}}else{S.gold+=L.my;log(`${a.n}：${L.who}以更高的价拍走了你看中的东西，冻结的 ${fmt(L.my)} 灵石已退回`,'')}L.done=1});m.rep+=a.lots.some(L=>L.my>=L.npc)?5:0}
function aucTick(){if(S.bt<1)return;const m=mk();if(!m.auc||S.time>=m.auc.t1||m.auc.t1>S.time+13*3600){if(m.auc&&S.time>=m.auc.t1)aucEnd();aucGen()}}
/* ---------- 坊市收购 ---------- */
function genOrders(){const pool=Object.keys(ITEMS).filter(k=>S.meta.codex.items[k]&&ITEMS[k].v>0&&!ITEMS[k].seed&&!noTrade(k));S.orders=[0,1,2].map(()=>{const id=pick(pool.length?pool:['ningl']);const q=rnd(5,20);return {id,q,p:Math.ceil(ITEMS[id].v*q*1.6)}});S.ordT=1800}

/* ---------- 时间推进 ---------- */
function tick(dt){GSRC='';
S.time+=dt;if(S.dong&&S.dong.g>=2&&!S.meta.zcDong){S.dong.dtj=(S.dong.dtj||0)+dt;if(S.dong.dtj>=43200){S.meta.zcDong=1;zcGive('zc_dongtian','洞天灵气温养十二个时辰')}}
if(!S.act||S.act.sk!=='combat'){S.hp=Math.min(maxHp(),S.hp+dt*(3+S.dong.b.lingquan));S.mp=Math.min(maxMp(),S.mp+dt*mpRegen(false))}
S.beasts.forEach(b=>{if(b.inj>S.time)return;if(b.hp<bMaxHp(b))b.hp=Math.min(bMaxHp(b),b.hp+dt*2)});bypTick(dt);
syncPlots();S.farm.forEach((p,i)=>{if(p.seed){p.t+=dt;const sd=p.seed;if(CROPS[sd]&&p.t>=farmT(CROPS[sd])&&harvest(i)&&has(sd))plant(i,sd)}});
tickPups(dt);
S.ordT-=dt;if(S.ordT<=0)genOrders();mkTick(dt);
if(hasTown()){S.meta.town.acc+=dt;while(S.meta.town.acc>=60){S.meta.town.acc-=60;townTick()}}ccInvTick();
if(inSect()&&S.sect.rank>=3){S.sect.passiveT+=dt;while(S.sect.passiveT>=600){S.sect.passiveT-=600;addContrib(S.sect.rank>=4?50:20)}}
marchTick(dt);jzTick(dt);lszTick(dt);aidTick();
if(!S.act)return;
if(S.act.sk==='combat'){combat(dt);return}
const a=ALLACT[S.act.id];const why=a?canDo(a):'';if(!a||why){if(a)log(`${actName(a)}：${why}，已停止`,'warn');halt();return}
S.prog+=dt;let d=dur(a);
while(S.act&&S.prog>=d){S.prog-=d;const ok=complete(a);if(ok||a.stg||a.tool)cntUse(a.sk,a.t,a);if(!ok)break;C.cyc=1;d=dur(a)}
}

/* ---------- 轮回 ---------- */
function dxParts(){const tl=Object.keys(SK).reduce((a,k)=>a+L(k),0),bs=MAPS.filter(m=>S.kills[m.boss]).length;let v=tl/4+S.bt*30+bs*5+S.dao.length*5;if(S.bt<4)v*=.6;/* 道果品阶：这次轮回所得道心 +0/10/20% */const pm=jieT(4)!=null?JIE[4].dxm[jieT(4)]:0;return {tl,bs,base:Math.floor(v),pm,tot:Math.floor(v*(1+pm))}}
function daoxinGain(){return lhGain().sum}
/* v0.98.1 轮回分三步：结算 → 转世准备 → 确认。
   lhGain：「这次所得」唯一的口径（轮回页、转世准备页、确认框都用它）。结算前是预估（本世道心 + 此刻能达成的跨世挑战），结算后读存下的明细 S.lhSet。
   lhSettle：把本世道心、跨世挑战、此刻触发的收集里程碑一次入账，存「本世已结算」标记 S.lhSet；刷新页面不会重复结算。 */
function lhGain(){if(S.lhSet)return S.lhSet;const P=dxParts(),ch=chalAscPend().map(x=>({n:x.n,dx:x.dx}));return {...P,chal:ch,col:0,sum:P.tot+ch.reduce((a,x)=>a+x.dx,0),est:1}}
function lhSettle(){if(S.lhSet)return S.lhSet;if(!canAsc())return null;loseBack();/* 被夺的法宝转世前归还，好挑前世遗泽 */const m=S.meta,d0=m.daoxin;
checkAch();const col=m.daoxin-d0;const ch=chalAsc().map(x=>({n:x.n,dx:x.dx}));const P=dxParts();m.daoxin+=P.tot;
S.lhSet={...P,chal:ch,col,sum:P.tot+col+ch.reduce((a,x)=>a+x.dx,0),d0,t:Date.now()};S.dead=true;
log(`这一世结算道心 +${S.lhSet.sum}（现有 ${m.daoxin}）。可以在转世准备里买道心天赋、选前世传承。`,'good');save();force=true;return S.lhSet}
/* ---------- P3 转世身份：前世达成条件即永久解锁，转世时挑一个作为来世开局（S.ident） ---------- */
const BSWORD=['jifeng','pojunj','cangfeng','liuguang','zhanyue','guizang','fenguang'];
const IDENT=[
{id:'dan',n:'丹师世家',c:'炼丹练到 99 级',p:()=>L('alch')/99,b:{xp_alch:.1,dbl_alch:.05},st:'炼丹、寻灵草开局 20 级；带回春丹 ×20',go:()=>{lvTo('alch',20);lvTo('herb',20);add('huichun',20)}},
{id:'zhu',n:'铸剑世家',c:'炼器练到 99 级',p:()=>L('forge')/99,b:{xp_forge:.1,spd_forge:.05},st:'炼器、掘灵矿开局 20 级；带一柄良品青锋剑',go:()=>{lvTo('forge',20);lvTo('mine',20);gearAdd({u:S.uid++,b:'qingfeng',q:1,af:[]})}},
{id:'zong',n:'宗门嫡传',c:'自建宗门升到六品',p:()=>{const t=S.meta.town;return t?(t.rk||0)/3:0},b:{xp_all:.03},st:'回宗时气运 70（而非 40），库银 +5,000',go:()=>{const t=S.meta.town;if(t){t.qy=Math.max(t.qy,70);t.gold=(t.gold||0)+5000}}},
{id:'jian',n:'先天剑心',c:'任一剑式战法修到圆满',p:()=>Math.max(0,...BSWORD.map(id=>(S.bsm||{})[id]||0))/BSXP[9],b:{melee:.08,crit:.02},st:'开局已会疾风剑式',go:()=>{S.bsl=S.bsl||[];if(!S.bsl.includes('jifeng'))S.bsl.push('jifeng')}},
{id:'wx',n:'五行道胚',c:'五行亲和全部圆满',p:()=>ELS.reduce((a,e)=>a+elAffT(e),0)/(ELS.length*ELAFF.length),b:{el_金:.07,el_木:.07,el_水:.07,el_火:.07,el_土:.07},st:'—',go:()=>{}},
{id:'rw',n:'人皇遗脉',c:'铸成人王剑',p:()=>S.meta.codex.items.g_rw_renwang?1:rwN()/25*.9,b:{xp_all:.05},st:'—',go:()=>{}},
{id:'li',n:'天生神力',c:'炼体关隘全过',p:()=>((S.stg||{}).ti||0)/STG.ti.length,b:{hpp:.1,melee:.05},st:'炼体开局 20 级',go:()=>{lvTo('ti',20)}},
{id:'shou',n:'万兽亲和',c:'御兽练到 99 级',p:()=>L('yushou')/99,b:{beast:.1,xp_yushou:.1},st:'御兽开局 20 级；带一阶御兽符 ×3',go:()=>{lvTo('yushou',20);add('fu_ys1',3)}}];
const IDM=Object.fromEntries(IDENT.map(x=>[x.id,x]));
const lvTo=(k,l)=>{if(S.xp[k]!=null)S.xp[k]=Math.max(S.xp[k],xpT(k)[l-1]||0)};
/* 本世达成、转世时解锁 */
const identNew=()=>IDENT.filter(x=>!(S.meta.ids||{})[x.id]&&x.p()>=1);
/* ---------- P3 跨世挑战：轮回那一刻按本世经历结算（asc），收集类随时达成（col）；一次性道心 + 永久小加成 ---------- */
const CHAL=[
{id:'fanti',n:'凡体轮回',k:'asc',d:'没有先天体质而轮回',ok:()=>!S.body,dx:60,b:{xp_all:.03}},
{id:'wuling',n:'五灵根轮回',k:'asc',d:'以五灵根之身轮回（混沌不算）',ok:()=>S.root.length===5&&!S.hd,dx:60,b:{el_金:.03,el_木:.03,el_水:.03,el_火:.03,el_土:.03}},
{id:'danling',n:'单灵根轮回',k:'asc',d:'以单灵根之身轮回',ok:()=>S.root.length===1&&!S.hd,dx:60,b:{xp_cult:.05}},
{id:'sanxiu',n:'散修轮回',k:'asc',d:'一世不入任何宗门、也不开宗立派',ok:()=>!S.st.joined&&!S.sect.own&&!S.sect.id,dx:80,b:{xp_all:.03}},
{id:'wudan',n:'不服丹轮回',k:'asc',d:'一世不服任何丹药（含疗伤、破境丹）',ok:()=>!S.st.pill,dx:100,b:{hpp:.05}},
{id:'tixiu',n:'纯体修轮回',k:'asc',d:'一世不施放任何法术和法术战法',ok:()=>!S.st.faUse,dx:80,b:{melee:.05}},
{id:'ni1',n:'人定胜天',k:'asc',hide:1,d:'以「天弃之人」逆命开局，渡过化神圆满劫',ok:()=>S.ni==='天弃之人',dx:40,b:{}},
{id:'ni2',n:'白手问道',k:'asc',hide:1,d:'以「身无长物」逆命开局，渡过化神圆满劫',ok:()=>S.ni==='身无长物',dx:80,b:{}},
{id:'rw25',n:'人界兵谱',k:'col',d:'见过全部 25 种人界飞剑',ok:()=>rwN()>=25,dx:100,b:{dmg:.03}},
{id:'zong',n:'诸宗传承',k:'col',d:'集齐各宗门的镇派兵器',ok:()=>Object.keys(GEAR).filter(k=>GEAR[k].sect).every(k=>S.meta.codex.items['g_'+k]),dx:100,b:{xp_all:.03}},
{id:'renwang',n:'人王之剑',k:'col',d:'铸成人王剑',ok:()=>!!S.meta.codex.items.g_rw_renwang,dx:150,b:{dmg:.03}},
{id:'resall',n:'万妖图志',k:'col',d:'全部妖兽研究圆满',ok:()=>RESMON().every(m=>resLv(m)>=5),dx:150,b:{mobDmg:.05,bossDmg:.05}}];
const CHM=Object.fromEntries(CHAL.map(x=>[x.id,x]));
function chalGet(x){const m=S.meta;m.chal=m.chal||{};if(m.chal[x.id])return;m.chal[x.id]=Date.now();m.daoxin+=x.dx;gotIt('ch',x.id,{r:3,w:'跨世挑战达成'});log(`跨世挑战「${x.n}」达成：道心 +${x.dx}，永久 ${fxText(x.b)}`,'good');if(!gains)FX.push({k:'insight',t:`跨世挑战 · ${x.n}`})}
function chalCol(){let g=false;CHAL.forEach(x=>{if(x.k!=='col'||(S.meta.chal||{})[x.id])return;let ok=false;try{ok=x.ok()}catch(e){}if(ok){chalGet(x);g=true}});if(g){recalc();force=true}}
function chalAscPend(){if(S.bt<4)return [];return CHAL.filter(x=>{if(x.k!=='asc'||(S.meta.chal||{})[x.id])return false;try{return !!x.ok()}catch(e){return false}})}
function chalAsc(){const out=chalAscPend();out.forEach(chalGet);return out}
/* ---------- P3 跨世收集与毕业目标：见闻录各项按历世累计，每项圆满给一次道心和永久加成；总收集到四档里程碑；人王剑按总收集得「人道之力」 ---------- */
const COLK=['gf','dao','pu','df','zb','bs','hz','qy','dgt'];
function colRec(){const c=S.meta.codex;COLK.forEach(k=>c[k]=c[k]||{});S.gf.forEach(id=>c.gf[id]=1);S.dao.forEach(id=>c.dao[id]=1);
for(const k in S.bank)if(S.bank[k]>0&&ITEMS[k]){if(k.startsWith('pu_'))c.pu[k]=1;else if(k.startsWith('df_'))c.df[k]=1}
ZBAO.forEach(z=>{if(has(z.id)||(S.meta.zt||[]).includes(z.id))c.zb[z.id]=1});(S.bsl||[]).forEach(id=>c.bs[id]=1);(S.bodies||[]).forEach(id=>c.hz[id]=1);
QYC.forEach(q=>{if(((S.meta.qy||{})[q.id]||0)>0||(S.qy&&S.qy[q.id]&&S.qy[q.id].done))c.qy[q.id]=1});DGS.forEach(d=>{if(d.theme&&S.dgc.firsts[d.id])c.dgt[d.id]=1})}
const COLG={
wp:{dx:60,b:{sellp:.05,lingjing:.1}},mon:{dx:40,b:{mobDmg:.03}},form:{dx:40,b:{beast:.05}},gf:{dx:50,b:{xp_all:.02}},dao:{dx:40,b:{bt:.01}},
pu:{dx:50,b:{quality:.1}},df:{dx:50,b:{burnRed:.1}},zb:{dx:80,b:{spd_all:.02}},res:{dx:40,b:{bossDmg:.03}},bs:{dx:40,b:{critDmg:.05}},
hz:{dx:40,b:{hpp:.03}},rw:{dx:40,b:{melee:.03}},ach:{dx:60,b:{xp_all:.02}},qy:{dx:40,b:{crit:.01}},dgt:{dx:40,b:{red:.01}}};
/* 可收服的妖兽（非首领、非奇缘专属），每种五个阶位的样子（键：种类、种类:1～4） */
const TAMEM=()=>MON.filter(m=>!m.boss&&!m.qy&&!m.nt);
/* 收服用哪张符：炼气境的妖兽先用一阶御兽符，再往上用二阶；旧制御兽符哪只都行 */
const tameFu=m=>{const i=mapOfMon(m.id),l=i<=0?['fu_ys1','fu_yushou','fu_ys2']:[['fu_ys2','fu_ys3','fu_ys4','fu_ys5'][Math.min(i,4)-1],'fu_yushou'];return l.find(k=>has(k))||null};
/* 该备哪张符；用掉一张（所有得到灵兽的来路都走这里：斩妖、秘境幼崽、孵蛋） */
const tameNeed=m=>['fu_ys1','fu_ys2','fu_ys3','fu_ys4','fu_ys5'][Math.max(0,Math.min(4,mapOfMon(m.id)))];
function fuTake(m){const f=tameFu(m);if(!f)return false;add(f,-1);S.st.fuUsed++;return true}
const tameN=()=>['fu_ys1','fu_ys2','fu_ys3','fu_ys4','fu_ys5','fu_yushou'].reduce((a,k)=>a+(S.bank[k]||0),0);
function formN(){const sp=new Set(TAMEM().map(m=>m.id));return Object.keys(S.meta.codex.forms).filter(k=>{const [a,b]=k.split(':');return sp.has(a)&&(b===undefined||/^[1-4]$/.test(b))}).length}
/* [id,名称,历世,总数,圆满所需比例,本世] */
function colRows(){const c=S.meta.codex,n=o=>Object.keys(o||{}).length,ik=p=>Object.keys(ITEMS).filter(k=>k.startsWith(p)&&(!ITEMS[k].old||c.items[k])),RM=RESMON(),swN=RWB.reduce((a,b)=>a+b.s.filter(x=>c.items['g_'+x]).length,0);
return [['wp','物品',Object.keys(c.items).filter(k=>ITEMS[k]||(k.startsWith('g_')&&GEAR[k.slice(2)])).length,Object.keys(ITEMS).filter(k=>!ITEMS[k].old||c.items[k]).length+Object.keys(GEAR).length,1,null],['mon','妖兽',MON.filter(m=>!m.qy&&c.mons[m.id]).length,MON.filter(m=>!m.qy).length,1,null],['form','灵兽阶位',formN(),TAMEM().length*BTN.length,1,null],
['gf','功法',n(c.gf),GF.length,1,S.gf.length],['dao','道果',n(c.dao),DAO.length,1,S.dao.length],['pu','器谱',n(c.pu),ik('pu_').length,1,ik('pu_').filter(k=>has(k)).length],['df','丹方',n(c.df),ik('df_').length,1,ik('df_').filter(k=>has(k)).length],
['zb','百艺至宝',n(c.zb),ZBAO.length,1,ZBAO.filter(z=>has(z.id)).length],['res','妖兽研究圆满',RM.filter(m=>resLv(m)>=5).length,RM.length,1,null],['bs','基础战法',n(c.bs),BASIC.length,1,(S.bsl||[]).length],
['hz','后天体质',n(c.hz),Object.keys(HOUTZ).length,1,(S.bodies||[]).length],['rw','人王剑飞剑',swN,25,1,null],['ach','成就',ACH.filter(a=>!ACHX.has(a[1])&&S.meta.ach[a[1]]).length,ACH.filter(a=>!ACHX.has(a[1])).length,1,null],
['qy','奇缘',n(c.qy),QYC.length,1,QYC.filter(q=>S.qy&&S.qy[q.id]&&S.qy[q.id].done).length],['dgt','主题秘境首破',n(c.dgt),DGS.filter(d=>d.theme).length,1,DGS.filter(d=>d.theme&&S.dgc.firsts[d.id]).length]]}
const colPart=r=>Math.min(1,r[2]/Math.max(1,Math.ceil(r[3]*r[4])));
const COLM=[{p:.25,n:'初窥人界',dx:50,b:{}},{p:.5,n:'博闻广识',dx:100,b:{xp_all:.02}},{p:.75,n:'阅尽沧桑',dx:150,b:{dmg:.03,hpp:.03}},{p:1,n:'万象归藏',dx:300,b:{lifep:.1,xp_all:.03,dmg:.05}}];
function colCheck(){colRec();const m=S.meta;m.colc=m.colc||{};const rows=colRows();let g=false;
rows.forEach(r=>{if(m.colc[r[0]]||colPart(r)<1)return;const x=COLG[r[0]];m.colc[r[0]]=Date.now();m.daoxin+=x.dx;g=true;log(`人界收集 · ${r[1]}圆满：道心 +${x.dx}，永久 ${fxText(x.b)}`,'good');if(!gains)FX.push({k:'insight',t:`${r[1]}圆满 · ${fxText(x.b)}`})});
const tot=rows.reduce((a,r)=>a+colPart(r),0)/rows.length;if(Math.abs(tot-(m.colTot||0))>1e-4){m.colTot=tot;g=true}
m.colm=m.colm||0;while(m.colm<COLM.length&&tot>=COLM[m.colm].p-1e-9){const x=COLM[m.colm];m.colm++;m.daoxin+=x.dx;g=true;log(`人界总收集达到 ${Math.round(x.p*100)}%「${x.n}」：道心 +${x.dx}${Object.keys(x.b).length?'，永久 '+fxText(x.b):''}`,'good');if(!gains)FX.push({k:'insight',t:`人界收集 · ${x.n}`})}
if(g){recalc();force=true}}
const rdPow=()=>.3*(S.meta.colTot||0);
/* ---------- P3 前世传承：转世时按传承栏位挑几样带走（基础 1 格，道心「传承」可加到 3 格） ---------- */
const inhSlots=()=>1+(S.meta.perks.chuan||0);
function inhOpts(){const o=[];
S.spl.filter(id=>SPLM[id]&&!SPLM[id].gone&&SPLM[id].src!=='start'&&splLv(id)>=9).forEach(id=>o.push({k:'sp:'+id,n:`招式·${SPLM[id].n}（来世已学会，三层）`}));
/* v0.95 体质只走「体质传承」，遗泽不再带体质 */
S.beasts.filter(b=>b.tier>=2).forEach(b=>o.push({k:'bs:'+b.u,n:`灵兽血脉·${bName(b)}（来世一阶幼兽${b.old?'，保留特技':''}）`}));
Object.keys(S.bank).filter(id=>S.bank[id]>0&&ITEMS[id]&&/^(pu|df)_/.test(id)).forEach(id=>o.push({k:'it:'+id,n:`秘传·${ITEMS[id].n}（来世仍在袋中）`}));
return o}
/* v0.95 前世传承（三选一）：只影响下一世的培养进度。灵根传承 = 前世提纯过的一系；根骨传承 = 前世淬骨过的一门；体质传承 = 前世炼成过的一种特殊体质 */
function qcOpts(){const pk=S.meta.perks,o=[];
if(pk.lgcc)ELS.filter(e=>((S.rootP||{})[e]||0)>0).forEach(e=>o.push({k:'lg:'+e,n:`灵根传承·${e}（来世测出${e}灵根即带提纯 ${S.rootP[e]} 次）`}));
if(pk.ggcc)MENS.filter(m=>((S.guP||{})[m]||0)>0).forEach(m=>o.push({k:'gg:'+m,n:`根骨传承·${m}（来世通${m}门即带淬骨 ${S.guP[m]} 次）`}));
if(pk.dingti){MENS.filter(m=>((S.gw||{}).gy||{})[m]).forEach(m=>o.push({k:'tz:'+m,n:`根骨圆满传承·${m}（来世通${m}门即已圆满）`}));if(S.gw&&S.gw.dt)o.push({k:'tz:daoti',n:'体质传承·先天道体（来世开局即已炼成）'})}
return o}
function qcPrep(k){if(!k||!qcOpts().some(x=>x.k===k))return {};const t=k.slice(0,2),v=k.slice(3);
if(t==='lg')return {fixRP:{e:v,n:S.rootP[v]}};if(t==='gg')return {fixGP:{m:v,n:S.guP[v]}};if(t==='tz')return {fixTi:v};return {}}
/* v0.95 人界圆满：补齐各种「第一次」。全部按历世累计；本世一栏只是参考 */
function yuanRows(){const m=S.meta,c=m.codex||{},cn=m.ccN||{},gs=new Set([...S.gf,...Object.keys(c.gf||{})]),mu=mutAll(),tz=tzAll().filter(id=>TZREQ[id]),TZN=Object.keys(TZREQ).length,J=[0,1,2,3,4];
const dt=(m.bodyHad||[]).includes('daoti')||!!(S.gw&&S.gw.dt);
return [
{id:'jie',n:'五次突破皆渡第三档',x:J.filter(i=>(m.jie3||{})[i]).length,y:5,life:J.filter(i=>jieT(i)===2).length,d:J.map(i=>{const t=(m.jieMax||{})[i];return `${TRIB[i].n}：${t!=null&&t>=0?JIE[i].names[t]:'未渡'}${t===2?' ✓':''}`}).join(' · ')},
{id:'yw',n:'五只妖王同阶首破',x:YW.filter(y=>(m.ywT||{})[y.i]).length,y:YW.length,life:null,d:YW.map(y=>`${(c.mons||{})[y.id]?y.n:'？？？'}${(m.ywT||{})[y.i]?'✓':''}`).join(' · ')},
{id:'cc',n:'六宗传承各拿满三份',x:Object.keys(CCS).reduce((a,k)=>a+Math.min(3,cn[k]||0),0),y:Object.keys(CCS).length*3,life:Object.keys(CCS).reduce((a,k)=>a+(((S.cc||{})[k]||{}).n||0),0),d:Object.keys(CCS).map(k=>`${SECTM[k]?SECTM[k].n:k} ${Math.min(3,cn[k]||0)}/3`).join(' · ')},
{id:'gf',n:'全部功法',x:GF.filter(g=>gs.has(g.id)).length,y:GF.length,t:typeof gfCnt==='function'?gfCnt([...gs]):'',life:null,d:'功法跨世保留'},
{id:'mt',n:'五系灵根圆满与四门根骨圆满',x:(m.ryHad||[]).length+(m.gyHad||[]).length,y:ELS.length+MENS.length,life:mu.length+tz.length,d:`灵根圆满 ${(m.ryHad||[]).length}/${ELS.length} · 根骨圆满 ${(m.gyHad||[]).length}/${MENS.length}`},
{id:'hd',n:'混沌灵根',x:(m.hdHad||isHundun())?1:0,y:1,life:isHundun()?1:0,d:''},
{id:'dt',n:'先天道体',x:dt?1:0,y:1,life:S.gw&&S.gw.dt?1:0,d:''}]}
const yuanN=()=>yuanRows().filter(r=>r.x>=r.y).length;
const yuanDone=()=>{const r=yuanRows();return r.every(x=>x.x>=x.y)};
/* 在旧一世里把选择换成「新一世里执行」的动作 */
function inhPrep(keys){const ok=new Set(inhOpts().map(x=>x.k)),out=[];[...new Set(keys||[])].filter(k=>ok.has(k)).slice(0,inhSlots()).forEach(k=>{const [t,v]=[k.slice(0,2),k.slice(3)];
if(t==='gf')out.push(()=>{const had=S.gf.includes(v),p=S.gfm[v];if(!had)S.gf.push(v);S.gfm[v]=Math.max(S.gfm[v]||0,LAYERXP[3]);IU(['gf',v,had,p])});
if(t==='sp')out.push(()=>{const had=S.spl.includes(v),p=S.shm[v];if(!had)S.spl.push(v);S.shm[v]=Math.max(S.shm[v]||0,MOVEXP[3]);IU(['sp',v,had,p])});
if(t==='bd')out.push(()=>{S.bodies=S.bodies||[];const had=S.bodies.includes(v);if(!had)S.bodies.push(v);S.body2=v;IU(['bd',v,had])});
if(t==='bs'){const b=S.beasts.find(x=>x.u===+v);if(b){const sp=b.sp,old=b.old;out.push(()=>{const n=addBeast(sp);if(n){n.tier=1;if(old)n.old=JSON.parse(JSON.stringify(old));formSeen(n);n.hp=bMaxHp(n);IU(['bs',n.u])}})}}
if(t==='it')out.push(()=>{add(v,1);IU(['it',v])})});return out}
const IU=e=>{S.inhU=S.inhU||{relic:null,undo:[]};S.inhU.undo.push(e)};
function rebirth(opts){if(!canAsc())return false;opts=opts||{};
if(!S.lhSet&&!lhSettle())return false;const chNew=(S.lhSet.chal||[]).map(x=>x.n);const meta=S.meta;meta.bestLv=meta.bestLv||{};for(const k in SK)meta.bestLv[k]=Math.max(meta.bestLv[k]||0,L(k));meta.bodyHad=meta.bodyHad||[];[S.body,...(S.bodies||[]),S.gw&&S.gw.dt?'daoti':null].forEach(x=>{if(x&&!meta.bodyHad.includes(x))meta.bodyHad.push(x)});meta.mutHad=meta.mutHad||[];if(!S.hd)Object.keys(S.mut||{}).forEach(e=>{if(!meta.mutHad.includes(e))meta.mutHad.push(e)});if(S.hd||isHundun())meta.hdHad=1;meta.jieMax=meta.jieMax||{};for(const i in (S.jie||{}))if(S.jie[i]!=null)meta.jieMax[i]=Math.max(meta.jieMax[i]??-1,S.jie[i]);meta.ids=meta.ids||{};const nw=identNew();nw.forEach(x=>meta.ids[x.id]=1);meta.lives++;/* 圆满劫的伤害与经验奖励记在轮回数据里，只管下一世 */meta.ymG=jieT(4)!=null?JIE[4].g[jieT(4)].slice():null;
const relic=opts.relic?S.gear.find(g=>g.u===opts.relic):null;const inh=inhPrep(opts.inh);const qc=qcPrep(opts.qc);/* 功法跨世保留（含熟练度层数） */const gfK=S.gf.slice(),gfmK={...(S.gfm||{})};
if(meta.town){const t=meta.town;for(const k in t.b)t.b[k]=Math.max(0,t.b[k]-1);t.b.juchu=Math.max(1,t.b.juchu);t.qy=40;t.disc=Math.min(Math.floor(t.disc/2),10+t.b.juchu*10);t.gold=Math.floor((t.gold||0)/2);t.rk=Math.max(0,(t.rk||0)-1);dzRebirth(t)}
GOTM=true;/* 转世带来的东西不算新得 */S=freshLife(meta);
S.gf=gfK;S.gfm=gfmK;Object.assign(S,qc);applyRoot(rollFull());fateFix();
const mem=meta.perks.memory||0;if(mem)for(const k in S.xp)if(k!=='cult')S.xp[k]=XPT[mem*3];
S.gold+=(meta.perks.gold||0)*500;
if(relic){relic.u=S.uid++;S.gear.push(relic);S.inhU=S.inhU||{relic:null,undo:[]};S.inhU.relic=relic.u}(meta.zt||[]).forEach(id=>{if(ZBM[id])add(ZBM[id].pu,1)});
if(meta.town){S.sect.own=true;S.sect.rank=5}
inh.forEach(f=>f());const idn=opts.ident&&meta.ids[opts.ident]&&IDM[opts.ident];if(idn){S.ident=idn.id;idn.go()}
recalc();checkSpells();GOTM=false;save();force=true;
log(`第 ${meta.lives} 世开始了。${idn?`此世身份：${idn.n}。`:''}${nw.length?`前世所成，解锁转世身份：${nw.map(x=>x.n).join('、')}。`:''}${chNew.length?`跨世挑战达成：${chNew.join('、')}。`:''}`,'good')}
function buyPerk(id){const p=PERKS.find(x=>x.id===id),l=S.meta.perks[id]||0;if(l>=p.max)return;const c=p.cost(l);if(S.meta.daoxin<c)return;S.meta.daoxin-=c;S.meta.perks[id]=l+1;recalc();force=true}

/* ---------- 离线 ---------- */
const actWhat=()=>!S.act?'静养':S.act.sk==='combat'?(S.dgRun?'闯荡'+DGS.find(d=>d.id===S.dgRun.id).n:'斩妖'):(ALLACT[S.act.id].n||SK[S.act.sk].n);
/* 页面在后台的这一段。浏览器会把后台页的计时器降到一分钟一次，离线结算于是一分钟一小段；
   时间和收获都累在 S.away（随存档存，后台页被浏览器回收重载也接得上），回到页面时 awayShow 只报一次总数 */
const awayNew=()=>({sec:0,off:0,what:actWhat(),g:{items:{},xp:{},gold:0},gl:[]});
function awayShow(){const A=S.away;S.away=null;if(!A)return;const gl=A.gl||[];if(A.off&&A.sec>60)outModal(A.sec,A.what,A.g,gl);else gl.forEach(e=>GOTQ.push({...e,at:performance.now()}))/* 只切走一小会儿：照常弹卡片 */}
/* 战斗按 0.1 秒一步走，和开着页面时一样。多出的一丝是为了让 2.2 秒这类出手间隔正好第 22 步到点：
   浮点数把 0.1 连加 22 次可能差一点点不到，出手就晚一步 */
const STEP=.1+1e-9;
function offline(sec,show){const A=S.away;
if(S.act&&S.act.sk==='combat'&&MONM[S.act.id]&&MONM[S.act.id].yw){log('闭关期间不挑战妖王，已撤离','warn');stop()}
if(S.act&&S.act.sk==='combat'&&MONM[S.act.id]&&MONM[S.act.id].cc){log('闭关期间不上门夺传承，已撤离','warn');stop()}if(!A||!A.off)S.ccOff=0;
const t0=Date.now()-sec*1000;/* 离线这一段从什么时候开始，记「几点停的」用 */sec=Math.min(sec,8*3600+(B.offline||0)*3600);
gains=A?A.g:{items:{},xp:{},gold:0};if(A)GOTOF=A.gl=A.gl||[];else if(show)GOTOF=[];
const what=actWhat();
/* 每一步现看在做什么：队列中途从采药轮到斩妖，也要换成战斗的步长 */
for(let t=0,st;t<sec&&!S.dead;t+=st){st=S.act&&S.act.sk==='combat'?STEP:1;C.offAt=t0+t*1000;C.offT=t;tick(st);goalTick()}
const g=gains;gains=null;C.offAt=C.offT=null;force=true;checkDao();S.avAgg=null;const gl=GOTOF||[];GOTOF=null;
if(A){A.sec+=sec;A.off=1}else if(show)outModal(sec,what,g,gl)}
function outModal(sec,what,g,gl=[]){
const it=Object.entries(g.items).filter(([k])=>!gl.some(e=>e.k==='i'&&e.x===k)).slice(0,24).map(([k,n])=>`<li>${icon(ITEMS[k].ic,ITEMS[k].c)} ${ITEMS[k].n} ×${fmt(n)}</li>`).join('');
const xp=Object.entries(g.xp).map(([k,n])=>`<li>${SK[k].n} +${fmt(n)}</li>`).join('');
const h=Math.floor(sec/3600),mi=Math.floor(sec%3600/60);
modal(`<h3>出关</h3><p>你闭关了 ${h?h+' 小时 ':''}${mi} 分钟，期间在${what}。</p>${loseOffHtml(g.df,sec)}${gotOff(gl)}${g.gold?`<p>得灵石 ${fmt(g.gold)}</p>`:''}${it?`<ul class="cols">${it}</ul>`:''}${xp?`<ul class="cols">${xp}</ul>`:''}${avOff(g.av)}`)}
/* 离线结算里单列化身历练所得 */
function avOff(X){if(!X||!(X.k||X.d))return '';const it=Object.entries(X.items).slice(0,12).map(([k,n])=>`<li>${icon(ITEMS[k].ic,ITEMS[k].c)} ${ITEMS[k].n} ×${fmt(n)}</li>`).join('');
return `<h4>化身历练所得</h4><p>${X.k?`斩妖 ${fmt(X.k)} 只`:''}${X.k&&X.d?'、':''}${X.d?`秘境 ${fmt(X.d)} 趟`:''}，得灵石 ${fmt(X.gold)}${X.w>0?`<span class="tool">（超出本体收益上限未发约 ${fmt(Math.round(X.w))}）</span>`:''}</p>${it?`<ul class="cols">${it}</ul>`:''}`}

/* ================= 成就 ================= */
const TOTLV=()=>Object.keys(SK).reduce((a,k)=>a+L(k),0);
const ACH=[
['修行','zhuji','筑基','突破至筑基',()=>S.bt>=1,500],['修行','jindan','结丹','突破至金丹',()=>S.bt>=2,3000],['修行','yuanying','元婴','突破至元婴',()=>S.bt>=3,15000],['修行','huashen','化神','突破至化神',()=>S.bt>=4,60000],
['修行','trib1','初历天劫','渡过一次雷劫',()=>S.meta.st.trib>=1,2000],['修行','trib5','劫后余生','累计渡过 5 次雷劫',()=>S.meta.st.trib>=5,20000],
['修行','life2','再入轮回','第一次轮回转世',()=>S.meta.lives>=2,10000],['修行','life5','五世修士','经历五世',()=>S.meta.lives>=5,50000],
['百艺','lv30','小有所成','任一技艺达到 30 级',()=>Object.keys(SK).some(k=>L(k)>=30),800],['百艺','lv50','登堂入室','任一技艺达到 50 级',()=>Object.keys(SK).some(k=>L(k)>=50),5000],
['百艺','lv85','炉火纯青','任一技艺达到 85 级',()=>Object.keys(SK).some(k=>L(k)>=85),30000],['百艺','lv99','臻于化境','任一技艺达到 99 级',()=>Object.keys(SK).some(k=>L(k)>=99),80000],
['百艺','tot300','博采众长','技艺等级合计 300',()=>TOTLV()>=300,8000],['百艺','tot800','万法皆通','技艺等级合计 800',()=>TOTLV()>=800,40000],
['百艺','acts1k','勤修不辍','累计完成 1000 次活动',()=>S.meta.st.acts>=1000,2000],['战斗','res1','知己知彼','任一妖兽研究圆满',()=>RESMON().some(m=>resLv(m)>=5),10000],['战斗','resAll','万妖图志','全部妖兽研究圆满',()=>RESMON().every(m=>resLv(m)>=5),200000],['百艺','zb9','百艺宗师','集齐九件百艺至宝',()=>ZBAO.every(z=>has(z.id)),100000],['百艺','zb1','器成通神','炼成第一件百艺至宝',()=>ZBAO.some(z=>has(z.id)),20000],['百艺','acts10k','滴水穿石','累计完成 10000 次活动',()=>S.meta.st.acts>=1e4,20000],
['百艺','alch500','丹道小成','累计炼丹 500 炉',()=>(S.meta.st.by.alch||0)>=500,6000],['百艺','forge500','百炼成钢','累计炼器 500 次',()=>(S.meta.st.by.forge||0)>=500,6000],['百艺','fu500','符道小成','累计制符 500 张',()=>(S.meta.st.by.fu||0)>=500,6000],
['战斗','k100','初试锋芒','累计斩妖 100',()=>S.meta.st.kills>=100,1000],['战斗','k1k','斩妖除魔','累计斩妖 1000',()=>S.meta.st.kills>=1000,8000],['战斗','k10k','万妖辟易','累计斩妖 10000',()=>S.meta.st.kills>=1e4,50000],
['战斗','huwang','狐王伏诛','击败九尾狐王',()=>(S.kills.huwang||0)>0,2000],['战斗','gujiang','白骨成灰','击败白骨魔将',()=>(S.kills.gujiang||0)>0,6000],['战斗','yanlong','屠龙','击败炎龙',()=>(S.kills.yanlong||0)>0,20000],
['战斗','xuanwu','镇岳','击败玄武真灵',()=>(S.kills.xuanwu||0)>0,40000],['战斗','tianmozun','诛魔','击败天魔尊',()=>(S.kills.tianmozun||0)>0,100000],
['战斗','hit1k','一击千钧','单次伤害达到 1,000',()=>S.meta.st.maxHit>=1000,3000],['战斗','hit10k','开山断岳','单次伤害达到 10,000',()=>S.meta.st.maxHit>=1e4,25000],
['战斗','dg1','初探秘境','通关一次秘境',()=>S.meta.st.dg>=1,2000],['战斗','dgall','踏遍秘境','首破全部秘境',()=>{const l=DGS.filter(d=>d.id!=='xuehe'&&d.id!=='zudi'&&!d.theme);return l.length>0&&l.every(d=>S.dgc.firsts[d.id])},60000],
['招式','spl20','招式渐丰','习得 20 门招式',()=>S.spl.length>=20,3000],['招式','spl40','百家之长','习得 40 门招式',()=>S.spl.length>=40,30000],
['招式','evo1','脱胎换骨','任一基础招式完成第一次进化',()=>SPL.some(x=>x.src==='evo'&&S.spl.includes(x.id)),2000],['招式','evo2','登峰造极','任一招式进化至大成',()=>SPL.some(x=>x.src==='evo'&&!x.evo&&S.spl.includes(x.id)),20000],
['伙伴','tame','灵兽为伴','收服第一只灵兽',()=>S.beasts.length>0,800],['伙伴','beast4','化形','任一灵兽进化至最高阶',()=>S.beasts.some(b=>b.tier>=4),40000],['伙伴','pup','巧夺天工','造出第一具傀儡',()=>(S.st.pups||0)>0,3000],
['宗门','join','入门','拜入一个宗门',()=>!!S.sect.id&&S.sect.rank>=1,500],['宗门','elder','长老','晋升宗门长老',()=>S.sect.rank>=4||S.sect.own,10000],['宗门','leader','一宗之主','成为宗主',()=>!!S.sect.own,30000],
['道途','dao3','道果三枚','证得 3 枚道果',()=>S.dao.length>=3,10000],['道途','gf10','博览群书','参悟 10 部功法',()=>S.gf.length>=10,6000],['道途','niming1','人定胜天','逆命开局（天弃之人）渡过化神圆满劫',()=>!!(S.meta.chal||{}).ni1,0],['道途','niming2','白手问道','逆命开局（身无长物）渡过化神圆满劫',()=>!!(S.meta.chal||{}).ni2,0],['道途','yuanman','人界圆满','人界圆满清单全部完成（只给名号）',()=>yuanDone(),0]];
/* 人界圆满不给数值：不计入成就数、每 5 个成就的经验加成和成就收集 */
const ACHX=new Set(['yuanman']);
const achN=()=>Object.keys(S.meta.ach).filter(k=>!ACHX.has(k)).length;
function achBonus(){if(typeof S==='undefined'||!S.meta||!S.meta.ach)return {};return {xp_all:Math.floor((achN()+((S.meta.old28||{}).ach||[]).length)/5)*.01}/* 已取消的旧成就仍算进这项加成 */}
function checkAch(){chalCol();colCheck();lgTick();bsCheck();bodyCheck();qyCheck();if(S.ylb){add('shoudan',5);S.ylb=null}let got=false;ACH.forEach(([g,id,n,d,f,r])=>{if(S.meta.ach[id])return;let ok=false;try{ok=f()}catch(e){}if(ok){S.meta.ach[id]=Date.now();gotIt('ach',id,{r:1,w:d});log(`成就达成「${n}」：${d}。获得名号「${n}」`,'good');got=true;if(!gains)FX.push({k:'insight',t:insT()})}});if(got){recalc();force=true}}
/* ================= 配置方案 ================= */
function presetSave(i){S.presets[i]={n:(S.presets[i]&&S.presets[i].n)||`方案 ${i+1}`,spells:[...S.spells],spn:[...spnL()],eq:{...S.eq},gfe:JSON.parse(JSON.stringify(S.gfe)),fuA:S.fuA,fuD:S.fuD,food:S.food,beasts:S.beasts.filter(b=>b.role==='fight').map(b=>b.u),pups:S.pups.filter(p=>p.fight).map(p=>p.u),bs:S.bs};log(`已保存到「${S.presets[i].n}」`,'')}
function presetLoad(i){const P=S.presets[i];if(!P)return;if(P.bs)S.bs=bsHas(P.bs)?P.bs:'pugong';{const n=P.spells.map((id,i)=>(P.spn||[])[i]||1);S.spn=n.filter((_,i)=>S.spl.includes(P.spells[i]));S.spells=P.spells.filter(id=>S.spl.includes(id))}C.oi=0;C.pad='';
for(const sl of SLOTS){const u=P.eq[sl];S.eq[sl]=u&&S.gear.some(g=>g.u===u)?u:null}
for(const k in P.gfe)S.gfe[k]=P.gfe[k].map(id=>id&&S.gf.includes(id)?id:null);
S.fuA=P.fuA;S.fuD=P.fuD;S.food=P.food;
S.beasts.forEach(b=>{if(b.role==='fight'&&!P.beasts.includes(b.u))b.role='idle'});P.beasts.forEach(u=>{const b=S.beasts.find(x=>x.u===u);if(b&&b.role!=='fight'&&S.beasts.filter(x=>x.role==='fight').length<fightBeastCap())b.role='fight'});
S.pups.forEach(p=>{if(p.kind==='war')p.fight=P.pups.includes(p.u)});recalc();log(`已切换到「${P.n}」`,'good');force=true}
/* ================= 挂机目标与队列 ================= */
const goalTxt=g=>!g||g.type==='none'?'不限':g.type==='fq'?'战斗队列':g.type==='n'?`做 ${g.v} 次`:g.type==='lv'?(g.full?'练到圆满':`练到 ${g.v} 级`):g.type==='kill'?(g.f&&MONM[g.id]&&MONM[g.id].boss?`斩 ${g.v} 次`:`斩 ${g.v} 只`):g.type==='have'?`凑够 ${g.v} 个${ITEMS[g.item]?ITEMS[g.item].n:''}`:`${ITEMS[g.item]?ITEMS[g.item].n:''}剩 ${g.v} 个`;
function goalMet(g){if(!g||g.type==='none')return false;if(g.type==='have')return (S.bank[g.item]||0)>=g.v;if(g.f){if(!MONM[g.id])return true;return g.type==='kill'&&(S.kills[g.id]||0)-(g.k0||0)>=g.v}const a=ALLACT[g.id];if(!a)return true;if(g.type==='n')return (g.done||0)>=g.v;if(g.type==='lv')return g.full?atCap(a.sk)||L(a.sk)>g.v:L(a.sk)>=g.v||L(a.sk)>=lvCap(a.sk);if(g.type==='item')return (S.bank[g.item]||0)<=g.v;return false}
/* 目标追踪：最多 3 个方子，显示缺料与来源，可一键排产；做成一次后自动结束追踪 */
function trackOn(id){S.track=S.track||[];const i=S.track.indexOf(id);if(i>=0)S.track.splice(i,1);else{if(S.track.length>=3)S.track.shift();S.track.push(id)}force=true}
function trackInfo(a){const ins=Object.entries(a.in||{}).map(([id,n])=>({id,need:n,have:Math.min(S.bank[id]||0,n)})),gin=(a.gin||[]).map(b=>({b,ok:!!rwFree(b)}));
const parts=ins.map(x=>x.have/x.need).concat(gin.map(x=>x.ok?1:0)),lvOk=L(a.sk)>=aLv(a);if(!lvOk)parts.push(L(a.sk)/a.lv);return {ins,gin,lvOk,p:parts.length?parts.reduce((s,x)=>s+x,0)/parts.length:1}}
function trackPlan(id){const a=ALLACT[id];if(!a)return;const {plan,miss}=planItems(Object.entries(a.in||{}));(a.gin||[]).forEach(b=>{if(!rwFree(b))miss.push(GEAR[b].n)});
if(!canDo(a,1))plan.push({id,g:{type:'n',v:1}});const qr=qAddBulk(plan);log(plan.length?`已为「${actName(a)}」排进队列 ${qr.q} 项${qr.p?`、待排 ${qr.p} 项`:''}${miss.length?`；${[...new Set(miss)].join('、')}要另外去找`:''}`:`「${actName(a)}」现在排不了：${[...new Set(miss)].join('、')||canDo(a,1)}`,'');if(!S.act&&plan.length)nextInQueue();force=true}
/* ---- 规格 13：队列 ---- 最多五项（含正在做的），超出的进「待排」；战斗项带 f:1，id 是妖兽 id */
/* QMAX 在 save.js */
const mapOfMon=id=>MAPS.findIndex(x=>x.mons.includes(id)||x.boss===id);
const goalName=g=>g.id===FQID?'斩妖':g.f?(MONM[g.id]?MONM[g.id].n:''):(ALLACT[g.id]?actName(ALLACT[g.id]):'');
function goalAlive(g){if(!g)return false;if(g.f)return !!(S.act&&S.act.sk==='combat'&&!S.dgRun&&(S.act.id===g.id||(g.bm>=0&&mapOfMon(S.act.id)===g.bm)));return !!(S.act&&S.act.id===g.id)}
/* 正在做的那一项占一格：带目标的事，或由挂机队列连过来的战斗队列 */
const qCur=()=>S.goal&&goalAlive(S.goal)||S.fq.on&&S.fq.lk?1:0;
const qSlots=()=>S.queue.length+qCur();
function fightWhy(id){const i=mapOfMon(id),m=MONM[id];if(!m||i<0)return '这个对手不能排进队列';if(selfMarch())return '宗主亲征中';if(S.bt<MAPS[i].req)return `需${REALMS[MAPS[i].req].n}境界`;if(!mOpen(id))return mLockTxt(id);return ''}
function fightStart(id){const i=mapOfMon(id),mp=MAPS[i],m=MONM[id];let tid=id;if(m.boss&&!bossOk(mp))tid=farmMon(mp)||loopMon(mp);/* 本来就在这里刷，接着刷那只攒首领 */
 if(!(S.act&&S.act.sk==='combat'&&!S.dgRun&&S.act.id===tid))fight(tid);
 if(!(S.act&&S.act.sk==='combat'&&!S.dgRun&&S.act.id===tid))return false;if(tid!==id)S.bossLoop=mpK(mp);return true}
function qRemember(){if(!C.qkeep&&!S.goal&&!S.queue.length&&S.act&&!S.dgRun&&!(S.act.sk==='combat'&&MONM[S.act.id]&&(MONM[S.act.id].yw||MONM[S.act.id].cc||MONM[S.act.id].ccb)))S.qBack=S.act.sk==='combat'?{f:1,id:S.act.id}:{id:S.act.id}}
/* start 对正在做的同一件事是「再点一下停止」；队列里接着做同一件事要继续，不能停 */
const qStart=id=>{if(!(S.act&&S.act.id===id))start(id)};
function startGoal(id,g,f){g=g||{type:'none'};if(f){if(fightWhy(id))return false;qRemember();if(!fightStart(id))return false;S.goal={id,f:1,...g,done:0,k0:S.kills[id]||0,bm:mapOfMon(id)};return true}
 const a=ALLACT[id];if(!a||canDo(a))return false;qRemember();qStart(id);S.goal={id,...g,done:0,x0:S.xp[a.sk]||0,b0:g.item?(S.bank[g.item]||0):0};return true}
/* 老存档队列超出五项转入待排：见 save.js normalize */
function qFill(){S.pend=S.pend||[];const cur=qCur();while(S.pend.length&&S.queue.length+cur<QMAX)S.queue.push(S.pend.shift())}
/* 手动加一项：满了返回 false；没在做带目标的事时，战斗项马上开始，其余等当前这一次做完 */
function qAdd(it){if(qSlots()>=QMAX){log('队列已满','warn');window.QFL=performance.now();force=true;setTimeout(()=>{force=true;dirty=true},1700);return false}qRemember();S.queue.push(it);if(!S.act||(it.f&&S.act.sk==='combat'&&(!S.goal||S.goal.type==='none')))nextInQueue();force=true;return true}
/* 批量排产（一键排产、收购单）：放不下的进待排 */
function qAddBulk(list){S.pend=S.pend||[];let q=0,p=0;qRemember();list.forEach(x=>{if(qSlots()<QMAX){S.queue.push(x);q++}else{S.pend.push(x);p++}});return {q,p}}
function qEndGo(){const m=S.qEnd,b=S.qBack;S.qBack=null;
 if(m==='back'&&b&&b.f&&S.ko&&b.id===S.ko.m){stop();return}/* 原来那件事就是斩刚打赢你的那只：停下 */
 if(m==='back'&&b){if(b.f){if(MONM[b.id]&&!fightWhy(b.id)&&fightStart(b.id)){log(`队列已完成，回到「${MONM[b.id].n}」`,'');return}}else if(ALLACT[b.id]&&!canDo(ALLACT[b.id])){qStart(b.id);log(`队列已完成，回到「${actName(ALLACT[b.id])}」`,'');return}}
 if((m==='cult'||m==='back')&&!canDo(ALLACT.x1)){qStart('x1');log('队列已完成，回去静修。','')}else stop()}
/* 目标进度：[已完成比例, 文字, 预计剩余秒数]。cur=是否正在进行 */
const tFmt=t=>!isFinite(t)||t<0?'—':t<60?Math.ceil(t)+' 秒':t<3600?Math.ceil(t/60)+' 分':(t/3600).toFixed(2)+' 小时';
function goalProg(g,cur){if(g&&g.f){const m=MONM[g.id];if(!m)return [0,'',0];const t=typeof mstat==='function'?mstat(g.id):null,sec=t?t.sec:m.boss?40:6;
 if(g.type==='kill'){const dn=cur?Math.max(0,(S.kills[g.id]||0)-(g.k0||0)):0,mp=m.boss&&MAPS[mapOfMon(g.id)];if(mp&&cur&&!bossOk(mp)){const bc=bossC(mp);return [dn/g.v,`引首领 ${bc} / ${BOSSN} · 斩首领 ${dn} / ${g.v}`,(BOSSN-bc)*6+(g.v-dn)*(40+BOSSN*6)]}return [dn/g.v,`${m.boss?'斩首领 ':''}${dn} / ${g.v} ${m.boss?'次':'只'}`,(g.v-dn)*sec]}
 if(g.type==='have'){const have=S.bank[g.item]||0,dr=(m.drops||[]).find(x=>x[0]===g.item),per=dr?dr[1]*dr[2]*(1+(B.drop||0))*(1+killD(dr[0])):0;return [Math.min(1,have/g.v),`${ITEMS[g.item]?ITEMS[g.item].n:''} ${fmt(have)} / ${g.v}`,per>0?Math.max(0,g.v-have)/per*sec:Infinity]}
 return [null,'不限',Infinity]}
const a=ALLACT[g.id];if(!a)return [0,'',0];const E=typeof effA==='function'?effA(a):null,d=E?E.d:dur(a);
if(!g||g.type==='none')return [null,'不限次数',Infinity];
if(g.type==='have'){const have=S.bank[g.item]||0,q=E?(E.out[g.item]||0):((a.out&&a.out[g.item])||0);return [Math.min(1,have/g.v),`${ITEMS[g.item]?ITEMS[g.item].n:''} ${fmt(have)} / ${g.v}`,q>0?Math.max(0,g.v-have)/q*d:Infinity]}
if(g.type==='n'){const dn=cur?(g.done||0):0;return [dn/g.v,`${dn} / ${g.v} 次`,(g.v-dn)*d]}
if(g.type==='lv'){const cap=Math.min(g.v,lvCap(a.sk)),tx=g.full?lvFull(a.sk):xpT(a.sk)[cap-1]||0,P=lvPlan(a,g.full?'max':cap),xp=S.xp[a.sk]||0,x0=cur&&g.x0!=null?g.x0:xp;const p=tx<=x0?1:(xp-x0)/(tx-x0);return [Math.max(0,Math.min(1,p)),`${L(a.sk)} / ${g.full?lvEnd(a.sk):cap+' 级'} · 还要 ${fmt(P.n)} 次`,P.t]}
if(g.type==='item'){const have=S.bank[g.item]||0,per=(a.in&&a.in[g.item])||1,b0=cur&&g.b0?g.b0:have;const p=b0<=g.v?1:(b0-have)/(b0-g.v);return [Math.max(0,Math.min(1,p)),`${ITEMS[g.item]?ITEMS[g.item].n:''} 剩 ${fmt(have)} → ${g.v}`,Math.max(0,have-g.v)/per*d]}
return [0,'',0]}
function nextInQueue(){qFill();while(S.queue.length){const q=S.queue.shift();if(q.id===FQID){if(fqLink()){qFill();return true}qFill();continue}if(q.f&&koSkip(q.id)){log(`队列：跳过「${MONM[q.id].n}」，刚打输过，自己点它才再去`,'warn');qFill();continue}if(startGoal(q.id,q.g,q.f)){log(`队列：开始「${goalName(S.goal)}」（${goalTxt(q.g)}）`,'');qFill();return true}const nm=goalName(q);if(nm)log(`队列：跳过「${nm}」，${q.f?fightWhy(q.id)||'现在打不了':canDo(ALLACT[q.id])||'现在做不了'}`,'warn');qFill()}
S.goal=null;qEndGo();return false}
function goalTick(){if(fqTick())return;const ck=C.cycK;if(C.qgo){C.qgo=0;C.cyc=0;if(!S.act){S.goal=null;nextInQueue();force=true;return}}
/* 没设目标地斩着妖：斩完手上这只就切到队列 */if(C.cycK){C.cycK=0;if(S.queue.length&&S.act&&S.act.sk==='combat'&&!S.dgRun&&(!S.goal||S.goal.type==='none'||!goalAlive(S.goal))){nextInQueue();force=true;return}}
if(C.cyc){C.cyc=0;/* 当前在做不限次数的事（或没设目标）：这一次做完就切到队列 */if(S.queue.length&&S.act&&S.act.sk!=='combat'&&(!S.goal||S.goal.type==='none')){nextInQueue();force=true;return}}if(ck&&!goalMet(S.goal)&&soloBoss())return;if(!S.goal)return;if(!goalAlive(S.goal)){S.goal=null;return}if(goalMet(S.goal)){log(`「${goalName(S.goal)}」已达目标（${goalTxt(S.goal)}）`,'good');nextInQueue();force=true}}

