/* ===================== 每秒伤害推算（v0.171.0） =====================
   拿现在的顺序，在一份复制的存档上真打几场（用的就是战斗那一套 combat，不另写公式），记下每一招打出多少。
   打的是木桩（dpPile），不看眼前是哪只妖兽（C 2026-12-27 定）；v0.210 起和九路对档用的替身一个规矩：会还手，没有首领的本事，不分五行；它气血锁住不死、你不会倒，灵兽、战傀、符箓不算在内。打完全部还原，不写日志、不出画面、不留收获。
   分几帧算完；顺序、装备、境界变了才重算。换了顺序会留着上一套，用来比增减和画旧曲线。 */
const DPN=6,DPT=60;let DPC={k:'',r:null},DPJ=null,DPERR=null,ORDOLD=null;
/* 推算照谁打：首领那套看首领，平时那套看普通妖兽；正打着的、刚选中的优先 */
const dpFoe=()=>{const f=ordFoe(),b=S.osc==='b';if(f&&osWant(f)===(b?'b':'w'))return f;if(b)return MONM[MAPS[cMap()].boss];const l=S.os.b||S.osl==='b'?null:f,i=Math.min(MAPS.length-1,S.bt),p=foePick(MAPS[Math.min(cMap(),i)]);return l||(p&&!p.boss?p:MONM[MAPS[i].mons[0]])};
/* 木桩：不分五行，没有异能，不算首领。防御取本境界首领的，攻击和几秒出一次手是 bal.js 里写定的一组数，首领调凶调快时木桩不跟着变。斩妖研究、对首领对小妖的专门加成都不算 */
const DPM={};
function dpPile(){const b=Math.min(MAPS.length-1,S.bt);return DPM[b]||(DPM[b]={id:'_pile'+b,n:'木桩',sp:'',col:['#a88','#a88','#a88'],el:'',hp:1e15,atk:BAL.pile.a[b],def:MONM[MAPS[b].boss].def,spd:BAL.pile.s[b],pile:1,xp:0,gold:[0,0],drops:[]})}
const DPTIP='不分五行的木桩，会还手，没有首领的本事，防御和本境界首领一样，和正在打谁无关';
const dpGear=()=>[S.zyStrat,S.bt,SLOTS.map(s=>{const g=eqG(s);return g?[g.b,g.q,gMk(g)].join('.'):''}).join(),L('fa'),L('ti'),L('shen'),S.root.join('')+(S.gu||[]).join('')].join('|');
const dpSp=()=>S.spells.join()+'|'+spnL().join('')+'|'+S.bs,dpKey=()=>dpSp()+'#'+dpGear();
/* 在复制的存档上打一场：备好随机数和人，run(对手) 里怎么打自己定，打完把存档、战斗状态和换掉的函数全部还原 */
function dpBox(seed,run,m=dpFoe()){const hd=MONM[m.id],S0=S,B0=B,C0={...C},g0=gains,R0=Math.random,n0=FX.length,p0=PILLN,s0=GSRC,hp=m.hp,atk=m.atk,oG=ordGo,oF=lianFin,oL=log,oA=loseAt,oW=win,oE=eat,oP=pillOutRetreat;let a=seed|0;
 try{MONM[m.id]=m;/* 木桩只在推算时放进妖兽表 */S=JSON.parse(JSON.stringify(S0));gains={items:{},xp:{},gold:0};log=()=>{};loseAt=()=>{};pillOutRetreat=()=>false;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  S.shm=S.shm||{};S.bsm=S.bsm||{};S.dgRun=null;S.osn=1;S.act={sk:'combat',id:m.id};return run(m)}
 catch(e){DPERR=e;return null}
 finally{S=S0;for(const k in C)delete C[k];Object.assign(C,C0);gains=g0;Math.random=R0;log=oL;loseAt=oA;win=oW;eat=oE;pillOutRetreat=oP;ordGo=oG;lianFin=oF;PILLN=p0;GSRC=s0;m.hp=hp;m.atk=atk;if(hd)MONM[m.id]=hd;else delete MONM[m.id];FX.length=Math.min(FX.length,n0);WUEXTRA=0;HITSP=null;HITCAT='';HITMEN='';if(B!==B0)recalc()}}
