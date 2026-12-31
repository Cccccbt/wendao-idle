/* 平衡实验室：摆一个人、真打。后台线程和「亲手打」共用摆人那一半（labSet）。
   口径照验证线程的尺子（项目文件 sim/verify/page.js）：打的就是游戏里的 combat()，这里不另写任何伤害公式。 */
const LF=['金','水','木','火','土'],LW=['拳','掌','腿','剑'];
const LROWS=[...LF,...LW,'fa2','fa3','fa4','fa5','wu2','wu3','wu4','du','top'];
/* 五行亲和按第一世的累计斩妖数 */
const LAFF=[200,1100,4000,7000,14000],/* 打首领、量掉血带的丹：本境界有方子、主线的人炼得出的疗伤丹（总设计 2026-12-30 定；培元丹、九转还魂丹已经没有方子；化神主线炼不出太乙回春丹，带大还丹） */LFOOD=['huichun','huiyuan','shengsheng','dahuan','dahuan'];
/* 替身首领：气血倍数取到单修中位三十秒上下 */
const LHX=[60,25,10,5,5],LHXG=50;
const labRoots=k=>k==='du'?[LF,LW]:k.slice(0,2)==='fa'?[LF,[]]:k.slice(0,2)==='wu'?[[],LW]:[LF.includes(k)?[k]:[],LW.includes(k)?[k]:[]];
const labParse=o=>o.split(' ').filter(Boolean).map(x=>{const [i,n]=x.split('*');return [i,+n||1]});
const labDep=id=>{let d=0,p;while(p=SPL.find(y=>y.evo===id)){d++;id=p.id}return d};
/* 能用到第几式，看「招式进化」那一格（线上不限）；还不能用的那一式，换成它进化前的 */const labEvo=bt=>LABV.evo[bt]-1;
const labDown=(id,bt)=>{const mx=labEvo(bt);while(labDep(id)>mx)id=SPL.find(y=>y.evo===id).id;return id};
/* 基础战法：排法字符串最后写「bs:战法id」就用那一种，不写用这一路默认的。剑修持剑，别的武修拳用撼山、掌腿用归元，法修用本系那一种 */
const labBs0=(k,bt,wp)=>{const [f,w]=labRoots(k);return f.length&&!w.length?BASIC.find(x=>x.el===f[0]).id:wp==='剑'?bt?'pojunj':'jifeng':f.length||!bt?'pugong':w.includes('拳')?'hanshan':'guiyuan'};
/* 这个人用得了哪几种（先摆好人再叫）：灵根根骨、兵器对得上，本境的等级够领悟 */const LBSQ={pojunj:25,b_yujian:30,hanshan:20,lingdan:15},labBsL=()=>BASIC.filter(b=>bsOk(b)&&(LBSQ[b.adv||b.id]||0)<=LVCAP[S.bt]).map(b=>b.id);
/* 「兵器 招*占几位 … bs:战法」拆开 */const labKit=s=>{const [wp,...l]=s.split(' '),b=l.find(i=>i.startsWith('bs:'));return {wp,o:l.filter(i=>i!==b).join(' '),...(b?{bs:b.slice(3)}:{})}};
/* 主线快照的那个人；招式还不许进化到那一式的，换成进化前的，占的位子并到一起 */
/* 新规矩开着时，另备一套同一个人照新规矩重排的（新方案的 kits.main），两套取快的；线上一侧只用原来那套 */
const labMain=(bt,k)=>{const z=LABK.main[bt+'|'+k];if(!z)return [];const re=LABV.own&&LABPLAN&&((LABPLAN.kits||{}).main||{})[bt+'|'+k]||[];
 return [z,...re.map(s=>({...z,...labKit(s)}))].map(y=>{const M=new Map(),lays={};labParse(y.o).forEach(([i,n])=>{const j=labDown(i,bt);M.set(j,(M.get(j)||0)+n);lays[j]=Math.max(lays[j]||0,z.lays[i]||0)});return {...y,o:[...M].map(([i,n])=>i+(n>1?'*'+n:'')).join(' '),lays}}).filter((y,i,A)=>A.findIndex(x=>x.o===y.o&&x.bs===y.bs)===i)};
