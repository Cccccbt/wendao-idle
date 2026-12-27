/* ===================== 自动排招（v0.184.0） =====================
   对着木桩（dps.js dpPile，不看眼前是哪只妖兽）、穿着现在的装备，找每秒伤害最高的出招顺序和基础战法，找到就换上，可以撤回。
   不另写公式：每个候选都用伤害推算那一套（dps.js dpFight）在复制的存档上真打一分钟，元素链、破绽、灵力、战意、命中、特殊装备自然都算进去。
   排法太多没法穷举（化神六法位六武位、三十多招），所以分四步：
   1 每招单独打两场，每一路留最强的几招，辅助招全留；
   2 从现在的顺序、各路单修、两两搭配、五行相生链起步，淘汰赛：越往后留得越少、打得越多；
   3 留最好的几套，反复试着加一招、换一招、拿掉一招、两招对调、换战法，直到连着几轮没有长进；
   合并招位（v0.188）：空着的本侧招位多占不亏，所以每一套都把空位分完，分给哪一招也一起搜（一开始给单打最强的，后面随手挪一位试）。
   4 最好的几套和现在的顺序换一批随机数各打十六场，前三名再加打六十场，头两名还分不清就再打一百五十场，比现在的高出千分之五（AO.win）才换。
   分帧算，不卡界面；算到一半换了装备、境界就作废。 */