/* 满气血满灵力，正打着的那场留下的护盾、剑意清掉，等对手出场 */
const dpIn=()=>{resetC();C.sh=C.fsh=C.jy=0;C.carry=null;C.resp=0;S.hp=maxHp();S.mp=maxMp();for(let i=0;i<40&&!C.mon;i++)combat(.05);return !!C.mon};
/* 打 T 秒伤害：返回每个招位、收尾、余下（灼烧中毒等）各打出多少 */
/* pre：开打前改复制存档上的顺序、战法（自动排招用）；dt 每步多少秒 */
/* tar：不打平常的木桩，打给的这个（满配照首领挑时，把木桩当首领） */
function dpFight(seed,T=DPT,pre,dt=.1,tar){return dpBox(seed,m=>{if(pre)pre();const oG=ordGo,oF=lianFin,by={},cs={},sum=()=>{let t=0;for(const k in C.fd)t+=C.fd[k];return t};
  S.beasts=[];S.pups=[];S.fuA=S.fuD=null;m.hp=1e15;if(!dpIn())return null;
  const M0={...S.shm},M1={...S.bsm};let fin=0;/* 专属妖宝的另算一份，不记在招位上：自己打出的，和并进招式里的（zxFd 拆出来的） */const zs=()=>Object.values(ZXN).reduce((a,k)=>a+(C.fd[k]||0),0);
  ordGo=x=>{const l=ordOn(),e=l.length?l[C.oi%l.length]:null,b=sum(),f=fin,z=zs(),t=oG(x),k=C.pad||!e?'pad':e.i,q=zs()-z,v=sum()-b-(fin-f)-q;by[k]=(by[k]||0)+v;(cs[k]=cs[k]||[]).push([v,fin-f,q]);return t};lianFin=x=>{const b=sum();oF(x);fin+=sum()-b};
  for(let t=0;t<T;t+=dt){S.hp=maxHp();C.mhp=m.hp*.99;C.msh=0;C.pfz=0;Object.assign(S.shm,M0);Object.assign(S.bsm,M1);combat(dt)}
  const d=sum();by.fin=fin;by.zx=zs();let s=0;for(const k in by)s+=by[k];by.dot=Math.max(0,d-s);return {d:d/T,cs,zk:Object.fromEntries(Object.entries(ZXN).filter(([,n])=>C.fd[n]).map(([k,n])=>[k,C.fd[n]/T])),by:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,v/T]))}},tar||dpPile())}
/* 现在这套的结果；没算好先返回上一份同类的，算好自动重画 */
function ordDpsNow(){const k=dpKey();if(DPC.k===k)return DPC.r;if(!DPJ||DPJ.k!==k){DPJ={k,os:S.osc,n:0,d:0,by:{},cs:{},zk:{}};setTimeout(dpStep,30,DPJ)}return null}
function dpStep(J){if(DPJ===J)ordWith(J.os,()=>dpStep0(J))}
function dpStep0(J){if(dpKey()!==J.k){DPJ=null;force=dirty=true;return}const r=dpFight(J.n*7919+17);J.n++;if(r){J.d+=r.d;for(const k in r.by)J.by[k]=(J.by[k]||0)+r.by[k];for(const k in r.zk)J.zk[k]=(J.zk[k]||0)+r.zk[k]/DPN;for(const k in r.cs)r.cs[k].forEach(([v,f,x],i)=>{const q=(J.cs[k]=J.cs[k]||[])[i]||(J.cs[k][i]=[0,0,0,0]);q[0]+=v;q[1]+=f;q[2]++;q[3]+=x})}
 if(J.n<DPN){setTimeout(dpStep,16,J);return}DPJ=null;for(const k in J.by)J.by[k]/=DPN;DPC={k:J.k,r:{d:J.d/DPN||1,by:J.by,cs:J.cs,zk:J.zk}};force=dirty=true}