/* 这一格有哪几套排法可试。lay：9 是练满，0 是照主线快照（只有那一套，多系多门没有）；kit 装备档 */
/* 不许用的招（页面上点灭的）：带着它的排法一律不试 */const labBan=(o,ban)=>(ban||[]).some(i=>labParse(o).some(x=>x[0]===i));
/* 这一行能用哪个大招（这一组数里有、又凑得出两种以上才备） */const labDzQ=(k,bt)=>(/^fa\d/.test(k)?['wx']:/^wu\d/.test(k)?['ww']:k==='du'?['wx','ww']:[]).filter(q=>LABV.dz[q][bt]>0);
/* 九路单修大招：九路那九行必带自己的（炼气以不带的为准，两套都打），别的行带得上哪几路的就随便带：五系能带五系的，四门能带四门的（C 2026-12-29「五行 四门必须是最强的」，总设计定）。返回这一行能带哪几个 */const labD9Q=(k,bt)=>labRoots(k).flat().filter(p=>labD9On(p,bt)),labHas9=o=>/(^| )d9_/.test(o);
/* 给一套排法带上大招：招位有空就放在最后，没空就让出一格——多占的招少占一位，或拿掉一招（那一系、那一门还得剩着别的招）。一套变成好几套，打了再比 */
function labCarry(x,q,bt,k,kit,lay){const id='dz_'+q,l=labParse(x.o),str=l=>l.map(([i,n])=>i+(n>1?'*'+n:'')).join(' '),path=i=>{const y=SPLM[i];return y.aux||y.dz?'':y.k==='wu'?y.men:y.el},fits=l=>{labSet({bt,k,kit,lay,...x,o:str([...l,[id,1]])});return ordPlan().every((y,j)=>y.on&&(y.n||1)>=(l[j]||[0,1])[1])};
 if(l.some(y=>y[0]===id))return [];if(fits(l))return [{...x,o:str([...l,[id,1]])}];const out=[],cut=l=>l.flatMap(([i,n],j)=>n>1?[l.map((y,z)=>z===j?[i,n-1]:y)]:l.some((y,z)=>z!==j&&path(y[0])===path(i))||!path(i)?[l.filter((_,z)=>z!==j)]:[]);
 let L=cut(l);for(let d=0;d<2&&!out.length;d++){L.forEach(y=>{if(out.length<4&&fits(y))out.push({...x,o:str([...y,[id,1]])})});if(!out.length)L=L.flatMap(cut).slice(0,12)}return out}
/* 备好的排法：这一组数里没有大招就把它拿掉；有就把带的、不带的都备上 */
/* 最强排法那一行：新方案里备的「什么都能带」时最强的几套，每套自己写着照哪一行摆人；这一组数里没有的大招就不算 */
const labTop=(bt,kit,lay,m,ban)=>kit!=='std'||!lay||m!=='boss'?[]:(((LABPLAN||{}).kits||{}).top||[])[bt]?.filter(([,s])=>[...s.matchAll(/d9_(.)/g)].every(x=>labD9On(x[1],bt))&&[...s.matchAll(/dz_(w.)/g)].every(x=>LABV.dz[x[1]][bt]>0)&&/d[z9]_/.test(s)).map(([k,s])=>({k:LROWS.includes(k)?k:'du',...labKit(s)})).filter(x=>!labBan(x.o,ban))||[];
/* 五系齐又带五行灭绝、四门齐又带万武归宗的，不管另外带了什么，都算五系、四门那一边，不算兼修（总设计 2026-12-29 定；只在大招算系算门时） */
const labFull=o=>{if(!LABV.dza)return false;const l=o.split(' ').map(i=>i.split('*')[0]),q=new Set(l.map(i=>SPLM[i]).filter(x=>x&&!x.aux&&!x.dz).map(labPath));return l.includes('dz_wx')&&LF.every(p=>q.has(p))||l.includes('dz_ww')&&LW.every(p=>q.has(p))};
function labCands(bt,k,kit,lay,m,ex,ban){if(k==='top')return labTop(bt,kit,lay,m,ban);if(!lay)return labMain(bt,k).filter(z=>!labBan(z.o,ban));
 const Q=labDzQ(k,bt),out=[],put=x=>{const j=JSON.stringify(x);if(!out.some(y=>JSON.stringify(y)===j))out.push(x)};
 labCands0(bt,k,kit,lay,m,(ex||[]).map(s=>s.split(' ').filter(i=>!/^dz_/.test(i)||Q.some(q=>i.startsWith('dz_'+q))).join(' ')),ban).forEach(x=>{put(x);if(/5|4/.test(k))Q.forEach(q=>labCarry(x,q,bt,k,kit,lay).forEach(put))});/* 用的是哪种战法写明，页面好显示 */return out.filter(x=>k!=='du'||!labFull(x.o)).map(x=>({...x,bs:x.bs||(x.P||{}).bs||labBs0(k,bt,x.wp)}))}
function labCands0(bt,k,kit,lay,m,ex,ban){const D9=labD9Q(k,bt),no9=s=>[...s.matchAll(/d9_(.)/g)].every(x=>D9.includes(x[1]));ex=(ex||[]).filter(no9);if(ban&&ban.length)return labCands0(bt,k,kit,lay,m,ex,null).filter(x=>!labBan(x.o,ban));const key=bt+'|'+k,out=[],put=x=>{const j=JSON.stringify(x);if(!out.some(y=>JSON.stringify(y)===j))out.push(x)},P=labKit;
 /* ex：页面上现搜出来的排法，排在最前面 */
 const g0=(LABK.grad[key]||[])[0];(ex||[]).forEach(s=>put(kit==='grad'?{...P(s),P:g0}:P(s)));if(kit==='grad'){(LABK.grad[key]||[]).forEach(p=>put({wp:LF.includes(k)||LW.includes(k)?k:(P((LABK.boss[key]||['土'])[0]).wp),o:p.o,P:p}));(LABK.boss[key]||[]).filter(no9).slice(0,2).forEach(s=>{const g=LABK.grad[key];if(g&&g[0])put({...P(s),P:g[0]})});return out}
 const L=(m==='boss'?LABK.boss[key]||[]:[...(LABK.farm[key]||[]),...(LABK.boss[key]||[]).filter(no9).slice(0,2)]).filter(no9);
 /* 兼修那一行只收法术、武技真混排的：五系带大招也能从兼修的招里排出来，那是五系，不算兼修 */const mix=o=>{const q=labParse(o).map(([i])=>SPLM[i]).filter(y=>y&&!y.aux&&!y.dz);return q.some(y=>y.k==='wu')&&q.some(y=>y.k!=='wu')};
 (L||[]).forEach(s=>{const x=P(s);if(k==='du'&&!mix(x.o))return;x.o=labParse(x.o).map(([i,n])=>labDown(i,bt)+(n>1?'*'+n:'')).join(' ');put(x)});
 return out.slice(0,9+(ex||[]).length)}
