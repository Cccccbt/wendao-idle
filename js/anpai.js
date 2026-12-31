/* ===================== 一键安排生产（v0.216.0） =====================
   选一样东西和数量，从成品往下一层层算到采集和斩妖，扣掉存货，按先后排进挂机队列。
   先摆出每一步给玩家看，点「排进队列」才排；原有的队列不动，接在后面，放不下的进「待排」。
   入口：右栏队列上的「安排生产」、设目标弹窗缺料时的「缺的一起排」、脉络图标题栏。
   算法 apCalc：先把整棵材料树按「用它的在前、产它的在后」排好，同一样材料几处要用就合起来算一次；
   中间材料的目标都写成「凑够 N 个」，轮到时少了自己会补。缺一样排不出来的料（灵田种的、没斩过的、等级不够的），
   用到它的步骤都不排，免得跑到一半停住。 */
let AP=null;
const APZ=2;/* 炸炉、省料、双倍都有运气，备料多留两个标准差，几乎一次就够 */
const APSK=['alch','forge','fu','zhen','kui',...GATHER];
/* 哪些动作产它、哪些妖兽掉它：只建一次 */
let APO=null,APD=null;
function apMaps(){if(APO)return;APO={};APD={};for(const id in ALLACT){const a=ALLACT[id];if(/^csp_/.test(id))continue;for(const o in a.out||{})(APO[o]=APO[o]||[]).push(a);if(a.gear)(APO['g:'+a.gear]=APO['g:'+a.gear]||[]).push(a)}
 MAPS.forEach(mp=>[...mp.mons,mp.boss].forEach(m=>(MONM[m].drops||[]).forEach(d=>(APD[d[0]]=APD[d[0]]||[]).push([m,d[1]*d[2]]))))}
const apProd=k=>(apMaps(),(APO[k]||[]).filter(a=>!/^hsp_/.test(a.id)));
/* 产它的动作：现在做得了的里面等级最高的那种方子 */
const apAct=k=>apProd(k).filter(a=>!canDo(a,1)).sort((p,q)=>q.lv-p.lv)[0];
/* 斩谁最快得它：斩过、现在去得了、没刚打输的才算；小妖没有才找首领 */
const apSec=(m,p,k)=>(MONM[m].boss?40+BOSSN*6:monSec(m))/(p*(1+dropK(MONM[m]))*(1+killD(k)));
const apFoe=k=>(apMaps(),(APD[k]||[]).filter(([m,p])=>p>0&&(S.kills[m]||0)>0&&!fightWhy(m)&&!koSkip(m)).map(([m,p])=>({m,s:apSec(m,p,k)})).sort((x,y)=>!!MONM[x.m].boss-!!MONM[y.m].boss||x.s-y.s)[0]);

/* ---------- 队列做完以后：每样东西还剩多少（v），一共要留多少给队列用（rs，自动卖出也看它） ---------- */
function qFlow(){const v={...S.bank},rs={},L0=[...(S.goal&&goalAlive(S.goal)?[{id:S.goal.id,f:S.goal.f,g:S.goal,dn:S.goal.done||0}]:[]),...S.queue,...(S.pend||[])];
 for(const q of L0){const g=q.g||{};if(g.type==='have'&&g.item)rs[g.item]=Math.max(rs[g.item]||0,g.v);
  if(q.f){if(g.type==='have')v[g.item]=Math.max(v[g.item]||0,g.v);continue}
  const a=ALLACT[q.id];if(!a)continue;const E=effA(a);let n=0;
  if(g.type==='n')n=g.v-(q.dn||0);else if(g.type==='have')n=E.out[g.item]>0?(g.v-(v[g.item]||0))/E.out[g.item]:0;else if(g.type==='lv')n=lvPlan(a,g.full?'max':Math.min(g.v,lvCap(a.sk))).n;else if(g.type==='item')n=E.inp[g.item]>0?((v[g.item]||0)-g.v)/E.inp[g.item]:0;
  if(!(n>0)||!isFinite(n))continue;n=Math.ceil(n-1e-9);
  for(const i in E.inp){v[i]=Math.max(0,(v[i]||0)-n*E.inp[i]);rs[i]=(rs[i]||0)+n*a.in[i]}for(const o in a.out||{})v[o]=(v[o]||0)+n*E.out[o]}
 for(const i in v)v[i]=Math.floor(v[i]+1e-9);return {v,rs}}

