/* ===================== 战斗专属队列（v0.141.0） =====================
   斩妖页自己的一条队列，和右栏的挂机队列（S.queue）各排各的。
   S.fq={l:[{id,g:{type:'kill'|'res'|'have',v,item},dn:已斩几只,x:跳过的原因}],on:正在跑,end:斩完后做什么}，正在斩的总是 l 里第一个没标 x 的。
   bf:首领现身先打它；bo:正被插进来打的首领；bx:{地方:1} 这一轮打输过、先不去的首领。
   lk:这一轮算挂机队列的当前一项（由那边的「斩妖」连过来，或在跑时点了「加到挂机队列」），斩完接着做挂机队列的下一项；
   q.r:从头再来时这一轮已斩过，不再斩；q.rd:没连挂机队列时也记着这一轮斩过谁，中途加进挂机队列才知道哪几只不用再斩。
   goalTick 每次先问 fqTick：在跑就由它管，挂机队列等着；在线离线走的是同一段。 */
const FQEND=[['stay','接着斩最后一只'],['loop','从头再来一遍'],['stop','停手'],['cult','回去打坐']];
/* 秘境、妖王、夺传承这类打一场算一场的：不打断，等它完了再说 */
const oneShot=()=>!!(S.dgRun||S.act&&S.act.sk==='combat'&&mapOfMon(S.act.id)<0);
const fqMet=q=>q.g.type==='res'?resLv(q.id)>=q.g.v:q.g.type==='have'?(S.bank[q.g.item]||0)>=q.g.v:(q.dn||0)>=q.g.v;
const fqTxt=q=>{const b=MONM[q.id].boss;return q.g.type==='res'?`研究到${RESN[q.g.v]}`:q.g.type==='have'?`凑够 ${fmt(q.g.v)} 个${ITEMS[q.g.item].n}`:`斩 ${fmt(q.g.v)} ${b?'次':'只'}`};
/* 正在斩的确实是这一项：首领没现身时，在当地刷哪只都算在引它 */
const fqAlive=q=>!!(S.act&&S.act.sk==='combat'&&!S.dgRun&&(S.act.id===q.id||MONM[q.id].boss&&mapOfMon(S.act.id)===mapOfMon(q.id)));
/* [比例, 文字, 预计还要几秒] */
function fqProg(q){const m=MONM[q.id],t=mstat(q.id),sec=t?t.sec:m.boss?40:6,mp=MAPS[mapOfMon(q.id)],lead=m.boss?BOSSN*6:0,now=m.boss&&bossOk(mp)?lead:0;
 if(q.g.type==='res'){const T=resT(m)[q.g.v-1],k=Math.min(T,resK(q.id));return [k/T,`${fmt(k)} / ${fmt(T)}`,Math.max(0,(T-k)*(sec+lead)-now)]}
 if(q.g.type==='have'){const h=S.bank[q.g.item]||0,d=(m.drops||[]).find(x=>x[0]===q.g.item),per=d?d[1]*d[2]*(1+(B.drop||0))*(1+killD(d[0])):0;return [Math.min(1,h/q.g.v),`${fmt(h)} / ${fmt(q.g.v)}`,per>0?Math.max(0,(q.g.v-h)/per*(sec+lead)-now):Infinity]}
 const n=Math.min(q.dn||0,q.g.v);return [n/q.g.v,`${fmt(n)} / ${fmt(q.g.v)}`,Math.max(0,(q.g.v-n)*(sec+lead)-now)]}
/* 插进来打的首领，队列里正好也排着它就一并算上 */
function fqKill(m){const Q=S.fq,q=Q.on&&(Q.bo===m.id?Q.l.find(x=>x.id===m.id&&!x.x):Q.l[0]);if(q&&q.id===m.id)q.dn=(q.dn||0)+1}
/* 「先打首领」：这一项所在的地方首领已现身，先去打它，返回 true */
function fqBoss(q){const Q=S.fq,i=mapOfMon(q.id),b=MAPS[i].boss;if(!Q.bf||!b||b===q.id||(Q.bx||{})[i]||!bossOk(MAPS[i])||fightWhy(b)||!fightStart(b))return false;
 Q.bo=b;log(`战斗队列：${MONM[b].n}现身，先去打它`,'warn');force=true;return true}
