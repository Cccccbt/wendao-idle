/* ===================== 重要获得的提示（v0.142.0） =====================
   登记在 core.js 的 gotIt()：功法、招式、玉简、器谱、妖宝、灵兽、精魄这些一到手就记进 S.meta.got，并排进 GOTQ。
   这里管三处界面：右下角的卡片、右栏「获得」清单、离线回来「出关」单子里的要紧所得。
   卡片只在页面看得见、没开着弹窗时才倒计时；一次来得多就并成一张。 */
let RLOG='msg';
const GOTK={gf:'功法',i:'物品',g:'法宝',b:'灵兽',ach:'成就',dao:'道果',ch:'跨世挑战',cc:'宗门传承',qy:'奇缘',bs:'基础战法',sp:'招式'};
const GOTC={3:'#f2b632',2:'#c890ff',1:'#7fe0c0'};
const gotAch=id=>ACH.find(a=>a[1]===id);
const GOTIK=[[/^mj_/,'玉简'],[/^cj_/,'残卷'],[/^pu_/,'器谱'],[/^zt_/,'至宝图谱'],[/^df_/,'丹方'],[/^ccf_/,'方笺'],[/^cb_/,'古剑残件'],[/^(k_|xuehe_clue)/,'秘境线索'],[/^zb_/,'至宝'],[/^zk_/,'镇宗信物'],[/^by_/,'妖王引子'],[/^zsp(\d$|_)/,'妖宝碎片'],[/_jp$/,'精魄'],[/sui$/,'灵髓']];
function gotKind(e){if(e.k==='sp')return SPLM[e.x]?kindN(SPLM[e.x]):'招式';if(e.k==='g'){const G=GEAR[e.x];return G&&isZC(e.x)?'珍藏':G&&G.yb?'妖宝':'法宝'}
 if(e.k==='i'){if(Object.values(SPMAT).some(x=>x[0]===e.x))return '首领材料';const f=GOTIK.find(([r])=>r.test(e.x)&&(r.source!=='sui$'||ITEMS[e.x].use==='mutate'));return f?f[1]:'珍宝'}return GOTK[e.k]||''}
