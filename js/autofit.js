/* ===================== 自动搭配（v0.215.0） =====================
   玩家点一下，从他手上现有的法宝和学会的招里，把九件法宝、出招顺序、每招占几位、基础战法放在一起搜，挑伤害最高的一套；先给他看，点「换上」才换。
   很多法宝要看排了什么招（特殊装备、专属妖宝、铭刻共鸣），招又要看穿了什么，分开挑会挑不到一起，所以一起搜。
   只用已有的：不花灵石，不改铭刻、不升品，不卖东西；得了新法宝也不会自己换（C 2026-12-21 撤掉过自动穿装）。
   搜法借自动排招（ordauto.js aoSearch），每一套排法多带一份穿戴：
   1 起步：每一套先照它走的路，按加成面板那一套数（wulei.js）估出最合身的九件（atKit.fit）；
   2 就近改：改招时跟着穿原来那身，或整身重配；也有一部分只换一件法宝；
   3 最好的几套，九个部位挨个把能换的都真打一遍（sweep）；
   4 换一批随机数复核，和现在这身、现在这套顺序真打着比，不比现在强就不换。
   独特效果没有上限，妖宝戴几件算几件，哪件起不起效一律问 uqPlan，这里不另写规矩。
   法宝只有一身，出招顺序有两套：先照正看着的那套配法宝，再穿着新的这身给另一套重排，两套前后各是多少都写给他看。 */
const AT={beam:12,gear:.3,sw:3,alt:5,z:.02,stay:.0007,zs:.12,def:{pile:.02,mob:.08,boss:.25}};
const atK=e=>SLOTS.map(sl=>e[sl]||'').join('.');
/* 临时换一身（和顺序）看数，看完还原 */
function atWith(e,l,f){const s=[S.eq,S.spells,S.spn];try{S.eq={...e};if(l){S.spells=[...l];S.spn=l.map(()=>1)}recalc0();return f()}finally{[S.eq,S.spells,S.spn]=s;recalc0()}}
/* 有没有自己的效果：有的每种都留着比，没有的同一种铭刻只留最好的一件 */
const atSp=b=>{const G=GEAR[b];return !!(G.ts||G.yb||G.fx||G.rw||G.nr||G.bsb||ZSB[b])};
/* 每个部位能换的。同名同铭刻、或都是没效果的同一种铭刻，留伤害、阶、品、祭炼最高的 */
function atPool(){const P={};for(const sl of SLOTS){const m=new Map();for(const g of S.gear){if(GEAR[g.b].slot!==sl)continue;const k=(atSp(g.b)?g.b:sl==='weapon'?wtOf(g):'')+'|'+(gMk(g)||''),v=[wlG(g),gT(g),g.q||0,(g.jx||0)+(g.jl||0)],o=m.get(k),i=o?v.findIndex((x,i)=>Math.abs(x-o.v[i])>1e-9):0;if(!o||(i>=0?v[i]>o.v[i]:S.eq[sl]===g.u))m.set(k,{g,v})}P[sl]=[...m.values()].map(x=>x.g.u)}return P}
/* 这一身、这个顺序大约多强（满配 autofull.js 也用） */
function atEst(m,w,tar){const M=m||tar||dpPile(),kind=m?m.boss||w==='b'?'boss':'mob':'pile',a=AT.def[kind];
 const ehp=()=>maxHp()/Math.max(.02,(1-redT())*defR(Math.min(4,S.bt))*monCh(M));
 /* 这会儿这一身、这个顺序大约多强：各招的加成平均，乘暴击；要打起来才看得出加多少的，先按写着的一半估，后面真打再比 */
 const val=()=>{const l=ordOn(),t=kind==='boss'?'boss':'mob',U=uqPlan();let s=0,n=0;for(const e of l){const x=SPLM[e.id];if(!x.dmg)continue;const fa=e.k==='fa';s+=wlShow(fa,x.dz?'':fa?x.el||'':menOf(x),M);n++}if(!n)s=wlShow(false,'',M),n=1;
  let v=s/n*(1+clamp(B.crit||0,0,1)*(.8+(B.critDmg||0)));for(const x of U.L)if(!x.why&&U[t].has(x.b)&&!TSST[x.b]){if(uqOf(x.b).zs)v*=1+AT.zs;else if(GEAR[x.b].ts)v*=1+Math.min(.15,Math.abs(+tv(x.b)||.1)*.5)}
  return v*Math.pow(ehp(),a)};
 /* 走的路一样的排法，合身的法宝也一样 */
 const sig=l=>{const s=new Set(l.map(id=>{const x=SPLM[id];return x.aux?'':x.dz||(x.k==='wu'?x.men:x.el)||x.k}));return [...s].sort().join()};
 return {ehp,val,sig}}
