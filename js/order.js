/* 出招顺序界面（v0.169.0，规格 32A）
   ordPanel()：招式配置和招式页共用的一排招位。拖动换序；点一下选中，下面出左移、右移、再排一次、换招、拿掉。
   ordBar()：战斗里的一排招位，亮起的是下一招，填满就出手（smoothBars 逐帧推进）。
   规则（招位数、错位、轮到谁）都在 core.js「出招顺序」那一段，这里只管画和改 S.spells。 */
const ORI={
/* 出手用时：钟面 */clk:'<circle cx="12" cy="12.600" r="8.6" fill="#123038" stroke="#8fd8ea" stroke-width="1.9"/><path d="M12 7.800v5l3.400 2.100" fill="none" stroke="#ffd97a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.700 1.700h4.600" stroke="#8fd8ea" stroke-width="2.100" stroke-linecap="round"/>',
/* 一轮：首尾相接的箭头 */loop:'<path d="M5 13.500a7.200 7.200 0 0 1 12.600-6.200M19 10.500a7.200 7.200 0 0 1-12.600 6.200" fill="none" stroke="#8fe0b0" stroke-width="2.200" stroke-linecap="round"/><path d="M18.900 3.300v5h-5zM5.100 20.700v-5h5z" fill="#8fe0b0"/>',
/* 法位：灵珠 */fa:'<circle cx="12" cy="12" r="7.600" fill="#2c5f96" stroke="#9cd0ff" stroke-width="1.800"/><path d="M8.300 10.600c1-2.300 3-3.200 5-3" stroke="#e6f6ff" stroke-width="1.900" fill="none" stroke-linecap="round"/>',
/* 武位：拳 */wu:'<path d="M5 10.500c0-2 1.200-3 2.800-3 .500-1.200 2.900-1.200 3.500 0 .700-1 2.800-1 3.400.200 1.900-.600 3.800.500 3.800 2.700v4.300c0 3-2.200 5-6 5s-7.500-2-7.500-5.400z" fill="#c8703a" stroke="#ffc79a" stroke-width="1.600" stroke-linejoin="round"/><path d="M8.200 8v3.500M11.600 7.700v3.800M15 8v3.500" stroke="#ffc79a" stroke-width="1.400" stroke-linecap="round"/>',
/* 基础战法：一道起手剑光 */bs:'<path d="M4 20L17.500 4.500l2 .2.200 2L6 20.200z" fill="#f2e2b0" stroke="#a8843a" stroke-width="1.300" stroke-linejoin="round"/><path d="M4.800 14.300l5 5" stroke="#e8c56a" stroke-width="2.400" stroke-linecap="round"/>',
/* 错位：两格叠成一格 */x:'<rect x="3" y="4.500" width="11.500" height="11.500" rx="2.500" fill="#3a2c5c" stroke="#c9a8ff" stroke-width="1.700"/><rect x="9.500" y="9" width="11.500" height="11.500" rx="2.500" fill="#6a48a8" stroke="#e2d0ff" stroke-width="1.700"/>',
/* 排不下 */off:'<circle cx="12" cy="12" r="8.500" fill="#2a2224" stroke="#ff9a8a" stroke-width="1.900"/><path d="M6.300 17.700L17.700 6.300" stroke="#ff9a8a" stroke-width="2"/>',
/* 垫手 */pad:'<path d="M12 3l9.500 17h-19z" fill="#4a3412" stroke="#ffc65a" stroke-width="1.700" stroke-linejoin="round"/><path d="M12 9.500v5M12 17.200v.3" stroke="#ffe6a8" stroke-width="2.200" stroke-linecap="round"/>',
left:'<path d="M14.500 5.500L8 12l6.500 6.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
right:'<path d="M9.500 5.500L16 12l-6.500 6.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
copy:'<rect x="4" y="4" width="11" height="11" rx="2.200" fill="none" stroke="currentColor" stroke-width="1.900"/><rect x="9" y="9" width="11" height="11" rx="2.200" fill="var(--pan2)" stroke="currentColor" stroke-width="1.900"/><path d="M14.500 11.800v5.400M11.800 14.500h5.400" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',
swap:'<path d="M4 8.500h14M14 4.500l4.200 4-4.200 4M20 15.500H6M10 11.500l-4.200 4 4.200 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
out:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>',
plus:'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};
const ori=k=>`<svg class="ori" viewBox="0 0 24 24" aria-hidden="true">${ORI[k]}</svg>`;
const ORN={fa:'法位',wu:'武位',bs:'战法位'},ORK={fa:'法术',wu:'武技',bs:'基础战法'};
/* 出手用时统一写法：钟面加秒数 */
const spTm=s=>`${ori('clk')}${n2(s)} 秒`;
const ordName=id=>id===BSID?BSM[curBsId()].n:SPLM[id].n,ordTime=id=>id===BSID?bsIv(BSM[curBsId()]):spT(id),ordIc=id=>moveIcon(id===BSID?BSM[curBsId()]:SPLM[id]);
let ordSel=-1,ORPK=null;

const ordX=e=>e.k==='fa'?'错位：法位用完了，占两个武位放一招法术':'错位：武位用完了，占两个法位放一招武技';
const ordOffWhy=e=>e.k==='bs'?'基础战法只有一个招位，这一招不出手':`${ORN[e.k]}用完了，也没有两个空着的${ORN[e.k==='fa'?'wu':'fa']}可以错位，这一招不出手\n拿掉前面一招${ORK[e.k]}，它就补上`;
const ordTip=(e,n)=>{const id=e.id,b=id===BSID?BSM[curBsId()]:SPLM[id],c=e.k==='fa'?`灵力 ${n2(spPay(b))}`:e.k==='wu'?`战意 ${n2(zyPay(b))}`:bsCost(b)?`灵力 ${n2(bsCost(b))}`:'不耗灵力';return tipA(`${e.on?`第 ${n} 招 · `:''}${b.n}（${ORK[e.k]}）\n出手用时 ${n2(ordTime(id))} 秒 · ${c}${e.x?'\n'+ordX(e):''}${e.on?'':'\n'+ordOffWhy(e)}`)};
/* 三种招位各用了几个 */
function ordMeters(){const f=ordFree(),row=(k,cap,sk)=>{const u=cap-f[k],seg=sk&&cap<Math.min(6,2+S.bt)?LVCAP[cap-2]+1:0;return `<span class="orm o-${k}"${tipA(`${ORN[k]} ${u} / ${cap}\n${k==='bs'?'放一招基础战法，不排就不打':`放${ORK[k]}，跟着${SK[sk].n}长${seg?`：${SK[sk].n}到 ${seg} 级再多一个`:''}\n一类用完了，会拿另一类两个空位错位放一招`}`)}>${ori(k)}<b>${ORN[k]}</b>${vPips(u,cap)}<em>${u} / ${cap}</em></span>`};
 return `<div class="orms">${row('fa',faSlots(),'fa')}${row('wu',wuSlots(),'ti')}${row('bs',1)}</div>`}
function ordTiles(){let n=0;const pl=ordPlan(),f=ordFree(),
 t=pl.map(e=>{if(e.on)n++;return `<button class="ot o-${e.k}${e.x?' ox':''}${e.on?'':' off'}${ordSel===e.i?' osel':''}" data-oi="${e.i}" aria-label="${e.on?`第 ${n} 招 `:'没出手 '}${ordName(e.id)}" ${ordTip(e,n)}><i class="on">${e.on?n:ori('off')}</i>${e.x?`<i class="oxi">${ori('x')}</i>`:''}<span class="oic">${ordIc(e.id)}</span><b>${ordName(e.id)}</b><small>${spTm(ordTime(e.id))}</small></button>`}).join('');
 const emp=k=>Array.from({length:f[k]},()=>`<button class="ot emp o-${k}" data-onew="${k}" aria-label="空${ORN[k]}"${tipA(`空${ORN[k]}：点一下选一招${ORK[k]}\n空着不占时间，直接轮到下一招`)}><span class="oic">${ori('plus')}</span><b>${ORN[k]}</b><small>${ori(k)}空</small></button>`).join('');
 return `<div class="ots" id="ots">${t}${emp('fa')}${emp('wu')}${emp('bs')}</div>`}
/* 选中一招之后能做的事 */
function ordActs(){const e=ordPlan().find(x=>x.i===ordSel);if(!e)return `<p class="orh">${ori('swap')}拖动换先后，点一下可再排一次、换招或拿掉</p>`;
 const L=S.spells.length,w=ordCan(e.id),B=(a,ic,n,dis,tip)=>`<button class="chip" data-oact="${a}" ${dis?'disabled':''}${tipA(tip)}>${ori(ic)}${n}</button>`;
 return `<div class="ora"><b>${ordIc(e.id)}${ordName(e.id)}</b>${B('l','left','左移',ordSel<1)}${B('r','right','右移',ordSel>=L-1)}${e.id===BSID?'':B('dup','copy','再排一次',w&&w!=='x',w==='x'?ordX(e):w||'同一招可以排好几次；专精只按一招算')}${B('swap','swap','换招')}${B('out','out','拿掉')}</div>`}
/* 一轮下来：用时、耗灵、战意 */
function ordSum(){const l=ordOn();if(!l.length)return `<p class="orh warn">${ori('pad')}一招都没排，战斗里只会普通攻击</p>`;
 const o=ordStat(),b=mpBudget(),off=ordPlan().length-l.length,c=(ic,t,v,tip,cls='')=>`<span class="ors ${cls}"${tipA(tip)}>${ic}<small>${t}</small><b>${v}</b></span>`;
 return `<div class="orss">${c(ori('loop'),'一轮用时',`${n2(o.t)} 秒`,`${l.length} 招从左到右放完一遍要这么久，再从头来`)}${o.mp.length?c(asi('mp'),'每秒耗灵',n2(b.sp),`每一轮耗灵：\n${b.ls.map(([n,c])=>`${n} ${n2(c)}`).join('\n')}\n战斗中每秒回 ${n2(b.rg)}`)+c(asi('flow'),'放得出',mpCheng(b.out),'灵力见底以后，法术能放出的比例\n不够的时候打一次普通攻击垫着，顺序停在原处，攒够了再放',b.out<.995?'warn':''):''}${o.zy?c(asi('zy'),'一轮战意',n2(o.zy),'这一轮的武技总共要的战意\n战意靠基础战法打中、挨打和闪避积累；不够时也用普通攻击垫'):''}${off?c(ori('off'),'没出手',`${off} 招`,'招位不够，标灰的招留在顺序里但不出手','warn'):''}</div>`}
/* ---------- 蓝量图、战意图 ----------
   照当前顺序推算 T 秒：满灵开打；放不起就垫普通攻击、顺序停住，和 ordGo 同一套规则。
   战意从零攒（首领开场半满）：普通攻击和基础战法打中得一份，挨打 8、闪避 12。挨打、闪避和命中都按对着的那只妖兽取平均；没对着谁就只算自己出手的。
   腿法会改攒战意的快慢：倒地时按挨打算、五件腿铭还出手快三成；倒地后的抗性里失衡叠着，妖兽出手慢（同 wuStack、monRate）。
   返回每一次出手 {t 时刻,d 用时,a/b 灵力前后,za/zb 战意前后,n 名字,w 本该放的招,p 垫手原因,fl 满战意放的} */
const MPT=60;
const ordFoe=()=>{const l=(S.meta||{}).lastFoe;return keTgt()||(MONT[l]<=S.bt?MONM[l]:null)};/* 没在打就按上次打的那只；转世后境界还没到的不提 */
function ordSim(T=MPT){const l=ordOn(),mx=maxMp(),rg=mpRegen(true),zx=zyMax(),m=ordFoe(),ch=m?monCh(m):0,zr=m?(ch*8+(1-ch)*12)/m.spd:0,o=[],pb=padBs(),full=(S.zyStrat||'now')==='full';
 const zg=b=>{if(b.ty==='fa')return 0;const h=m?1-Math.pow(1-hitCh(m,false,''),b.hits||1):1;return h*(10+bodyIdx()*2)*b.iv/2.4*ORD.zyg*(b.zym||1)*(bsLv(b.id)>=6?1.25:1)};
 let t=0,mp=mx,zy=m&&m.boss?zx*.5:0,i=0,bur=false,dn=0,di=0,tf=0,sl=false;const bk=m&&m.boss?WUK.ccBoss:1,kd=(wk('down')+(B.downT||0)+mkv('腿','cap'))*bk,ki=WUK.downImm*(1-mkv('腿','rate'))+kd,fast=r5('腿')?1.3:1;
 while(t<T&&l.length&&o.length<400){const e=l[i%l.length],bs=e.k==='bs',b=bs?curBs():null,sp=bs?null:SPLM[e.id];
  if(sp&&sp.cc&&ccSealed(sp.cc,2)){if(l.every(x=>x.k!=='bs'&&SPLM[x.id].cc&&ccSealed(SPLM[x.id].cc,2)))break;i++;continue}
  const c=bs?bsCost(b):e.k==='fa'?spPay(sp):0,z=e.k==='wu'?zyPay(sp):0;let p='';
  if(mp<c)p='mp';else if(e.k==='wu'){if(full&&!bur){if(zy>=zx)bur=true;else p='zy'}if(!p&&zy<z){bur=false;p='zy'}}
  const a=mp,za=zy,fl=!p&&e.k==='wu'&&zy>=zx;let d;if(p){d=bsIv(pb);zy=Math.min(zx,zy+zg(pb))}else{mp-=c;zy-=z;if(bs)zy=Math.min(zx,zy+zg(b));d=bs?bsIv(b):spT(e.id);i++;if(m&&!bs&&sp.men==='腿'){if(t>=di&&wk('down')){dn=t+kd+(tf++?0:mkv('腿','pre')*bk);di=t+ki}else if(t>=dn)sl=true}}
  if(t<dn)d/=fast;const r=t<dn?8/m.spd:zr*(sl?1-wk('shiheng')*5:1);
  o.push({t,d,r,a,b:mp,za,zb:zy,n:p?pb.n:bs?b.n:sp.n,w:p?(bs?b.n:sp.n):'',p,fl});t+=d;mp=Math.min(mx,mp+rg*d);zy=Math.min(zx,zy+r*d);if(t>=di)sl=false}
 return {o,T,mx,rg,zx,zr,m}}
/* 一张图：k 是 mp（灵力）或 zy（战意） */
function ordCurve(k,R){const {o,T,m}=R,mp=k==='mp',mx=mp?R.mx:R.zx,A=mp?'a':'za',B=mp?'b':'zb',N=mp?'灵力':'战意',X=t=>(Math.min(T,t)/T*100).toFixed(2),Y=v=>((1-v/mx)*100).toFixed(2);
 const pt=[];o.forEach(c=>{const rg=mp?R.rg:c.r;pt.push([c.t,c[A]],[c.t,c[B]]);const e=Math.min(c.d,T-c.t);if(rg>0&&(mx-c[B])/rg<e)pt.push([c.t+(mx-c[B])/rg,mx]);pt.push([c.t+e,Math.min(mx,c[B]+rg*e)])});
 const L=pt.map(([t,v])=>X(t)+','+Y(v)).join(' '),low=o.filter(c=>c.p===k),f=low[0],n=o.length,mn=Math.min(...o.map(c=>c[B])),fl=o.filter(c=>c.fl).length;
 const K=(ic,t,v,tip,cls='')=>`<span class="ors ${cls}"${tipA(tip)}>${ic}<small>${t}</small><b>${v}</b></span>`;
 const how=mp?`照现在的顺序推算：满灵开打，${T} 秒里灵力怎么变\n每秒回 ${n2(R.rg)}`:`照现在的顺序推算：${T} 秒里战意怎么攒、怎么花，${m&&m.boss?'打首领开场就有一半':'从零攒起'}\n普通攻击和不耗灵的基础战法打中会攒${m?`；对着${m.n}，挨打和闪避平均每秒再攒 ${n2(o.reduce((a,c)=>a+c.r*c.d,0)/o.reduce((a,c)=>a+c.d,0))}`:'；挨打、闪避也会攒，选了妖兽才算得进来'}`;
 return `<div class="omp k-${k}"><div class="orss"><b class="omt"${tipA(how)}>${asi(k)}${mp?'蓝量图':'战意图'}</b>${f?K(ori('pad'),'第一次不够',`${n2(f.t)} 秒`,`轮到「${f.w}」时${!mp&&(S.zyStrat||'now')==='full'?'战意还没攒满':N+'不够'}，先用普通攻击垫着\n图底红色的小段就是垫手的时候`,'warn')+K(ori('bs'),'垫手',`${low.length} / ${n} 次`,`${T} 秒里出手 ${n} 次，有 ${low.length} 次是等${N}垫的`,'warn'):K(asi(k),'最低剩',fmt(Math.round(mn)),`${T} 秒里${N}一直够用，最低剩 ${fmt(Math.round(mn))}`)}${!mp&&fl?K(asi('zy'),'满战意放',`${fl} 次`,'战意满的时候放出的武技：伤害 +'+pct(WUK.zyFull)+'，状态多叠两层'):''}</div>
<div class="omg"><i class="omy">${fmt(mx)}</i><i class="omy z">0</i><div class="omc" role="img" aria-label="${T} 秒${N}曲线，${f?`第 ${n2(f.t)} 秒第一次不够`:'一直够用'}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="omr" d="M0 50H100M25 0V100M50 0V100M75 0V100"/><polygon points="0,100 ${L} ${X(pt[pt.length-1][0])},100"/><polyline points="${L}"/></svg>${o.map(c=>`<i class="omb${c.p===k?' lo':''}" style="left:${X(c.t)}%;width:${(X(c.t+c.d)-X(c.t)).toFixed(2)}%"${tipA(`第 ${n2(c.t)} 秒 · ${c.p?`${c.n}（垫手，${c.p==='mp'?'灵力':'战意'}不够放「${c.w}」）`:c.n}${!mp&&c.fl?'（满战意）':''}\n${N} ${fmt(Math.round(c[A]))}${Math.round(c[A])!==Math.round(c[B])?` → ${fmt(Math.round(c[B]))}`:''}`)}></i>`).join('')}</div><div class="omx">${[0,15,30,45,60].map(t=>`<i style="left:${t/T*100}%">${t}${t===60?' 秒':''}</i>`).join('')}</div></div></div>`}
function ordMp(){const l=ordOn(),f=l.some(e=>e.k==='fa'||e.k==='bs'&&bsCost(curBs())),w=l.some(e=>e.k==='wu');if(!f&&!w)return '';const R=ordSim();return R.o.length?(f?ordCurve('mp',R):'')+(w?ordCurve('zy',R):''):''}
const ordPanel=()=>`<div class="ord">${ordMeters()}${ordTiles()}${ordActs()}${ordSum()}${ordMp()}</div>`;

/* ---------- 改顺序 ---------- */
function ordMove(i,j){const l=[...S.spells],[x]=l.splice(i,1);if(j>i)j--;l.splice(j,0,x);ordSet(l);return j}
function ordAct(a){const i=ordSel,id=S.spells[i];if(id===undefined)return;
 if(a==='l'&&i>0)ordSel=ordMove(i,i-1);else if(a==='r'&&i<S.spells.length-1)ordSel=ordMove(i,i+2);
 else if(a==='dup'){const l=[...S.spells];l.splice(i+1,0,id);ordSet(l);ordSel=i+1}
 else if(a==='out'){ordSet(S.spells.filter((_,k)=>k!==i));ordSel=-1}
 else if(a==='swap')ordPick(SPLM[id]?SPLM[id].k==='wu'?'wu':'fa':'bs',i)}
/* 从招式页直接排进来：放在末尾，基础战法排在最后就放它前面 */
function ordAdd(id){const w=ordCan(id);if(w&&w!=='x')return;const l=[...S.spells],e=id!==BSID&&l[l.length-1]===BSID?l.length-1:l.length;l.splice(e,0,id);ordSet(l)}
/* 选招窗口：at 不为空是把那一格换掉，否则补一个空招位 */
function ordPick(k,at){ORPK={k,at};
 if(k==='bs'){const lk=BASIC.filter(b=>!bsHas(b.id)&&(!b.adv||bsHas(b.adv))&&({b_yujian:1,pojunj:1}[b.id]||0)<=S.bt),cur=S.spells.includes(BSID)?curBsId():'';
  modal(`<h3>${ori('bs')} 选一招基础战法</h3><div class="sll2">${BASIC.filter(b=>bsHas(b.id)).map(b=>slCard({...bsCardO(b.id),cur:b.id===cur,attr:`data-opk="${b.id}"`,right:b.id===cur?'在用':'选用'})).join('')}</div>${lk.length?`<p class="sk2">未领悟</p><div class="sll2 lkd">${lk.map(b=>slCard({...bsCardO(b.id),attr:'disabled',right:'未得'})).join('')}</div>`:''}`);return}
 const rest=S.spells.filter((_,j)=>j!==at),fit=id=>{const l=[...rest];l.splice(at==null?l.length:at,0,id);const e=ordPlan(l).find(x=>x.i===(at==null?l.length-1:at));return e&&e.on?(e.x?'x':''):null};
 const cur=at==null?null:S.spells[at],L=S.spl.filter(id=>SPLM[id]&&!SPLM[id].gone).sort((a,b)=>splDmg(SPLM[b])/spT(b)-splDmg(SPLM[a])/spT(a)).map(id=>[id,fit(id),SPLM[id].k==='wu'?'wu':'fa']),nIn=id=>S.spells.filter(z=>z===id).length;
 const card=([id,x])=>{const n=nIn(id),o=spCardO(id);return slCard({...o,cur:id===cur,attr:`data-opk="${id}"`,right:id===cur?'在用':x==='x'?'错位放':n?`已排 ${n} 次`:'选用'})};
 const A=L.filter(e=>e[2]===k&&e[1]!=null),X=L.filter(e=>e[2]!==k&&e[1]!=null);
 modal(`<h3>${ori(k)} ${at==null?`选一招${ORK[k]}`:`换掉「${ordName(cur)}」`}</h3><div class="sll2">${A.map(card).join('')||`<p class="empty">还没有${ORK[k]}可用。</p>${SLOTHINT.sp||''}`}${X.length?`<p class="sk2">${at==null&&X[0][1]==='x'?`${ori('x')} 错位：占两个${ORN[k]}放一招${ORK[k==='fa'?'wu':'fa']}`:`${ori(k==='fa'?'wu':'fa')} ${ORK[k==='fa'?'wu':'fa']}`}</p>${X.map(card).join('')}`:''}</div>`)}
function ordPicked(id){const {k,at}=ORPK||{};$('#modal').hidden=true;if(k==='bs'){S.bs=id;if(!S.spells.includes(BSID))ordAdd(BSID);else ordSet(S.spells);return}
 if(at==null)ordAdd(id);else ordSet(S.spells.map((x,j)=>j===at?id:x))}
/* 点战斗里的一招：看说明，再去改顺序 */
function ordInfo(i){const id=S.spells[i];if(!id)return;modal(`<h3>${ordName(id)}</h3><div class="sll2">${slCard({...(id===BSID?bsCardO(curBsId()):spCardO(id)),attr:'data-ocfg="1"',right:'去排顺序'})}</div>${id===BSID?'':lkText(SPLM[id])}`)}
/* 点击统一入口，ui.js 的点击分派先问这里 */
function ordClick(d){if(d.oi!==undefined){ordSel=ordSel===+d.oi?-1:+d.oi;force=true}else if(d.onew)ordPick(d.onew,null);else if(d.oact){ordAct(d.oact);force=true}else if(d.opk){ordPicked(d.opk);force=true}else if(d.oadd){ordAdd(d.oadd);force=true}
 else if(d.ocfg){$('#modal').hidden=true;S.view='combat';cSec='cfg';S.cfgTab='zs';force=true}else if(d.cdi!==undefined)ordInfo(+d.cdi);else return false;return true}

/* ---------- 拖动：鼠标一移就拖，手指按住三分之一秒再拖，免得挡住上下滑 ---------- */
{let D=null,skip=0,tm=0;const tiles=()=>[...document.querySelectorAll('#ots .ot[data-oi]')];
const clear=()=>tiles().forEach(t=>t.classList.remove('ib','ia'));
const at=(x,y)=>{const o=D.r;if(x>o.left&&x<o.right&&y>o.top&&y<o.bottom)return null;let b=null,bd=1e9;for(const t of tiles()){if(t===D.el)continue;const r=t.getBoundingClientRect(),dy=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0,dx=Math.abs(x-(r.left+r.width/2)),v=dy*50+dx;if(v<bd){bd=v;b=[t,x>r.left+r.width/2]}}return b};
const lift=()=>{if(!D||D.on)return;D.on=true;D.el.classList.add('drag');document.body.classList.add('ordg');if(navigator.vibrate&&D.touch)navigator.vibrate(12)};
const end=drop=>{clearTimeout(tm);if(!D)return;const d=D;D=null;if(!d.on)return;clear();d.el.classList.remove('drag');d.el.style.transform='';document.body.classList.remove('ordg');skip=performance.now();
 if(drop&&d.to){const i=+d.el.dataset.oi,j=+d.to[0].dataset.oi+(d.to[1]?1:0);if(j!==i&&j!==i+1){ordMove(i,j);ordSel=-1}force=dirty=true}};
document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('#ots .ot[data-oi]');if(!el||e.button)return;D={el,r:el.getBoundingClientRect(),x:e.clientX,y:e.clientY,touch:e.pointerType!=='mouse',on:false};if(D.touch)tm=setTimeout(lift,320)});
document.addEventListener('pointermove',e=>{if(!D)return;const dx=e.clientX-D.x,dy=e.clientY-D.y;if(!D.on){if(Math.hypot(dx,dy)<7)return;if(D.touch){clearTimeout(tm);D=null;return}lift()}
 D.el.style.transform=`translate(${dx}px,${dy}px) scale(1.06)`;clear();const t=at(e.clientX,e.clientY);D.to=t;if(t)t[0].classList.add(t[1]?'ia':'ib')});