let LSP={s:{},b:{},e:{}},LS0=null,LC0=null,LT0=0;
/* 摆人。c：{bt 境界, k 哪一路, kit 装备档 std|bare|full|ming|grad（std 是量基准的人：普通装，不带专属妖宝）, lay 层数（主线快照的人另带 lays、bs、bl、lvs、stg，见 kits.js）, wp 兵器, o 排法, bs 战法, P 毕业配装, all 顺带学会别的招（亲手打用）} */
function labSet(c){LABZ=c.z||0;const {bt,k,kit,lay}=c,[f,w]=labRoots(k),wp=c.wp,cap=LVCAP[bt],low=Math.max(1,cap-20),has=n=>c.st==null||c.st>=n,G=kit==='grad',gr=G&&has(1),full=!['std','bare'].includes(kit)&&has(1),g3=G&&has(3),/* 基准人、养满、毕业：四门修行都到本境满级、关隘全过；主线的人照快照 */std=kit==='std'&&!c.lvs,ma=full||std;
 /* c.st：量每类加成时，从普通装一类一类往上加，加到第几类为止：1 四门修行 2 装备本身 3 独特效果 4 灵根根骨 5 铭刻共鸣 6 功法宗门丹药 */
 if(LS0){S=JSON.parse(LS0);S.time=LT0}for(const x in C)delete C[x];Object.assign(C,JSON.parse(LC0));
 labRealm(bt);Object.assign(S,{tested:3,bt,jie:{},root:f.length?[...f]:['土'],gu:[...w],mut:{},rootP:{},guP:{},body:null,body2:null,bodies:[],gear:[],eq:{},gf:[],gfm:{},gfe:{main:[null],aux:[null,null],move:[null]},beasts:[],pups:[],fuA:null,fuD:null,food:null,pot:{hp:40,hk:0,out:'hard'},retreat:0,zo:{0:3,1:3,2:3,3:3,4:3},queue:[],goal:null,ocv:0});
 for(let i=0;i<bt;i++)S.jie[i]=2;const X=(s,l)=>S.xp[s]=l>0?xpT(s)[l-1]:0;/* 修炼的经验表和别的不一样 */for(const s in SK)S.xp[s]=gr?(xpT(s)[cap-1]||0):0;
 X('cult',cap);X('ti',ma||w.length?cap:low);X('fa',ma||f.length?cap:low);X('shen',ma?cap:bt?cap-10:0);if(c.lvs&&!full)['ti','fa','shen'].forEach((q,i)=>X(q,c.lvs[i]));
 S.stg={ti:BODY.filter(x=>L('ti')>=x.lv).length-1,shen:bt+1,fa:STG.fa.filter(g=>g.lv<=L('fa')).length};
 if(ma){const n=q=>STG[q].filter(g=>g.lv<=cap&&!(g.bt>bt)).length;S.stg={ti:n('ti'),fa:n('fa'),shen:n('shen')}}else if(c.lvs)S.stg={...c.stg};
 const P=c.P||{};if(gr){S.hd=0;S.gw=null;const g=gwS();
  if(has(4)){S.root=[...ELS];S.gu=[...MENS];const m=Math.min(3,bt);ELS.forEach(e=>S.rootP[e]=m);MENS.forEach(e=>S.guP[e]=m);if(bt>=2){ELS.forEach(e=>g.ry[e]=1);MENS.forEach(e=>g.gy[e]=1)}if(bt>=4){S.hd=1;g.dt=1}}
  if(has(6)){S.gf=GF.filter(x=>!x.gone&&!x.demon&&rGf(x)<=bt).map(x=>x.id);S.gf.forEach(i=>S.gfm[i]=LAYERXP[9])}}
 const l=labParse(c.o),ids=l.map(x=>x[0]),mine=c.all&&!c.lays?SPL.filter(x=>!x.gone&&(!x.d9||labD9On(x.d9,bt))&&!x.dodge&&!x.demon&&!x.tong&&rSpl(x.id)<=bt&&labDep(x.id)<=labEvo(bt)&&(x.k==='wu'?(G?LW:w).includes(x.men):(G?LF:f).includes(x.el))).map(x=>x.id):[];
 S.spl=[...new Set([...ids,...mine,...(c.all?labDzQ(k,bt).map(q=>'dz_'+q):[])])];/* 九层的招早就进化过了，进阶后的也算学会，不然一出手就当场换成零层的新招 */
 const ly=i=>c.lays?c.lays[i]||0:lay;for(let i=0;i<S.spl.length;i++){const e=(SPLM[S.spl[i]]||{}).evo;if(e&&ly(S.spl[i])>=9&&!S.spl.includes(e))S.spl.push(e)}
 S.shm={};S.spl.forEach(i=>S.shm[i]=MOVEXP[ly(i)]);S.bsl=BASIC.map(x=>x.id);S.bsm={};S.bsl.forEach(i=>S.bsm[i]=BSXP[c.bl??lay]);
 S.bs=c.bs||P.bs||labBs0(k,bt,wp);S.bs2='pugong';S.spells=ids;S.spn=l.map(x=>x[1]);
 /* 排了哪几路（辅助不算），铭刻轮着铭 */
 const U=[...new Set(ids.map(i=>SPLM[i]).filter(x=>x&&!x.aux).map(x=>x.k==='wu'?x.men:x.el))].filter(Boolean),mkOf=i=>(kit==='ming'||G)&&has(5)?U.length?U[i%U.length]:null:null;
 if(g3){SLOTS.forEach((sl,i)=>{const b=(P.gear||{})[sl]||BLKID(sl,bt+1,wp);if(!b)return;tMkGear(b,{q:3,jx:bt>=2?10:0,mk:mkOf(i),eq:0});const g=S.gear[S.gear.length-1];if(GEAR[b].tier<bt+1)g.t=bt+1;S.eq[sl]=g.u});
  if(P.sect&&has(6)){S.sect=Object.assign({},S.sect,{id:P.sect[0],rank:3,master:P.sect[1],left:false,own:false});S.qlf={dan:1e6,jian:1e6,zhen:1e6};S.wfr=S.dhz=S.xhz=1e6}
  if(P.law&&bt>=2&&has(6))S.law=P.law;S.buffs=S.buffs||{};if(P.pill&&has(6))S.buffs[P.pill]=1e9}
 else{SLOTS.forEach((sl,i)=>{const b=BLKID(sl,bt+1,wp);if(!b)return;const g={u:S.uid++,b,/* 照主线的人穿真存档里那身同一阶的凡品（总设计 2026-12-28 定），练满的人穿良品 */q:full&&has(2)?3:kit==='std'&&c.lvs?c.gq||0:1,af:[]};if(full&&has(2)&&bt>1)g.jx=G?10:5;const mq=mkOf(i);if(mq){g.mk=mq;g.mks=[mq]}S.gear.push(g);S.eq[sl]=g.u});
  /* 本路专属妖宝：法术、武技两边各戴出手最多那一路的一件 */
  if(typeof ZSG!=='undefined'&&kit!=='std'&&has(3)){const W={fa:{},wu:{}};l.forEach(([i,n])=>{const x=SPLM[i];if(!x||x.aux||!(x.dmg>0))return;const p=x.k==='wu'?x.men:x.el;if(p&&ZSG[bt][p])W[x.k][p]=(W[x.k][p]||0)+n+x.dmg/1e4});
   for(const q of ['fa','wu']){const e=Object.entries(W[q]).sort((a,b)=>b[1]-a[1])[0];if(!e)continue;const b=ZSG[bt][e[0]],sl=GEAR[b].slot,o=S.gear.find(g=>g.u===S.eq[sl]),g={...(o||{q:full&&has(2)?3:1,af:[]}),u:S.uid++,b};delete g.t;S.gear.push(g);S.eq[sl]=g.u}}}
 const el={},Q=ids.map(x=>SPLM[x]),al=Q.reduce((s,x)=>s+x.cd,0)||1;Q.forEach(x=>{if(x.k==='fa'&&x.el)el[x.el]=(el[x.el]||0)+LAFF[bt]*x.cd/al});for(const e in el)el[e]=Math.round(el[e]);S.st.elKills={...el};
 S.act={sk:'combat',id:MAPS[bt].mons[0]};/* 战丹只在斩妖时起效，先站到妖兽面前再算属性 */recalc();recalc();
 LSP={s:{...S.shm},b:{...S.bsm},e:el}}