/* m 照哪只排，空着是木桩 */
function atKit(m,w){const P=atPool(),{ehp,val,sig}=atEst(m,w),e0={...S.eq},F=new Map(),Z=new Map();
 /* 每个部位换成哪件好，从头到尾过到不再变；lean 先偏向铭在用的路上的，好凑共鸣 */
 const climb=(e,lean)=>{const use=mkUsed(),bonus=()=>lean?1+lean*SLOTS.filter(sl=>use.has(gMk(eqG(sl)))).length:1;S.eq=e;for(let r=0;r<3;r++){let ch=0;for(const sl of SLOTS){let b=null,bv=-1;for(const u of new Set([e[sl],...P[sl]])){if(!u)continue;e[sl]=u;recalc0();const v=val()*bonus()*(u===e0[sl]?1+AT.stay:1);if(v>bv*(1+1e-6)){bv=v;b=u}}if(b!=null&&b!==e['_'+sl])ch++;e[sl]=b;e['_'+sl]=b}if(!ch)break;ch=0}for(const sl of SLOTS)delete e['_'+sl];recalc0();return [e,val()]};
 return {g:AT.gear,e0,P,
  /* 这个顺序最合身的一身 */fit(l){const k=sig(l);if(!F.has(k))F.set(k,atWith(e0,l,()=>{const A=climb({...S.eq},0),B2=climb({...S.eq},.06);return (B2[1]>A[1]*(1+1e-6)?B2:A)[0]}));return F.get(k)},
  /* 这个部位值得真打着比的几件：估出来最好的几件、有自己效果又起效的、原来穿着的 */
  alt(e,sl,l){if(P[sl].length<2&&(!P[sl].length||P[sl][0]===e[sl]))return [];const k=atK(e)+'|'+sl+'|'+sig(l);if(!Z.has(k))Z.set(k,atWith(e,l,()=>{const L=P[sl].filter(u=>u!==e[sl]).map(u=>{S.eq={...e,[sl]:u};recalc0();const g=gearOf(u);return {u,v:val(),x:atSp(g.b)&&!uqWhy(g.b)}}).sort((a,b)=>b.v-a.v);return [...new Set([...L.slice(0,AT.alt),...L.filter(x=>x.x).slice(0,AT.alt)].map(x=>x.u).concat(e0[sl]&&e0[sl]!==e[sl]?[e0[sl]]:[]))]}));return Z.get(k).map(u=>({...e,[sl]:u}))},
  mut(e,l,pick){const L=this.alt(e,pick(SLOTS),l);return L.length?pick(L):null},
  /* 没拿剑就用不了要持剑的战法 */bs(b,e){return BSM[b].wq&&wtOf(gearOf(e.weapon))!=='剑'?bsBase().id:b},
  /* 打得一样痛的，挑扛打的；差不多的，留现在穿着的 */z(e){const k='z'+atK(e);if(!Z.has(k))Z.set(k,Math.pow(atWith(e,null,ehp),AT.z)*(1+AT.stay*SLOTS.filter(sl=>e[sl]===e0[sl]).length));return Z.get(k)}}}
/* 一口气算完（测试用） */
const atRun=(seed,m)=>aoRun(seed,m,atKit(m,S.osc));