/* 图标、名字、几枚效果标签（或进度条）、点了去哪页。认不出的（旧存档里撤下的东西）返回 null，不显示 */
const gotFx=o=>{const t=o&&Object.keys(o).length?fxText(o):'';return t?t.split(fxCut):[]};
const gotMemo={};
function gotInfo(e){const x=e.x;try{switch(e.k){
 case 'gf':{const g=GFM[x];return g&&{ic:gfIcon(g),n:`《${g.n}》`,tag:SLOTN[g.slot],fx:gotFx(gfScl(g.p,gfMult(x))),go:'gf'}}
 case 'sp':{const s=SPLM[x],o=s&&spCardO(x);return o&&{ic:o.ic,n:o.n,tag:o.tag.replace(/·同门$/,''),fx:o.st.slice(0,3),go:'zs',tip:'mv:'+x}}
 case 'bs':{const o=BSM[x]&&bsCardO(x);return o&&{ic:o.ic,n:o.n,fx:o.st.slice(0,3),go:'zs',tip:'mv:'+x}}
 case 'g':{const G=GEAR[x];if(!G)return null;const g={b:x,q:e.q||0,af:[]};if(e.f)g.fm=e.f;return {ic:gArtIc(x,wtOf(g)),n:gNm(g),tag:`${['','一','二','三','四','五','六'][gT(g)]||''}阶 · ${QN[e.q||0]}`,qc:QC[e.q||0],fx:gotFx(G.yb||G.fx).slice(0,3),go:'gear',tip:'dex:g_'+x}}
 case 'i':{const I=ITEMS[x];if(!I)return null;const r={ic:icon(I.ic,I.c),n:I.n,go:'bank',sel:x,tip:'item:'+x};
  if(/^mj_/.test(x)){const s=SPLM[x.slice(3)];if(s){r.ic=moveIcon(s);r.n=`《${s.n}》`;if(S.spl.includes(s.id))r.fx=['已学会'];else{const nd=s.need||1,lv=bookReq(s);r.bar=[lv,nd,`${s.k==='wu'?'炼体':'炼法'} ${Math.min(lv,nd)}/${nd}`,lv>=nd]}}}
  else if(/^(pu|zt|df|ccf|cb)_/.test(x)){const a=Object.values(ALLACT).find(a=>a.pu===x||a.in&&a.in[x]&&a.gear);if(a){r.go=a.sk;delete r.sel;r.actf=1;const lv=L(a.sk);r.fx=[icon(SK[a.sk].ic,SK[a.sk].c)+actName(a)];if(lv<a.lv)r.bar=[lv,a.lv,`${SK[a.sk].n} ${lv}/${a.lv}`,false]}}
  else if(/^k_|_clue$/.test(x))r.go='dg';else if(/^zk_/.test(x))r.go='sect';
  else if(isZsp(x)){const n=zspTot(x);r.go='forge';delete r.sel;r.actf=1;r.bar=[n,ZSNEED,`${Math.min(n,ZSNEED)}/${ZSNEED} 片`,n>=ZSNEED]}
  if(!r.fx&&!r.bar)r.d=itemUse(x).split('。')[0];return r}
 case 'b':{const m=MONM[x];return m&&{ic:sprite(m),n:m.n,tag:m.el+'系',go:'yushou'}}
 case 'ach':{const a=gotAch(x);return a&&{ic:icon('seal','#f2b632'),n:a[2],d:a[3],go:'ach'}}
 case 'dao':{const d=DAO.find(y=>y.id===x);return d&&{ic:icon('fruit','#7fd0b8'),n:d.n,fx:gotFx(d.b),go:'dao'}}
 case 'ch':{const c=CHM[x];return c&&{ic:icon('seal','#ff9a3a'),n:c.n,fx:[`道心 +${c.dx}`,...gotFx(c.b)],go:'life'}}
 case 'cc':{const [id,k]=x.split(':'),s=SECTM[id];return s&&{ic:icon('flag','#f2b632'),n:s.n,tag:k==='1'?'一方':'专属玩法',fx:[k==='1'?`可做 ${ccRecOut(id).n}`:'专属玩法已生效'],go:'sect'}}
 case 'qy':{const dn=x.endsWith('*'),q=QYCM[dn?x.slice(0,-1):x];if(!q)return null;const o=(S.qy||{})[q.id],i=dn?q.steps.length:o?o.s:0;return {ic:icon('slip','#c890ff'),n:q.n,tag:dn?'圆满':'开启',bar:[i,q.steps.length,`第 ${i}/${q.steps.length} 步`,dn],go:q.sk,tip:'qy:'+q.id}}}
 }catch(err){}return null}
