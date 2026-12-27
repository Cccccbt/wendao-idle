/* 战败（v0.163）：倒地画面、小战报；身上随机一个部位的法宝被对手夺走，只有打赢它才能拿回来。
   S.lost={g 法宝,sl 部位,m 妖兽编号,n 妖兽名,t 何时}：法宝整件移出 S.gear 存在这里，祭炼、铭刻都不动。同时最多丢一件。
   宗门战、论道、奇缘、夺传承、宗门大比的对手是人，或只打一次，不夺法宝。 */
const LSICO=c=>`<svg viewBox="0 0 16 16" class="msi lsi" aria-hidden="true"><path d="M2 3c3 2 4 6 3 11M7 2c3 3 4 7 3 12M12 3c2 3 3 6 2 10" stroke="${c||'currentColor'}" stroke-width="1.9" stroke-linecap="round" fill="none"/></svg>`;
const loseAble=m=>!!m&&!m.war&&!m.jz&&!m.qy&&!m.cc&&!m.ccb&&!['sect_rival','zongzhu'].includes(m.id)&&!!MONM[m.id];
/* 抽一个部位，空的就没事。返回被夺走的法宝 */
function loseGear(m){if(S.lost||!loseAble(m))return null;const sl=pick(SLOTS),g=eqG(sl);if(!g)return null;
 S.eq[sl]=null;S.gear=S.gear.filter(x=>x!==g);S.lost={g,sl,m:m.id,n:m.n,t:S.time};recalc();force=true;return g}
/* 拿回来：那一格空着就穿回去，已经换了别的就放进法宝囊 */
function loseBack(){const L=S.lost;if(!L)return null;S.lost=null;S.gear.push(L.g);if(!eqG(L.sl))S.eq[L.sl]=L.g.u;recalc();force=true;return L.g}
/* 斩了夺宝的那只：夺回 */
function loseWin(m){if(!S.lost||S.lost.m!==m.id)return;const g=loseBack();if(gains){const d=loseOff();d.back.push({b:g.b,q:g.q})}else FX.push({k:'insight',t:`夺回 ${gNm(g)}`});log(`斩了${m.n}，夺回「${gName(g)}」`,'good')}
const loseOff=()=>gains.df=gains.df||{n:0,lost:[],back:[]};
/* 战败那一刻调用，要在清掉 C.mon 之前。hit 是致命的那一下 */
let DEFT=null;
/* 败给野外妖兽、停手的记录 S.ko={m,at 几点}：斩妖页和右栏挂着，说清为什么停。赢回那只、自己再开打、点掉都清 */
function koNote(m){(S.koSkip=S.koSkip||{})[m.id]=1;/* 玩家自己再点它、或重新开队列之前，队列不许再去打 */S.ko={m:m.id,at:C.offAt||Date.now(),why:C.koWhy||'other'};if(gains){const d=loseOff();if(C.offT!=null)S.ko.off=Math.floor(C.offT/60)+1;(d.ko=d.ko||[]).push({...S.ko});if(d.ko.length>5)d.ko.shift()}}
/* 为什么会输。要在法宝被夺走之前判（夺走后属性就变了） */
const koWhyOf=m=>!S.food?'nofood':(S.bank[S.food]||0)<=potC().hk?'out':mxHit(m)>=hpLine()?'hit':'other';
const KOWHY={hit:['最大一击高过吃丹线','提高气血、防御、减伤，让最大一击落到吃丹线下'],out:['疗伤丹用完了','多炼些疗伤丹，或调低保留颗数'],nofood:['没带疗伤丹','在斩妖页配上疗伤丹'],other:['连着挨打，丹没顶住','把吃丹线调高，或换回血更多的疗伤丹']};
const koSkip=id=>!!(S.koSkip&&S.koSkip[id]);
function koWin(m){if(S.ko&&S.ko.m===m.id)S.ko=null;if(S.koSkip)delete S.koSkip[m.id]}
/* 那只夺走的法宝，写在停手那张卡上 */
const koLost=id=>{if(!S.lost||S.lost.m!==id)return '';const g=S.lost.g;return `<small class="kol"${tipA(`「${gName(g)}」被它夺走了，回去斩了它才拿得回`)}>${gIc(g,S.lost.sl)}<span style="color:${QC[g.q]}">${gNm(g)}</span>被夺</small>`};
const koWhen=at=>{const d=new Date(at),p=n=>String(n).padStart(2,'0'),t=`${p(d.getHours())}:${p(d.getMinutes())}`;return d.toDateString()===new Date().toDateString()?t:`${d.getMonth()+1} 月 ${d.getDate()} 日 ${t}`};
const koPlace=id=>{const i=mapOfMon(id),z=MAPS[i].zs&&MAPS[i].zs[zOfMon(id)];return MAPS[i].n+(z?' · '+z.n:'')};
const koI='<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="#ff7a6a" stroke-width="1.6"/><rect x="5.2" y="5.2" width="5.6" height="5.6" rx="1" fill="#ff7a6a"/></svg>';
const koTip=k=>`${koWhen(k.at)} 在${koPlace(k.m)}败给${MONM[k.m].n}\n${(KOWHY[k.why]||KOWHY.other).join('：')}\n野外斩妖输一次就停手，队列里排着别的会接着做${S.lost&&S.lost.m===k.m?`\n法宝「${gName(S.lost.g)}」被它夺走了，回去斩了它才拿得回`:''}\n备好了再点它，也可以去打弱一些的`;
/* 右栏「静候中」旁边的小标；斩妖页顶上那一条 */
const koChip=()=>S.ko&&MONM[S.ko.m]?` <em class="fbk" data-tip="${koTip(S.ko)}">${koI}打输停手</em>`:'';
const koWhyTag=k=>`<small class="koy">${k.why==='hit'?asi('hp'):msi('pill')}${(KOWHY[k.why]||KOWHY.other)[0]}</small>`;
const koBar=()=>{const k=S.ko;if(!k||!MONM[k.m])return '';return `<div class="kob"${tipA(koTip(k))}>${koI}<span class="kos">${sprite(MONM[k.m])}</span><b>败给${MONM[k.m].n}，已停手</b>${koWhyTag(k)}${koLost(k.m)}<small>${msi('clock')}${koWhen(k.at)}</small><button type="button" class="kox" data-lose="ko" aria-label="知道了">${crossI}</button></div>`};
function loseAt(m,hit,tag){C.koWhy=koWhyOf(m);cntUse('combat',0,S.act);const mhp=clamp((C.mhp||0)/(m.hp||1),0,1),t=C.ft||0,g=loseGear(m);
 if(g)log(`${m.n}夺走了你的「${gName(g)}」`,'warn');
 if(gains){const d=loseOff();d.n++;if(m.boss&&!m.yw){const b=d.bs=d.bs||{};b[m.id]=(b[m.id]||0)+1}if(g)d.lost.push({b:g.b,q:g.q,m:m.id});return}
 DEFT={m,mhp,t,hit:Math.round(hit||0),tag:tag||'',g,at:performance.now(),wild:wildMon(m)}}