/* ---------- 分帧算 ---------- */
/* ATJ 正在算的：k 照哪套配法宝，v 它的结果，o 另一套的结果，o0 另一套换之前真打的，p 总进度，n 打了几场；ATR 算好还没换上的；算到一半变了是 {bad:1} */
let ATJ=null,ATR=null;
const atEqOn=()=>Object.fromEntries(SLOTS.map(sl=>[sl,S.eq[sl]||null]));
/* 等级涨了不要紧，换了装备、招式、境界、招位数就作废 */
const atSig=()=>[S.bt,atK(S.eq),JSON.stringify([osGet('w'),osGet('b')]),S.spl.length,(S.root||[]).join(''),(S.gu||[]).join(''),faSlots(),wuSlots()].join('|');
const atStop=()=>{ATJ=null;atSync()};
function atGo(k){if(AOJ)AOJ=null;afStop();aoUpEnd();ATR=null;const o=aoOth(k),foe=k=>ordWith(k,aoFoe);ATJ={k,sig:atSig(),e0:atEqOn(),mk:foe(k),mo:foe(o),p:0,n:0,st:0,g:null};force=dirty=true;atSync();setTimeout(atStep,30,ATJ)}
/* 现在这身、这套顺序真打一批，给「换之前」用 */
function* atBase(m,w){const L=[],N=foe=>foe?160:92,bag=[S.food,S.fuA,S.fuD].filter(Boolean).map(i=>[i,S.bank[i]||0]),b=!!m&&osWant(m)==='b',K=N(b),pre=()=>{for(const [i,k] of bag)S.bank[i]=k;recalc()};
 for(let i=0;i<K;i++){const sd=i*104729+500009;if(!m){const r=dpFight(sd,DPT,pre,.1);L.push(r?r.d:0)}else if(b){const r=hpFight(sd,AOB.T,{m,pre});if(r)L.push(r)}else{const r=hpFight(sd,AOB.F,{m,pre});L.push(r?r.kn/AOB.F:0)}yield {n:i+1,p:(i+1)/K}}
 return b?{R:aoSum(L)}:{d:L.reduce((a,x)=>a+x,0)/L.length}}
const ATW=[.62,.04,.34];/* 三步各占进度多少 */
function atStep(J){if(ATJ!==J)return;if(atSig()!==J.sig){ATJ=null;ATR={bad:1};force=dirty=true;atSync();return}
 const o=aoOth(J.k),k=J.st?o:J.k,run=()=>{if(!J.g)J.g=J.st===0?aoSearch(1,J.mk,atKit(J.mk,J.k)):J.st===1?atBase(J.mo):aoSearch(1,J.mo);const t=performance.now();let r;do r=J.g.next();while(!r.done&&performance.now()-t<45);return r};
 const r=ordWith(k,()=>{if(J.st<2)return run();/* 另一套穿着新的这身来排 */const e=S.eq;S.eq={...J.v.e};recalc();try{return run()}finally{S.eq=e;recalc()}});
 if(!r.done){J.q=Math.max(J.q||0,Math.min(1,r.value.p));J.p=ATW.slice(0,J.st).reduce((a,x)=>a+x,0)+ATW[J.st]*J.q;J.n=(J.n0||0)+r.value.n}
 else{J[['v','o0','o'][J.st]]=r.value;J.n0=J.n;J.g=null;J.q=0;if(++J.st>2){ATJ=null;atDone(J);return}}
 document.querySelectorAll('.atp i').forEach(e=>e.style.width=(J.p*100).toFixed(1)+'%');document.querySelectorAll('.atn').forEach(e=>e.textContent=fmt(J.n));setTimeout(atStep,6,J)}
function atDone(J){const eq=atK(J.v.e)!==atK(J.e0),v=J.v,o=J.o,B0=J.o0;/* 换之前的数：主要那套搜的时候一起打过；另一套另外打的 */if(B0.R)o.B=B0.R;else o.cur=B0.d;if(eq)o.same=false;
 ATR={k:J.k,sig:J.sig,e0:J.e0,e:v.e,eq,v,o,mk:J.mk,mo:J.mo,none:!eq&&v.same&&o.same};force=dirty=true;atSync()}
/* 穿上这一身：只穿还在手上的 */
function atWear(e){for(const sl of SLOTS)S.eq[sl]=e[sl]&&gearOf(e[sl])?e[sl]:null;recalc();S.hp=Math.min(S.hp,maxHp())}
/* 换上：法宝和两套顺序一起，撤回也一起（ordauto.js aoUndo） */
function atPut(){const R=ATR;if(!R||R.bad)return;if(atSig()!==R.sig||SLOTS.some(sl=>R.e[sl]&&!gearOf(R.e[sl]))){ATR={bad:1};atSync();return}
 const o=aoOth(R.k),r={[R.k]:R.v,[o]:R.o},b0=S.os.b,ob=osGet('b'),out={};if(!b0&&!r.w.same)S.os.b={...ob,sp:[...ob.sp],sn:[...ob.sn]};
 if(R.eq)atWear(R.e);out.b=ordWith('b',()=>aoPut(r.b));out.b.fol=!b0;out.w=ordWith('w',()=>aoPut(r.w));if(R.eq)out.eq=[R.e0,atEqOn()];AOR=out;ATR=null;$('#modal').hidden=true;log(`自动搭配：换了 ${SLOTS.filter(sl=>(R.e0[sl]||0)!==(R.e[sl]||0)).length} 件法宝，出招顺序也换好了。想换回去，点「撤回」`,'good');force=dirty=true}