const gotChips=I=>(I.fx||[]).slice(0,4).map(t=>`<span class="vch">${t}</span>`).join('');
const gotBar=I=>I.bar?`<span class="gotb${I.bar[3]?' ok':''}"><i><u style="width:${clamp(I.bar[0]/I.bar[1],0,1)*100}%"></u></i><small>${I.bar[2]}</small></span>`:'';
const gotAgo=t=>{const s=(Date.now()-t)/1000;return s<60?'刚才':s<3600?`${Math.floor(s/60)} 分钟前`:s<86400?`${Math.floor(s/3600)} 小时前`:new Date(t).toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'})};
/* 悬停：原来那件东西的说明，加上来处和时间 */
TIPS.got=key=>{const e=(S.meta.got||[]).find(y=>y.k+':'+y.x===key);if(!e)return '';const I=gotInfo(e);if(!I)return '';
 const add=(e.w?tpR('这次得自',e.w):'')+tpR('时间',gotAgo(e.t)),b=I.tip?tipOf(/^item:[^:]+$/.test(I.tip)?I.tip+':got':I.tip):'';
 if(b){const i=b.indexOf('</div>')+6;return b.slice(0,i)+add+b.slice(i)}
 return tpH(I.n,gotKind(e))+add+(I.fx&&I.fx.length?tpP(I.fx.join('，')):'')+(I.d?tpP(I.d):'')};
const gotTipK=e=>`data-tipk="got:${e.k}:${e.x}"`;

/* ---- 右栏「获得」清单 ---- */
function gotList(){const L=(S.meta.got||[]).map(e=>[e,gotInfo(e)]).filter(x=>x[1]);
 return L.slice(0,LOGALL?L.length:8).map(([e,I])=>`<li class="glr" ${gotTipK(e)}><button data-gotgo="${e.k}:${e.x}"><span class="gli">${I.ic}</span><b>${I.n}${e.n>1?` <em>×${fmt(e.n)}</em>`:''}</b><small>${gotKind(e)}</small><time>${gotAgo(e.t)}</time></button></li>`).join('')||'<li>功法、器谱、妖宝这类要紧东西到手后会记在这里。</li>'}
function gotTabs(){document.querySelectorAll('[data-rlog]').forEach(b=>{const on=b.dataset.rlog===RLOG;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
 if(RLOG==='got')S.meta.gotN=0;const n=S.meta.gotN||0,i=$('#gotNew');if(i){i.hidden=!n;i.textContent=n>9?'9+':n}}

/* ---- 离线回来：要紧所得排在最前 ---- */
function gotOff(L){const T=L.map(e=>[e,gotInfo(e)]).filter(x=>x[1]).sort((a,b)=>b[0].r-a[0].r);if(!T.length)return '';
 return `<div class="goff"><div class="goffh">${icon('star','#f2b632')}<b>要紧所得</b><small>${T.length} 样</small></div><div class="gofg">${T.map(([e,I])=>`<div class="gof" style="--gc:${GOTC[e.r]}" ${gotTipK(e)}><span class="gli">${I.ic}</span><b>${I.n}</b><small>${gotKind(e)}${e.n>1?` ×${fmt(e.n)}`:''}</small></div>`).join('')}</div></div>`}

/* ---- 右下角卡片 ---- */
const GC=[];/* 正在显示的：{e 单样 | m 多样, left, all, el} */
const gcMax=()=>MOB.matches?2:3;
function gcBox(){let b=document.getElementById('gots');if(!b){b=document.createElement('div');b.id='gots';b.setAttribute('role','status');b.setAttribute('aria-live','polite');document.body.appendChild(b)}return b}
function gcHtml(c){if(c.m)return `<button class="gcm" data-gotall="1"><span class="gcis">${c.m.slice(0,6).map(e=>`<span class="gli" style="--gc:${GOTC[e.r]}" ${gotTipK(e)}>${gotInfo(e).ic}</span>`).join('')}</span><b>另得 ${c.m.length} 样</b></button><button class="gcx" data-gotx="1" aria-label="收起">${crossI}</button><i class="gct"><u></u></i>`;
 const e=c.e,I=gotInfo(e);return `<button class="gcm" data-gotgo="${e.k}:${e.x}" ${gotTipK(e)}><span class="gli">${I.ic}</span><span class="gcb"><small>${e.k==='qy'?'':'获得 · '}${gotKind(e)}${I.tag&&I.tag!==gotKind(e)?` · <span${I.qc?` style="color:${I.qc}"`:''}>${I.tag}</span>`:''}</small><b>${I.n}${e.n>1?` <em>×${fmt(e.n)}</em>`:''}</b>${I.fx&&I.fx.length?`<span class="gcf">${gotChips(I)}</span>`:''}${gotBar(I)}${I.d&&!(I.fx&&I.fx.length)?`<span class="gcd">${I.d}</span>`:''}</span></button><button class="gcx" data-gotx="1" aria-label="收起">${crossI}</button><i class="gct"><u></u></i>`}
function gcPut(c){const d=document.createElement('div');d.className='gc'+(c.m?' more':'');d.style.setProperty('--gc',GOTC[c.m?Math.max(...c.m.map(e=>e.r)):c.e.r]);c.el=d;d.innerHTML=gcHtml(c);d.__c=c;gcBox().appendChild(d);c.all=c.left=c.m?9:c.e.r>=3?10:7;GC.push(c)}
function gcDrop(c){const i=GC.indexOf(c);if(i>=0)GC.splice(i,1);if(!c.el)return;c.el.classList.add('out');const el=c.el;setTimeout(()=>el.remove(),220)}
function gcRe(c){c.el.innerHTML=gcHtml(c);c.left=c.all}
/* 排队的分到卡片上：同一样还亮着就加数量；放得下的各占一张；放不下的并成「另得 N 样」 */
function gcFlush(){const Q=GOTQ.splice(0).filter(e=>gotInfo(e)).map(e=>{if(e.g){e.q=e.g.q}delete e.g;return e});if(S.meta.noGot||!Q.length)return;
 const rest=Q.filter(e=>{const c=GC.find(c=>c.e&&c.e.k===e.k&&c.e.x===e.x);if(!c)return true;c.e.n+=e.n;gcRe(c);return false}).sort((a,b)=>b.r-a.r);
 const M=GC.find(c=>c.m),free=gcMax()-GC.length,room=M?free:rest.length<=free?free:free-1;
 rest.splice(0,Math.max(0,room)).forEach(e=>gcPut({e}));if(!rest.length)return;
 if(M){rest.forEach(e=>{const y=M.m.find(y=>y.k===e.k&&y.x===e.x);if(y)y.n+=e.n;else M.m.push(e)});gcRe(M);return}
 /* 位子全满又没有合并卡：把最早那张和新来的并到一起 */
 if(GC.length>=gcMax()){const o=GC[0];rest.unshift(o.e);gcDrop(o)}gcPut({m:rest})}
let gcAt=performance.now();
setInterval(()=>{const now=performance.now(),dt=Math.min(1,(now-gcAt)/1000);gcAt=now;const box=document.getElementById('gots'),busy=document.hidden||!$('#modal').hidden||!!TRB||S.dead;
 if(box)box.classList.toggle('wait',busy);if(busy)return;
 /* 收完一小会儿再摆，同一下来的几样好并到一起；最多等 1.5 秒 */
 if(GOTQ.length&&(now-GOTQ[GOTQ.length-1].at>300||now-GOTQ[0].at>1500))gcFlush();
 for(const c of [...GC]){if(c.el.matches(':hover')||c.el.contains(document.activeElement)&&document.activeElement.matches(':focus-visible'))continue;c.left-=dt;const u=c.el.querySelector('.gct u');if(u)u.style.width=clamp(c.left/c.all,0,1)*100+'%';if(c.left<=0)gcDrop(c)}},100);
/* 去看这件东西：页面还没开放就只翻到「获得」清单 */
function gotOpen(){RLOG='got';LOGALL=true;force=dirty=true;setTimeout(()=>MOB.matches?sideOpen('rmsg'):$('#rmsg').scrollIntoView({block:'nearest'}),60)}
function gotGo(key){const i=key.indexOf(':'),e={k:key.slice(0,i),x:key.slice(i+1)},I=gotInfo(e);if(!I)return;
 if(!gAllow(I.go)||!gateOk(I.go)||SK[I.go]&&!navVis(I.go)){gotOpen();return}S.view=I.go;if(I.sel&&S.bank[I.sel]){sel=I.sel;bankF=CF.bank2='all'}if(I.actf)actF[I.go]=CF[I.go+'2']='all';force=dirty=true;scrollTo({top:0})}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-gotgo],[data-gotx],[data-gotall],[data-rlog],[data-gotoff]');if(!b)return;const d=b.dataset,w=b.closest('.gc');
 if(d.rlog){RLOG=d.rlog;LOGALL=false}else if(d.gotoff)S.meta.noGot=S.meta.noGot?0:1;else if(d.gotall)gotOpen();else if(d.gotgo)gotGo(d.gotgo);if(w)gcDrop(w.__c);force=dirty=true});