/* ---------- 倒地画面：盖在场景上，自己收起或点掉 ---------- */
function loseHtml(D){const row=(i,v,t)=>`<li${tipA(t)}>${i}${v}</li>`;
 return `<svg class="dfs" viewBox="0 0 300 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><ellipse cx="150" cy="180" rx="140" ry="12" fill="#000" opacity=".45"/><g class="dfm" transform="translate(186 66) scale(1.7)">${sprBody(D.m)}</g><g transform="translate(34 164) scale(1.25)"><g class="dfh">${hero('none',false,true)}</g></g></svg>
<div class="dfseal" aria-hidden="true">败</div>
<div class="dfr" role="status"><div class="dfk"><span class="dfi">${sprite(D.m)}</span><div><b>${D.m.n}</b><span class="bar dfb"${tipA('对手还剩的气血')}><i style="width:${(D.mhp*100).toFixed(1)}%"></i></span></div><em>${Math.max(1,Math.round(D.mhp*100))}%</em></div>
<ul>${row(asi('hp'),`-${fmt(D.hit)}${D.tag?`<small>${D.tag}</small>`:''}`,'致命的一下')}${row(msi('clock'),`${n2(D.t)} 秒`,'这一场撑了多久')}</ul>
${D.g?`<div class="dfg"${tipA(`${gName(D.g)}被${D.m.n}夺走了。斩了它就能夺回，铭刻强化都在`)}>${gIc(D.g,GEAR[D.g.b].slot)}<span style="color:${QC[D.g.q]}">${gNm(D.g)}</span>${LSICO('#ff7a6a')}</div>`:''}
${D.wild?`<div class="dfstop"${tipA('输一次就停手：疗伤完不再打它。换好装备或丹药再来，也可以去打弱一些的；队列里排着别的会接着做')}>${koI}停手疗伤</div><span class="bar dfheal"${tipA('疗伤，20 秒回满')}><i></i></span>`:''}</div>
<button class="dfx" data-lose="x" aria-label="收起战报">${crossI}</button>`}
function loseClear(){const e=document.getElementById('defv');if(e)e.remove();DEFT=null}
function loseSync(){const D=DEFT;if(!D)return;const st=document.getElementById('stage'),age=performance.now()-D.at;
 if(S.dead||TRB||C.mon&&age>1500||age>30000||age>6000&&S.act&&!(C.heal>0)){loseClear();return}
 if(S.act&&S.act.sk==='combat'&&S.act.id===D.m.id&&!(C.heal>0)&&age>300){loseClear();return}
 if(!st||st.hidden)return;let e=document.getElementById('defv');
 if(!e||e.parentNode!==st||e._d!==D){if(e)e.remove();e=document.createElement('div');e.id='defv';e._d=D;if(D.shown)e.className='still';D.shown=1;e.innerHTML=loseHtml(D);st.appendChild(e)}
 const h=e.querySelector('.dfheal>i');if(h)h.style.width=(C.heal>0?(1-C.heal/20)*100:100).toFixed(1)+'%';}
