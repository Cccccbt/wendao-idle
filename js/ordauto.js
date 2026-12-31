/* ===================== 自动排招（v0.184.0） =====================
   对着木桩（dps.js dpPile，不看眼前是哪只妖兽）、穿着现在的装备，找每秒伤害最高的出招顺序和基础战法，找到就换上，可以撤回。
   不另写公式：每个候选都用伤害推算那一套（dps.js dpFight）在复制的存档上真打一分钟，元素链、破绽、灵力、战意、命中、特殊装备自然都算进去。
   排法太多没法穷举（化神六法位六武位、三十多招），所以分四步：
   1 每招单独打两场，每一路留最强的几招，辅助招全留；
   2 从现在的顺序、各路单修、两两搭配、五行相生链起步，淘汰赛：越往后留得越少、打得越多；
   3 留最好的几套，反复试着加一招、换一招、拿掉一招、两招对调、换战法，直到连着几轮没有长进；
   合并招位（v0.188）：空着的招位多占不亏，所以每一套都把空位分完，分给哪一招也一起搜（一开始给单打最强的，后面随手挪一位试）。
   对面的空位两个算一位（v0.193）：这一侧用不上的给对面；两侧都有能多占的招时，也试着把一侧的空位让给对面那招。
   4 最好的几套和现在的顺序换一批随机数各打三十二场，前六名再加打六十场（多门的一场和一场能差一成六，打少了分不出），头两名还分不清就再打一百五十场，比现在的高出千分之五（AO.win）才换。
   大招（v0.210）：各路的大招配本路最强的一招起步，五行灭绝、万武归宗配齐五系、四门起步。
   打木桩时最后过一道「先把主线招练满」（aoMain），照首领排时不管这一条。
   分帧算，不卡界面；算到一半换了装备、境界就作废。
   「打谁」（v0.202 起能选，v0.210 出招顺序存两套以后）：平时斩妖那套默认照当前妖兽排，首领那套默认照当前首领排，都能改成打木桩。点一次两套都排：先排眼下看着的那套，再排另一套，都算完了一起换上，撤回也一起撤（总设计 12-30）。
   照妖兽排：一只接一只连打 AOB.F 秒（连找下一只的空档），比每秒打掉几只；半路倒下的后面都算零，扛不住的自然排在后面。
   照首领排时不打木桩，用气血图那一套（hpmap.js hpFight）和那只首领从满气血打到分出胜负：
   首领自己的本事、五行克制、它的攻击、你带着的丹符和帮手都算。先比胜率，差不到 AOB.tol 算一样，再比打赢用时；一场都赢不了时比谁把它打得剩得少。
   搜的时候每场记一个分：赢了 AOB.win 加上快慢（快 1% 多 0.01），输了是打掉它几成，这样一路都打不赢也知道往哪边改。 */
const AO={beam:8,near:40,rounds:9,dry:3,keep:3,last:12,top:6,fin:32,fin2:60,fin3:150,dt:.2,win:1.005};
/* AOJ 正在算的 {ks 两套的先后, i 排到第几套, r 算好的}；AOR 上次的结果 {w 平时那套, b 首领那套}，每套 {k 换上后的顺序, gain, old 换之前的}；算到一半作废是 {bad:1} */
let AOJ=null,AOR=null;
/* 照首领排：一场最多打多少秒；胜率差多少以内算一样；用时、剩余气血好出多少才换；定稿再加打的几套；挨个插换最多几轮；起步时试几招主攻、每招留几个搭手；一直留着比的有几套（输赢看运气，留少了好的会被刷掉） */
const AOB={F:60,T:240,win:5,tol:.03,win2:.015,none:.02,top:3,sweep:4,main:8,sup:4,beam:14};
/* 先把主线招练满（v0.210，C 12-28「ok」熟练按时间记时一起定的）：本路主线招最高的一式没到九层时，别的排法快不过 AOM.near 就全排它；快得更多，它也至少占 AOM.min 的招位。
   不然同档的技艺招每秒高百分之几就把招位全占了，主线招不涨熟练、永远进化不了。
   本路：找到的最好那套里占招位最多的一路；一套里排了三路以上的是多系多门的打法，不管 */
const AOM={near:1.1,min:2/3};
function aoMain(c){const g={};c.l.forEach((id,i)=>{const x=SPLM[id],q=x.dz?'':x.k==='wu'?x.men:x.el;if(q&&!x.aux&&!x.dodge)g[q]=(g[q]||0)+c.s[i]});const ps=Object.keys(g).sort((x,y)=>g[y]-g[x]);if(!ps.length||ps.length>2||c.l.some(id=>SPLM[id].dz))return null;
 const id=[...BAL.d9[ps[0]].main].reverse().find(i=>S.spl.includes(i)&&mvOpen(SPLM[i]));return id&&splLv(id)<9?id:null}
const aoVal=r=>r.won?AOB.win+Math.log(30/Math.max(.1,r.end)):1-r.left;
/* 能选哪几只：正在打妖王、别宗高手就是它；不然是斩妖页选中那张地图的首领，妖王开了也能选 */
function aoFoes(){const a=S.act&&S.act.sk==='combat'&&!S.dgRun&&MONM[S.act.id];if(a&&(a.yw||a.cc))return [{k:'boss',m:a}];
 const i=cMap(),mp=MAPS[i],y=YW.find(y=>y.map===i);return [{k:'boss',m:MONM[mp.boss]},...(y&&ywOpen(y)?[{k:'yw',m:MONM[y.id]}]:[])]}
/* 选的是哪只；null 是木桩。S.aot 首领那套、S.aow 平时那套各记各的，没选过就是当前首领、当前妖兽 */
const aoMon=()=>{const m=dpFoe();return MONT[m.id]!=null&&osWant(m)==='w'?m:MONM[MAPS[Math.min(cMap(),S.bt)].mons[0]]};
function aoFoe(){if(S.osc!=='b')return S.aow==='pile'?null:aoMon();if(S.aot==='pile')return null;const l=aoFoes();return (l.find(x=>x.k===S.aot)||l[0]).m}
/* 定稿：几套里挑一套，r 是每场的结果 */
const aoSum=r=>{const w=r.filter(x=>x.won),n=r.length;return {n,w:w.length/n,t:w.length?w.reduce((a,x)=>a+x.end,0)/w.length:0,left:r.reduce((a,x)=>a+x.left,0)/n}};
function aoPick(L,cur){const m=Math.max(...L.map(c=>c.R.w));if(m<AOB.none){const b=[...L].sort((x,y)=>x.R.left-y.R.left)[0];return cur.R.left<=b.R.left+.01?cur:b}
 const O=L.filter(c=>c.R.w>=m-AOB.tol).sort((x,y)=>x.R.t-y.R.t);return O.includes(cur)&&cur.R.t<=O[0].R.t*(1+AOB.win2)?cur:O[0]}