/* ---------- 算一份安排 ---------- */
/* 做 lack 件要几次：n 平均要几次，m 备料按几次备 */
function apN(a,k,lack){const o=E=>E.out[k]||0,E=effA(a),mu=o(E);if(!(mu>0))return {n:Infinity,m:Infinity};const n=lack/mu,q=outN(a,k),d=noMul(a)?0:B['dbl_'+a.sk]||0,va=Math.max(0,q*q*E.succ*(1+3*Math.min(1,d))-mu*mu);
 return {n:Math.ceil(n-1e-9),m:Math.ceil(n+APZ*Math.sqrt(n*va)/mu-1e-9)}}
/* 做 n 次要备的料 */
function apIn(a,n){const E=effA(a),r=Object.keys(a.in||{}).map(i=>{const q=a.in[i],s=1-E.inp[i]/q;return [i,Math.ceil(Math.min(n*q,s>0?n*q*(1-s)+APZ*q*Math.sqrt(n*s*(1-s))+q*s:n*q)-1e-9)]});(a.gin||[]).forEach(b=>r.push(['g:'+b,n]));return r}
const apOne=a=>!!(a.stg||a.tool||a.zbao||a.gin||a.zc||a.gear&&GEAR[a.gear].zc||a.pup&&a.pup.kind==='avatar');/* 一次只做得了一件的 */
function apCalc(id,g,fight){const {v:virt}=qFlow(),a0=ALLACT[id],node={},seen={},ord=[],dep={},need={},own=[],miss=[],steps=[],by={};
 const hv=k=>k.startsWith('g:')?rwHave(k.slice(2)).length:virt[k]||0;
 const src=k=>{const a=apAct(k);if(a)return {a};const f=k.startsWith('g:')?null:apFoe(k);return f&&fight?{f}:{}};
 const go=k=>{if(seen[k])return dep[k]||0;seen[k]=1;const p=node[k]=src(k);let d=0;
  if(p.a)for(const i of [...Object.keys(p.a.in||{}),...(p.a.gin||[]).map(b=>'g:'+b)])d=Math.max(d,go(i)+1);
  /* 妖兽碎片：手里的通用碎片先合成 */if(isZspM(k)&&ALLACT['hsp_'+k.slice(4)])d=Math.max(d,go(zspGen(k))+1);dep[k]=d;ord.push(k);return d};
 const E0=effA(a0),R={id,g,steps,own,miss,t:0,done:false,why:canDo(a0,1)};
 /* 成品 */
 let n,m;if(g.type==='have'){const l=g.v-hv(g.item);if(l<=0){R.done=true;return R}({n,m}=apN(a0,g.item,l))}else if(g.type==='lv'){n=lvPlan(a0,g.full?'max':g.v).n;if(!(n>0)){R.done=true;return R}m=E0.succ<1?Math.ceil(n*1.03+1):n}else n=m=g.v;
 if(!isFinite(n)){R.done=true;return R}
 const last={id,a:a0,n,k:g.item||null,need:g.type==='have'?g.v:n,have:g.type==='have'?hv(g.item):0,t:n*E0.d,g:{...g},dep:1e3,ins:apIn(a0,m),last:1};
 last.ins.forEach(([k])=>go(k));const want=l=>l.forEach(([k,q])=>need[k]=(need[k]||0)+q);want(last.ins);
 const cut=(k,l)=>{own.push({k,have:hv(k),use:l});if(!k.startsWith('g:'))virt[k]=(virt[k]||0)-l};
 for(const k of ord.reverse()){let q=need[k]||0;if(!q)continue;const h=hv(k),u=Math.min(h,q);if(u)cut(k,u);q-=u;if(!q)continue;const p=node[k];
  const add=s=>{steps.push(s);(by[k]=by[k]||[]).push(s)};
  if(isZspM(k)&&ALLACT['hsp_'+k.slice(4)]){const z=zspGen(k),c=Math.min(q,Math.max(0,hv(z)-(need[z]||0)));if(c){need[z]=(need[z]||0)+c;const a=ALLACT['hsp_'+k.slice(4)];add({id:a.id,a,k,n:c,need:c,have:0,t:c*effA(a).d,g:{type:'n',v:c},dep:dep[k],ins:[[z,c]]});q-=c}if(!q)continue}
  if(p.a){const x=k.startsWith('g:')?{n:q,m:q}:apN(p.a,k,q),ins=apIn(p.a,x.m);want(ins);add({id:p.a.id,a:p.a,k,n:x.n,need:need[k],have:u,t:x.n*effA(p.a).d,g:k.startsWith('g:')?{type:'n',v:q}:{type:'have',item:k,v:need[k]},dep:dep[k],ins})}
  else if(p.f)add({id:p.f.m,f:1,k,n:Math.ceil(q*p.f.s/(MONM[p.f.m].boss?40+BOSSN*6:monSec(p.f.m))),need:need[k],have:u,t:q*p.f.s,g:{type:'have',item:k,v:need[k]},dep:0,ins:[]});
  else miss.push({k,have:h,need:need[k],...apWhy(k,fight)})}
 steps.push(last);
 /* 先采、再斩、再一层层做；同一只妖兽的挨着，后一样会顺手掉，不重复算时间 */
 const gi=s=>s.f?90+Object.keys(MONM).indexOf(s.id)/1e4:GATHER.includes(s.a.sk)?GATHER.indexOf(s.a.sk):50+APSK.indexOf(s.a.sk);
 steps.sort((x,y)=>x.dep-y.dep||gi(x)-gi(y));const no=new Set(miss.map(x=>x.k));
 for(const s of steps){const w=s.ins.filter(([k])=>no.has(k)||(by[k]||[]).some(z=>z.blk)).map(x=>x[0]);if(w.length||s.last&&R.why)s.blk=w.length?w:[1]}
 const ft={};for(const s of steps){if(s.blk)continue;if(s.f){const o=ft[s.id]||0;s.t2=Math.max(0,s.t-o);ft[s.id]=Math.max(o,s.t)}else s.t2=s.t;R.t+=s.t2}
 R.q=steps.filter(s=>!s.blk).map(s=>({id:s.id,...(s.f?{f:1}:{}),g:s.g}));R.foes=Object.keys(ft).length||fight&&miss.length&&0;R.block=steps.some(s=>s.blk);return R}