setInterval(loseSync,100);

/* ---------- 法宝囊顶上：丢了哪件、在谁手里 ---------- */
const losePlace=()=>{const id=S.lost.m,i=mapOfMon(id);if(i>=0){const z=MAPS[i].zs&&MAPS[i].zs[zOfMon(id)];return {v:'combat',i,n:MAPS[i].n+(z&&MAPS[i].boss!==id?' · '+z.n:'')}}if(MONM[id].yw)return {v:'yw',n:'妖王'};const d=DGS.find(x=>x.list.includes(id));return {v:'dg',n:d?d.n:'秘境'}};
function loseCard(){const L=S.lost;if(!L)return '';const g=L.g,w=losePlace();
 return `<div class="lsc"><span class="lsg" data-tip="${gName(g)} · ${gStatTxt(g)}">${gIc(g,L.sl)}</span>${LSICO('#e0584a')}<span class="lsm">${sprite(MONM[L.m])}</span><div class="lst"><b style="color:${QC[g.q]}">${gName(g)}</b><small>在${L.n}手里 · ${w.n}</small></div><div class="lsb"><button class="btn sm" data-lose="go"${tipA(`斩了${L.n}就能夺回，自动穿上`)}>${icon('cross','#e2786a')}去夺回</button></div></div>`}
/* 斩妖、妖王页：夺了法宝的那只，名字旁边挂着那件 */
const loseTag=id=>S.lost&&S.lost.m===id?`<span class="lstag"${tipA(`夺了你的「${gName(S.lost.g)}」，斩了它就能夺回`)}>${gArtIc(S.lost.g.b,wtOf(S.lost.g))}${LSICO('#ff7a6a')}</span>`:'';
/* 出关窗口 */
const koDur=s=>{s=Math.max(0,s);return s>=3600?`${Math.floor(s/3600)} 小时 ${Math.floor(s%3600/60)} 分`:`${Math.floor(s/60)} 分钟`};
function loseOffHtml(d,sec){if(!d||!d.n)return '';const it=(L,c,t)=>L.slice(-6).map(x=>`<span class="lso ${c}"${tipA(`${GEAR[x.b].n}：${t}`)}>${gArtIc(x.b)}</span>`).join('');
 const ko=(d.ko||[]).filter(k=>MONM[k.m]),now=S.act?(S.act.sk==='combat'?'斩'+MONM[S.act.id].n:actName(ALLACT[S.act.id])):'';
 const bl=Object.entries(d.bs||{}).filter(([id])=>MONM[id]).map(([id,n])=>`<div class="kob bs"${tipA(`首领打输不算停手：自动去打的，养好伤回去斩原来那只，这只先不再去`)}>${crownI}<span class="kos">${sprite(MONM[id])}</span><b>输给首领${MONM[id].n}${n>1?` ${n} 次`:''}</b>${koLost(id)}</div>`).join('');
 const kl=bl+ko.map(k=>`<div class="kob"${tipA(koTip(k))}>${koI}<span class="kos">${sprite(MONM[k.m])}</span><b>败给${MONM[k.m].n}</b><small>${koPlace(k.m)}</small>${koWhyTag(k)}${koLost(k.m)}<small>${msi('clock')}${k.off!=null?`离线第 ${k.off} 分钟停的 · `:''}${koWhen(k.at)}</small></div>`).join('')+(ko.length?`<div class="kon">${now?`之后改做：${now}`:sec&&ko[ko.length-1].off!=null?`之后 ${koDur(sec-(ko[ko.length-1].off-1)*60)}没在斩妖`:'停手静候中'}</div>`:'');
 return `<div class="lsoff"><span${tipA('这段时间打输了几场')}>${icon('cross','#ff8a7a')}战败 ${fmt(d.n)} 次</span>${d.lost.length?`<span>${LSICO('#e0584a')}被夺 ${d.lost.length} 件${it(d.lost,'no','被夺走')}</span>`:''}${d.back.length?`<span>${LSICO('#4fc58a')}夺回 ${d.back.length} 件${it(d.back,'ok','已夺回')}</span>`:''}</div>${kl}`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lose]');if(!b||b.disabled)return;const k=b.dataset.lose;
 if(k==='x')loseClear();
 else if(k==='ko')S.ko=null;
 else if(k==='go'&&S.lost){const w=losePlace();S.view=w.v;if(w.i!=null)S.cmap=w.i;cSec='fight';scrollTo({top:0})}force=dirty=true});

/* 自己再开打，停手的记录就不用挂着了 */
/* 挂在 window 上：要赶在战斗队列处理「开始」之前把记号清掉 */
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fight],[data-fqn],[data-fqa],[data-fqq],[data-fqgo="1"]');if(!b)return;const d=b.dataset;
 if(d.fqgo)S.koSkip={};else{const id=d.fight||(typeof FG!=='undefined'&&FG&&FG.id);if(id&&S.koSkip)delete S.koSkip[id]}
 if(!d.fqa&&!d.fqq)S.ko=null},true);
