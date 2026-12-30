/* ===================== 气血图（v0.179.0） =====================
   和伤害图、蓝量图、战意图同一条时间轴。在复制的存档上照现在的顺序真打几场（dpBox，用的就是战斗那一套 combat），记下气血怎么掉、怎么回。
   疗伤丹、护身符、灵兽、战傀都按现在带着的算，丹会真的吃完；气血、灵力从满开始，不算自动撤离。
   野外普通妖兽一只接一只打，打死一只照样调息；首领、妖王打赢就到头。
   几场里挑居中的一场画实线，淡色是几场里最高到最低的范围。 */
const HPN=6;let HPC={k:'',r:null},HPJ=null;
const hpLeft=(id,keep)=>{const n=id?Math.max(0,(S.bank[id]||0)-keep):0;return n>60?60:n>10?Math.floor(n/5)*5:n};/* 战斗中一直在吃，数量变一颗不必重算 */
const hpKey=()=>[dpKey(),dpFoe().id,Math.round(maxHp()),Math.round(aDef()),redT().toFixed(3),S.food,hpLeft(S.food,potC().hk),potC().hp,S.fuD,hpLeft(S.fuD,0),S.fuA,hpLeft(S.fuA,0),S.beasts.filter(b=>b.role==='fight').map(b=>[b.u,b.lv,b.tier].join('.')).join(),S.pups.filter(p=>p.fight).map(p=>p.u).join(),(S.zc||[]).map(z=>z.id).join()].join('|');
/* 打一场：p 气血折线 [秒,气血]，ev 服丹 [秒,几颗]，low 最低，end 倒下或打赢的时刻，left 对手还剩几成
   自动排招照首领排时也用它：m 打哪只，pre 开打前改复制存档上的顺序、战法，dt 每步多少秒 */
function hpFight(seed,T=MPT,{m:foe,pre,dt=.1}={}){return dpBox(seed,m=>{if(pre)pre();const oE=eat,wild=wildMon(m),p=[],ev=[],put=v=>{const l=p[p.length-1];if(!l||l[1]!==v)p.push([t,v])};let t=0,low=1/0,dead=0,won=0,hurt=0,lf=0,kn=0;
 S.retreat=0;S.beasts.forEach(b=>{b.inj=0;b.hp=bMaxHp(b)});if(!dpIn())return null;
 loseAt=()=>{dead=1;lf=clamp(C.mhp/m.hp,0,1)/* 倒下后这一场就清掉了，先记下它还剩几成 */};win=x=>{if(!wild){won=1;return}kn++;S.hp=Math.min(maxHp(),S.hp+maxHp()*TIAOXI);if(r5('木')||r5('掌'))C.carry={p:r5('木')?Math.floor((C.poison||0)/2):0,z:r5('掌')?Math.floor(wsOf('掌')/2):0};C.mon=null;C.resp=1.2;C.gx=1};
 eat=()=>{const n=S.bank[S.food]||0,h=S.hp;low=Math.min(low,h);put(h);oE();const k=n-(S.bank[S.food]||0);if(k>0){ev.push([t,k]);put(S.hp)}};
 const mx=maxHp();put(S.hp);
 while(t<T&&!dead&&!won){t+=dt;const k=C.taken;combat(dt);hurt+=C.taken<k?C.taken:C.taken-k;if(!dead){low=Math.min(low,S.hp);put(S.hp)}}
 if(dead){low=0;put(0)}t=Math.min(T,t);return {p,ev,low:Math.max(0,low),mx,dead,won,end:t,hurt:hurt/t,pill:ev.reduce((a,e)=>a+e[1],0),left:won?0:dead?lf:C.mon?clamp(C.mhp/m.hp,0,1):0,/* 连着打：一共打掉几只的气血 */kn:kn+(dead?1-lf:C.mon?1-clamp(C.mhp/m.hp,0,1):0)}},foe)}