const AO={beam:8,near:40,rounds:9,dry:3,keep:3,last:5,fin:16,fin2:60,fin3:150,dt:.2,win:1.005};
/* AOJ 正在算的；AOR 上次的结果 {k 换上后的顺序, gain, old 换之前的} */
let AOJ=null,AOR=null;
const aoKey=c=>c.b+'|'+c.l.map((id,i)=>id+'*'+c.s[i]).join();
const aoPool=()=>S.spl.filter(id=>{const x=SPLM[id];return x&&!x.gone&&!x.dodge&&mvOpen(x)&&!(x.cc&&ccSealed(x.cc,2))});
const aoP=id=>{const x=SPLM[id];return x.k==='wu'?x.men||'通武':x.el||'通法'};
/* 每一招都排得下才算（多出来的不出手，等于少排一招） */
const aoFit=l=>{const p=ordPlan(l);return p.length===l.length&&p.every(x=>x.on)};
/* 把本侧剩下的空招位分给打伤害的招：pick 从能多占的几招里挑一招（传下标数组），一侧一次给完 */
const aoFill=(l,s,pick)=>{const o=ordPlan(l,s),r=o.map(e=>e.n||1);for(const k of ['fa','wu']){const A=o.filter(e=>e.k===k),B2=o.filter(e=>e.k!==k&&e.x),c=A.filter(e=>!e.x&&hbOk(e.id));let f=(k==='fa'?faSlots():wuSlots())-A.reduce((a,e)=>a+(e.x?0:e.n||1),0)-B2.length*2;if(f>0&&c.length)r[pick(c.map(e=>e.i))]+=f}return r};
/* 每打完一场交回一次 {n 打了几场, p 进度}；最后返回 {l 顺序, s 每招占几位, b 战法, d 每秒伤害, cur 现在的, same 不用换, n} */
function* aoSearch(seed0=1){
 let a=seed0*7919|0,n=0,p=0;const M=new Map(),rnd=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},pick=l=>l[Math.floor(rnd()*l.length)],by=(x,y)=>y.d-x.d;
 const fight=(c,s,dt)=>{n++;const r=dpFight(s,DPT,()=>{S.spells=[...c.l];S.spn=[...c.s];S.bs=c.b;recalc()},dt);return r?r.d:0};
 /* 打满 k 场取平均；每套用同一批随机数，比起来才公平 */
 const run=function*(c,k){while(c.v.length<k){c.v.push(fight(c,c.v.length*7919+17,AO.dt));c.d=c.v.reduce((x,y)=>x+y,0)/c.v.length;yield {n,p}}};
 const G1={},best=l=>i=>i.reduce((a,j)=>(G1[l[j]]||0)>(G1[l[a]]||0)?j:a,i[0]);/* 单打最强的那招 */
 const mk=(l,b,s,raw)=>{if(!aoFit(l))return null;if(!raw)s=aoFill(l,s||[],s&&rnd()<.5?pick:best(l));const c={l:[...l],s:[...s],b,v:[],d:0},k=aoKey(c);if(M.has(k))return null;M.set(k,c);return c};
 const race=function*(L,keep){let A=L;for(const k of [2,4,8]){if(k>2)A=[...A].sort(by).slice(0,Math.max(keep,Math.ceil(A.length/3)));for(const c of A)yield* run(c,k)}return [...A].sort(by).slice(0,keep)};
 const pool=aoPool(),bsl=BASIC.filter(b=>bsOk(b)).map(b=>b.id),b0=curBs().id,on0=ordOn(),cur=mk(on0.map(e=>e.id),b0,on0.map(e=>e.n||1),1);yield* run(cur,6);
 const L=[cur],put=(l,b=b0,s)=>{const c=mk(l,b,s);if(c)L.push(c)};
 /* 1 单招 */
 const G={};for(let i=0;i<pool.length;i++){const id=pool[i];p=.15*i/pool.length;if(SPLM[id].aux)continue;const c=mk([id],b0)||M.get(b0+'|'+id+'*'+aoFill([id],[],i=>i[0])[0]);if(!c)continue;yield* run(c,2);if(c!==cur)L.push(c);(G[aoP(id)]=G[aoP(id)]||[]).push([id,c.d]);G1[id]=c.d}
 if(on0.length)put(cur.l);/* 现在的顺序，空位也分掉 */
 const ps=Object.keys(G);for(const q of ps)G[q].sort((x,y)=>y[1]-x[1]);ps.sort((x,y)=>G[y][0][1]-G[x][0][1]);
 const aux=pool.filter(id=>SPLM[id].aux),top=ps.flatMap(q=>G[q].slice(0,AO.keep+(ps.length<4?2:0)).map(x=>x[0])),cand=[...top,...aux],one=q=>G[q][0][0],hit=pool.filter(id=>!SPLM[id].aux),any=()=>rnd()<.2?pick(hit):pick(cand);/* 偶尔也试排不上前几名的招：控制招单打不痛，排进来却能带起别的 */
 /* 2 起步的几套 */
 p=.18;for(const b of bsl){put([],b);for(const q of ps.slice(0,3))put([one(q)],b)}
 for(let i=0;i<ps.length;i++){for(const x of aux)put([x,one(ps[i])]);for(const x of G[ps[i]].slice(1,3))put([one(ps[i]),x[0]]);for(let j=i+1;j<ps.length;j++)put([one(ps[i]),one(ps[j])])}
 {const f=SHO.filter(x=>G[x]).map(one),w=MENS.filter(x=>G[x]).map(one);if(f.length>2)for(let k=0;k<f.length;k++)put([...f.slice(k),...f.slice(0,k)]);if(w.length>2)put(w);if(f.length>1)for(const x of w)put([...f,x])}
 let T=yield* race(L,AO.beam);
 /* 3 就近改 */
 for(let r=0,dry=0;r<AO.rounds&&dry<AO.dry;r++){p=.3+.55*(1-Math.pow(.75,r));const N=[];for(let g=0;g<AO.near*12&&N.length<AO.near;g++){const c=T[Math.floor(rnd()*rnd()*T.length)],l=[...c.l],s=[...c.s],m=l.length,q=rnd(),i=Math.floor(rnd()*m);let b=c.b;
   const cut=k=>{/* 加一招时没空位了，从同侧占得最多的那招匀出一位 */if(ordFreeIn(l,s)[k]>0)return;let z=-1;l.forEach((x,j)=>{if((SPLM[x].k==='wu'?'wu':'fa')===k&&s[j]>1&&(z<0||s[j]>s[z]))z=j});if(z>=0)s[z]--},sd=x=>SPLM[x].k==='wu'?'wu':'fa';
   if(q<.3||!m){const x=any(),j=Math.floor(rnd()*(m+1));if(!x)continue;cut(sd(x));l.splice(j,0,x);s.splice(j,0,1)}else if(q<.54)l[i]=any();else if(q<.65){l.splice(i,1);s.splice(i,1)}else if(q<.78){const j=Math.floor(rnd()*m);[l[i],l[j]]=[l[j],l[i]];if(rnd()<.5)[s[i],s[j]]=[s[j],s[i]]}else if(q<.86){cut(sd(l[i]));l.splice(i,0,l[i]);s.splice(i,0,1)}else if(q<.94){/* 把一位挪给同侧另一招 */const j=l.findIndex((x,j)=>j!==i&&sd(x)===sd(l[i])&&s[j]>1);if(j<0)continue;s[j]--;s[i]++}else b=pick(bsl);
   const y=mk(l,b,s);if(y)N.push(y)}
  if(!N.length)break;const o=T[0].d,W=yield* race(N,4);T=[...T,...W].sort(by).slice(0,AO.beam);for(const c of T)yield* run(c,Math.min(12,6+r));T.sort(by);dry=T[0].d>o*1.004?0:dry+1}
 /* 最好的两套把每种基础战法、相邻两招的先后都试一遍 */
 {const N=[],old=(l,b,s)=>mk(l,b,s,1)||M.get(aoKey({l,b,s}));/* 前面只打一两场就淘汰的也重新比 */for(const c of T.slice(0,2)){for(const b of bsl)N.push(old(c.l,b,c.s));for(let i=0;i+1<c.l.length;i++){const l=[...c.l],s=[...c.s];[l[i],l[i+1]]=[l[i+1],l[i]];[s[i],s[i+1]]=[s[i+1],s[i]];N.push(old(l,c.b,s))}
   /* 同一招并成一招大的，再把起手的那招轮着换 */const u=[...new Set(c.l)];if(u.length<5){const s=u.map(x=>c.l.reduce((a,y,i)=>a+(y===x?c.s[i]:0),0));for(let i=0;i<u.length;i++)N.push(old([...u.slice(i),...u.slice(0,i)],c.b,[...s.slice(i),...s.slice(0,i)]))}}const A=[...new Set(N)].filter(c=>c&&!T.includes(c));if(A.length)T=[...T,...(yield* race(A,4))];for(const c of T)yield* run(c,12);T.sort(by)}
 /* 4 换一批随机数复核 */
 const F=T.slice(0,AO.last);for(const b of bsl){/* 战法出手慢的在粗步长里会被低估，细步长再比一次 */const c=mk(T[0].l,b,T[0].s,1)||M.get(aoKey({l:T[0].l,b,s:T[0].s}));if(c&&!F.includes(c))F.push(c)}if(!F.includes(cur))F.push(cur);const N0=F.length*AO.fin+3*AO.fin2+2*AO.fin3;let z=0;for(const c of F)c.t=0;
 const more=function*(c,k0,k){for(let j=0;j<k;j++){c.t+=fight(c,(k0+j)*104729+500009,.1);z++;p=.88+.12*z/N0;yield {n,p}}c.f=c.t/(k0+k)};
 for(const c of F)yield* more(c,0,AO.fin);F.sort((x,y)=>y.f-x.f);const F2=F.slice(0,3);if(!F2.includes(cur))F2.length>2?F2[2]=cur:F2.push(cur);for(const c of F2)yield* more(c,AO.fin,AO.fin2);F2.sort((x,y)=>y.f-x.f);if(F2[1]&&F2[0].f<F2[1].f*1.05&&F2[0]!==cur&&F2[1]!==cur)for(const c of F2.slice(0,2))yield* more(c,AO.fin+AO.fin2,AO.fin3);/* 头两名差得不多才再打 */
 F2.sort((x,y)=>y.f-x.f||x.l.length-y.l.length);const w=F2[0].f>cur.f*AO.win?F2[0]:cur;return {l:w.l,s:w.s,b:w.b,d:w.f,cur:cur.f,same:w===cur,n}}