const aoKey=c=>c.b+'|'+c.l.map((id,i)=>id+'*'+c.s[i]).join()+(c.e?'|'+atK(c.e):'');
const aoPool=()=>S.spl.filter(id=>{const x=SPLM[id];return x&&!x.gone&&!x.dodge&&mvOpen(x)&&!(x.cc&&ccSealed(x.cc,2))});
const aoP=id=>{const x=SPLM[id];return x.k==='wu'?x.men||'通武':x.el||'通法'};
/* 每一招都排得下才算（多出来的不出手，等于少排一招） */
const aoFit=l=>{const p=ordPlan(l);return p.length===l.length&&p.every(x=>x.on)};
const aoK=id=>SPLM[id].k==='wu'?'wu':'fa';
/* 把剩下的空招位分给打伤害的招：pick 从能多占的几招里挑一招（传下标数组），一侧一次给完；自己这侧没人要的，两个算一位给对面。
   give='fa'/'wu'：这一侧的空位先让给对面那招（对面自己的空位已用完时才算数） */
const aoFill=(l,s,pick,give)=>{const o=ordPlan(l,s),r=o.map(e=>e.n||1),f=ordFreeOf(o.filter(e=>e.on)),c=k=>o.filter(e=>e.k===k&&hbOk(e.id)).map(e=>e.i),C={fa:c('fa'),wu:c('wu')};
 const own=k=>{if(f[k]>0&&C[k].length){r[pick(C[k])]+=f[k];f[k]=0}},opp=k=>{const q=opK(k),n=Math.floor(f[k]/2);if(n>0&&C[q].length&&f[q]<1){r[pick(C[q])]+=n;f[k]-=n*2}};
 if(give){own(opK(give));opp(give)}own('fa');own('wu');opp('fa');opp('wu');return r};
/* 每打完一场交回一次 {n 打了几场, p 进度}；最后返回 {l 顺序, s 每招占几位, b 战法, d 每秒伤害, cur 现在的, same 不用换, n}
   jt 给了就连法宝一起搜（autofit.js atKit）：每一套另带一份穿戴 e，起步按这一套走的路配好，改的时候也换法宝；没给时 e 都是空的，和只排招一样。
   foe 给了就照那只首领排：没有 d、cur，换成 A 换上的、B 现在的 {n 场数, w 胜率, t 打赢用时, left 没赢时它平均剩几成} */