/* 某一刻的气血；倒下或打赢以后没有 */
const hpAt=(r,t)=>{if(t>r.end+1e-6)return null;let v=r.p[0][1];for(const q of r.p){if(q[0]>t+1e-6)break;v=q[1]}return v};
/* 两刻之间的最高最低，服丹前那一下也算 */
const hpRng=(r,a,b)=>{const v=r.p.filter(q=>q[0]>=a-1e-6&&q[0]<=b+1e-6).map(q=>q[1]),x=hpAt(r,Math.min(a,r.end));return [Math.min(x,...v),Math.max(x,...v)]};
function ordHpNow(){const k=hpKey();if(HPC.k===k)return HPC.r;if(!HPJ||HPJ.k!==k){HPJ={k,os:S.osc,n:0,L:[]};setTimeout(hpStep,60,HPJ)}return null}
function hpStep(J){if(HPJ===J)ordWith(J.os,()=>hpStep0(J))}
function hpStep0(J){if(hpKey()!==J.k){HPJ=null;force=dirty=true;return}const r=hpFight(J.n*6151+29);J.n++;if(r)J.L.push(r);if(J.n<HPN){setTimeout(hpStep,16,J);return}
 HPJ=null;HPC={k:J.k,r:J.L.length?hpSum(J.L):null};force=dirty=true}
/* 几场合起来：居中的一场（倒得越早越靠前，其次看最低剩多少），和每秒的上下范围 */
function hpSum(L){const s=[...L].sort((a,b)=>b.dead-a.dead||(a.dead?a.end-b.end:a.low-b.low)),av=k=>L.reduce((a,r)=>a+r[k],0)/L.length,band=[];
 for(let t=0;t<=MPT;t+=.5){const v=L.filter(r=>r.end>=t).map(r=>hpRng(r,t-.5,t));if(v.length*2<L.length)break;band.push([t,Math.min(...v.map(x=>x[0])),Math.max(...v.map(x=>x[1]))])}
 return {r:s[Math.floor(L.length/2)],n:L.length,mx:L[0].mx,band,low:Math.min(...L.map(r=>r.low)),dead:L.filter(r=>r.dead),won:L.filter(r=>r.won),hurt:av('hurt'),pill:av('pill'),left:av('left')}}