/* 换顺序：记下换之前的样子。换了装备境界就不比了 */
function dpMark(){const g=dpGear();ORDOLD={g,os:S.osc,sp:dpSp(),d:DPC.k===dpKey()?DPC.r&&DPC.r.d:ORDOLD&&ORDOLD.g===g?ORDOLD.d:null,sim:ordSim(),hp:HPC.k===hpKey()?HPC.r:null}}
const dpOld=()=>ORDOLD&&ORDOLD.os===S.osc&&ORDOLD.g===dpGear()&&ORDOLD.sp!==dpSp()?ORDOLD:null;
function ordDpsChip(){const D=ordDpsNow(),o=dpOld(),x=D&&o&&o.d?D.d/o.d-1:0,show=Math.abs(x)>=.01,nm=k=>k==='pad'?`战法「${curBs().n}」`:k==='fin'?'五行圆转':k==='dot'?'灼烧、中毒':k==='zx'?zxNm():ordName(S.spells[k]);
 const g={};if(D)for(const k in D.by){const n=nm(k);g[n]=(g[n]||0)+D.by[k]}
 const ls=Object.entries(g).filter(e=>e[1]/((D||{}).d||1)>.002).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`${n} ${pct(v/D.d)}`).join('\n');
 return `<span class="ors odps"${tipA(`照这个顺序打木桩 ${DPT} 秒，平均每秒打出多少\n${DPTIP}\n自己的招都算，帮手和符箓不算`+(ls?`\n\n每招占比\n${ls}`:'')+(show?`\n\n换顺序前是 ${fmt(Math.round(o.d))}`:''))}>${ori('dps')}<small>每秒伤害</small><b>${D?fmt(Math.round(D.d)):'推算中'}</b>${show?`<i class="odl ${x>0?'up':'dn'}">${x>0?'▲':'▼'}${pct(Math.abs(x))}</i>`:''}</span>`}
/* ---------- 伤害图 ----------
   和蓝量图、战意图同一条时间轴、同一串出手（ordSim）：每次出手一根柱，高是这一下平均打出多少。
   柱高取推算里这一格第几次出手的平均值，所以链接长了、状态叠起来了会看到柱子变高。金色一截是五行圆转，紫色一截是妖宝跟着这一下多打的。 */
const DMK={fa:['法术','fa'],wu:['武技','wu'],pad:['战法','bs'],fin:['五行圆转','ring'],dot:['灼烧中毒','dot'],zx:['妖宝','zx']},zxOn=()=>zxWorn()[0],zxNm=()=>zxWorn().map(k=>GEAR[ZXG[k]].n).join('、')||'妖宝',
 /* 戴着的妖宝各占多少；只加快出手、省消耗的没有伤害可算，说一声 */
 zxDmTip=D=>zxWorn().map(k=>GEAR[ZXG[k]].n+(ZXFAST[k]?`：${ZXFAST[k]}，多打的都算在招式里，不单独算伤害`:`：占全部伤害 ${pct((D.zk[k]||0)/D.d)}${zxIn(k)?'，是它让招式多打的那份':''}`)).join('\n');