function* aoSearch(seed0=1,foe=null,jt=null){const mob=foe&&osWant(foe)==='w'?foe:null;if(mob)foe=null;/* 普通妖兽：连着打，和木桩一样按每秒的数比 */
 let a=seed0*7919|0,n=0,p=0;const M=new Map(),rnd=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},pick=l=>l[Math.floor(rnd()*l.length)],by=(x,y)=>y.d-x.d;
 /* 照首领排：排的这会儿战斗照常进行，丹符会用掉，每场都按开始排的那一刻带着多少算 */let TB=AOB.T;const bag=(foe||mob)&&[S.food,S.fuA,S.fuD].filter(Boolean).map(i=>[i,S.bank[i]||0]),near=(x,y,r,z)=>foe?x>y+z:x>y*r;/* near：x 比 y 好出一截没有，首领那边的分是加的，木桩是每秒伤害、按倍数 */
 const fight=(c,s,dt,full)=>{n++;const pre=()=>{S.spells=[...c.l];S.spn=[...c.s];S.bs=c.b;if(c.e){S.eq={...c.e};if(jt.gear)S.gear=jt.gear(c.e)}if(bag)for(const [i,k] of bag)S.bank[i]=k;recalc()};if(mob){const r=hpFight(s,AOB.F,{m:mob,pre,dt});return r?r.kn/AOB.F:0}if(!foe){const r=dpFight(s,DPT,pre,dt,jt&&jt.tar);return r?r.d:0}
  const r=hpFight(s,full?AOB.T:TB,{m:foe,pre,dt});if(!r)return 0;if(r.won)TB=Math.max(60,Math.min(TB,r.end*4));/* 有人打得赢了，比它慢四倍的不用等到头 */if(full)(c.r=c.r||[]).push(r);return aoVal(r)};
 /* 打满 k 场取平均；每套用同一批随机数，比起来才公平 */
 const run=function*(c,k){while(c.v.length<k){c.v.push(fight(c,c.v.length*7919+17,AO.dt));c.d=c.v.reduce((x,y)=>x+y,0)/c.v.length*(c.z||1);yield {n,p}}};
 const G1={},best=l=>i=>i.reduce((a,j)=>(G1[l[j]]||0)>(G1[l[a]]||0)?j:a,i[0]);/* 单打最强的那招 */
 const mk=(l,b,s,raw,e)=>{if(!aoFit(l))return null;if(jt){e=e||jt.fit(l);b=jt.bs(b,e)}if(!raw)s=aoFill(l,s||[],s&&rnd()<.5?pick:best(l),s&&rnd()<.3?pick(['fa','wu']):'');const c={l:[...l],s:[...s],b,v:[],d:0};if(jt){c.e=e;if(!foe)c.z=jt.z(e)}const k=aoKey(c);if(M.has(k))return null;M.set(k,c);return c},got=(l,b,s,e)=>{if(jt){e=e||jt.fit(l);b=jt.bs(b,e)}return M.get(aoKey({l,b,s,e}))};
 const race=function*(L,keep,ks=[2,4,8]){let A=L;for(const k of ks){if(k>ks[0])A=[...A].sort(by).slice(0,Math.max(keep,Math.ceil(A.length/3)));for(const c of A)yield* run(c,k)}return [...A].sort(by).slice(0,keep)};
 const pool=aoPool(),bsl=BASIC.filter(b=>bsOk(b)||jt&&bsHas(b.id)&&mvOpen(b)).map(b=>b.id),b0=curBs().id,on0=ordOn(),cur=mk(on0.map(e=>e.id),b0,on0.map(e=>e.n||1),1,jt&&jt.e0);yield* run(cur,6);
 const L=[cur],pq=[],put1=(l,b,s,e)=>{const c=mk(l,b,s,0,e);if(c)L.push(c)},/* 连法宝搜时每一套都要先估一身，攒着一套一套来，免得卡住界面 */put=(l,b=b0,s,e)=>{if(jt)pq.push([l,b,s,e]);else put1(l,b,s,e)},drain=function*(){for(const a of pq.splice(0)){put1(...a);yield {n,p}}},see=c=>{if(jt&&jt.see)jt.see(c)};
 /* 1 单招 */
 const G={};for(let i=0;i<pool.length;i++){const id=pool[i];p=.15*i/pool.length;if(SPLM[id].aux)continue;const c=mk([id],b0)||got([id],b0,aoFill([id],[],i=>i[0]));if(!c)continue;yield* run(c,2);if(c!==cur)L.push(c);(G[aoP(id)]=G[aoP(id)]||[]).push([id,c.d]);G1[id]=c.d}
 if(on0.length){put(cur.l);if(jt){put(cur.l,b0,0,cur.e);put(cur.l,b0,cur.s)}}/* 现在的顺序，空位也分掉 */yield* drain();
 const ps=Object.keys(G);for(const q of ps)G[q].sort((x,y)=>y[1]-x[1]);ps.sort((x,y)=>G[y][0][1]-G[x][0][1]);
 const aux=pool.filter(id=>SPLM[id].aux),dzo=pool.filter(id=>SPLM[id].src==='dz'),top=ps.flatMap(q=>G[q].slice(0,AO.keep+(ps.length<4?2:0)).map(x=>x[0])),cand=[...new Set([...top,...aux,...dzo])],one=q=>G[q][0][0],hit=pool.filter(id=>!SPLM[id].aux),any=()=>rnd()<.2?pick(hit):pick(cand);/* 偶尔也试排不上前几名的招：控制招单打不痛，排进来却能带起别的 */
 /* 2 起步的几套 */
 p=.18;for(const b of bsl){put([],b);for(const q of ps.slice(0,3))put([one(q)],b)}
 for(let i=0;i<ps.length;i++){for(const x of aux)put([x,one(ps[i])]);for(const x of G[ps[i]].slice(1,3))put([one(ps[i]),x[0]]);for(let j=i+1;j<ps.length;j++)put([one(ps[i]),one(ps[j])])}
 {const f=SHO.filter(x=>G[x]).map(one),w=MENS.filter(x=>G[x]).map(one);if(f.length>2)for(let k=0;k<f.length;k++)put([...f.slice(k),...f.slice(0,k)]);if(w.length>2)put(w);if(f.length>1)for(const x of w)put([...f,x])}
 /* 大招：配本路最强的一招；两个大的配齐五系、四门 */for(const id of dzo){const x=SPLM[id],all=x.dz==='wx'?SHO:x.dz?MENS:null,m=all?all.filter(q=>G[q]).map(q=>G[q].find(y=>SPLM[y[0]].src!=='dz')).filter(Boolean).map(y=>y[0]):(G[x.d9]||[]).filter(y=>y[0]!==id).slice(0,3).map(y=>y[0]);/* 空位给大招、给主力招各试一套 */const big=(l,z)=>put(l,b0,aoFill(l,[],i=>i.includes(z)?z:i[0]));if(!all)for(const y of m){put([id,y]);big([y,id],1)}else if(m.length>1){put([...m,id]);big([...m,id],m.length);put([...m,id],b0,[...m.map(()=>1),2])}}
 /* 只留一两系打伤害，带上别系的辅助招，空位都并给打伤害的 */if(aux.length){const e=SHO.filter(x=>G[x]||aux.some(i=>SPLM[i].el===x)),h=e.filter(x=>G[x]);for(const x of h)for(const y of h){if(h.indexOf(y)<h.indexOf(x))continue;const l=e.map(z=>z===x||z===y?one(z):aux.find(i=>SPLM[i].el===z)).filter(Boolean);if(l.length>2)put(l)}}
 /* 照首领排：打赢的多半是「一招主攻占满空位，配一两招护盾、冰封之类的搭手」。主攻取单打最强的几招，先一个个试搭手，再把最好的几个两两配 */
 if(jt&&jt.seed)for(const x of jt.seed())put(x.l,x.b||b0,x.s,x.e);yield* drain();if(jt)see([...L].sort(by)[0]);
 if(foe){const sup=[...new Set([...aux,...dzo,...ps.flatMap(q=>G[q].slice(0,2).map(x=>x[0]))])],get=l=>mk(l,b0)||got(l,b0,aoFill(l,[],best(l)));
  for(const h of hit.filter(x=>G1[x]).sort((x,y)=>G1[y]-G1[x]).slice(0,AOB.main)){p=Math.min(.28,p+.01);const Q=[];for(const x of sup){const c=x!==h&&get([x,h]);if(c){yield* run(c,3);Q.push([x,c])}}
   Q.sort((x,y)=>y[1].d-x[1].d);const q=Q.slice(0,AOB.sup);L.push(...q.map(x=>x[1]));for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++){const c=get([q[i][0],q[j][0],h]);if(c)L.push(c)}}}
 const beam=foe?AOB.beam:jt?AT.beam:AO.beam;let T=yield* race([...new Set(L)],beam,foe?[3,8,16]:void 0);see(T[0]);
 /* 满配：很多法宝要真打才看得出加多少，估出来的那身差得远。每种路数先各把法宝挨个换好再比，不然要靠法宝的多系多门早早就被刷掉 */if(jt&&jt.full){const H=new Map(),A=[...new Set([...T,...[...new Set(L)].sort(by)])];for(const c of A){const k=jt.sig(c.l);if(!H.has(k))H.set(k,c)}const C=[...H.values()],U=[...new Set([...C.slice(0,jt.kinds),...C.filter(c=>c.l.some(i=>SPLM[i].dz)).slice(0,3)])];let i=0;
  for(const c0 of U){p=.3+.25*i++/U.length;let c=c0;for(const sl of SLOTS){const N=jt.alt(c.e,sl,c.l).map(e=>mk(c.l,c.b,c.s,1,e)||got(c.l,c.b,c.s,e)).filter((x,i,a)=>x&&x!==c&&a.indexOf(x)===i);if(!N.length)continue;const w=(yield* race(N,1,[1,4]))[0];yield* run(c,4);yield* run(w,4);if(w.d>c.d)c=w}yield* run(c,8);jt.learn(c.l,c.e);T.push(c);T.sort(by);see(T[0])}T=[...new Set(T)].slice(0,beam)}
 /* 3 就近改 */
 for(let r=0,dry=0;r<AO.rounds&&dry<AO.dry;r++){p=(jt&&jt.full?.55:.3)+(foe?.4:jt&&jt.full?.3:.55)*(1-Math.pow(.75,r));const N=[];for(let g=0;g<AO.near*12&&N.length<AO.near;g++){const c=T[Math.floor(rnd()*rnd()*T.length)],l=[...c.l],s=[...c.s],m=l.length,q=rnd(),i=Math.floor(rnd()*m);let b=c.b,e=c.e;/* 连法宝搜：有时只换一件，有时按新的顺序整身重配 */if(jt){yield {n,p};const z=rnd();if(z<jt.g){e=jt.mut(c.e,l,pick);if(e){const y=mk(l,b,s,1,e);if(y)N.push(y)}continue}if(z<jt.g+.12)e=0}
   const cut=k=>{/* 加一招时没空位了，从同侧占得最多的那招匀出一位 */if(ordFreeIn(l,s)[k]>0)return;let z=-1;const w=ordPlan(l,s);w.forEach((e,j)=>{if((e.k===k?e.n-(e.c||0)>1:e.c>0)&&(z<0||s[j]>s[z]))z=j});if(z>=0)s[z]--},sd=aoK;
   if(q<.3||!m){const x=any(),j=Math.floor(rnd()*(m+1));if(!x)continue;cut(sd(x));l.splice(j,0,x);s.splice(j,0,1)}else if(q<.54)l[i]=any();else if(q<.65){l.splice(i,1);s.splice(i,1)}else if(q<.78){const j=Math.floor(rnd()*m);[l[i],l[j]]=[l[j],l[i]];if(rnd()<.5)[s[i],s[j]]=[s[j],s[i]]}else if(q<.86){cut(sd(l[i]));l.splice(i,0,l[i]);s.splice(i,0,1)}else if(q<.91){/* 把一位挪给同侧另一招 */const j=l.findIndex((x,j)=>j!==i&&sd(x)===sd(l[i])&&s[j]>1);if(j<0)continue;s[j]--;s[i]++}else if(q<.95){/* 从对面那招匀两位过来算一位，或反过来还回去 */const j=l.findIndex((x,j)=>sd(x)!==sd(l[i])&&s[j]>2);if(j<0)continue;s[j]-=2;s[i]++}else b=pick(bsl);
   const y=mk(l,b,s,0,e);if(y)N.push(y)}
  if(!N.length)break;const o=T[0].d,W=yield* race(N,4);T=[...T,...W].sort(by).slice(0,beam);for(const c of T)yield* run(c,Math.min(12,6+r));T.sort(by);see(T[0]);dry=near(T[0].d,o,1.004,.01)?0:dry+1}
 /* 照首领排：能不能活到打赢，常常就差一招辅助、一招冰封，随手试碰不碰得上看运气。每招辅助、每一路最强的那招，挨个往前三套里插一遍；每一路最强的几招，挨个换一遍，直到没长进 */
 if(foe){p=.72;const add=[...aux,...ps.map(one)],/* 前面只打一两场就淘汰的也重新比 */re=(l,b,s,e)=>mk(l,b,s,0,e)||got(l,b,s,e);for(let r=0;r<AOB.sweep;r++){const o=T[0].d,N=[];/* 只差战法的算一套 */const H=new Set(),U=T.filter(c=>{const k=c.l.join();return !H.has(k)&&H.add(k)}).slice(0,3);for(const c of U){const m=c.l.length;for(const x of add){const big=(s,no)=>{let z=-1;c.l.forEach((id,i)=>{if(i!==no&&aoK(id)===aoK(x)&&s[i]>1&&(z<0||s[i]>s[z]))z=i});return z};
   for(const j of new Set([0,m])){const l=[...c.l],s=[...c.s],z=ordFreeIn(l,s)[aoK(x)]>0?-1:big(s);if(z>=0)s[z]--;l.splice(j,0,x);s.splice(j,0,1);N.push(re(l,c.b,s,c.e))}
   }
   for(const x of new Set(cand))for(let i=0;i<m;i++)if(c.l[i]!==x){const l=[...c.l];l[i]=x;N.push(re(l,c.b,c.s,c.e))}}
  const A=[...new Set(N)].filter(c=>c&&!T.includes(c));if(!A.length)break;T=[...T,...(yield* race(A,5,[3,8,20]))].sort(by).slice(0,beam);for(const c of T)yield* run(c,20);T.sort(by);if(!near(T[0].d,o,1,.02))break;p=Math.min(.86,p+.04)}}
 /* 连法宝搜：最好的几套，九个部位挨个把能换的都真打一遍，直到没长进 */const sweep=function*(U,rd,ks=foe?[3,8]:[2,6],k=foe?16:10,kp=1){for(let r=0;r<rd;r++){const o=T[0].d;for(const c0 of U(T)){let c=c0;for(const sl of SLOTS){const N=jt.alt(c.e,sl,c.l).map(e=>mk(c.l,c.b,c.s,1,e)||got(c.l,c.b,c.s,e)).filter((x,i,a)=>x&&x!==c&&a.indexOf(x)===i);if(!N.length)continue;const w=yield* race(N,kp,ks);yield* run(c,k);yield* run(w[0],k);if(w[0].d>c.d)c=w[0]}if(!T.includes(c))T.push(c)}T.sort(by);see(T[0]);if(!near(T[0].d,o,1.003,.01))break}};
 if(jt){const v=p;p=Math.max(p,.76);yield* sweep(T=>{const H=new Set();return T.filter(c=>{const k=c.l.join();return !H.has(k)&&H.add(k)}).slice(0,AT.sw)},2);if(jt.full){/* 最好的那套再细细挑一遍，多打几场才分得出 */p=.8;yield* sweep(T=>T.slice(0,1),2,[4,14],30,2)}T=T.slice(0,beam);p=Math.max(v,.82)}
 const old=(l,b,s,e)=>mk(l,b,s,1,e)||got(l,b,s,e),/* 拿掉一招、把它的位给最大的那招；或者多出来的位整个换一招拿着 */alt=c=>{const N=[],x=c.s.reduce((z,n,i)=>n>c.s[z]?i:z,0);if(c.s[x]>1)c.l.forEach((id,i)=>{if(i===x||aoK(id)!==aoK(c.l[x]))return;const no=l=>l.filter((_,j)=>j!==i);N.push(old(no(c.l),c.b,no(c.s.map((n,j)=>j===x?n+c.s[i]:n)),c.e));if(hbOk(id)){const s=[...c.s];s[i]+=s[x]-1;s[x]=1;N.push(old([...c.l],c.b,s,c.e))}});return N};
 /* 最好的两套把每种基础战法、相邻两招的先后都试一遍 */
 {const N=[];/* 前面只打一两场就淘汰的也重新比 */for(const c of T.slice(0,2)){for(const b of bsl)N.push(old(c.l,b,c.s,c.e));for(let i=0;i+1<c.l.length;i++){const l=[...c.l],s=[...c.s];[l[i],l[i+1]]=[l[i+1],l[i]];[s[i],s[i+1]]=[s[i+1],s[i]];N.push(old(l,c.b,s,c.e))}
   /* 辅助招换成别的辅助招；武技两门以上时，没排上的那几门各添一招最强的 */for(const c of T.slice(0,2))c.l.forEach((id,i)=>{if(SPLM[id].aux)for(const x of aux)if(!c.l.includes(x)){const l=[...c.l];l[i]=x;N.push(old(l,c.b,c.s,c.e))}});
   for(const c of T.slice(0,2)){const W=MENS.filter(x=>G[x]),h=c.l.filter(x=>aoK(x)==='wu').map(aoP);if(new Set(h).size>1)for(const m of W)if(!h.includes(m)){const x=c.s.reduce((z,n,i)=>aoK(c.l[i])==='wu'&&(z<0||n>c.s[z])?i:z,-1);if(c.s[x]>1){const s=[...c.s];s[x]--;N.push(old([...c.l,one(m)],c.b,[...s,1],c.e))}}}
   for(const c of T.slice(0,2))N.push(...alt(c));
   /* 同一招并成一招大的，再把起手的那招轮着换 */const u=[...new Set(c.l)];if(u.length<5){const s=u.map(x=>c.l.reduce((a,y,i)=>a+(y===x?c.s[i]:0),0));for(let i=0;i<u.length;i++)N.push(old([...u.slice(i),...u.slice(0,i)],c.b,[...s.slice(i),...s.slice(0,i)],c.e))}}const A=[...new Set(N)].filter(c=>c&&!T.includes(c));if(A.length)T=[...T,...(yield* race(A,6,[4,10]))];for(const c of T)yield* run(c,12);T.sort(by)}
 /* 4 换一批随机数复核 */
 const F=T.slice(0,AO.last);for(const b of bsl){/* 战法出手慢的在粗步长里会被低估，细步长再比一次 */const c=old(T[0].l,b,T[0].s,T[0].e);if(c&&!F.includes(c))F.push(c)}if(!F.includes(cur))F.push(cur);const N0=(F.length+6)*AO.fin+AO.top*AO.fin2+(foe?AOB.top+1:2)*AO.fin3;let z=0;for(const c of F)c.t=0;
 const more=function*(c,k0,k){for(let j=0;j<k;j++){{const v=fight(c,(k0+j)*104729+500009,.1,1);c.t+=v;(c.q=c.q||[]).push(v)}z++;p=Math.min(1,.88+.12*z/N0);yield {n,p}}c.f=c.t/(k0+k)*(c.z||1)};
 /* 连法宝搜：换了也看不出更强的那几件，留着原来穿的 */const back=function*(w){const L=SLOTS.filter(sl=>jt.e0[sl]&&w.e[sl]!==jt.e0[sl]),m=(c,k)=>c.q.slice(0,k).reduce((a,x)=>a+x,0)/k,K=Math.min(w.q.length,foe?90:48),w0=m(w,K);let W=w;for(const sl of L){const c=old(W.l,W.b,W.s,{...W.e,[sl]:jt.e0[sl]});if(!c||c===W)continue;if(!c.q)c.t=0,yield* more(c,0,K);else if(c.q.length<K)yield* more(c,c.q.length,K-c.q.length);if(!near(w0,m(c,K),1.004,.006))W=c}if(W!==w&&W.q.length<w.q.length)yield* more(W,W.q.length,w.q.length-W.q.length);return W};
 for(const c of F)yield* more(c,0,AO.fin);F.sort((x,y)=>y.f-x.f);/* 前面那批随机数可能偏爱某一招，用新的这批再试一次拿掉、换位 */for(const c of [...new Set(F.slice(0,2).flatMap(alt))])if(c&&!F.includes(c)){c.t=0;yield* more(c,0,AO.fin);F.push(c)}F.sort((x,y)=>y.f-x.f);const F2=F.slice(0,AO.top);if(!F2.includes(cur))F2.length>=AO.top?F2[AO.top-1]=cur:F2.push(cur);for(const c of F2)yield* more(c,AO.fin,AO.fin2);F2.sort((x,y)=>y.f-x.f);if(foe){/* 胜率要打得多才分得出：现在的和头几名都打满 */for(const c of new Set([...F2.slice(0,AOB.top),cur]))yield* more(c,AO.fin+AO.fin2,AO.fin3);for(const c of F2)c.R=aoSum(c.r);let w=aoPick(F2,cur);if(jt&&!jt.full&&w!==cur){w=yield* back(w);w.R=aoSum(w.r)}return {l:w.l,s:w.s,b:w.b,e:w.e,A:w.R,B:cur.R,same:w===cur,n,foe:foe.id}}
 if(F2[1]&&F2[0].f<F2[1].f*1.05&&F2[0]!==cur&&F2[1]!==cur)for(const c of F2.slice(0,2))yield* more(c,AO.fin+AO.fin2,AO.fin3);/* 头两名差得不多才再打 */
 F2.sort((x,y)=>y.f-x.f||x.l.length-y.l.length);let w=F2[0].f>cur.f*AO.win?F2[0]:cur,lian=null;
 const id=aoMain(w);if(id){const free=k=>k==='wu'?wuSlots():faSlots(),I=c=>c.l.reduce((a,x,i)=>a+(x===id?c.s[i]:0),0),tot=c=>c.s.reduce((a,x)=>a+x,0),go=function*(N){N=[...new Set(N)].filter(Boolean);for(const c of N)if(!c.f){c.t=0;yield* more(c,0,AO.fin+AO.fin2)}return N.sort((x,y)=>y.f-x.f)[0]};let A=yield* go(bsl.map(b=>{const s=aoFill([id],[1],i=>i[0]);return old([id],b,s)}));if(jt&&A){T=[A];yield* run(A,10);yield* sweep(()=>[A],1);if(T[0]!==A)A=yield* go([A,T[0]])}
  if(A&&w.f<=A.f*AOM.near){if(w!==A)lian={id,x:w.f/A.f};w=A}
  else if(I(w)<tot(w)*AOM.min){/* 主线招占够三分之二，余下的照最好那套从头挑 */const re=[...new Set(w.l)].filter(x=>x!==id),N=[];for(let k=re.length;k>0;k--)for(const f of [0,1]){const o=re.slice(0,k),l=f?[id,...o]:[...o,id],z=l.indexOf(id);if(!aoFit(l))continue;const s=aoFill(l,l.map(()=>1),i=>i.includes(z)?z:i[0]);if(s[z]>=s.reduce((a,x)=>a+x,0)*AOM.min)N.push(old(l,w.b,s));if(jt)N.push(old(l,w.b,s,w.e))}
   const B=(yield* go(N))||A;if(B){lian={id,x:w.f/B.f};w=B}}}
 if(jt&&!jt.full&&w!==cur)w=yield* back(w);
 return {l:w.l,s:w.s,b:w.b,e:w.e,d:w.f/(w.z||1),cur:cur.f/(cur.z||1),same:w===cur,n,lian,mob:mob&&mob.id}}
