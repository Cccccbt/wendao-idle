/* 战败（v0.163）：倒地画面、小战报；身上随机一个部位的法宝被对手夺走，打赢它或花灵石能拿回来。
   S.lost={g 法宝,sl 部位,m 妖兽编号,n 妖兽名,t 何时}：法宝整件移出 S.gear 存在这里，祭炼、铭刻都不动。同时最多丢一件。
   宗门战、论道、奇缘、夺传承、宗门大比的对手是人，或只打一次，不夺法宝。 */
const LOSEP=[0,800,12000,50000,120000,400000,500000];/* 各阶赎金：大约是那个境界十来分钟的灵石收入 */
const LSICO=c=>`<svg viewBox="0 0 16 16" class="msi lsi" aria-hidden="true"><path d="M2 3c3 2 4 6 3 11M7 2c3 3 4 7 3 12M12 3c2 3 3 6 2 10" stroke="${c||'currentColor'}" stroke-width="1.9" stroke-linecap="round" fill="none"/></svg>`;
const loseAble=m=>!!m&&!m.war&&!m.jz&&!m.qy&&!m.cc&&!m.ccb&&!['sect_rival','zongzhu'].includes(m.id)&&!!MONM[m.id];
const losePrice=()=>{const g=S.lost&&S.lost.g;return g?Math.round(LOSEP[Math.min(6,gT(g)||1)]*(1+.3*g.q)*(1+.1*(g.jx||0))):0};
/* 抽一个部位，空的就没事。返回被夺走的法宝 */
function loseGear(m){if(S.lost||!loseAble(m))return null;const sl=pick(SLOTS),g=eqG(sl);if(!g)return null;
 S.eq[sl]=null;S.gear=S.gear.filter(x=>x!==g);S.lost={g,sl,m:m.id,n:m.n,t:S.time};recalc();force=true;return g}
/* 拿回来：那一格空着就穿回去，已经换了别的就放进法宝囊 */
function loseBack(){const L=S.lost;if(!L)return null;S.lost=null;S.gear.push(L.g);if(!eqG(L.sl))S.eq[L.sl]=L.g.u;recalc();force=true;return L.g}
/* 斩了夺宝的那只：夺回 */
function loseWin(m){if(!S.lost||S.lost.m!==m.id)return;const g=loseBack();if(gains){const d=loseOff();d.back.push({b:g.b,q:g.q})}else FX.push({k:'insight',t:`夺回 ${gNm(g)}`});log(`斩了${m.n}，夺回「${gName(g)}」`,'good')}
function loseBuy(){const p=losePrice();if(!S.lost)return;if(S.gold<p){log(`赎回要 ${fmt(p)} 灵石`,'warn');return}S.gold-=p;mkLog('赎回法宝',-p);const g=loseBack();log(`花 ${fmt(p)} 灵石赎回「${gName(g)}」`,'good')}
const loseOff=()=>gains.df=gains.df||{n:0,lost:[],back:[]};
/* 战败那一刻调用，要在清掉 C.mon 之前。hit 是致命的那一下 */
let DEFT=null;
function loseAt(m,hit,tag){const mhp=clamp((C.mhp||0)/(m.hp||1),0,1),t=C.ft||0,g=loseGear(m);
 if(g)log(`${m.n}夺走了你的「${gName(g)}」`,'warn');
 if(gains){const d=loseOff();d.n++;if(g)d.lost.push({b:g.b,q:g.q,m:m.id});return}
 DEFT={m,mhp,t,hit:Math.round(hit||0),tag:tag||'',g,at:performance.now(),wild:wildMon(m)}}