/* 单刷（战斗队列没在跑）也一样：斩完手上这只，首领已现身就去打它，打完由 bossKill 接回原来那只。因缺丹、连败退下来时不去。
   S.sbo：自动去打的首领；S.sbx：自动去打却输了的地方，自己再点开打之前不再去 */
function soloBoss(){const a=S.act;if(!S.fq.bf||!a||a.sk!=='combat'||oneShot()||MONM[a.id].boss||fbkNow())return false;const i=mapOfMon(a.id),b=MAPS[i].boss;
 if(!b||S.sbx===i||!bossOk(MAPS[i])||fightWhy(b)||!fightStart(b))return false;S.sbo=b;if(!gains)log(`${MONM[b].n}现身，先去打它`,'warn');return true}
/* 自动去打的首领打输或撤离：不停手，养好伤回去接着斩原来那只 */
function soloBack(m,dead){if(S.fq.on||S.dgRun||!S.sbo||S.sbo!==m.id||!S.act||S.act.id!==m.id)return false;const i=mapOfMon(m.id),id=backMon(MAPS[i]),hp=dead?0:clamp(S.hp/maxHp(),0,1);
 S.act={sk:'combat',id};resetC();C.heal=20*(1-hp);S.sbo=S.bossFrom=S.bossLoop=null;S.sbx=i;log(`打不过${m.n}，先不去了，接着斩${MONM[id].n}`,'warn');force=true;return true}
/* 做满的一项：从头再来就排到最后，否则划掉（传进来时已不在队列里） */
const fqDone=q=>{if(S.fq.end==='loop'&&q.g.type==='kill'){q.dn=0;S.fq.l.push(q);if(S.fq.lk)q.r=1;/* 挂机队列连过来的只斩一轮，单子留着下次用 */else{q.rd=1;if(S.fq.l.every(x=>x.x||x.rd))S.fq.l.forEach(x=>delete x.rd)}}};
const fqFresh=q=>{delete q.x;delete q.r;delete q.rd};
/* 从第一个还能斩的开始；已经够数的直接划掉，去不了的标上原因跳过 */
function fqRun(){const Q=S.fq;Q.bo=null;if(selfMarch()){Q.on=0;log('宗主亲征中，战斗队列先停着','warn');return}
 for(;;){const i=Q.l.findIndex(q=>!q.x&&!q.r);if(i<0)return fqEnd();const q=Q.l.splice(i,1)[0];
  if(fqMet(q)){log(`战斗队列：${MONM[q.id].n}已${fqTxt(q)}`,'good');fqDone(q);continue}
  Q.l.unshift(q);const w=koSkip(q.id)?'打输了':fightWhy(q.id);if(!w&&fqBoss(q)){Q.on=1;return}if(w||!fightStart(q.id)){q.x=w||'现在打不了';continue}
  if(!MONM[q.id].boss)S.bossLoop=null;/* 指名斩哪只就只斩那只，中途不被带去打首领 */
  Q.on=1;log(`战斗队列：开始斩${MONM[q.id].n}（${fqTxt(q)}）`,'');force=true;return}}
/* 斩完：挂机队列里有等着的就去做，否则照「斩完后」 */
function fqEnd(){const Q=S.fq,lk=Q.lk,x=Q.l.filter(q=>q.x).length;Q.on=Q.lk=0;Q.l.forEach(q=>{delete q.r;delete q.rd});force=true;log(`战斗队列斩完了${x?`，${x} 只没打过，留在队列里`:''}`,'good');
 const more=S.queue.length||(S.pend||[]).length;
 /* 最后一只是打输停下的：没别的可做就静候，不接着斩、不从头再来（自己选了「回去打坐」的照旧） */
 if(!S.act&&S.ko&&!more&&Q.end!=='cult'){stop();return}
 if(lk||more){fqNext();return}
 if(Q.end==='stop'){stop();return}
 if(Q.end!=='cult'&&S.act)return;
 if(!canDo(ALLACT.x1))qStart('x1');else stop()}