/* ---------- 搜排法：在现在这组数上找这一格最好的排法 ----------
   从备好的几套和随手排的几十套起步，好的留下，换一招、换个先后、多占少占一位，再打，时间到了把最好的几套多打几场。
   几个后台线程各用一个种子同时搜，页面把结果合起来。c：{bt,k,kit,lay,m,X,seed,ms} */
function labPool(c){const [f,w]=labRoots(c.k),dp=labEvo(c.bt),up=x=>rSpl(x.id)<=c.bt&&labDep(x.id)<=dp&&!(c.ban||[]).includes(x.id);
 return SPL.filter(x=>!x.gone&&!x.dz&&(!x.d9||labD9Q(c.k,c.bt).includes(x.d9))&&!x.dodge&&!x.demon&&!x.tong&&(x.aux||x.dmg>0)&&(x.k==='wu'?w.includes(x.men):f.includes(x.el))&&up(x)&&!(x.evo&&SPLM[x.evo]&&up(SPLM[x.evo]))).map(x=>({id:x.id,p:x.k==='wu'?x.men:x.el,wu:x.k==='wu',aux:!!x.aux,...(x.d9?{d9:1}:{})})).concat(labDzQ(c.k,c.bt).map(q=>({id:'dz_'+q,p:'',wu:q==='ww',aux:false,dz:1})).filter(x=>!(c.ban||[]).includes(x.id)))}
