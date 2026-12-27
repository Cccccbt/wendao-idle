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
   分帧算，不卡界面；算到一半换了装备、境界就作废。 */
const AO={beam:8,near:40,rounds:9,dry:3,keep:3,last:12,top:6,fin:32,fin2:60,fin3:150,dt:.2,win:1.005};
/* AOJ 正在算的；AOR 上次的结果 {k 换上后的顺序, gain, old 换之前的} */
let AOJ=null,AOR=null;
const aoKey=c=>c.b+'|'+c.l.map((id,i)=>id+'*'+c.s[i]).join();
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
/* 每打完一场交回一次 {n 打了几场, p 进度}；最后返回 {l 顺序, s 每招占几位, b 战法, d 每秒伤害, cur 现在的, same 不用换, n} */
function* aoSearch(seed0=1){
 let a=seed0*7919|0,n=0,p=0;const M=new Map(),rnd=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},pick=l=>l[Math.floor(rnd()*l.length)],by=(x,y)=>y.d-x.d;
 const fight=(c,s,dt)=>{n++;const r=dpFight(s,DPT,()=>{S.spells=[...c.l];S.spn=[...c.s];S.bs=c.b;recalc()},dt);return r?r.d:0};
 /* 打满 k 场取平均；每套用同一批随机数，比起来才公平 */
 const run=function*(c,k){while(c.v.length<k){c.v.push(fight(c,c.v.length*7919+17,AO.dt));c.d=c.v.reduce((x,y)=>x+y,0)/c.v.length;yield {n,p}}};
 const G1={},best=l=>i=>i.reduce((a,j)=>(G1[l[j]]||0)>(G1[l[a]]||0)?j:a,i[0]);/* 单打最强的那招 */
 const mk=(l,b,s,raw)=>{if(!aoFit(l))return null;if(!raw)s=aoFill(l,s||[],s&&rnd()<.5?pick:best(l),s&&rnd()<.3?pick(['fa','wu']):'');const c={l:[...l],s:[...s],b,v:[],d:0},k=aoKey(c);if(M.has(k))return null;M.set(k,c);return c};
 const race=function*(L,keep,ks=[2,4,8]){let A=L;for(const k of ks){if(k>ks[0])A=[...A].sort(by).slice(0,Math.max(keep,Math.ceil(A.length/3)));for(const c of A)yield* run(c,k)}return [...A].sort(by).slice(0,keep)};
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
 /* 五行里只留一两系打伤害，其余的系用辅助招接环，空位都并给打伤害的 */if(aux.length){const e=SHO.filter(x=>G[x]||aux.some(i=>SPLM[i].el===x)),h=e.filter(x=>G[x]);for(const x of h)for(const y of h){if(h.indexOf(y)<h.indexOf(x))continue;const l=e.map(z=>z===x||z===y?one(z):aux.find(i=>SPLM[i].el===z)).filter(Boolean);if(l.length>2)put(l)}}
 let T=yield* race(L,AO.beam);
 /* 3 就近改 */
 for(let r=0,dry=0;r<AO.rounds&&dry<AO.dry;r++){p=.3+.55*(1-Math.pow(.75,r));const N=[];for(let g=0;g<AO.near*12&&N.length<AO.near;g++){const c=T[Math.floor(rnd()*rnd()*T.length)],l=[...c.l],s=[...c.s],m=l.length,q=rnd(),i=Math.floor(rnd()*m);let b=c.b;
   const cut=k=>{/* 加一招时没空位了，从同侧占得最多的那招匀出一位 */if(ordFreeIn(l,s)[k]>0)return;let z=-1;const w=ordPlan(l,s);w.forEach((e,j)=>{if((e.k===k?e.n-(e.c||0)>1:e.c>0)&&(z<0||s[j]>s[z]))z=j});if(z>=0)s[z]--},sd=aoK;
   if(q<.3||!m){const x=any(),j=Math.floor(rnd()*(m+1));if(!x)continue;cut(sd(x));l.splice(j,0,x);s.splice(j,0,1)}else if(q<.54)l[i]=any();else if(q<.65){l.splice(i,1);s.splice(i,1)}else if(q<.78){const j=Math.floor(rnd()*m);[l[i],l[j]]=[l[j],l[i]];if(rnd()<.5)[s[i],s[j]]=[s[j],s[i]]}else if(q<.86){cut(sd(l[i]));l.splice(i,0,l[i]);s.splice(i,0,1)}else if(q<.91){/* 把一位挪给同侧另一招 */const j=l.findIndex((x,j)=>j!==i&&sd(x)===sd(l[i])&&s[j]>1);if(j<0)continue;s[j]--;s[i]++}else if(q<.95){/* 从对面那招匀两位过来算一位，或反过来还回去 */const j=l.findIndex((x,j)=>sd(x)!==sd(l[i])&&s[j]>2);if(j<0)continue;s[j]-=2;s[i]++}else b=pick(bsl);
   const y=mk(l,b,s);if(y)N.push(y)}
  if(!N.length)break;const o=T[0].d,W=yield* race(N,4);T=[...T,...W].sort(by).slice(0,AO.beam);for(const c of T)yield* run(c,Math.min(12,6+r));T.sort(by);dry=T[0].d>o*1.004?0:dry+1}
 const old=(l,b,s)=>mk(l,b,s,1)||M.get(aoKey({l,b,s})),/* 拿掉一招、把它的位给最大的那招；或者多出来的位整个换一招拿着 */alt=c=>{const N=[],x=c.s.reduce((z,n,i)=>n>c.s[z]?i:z,0);if(c.s[x]>1)c.l.forEach((id,i)=>{if(i===x||aoK(id)!==aoK(c.l[x]))return;const no=l=>l.filter((_,j)=>j!==i);N.push(old(no(c.l),c.b,no(c.s.map((n,j)=>j===x?n+c.s[i]:n))));if(hbOk(id)){const s=[...c.s];s[i]+=s[x]-1;s[x]=1;N.push(old([...c.l],c.b,s))}});return N};
 /* 最好的两套把每种基础战法、相邻两招的先后都试一遍 */
 {const N=[];/* 前面只打一两场就淘汰的也重新比 */for(const c of T.slice(0,2)){for(const b of bsl)N.push(old(c.l,b,c.s));for(let i=0;i+1<c.l.length;i++){const l=[...c.l],s=[...c.s];[l[i],l[i+1]]=[l[i+1],l[i]];[s[i],s[i+1]]=[s[i+1],s[i]];N.push(old(l,c.b,s))}
   /* 辅助招换成别的辅助招；武技两门以上时，没排上的那几门各添一招最强的 */for(const c of T.slice(0,2))c.l.forEach((id,i)=>{if(SPLM[id].aux)for(const x of aux)if(!c.l.includes(x)){const l=[...c.l];l[i]=x;N.push(old(l,c.b,c.s))}});
   for(const c of T.slice(0,2)){const W=MENS.filter(x=>G[x]),h=c.l.filter(x=>aoK(x)==='wu').map(aoP);if(new Set(h).size>1)for(const m of W)if(!h.includes(m)){const x=c.s.reduce((z,n,i)=>aoK(c.l[i])==='wu'&&(z<0||n>c.s[z])?i:z,-1);if(c.s[x]>1){const s=[...c.s];s[x]--;N.push(old([...c.l,one(m)],c.b,[...s,1]))}}}
   for(const c of T.slice(0,2))N.push(...alt(c));
   /* 同一招并成一招大的，再把起手的那招轮着换 */const u=[...new Set(c.l)];if(u.length<5){const s=u.map(x=>c.l.reduce((a,y,i)=>a+(y===x?c.s[i]:0),0));for(let i=0;i<u.length;i++)N.push(old([...u.slice(i),...u.slice(0,i)],c.b,[...s.slice(i),...s.slice(0,i)]))}}const A=[...new Set(N)].filter(c=>c&&!T.includes(c));if(A.length)T=[...T,...(yield* race(A,6,[4,10]))];for(const c of T)yield* run(c,12);T.sort(by)}
 /* 4 换一批随机数复核 */
 const F=T.slice(0,AO.last);for(const b of bsl){/* 战法出手慢的在粗步长里会被低估，细步长再比一次 */const c=mk(T[0].l,b,T[0].s,1)||M.get(aoKey({l:T[0].l,b,s:T[0].s}));if(c&&!F.includes(c))F.push(c)}if(!F.includes(cur))F.push(cur);const N0=(F.length+6)*AO.fin+AO.top*AO.fin2+2*AO.fin3;let z=0;for(const c of F)c.t=0;
 const more=function*(c,k0,k){for(let j=0;j<k;j++){c.t+=fight(c,(k0+j)*104729+500009,.1);z++;p=Math.min(1,.88+.12*z/N0);yield {n,p}}c.f=c.t/(k0+k)};
 for(const c of F)yield* more(c,0,AO.fin);F.sort((x,y)=>y.f-x.f);/* 前面那批随机数可能偏爱某一招，用新的这批再试一次拿掉、换位 */for(const c of [...new Set(F.slice(0,2).flatMap(alt))])if(c&&!F.includes(c)){c.t=0;yield* more(c,0,AO.fin);F.push(c)}F.sort((x,y)=>y.f-x.f);const F2=F.slice(0,AO.top);if(!F2.includes(cur))F2.length>=AO.top?F2[AO.top-1]=cur:F2.push(cur);for(const c of F2)yield* more(c,AO.fin,AO.fin2);F2.sort((x,y)=>y.f-x.f);if(F2[1]&&F2[0].f<F2[1].f*1.05&&F2[0]!==cur&&F2[1]!==cur)for(const c of F2.slice(0,2))yield* more(c,AO.fin+AO.fin2,AO.fin3);/* 头两名差得不多才再打 */
 F2.sort((x,y)=>y.f-x.f||x.l.length-y.l.length);const w=F2[0].f>cur.f*AO.win?F2[0]:cur;return {l:w.l,s:w.s,b:w.b,d:w.f,cur:cur.f,same:w===cur,n}}