/* 回到挂机队列做下一项；「原来的事」还是排队之前那件，不记成最后斩的妖兽 */
function fqNext(){S.goal=null;C.qkeep=1;try{nextInQueue()}finally{C.qkeep=0}}
/* 挂机队列轮到「斩妖」：连到战斗队列。空的就跳过 */
function fqLink(){const Q=S.fq;if(!Q.l.length){log('队列：跳过「斩妖」，战斗队列是空的','warn');return false}
 if(selfMarch()){log('队列：跳过「斩妖」，宗主亲征中','warn');return false}
 qRemember();S.goal=null;Q.l.forEach(fqFresh);Q.bx={};Q.lk=1;Q.on=1;fqRun();return true}
const fqLinked=()=>S.queue.some(q=>q.id===FQID)||!!(S.fq.on&&S.fq.lk);
/* 加到挂机队列：没在跑就在末尾排上「斩妖」；正在跑就把这一轮当成挂机队列的当前一项，斩完接着做下一项 */
const fqCan=()=>fqLinked()||qSlots()<QMAX;
function fqLinkAdd(){const Q=S.fq;if(fqLinked())return true;
 if(!fqCan()){log('挂机队列已满','warn');window.QFL=performance.now();setTimeout(()=>{force=true;dirty=true},1700);return false}
 if(Q.on){Q.lk=1;Q.l.forEach((q,i)=>{if(q.rd&&i)q.r=1;delete q.rd});log('已加到挂机队列：斩完这一轮接着做下一项','');force=true;return true}
 if(!qAdd({id:FQID,g:{type:'fq'}}))return false;log('已加到挂机队列：轮到「斩妖」时跑战斗队列','');return true}
function fqSkip(why){const Q=S.fq,q=Q.l.shift();q.x=why;Q.l.push(q);log(`战斗队列：${why}，先跳过${MONM[q.id].n}`,'warn');fqRun()}
/* 返回 true：战斗队列在管，挂机队列这一下不动 */
function fqTick(){const Q=S.fq,d=C.fqd,k=C.cycK;C.fqd=0;if(!Q.on){Q.bo=null;Q.lk=0;return false}C.cyc=C.cycK=C.qgo=0;
 if(oneShot())return true;
 if(C.fqw){C.fqw=0;fqRun();return true}
 const q=Q.l[0];if(!q||q.x){Q.on=0;Q.bo=null;return false}
 if(Q.bo){const b=MONM[Q.bo],i=b?mapOfMon(Q.bo):-1;if(i<0){fqRun();return true}if(S.act&&S.act.sk==='combat'){if(S.act.id===Q.bo)return true;if(mapOfMon(S.act.id)===i){fqRun();return true}}
  if(!S.act&&d===1){(Q.bx=Q.bx||{})[i]=1;log(`战斗队列：打不过${b.n}，这一轮先不去了，接着斩${MONM[q.id].n}`,'warn');fqRun();return true}}
 if(!S.act){if(d===2){fqRun();return true}if(d===1){const k=C.koNow;C.koNow=null;if(k)Q.l.forEach(x=>{if(x!==q&&x.id===k)x.x='打输了'});fqSkip(k?'打输了':'打不过或撤离了');return true}Q.on=0;Q.bo=null;return false}
 const f=S.fbk;if(f&&f.w==='丹'&&f.f===q.id&&f.to===S.act.id){S.fbk=null;fqSkip('疗伤丹用尽');return true}
 if(!fqAlive(q)){Q.on=0;Q.bo=null;return false}
 if(MONM[q.id].boss&&S.act.id!==q.id&&S.bossLoop==null)S.bossLoop=mapOfMon(q.id);
 if(k&&fqBoss(q))return true;
 if(fqMet(q))fqRun();
 return true}
/* 开始：正在做的挂机队列那一项放回队首（带着剩下的次数），斩完再接着做 */
function fqStart(){const Q=S.fq,g=S.goal;if(!Q.l.length)return;Q.l.forEach(fqFresh);Q.bx={};
 if(oneShot()){Q.on=1;C.fqw=1;log('这一场打完就开始战斗队列','');force=true;return}
 if(g&&goalAlive(g)){const {type,v,item}=g,left=type==='n'?v-(g.done||0):type==='kill'?v-((S.kills[g.id]||0)-(g.k0||0)):v;
  S.queue.unshift({id:g.id,...(g.f?{f:1}:{}),g:{type,...(v!=null?{v:type==='n'||type==='kill'?Math.max(1,left):v}:{}),...(item?{item}:{})}})}
 S.goal=null;fqRun()}