function labSearch(c){if(!c.lay)return [];const {bt,k,kit,lay,m,X}=c,P=labPool(c),PM=Object.fromEntries(P.map(x=>[x.id,x])),S1=labCands(bt,k,kit,lay,m),S0=S1.filter(x=>!labBan(x.o,c.ban)),base=kit==='grad'?(S1[0]||{}).P:null;let a=c.seed*7919+13|0;
 const rnd=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},ri=n=>Math.floor(rnd()*n),pick=l=>l[ri(l.length)],multi=/^(fa|wu)(\d)$/.exec(k),wps=multi?multi[1]==='fa'?['土']:LW:k==='du'?[...LW,...LF]:[k],hit=P.filter(x=>!x.aux&&!x.dz&&!x.d9);if(!hit.length)return [];/* 九路那几行筑基起必带自己的大招，炼气必不带 */const nd=multi||k==='du'||!P.some(x=>x.d9)?null:bt>0;
 /* 辅助法术算不算一系，看现在的规矩 */const axN=!LABV.ax&&typeof lianSp==='undefined';
 const okRow=l=>{const q=new Set(l.map(x=>PM[x[0]]).filter(x=>x&&!x.dz&&(axN||!x.aux)).map(x=>x.p)),L=l.map(x=>PM[x[0]]);if(L.some(x=>!x)||!q.size||L.every(x=>x.d9||x.aux||x.dz)||nd!=null&&L.some(x=>x.d9)!==nd)return false;return multi?q.size===+multi[2]&&L.some(x=>!x.aux&&!x.dz):k==='du'?L.some(x=>x.wu&&!x.aux&&!x.dz)&&L.some(x=>!x.wu&&!x.aux&&!x.dz)&&!labFull(l.map(x=>x[0]).join(' ')):true};
 const str=l=>l.map(([i,n])=>i+(n>1?'*'+n:'')).join(' '),seen=new Map(),DZ=P.filter(x=>x.dz||x.d9&&nd!==false),BS={},/* 每种兵器下能用的战法 */bsL=wp=>BS[wp]||(labSet({bt,k,kit,lay,wp,o:hit[0].id,P:base}),BS[wp]=labBsL()),kOf=(wp,o,bs)=>wp+' '+o+' bs:'+bs,put=(wp,l,bs)=>{const o=str(l),L=bsL(wp);if(!L.includes(bs))bs=L.includes(labBs0(k,bt,wp))?labBs0(k,bt,wp):L[0];const key=kOf(wp,o,bs);if(l.length&&l.length<9&&okRow(l)&&!seen.has(key)){const x={wp,o,bs,l,n:0,s:0,w:0,v:0};seen.set(key,x);return x}return null};
 const go=(x,n)=>{labSet({bt,k,kit,lay,wp:x.wp,o:x.o,bs:x.bs,P:base});const pl=ordPlan();if(pl.some(y=>!y.on)){x.v=1e9;return}/* 多占的位子放不下会被压掉，照真排上的写 */if(!x.n){x.o=str(x.l=pl.map(y=>[y.id,y.n||1]));const q=kOf(x.wp,x.o,x.bs);if(seen.has(q)&&seen.get(q)!==x){x.v=1e9;return}seen.set(q,x)}for(let i=0;i<n;i++){if(m==='farm'){const l=labFarm(700+x.n,20);x.s-=l.reduce((p,q)=>p+q,0)/l.length}else{const [w,t]=labBoss(61000+c.seed*97+x.n,X,c.A);x.w+=w;if(w)x.s+=t}x.n++}x.v=m==='farm'?x.s/x.n:x.w?x.s/x.w/Math.max(.2,x.w/x.n):1e6};
 const one=()=>{let l;if(multi){const E=multi[1]==='fa'?['木','火','土','金','水']:[...LW],n=+multi[2],st=ri(E.length),ps=rnd()<.7?Array.from({length:n},(_,i)=>E[(st+i)%E.length]):E.map(e=>[rnd(),e]).sort((x,y)=>x[0]-y[0]).slice(0,n).map(x=>x[1]);l=ps.map(p=>{const h=hit.filter(x=>x.p===p);return h.length?[pick(h).id,1+ri(2)]:null}).filter(Boolean)}
  else if(k==='du'){const F=hit.filter(x=>!x.wu),W=hit.filter(x=>x.wu);l=[[pick(F).id,1+ri(4)],[pick(W).id,1+ri(4)]];if(rnd()<.4)l.push([pick(hit).id,1+ri(2)])}else l=Array.from({length:1+ri(3)},()=>[pick(hit).id,1+ri(4)]);if(nd)l.splice(ri(l.length+1),0,[P.find(x=>x.d9).id,1]);return l};
 const mut=l=>{l=l.map(x=>[...x]);if(DZ.length&&rnd()<.15){/* 大招：没带就插进去一个，带了就换个位置或拿掉 */const d=pick(DZ),i=l.findIndex(x=>x[0]===d.id);let n=1;if(i>=0)n=l.splice(i,1)[0][1];if(i<0||rnd()<.6)l.splice(ri(l.length+1),0,[d.id,n]);if(rnd()<.5||!l.length)return l}for(let z=1+ri(2);z--;){const i=ri(l.length),q=rnd();if(q<.3){const same=P.filter(x=>x.p===PM[l[i][0]].p);l[i][0]=pick(rnd()<.6?same:P).id}else if(q<.5)l[i][1]=Math.max(1,l[i][1]+(rnd()<.5?1:-1));else if(q<.65&&l.length>1){const j=ri(l.length);[l[i],l[j]]=[l[j],l[i]]}else if(q<.8)l.splice(ri(l.length+1),0,[pick(P).id,1+ri(2)]);else if(q<.9&&l.length>1)l.splice(i,1);else if(l.length>1){const j=ri(l.length);l[i][1]++;if(l[j][1]>1)l[j][1]--;else if(i!==j)l.splice(j,1)}}return l};
 const T0=performance.now(),left=()=>c.ms-(performance.now()-T0),n1=m==='farm'?1:3;let L=[];const add=x=>{if(!x)return;go(x,n1);if(x.v<1e6)L.push(x)};
 S0.forEach(q=>add(put(q.wp,labParse(q.o),q.bs)));for(let i=0;i<40&&left()>c.ms*.7;i++)add(put(pick(wps),one()));
 while(left()>c.ms*.15){L.sort((x,y)=>x.v-y.v);L.length=Math.min(L.length,14);/* 前几名多打几场，免得留下的是运气好的 */L.slice(0,4).forEach(x=>{if(x.n<n1*4)go(x,n1)});L.sort((x,y)=>x.v-y.v);/* 前两名把能用的战法都换一遍 */L.slice(0,2).forEach(x=>bsL(x.wp).forEach(b=>{if(left()>c.ms*.15)add(put(x.wp,x.l,b))}));L.sort((x,y)=>x.v-y.v);let g=0;for(let z=0;z<24&&left()>c.ms*.15;z++){const x=L.length&&rnd()<.93?L[Math.min(L.length-1,Math.floor(rnd()*rnd()*8))]:null,y=put(x&&rnd()<.85?x.wp:pick(wps),x?mut(x.l):[...one(),...(DZ.length&&rnd()<.6?[[pick(DZ).id,1]]:[])],x&&x.bs);if(y){g++;add(y)}}if(!g&&seen.size>4000)break}
 L.sort((x,y)=>x.v-y.v);L=L.slice(0,5);while(L.length&&left()>0){L.forEach(x=>{if(left()>0)go(x,n1)});if(L[0].n>60)break}
 return L.sort((x,y)=>x.v-y.v).slice(0,3).map(x=>({o:kOf(x.wp,x.o,x.bs),v:x.v,n:x.n,tried:seen.size}))}