/* ---------- 界面 ---------- */
/* 按钮：出招顺序下面一个，法宝囊穿戴上方一个（gear=1，撤回也放这里） */
function atBtn(gear){const J=ATJ,un=gear&&AOR&&!AOR.bad&&AOR.eq&&atK(S.eq)===atK(AOR.eq[1])?`<button class="chip" data-ao="undo"${tipA('法宝和两套顺序都换回刚才的样子')}>${ori('undo')}撤回</button>`:'';
 return `<span class="atbx"><button class="chip aog" data-at="open"${tipA(J?'正在搭配，点开看':'从现有的法宝和学会的招里，一起挑出最强的一套\n先给你看换哪几件、换哪些招、强多少，点「换上」才换\n不花灵石，不改铭刻，不卖东西\n也能看手上的法宝、招式都养满时，哪一套最强')}>${ori('fit')}${J?`搭配中<span class="aob atp"><i style="width:${(J.p*100).toFixed(1)}%"></i></span>`:ATR&&!ATR.bad?'搭好了，看看':'自动搭配'}</button>${un}</span>`}
function atClick(k){if(afClick(k))return;if(k==='open')atOpen();else if(k==='go')atGo(OSV);else if(k==='stop')atStop();else if(k==='put')atPut();else if(k==='no'){ATR=null;$('#modal').hidden=true;force=dirty=true}else if(k==='w'||k==='b'){OSV=k;ATR=null;force=dirty=true;atSync()}}
function atOpen(){gflag('fit');if(ATR&&(ATR.bad||atSig()!==ATR.sig))ATR=null;modal('<div id="atm" class="acts0"></div>');$('#mbtn').innerHTML='';$('#mx').hidden=false;atSync();if(ATV==='full')afAuto()}
function atSync(){const h=document.getElementById('atm');if(h&&!$('#modal').hidden)setH(h,ATV==='full'?afBody():atBody())}
const atFoeN=m=>m?m.n:'木桩',atFace=m=>m?sprite(m):ori('pile');
/* 一套的强弱前后：照首领的胜率用时、照妖兽的每只几秒、木桩的每秒伤害 */
function atRes(v,m){const R={...v,foe:m&&m.id,mob:m&&m.id,gain:v.cur?v.d/v.cur-1:0};if(v.A)return aoBossRes(R);if(m)return aoMobRes(R);
 return v.same?`<span class="vch g"${tipA(`试打了 ${v.n} 场，没找到更好的`)}>${ori('dps')}已是最好</span>`:`<span class="vch ${R.gain<0?'y':'g'}"${tipA(`试打了 ${v.n} 场，打的是${DPTIP}`)}>${ori('dps')}<small>每秒伤害</small>${fmt(Math.round(v.cur))} → ${fmt(Math.round(v.d))}<i class="odl ${R.gain<0?'dn':'up'}">${R.gain<0?'▼':'▲'}${pct(Math.abs(R.gain))}</i></span>`}
const atLian=v=>v.lian?`<span class="vch y"${tipA(`「${SPLM[v.lian.id].n}」还没到九层，先多排它，练满了才能进化、才打得最狠\n眼下最快的那套比这套快 ${pct(v.lian.x-1)}`)}>${moveIcon(SPLM[v.lian.id])}先练满${SPLM[v.lian.id].n}</span>`:'';
/* 一个部位：换的画「旧 → 新」，不换的只画现在这件 */
function atSlot(sl,e0,e){const a=gearOf(e0[sl]),b=e?gearOf(e[sl]):a,ch=e&&a!==b,ic=g=>g?`<span class="atg" data-tipk="st:g:${g.u}">${gIc(g,sl)}</span>`:`<span class="atg no">${slotIc(sl)}</span>`;
 return `<div class="ats${ch?' ch':''}"><small>${GSLOTN[sl]}</small><span class="atx">${ch?ic(a)+`<i class="ata">${ori('right')}</i>`:''}${ic(b)}</span><b${b?` style="color:${QC[b.q]}"`:''}>${b?gNm(b):'空着'}</b></div>`}