function fqPause(){S.fq.on=S.fq.lk=0;C.fqw=0;force=true;if(oneShot())return;stop();/* 挂机队列有等着的就接着做它 */if(S.queue.length||(S.pend||[]).length)fqNext()}
/* 加一项。first：插到最前面马上去斩 */
function fqAdd(id,g,first){const Q=S.fq;if(Q.l.length>=FQMAX){log('战斗队列已满','warn');return false}
 const q={id,g,dn:0};if(first){Q.l.unshift(q);fqStart()}else{Q.l.push(q);log(`已排进战斗队列：${MONM[id].n}（${fqTxt(q)}）`,'');
 /* 闲着、或只是随手在斩妖，就马上开始；在做别的事时只排着 */if(!Q.on&&!oneShot()&&(!S.act||S.act.sk==='combat'&&!goalAlive(S.goal)))fqStart()}force=true;return true}

/* ---------- 斩妖页顶上的队列条 ---------- */
const clockI='<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="10" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 7v4l3 2M8 2h4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>';

function fqTile(q,i){const m=MONM[q.id],[p,tx,eta]=fqProg(q),on=S.fq.on&&!i&&!q.x&&fqAlive(q),mp=MAPS[mapOfMon(q.id)],ld=m.boss&&!bossOk(mp),n=S.fq.l.length;
 const tip=`${m.n} · ${fqTxt(q)}${isFinite(eta)?`\n约 ${tFmt(eta)}`:''}${ld?`\n首领还没现身：先在${mp.n}引它出来 ${bossC(mp)} / ${BOSSN}`:''}${q.x?`\n上次跳过：${q.x}\n点「开始」会再试`:''}`;
 const gi=q.g.type==='res'?icon('slip','#c9a6ff'):q.g.type==='have'?icon(ITEMS[q.g.item].ic,ITEMS[q.g.item].c):'';
 return `<div class="fqi ${on?'on':''} ${q.x?'x':''}" data-aid="fq${i}:${q.id}"${tipA(tip)}>${sprite(m)}<div class="fqb"><b>${m.n}</b><span class="fqn">${gi}${tx}</span><i class="fgbar"><i style="width:${(p*100).toFixed(1)}%"></i></i>${ld&&on?`<i class="fgbar ld"><i style="width:${bossC(mp)/BOSSN*100}%"></i></i>`:''}</div>
<span class="fqc"><button data-fqm="${i}:-1" ${i?'':'disabled'} aria-label="往前挪">${chev('up')}</button><button data-fqm="${i}:1" ${i<n-1?'':'disabled'} aria-label="往后挪">${chev('dn')}</button><button data-fqx="${i}" aria-label="移出战斗队列">${crossI}</button></span></div>`}
const linkI='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6.5 9.5l3-3M7 4.5l1.3-1.3a2.7 2.7 0 0 1 3.9 3.9L11 8.3M9 11.5l-1.3 1.3a2.7 2.7 0 0 1-3.9-3.9L5 7.7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const crownI='<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M2.5 6l4 3.5L10 4l3.5 5.5 4-3.5-1.5 9h-12z" fill="#f2b632"/></svg>';
/* 插进来打的首领：摆在最前面，打完自己消失 */
function fqBossTile(){const m=MONM[S.fq.bo];return `<div class="fqi on bs" data-aid="fqbo"${tipA(`${m.n}现身，先打它；打完接着斩${MONM[S.fq.l[0].id].n}`)}>${sprite(m)}<div class="fqb"><b>${m.n}</b><span class="fqn">${crownI}现身</span></div></div>`}
/* 「排妖兽」下拉：打得了的妖兽，一处地方一页，按小地方分段，首领排在最后；选中就弹出设目标的窗 */
function fqPick(mi){const maps=MAPS.map((mp,i)=>{const l=(mp.zs||[{n:mp.n,mons:mp.mons}]).flatMap(z=>z.mons.map(id=>[id,z.n])).concat([[mp.boss,'首领']]).filter(([id])=>!fightWhy(id));
  return l.length?`<optgroup label="${mp.n}" data-mon="${mp.boss}"${i===mi?' data-on="1"':''}>${l.map(([id,c])=>`<option value="${id}" data-mon="${id}" data-cat="${c}"${id===mp.boss?` data-sub="${bossOk(mp)?'已现身':`${bossC(mp)} / ${BOSSN}`}"`:''}>${MONM[id].n}</option>`).join('')}</optgroup>`:''}).join('');
 return maps?`<select id="fqPick" data-tabs="1" aria-label="排妖兽"><option value="" disabled selected data-ic="cross|#7fd0b8" data-cls="klph">排妖兽</option>${maps}</select>`:''}