/* 一口气算完（测试和量数用） */
function aoRun(seed){const g=aoSearch(seed);let r;do r=g.next();while(!r.done);return r.value}

/* ---------- 按钮、分帧、撤回 ---------- */
const aoSig=()=>dpKey()+'|'+S.spl.length;
function aoStep(J){if(AOJ!==J)return;if(J.k!==aoSig()){AOJ=null;AOR={bad:1};force=dirty=true;return}
 const t=performance.now();let r;do r=J.g.next();while(!r.done&&performance.now()-t<22);
 if(!r.done){J.p=Math.max(J.p,r.value.p);J.n=r.value.n;document.querySelectorAll('.aob i').forEach(e=>e.style.width=(J.p*100).toFixed(1)+'%');setTimeout(aoStep,10,J);return}
 AOJ=null;aoPut(r.value);force=dirty=true}
/* 换上算好的那一套，记下原来的好撤回 */
function aoPut(v){const old={sp:[...S.spells],sn:[...spnL()],bs:S.bs};if(!v.same){ordMine();S.ocv=0;ordSet(v.l,v.b,v.s)}
 AOR={k:dpKey(),same:v.same,gain:v.cur?v.d/v.cur-1:0,n:v.n,old}}
function aoClick(k){if(k==='go'){if(AOJ)return;aoUpEnd();AOR=null;AOJ={k:aoSig(),g:aoSearch(),p:0,n:0};setTimeout(aoStep,30,AOJ)}
 else if(k==='stop')AOJ=null;
 else if(k==='undo'&&AOR&&AOR.old){const o=AOR.old;AOR=null;ordSet(o.sp,o.bs,o.sn)}force=dirty=true}