/* 一口气算完（测试和量数用） */
function aoRun(seed){const g=aoSearch(seed);let r;do r=g.next();while(!r.done);return r.value}

/* ---------- 按钮、分帧、撤回 ---------- */
const aoSig=()=>dpKey()+'|'+S.spl.length;
function aoStep(J){if(AOJ!==J)return;if(J.k!==aoSig()){AOJ=null;AOR={bad:1};force=dirty=true;return}
 const t=performance.now();let r;do r=J.g.next();while(!r.done&&performance.now()-t<22);
 if(!r.done){J.p=Math.max(J.p,r.value.p);J.n=r.value.n;document.querySelectorAll('.aob i').forEach(e=>e.style.width=(J.p*100).toFixed(1)+'%');setTimeout(aoStep,10,J);return}
 AOJ=null;const v=r.value,old={sp:[...S.spells],sn:[...spnL()],bs:S.bs};if(!v.same){ordMine();ordSet(v.l,v.b,v.s)}
 AOR={k:dpKey(),same:v.same,gain:v.cur?v.d/v.cur-1:0,n:v.n,old};force=dirty=true}
function aoClick(k){if(k==='go'){if(AOJ)return;AOR=null;AOJ={k:aoSig(),g:aoSearch(),p:0,n:0};setTimeout(aoStep,30,AOJ)}
 else if(k==='stop')AOJ=null;
 else if(k==='undo'&&AOR&&AOR.old){const o=AOR.old;AOR=null;ordSet(o.sp,o.bs,o.sn)}force=dirty=true}
function aoBtn(){if(AOJ)return `<span class="aor"><button class="chip aog" data-ao="stop"${tipA('正在试排法，几秒就好，点一下停下\n战斗照常进行')}>${ori('auto')}排招中<span class="aob"><i style="width:${(AOJ.p*100).toFixed(1)}%"></i></span>${ori('out')}</button></span>`;
 const R=AOR&&(AOR.bad||AOR.k===dpKey())?AOR:null,res=!R?'':R.bad?`<span class="vch y"${tipA('算到一半换了装备、招式或境界，再点一次')}>${ori('off')}中途有变，没换</span>`:R.same?`<span class="vch g"${tipA(`试打了 ${R.n} 场，没找到更好的`)}>${ori('dps')}已是最好</span>`:`<span class="vch g"${tipA(`试打了 ${R.n} 场，换上了每秒伤害最高的一套`)}>${ori('dps')}▲${pct(R.gain)}</span><button class="chip" data-ao="undo"${tipA('换回刚才那一套')}>${ori('undo')}撤回</button>`;
 return `<span class="aor"><button class="chip aog" data-ao="go"${tipA(`在学会的招里找每秒伤害最高的一套，每招占几位、基础战法一起换上\n灵力、战意、命中、元素链、破绽都照真打算，只看伤害，不管扛不扛得住\n打的是${DPTIP}\n换了装备要再排一次，换上后可以撤回`)}>${ori('auto')}自动排招</button>${res}</span>`}