function fqPanel(mi){const Q=S.fq,n=Q.l.length,on=Q.on,bxs=(on?Object.keys(Q.bx||{}):S.sbx!=null?[S.sbx]:[]).map(i=>MONM[MAPS[i].boss].n).join('、');
 return `<div class="fqp ${on?'run':''}"><div class="fqh">${sysIcon('combat')}<b${tipA('依次斩这些妖兽，做满一项自动斩下一项，离线也算。\n可以加到右栏的挂机队列：那边轮到「斩妖」就跑这里，斩完接着做下一项。\n你去做别的事时它停下并记住进度。\n打不过的会先跳过。')}>战斗队列</b><span class="tool">${n} / ${FQMAX}</span>${fqPick(mi)}
${n?`<button class="btn sm ${on?'':'pri'}" data-fqgo="${on?0:1}">${on?'暂停':'开始'}</button>`:''}<button class="fgc fqbf ${Q.bf?'on':''}" data-fqbf="1" aria-pressed="${!!Q.bf}"${tipA(`先打首领：${Q.bf?'开着':'关着'}\n排队斩妖、单刷一只都算：首领一现身就先去打它，打完回来接着斩原来那只。\n打输了先不再去，点「开始」或重新点那只妖兽会再试。${bxs?`\n先不去：${bxs}`:''}`)}>${crownI}先打首领</button>${n?`${fqLinked()?`<span class="vch"${tipA('挂机队列轮到斩妖时跑这条队列，斩完接着做下一项')}>${linkI}已在挂机队列</span>`:`<button class="btn sm fqlk" data-fqlink="1"${tipA(on?'把正在斩的这一轮算进右栏的挂机队列：斩完自动接着做那边的下一项':'在右栏的挂机队列末尾排上「斩妖」：轮到它时跑这条战斗队列，斩完自动接着做下一项')}>${linkI}加到挂机队列</button>`}<label class="fqe"><span>斩完后</span><select id="fqEnd">${FQEND.map(([k,t])=>`<option value="${k}" ${Q.end===k?'selected':''}>${t}</option>`).join('')}</select></label><button class="btn sm" data-fqclr="1">清空</button>`:''}</div>
${n?`<div class="fql">${on&&Q.bo&&MONM[Q.bo]?fqBossTile():''}${Q.l.map(fqTile).join('')}</div>`:''}</div>`}
/* 右栏挂机队列末尾：战斗队列里有东西、还没加进来时，给一行一点就加 */
const fqAddRow=()=>S.fq.l.length&&!fqLinked()?`<button type="button" class="qi2 fqar" data-fqlink="1"${tipA(S.fq.on?'把正在斩的这一轮算进挂机队列：斩完自动接着做下一项':'在末尾排上「斩妖」：轮到它时跑斩妖页的战斗队列，斩完自动接着做下一项')}><span class="qic2">${sysIcon('combat')}</span><span>＋ 斩妖（战斗队列 ${S.fq.l.length} 项）</span></button>`:'';
/* 挂机队列里的「斩妖」一项：摆出战斗队列的头像，在跑时带正在斩的进度；点头像去斩妖页 */
function fqLinkItem(i,cur){const Q=S.fq,h=cur&&Q.l[0],bo=cur&&Q.bo&&MONM[Q.bo],p=h&&!bo?fqProg(h):null,last=S.queue.length-1;
 return `<div class="qi2 ${cur?'on':''}"><div class="qh2"><span class="qic2">${sysIcon('combat')}</span><b>斩妖</b>
${cur?`<button class="x" data-fqskip="1" aria-label="结束这一项，转下一项" data-tip="结束这一项，转下一项">${crossI}</button>`:`<span class="qmv"><button data-qup="${i}" ${i===0?'disabled':''} aria-label="上移">${chev('up')}</button><button data-qdn="${i}" ${i===last?'disabled':''} aria-label="下移">${chev('dn')}</button></span><button class="x" data-qrm="${i}" aria-label="移出队列">${crossI}</button>`}</div>
<button type="button" class="qfs" data-go="combat"${tipA(Q.l.length?`轮到时跑斩妖页的战斗队列：\n${Q.l.map(q=>`${MONM[q.id].n} · ${fqTxt(q)}${q.x?'（跳过）':''}`).join('\n')}`:'战斗队列还空着，去斩妖页排几只')}>${Q.l.length?Q.l.map((q,j)=>`<span class="${cur&&!j&&!bo?'on':''} ${q.x?'x':''}">${sprite(MONM[q.id])}</span>`).join(''):`<small>${clockI} 还没排妖兽</small>`}</button>
${bo?`<div class="qp2"><span class="tool">${crownI} ${bo.n}现身</span></div>`:p?`<div class="qp2"><span class="qb"><i style="width:${Math.round(p[0]*100)}%"></i></span><span class="tool">${MONM[h.id].n} ${p[1]}${isFinite(p[2])?' · 约 '+tFmt(p[2]):''}</span></div>`:''}</div>`}
document.addEventListener('change',e=>{const t=e.target;if(t.id==='fqEnd'){S.fq.end=t.value;dirty=true}
 else if(t.id==='fqPick'){const id=t.value;t.selectedIndex=0;if(t._sync)t._sync();if(id)fightGoal(id)}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset,Q=S.fq;
 /* 自己点了某只妖兽：听玩家的，队列停下，进度留着 */if(d.fight){if(!oneShot())Q.on=0;return}
 let hit=true;
 if(d.qf)fightGoal(d.qf);
 else if(d.fgt){FG.t=d.fgt;fgDraw()}
 else if(d.fgs){const i=d.fgs.indexOf(':'),k=d.fgs.slice(0,i),v=d.fgs.slice(i+1);FG[k]=k==='item'?v:+v;fgDraw()}
 else if(d.fqa||d.fqn){const g=fgRead(),q={id:FG.id,g,dn:0};if(fqMet(q)){log(`${MONM[q.id].n}已经${fqTxt(q)}，不用再排`,'warn');return}if(fqAdd(FG.id,g,!!d.fqn))$('#modal').hidden=true}
 else if(d.fqq){const g=fgRead(),q={id:FG.id,g,dn:0};if(fqMet(q)){log(`${MONM[q.id].n}已经${fqTxt(q)}，不用再排`,'warn');return}
  if(Q.l.length>=FQMAX)log('战斗队列已满','warn');else if(fqCan()){Q.l.push(q);log(`已排进战斗队列：${MONM[q.id].n}（${fqTxt(q)}）`,'');fqLinkAdd();$('#modal').hidden=true}else log('挂机队列已满','warn')}
 else if(d.fqlink)fqLinkAdd();
 else if(d.fqskip){Q.on=Q.lk=0;fqNext()}
 else if(d.fqgo!==undefined)+d.fqgo?fqStart():fqPause();
 else if(d.fqbf){Q.bf=Q.bf?0:1;S.sbx=null;if(!Q.bf&&!Q.on)S.bossLoop=null}
 else if(d.fqclr){if(Q.on)fqPause();Q.l=[]}
 else if(d.fqx!==undefined){const i=+d.fqx,run=Q.on&&!i&&!oneShot();Q.l.splice(i,1);if(run)fqRun()}
 else if(d.fqm){const [i,s]=d.fqm.split(':').map(Number),j=i+s;if(Q.l[j]){[Q.l[i],Q.l[j]]=[Q.l[j],Q.l[i]];if(Q.on&&!oneShot()&&(!i||!j))fqRun()}}
 else hit=false;
 if(hit){e.stopPropagation();force=true;dirty=true}},true);