function aoBtn(){if(AOJ)return `<span class="aor"><button class="chip aog" data-ao="stop"${tipA('正在试排法，几秒就好，点一下停下\n战斗照常进行')}>${ori('auto')}排招中<span class="aob"><i style="width:${(AOJ.p*100).toFixed(1)}%"></i></span>${ori('out')}</button></span>`;
 const R=AOR&&(AOR.bad||AOR.k===dpKey())?AOR:null,res=!R?'':R.bad?`<span class="vch y"${tipA('算到一半换了装备、招式或境界，再点一次')}>${ori('off')}中途有变，没换</span>`:R.same?`<span class="vch g"${tipA(`试打了 ${R.n} 场，没找到更好的`)}>${ori('dps')}已是最好</span>`:`<span class="vch g"${tipA(`试打了 ${R.n} 场，换上了每秒伤害最高的一套`)}>${ori('dps')}▲${pct(R.gain)}</span><button class="chip" data-ao="undo"${tipA('换回刚才那一套')}>${ori('undo')}撤回</button>`;
 return `<span class="aor"><button class="chip aog" data-ao="go"${tipA(`在学会的招里找每秒伤害最高的一套，每招占几位、基础战法一起换上\n灵力、战意、命中、元素链、破绽都照真打算，只看伤害，不管扛不扛得住\n打的是${DPTIP}\n换了装备要再排一次，换上后可以撤回`)}>${ori('auto')}自动排招</button>${res}</span>`}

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
 const v=r.value;aoUpEnd();if(!v.same&&v.cur<v.d*AOUG){aoPut(v);S.aom={c:v.cur,d:v.d,o:AOR.old};
  /* 先前替他并空位的那一句已经不对了，拿掉 */const N=S.meta.migNote,h=document.querySelector('#aou');if(N)N.rows=N.rows.filter(r=>r[3]!=='hb');if(h&&N&&!$('#modal').hidden)modal(noteHtml(N));else log(`旧的出招顺序在新版里偏弱，已经替你重新排过：每秒伤害 ${fmt(Math.round(v.cur))} → ${fmt(Math.round(v.d))}。想换回去，到玉简页「存档保护」点「再看变更说明」，里面有「换回去」`,'good')}force=dirty=true}