/* 一口气算完（测试和量数用） */
function aoRun(seed,foe,jt){const g=aoSearch(seed,foe,jt);let r;do r=g.next();while(!r.done);return r.value}

/* ---------- 按钮、分帧、撤回 ---------- */
const aoSig=()=>dpKey()+'|'+S.spl.length;
const aoOth=k=>k==='b'?'w':'b';
function aoStep(J){if(AOJ===J)ordWith(J.ks[J.i],()=>aoStep0(J))}
function aoStep0(J){if(J.k!==aoSig())return aoBad();
 const t=performance.now();let r;do r=J.g.next();while(!r.done&&performance.now()-t<22);
 if(!r.done){J.p=Math.max(J.p,r.value.p);J.n=r.value.n;document.querySelectorAll('.aob i').forEach(e=>e.style.width=aoPct(J));setTimeout(aoStep,10,J);return}
 J.r[J.ks[J.i]]=[J.k,r.value];if(++J.i<J.ks.length){setTimeout(aoNext,10,J);return}setTimeout(aoDone,0,J)}
const aoPct=J=>((J.i+Math.min(1,J.p))/J.ks.length*100).toFixed(1)+'%',aoBad=()=>{AOJ=null;AOR={bad:1};force=dirty=true};
/* 开始排第 J.i 套 */
function aoNext(J){if(AOJ!==J)return;ordWith(J.ks[J.i],()=>{const m=aoFoe();J.p=0;J.n=0;J.foe=m&&m.id;J.k=aoSig();J.g=aoSearch(1,m)});force=dirty=true;setTimeout(aoStep,20,J)}
/* 两套都算完了：前一套这会儿没被动过才一起换上。首领那套原来跟着平时那套走、又不用换的，照原样单独存下，不跟着平时那套变 */
function aoDone(J){if(AOJ!==J)return;if(J.ks.some(k=>ordWith(k,()=>aoSig()!==J.r[k][0])))return aoBad();AOJ=null;
 const b0=S.os.b,ob=osGet('b'),R={};if(!b0&&!J.r.w[1].same)S.os.b={...ob,sp:[...ob.sp],sn:[...ob.sn]};R.b=ordWith('b',()=>aoPut(J.r.b[1]));R.b.fol=!b0;R.w=ordWith('w',()=>aoPut(J.r.w[1]));AOR=R;force=dirty=true}
