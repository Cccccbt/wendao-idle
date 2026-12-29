/* ===================== 妖宝碎片的界面（规格 64） =====================
   一件专属妖宝对一只妖兽。炼器卡：妖兽头像加三色进度条；妖兽卡：能合的妖宝和进度；储物袋：碎片收成一格。
   数从 core.js 的 zsPlan 取；说明都在悬停里。 */
const zsMid=a=>Object.keys(a.in)[0].slice(4);
/* 三色：本只、通用、别的妖兽折算（三片顶一片，点了才扣，所以画斜纹） */
function zsBar(P){const w=n=>Math.max(0,Math.min(100,n/ZSNEED*100)),a=Math.min(ZSNEED,P.o),b=Math.min(ZSNEED-a,P.g),c=Math.min(ZSNEED-a-b,P.k);
 return `<i class="zsp3"><u class="a" style="width:${w(a)}%"></u><u class="b" style="width:${w(b)}%"></u><u class="c" style="width:${w(c)}%"></u></i>`}
function zsRow(a){const m=zsMid(a),i='zsp_'+m,P=zsPlan(i),n=P.o+P.g,ok=n>=ZSNEED;
 return `<span class="zsb${ok?' ok':''}" data-tipk="sv:zs:${m}"><span class="zsm" role="button" tabindex="0" data-zsm="${m}" data-tipk="sv:zsm:${m}" aria-label="去斩${MONM[m].n}">${sprite(MONM[m])}</span>${zsBar(P)}<em>${fmt(n)} / ${ZSNEED}</em></span>`}
/* 只差碎片、别的妖兽的又够补：卡底「材料不足」换成这个 */
const zsAlt=a=>{if(!a.zs)return '';const i='zsp_'+zsMid(a),P=zsPlan(i);return P.lack&&P.k>=P.lack&&Object.keys(a.in).every(k=>k===i||has(k,a.in[k]))?`<span class="zsx" role="button" tabindex="0" data-zsx="${a.id}" data-tipk="sv:zsx:${a.id}">${zsXI}用别的补</span>`:''};
const zsXI='<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M2 5h9M8.500 2.200L11.500 5 8.500 7.800M14 11H5M7.500 8.200L4.500 11l3 2.800" stroke="currentColor" stroke-width="1.700" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* 妖兽卡上：能合哪几件、碎片攒了几片 */
function zsMon(x){const z=ZSBY[x.id];if(!z)return '';const P=zsPlan('zsp_'+x.id),n=P.o+P.g;
 return `<span class="zmn${n>=ZSNEED?' ok':''}" data-tipk="sv:zs:${x.id}">${z.g.map(b=>`<span class="zmg">${gArtIc(b)}</span>`).join('')}<em>${fmt(n)} / ${ZSNEED}</em></span>`}
const zsWhere=m=>{const i=mapOfMon(m),z=MAPS[i].zs[zOfMon(m)];return `${MAPS[i].n} · ${z.n}`};
const zsRate=m=>{const x=MONM[m],o=dropList(x).find(o=>o.id==='zsp_'+m);return o?dropPct(x,o):''};
const zsDot=k=>`<i class="zdt ${k}"></i>`;
SV.zs=m=>{const z=ZSBY[m],i='zsp_'+m,P=zsPlan(i),G=zspGen(i),s=P.lack;
 return tpH(`${icon(ITEMS[i].ic)} ${ITEMS[i].n}`,`合${z.g.map(b=>`「${GEAR[b].n}」`).join('或')}`)
 +tpR(zsDot('a')+MONM[m].n+'的',`${fmt(P.o)} 片`)+tpR(zsDot('b')+'通用的',`${fmt(P.g)} 片`)+tpR(zsDot('c')+`别的妖兽的 ${fmt(P.x)} 片`,`能顶 ${fmt(P.k)} 片`)
 +tpP(`合一件要 ${ZSNEED} 片，先扣本只的，再扣通用的。`+(s>0?`还差 ${s} 片。`:''))
 +tpP(`${REALMS[z.t].n}别的妖兽的碎片 ${ZSALT} 片顶一片，要点「用别的补」才会扣。`,'dim')
 +tpR(MONM[m].n,zsWhere(m))+tpR('一只掉一片的几率',zsRate(m))+((S.zsf||{})[m]?'':tpP(`头一回斩掉多给 ${ZSF[z.t]} 片。`,'hint'))};