function ordHp(R,last,old){const D=ordHpNow(),{o,T}=R,m=dpFoe(),X=t=>(Math.min(T,t)/T*100).toFixed(2),mx=D?D.mx:maxHp(),Y=v=>((1-clamp(v/mx,0,1))*100).toFixed(2),one=!wildMon(m),ln=potC().hp,f=S.food&&ITEMS[S.food],
 K=(ic,t,v,tip,cls='')=>`<span class="ors ${cls}"${tipA(tip)}>${ic}<small>${t}</small><b>${v}</b></span>`,avg=(L,k)=>L.reduce((a,r)=>a+r[k],0)/L.length,step=r=>r.p.flatMap(([t,v],i)=>i?[[t,r.p[i-1][1]],[t,v]]:[[t,v]]).concat([[r.end,r.p[r.p.length-1][1]]]).map(([t,v])=>X(t)+','+Y(v*mx/r.mx)).join(' ');
 let chip=`<span class="ors"${tipA('正在照这个顺序打几场看气血，马上就好')}>${ori('clk')}<small>推算中</small></span>`,g='',cells='',mk='';
 if(D){const r=D.r,L=step(r);
  chip=K(`<i class="hpf">${sprite(m)}</i>`,'对手',m.n,one?`打赢就到头，${T} 秒没打完也停`:`一只接一只连打 ${T} 秒，打死一只调息回一点`)
   +(D.dead.length?K(LSICO('#ff9a8a'),'会倒下',`${D.dead.length} / ${D.n} 场`,`打 ${D.n} 场有 ${D.dead.length} 场倒下，平均撑 ${n2(avg(D.dead,'end'))} 秒\n提高气血、防御、减伤，或多带疗伤丹`,'warn'):K(asi('hp'),'最低剩',pct(D.low/D.mx),`打 ${D.n} 场，气血最低的时候还剩 ${fmt(Math.round(D.low))}${D.low<D.mx*.15?'\n很险，多带点气血、防御或好一点的丹':''}`,D.low<D.mx*.15?'warn':''))
   +(one?D.won.length?K(asi('bossDmg'),'打赢',`${n2(avg(D.won,'end'))} 秒`,`打 ${D.n} 场赢 ${D.won.length} 场，平均用时`):D.dead.length<D.n?K(asi('bossDmg'),'对手还剩',pct(D.left),`${T} 秒没打完，对手平均还剩这么多气血`):'':'')
   +K(asi('dmg'),'每秒掉血',fmt(Math.round(D.hurt)),'平均每秒挨掉的气血，护盾挡下的和帮手替你挨的不算')
   +(f?K(icon(f.ic,f.c),'服丹',`${n2(D.pill)} 颗`,`${f.n}：气血低于 ${ln}% 自动服，打 ${D.n} 场平均吃这么多\n图上的虚线就是吃丹线，小圆点是服丹的时候`):K(ori('pad'),'疗伤丹','没带','没带疗伤丹，气血只靠招式、装备和调息回','warn'));
  g=`<polygon class="hpb" points="${D.band.map(b=>X(b[0])+','+Y(b[2])).join(' ')} ${[...D.band].reverse().map(b=>X(b[0])+','+Y(b[1])).join(' ')}"/>${f?`<path class="hpl" d="M0 ${100-ln}H100"/>`:''}${old?`<polyline class="old" points="${step(old.r)}"/>`:''}<polyline points="${L}"/>`;
  mk=r.ev.map(e=>`<i class="hpd" style="left:${X(e[0])}%"></i>`).join('')+(r.dead?`<i class="hpx" style="left:${X(r.end)}%">${LSICO('#ff7a6a')}</i>`:'');
  cells=o.map(c=>{const e=Math.min(T,c.t+c.d),a=hpAt(r,c.t),b=hpAt(r,Math.min(e,r.end)),lo=a==null?0:hpRng(r,c.t,Math.min(e,r.end))[0],n=r.ev.filter(z=>z[0]>c.t&&z[0]<=e).reduce((s,z)=>s+z[1],0);
   return `<i class="omb" style="left:${X(c.t)}%;width:${(X(e)-X(c.t)).toFixed(2)}%"${tipA(`第 ${n2(c.t)} 秒 · ${a==null?(r.dead?'已经倒下':'已经打赢'):`气血 ${fmt(Math.round(a))}${Math.round(a)!==Math.round(b)?` → ${fmt(Math.round(b))}`:''}（${pct(b/mx)}）${lo<Math.min(a,b)-1&&!r.dead?`\n中间最低 ${fmt(Math.round(lo))}`:''}${n?`\n服丹 ${n} 颗`:''}${r.dead&&r.end<=e?'\n倒下':''}`}`)}></i>`}).join('')}
 return sgNote('hp')+`<div class="omp k-hp${sgAt('hp')?' sgh':''}${last?'':' nx'}"><div class="orss"><b class="omt"${tipA(`照现在的顺序和带着的东西打${m.n} ${T} 秒：气血怎么掉、怎么回\n疗伤丹、护身符、帮手都算在内，不算自动撤离\n实线是居中的一场，淡色是 ${HPN} 场里最高到最低的范围${old?'\n虚线是换顺序之前的':''}`)}>${asi('hp')}气血图</b>${chip}</div>
<div class="omg"><i class="omy">${fmt(mx)}</i><i class="omy z">0</i><div class="omc" role="img" aria-label="${T} 秒气血曲线${D?D.dead.length?`，${D.n} 场里倒下 ${D.dead.length} 场`:`，最低剩 ${pct(D.low/D.mx)}`:''}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="omr" d="M0 50H100M25 0V100M50 0V100M75 0V100"/>${g}</svg>${mk}${cells}</div>${last?`<div class="omx">${[0,15,30,45,60].map(t=>`<i style="left:${t/T*100}%">${t}${t===60?' 秒':''}</i>`).join('')}</div>`:''}</div></div>`}
