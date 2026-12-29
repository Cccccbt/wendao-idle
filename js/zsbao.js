/* 专属妖宝差几片碎片时，拿同境界别的妖兽的碎片补（规格 64，ZSALT 片顶一片）。
   碎片别处都当普通材料显示（C：「碎片不要特殊ui」）；这里只有炼器卡底的「用别的补」和确认弹窗。扣法在 core.js 的 zsPlan */
const zsMid=a=>Object.keys(a.in)[0].slice(4);
/* 只差碎片、别的妖兽的又够补：卡底「材料不足」换成这个 */
const zsAlt=a=>{if(!a.zs)return '';const i='zsp_'+zsMid(a),P=zsPlan(i);return P.lack&&P.k>=P.lack&&Object.keys(a.in).every(k=>k===i||has(k,a.in[k]))?`<span class="zsx" role="button" tabindex="0" data-zsx="${a.id}" data-tipk="sv:zsx:${a.id}">${zsXI}用别的补</span>`:''};
const zsXI='<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M2 5h9M8.500 2.200L11.500 5 8.500 7.800M14 11H5M7.500 8.200L4.500 11l3 2.800" stroke="currentColor" stroke-width="1.700" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
SV.zsx=id=>{const P=zsPlan('zsp_'+zsMid(ALLACT[id]),ZSNEED,1);return tpH('用别的碎片补',`${ZSALT} 片顶一片`)+P.use.map(([i,n])=>tpR(ITEMS[i].n,`扣 ${n} 片`)).join('')+tpP('只管这一件，点开确认了才扣。','hint')};
/* 合之前写明各扣几片 */
function zsAsk(id){const a=ALLACT[id],P=zsPlan('zsp_'+zsMid(a),ZSNEED,1);if(!P.ok)return;const o=Object.entries(a.in).filter(([i])=>!isZsp(i)),lack=o.find(([i,n])=>!has(i,n));
 modal(`<h3>用别的碎片合「${GEAR[a.gear].n}」</h3><div class="zsuse">${P.use.map(([i,n])=>`<span class="cell" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)}<i>${ITEMS[i].n}</i><b>扣 ${n} 片</b><small>剩 ${fmt((S.bank[i]||0)-n)}</small></span>`).join('')}${o.map(([i,n])=>`<span class="cell${has(i,n)?'':' no'}" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)}<i>${ITEMS[i].n}</i><b>扣 ${n}</b><small>${has(i,n)?`剩 ${fmt((S.bank[i]||0)-n)}`:`有 ${fmt(S.bank[i]||0)}`}</small></span>`).join('')}</div><p class="tool">别的妖兽的碎片 ${ZSALT} 片顶一片。只合这一件，合之前再攒到的碎片会先用。</p><div class="acts"><button class="btn pri" data-zsgo="${id}" ${lack?'disabled':''}>${lack?`缺少${ITEMS[lack[0]].n}`:'合这一件'}</button></div>`,null,'','关闭');$('#modal').hidden=false}
function zsGo(id){const a=ALLACT[id];S.zsAlt=id;if(S.act&&S.act.id===id){S.goal={id,type:'n',v:1,done:0};return}if(!startGoal(id,{type:'n',v:1})){delete S.zsAlt;log(canDo(a)||'现在合不了','warn')}}
/* 炼器卡整张是按钮，里面的「用别的补」要先拦下来 */
function zsHit(e){const t=e.target.closest&&e.target.closest('[data-zsx]');if(!t)return;e.preventDefault();e.stopPropagation();zsAsk(t.dataset.zsx)}
document.addEventListener('click',zsHit,true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')zsHit(e)},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zsgo]');if(!b)return;$('#modal').hidden=true;zsGo(b.dataset.zsgo);force=dirty=true});