function ordDmg(R,last){const D=ordDpsNow(),{o,T}=R,X=t=>(Math.min(T,t)/T*100).toFixed(2),K={},n={},pl=ordPlan(),kd=k=>k==='pad'||k==='fin'||k==='dot'||k==='zx'?k:(pl.find(e=>e.i===+k)||{}).k||'pad';
 let L=[],mx=1;if(D){for(const k in D.by){const z=kd(k);K[z]=(K[z]||0)+D.by[k]/D.d}
  L=o.map(c=>{const k=c.p?'pad':c.i,j=n[k]=(n[k]||0)+1,q=(D.cs[k]||[]).filter(Boolean),z=q[Math.min(j,q.length)-1];return z?[z[0]/z[2],z[1]/z[2],z[3]/z[2]]:[0,0,0]});mx=Math.max(1,...L.map(v=>v[0]+v[1]+v[2]))}
 const top=L.reduce((a,v,i)=>v[0]+v[2]>L[a][0]+L[a][2]?i:a,0),zw=zxWorn(),chip=!D?'':Object.keys(DMK).filter(z=>K[z]>.002||z==='zx'&&zw.length).map(z=>`<span class="ors dmk m-${z}"${tipA(`${z==='zx'?zxDmTip(D):`${DMK[z][0]}占全部伤害 ${pct(K[z])}`}${z==='zx'?zw.every(k=>ZXFAST[k])?'':'\n柱子里同色的那截就是它'+(zw.every(k=>zxIn(k)||ZXFAST[k])?'':'，隔一会儿自己打的不在柱子里'):z==='dot'?'\n每秒跳一次，不在柱子里':z==='pad'?'\n灵力或战意不够时打的基础战法':''}`)}><i class="dsw">${z==='dot'?fxIc('burn'):z==='zx'?gArtIc(ZXG[zxOn()]||'yb_huzhu'):ori(DMK[z][1])}</i><small>${DMK[z][0]}</small><b>${z==='zx'&&zw.every(k=>ZXFAST[k])?'—':Math.round((K[z]||0)*100)+'%'}</b></span>`).join('');
 return sgNote('dm')+`<div class="omp k-dm${sgAt('dm')?' sgh':''}${last?'':' nx'}"><div class="orss"><b class="omt"${tipA(`照现在的顺序推算：${T} 秒里每次出手打出多少，暴击和没打中都算进平均\n柱子越高这一下越痛，越宽出手越慢\n打的是${DPTIP}`)}>${ori('dps')}伤害图</b>${D?chip:`<span class="ors"${tipA('正在照这个顺序推算每一下打多少，马上就好')}>${ori('clk')}<small>推算中</small></span>`}</div>
<div class="omg"><i class="omy">${D?mx>=1e6?Math.round(mx/1e4)+" 万":fmt(Math.round(mx)):""}</i><i class="omy z">0</i><div class="omc" role="img" aria-label="${T} 秒每次出手的伤害${D&&L.length?`，最高的一下是第 ${n2(o[top].t)} 秒的 ${o[top].n}`:''}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="omr" d="M0 50H100M25 0V100M50 0V100M75 0V100"/></svg>${L.map((v,i)=>{const c=o[i],z=c.p?'pad':kd(c.i);return `<i class="omb dmb m-${z}" style="left:${X(c.t)}%;width:${(X(c.t+c.d)-X(c.t)).toFixed(2)}%"${tipA(`第 ${n2(c.t)} 秒 · ${c.n}${c.p?`（${c.p==='mp'?'灵力':'战意'}不够放「${c.w}」）`:''}\n伤害 ${fmt(Math.round(v[0]))}${v[1]>mx*.005?`\n五行圆转 ${fmt(Math.round(v[1]))}`:''}${v[2]>mx*.005?`\n妖宝 ${fmt(Math.round(v[2]))}`:''}`)}>${v[1]>mx*.005?`<u class="m-fin" style="height:${(v[1]/mx*100).toFixed(1)}%"></u>`:''}${v[2]>mx*.005?`<u class="m-zx" style="height:${(v[2]/mx*100).toFixed(1)}%"></u>`:''}<u style="height:${(v[0]/mx*100).toFixed(1)}%"></u></i>`}).join('')}</div>${last?`<div class="omx">${[0,15,30,45,60].map(t=>`<i style="left:${t/T*100}%">${t}${t===60?' 秒':''}</i>`).join('')}</div>`:''}</div></div>`}