/* ---------- 倒地画面：盖在场景上，自己收起或点掉 ---------- */
function loseHtml(D){const row=(i,v,t)=>`<li${tipA(t)}>${i}${v}</li>`;
 return `<svg class="dfs" viewBox="0 0 300 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><ellipse cx="150" cy="180" rx="140" ry="12" fill="#000" opacity=".45"/><g class="dfm" transform="translate(186 66) scale(1.7)">${sprBody(D.m)}</g><g transform="translate(34 164) scale(1.25)"><g class="dfh">${hero('none',false,true)}</g></g></svg>
<div class="dfseal" aria-hidden="true">败</div>
<div class="dfr" role="status"><div class="dfk"><span class="dfi">${sprite(D.m)}</span><div><b>${D.m.n}</b><span class="bar dfb"${tipA('对手还剩的气血')}><i style="width:${(D.mhp*100).toFixed(1)}%"></i></span></div><em>${Math.max(1,Math.round(D.mhp*100))}%</em></div>
<ul>${row(asi('hp'),`-${fmt(D.hit)}${D.tag?`<small>${D.tag}</small>`:''}`,'致命的一下')}${row(msi('clock'),`${n2(D.t)} 秒`,'这一场撑了多久')}</ul>
${D.g?`<div class="dfg"${tipA(`${gName(D.g)}被${D.m.n}夺走了。斩了它就能夺回，也能在法宝囊花灵石赎回；祭炼、铭刻都在`)}>${gIc(D.g,GEAR[D.g.b].slot)}<span style="color:${QC[D.g.q]}">${gNm(D.g)}</span>${LSICO('#ff7a6a')}</div>`:''}
${D.wild?`<span class="bar dfheal"${tipA('疗伤，养好再战')}><i></i></span>`:''}</div>
<button class="dfx" data-lose="x" aria-label="收起战报">${crossI}</button>`}
function loseClear(){const e=document.getElementById('defv');if(e)e.remove();DEFT=null}
function loseSync(){const D=DEFT;if(!D)return;const st=document.getElementById('stage'),age=performance.now()-D.at;
 if(S.dead||TRB||C.mon&&age>1500||age>30000||age>6000&&S.act&&!(C.heal>0)){loseClear();return}
 if(!st||st.hidden)return;let e=document.getElementById('defv');
 if(!e||e.parentNode!==st||e._d!==D){if(e)e.remove();e=document.createElement('div');e.id='defv';e._d=D;if(D.shown)e.className='still';D.shown=1;e.innerHTML=loseHtml(D);st.appendChild(e)}
 const h=e.querySelector('.dfheal>i');if(h)h.style.width=(C.heal>0?(1-C.heal/20)*100:100).toFixed(1)+'%'}
setInterval(loseSync,100);

/* ---------- 法宝囊顶上：丢了哪件、在谁手里 ---------- */
const losePlace=()=>{const id=S.lost.m,i=mapOfMon(id);if(i>=0){const z=MAPS[i].zs&&MAPS[i].zs[zOfMon(id)];return {v:'combat',i,n:MAPS[i].n+(z&&MAPS[i].boss!==id?' · '+z.n:'')}}if(MONM[id].yw)return {v:'yw',n:'妖王'};const d=DGS.find(x=>x.list.includes(id));return {v:'dg',n:d?d.n:'秘境'}};
function loseCard(){const L=S.lost;if(!L)return '';const g=L.g,p=losePrice(),w=losePlace();
 return `<div class="lsc"><span class="lsg" data-tip="${gName(g)} · ${gStatTxt(g)}">${gIc(g,L.sl)}</span>${LSICO('#e0584a')}<span class="lsm">${sprite(MONM[L.m])}</span><div class="lst"><b style="color:${QC[g.q]}">${gName(g)}</b><small>在${L.n}手里 · ${w.n}</small></div><div class="lsb"><button class="btn sm" data-lose="go"${tipA(`斩了${L.n}就能夺回，自动穿上`)}>${icon('cross','#e2786a')}去夺回</button><button class="btn sm" data-lose="buy" ${S.gold>=p?'':'disabled'}${tipA(`花 ${fmt(p)} 灵石赎回，祭炼、铭刻都在`)}>${icon('coin')}${fmt(p)} 赎回</button></div></div>`}
/* 斩妖、妖王页：夺了法宝的那只，名字旁边挂着那件 */
const loseTag=id=>S.lost&&S.lost.m===id?`<span class="lstag"${tipA(`夺了你的「${gName(S.lost.g)}」，斩了它就能夺回`)}>${gArtIc(S.lost.g.b,wtOf(S.lost.g))}${LSICO('#ff7a6a')}</span>`:'';
/* 出关窗口 */
function loseOffHtml(d){if(!d||!d.n)return '';const it=(L,c,t)=>L.slice(-6).map(x=>`<span class="lso ${c}"${tipA(`${GEAR[x.b].n}：${t}`)}>${gArtIc(x.b)}</span>`).join('');
 return `<div class="lsoff"><span${tipA('这段时间打输了几场')}>${icon('cross','#ff8a7a')}战败 ${fmt(d.n)} 次</span>${d.lost.length?`<span>${LSICO('#e0584a')}被夺 ${d.lost.length} 件${it(d.lost,'no','被夺走')}</span>`:''}${d.back.length?`<span>${LSICO('#4fc58a')}夺回 ${d.back.length} 件${it(d.back,'ok','已夺回')}</span>`:''}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lose]');if(!b||b.disabled)return;const k=b.dataset.lose;
 if(k==='x')loseClear();else if(k==='buy')loseBuy();
 else if(k==='go'&&S.lost){const w=losePlace();S.view=w.v;if(w.i!=null)S.cmap=w.i;cSec='fight';scrollTo({top:0})}force=dirty=true});