SV.zsm=m=>{const w=fightWhy(m);return tpH(MONM[m].n,zsWhere(m))+tpR('一只掉一片的几率',zsRate(m))+tpP(w||'点一下去斩妖页找它。',w?'':'hint')};
SV.zsx=id=>{const P=zsPlan('zsp_'+zsMid(ALLACT[id]),ZSNEED,1);return tpH('用别的碎片补',`${ZSALT} 片顶一片`)+P.use.map(([i,n])=>tpR(ITEMS[i].n,`扣 ${n} 片`)).join('')+tpP('只管这一件，点开确认了才扣。','hint')};
/* 合之前写明各扣几片 */
function zsAsk(id){const a=ALLACT[id],P=zsPlan('zsp_'+zsMid(a),ZSNEED,1);if(!P.ok)return;const o=Object.entries(a.in).filter(([i])=>!isZsp(i)),lack=o.find(([i,n])=>!has(i,n));
 modal(`<h3>用别的碎片合「${GEAR[a.gear].n}」</h3><div class="zsuse">${P.use.map(([i,n])=>`<span class="cell" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)}<i>${ITEMS[i].n}</i><b>扣 ${n} 片</b><small>剩 ${fmt((S.bank[i]||0)-n)}</small></span>`).join('')}${o.map(([i,n])=>`<span class="cell${has(i,n)?'':' no'}" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)}<i>${ITEMS[i].n}</i><b>扣 ${n}</b><small>${has(i,n)?`剩 ${fmt((S.bank[i]||0)-n)}`:`有 ${fmt(S.bank[i]||0)}`}</small></span>`).join('')}</div><p class="tool">别的妖兽的碎片 ${ZSALT} 片顶一片。只合这一件，合之前再攒到的碎片会先用。</p><div class="acts"><button class="btn pri" data-zsgo="${id}" ${lack?'disabled':''}>${lack?`缺少${ITEMS[lack[0]].n}`:'合这一件'}</button></div>`,null,'','关闭');$('#modal').hidden=false}
function zsGo(id){const a=ALLACT[id];S.zsAlt=id;if(S.act&&S.act.id===id){S.goal={id,type:'n',v:1,done:0};return}if(!startGoal(id,{type:'n',v:1})){delete S.zsAlt;log(canDo(a)||'现在合不了','warn')}}
/* ---------- 储物袋：碎片收成一格 ---------- */
const ZSPK='@zsp';
/* 一排里不止一种碎片，就只留一格 */
const zsFold=l=>{const z=l.filter(isZsp);if(z.length<2)return l;const f=l.indexOf(z[0]);return l.filter((k,i)=>!isZsp(k)||i===f).map(k=>isZsp(k)?ZSPK:k)};
const zsSlot=z=>{const n=z.reduce((s,k)=>s+S.bank[k],0),t=Math.max(...z.map(zsTr));return `<button class="slot ${sel===ZSPK||sel&&isZsp(sel)?'on':''}" data-sel="${ZSPK}" data-tipk="sv:zsb" aria-label="妖宝碎片">${icon('zsp'+(t+1))}<em>${n>=1e4?Math.floor(n/1e3)+'k':n}</em></button>`};
const zsTr=k=>isZspM(k)?ZSBY[k.slice(4)].t:+k[3]-1;
const zsOwn=()=>Object.keys(ITEMS).filter(k=>isZsp(k)&&S.bank[k]>0);
SV.zsb=()=>{const z=zsOwn();return tpH('妖宝碎片',`${z.length} 种`)+[4,3,2,1,0].filter(t=>z.some(k=>zsTr(k)===t)).map(t=>tpR(REALMS[t].n,`${fmt(z.filter(k=>zsTr(k)===t).reduce((s,k)=>s+S.bank[k],0))} 片`)).join('')+tpP('点开看各是哪只妖兽的。','hint')};
/* 点开以后：按境界一排排列，最近的境界在上 */
function zsBag(z,cur){return `<div class="det zsdet"><button class="mx bx" data-sel="-" aria-label="关闭">${crossI}</button>${icon('zsp'+(Math.max(...z.map(zsTr))+1))}<div><b>妖宝碎片</b>${[4,3,2,1,0].map(t=>{const l=z.filter(k=>zsTr(k)===t);return l.length?`<h5 class="cath5">${REALMS[t].n} <small>${l.length}</small></h5><div class="bank zsbk">${l.map(k=>`<button class="slot ${cur===k?'on':''}" data-sel="${k}" data-tipk="item:${k}:bank" aria-label="${ITEMS[k].n}">${icon(ITEMS[k].ic,ITEMS[k].c)}<em>${fmt(S.bank[k])}</em></button>`).join('')}</div>`:''}).join('')}</div></div>`}
/* 炼器卡整张是按钮，里面的头像和「补」要先拦下来 */
function zsHit(e){const t=e.target.closest&&e.target.closest('[data-zsm],[data-zsx]');if(!t)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.zsm){const m=t.dataset.zsm,w=fightWhy(m);S.view='combat';cSec='map';S.cmap=mapOfMon(m);if(w)log(`${MONM[m].n}：${w}`,'');force=dirty=true;render();const b=document.querySelector(`[data-fight="${m}"]`);if(b){b.scrollIntoView({block:'center'});const c=b.closest('.mbw');c.classList.add('zsfl');setTimeout(()=>{const q=document.querySelector('.zsfl');if(q)q.classList.remove('zsfl')},1600)}else scrollTo({top:0})}
 else zsAsk(t.dataset.zsx)}
document.addEventListener('click',zsHit,true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')zsHit(e)},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zsgo]');if(!b)return;$('#modal').hidden=true;zsGo(b.dataset.zsgo);force=dirty=true});