/* 换上算好的那一套（眼下摊开的），记下原来的好撤回 */
function aoPut(v){const old=osNow();if(!v.same){ordMine();S.ocv=0;ordSet(v.l,v.b,v.s)}
 return {k:dpKey(),now:osNow(),mob:v.mob,d:v.d,cur:v.cur,same:v.same,lian:v.lian,gain:v.cur?v.d/v.cur-1:0,n:v.n,old,foe:v.foe,A:v.A,B:v.B}}
/* 撤回：排完以后没再改过的那几套换回去；首领那套原来跟着平时那套走的，还跟着走 */
function aoUndo(){const R=AOR;AOR=null;if(!R||R.bad)return;if(R.eq&&atK(S.eq)===atK(R.eq[1]))atWear(R.eq[0]);for(const k of ['w','b']){const x=R[k];if(!osSame(osGet(k),x.now))continue;ordWith(k,()=>{S.ocv=x.old.ocv;ordSet(x.old.sp,x.old.bs,x.old.sn);S.ocv=x.old.ocv;recalc()})}
 if(R.b.fol&&osSame(osGet('b'),osGet('w')))S.os.b=null}
function aoClick(k){if(k==='go'){if(AOJ)return;if(ATJ)atStop();aoUpEnd();AOR=null;AOJ={ks:[S.osc,aoOth(S.osc)],i:0,r:{},p:0,n:0};setTimeout(aoNext,20,AOJ)}
 else if(k==='stop')AOJ=null;
 else if(k==='undo')aoUndo();force=dirty=true}