/* 一排招：图标、名字、占几位，末尾是基础战法 */
function atRow(l,s,bs){return `<div class="atm">${l.map((id,i)=>`<span class="atv"${tipA(`${ordName(id)}（${ORK[aoK(id)]}）${s[i]>1?`\n${hbTip(s[i])}`:''}`)}>${ordIc(id)}<b>${ordName(id)}</b>${s[i]>1?`<i>${ori('hb')}${s[i]}</i>`:''}</span>`).join(`<i class="ata">${ori('right')}</i>`)}<span class="atv bs"${tipA(`基础战法「${ordName(bs)}」：灵力或战意不够时打它`)}>${ordIc(bs)}<b>${ordName(bs)}</b><i>${ori('bs')}</i></span></div>`}
/* 一套顺序：换之前、换之后 */
function atOrd(k,v,m){const o=ordWith(k,()=>{const l=ordOn();return {l:l.map(e=>e.id),s:l.map(e=>e.n||1),b:curBs().id}}),same=!v||aoKey({l:o.l,s:o.s,b:o.b})===aoKey({l:v.l,s:v.s,b:v.b});
 return `<div class="ato"><h4>${ori(OSN[k][1])}${OSN[k][0]}<span class="atf">${atFace(m)}${atFoeN(m)}</span>${v?atRes(v,m)+atLian(v):''}</h4>${same?atRow(o.l,o.s,o.b):`<div class="atq old"><em>现在</em>${atRow(o.l,o.s,o.b)}</div><div class="atq"><em>换成</em>${atRow(v.l,v.s,v.b)}</div>`}</div>`}
function atBody(){const J=ATJ,R=ATR,k=R&&!R.bad?R.k:J?J.k:OSV,o=aoOth(k),foe=k=>ordWith(k,aoFoe),mk=R&&!R.bad?R.mk:J?J.mk:foe(k),mo=R&&!R.bad?R.mo:J?J.mo:foe(o),ok=R&&!R.bad,
 e0=ok?R.e0:atEqOn(),n=ok?SLOTS.filter(sl=>(e0[sl]||0)!==(R.e[sl]||0)).length:0,
 seg=`<div class="atk"><span class="seg" role="tablist">${['w','b'].map(x=>`<button role="tab" aria-selected="${x===k}" class="${x===k?'on':''}" data-at="${x}"${J?' disabled':''}${tipA(`法宝只有一身，照这一套来配\n另一套也会穿着新的这身重排`)}>${ori(OSN[x][1])}${OSN[x][0]}</button>`).join('')}</span>${J||ok?`<span class="vch"${tipA('照它来挑')}>${atFace(mk)}${atFoeN(mk)}</span>`:ordWith(k,aoSel)}</div>`,
 mid=J?`<div class="atr">${ori('fit')}<span class="aob atp"><i style="width:${(J.p*100).toFixed(1)}%"></i></span><small${tipA('在复制出来的存档上真打，不动你的东西\n可以关掉这个窗，算好了按钮上会写')}>已试打 <b class="atn">${fmt(J.n)}</b> 场</small></div>`
  :R&&R.bad?`<div class="atr"><span class="vch y"${tipA('算到一半换了装备、招式或境界')}>${ori('off')}中途有变，再搭一次</span></div>`:ok&&R.none?`<div class="atr"><span class="vch g"${tipA(`试打了 ${fmt(R.v.n+R.o.n)} 场，没找到更强的`)}>${ori('ok')}现在这套已是最好</span></div>`:'';
 return `${afTop()}${seg}${mid}<h4>${icon('gear','#7fd0b8')}法宝${ok&&!R.none?`<span class="vch ${n?'g':''}">${ori('swap')}${n?`换 ${n} 件`:'不用换'}</span>`:''}</h4><div class="atgs">${SLOTS.map(sl=>atSlot(sl,e0,ok?R.e:null)).join('')}</div>
${atOrd(k,ok?R.v:null,mk)}${atOrd(o,ok?R.o:null,mo)}<div class="acts">${J?`<button class="btn" data-at="stop">${ori('out')}停下</button>`:ok&&!R.none?`<button class="btn" data-at="no">${ori('out')}不换</button><button class="btn pri" data-at="put">${ori('ok')}换上</button>`:`<button class="btn pri" data-at="go"${tipA('大约要半分钟到一分钟，战斗照常进行')}>${ori('fit')}${ok||R?'再搭一次':'开始搭配'}</button>`}</div>`}
/* 窗开着时跟着顺序、对手变 */
setInterval(()=>{if(!ATJ&&document.getElementById('atm')&&!PDOWN)atSync()},900);