/* 只在后台线程里用：关掉和战斗无关的副作用，记下起点 */
function labInit(){NOSAVE=true;ywWin=checkAch=log=bodyCheck=learnSpell=bsCheck=render=gainXp=resKill=function(){};loseGear=()=>null;LS0=JSON.stringify(S);LC0=JSON.stringify(C);LT0=S.time}
let LA=1;const labSeed=x=>{LA=(x*2654435761)|0};
function labRnd(){Math.random=()=>{LA=LA+0x6D2B79F5|0;let t=Math.imul(LA^LA>>>15,1|LA);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const labTick=lock=>{S.time+=.1;Object.assign(S.shm,LSP.s);Object.assign(S.bsm,LSP.b);S.st.elKills={...LSP.e};if(lock)S.hp=maxHp();combat(.1);FX.length=0};
const labStand=id=>{resetC();C.heal=0;C.fl=0;S.hp=maxHp();S.mp=maxMp();S.act={sk:'combat',id}};
/* 替身首领（C 2026-12-28 定，九路对档、多系多门、搜排法都用它）：照旧还手，出手带的灼烧、冰冻这些也留着，但没有首领自己的本事
   （狐火、白骨甲、龙息、玄甲、天魔焰、护盾、召唤），也不计五行克制。攻击和几秒出一次手是冻结的一组数（总设计 2026-12-28 定）：首领调凶调快时替身不跟着变，不然腿修、土修靠挨打和闪开出的伤害会跟着涨，九路对比就歪了。
   数在 LABPLAN.ha、hs，没写就用这里的；页面两边都是线上时传线上首领自己的（A）。不然只有某一路破得了的本事会让那一路标小、别的路标大。返回一个函数，叫它就变回真首领 */
const LABSUB={ha:[91,274,593,1525,2296],hs:[2.2,2,2.2,2.4,2]},labSub=bt=>['ha','hs'].map(q=>((LABPLAN||{})[q]||LABSUB[q])[bt]);
const labStrip=(m,A)=>{const {el,mech,atk,spd}=m,b=BOSSM[m.id];[m.atk,m.spd]=A||labSub(S.bt);m.el=m.mech='';delete BOSSM[m.id];return ()=>{m.el=el;m.mech=mech;m.atk=atk;m.spd=spd;if(b)BOSSM[m.id]=b}};
/* 打首领一场，返回 [赢没赢, 几秒, 吃几颗丹]。X>1 是替身首领：气血乘 X，人不会死；X=1 是游戏里的真首领 */
function labBoss(sd,X,A){const bt=S.bt,m=MONM[MAPS[bt].boss],h=m.hp,fd=LFOOD[bt],bk=X>1?labStrip(m,A):null;if(bk)m.hp=h*X;
 try{labSeed(sd+300007);stop();S.goal=null;S.queue=[];S.bossC={};S.retreat=0;S.zo={[bt]:3};S.food=fd;S.bank={[fd]:20};labStand(m.id);const k=S.st.kills,t0=S.time;
  for(let q=0;q<300&&S.act&&S.st.kills===k;q+=.1){if(X>1&&S.hp<maxHp()*.7)S.hp=maxHp();labTick(0);if(C.heal>0)break}
  return [S.st.kills>k?1:0,S.time-t0,20-(S.bank[fd]||0)]}finally{m.hp=h;if(bk)bk()}}
/* 每类加成各乘了多少：同一套排法，从普通装起一类一类加上去，打不倒的替身首领（血厚一百万倍）各打八场，每秒伤害两两相除 */
function labDps(sd,A,T=40){const bt=S.bt,m=MONM[MAPS[bt].boss],h=m.hp,bk=labStrip(m,A);m.hp=h*1e6;
 try{labSeed(sd+700001);stop();S.goal=null;S.queue=[];S.retreat=0;S.zo={[bt]:3};const fd=LFOOD[bt];S.food=fd;S.bank={[fd]:99};labStand(m.id);let d=0;for(let q=0;q<T;q+=.1){if(S.hp<maxHp()*.7)S.hp=maxHp();labTick(0);if(!S.act)break;if(C.heal>0){C.heal=0}}
  if(C.mon)d=m.hp-C.mhp;return d/T}finally{m.hp=h;bk()}}
function labCaps(c,A){const out=[];let p=0;LABV.cut=1;for(let st=0;st<=6;st++){labSet({...c,st});let d=0;for(let i=0;i<8;i++)d+=labDps(i,A);if(st)out.push(p>0?+(d/p).toFixed(4):1);p=d}return out}
/* 妖王：照验证线程的量法，考什么就带什么（符、阵、灵兽战傀），二十颗丹 */
function labYwSet(){const bt=S.bt,y=YW.find(y=>y.map===bt),c=LVCAP[bt];S.xp.shen=XPT[c-1];['fu','zhen','yushou','kui'].forEach(k=>S.xp[k]=XPT[c-1]);S.zc=[];S.food=LFOOD[bt];S.bank={};S.beasts=[];S.pups=[];
 if(y.kao==='符'){S.fuA=['fu_lei','fu_wl','fu_jiutian','fu_taishang','fu_zhanxian'][bt];S.fuD=['fu_jin','fu_xw','fu_taiyi','fu_mingwang','fu_jingang'][bt];S.bank[S.fuA]=S.bank[S.fuD]=999}
 if(y.kao==='阵')for(const z of [[null,null,'z_liangyi','z_liangyi','z_hunyuan'][bt],[null,'z_sha','z_wanjian','z_dutian','z_zhuxian'][bt]])if(z)S.zc.push({id:z,ch:999});
 if(y.kao==='灵兽与傀儡'){for(let i=0;i<1+Math.floor(c/25);i++){const x={u:S.uid++,sp:['wolf','jiao','leiying','haishou','jinwu'][bt],lv:(bt+1)*10,xp:0,tier:bt,br:null,hp:0,inj:0,role:'fight'};S.beasts.push(x);x.hp=bMaxHp(x)}for(let i=0;i<2;i++)S.pups.push({u:S.uid++,kind:'war',tier:Math.min(4,Math.max(1,Math.floor(c/20))),corpse:0,dur:100,job:null,prog:0,fight:true})}
 recalc();recalc()}
function labYw(sd){const y=YW.find(y=>y.map===S.bt);labSeed(sd+500009);stop();S.goal=null;S.queue=[];S.retreat=0;S.dgRun=null;/* 和打首领一样带 20 颗本境的疗伤丹 */S.food=LFOOD[S.bt];S.bank={[S.food]:20};labStand(y.id);const k=S.kills[y.id]||0;let t=0;while(t<400){t+=.1;labTick(0);if((S.kills[y.id]||0)>k)return [1,t];if(!S.act||C.heal>0)break}return [0,t]}
/* 刷哪一处：0 是最后两处，1 到 4 是第几处 */let LABZ=0;const labLast=()=>{const z=MAPS[S.bt].zs;return LABZ?z[LABZ-1].mons:[...z[2].mons,...z[3].mons]};
/* 刷怪：本境最后两处（或选中那一处）各种妖兽轮着刷，气血锁满。返回每种的 ln(每小时斩妖数) */
function labFarm(sd,T=100){return labLast().map((id,z)=>{labSeed(sd*10+z+100001);labStand(id);const k0=S.st.kills;for(let t=0;t<T;t+=.1){labTick(1);if(!S.act||S.act.id!==id)S.act={sk:'combat',id}}
 return Math.log(Math.max(.01,S.st.kills-k0+(C.mon?Math.max(0,1-C.mhp/MONM[id].hp):0))*3600/T)})}
/* 掉血：气血不锁、真吃丹，每斩一只平均掉气血上限的几成（吃掉的丹加上最后少掉的那点气血）。返回 [掉了几管气血, 斩了几只, 倒下几次] */
function labLoss(sd,T=100){const bt=S.bt,fd=LFOOD[bt],rec=ITEMS[fd].heal;let hurt=0,kills=0,dn=0;const mx=maxHp();labLast().forEach((id,z)=>{labSeed(sd*10+z+200003);labStand(id);S.food=fd;S.bank={[fd]:99999};let k=S.st.kills;
 for(let t=0;t<T;t+=.1){labTick(0);if(C.heal>0||!S.act){hurt+=1;dn++;kills+=S.st.kills-k;labStand(id);k=S.st.kills;continue}if(S.act.id!==id)S.act={sk:'combat',id}}
 kills+=S.st.kills-k;hurt+=((99999-(S.bank[fd]||0))*rec+Math.max(0,mx-S.hp))/mx});return [hurt,kills,dn]}
/* ---------- 亲手打（play.html）：在真页面里摆好人、换上改过的数，站到首领面前 ---------- */
function labPre(){/* 免得一开局就弹测灵、更新日志 */Object.assign(S,{tested:3,root:['火'],last:Date.now(),v193:1});S.meta.lastVer=VERSION;S.meta.hg={i:0,off:true,done:true};S.meta.sg=Object.assign(S.meta.sg||{},{off:true})}
/* 首领倒了马上再来一只，不掉首胜宝物、不弹窗；每场用时记在 labStat 里给外面的页面看。th 是首领气血加厚几倍，大于 1 就是替身首领（没有本事、不计五行克制），1 是真首领 */
let LTH=1,LFT=0;
const labThick=x=>{const m=MONM[MAPS[LABP.who.bt].boss];m.hp=m.hp/LTH*x;LTH=x};
function labGo(){LC0=JSON.stringify(C);labApply(LABP.kn);const w=LABP.who,fd=LFOOD[w.bt],boss=MAPS[w.bt].boss;labSet(w);S.bank=Object.assign(S.bank||{},{[fd]:9999});S.food=fd;S.gold=1e6;S.hp=maxHp();S.mp=maxMp();S.zo={0:3,1:3,2:3,3:3,4:3};S.view='combat';labThick(LABP.th||1);if(LABP.th>1)labStrip(MONM[boss],LABP.A);
 window.labStat={t:[],k:0,down:0};LFT=S.time;const again=()=>{const l=labStat;l.k++;l.t.unshift(S.time-LFT);l.t.length=Math.min(l.t.length,5);LFT=S.time};
 bossKill=()=>{again()};const bc=bossCount;bossCount=m=>{if(LABP.mob)labStat.k++;else bc(m)};
 S.act={sk:'combat',id:LABP.mob?labLast()[Math.min(1,labLast().length-1)]:boss};resetC();C.fl=0;
 setInterval(()=>{if(C.heal>0)labStat.down=1;labStat.el=S.time-LFT;labStat.zj=LABV.za||LABV.zf!==1||LABV.zw!==1||LABV.zf2!==1||LABV.zw2!==1?{p:[...labPaths()],f:labZj('火'),w:labZj('拳'),a:LABV.za}:null;labStat.dz=S.spells.filter(i=>SPLM[i]&&SPLM[i].dz).map(i=>{const q=SPLM[i].dz,k=C.mon?labDzS(q).size:0;return {q,k,x:labDzX(q,k),l:(C.dzL||{})[q]||0}});labStat.d9=S.spells.filter((i,j,a)=>SPLM[i]&&SPLM[i].d9&&a.indexOf(i)===j).map(i=>({...labD9S(SPLM[i].d9),d:labD9T(SPLM[i].d9)}));labStat.on=!!(S.act&&S.act.sk==='combat')},300);
 LABV.cut=LABP.cut||1;window.labLive=(o,cut,th,A)=>{const x=th&&!LABP.mob&&LABP.th>1?th:LTH;LABV.cut=cut||1;labThick(1);labApply(o);labThick(x);if(LABP.th>1)[MONM[boss].atk,MONM[boss].spd]=A||labSub(w.bt);recalc();force=dirty=true};force=dirty=true;render()}