/* 打谁：木桩、首领、妖王 */
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.aot===undefined)return;ordV(()=>{const k=S.osc==='b'?'aot':'aow';if(t.value)S[k]=t.value;else delete S[k]});AOJ=null;force=dirty=true});
const aoFace=h=>h.replace(/"/g,'&quot;');
function aoSel(){const f=aoFoe(),b=S.osc==='b',l=b?aoFoes():[{k:'',m:aoMon()}],o=(v,on,ic,face,n,at,sub)=>`<option value="${v}" data-face="${aoFace(ic)}${face}" ${at} data-sub="${sub}"${on?' selected':''}>${n}</option>`;
 return `<select class="chip" data-aot="1" data-cls="aos" aria-label="自动排招打谁"${tipA(!f?`打的是${DPTIP}\n只看每秒伤害，不管扛不扛得住`:b?`照${f.n}来排：先看打不打得赢，胜率差不多再看谁赢得快\n一场都赢不了，就看谁把它打得剩得少\n${f.n}的本事、五行克制、你带着的丹符和帮手都算`:`照${f.n}来排：一只接一只连打 ${AOB.F} 秒，看谁斩得快，找下一只的空档也算\n半路倒下就不再算，扛不住的排法排不上来\n五行克制、你带着的丹符和帮手都算\n换一种妖兽打，可以再排一次`)}>${l.map(x=>o(x.k,f===x.m,sprite(x.m),x.m.n,`打${x.m.n}`,`data-mon="${x.m.id}"`,b?'先看胜率，再看快慢':'看斩得多快')).join('')}${o('pile',!f,ori('pile'),'木桩','打木桩','data-ori="pile"','看每秒伤害')}</select>`}
/* 照首领排完：胜率、用时（一场都赢不了时看它还剩几成）前后各是多少 */
function aoBossRes(R){const m=MONM[R.foe],A=R.A,B=R.B,no=A.w<AOB.none,s=x=>`${n2(x)} 秒`,T=`试打了 ${R.n} 场，最后 ${A.n} 场真打${m.n}：`,chip=(ic,t,a,b,up,tip,cls)=>`<span class="vch ${cls}"${tipA(tip)}>${ic}<small>${t}</small>${R.same||a===b?b:`${a} → ${b}`}${up}</span>`,ar=x=>R.same||Math.abs(x)<.005?'':`<i class="odl ${x>0?'up':'dn'}">${x>0?'▲':'▼'}${pct(Math.abs(x))}</i>`,
 L=[chip(asi('bossDmg'),'胜率',pct(B.w),pct(A.w),'',T+`赢了 ${Math.round(A.w*A.n)} 场`+(R.same?'\n没找到更好的':`\n换之前打 ${B.n} 场赢 ${Math.round(B.w*B.n)} 场`),no?'r':A.w<.9?'y':'g')];
 if(no)L.push(chip(asi('hp'),'它还剩',pct(B.left),pct(A.left),'',T+`平均还剩 ${pct(A.left)} 气血没打掉\n这一身光换排法还赢不了，先提高气血、防御、装备，或多带疗伤丹`,'r'));
 else L.push(chip(ori('clk'),'用时',B.w?s(B.t):'—',s(A.t),B.w>=AOB.none?ar(B.t/A.t-1):'',T+`打赢的那些平均 ${s(A.t)}`+(R.same?'':B.w?`\n换之前 ${s(B.t)}`:'\n换之前一场都没赢'),'g'));
 return (R.same?`<span class="vch g"${tipA(`试打了 ${R.n} 场，没找到更好的`)}>${ori('auto')}已是最好</span>`:'')+L.join('')}
/* 照妖兽排完：每只几秒，前后各是多少 */
function aoMobRes(R){const m=MONM[R.mob],sec=d=>d>0?`${n2(1/d)} 秒`:'—',T=`试打了 ${R.n} 场，每场连打${m.n} ${AOB.F} 秒，找下一只的空档也算\n`;
 return (R.same?`<span class="vch g"${tipA(`试打了 ${R.n} 场，没找到更好的`)}>${ori('auto')}已是最好</span>`:'')+`<span class="vch ${R.gain<0?'y':'g'}"${tipA(T+(R.same?'没找到更好的':`换之前每只 ${sec(R.cur)}`))}>${ori('clk')}<small>每只</small>${R.same?sec(R.d):`${sec(R.cur)} → ${sec(R.d)}`}${R.same||Math.abs(R.gain)<.005?'':`<i class="odl ${R.gain>0?'up':'dn'}">${R.gain>0?'▲':'▼'}${pct(Math.abs(R.gain))}</i>`}</span>`}
/* 另一套排得怎样：一个小标，悬停写前后 */
function aoOther(k){const R=AOR[k],m=MONM[R.foe||R.mob],pc=x=>pct(x),sc=x=>`${n2(x)} 秒`,ar=(a,b)=>R.same||a===b?b:`${a} → ${b}`,who=k==='b'?'首领那套':'平时那套';
 const t=R.foe?`照${m.n}排的\n胜率 ${ar(pc(R.B.w),pc(R.A.w))}`+(R.A.w<AOB.none?`\n还赢不了，平均剩 ${pc(R.A.left)} 气血没打掉`:`\n用时 ${ar(R.B.w?sc(R.B.t):'—',sc(R.A.t))}`):R.mob?`照${m.n}排的\n每只 ${ar(R.cur>0?sc(1/R.cur):'—',R.d>0?sc(1/R.d):'—')}`:`对着木桩排的\n每秒伤害 ${ar(fmt(Math.round(R.cur)),fmt(Math.round(R.d)))}`;
 return `<span class="vch g"${tipA(`点一次两套都排\n${t}${R.same?'\n没找到更好的，没换':''}`)}>${ori(OSN[k][1])}${who}${R.same?'不用换':'也排好了'}</span>`}
function aoBtn(){if(AOJ){const J=AOJ,f=k=>ordWith(k,()=>{const m=aoFoe();return m?`照${m.n}`:'对着木桩'});return `<span class="aor"><button class="chip aog" data-ao="stop"${tipA(`两套都在排：平时那套${f('w')}，首领那套${f('b')}\n正在排第 ${J.i+1} 套，十几秒就好，点一下停下\n战斗照常进行`)}>${ori('auto')}排招中<span class="aob"><i style="width:${aoPct(J)}"></i></span>${ori('out')}</button></span>`}
 const k0=S.osc,R=AOR&&(AOR.bad?AOR:AOR[k0].k===dpKey()?AOR[k0]:null),oth=aoOth(k0),f=aoFoe(),sh=R&&!R.bad&&osSame(osGet(oth),AOR[oth].now),undo=!AOR?'':`<button class="chip" data-ao="undo"${tipA(AOR.eq?'法宝和两套顺序都换回刚才的样子':'两套都换回刚才的样子')}>${ori('undo')}撤回</button>`,
  res=!R?'':R.bad?`<span class="vch y"${tipA('算到一半换了装备、招式或境界，再点一次')}>${ori('off')}中途有变，没换</span>`:(R.foe?!f||f.id!==R.foe?'':aoBossRes(R):R.mob?!f||f.id!==R.mob?'':aoMobRes(R):f?'':R.same?`<span class="vch g"${tipA(`试打了 ${R.n} 场，没找到更好的`)}>${ori('dps')}已是最好</span>`:`<span class="vch ${R.gain<0?'y':'g'}"${tipA(`试打了 ${R.n} 场，换上了${R.lian?'先把主线招练满的一套':'每秒伤害最高的一套'}`)}>${ori('dps')}${R.gain<0?'▼':'▲'}${pct(Math.abs(R.gain))}</span>`)+(R.lian?`<span class="vch y"${tipA(`「${SPLM[R.lian.id].n}」还没到九层，先多排它，练满了才能进化、才打得最狠\n眼下最快的那套比这套快 ${pct(R.lian.x-1)}\n它练满后再点一次，就只看哪套最快`)}>${moveIcon(SPLM[R.lian.id])}先练满${SPLM[R.lian.id].n}</span>`:'')+(sh?aoOther(oth):'')+(R.same&&!(sh&&!AOR[oth].same)?'':undo);
 const g=ordWith(oth,()=>{const m=aoFoe();return m?`照${m.n}`:'对着木桩'}),h=f?`照${f.n}`:'对着木桩';
 return `<span class="aor"><button class="chip aog" data-ao="go"${tipA(`在学会的招里给两套各找最好的一套：平时那套${k0==='w'?h:g}，首领那套${k0==='b'?h:g}\n每招占几位、基础战法一起换上，带不带大招也一起比\n灵力、战意、命中、元素链、破绽都照真打算\n换了装备要再排一次，换上后可以撤回`)}>${ori('auto')}自动排招</button>${aoSel()}${res}</span>`}

/* ---------- 老存档升级时替他排一次（v0.193.0） ----------
   合并只帮得到有空位的人：把学会的招各摆一位、摆满了的，九路底数调低后会弱一两成。升级那一次读档后悄悄跑一遍自动排招（S.aoq），
   现在的排法弱 5% 以上就直接换上（C 2026-12-27 选的），变更说明里写前后每秒伤害、哪些招没摆上，留一个换回去的按钮。只这一次。
   原来那套记在 S.aom {c 换之前每秒, d 换之后每秒, o 原来的顺序}，再改过顺序就作废（core.js ordSet）。算到一半他自己动了顺序，就不插手。AOU 正在算的 */
let AOU=null;const AOUG=.95;
function aoUp(){if(!S.aoq)return;if(!S.root.length||!S.spl.length){delete S.aoq;return}setTimeout(aoUpGo,900,0)}
function aoUpGo(t){if(!S.aoq)return;AOU={k:aoSig(),g:aoSearch(),p:0,t};aouSync();aoUpStep(AOU)}
function aoUpEnd(){delete S.aoq;if(AOU){AOU=null;aouSync()}}
function aoUpStep(J){if(AOU!==J)return;/* 算到一半换了装备、涨了级，从头再比；老是在变就算了 */if(J.k!==aoSig()){AOU=null;if(J.t<5)aoUpGo(J.t+1);else aoUpEnd();return}
 const t=performance.now();let r;do r=J.g.next();while(!r.done&&performance.now()-t<22);
 if(!r.done){J.p=Math.max(J.p,r.value.p);document.querySelectorAll('#aou .aob i').forEach(e=>e.style.width=(J.p*100).toFixed(1)+'%');setTimeout(aoUpStep,10,J);return}
 const v=r.value;aoUpEnd();if(!v.same&&v.cur<v.d*AOUG){/* 改平时那套；首领那套空着，跟着走 */const R=ordWith('w',()=>aoPut(v));S.aom={c:v.cur,d:v.d,o:R.old};
  /* 先前替他并空位的那一句已经不对了，拿掉 */const N=S.meta.migNote,h=document.querySelector('#aou');if(N)N.rows=N.rows.filter(r=>r[3]!=='hb');if(h&&N&&!$('#modal').hidden)modal(noteHtml(N));else log(`旧的出招顺序在新版里偏弱，已经替你重新排过：每秒伤害 ${fmt(Math.round(v.cur))} → ${fmt(Math.round(v.d))}。想换回去，到玉简页「存档保护」点「再看变更说明」，里面有「换回去」`,'good')}force=dirty=true}
function aouSync(){const e=document.getElementById('aou');if(e)e.innerHTML=aouHtml()}
/* 变更说明最上面那一块 */
function aouHtml(){if(AOU)return `<div class="aou">${ori('auto')}<span>正在看你的招有没有更好的排法</span><span class="aob"><i style="width:${(AOU.p*100).toFixed(1)}%"></i></span></div>`;
 const m=S.aom;if(!m)return '';const n=(ic,t,x,g)=>`<span class="aoun">${ori(ic)}<small>${t}</small><b>${fmt(Math.round(x))}</b>${g?`<i class="odl up">▲${pct(g-1)}</i>`:''}</span>`,
  out=[...new Set(m.o.sp)].filter(i=>SPLM[i]&&!S.spells.includes(i));
 return `<div class="aou"><b class="aouh">${ori('auto')}出招顺序已经替你重新排好</b>${n('dps','原来每秒',m.c)}${n('dps','现在每秒',m.d,m.d/m.c)}${out.length?`<span class="aoun aoup">${bfi('m')}<small>这次没摆上、暂时不涨熟练度：${out.map(ordName).join('、')}</small></span>`:''}<span class="aoub"><button class="btn sm" data-aou="undo"${tipA('换回重排之前的顺序，空招位仍旧并着；以后也不再替你换')}>${ori('undo')}换回去</button></span></div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-aou]');if(!b||!S.aom)return;const o=S.aom.o;delete S.aom;AOR=null;ordSet(o.sp,o.bs,o.sn);
 const h=document.getElementById('aou');if(h)h.innerHTML=`<div class="aou">${ori('undo')}<span>换回原来的顺序了。想再换，到斩妖页点「自动排招」</span></div>`;force=dirty=true});
