/* ===================== 备药（规格 52，v0.197.0） =====================
   斩妖页「疗伤」格旁边一个按钮：选挂几小时，按最近实测的每小时耗丹算要几颗，
   缺的连采药带炼丹一起排进挂机队列（planItems），做完照「做完后」的设置回来接着斩。 */
const PREPH=[1,2,4,8,12,24];let PREPT=4;
/* 最近每小时吃几颗：正在斩的那只，没在斩就看上次斩的 */
function prepRate(){const id=S.act&&S.act.sk==='combat'&&!S.dgRun?S.act.id:S.meta.lastFoe,m=MONM[id];if(!m)return null;
 const t=(MSTAT[id]||[]).length>=5?mstat(id):null,r=mrec(id);return t?{m,ph:t.ph}:r&&r.ph!=null?{m,ph:r.ph}:null}
/* 要几颗（连保留数）、手里几颗、要做的事、共几秒 */
function prepCalc(h){const R=prepRate(),f=S.food;if(!R||!f||!ITEMS[f])return null;const n=Math.ceil(R.ph*h)+(R.ph>0?potC().hk:0),{plan,miss}=planItems([[f,n]]);
 return {...R,f,n,have:S.bank[f]||0,plan,miss,t:plan.reduce((a,x)=>a+effA(ALLACT[x.id]).d*x.g.v,0)}}
function prepModal(){const P=prepCalc(PREPT),f=S.food&&ITEMS[S.food];
 const why=!f?'先在「疗伤」格放一种疗伤丹':!P?'先斩几只妖兽，才算得出每小时吃多少颗':P.ph<=0?`斩${P.m.n}最近没吃过丹，不用备`:!P.plan.length?(P.miss.length?`${P.miss.join('、')}现在炼不出来，换一种疗伤丹`:'手里的已经够了'):'';
 const row=(ic,k,v)=>`<div class="pvr">${ic}<span>${k}</span><b>${v}</b></div>`,pi=f?icon(f.ic,f.c):icon('pill','#f28aa0');
 modal(`<h3 class="xmh">${pi}备药</h3><div class="pvh" role="group" aria-label="挂几小时">${PREPH.map(h=>`<button class="chip${h===PREPT?' on':''}" data-preph="${h}">${msi('clock')}${h} 时</button>`).join('')}</div>
${P&&P.ph>0?`<div class="pvl">${row(sprite(P.m),`斩${P.m.n}每小时吃`,`${n2(P.ph)} 颗`)}${row(pi,`${f.n}要备`,`${fmt(P.n)} 颗`)}${row(icon('bag','#c9a26a'),'手里',`${fmt(P.have)} 颗`)}</div>`:''}
${P&&!why?`<div class="pvq">${P.plan.map(x=>{const a=ALLACT[x.id],o=Object.keys(a.out)[0];return `<span data-tipk="act:${x.id}">${icon(ITEMS[o].ic,ITEMS[o].c)}${actName(a)}<b>×${fmt(x.g.v)}</b></span>`}).join('')}<span class="pvt"${tipA('按现在的快慢算，做完这些要多久')}>${msi('clock')}${effT(P.t)}</span></div>${fqWait()?`<p class="pvw">${msi('clock')}${fqWait()}</p>`:''}`:`<p class="tool">${why}</p>`}
<div class="acts"><button class="btn pri" data-prepgo="1" ${why?'disabled':''}>排进队列</button></div>`)}
function prepGo(){const P=prepCalc(PREPT);if(!P||!P.plan.length)return;const r=qAddBulk(P.plan);log(`备药：${ITEMS[P.f].n}备到 ${fmt(P.n)} 颗，已排进队列 ${r.q} 项${r.p?`、待排 ${r.p} 项`:''}${fqWait()?'；'+fqWait():''}`,'good');if(!S.act)nextInQueue();force=true}
const prepBtn=()=>{const P=prepRate();return `<button class="auc prp" data-prep="1" aria-label="备药"${tipA(`备药\n选挂几小时，按最近吃丹的快慢算要几颗，把采药和炼丹排进队列${P&&P.ph>0?`\n斩${P.m.n}每小时吃 ${n2(P.ph)} 颗`:''}`)}><svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M8 13h13v13q0 3-3 3h-7q-3 0-3-3z" fill="#f0e4cc"/><path d="M7 8h15v5H7z" fill="#c8402f"/><path d="M11 21h7M14.5 17.5v7" stroke="#c8402f" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="22" r="7" fill="#17352f" stroke="#8fe0c8" stroke-width="1.8"/><path d="M24 18v4l3 2" stroke="#8fe0c8" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg><small>备药</small></button>`};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-prep],[data-preph],[data-prepgo]');if(!b||b.disabled)return;const d=b.dataset;
 if(d.prep)prepModal();else if(d.preph){PREPT=+d.preph;prepModal()}else{prepGo();$('#modal').hidden=true;dirty=true;render()}});