/* 斩妖的目标：四张图标卡选一种（斩几只、研究到哪层、凑材料、不限），细项也点图标 */
let FG=null;
function fightGoal(id){const m=MONM[id];if(!m)return;FG={id,t:'kill',n:m.boss?1:50,lv:5,item:(dropSee(m)[0]||[])[0]||'',q:100};modal(`<div id="fgb">${fgHtml()}</div>`,null,'','关闭');$('#modal').hidden=false}
const FGN=b=>b?[1,3,5,10]:[10,30,50,100,300];
function fgHtml(){const m=MONM[FG.id],b=!!m.boss,mp=MAPS[mapOfMon(m.id)],why=fightWhy(m.id),T=resT(m),k=resK(m.id),l=resLv(m),outs=[...new Set(dropSee(m).map(d=>d[0]))],t=FG.t,u=b?'次':'只';
 const tile=(k,ic,n,tip)=>`<button type="button" class="fgt ${t===k?'on':''}" data-fgt="${k}" aria-pressed="${t===k}"${tipA(tip)}>${ic}<b>${n}</b></button>`;
 const num=(key,v)=>`<label class="fgn"><input id="fg_${key}" data-fgi="${key}" type="number" min="1" value="${v}" aria-label="数量"><span>${key==='n'?u:'个'}</span></label>`;
 const chips=(key,l)=>l.map(x=>`<button type="button" class="fgc ${FG[key]===x?'on':''}" data-fgs="${key}:${x}">${x}</button>`).join('');
 const sub=t==='kill'?`<div class="fgr">${num('n',FG.n)}${chips('n',FGN(b))}</div>`
 :t==='res'?`<div class="fgl" role="group" aria-label="研究到哪一层">${T.map((x,i)=>`<button type="button" class="fgv ${i<l?'d':''} ${FG.lv===i+1?'on':''}" data-fgs="lv:${i+1}" ${i<l?'disabled':''}${tipA(`累计斩 ${fmt(x)} ${u}\n${RESD[i]}`)}><i style="--p:${clamp(k/x,0,1)}"></i><b>${RESN[i+1]}</b><small><span>${fmt(Math.min(k,x))} / </span>${fmt(x)}</small></button>`).join('')}</div>`
 :t==='have'?`<div class="fgr">${outs.map(i=>`<button type="button" class="fgi ${FG.item===i?'on':''}" data-fgs="item:${i}" data-tipk="item:${i}" aria-label="${ITEMS[i].n}">${icon(ITEMS[i].ic,ITEMS[i].c)}<small>${fmt(S.bank[i]||0)}</small></button>`).join('')}</div><div class="fgr">${num('q',FG.q)}${chips('q',[50,100,300])}</div>`:'';
 const lead=b&&mp&&!bossOk(mp)?`<span class="fgb2"${tipA(`首领还没现身：会先在${mp.n}斩满 ${BOSSN} 只引它出来，再去打它`)}>${sprite(MONM[farmMon(mp)||loopMon(mp)])}<i class="fgbar"><i style="width:${bossC(mp)/BOSSN*100}%"></i></i><small>${bossC(mp)} / ${BOSSN}</small></span>`:'';
 return `<div class="fgh">${sprite(m)}<h3>${m.n}</h3>${lead}</div>${why?`<p class="tool bad">${why}</p>`:''}
<div class="fgts">${tile('kill',sysIcon('combat'),b?'斩首领':'斩几只',b?`斩满几次就转下一项；没现身会先引它出来`:'斩满数就转下一项')}${l<5?tile('res',icon('slip','#c9a6ff'),'研究',`累计斩杀到选定的研究层次就转下一项`):''}${outs.length?tile('have',icon('bag','#d9b07a'),'凑材料','储物袋里凑够数就转下一项'):''}</div>
${sub}<div class="acts fga"><button class="btn pri" data-fqn="1">${sysIcon('combat')}立刻去斩</button><button class="btn" data-fqa="1"${tipA(`战斗队列最多 ${FQMAX} 项，和右栏的挂机队列分开`)}>${clockI}排进战斗队列 ${S.fq.l.length} / ${FQMAX}</button><button class="btn" data-fqq="1"${tipA('排进战斗队列，并在右栏的挂机队列里排上「斩妖」：轮到它时跑战斗队列，斩完接着做下一项')}>${linkI}排进去，并加到挂机队列</button></div>`}
const fgDraw=()=>{const e=$('#fgb');if(e)e.innerHTML=fgHtml()};
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.fgi;if(k&&FG){FG[k]=Math.max(1,Math.floor(+e.target.value)||1);document.querySelectorAll(`[data-fgs^="${k}:"]`).forEach(x=>x.classList.toggle('on',x.dataset.fgs===`${k}:${FG[k]}`))}});
const fgRead=()=>FG.t==='kill'?{type:'kill',v:FG.n}:FG.t==='res'?{type:'res',v:FG.lv}:{type:'have',item:FG.item,v:FG.q};