function aouSync(){const e=document.getElementById('aou');if(e)e.innerHTML=aouHtml()}
/* 变更说明最上面那一块 */
function aouHtml(){if(AOU)return `<div class="aou">${ori('auto')}<span>正在看你的招有没有更好的排法</span><span class="aob"><i style="width:${(AOU.p*100).toFixed(1)}%"></i></span></div>`;
 const m=S.aom;if(!m)return '';const n=(ic,t,x,g)=>`<span class="aoun">${ori(ic)}<small>${t}</small><b>${fmt(Math.round(x))}</b>${g?`<i class="odl up">▲${pct(g-1)}</i>`:''}</span>`,
  out=[...new Set(m.o.sp)].filter(i=>SPLM[i]&&!S.spells.includes(i));
 return `<div class="aou"><b class="aouh">${ori('auto')}出招顺序已经替你重新排好</b>${n('dps','原来每秒',m.c)}${n('dps','现在每秒',m.d,m.d/m.c)}${out.length?`<span class="aoun aoup">${bfi('m')}<small>这次没摆上、暂时不涨熟练度：${out.map(ordName).join('、')}</small></span>`:''}<span class="aoub"><button class="btn sm" data-aou="undo"${tipA('换回重排之前的顺序，空招位仍旧并着；以后也不再替你换')}>${ori('undo')}换回去</button></span></div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-aou]');if(!b||!S.aom)return;const o=S.aom.o;delete S.aom;AOR=null;ordSet(o.sp,o.bs,o.sn);
 const h=document.getElementById('aou');if(h)h.innerHTML=`<div class="aou">${ori('undo')}<span>换回原来的顺序了。想再换，到斩妖页点「自动排招」</span></div>`;force=dirty=true});