/* 这样料为什么排不进去：图标和悬停里的一句话 */
function apWhy(k,fight){const nm=k.startsWith('g:')?GEAR[k.slice(2)].n:ITEMS[k].n,X=(ic,w,c)=>({ic,w,c:c||''});
 const lv=apProd(k).find(a=>lvShort(a.id));if(lv)return X(LGI.lv,`${nm}：${lvShort(lv.id)}`,'lv');
 if(k.startsWith('g:'))return X(icon('gear','#d9c79a'),`${nm}：要一件闲置的`);
 const f=apFoe(k);if(f&&!fight)return X(sprite(MONM[f.m]),`${nm}：斩${MONM[f.m].n}得来，没勾「斩妖也排」`,'f');
 const ms=(APD[k]||[]).filter(([m])=>rOk('m:'+m)).map(x=>x[0]);
 if(Object.values(CROPS).some(c=>c.out===k)&&rOk('i:'+k)&&gateOk('farm'))return X(sysIcon('farm'),`${nm}：在灵田里种，不占队列`,'farm');
 if(ms.length){const m=ms[0];return X(sprite(MONM[m]),`${nm}：${MONM[m].n}身上得来，${koSkip(m)?'刚打输过，自己打赢它才能排':(S.kills[m]||0)?fightWhy(m)||'现在排不了':'还没斩过它，斩过一次才能排'}`,'m')}
 const o=MAI.ok&&maiMain('i:'+k);return X(o?maiChipIc(o):icon('bag','#c9a26a'),`${nm}：${o&&maiSeen(o)?'来处是'+maiName(o)+'，':''}要自己去取`)}