document.addEventListener('touchmove',e=>{if(D&&D.on)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(D&&D.touch)e.preventDefault()});
document.addEventListener('pointerup',()=>end(true));document.addEventListener('pointercancel',()=>end(false));
document.addEventListener('click',e=>{if(performance.now()-skip<80){e.stopPropagation();e.preventDefault()}},true)}

/* ---------- 战斗里的指针 ---------- */
function ordBar(){const l=ordOn();return `<div class="cdr${l.length>7?' cp':''}">${l.map((e,j)=>`<button class="cdi o-${e.k}${e.x?' ox':''}" data-cdi="${e.i}" id="cdi${j}" ${ordTip(e,j+1)} aria-label="${ordName(e.id)}">${ordIc(e.id)}<i class="cdm" id="cdm${j}"></i>${e.x?`<i class="oxi">${ori('x')}</i>`:''}<em>${ordName(e.id)}<small>${spTm(ordTime(e.id))}</small></em><b id="cds${j}"></b></button>`).join('')||`<p class="orh warn">${ori('pad')}没排招式，只会普通攻击</p>`}</div>`}
/* 逐帧：下一招那一格从下往上填满就出手；放不起时亮橙边，写明缺什么 */
function ordTick(e){const l=ordOn(),pz=C.pfz>0,left=Math.max(0,C.ow-(pz?0:e)),p=clamp(1-left/(C.ol||1),0,1),i=l.length?C.oi%l.length:-1,now=performance.now(),cur=l[i],pad=C.pad;
 const wt=document.getElementById('pt');if(wt)wt.style.width=p*100+'%';
 const tn=$('#pbsn');if(tn){const t=(pad==='mp'?'灵力不够，普攻垫着':pad==='zy'?'战意不够，普攻垫着':cur?'下一招 '+ordName(cur.id):BSM.pugong.n)+(pz?' · 被制住':'');if(tn.textContent!==t)tn.textContent=t;$('#pbst').textContent=pz?'暂停':left.toFixed(2)+'秒'}
 l.forEach((x,j)=>{const el=document.getElementById('cdi'+j);if(!el)return;const on=j===i;const c='cdi o-'+x.k+(x.x?' ox':'')+(on?' cur':'')+(pz?' pz':'')+(on&&pad==='mp'?' nomp':'')+(on&&pad==='zy'?' nozy':'')+(C.oF&&C.oF[0]===x.i&&now-C.oF[1]<350?' flash':'');if(el.className!==c)el.className=c;
  document.getElementById('cdm'+j).style.height=on?(1-p)*100+'%':'0';const s=on?(pz?'制':left.toFixed(1)):'',b=document.getElementById('cds'+j);if(b.textContent!==s)b.textContent=s})}