/* 手里的料最多做到几个（缺的那几样不补） */
function apMax(){const g=AP.g;if(g.type==='lv')return 0;const base=g.type==='have'?qFlow().v[g.item]||0:0;let lo=base,hi=g.v;while(hi-lo>1){const m=(lo+hi)>>1,r=apCalc(AP.id,{...g,v:m},AP.fight);if(r.miss.length)hi=m;else lo=m}return lo>base?lo:0}

/* ---------- 界面 ---------- */
const API='<svg viewBox="0 0 28 28" width="20" height="20" class="ic" aria-hidden="true"><path d="M7 8v5h14v-5M14 13v5" fill="none" stroke="#7fd8ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="6" r="3.600" fill="#6fe0a8"/><circle cx="21" cy="6" r="3.600" fill="#d9b07a"/><rect x="9" y="17.500" width="10" height="8" rx="2.500" fill="#f2b632"/></svg>';
const apLock='<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect x="4" y="9" width="12" height="8.500" rx="2" fill="#e58a72"/><path d="M6.500 9V6.500a3.500 3.500 0 0 1 7 0V9" fill="none" stroke="#e58a72" stroke-width="2"/></svg>';
const apBtn=()=>`<button type="button" class="btn sm apb" data-ap="pick"${tipA('安排生产\n选一样东西和数量，从采料到做成一步步算好，看过再排进队列')}>${API}安排生产</button>`;
const apIc=k=>k.startsWith('g:')?gArtIc(k.slice(2)):icon(ITEMS[k].ic,ITEMS[k].c),apNm=k=>k.startsWith('g:')?GEAR[k.slice(2)].n:ITEMS[k].n;
const apAIc=a=>{if(a.gear)return gArtIc(a.gear);const I=a.pup?{ic:'puppet',c:'#b9874a'}:actIt(a);return icon(I.ic,I.c)};
const apU=a=>a.gear?'件':a.pup?'具':'次';
/* 默认数量：十个；手里已有更多就往上取一档 */
const APN=[10,50,100,300],apDef=o=>{const h=qFlow().v[o]||0;return APN.find(x=>x>h)||Math.ceil((h+1)/100)*100};
function apOpen(id,g,back){const a=ALLACT[id];if(!a)return;const o=a.out&&Object.keys(a.out)[0];g=g||(o&&!apOne(a)?{type:'have',item:o,v:apDef(o)}:{type:'n',v:1});if(apOne(a))g={type:'n',v:1};AP={id,g,fight:true,back:back||'',one:apOne(a)};apShow(apHtml())}
function apPick(tab){const L0=APSK.filter(k=>apList(k).length);if(!L0.length)return;AP={pick:1,tab:L0.includes(tab)?tab:L0.includes(APTAB)?APTAB:L0[0]};APTAB=AP.tab;apShow(apPickHtml())}
let APTAB='alch';
function apShow(h){maiClose();modal(`<div id="apb" class="${AP.pick?'pk':''}">${h}</div>`,null,'','');$('#mbtn').innerHTML='';$('#mx').hidden=false}
/* 只列本境界够得着、现在就做得了的；碎片互换不列 */
const apList=k=>gateOk(k)?ACT[k].filter(a=>rAct(a)&&!canDo(a,1)&&!a.sp&&(a.out||a.gear||a.pup)):[];
/* 分类标题的图标：和各页筛选条同一套 */
function apCic(k,c){if(k==='forge'){if(c==='专属妖宝')return icon('zsp'+(Math.min(4,S.bt)+1),ITEMS['zsp'+(Math.min(4,S.bt)+1)].c);const m=Object.keys(FMLV).find(i=>ITEMS[i].n===c+'锭');return m?icon(ITEMS[m].ic,ITEMS[m].c):icon('bag','#c9a26a')}const t=ACTC[k]&&ACTC[k][c];return t?t[0]():''}
function apPickHtml(){const k=AP.tab,G={};apList(k).forEach(a=>{const c=catOf(a)||'';(G[c]=G[c]||[]).push(a)});
 const own=a=>a.gear?S.gear.filter(g=>g.b===a.gear).length:a.out?S.bank[Object.keys(a.out)[0]]||0:0,top=l=>Math.max(...l.map(a=>a.lv));
 return `<h3 class="xmh">${API}安排生产</h3><div class="aptb" role="tablist">${APSK.filter(x=>apList(x).length).map(x=>`<button type="button" role="tab" aria-selected="${x===k}" class="fgc ${x===k?'on':''}" data-aptab="${x}">${icon(SK[x].ic,SK[x].c)}${SK[x].n}</button>`).join('')}</div>
<div class="apgs">${Object.entries(G).sort((x,y)=>top(y[1])-top(x[1])).map(([c,l])=>`${c?catH(apCic(k,c),c):''}<div class="apg">${l.sort((x,y)=>y.lv-x.lv).map(a=>`<button type="button" class="fgi" data-apid="${a.id}" data-tipk="act:${a.id}">${apAIc(a)}<b>${actName(a)}</b><small>${own(a)?'已有 '+fmt(own(a)):''}</small></button>`).join('')}</div>`).join('')}</div>`}
/* 一步：图标、做什么、凑到多少、几次、多久 */
function apRow(s,i){const nm=s.f?MONM[s.id].n:actName(s.a),k=s.k,p=s.have/Math.max(1,s.need),sk=s.f?sysIcon('combat'):icon(SK[s.a.sk].ic,SK[s.a.sk].c),
 un=s.f?'只':s.last&&!k?apU(s.a):'次',tip=s.blk?(s.blk[0]===1?lvShort(s.id)||canDo(s.a,1):`缺${s.blk.map(apNm).join('、')}，这一步先不排`):s.f?`斩${nm}，凑够 ${fmt(s.need)} 个${apNm(k)}就转下一步\n按最近的快慢约要 ${fmt(s.n)} 只`:s.g.type==='lv'?`${SK[s.a.sk].n}${goalTxt(s.g)}，约 ${fmt(s.n)} 次`:k&&s.g.type==='have'?`${SK[s.a.sk].n}，凑够 ${fmt(s.need)} 个${apNm(k)}就转下一步\n现有 ${fmt(s.have)} 个，约要 ${fmt(s.n)} 次`:`${SK[s.a.sk].n}，做 ${fmt(s.n)} ${un}`;
 return `<div class="aps ${s.blk?'apx':''} ${s.last?'last':''}"${tipA(tip)}><i class="apn">${s.blk?apLock:i}</i><span class="apic">${s.f?sprite(MONM[s.id]):k?apIc(k):apAIc(s.a)}<em>${sk}</em></span><span class="apt"><b>${s.f?`${nm}<span class="apd">${apIc(k)}${apNm(k)}</span>`:nm}</b>${k&&s.g.type==='have'?`<span class="apv"><i style="--h:${(p*100).toFixed(1)}%"></i><small>${fmt(s.have)} / ${fmt(s.need)}</small></span>`:s.g.type==='lv'?`<small>${goalTxt(s.g)}</small>`:''}</span><span class="apc"><b>×${fmt(s.n)}</b><small>${s.blk?'—':effT(s.t2)}</small></span></div>`}
function apBody(){const a=ALLACT[AP.id],R=AP.r=apCalc(AP.id,AP.g,AP.fight);
 if(R.done)return `<p class="apok">${fmi('ok')}${AP.g.type==='lv'?'已经到了':'手里的已经够了'}</p>`;
 const mx=R.miss.length?apMax():0,free=Math.max(0,QMAX-qSlots()),inq=Math.min(free,R.q.length),wait=R.q.length-inq,has0=S.queue.length+qCur()+(S.pend||[]).length,fo=R.foes||R.miss.some(x=>x.c==='f'),chip=(k,b,c,t)=>`<span class="lgm ${c}" data-tipk="item:${k}"${t||''}>${apIc(k)}<b>${b}</b></span>`;
 let i=0;return `${R.own.length?`<div class="lgms"><span class="lgk"${tipA('手里就有、直接拿来用的')}>${icon('bag','#c9a26a')}</span>${R.own.map(x=>x.k.startsWith('g:')?`<span class="lgm"${tipA(apNm(x.k))}>${apIc(x.k)}<b>${x.use}</b></span>`:chip(x.k,`${fmt(x.use)} / ${fmt(x.have)}`,'')).join('')}</div>`:''}
<div class="apl">${R.steps.map(s=>apRow(s,s.blk?0:++i)).join('')}</div>
${R.miss.length?`<div class="apm"><span class="apmk"${tipA('这几样排不出来，用到它们的步骤先不排')}>${apLock}还缺</span>${R.miss.map(x=>`<span class="apmi"${tipA(x.w)}>${apIc(x.k)}<b>${apNm(x.k)}<small>${fmt(x.have)} / ${fmt(x.need)}</small></b><em>${x.ic}</em></span>`).join('')}${mx?`<button type="button" class="fgc" data-apv="${mx}"${tipA('缺的那几样不补，手里的最多做到这么多')}>${LGI.left}先做 ${fmt(mx)} ${AP.g.type==='have'?'个':apU(a)}</button>`:''}</div>`:''}
<div class="lgo"><div${tipA('按现在的快慢算；斩妖按最近每只几秒')}>${bfi('t')}<span><small>一共大约</small><b>${effT(R.t)}</b></span></div><div${tipA(`${has0?`接在现有的 ${has0} 项后面，不动它们\n`:''}队列最多 ${QMAX} 项，多的先待排，前面做完自动补上${fqWait()?'\n'+fqWait():''}`)}>${icon('slip','#7fd0b8')}<span><small>${has0?`排在 ${has0} 项后`:'排进队列'}</small><b>${R.q.length} 步${wait?`<small> · 待排 ${wait}</small>`:''}</b></span></div>${fo?`<button type="button" class="apf ${AP.fight?'on':''}" data-ap="foe" role="switch" aria-checked="${AP.fight}"${tipA('要斩妖才得的料也排进队列\n关掉就只排采集和制作，斩妖自己去')}>${sysIcon('combat')}<span><small>斩妖也排</small><b>${AP.fight?'开':'关'}</b></span></button>`:''}</div>`}
function apHtml(){const a=ALLACT[AP.id],g=AP.g,k=a.sk,h=g.type==='have'?S.bank[g.item]||0:0,b=apBody(),R=AP.r;
 const num=AP.one?'':g.type==='lv'?`<div class="fgr"><span class="lgm">${LGI.lv}<b>${goalTxt(g)}</b></span></div>`:`<div class="fgr"><label class="fgn"><input id="apv" type="number" min="1" value="${g.v}" aria-label="数量"><span>${g.type==='have'?'个':apU(a)}</span></label>${(g.type==='have'?APN:a.gear||a.pup?[1,2,5]:APN).map(x=>`<button type="button" class="fgc ${x===g.v?'on':''}" data-apv="${x}">${x}</button>`).join('')}${g.type==='have'?`<span class="aph"${tipA('要的数量里已经算上手里这些，只做差的')}>${icon('bag','#c9a26a')}现有 ${fmt(h)}</span>`:''}</div>`;
 return `<div class="fgh"><span class="lgh">${apAIc(a)}</span><h3>${actName(a)}</h3><span class="lgl">${icon(SK[k].ic,SK[k].c)}${SK[k].n} ${L(k)} / ${lvCap(k)}</span></div>${num}<div id="apo">${b}</div><div class="acts">${AP.back?`<button class="btn" data-ap="${AP.back}">${LGI2.back}返回</button>`:''}<button class="btn pri" id="apgo" data-ap="go"${apCan(R)?'':' disabled'}>${API}<span>${apLab(R)}</span></button></div>`}
const apCan=R=>!R.done&&R.q.length>0,apLab=R=>R.block&&apCan(R)?'先排能做的':'排进队列';
const LGI2={back:'<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M8.500 4.500L3 10l5.500 5.500M3.500 10H17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const fmi=()=>'<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="8.500" fill="#2f9e6e"/><path d="M6 10.500l2.800 2.800L14.500 7.500" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* 只换下半截，数量框里打字不断 */
function apSync(){const o=document.getElementById('apo');if(!o||!AP||AP.pick)return;const l=o.querySelector('.apl'),t=l?l.scrollTop:0;o.innerHTML=apBody();const n=o.querySelector('.apl');if(n)n.scrollTop=t;
 const b=document.getElementById('apgo');b.disabled=!apCan(AP.r);b.querySelector('span').textContent=apLab(AP.r);document.querySelectorAll('#apb .fgr [data-apv]').forEach(x=>x.classList.toggle('on',+x.dataset.apv===AP.g.v))}
function apGo(){const R=apCalc(AP.id,AP.g,AP.fight);if(!apCan(R))return;const a=ALLACT[AP.id],lk=R.steps.filter(s=>s.blk).length,go=()=>{const r=qAddBulk(R.q);log(`安排生产「${actName(a)}」：排进队列 ${r.q} 项${r.p?`、待排 ${r.p} 项`:''}${lk?`；缺${R.miss.map(x=>apNm(x.k)).join('、')||'等级'}，${lk} 步没排`:''}${fqWait()?'；'+fqWait():''}`,'good');$('#modal').hidden=true;AP=null;if(!S.act)nextInQueue();force=dirty=true;render()};go()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ap],[data-apv],[data-apid],[data-aptab]');if(!b||b.disabled)return;const d=b.dataset;e.stopPropagation();
 if(d.apv){AP.g.v=+d.apv;const i=document.getElementById('apv');if(i)i.value=AP.g.v;apSync()}
 else if(d.apid)apOpen(d.apid,null,'pick');
 else if(d.aptab)apPick(d.aptab);
 else if(d.ap==='pick')apPick();
 else if(d.ap==='foe'){AP.fight=!AP.fight;apSync()}
 else if(d.ap==='go')apGo();
 else if(d.ap==='goal'){const id=AP.id;AP=null;const k=AG;goalModal(id);if(k&&k.id===id){AG=k;agDraw()}}
 else if(d.ap==='fill')apOpen(AG.id,readGoal(),'goal');
 else if(d.ap.startsWith('i:')){const a=apAct(d.ap.slice(2));if(a)apOpen(a.id)}});
document.addEventListener('input',e=>{if(e.target.id!=='apv'||!AP)return;AP.g.v=Math.max(1,Math.min(1e6,Math.floor(+e.target.value)||1));apSync()});
/* 设目标弹窗：料不够时多一个按钮 */
const apFill=a=>!a.sp&&Object.keys(a.in||{}).length?`<button type="button" class="btn apb" data-ap="fill"${tipA('把缺的料从采集、斩妖到加工一步步算好，连这一项一起排\n先看过再排')}>${API}缺的一起排</button>`:'';
/* 脉络图标题栏：中间这样东西现在做得了就能排 */
const apMai=id=>{const N=MAI.n[id];return N&&N.k==='i'&&apAct(N.x)&&!apAct(N.x).sp?`<button class="btn sm apb" data-ap="i:${N.x}">${API}安排生产</button>`:''};
