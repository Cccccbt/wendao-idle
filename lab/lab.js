/* 平衡实验室的页面。改数在左，结果在右；真打在后台线程 worker.js 里，这里只排活、画图、记方案。
   只用自己的一格存储 wendao-lab，不碰游戏的任何存档。 */
(()=>{const V=new URLSearchParams(document.currentScript.src.split('?')[1]).get('v')||'1',$=s=>document.querySelector(s),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS='wendao-lab',load=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}};
/* st：kn 改过的数、bt 境界、kit 装备、lay 层数（0 是没练满）、m 量什么、thick 打耐打的首领、tab、g 左边大类、p 左边挑的路、sch 方案、cmp 和哪个方案比（空是线上） */
const st=Object.assign({kn:{},bt:4,kit:'bare',lay:9,m:'boss',thick:1,tab:'one',g:'mv',p:'',sch:[],cmp:''},load());
const keep=()=>{try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}};
let M=null,KM={},UNDO=[],Q='';
/* ---------- 后台线程池 ---------- */
const NW=clamp((navigator.hardwareConcurrency||4)-1,2,8),W=[],JQ=[],MEMO=new Map();let JID=0,GEN=0,DONE=0,TOTAL=0,FIGHTS=0;
for(let i=0;i<NW;i++){const w=new Worker('worker.js?v='+V),o={w,busy:null};w.onmessage=e=>{const j=o.busy;o.busy=null;if(j)j.ok(e.data);pump()};w.onerror=e=>{const j=o.busy;o.busy=null;if(j)j.ok({err:e.message||'后台线程出错'})};W.push(o)}
function pump(){for(const o of W){if(o.busy)continue;let j;while((j=JQ.shift())&&j.gen&&j.gen!==GEN)j.ok({err:'stop'});if(!j)return;o.busy=j;o.w.postMessage({...j.d,id:++JID})}}
const ask=(d,gen=0)=>new Promise(ok=>{JQ.push({d,gen,ok});pump()});
/* 同一组数、同一个人、同样几场只打一次 */
async function fight(d,gen){const k=JSON.stringify(d);if(MEMO.has(k)){const v=await MEMO.get(k);if(v!=='stop')return v;if(gen!==GEN)throw 'stop'}
 if(MEMO.size>6000)MEMO.clear();const P=ask({t:'go',...d},gen).then(r=>{if(r.err==='stop'){MEMO.delete(k);return 'stop'}if(r.err)return {err:r.err};FIGHTS+=r.r.n;return r.r});MEMO.set(k,P);const v=await P;if(v==='stop')throw 'stop';return v}
const add=(a,b)=>{if(!a)return {...b};for(const k in b)a[k]+=b[k];return a};
/* 越小越好的分数，挑排法用 */
const score=(m,r)=>!r||r.err||!r.n?1e9:m==='boss'?r.w?(r.t/r.w)/Math.max(.2,r.w/r.n):1e6:-r.s/r.n;
const value=(m,r)=>!r||r.err||!r.n?null:m==='boss'?r.w?(r.t/r.w)/Math.max(.2,r.w/r.n):Infinity:m==='farm'?Math.exp(r.s/r.n):r.k?r.h/r.k:Infinity;
const layOf=bt=>st.kit==='grad'?9:st.lay||M.lay[bt];
/* 改过的数里和这个境界无关的先去掉，省得白打一遍 */
const knFor=(kn,bt)=>{const o={};Object.keys(kn).sort().forEach(i=>{const k=KM[i];if(k&&(k.bt<0||k.bt===bt))o[i]=kn[i]});return o};
/* 一格：几套排法先各打几场，留两套再打，最后留最好的一套打满。每一步都交一次结果 */
async function cell(kn,bt,k,m,put,gen){const lay=layOf(bt),base={kit:st.kit,bt,lay},ck=[bt,k,st.kit,lay,m].join('|');kn=knFor(kn,bt);
 if(!CANDS[ck]){const r=await ask({t:'cands',bt,k,kit:st.kit,lay,m:m==='boss'?'boss':'farm'},gen);if(r.err==='stop')throw 'stop';CANDS[ck]=r.r||[]}
 const pm=m==='loss'?'farm':m,X=m==='boss'?st.thick?st.kit==='grad'?M.hxg:M.hx[bt]:1:0,N=m==='boss'?[6,20,60]:[1,1,2],go=(c,mm,a,n)=>fight({kn,who:{...base,k,...c},m:mm,a,n,X},gen);
 let L=await Promise.all(CANDS[ck].map(async c=>({c,r:await go(c,pm,0,N[0])})));L=L.filter(x=>!x.r.err).map(x=>({c:x.c,r:{...x.r}})).sort((a,b)=>score(pm,a.r)-score(pm,b.r)).slice(0,2);if(!L.length){put(null,1);return}
 if(m!=='loss')put({v:value(m,L[0].r),c:L[0].c,r:L[0].r},0);
 await Promise.all(L.map(async x=>add(x.r,await go(x.c,pm,N[0],N[1]))));L.sort((a,b)=>score(pm,a.r)-score(pm,b.r));const b=L[0];
 if(m==='loss'){const r=await go(b.c,'loss',0,2);put({v:value(m,r),c:b.c,r},1);return}
 put({v:value(m,b.r),c:b.c,r:{...b.r}},0);add(b.r,await go(b.c,pm,N[0]+N[1],N[2]));put({v:value(m,b.r),c:b.c,r:b.r},1)}
const CANDS={};let NOW={},WAS={};/* 「境界|路」→ 结果 */
const cmpKn=()=>{const s=st.sch.find(x=>x.id===st.cmp);return s?s.kn:{}},cmpN=()=>{const s=st.sch.find(x=>x.id===st.cmp);return s?s.n:'线上'};
const sig=()=>[st.kit,st.kit==='grad'?9:st.lay,st.m,st.m==='boss'?st.thick:''].join();let SIG='',CSIG='';
function run(){if(!M)return;const gen=++GEN,m=st.m,bts=st.tab==='all'?[st.bt,...[0,1,2,3,4].filter(b=>b!==st.bt)]:[st.bt];if(st.tab==='play')return;
 if(SIG!==sig()){SIG=sig();NOW={};WAS={}}const cs=JSON.stringify(cmpKn());if(CSIG!==cs){CSIG=cs;WAS={}}
 for(const k in NOW)NOW[k].wait=1;DONE=0;TOTAL=0;FIGHTS=0;const t0=performance.now(),A=[];
 for(const b of bts){if(st.kit==='grad'&&!b)continue;for(const {k} of M.rows)for(const [kn,O] of [[st.kn,NOW],[cmpKn(),WAS]]){TOTAL++;const key=b+'|'+k;A.push(cell(kn,b,k,m,(x,end)=>{if(gen!==GEN)return;if(x)O[key]={...x,wait:end?0:1};else delete O[key];soon()},gen).then(()=>{if(gen===GEN){DONE++;soon()}}))}}
 Promise.all(A).then(()=>{if(gen===GEN){$('#run').textContent=`打完了 · ${FIGHTS?`新打 ${FIGHTS.toLocaleString()} 场 · `:''}${((performance.now()-t0)/1000).toFixed(1)} 秒`;DONE=TOTAL=0;$('#prog i').style.width=0;out()}}).catch(e=>{if(e!=='stop')$('#run').textContent='出错了：'+(e.message||e)});soon()}
let SN=0;const soon=()=>{if(!SN)SN=requestAnimationFrame(()=>{SN=0;if(TOTAL&&DONE<TOTAL)$('#run').textContent=`真打中 ${DONE} / ${TOTAL}`;$('#prog i').style.width=TOTAL?DONE/TOTAL*100+'%':0;out()})};
let RT=0;const later=(ms=140)=>{clearTimeout(RT);RT=setTimeout(()=>{keep();run();live()},ms)};
/* ---------- 数字 ---------- */
const f2=v=>{const a=Math.abs(v);return a>=1000?Math.round(v).toLocaleString('zh-CN'):String(+v.toFixed(a>=100?1:2))},pc=v=>+(v*100).toFixed(v&&Math.abs(v)<.02?3:2);
const kv=(k,v)=>k.u==='%'?pc(v)+'%':k.u==='x'?'×'+f2(v):f2(v)+(k.u==='s'?' 秒':'');
const shw=(k,v)=>k.u==='%'?pc(v):+v.toFixed(Math.abs(v)<1?4:2);
const mv=(m,v)=>v==null?'—':v===Infinity?m==='boss'?'打不过':'—':m==='boss'?(v>=100?v.toFixed(0):v.toFixed(1))+' 秒':m==='farm'?Math.round(v).toLocaleString():(v*100).toFixed(v<.1?1:0)+'%';
/* 比原来强多少：首领按用时反过来算（约等于伤害），掉血越少越强 */
const gain=(m,a,b)=>a==null||b==null||!isFinite(a)||!isFinite(b)?null:m==='farm'?a/b-1:a||b?b/Math.max(1e-6,a)-1:0;
const dfH=(m,a,b)=>{const g=gain(m,a,b);if(g==null)return '<span class="df">—</span>';if(m==='loss'){const d=a-b;return Math.abs(d)<.0005?'<span class="df">不变</span>':`<span class="df ${d<0?'u':'d'}">${d<0?'▼':'▲'} ${(Math.abs(d)*100).toFixed(1)}</span>`}
 return Math.abs(g)<.0005?'<span class="df">不变</span>':`<span class="df ${g>0?'u':'d'}">${g>0?'▲':'▼'} ${(Math.abs(g)*100).toFixed(Math.abs(g)<.1?1:0)}%</span>`};
/* ---------- 左边：能改的数 ---------- */
const val=k=>k.id in st.kn?st.kn[k.id]:k.v,chg=k=>k.id in st.kn;
function setK(ids,v,quiet){if(!quiet)snap();for(const id of [].concat(ids)){const k=KM[id];if(!k)continue;const x=typeof v==='function'?v(k):v;if(x==null||!isFinite(x))continue;if(Math.abs(x-k.v)<1e-6)delete st.kn[id];else st.kn[id]=+(+x).toFixed(5)}later();chgBar();grp()}
let SNT=0;const snap=()=>{const t=Date.now();if(t-SNT>700)UNDO.push(JSON.stringify(st.kn));SNT=t;if(UNDO.length>60)UNDO.shift()};
const tipA=(t,h)=>` data-tip="${esc(t)}"${h?' data-h="1"':''}`;
const seg=(el,l,cur,fn)=>{el.innerHTML=l.map(([v,n,t,ic,dis])=>`<button data-v="${v}" class="${String(v)===String(cur)?'on':''}" aria-pressed="${String(v)===String(cur)}"${dis?' disabled':''}${t?tipA(t):''}>${ic||''}${n}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)fn(b.dataset.v)}};
function top(){seg($('#bt'),M.realms.map((n,i)=>[i,n,'','',st.kit==='grad'&&!i]),st.bt,v=>{st.bt=+v;all()});
 seg($('#kit'),[['bare','普通','本境良品一身，加本路专属妖宝，四门修行刚够本境',M.ui.bare],['full','养满','极品一身、祭炼五层，炼体炼法神识都到顶，不铭刻',M.ui.full],['ming','铭满','养满的基础上九件都铭本路，吃得到铭刻和共鸣',M.ui.ming],['grad','毕业','搜出来最好的配装：高级法宝、铭满、宗门、大道、功法、斗法丹、灵根根骨圆满。招式都是九层，炼气没有毕业',M.ui.grad,!st.bt&&st.tab!=='all']],st.kit,v=>{st.kit=v;if(v==='grad'&&!st.bt)st.bt=4;all()});
 seg($('#lay'),[[0,'没练满',`招式练到平常渡劫前的层数：${M.realms.map((n,i)=>n+' '+M.lay[i]+' 层').join('、')}`,M.ui.lay,st.kit==='grad'],[9,'九层','招式和战法都练到九层圆满，吃得到九层的伤害倍数','',st.kit==='grad']],st.kit==='grad'?9:st.lay,v=>{st.lay=+v;all()})}
function grp(){$('#grp').innerHTML=M.groups.map(([k,n,ic])=>{const c=M.knobs.filter(x=>x.g===k&&chg(x)).length;return `<button data-g="${k}" class="${st.g===k?'on':''}">${ic}${n}${c?`<em>${c}</em>`:''}</button>`}).join('')}
$('#grp').onclick=e=>{const b=e.target.closest('[data-g]');if(b){st.g=b.dataset.g;Q='';keep();left()}};
const PG={mv:1,path:1,gear:1};
function left(){grp();const P=M.rows.slice(0,9);if(st.g==='mv'&&!st.p)st.p='火';
 $('#flt').innerHTML=(PG[st.g]?(st.g==='mv'?'':`<button class="pc w${st.p?'':' on'}" data-p="">全部</button>`)+P.map(r=>`<button class="pc${st.p===r.k?' on':''}" data-p="${r.k}" aria-label="${r.n}"${tipA(r.n)}>${r.ic}</button>`).join(''):'')+(st.g==='dark'?`<button class="bt" data-off="1"${tipA('玩家看不见的系数全部关掉，看看离了它们差多少。底子那一组改成九路同一个数，其余都变成 ×1')}>${M.groups[5][2]}全部关掉</button><button class="bt" data-off="0">都开回来</button>`:'')+`<input type="search" placeholder="搜名字" aria-label="搜能改的数" value="${esc(Q)}">`;
 list()}
$('#flt').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('p' in b.dataset){st.p=b.dataset.p;keep();left()}else if(b.dataset.off)dark(M.knobs.filter(k=>k.g==='dark'),b.dataset.off==='1')};
$('#flt').oninput=e=>{Q=e.target.value.trim();list()};
const dark=(L,off)=>{setK(L.map(k=>k.id),k=>off?k.off:k.v);list()};
function shown(){let L=M.knobs.filter(k=>k.bt<0||k.bt===st.bt);if(Q)return L.filter(k=>(k.n+k.s+k.p).includes(Q));L=L.filter(k=>k.g===st.g);
 if(st.g==='mv')L=L.filter(k=>!k.mv||k.p===st.p&&k.rq<=st.bt);else if(PG[st.g]&&st.p)L=L.filter(k=>!k.p||k.p===st.p);if(st.g==='gear')L=L.filter(k=>k.rq==null||k.rq<=st.bt);return L}
/* 这一路现在排法里用到的招排前面 */
const used=()=>{const o={};for(const O of [NOW,WAS]){const x=O[st.bt+'|'+st.p];if(x&&x.c)x.c.o.split(' ').forEach(i=>o[i.split('*')[0]]=1)}return o};
function knH(k){const v=val(k),lo=Math.min(k.lo,v),hi=Math.max(k.hi,v),s=k.u==='%'?100:1,on=chg(k);
 return `<div class="kn${on?' on':''}" data-k="${k.id}"><span class="i">${k.ic}</span><span class="n"${tipA(`${k.n}\n${k.tip}\n线上是 ${kv(k,k.v)}`)}>${k.n}</span><span class="sl"><u style="left:calc(7px + (100% - 14px)*${clamp((k.v-lo)/(hi-lo||1),0,1).toFixed(4)})"></u><input type="range" min="${lo}" max="${hi}" step="any" value="${v}" aria-label="${esc(k.s+' '+k.n)}"></span><label class="v"><input type="number" step="any" value="${shw(k,v)}" aria-label="${esc(k.s+' '+k.n)}的数"><small>${k.u==='%'?'%':k.u==='x'?'倍':k.u==='s'?'秒':''}</small></label><button class="x" aria-label="改回线上"${tipA('改回线上的 '+kv(k,k.v))}>↺</button></div>`}
function list(){const L=shown(),S=new Map(),u=st.g==='mv'?used():{};L.forEach(k=>{if(!S.has(k.s))S.set(k.s,[]);S.get(k.s).push(k)});let A=[...S];if(st.g==='mv'&&!Q)A=A.map((x,i)=>[x,x[1][0].mv?u[x[1][0].mv]?1:2+1/(1+x[1][0].rq):x[1][0].id.startsWith('l9')?0:3,i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(x=>x[0]);
 $('#list').innerHTML=A.map(([s,l])=>{const k=l[0];return `<div class="sec"><h3>${k.mv?k.ic:''}${s}${k.mv&&u[k.mv]?`<small class="mut"${tipA('现在最好的排法里就有它')}>正在用</small>`:''}<span class="r">${k.all?`<button class="bt s" data-all="${k.all}"${tipA('九路一起设成同一个倍数')}>九路一起</button>`:''}${k.g==='dark'?`<button class="bt s" data-sec="${esc(s)}">${l.every(x=>Math.abs(val(x)-x.off)<1e-4)?'开回来':'关掉'}</button>`:''}</span></h3>${l.map(k=>knH(k.mv?{...k,ic:M.kic[k.n]||''}:k)).join('')}</div>`}).join('')||'<p class="empty">没有叫这个名字的数</p>'}
const row=(r,id,skip)=>{const k=KM[id],v=val(k),R=r.querySelector('[type=range]'),N=r.querySelector('[type=number]');r.classList.toggle('on',chg(k));if(skip!==R){if(v>+R.max)R.max=v;if(v<+R.min)R.min=v;R.value=v}if(skip!==N)N.value=shw(k,v)};
$('#list').oninput=e=>{const r=e.target.closest('.kn');if(!r)return;const id=r.dataset.k,k=KM[id];let v=+e.target.value;if(e.target.value===''||!isFinite(v))return;if(e.target.type==='range'){v=Math.round(v/k.st)*k.st;if(Math.abs(v-k.v)<k.st*.6)v=k.v}else if(k.u==='%')v/=100;setK(id,v);row(r,id,e.target)};
$('#list').onclick=e=>{const r=e.target.closest('.kn'),b=e.target.closest('button');if(!b)return;if(b.classList.contains('x')){setK(r.dataset.k,KM[r.dataset.k].v);row(r,r.dataset.k)}
 else if(b.dataset.sec){const l=shown().filter(k=>k.s===b.dataset.sec);dark(l,!l.every(x=>Math.abs(val(x)-x.off)<1e-4))}
 else if(b.dataset.all){const l=M.knobs.filter(k=>k.all===b.dataset.all);dlg(`<h3>${M.groups[0][2]}九路一起设成</h3><div class="ac"><input type="text" inputmode="decimal" id="av" value="3" aria-label="倍数"><button class="bt p" id="ago">设成这么多倍</button><button class="bt" id="abk">改回线上</button></div>`);$('#ago').onclick=()=>{const v=+$('#av').value;if(v>0){setK(l.map(k=>k.id),v);list();$('#dlg').close()}};$('#abk').onclick=()=>{setK(l.map(k=>k.id),k=>k.v);list();$('#dlg').close()}}};
/* ---------- 右边：改了哪些 ---------- */
const lbl=k=>(k.mv||k.g==='dark'||k.all?k.s.replace('的伤害倍数','')+' · ':k.g==='mon'?k.s.split(' · ')[0]+' · ':k.g==='mix'?k.s.replace(/（.*/,'')+' · ':'')+k.n+(k.bt>=0?`（${M.realms[k.bt]}）`:'');
function chgBar(){let L=Object.keys(st.kn).map(i=>KM[i]).filter(Boolean),pre='';const N=7,G=M.knobs.filter(k=>k.all),g0=G.length&&val(G[0]);
 /* 九路一起设成同一个数时合成一个标签 */if(G.length&&G.some(chg)&&G.every(k=>Math.abs(val(k)-g0)<1e-4)){L=L.filter(k=>!k.all);pre=`<span class="cg" data-go="${G[0].id}"${tipA('线上：'+G.map(k=>k.n+' '+kv(k,k.v)).join('、'))}>${M.ui.lay}九层圆满 · 九路都是 <b>${kv(G[0],g0)}</b><button data-rma="${G[0].all}" aria-label="改回线上">×</button></span>`}
 const any=L.length||pre;$('#chg').innerHTML=pre+(any?L.slice(0,N).map(k=>`<span class="cg" data-go="${k.id}"${tipA(k.tip)}>${k.ic}${lbl(k)} <b>${kv(k,k.v)} → ${kv(k,val(k))}</b><button data-rm="${k.id}" aria-label="改回线上">×</button></span>`).join('')+(L.length>N?`<span class="mut"${tipA(L.slice(N,N+30).map(k=>`${lbl(k)} ${kv(k,k.v)} → ${kv(k,val(k))}`).join('\n'))}>还有 ${L.length-N} 处</span>`:''):'<span class="mut">还没改，现在和线上一样。左边拖一下试试</span>')+
 `<span class="sp"><button class="bt" data-a="undo" ${UNDO.length?'':'disabled'}>撤销</button><button class="bt" data-a="reset" ${any?'':'disabled'}>全部恢复</button><button class="bt" data-a="sch">${M.ui.save}方案${st.sch.length?` ${st.sch.length}`:''}</button><button class="bt" data-a="exp">${M.ui.out}导出</button></span>`}
$('#chg').onclick=e=>{const b=e.target.closest('button'),g=e.target.closest('[data-go]');if(b&&b.dataset.rma){setK(M.knobs.filter(k=>k.all===b.dataset.rma).map(k=>k.id),k=>k.v);list()}else if(b&&b.dataset.rm){setK(b.dataset.rm,KM[b.dataset.rm].v);list()}else if(b){({undo(){const u=UNDO.pop();if(u){st.kn=JSON.parse(u);SNT=0;all()}},reset(){snap();SNT=0;st.kn={};all()},sch:schemes,exp:exportD})[b.dataset.a]()}
 else if(g){const k=KM[g.dataset.go];st.g=k.g;Q='';if(k.p&&PG[k.g])st.p=k.p;if(k.bt>=0)st.bt=k.bt;all();const r=document.querySelector(`[data-k="${CSS.escape(k.id)}"]`);if(r)r.scrollIntoView({block:'center'})}};
/* ---------- 右边：结果 ---------- */
const MT={boss:['打首领','打倒本境首领要几秒，越短越强。输过的场次按胜率把用时加长'],farm:['刷怪','本境最后两处的妖兽，一小时能斩几只，越多越强'],loss:['掉血','刷怪时每斩一只平均掉几成气血，越少越经打']};
function tabs(){$('#tabs').innerHTML='<div class="seg" id="tb"></div>'+(st.tab==='play'?'':'<div class="seg" id="mt"></div>'+(st.m==='boss'?'<div class="seg" id="th"></div>':'')+`<label class="mut" style="margin-left:auto">和 <select id="cp" style="background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:7px;padding:3px 6px"><option value="">线上</option>${st.sch.map(s=>`<option value="${s.id}"${s.id===st.cmp?' selected':''}>${esc(s.n)}</option>`).join('')}</select> 比</label>`);
 seg($('#tb'),[['one',M.realms[st.bt]+'九路','只看选中的境界'],['all','五境界总览','五个境界一起看，格子点一下就跳过去'],['play','亲手打','带着改过的数进游戏打一场',M.ui.play]],st.tab,v=>{st.tab=v;if(v==='play')play();all()});if(st.tab==='play')return;
 seg($('#mt'),Object.entries(MT).map(([k,[n,t]])=>[k,n,t,{boss:M.ui.win,farm:M.ui.farm,loss:M.ui.loss}[k]]),st.m,v=>{st.m=v;all()});
 if(st.m==='boss')seg($('#th'),[[1,'耐打的首领',`首领气血加厚（现在是 ${st.kit==='grad'?M.hxg:M.hx[st.bt]} 倍），打三十秒上下，不算五行克制，气血掉到七成就补满、很少会死。比各路快慢看这个最准`],[0,'现在的首领','就是游戏里现在的首领，有五行克制，会死人。多半几秒就倒，快慢差得不准']],st.thick,v=>{st.thick=+v;all()});
 $('#cp').onchange=e=>{st.cmp=e.target.value;keep();run()}}
const med=l=>{const a=[...l].sort((x,y)=>x-y);return a.length?a[a.length>>1]:0},avg=l=>l.reduce((a,b)=>a+b,0)/l.length;
/* 汇总：各路用时换成强度（用时的倒数、每小时斩妖），再比 */
function sums(O,b){const g=k=>{const x=O[b+'|'+k];if(!x||x.v==null||!isFinite(x.v))return null;return st.m==='farm'?x.v:1/Math.max(1e-4,x.v)},one=M.rows.slice(0,9).map(r=>g(r.k)),ok=one.every(x=>x!=null),best=Math.max(...one.map(x=>x||0)),mx=l=>{const a=l.map(g).filter(x=>x!=null);return a.length&&best?Math.max(...a)/best:null};
 return {gap:ok?best/Math.min(...one):null,fw:ok?avg(one.slice(0,5))/avg(one.slice(5)):null,fa:mx(['fa2','fa3','fa4','fa5']),wu:mx(['wu2','wu3','wu4']),du:mx(['du'])}}
const ordH=c=>c?`<div class="od">${c.o.split(' ').map(x=>{const [i,n]=x.split('*'),m=M.mv[i]||[i,''];return `<span>${m[1]}${m[0]}${n>1?' ×'+n:''}</span>`}).join('')}</div>`:'';
const TH={};/* 悬停内容：行 → html */
function out(){if(!M||st.tab==='play')return;const el=$('#out'),m=st.m;if(st.tab==='all'){el.innerHTML=allH();return}
 const b=st.bt,a=sums(NOW,b),z=sums(WAS,b),x2=v=>v==null?'—':v.toFixed(2),better=v=>v==null?'—':(v>=1?'强 ':'弱 ')+Math.abs((v-1)*100).toFixed(0)+'%',T=(ic,n,v,w,t)=>`<div class="tl"${tipA(t)}>${ic}<small>${n}</small><b>${v}${w!==v?`<i>${cmpN()==='线上'?'线上':'原来'} ${w}</i>`:''}</b></div>`,R=Object.fromEntries(M.rows.map(r=>[r.k,r]));
 const vs=M.rows.flatMap(r=>[NOW,WAS].map(O=>(O[b+'|'+r.k]||{}).v)).filter(v=>v!=null&&isFinite(v)).sort((x,y)=>x-y),top=vs.length?Math.min(vs[vs.length-1],vs[Math.floor(vs.length*.9)]*1.35)||1:1,w=v=>v==null?0:!isFinite(v)?100:clamp(v/top*100,.5,100);
 const rw=r=>{const k=b+'|'+r.k,n=NOW[k],o=WAS[k];if(!n&&!o)return TOTAL?`<div class="rw wait"><span class="nm">${r.ic}${r.n}</span><span class="bar"></span><span class="now mut">…</span></div>`:'';
  const same=n&&o&&n.c&&o.c&&n.c.o===o.c.o&&n.c.wp===o.c.wp;TH[k]=`<b>${r.n}</b>　${mv(m,n&&n.v)}${m==='boss'&&n&&n.r.n?`　赢 ${Math.round(n.r.w/n.r.n*100)}%（${n.r.n} 场）`:''}\n${n&&n.c?'排法'+ordH(n.c):''}${same?'':o&&o.c?`${cmpN()}时最好的排法`+ordH(o.c):''}`;
  return `<div class="rw${!n||n.wait?' wait':''}"><span class="nm">${r.ic}${r.n}</span><span class="bar" data-th="${k}"><i style="width:${w(n&&n.v)}%;background:${r.c||{fa:'#5fb8c8',wu:'#c8a06a',du:'#b79ae0'}[r.k.slice(0,2)]}"></i><i class="o" style="width:${w(o&&o.v)}%"></i></span><span class="now">${mv(m,n&&n.v)}</span><span class="was">${mv(m,o&&o.v)}</span>${dfH(m,n&&n.v,o&&o.v)}<button class="pb" data-play="${r.k}" aria-label="带着改过的数打${r.n}"${tipA('带着改过的数，亲手打一场'+r.n)}>${M.ui.play}</button></div>`};
 const lg=`<span class="lg"><span><i></i>改过以后</span><span><i class="o"></i>${esc(cmpN())}</span><span>${m==='farm'?'越长越强':'越短越强'}</span></span>`;
 el.innerHTML=`<div class="tiles">${T(M.ui.swap,'九路最强 ÷ 最弱',x2(a.gap),x2(z.gap),'单修九路里最强的是最弱的几倍，越接近 1 越平。以前定的线是裸装 1.6 以内')}${T(R.fa2.ic,'法修 ÷ 武修',x2(a.fw),x2(z.fw),'五系法修的平均，比四门武修的平均')}${T(R.fa2.ic,'多系比最强单修',better(a.fa),better(z.fa),'两系到五系里最好的一套，比单修里最强的一路')}${T(R.wu2.ic,'多门比最强单修',better(a.wu),better(z.wu),'两门到四门里最好的一套，比单修里最强的一路')}${T(R.du.ic,'兼修比最强单修',better(a.du),better(z.du),'法武兼修最好的一套，比单修里最强的一路')}</div>
 <div class="card"><h2>单修九路${lg}</h2>${M.rows.slice(0,9).map(rw).join('')}</div><div class="card"><h2>多系、多门、兼修</h2>${M.rows.slice(9).map(rw).join('')||'<p class="empty">这一档没有备好的排法</p>'}</div>`}
function allH(){const m=st.m,B=[0,1,2,3,4],md=B.map(b=>med(M.rows.slice(0,9).map(r=>(NOW[b+'|'+r.k]||{}).v).filter(v=>v!=null&&isFinite(v)))),col=(v,d)=>{if(v==null||!d)return '#1a3036';const q=clamp(Math.log2(!isFinite(v)?m==='farm'?4:.25:m==='farm'?v/d:d/Math.max(v,1e-4)),-1.6,1.6)/1.6,a=Math.abs(q);return q>=0?`hsl(150 ${20+34*a}% ${18+15*a}%)`:`hsl(12 ${20+40*a}% ${18+18*a}%)`};
 return `<div class="card"><h2>${MT[m][0]}<span class="lg"><span><i style="background:hsl(150 54% 33%)"></i>比同境中位强</span><span><i style="background:hsl(12 60% 36%)"></i>弱</span><span>箭头是和${esc(cmpN())}比</span></span></h2><table><thead><tr><th></th>${B.map(b=>`<th>${M.realms[b]}</th>`).join('')}</tr></thead><tbody>${M.rows.map((r,i)=>`<tr><td><span class="rw" style="display:inline-flex;gap:7px;padding:0;white-space:nowrap;vertical-align:middle">${r.ic}${r.n}</span></td>${B.map(b=>{const k=b+'|'+r.k,n=NOW[k],o=WAS[k];if(!n)return `<td><div class="hc" style="background:#13242a"><span class="mut">${TOTAL&&!(st.kit==='grad'&&!b)?'…':'—'}</span></div></td>`;TH[k]=`<b>${M.realms[b]} · ${r.n}</b>　${mv(m,n.v)}　${esc(cmpN())} ${mv(m,o&&o.v)}\n${ordH(n.c)}`;const g=gain(m,n.v,o&&o.v);return `<td><div class="hc" data-cell="${b}" data-th="${k}" style="background:${col(n.v,md[b])};${n.wait?'opacity:.6':''}"><span>${mv(m,n.v)}</span><small>${g==null||Math.abs(g)<.0005?'':(g>0?'▲':'▼')+(Math.abs(g)*100).toFixed(0)+'%'}</small></div></td>`}).join('')}</tr>`).join('')}
 <tr class="f"><td${tipA('单修九路里最强的是最弱的几倍')}>最强 ÷ 最弱</td>${B.map(b=>{const a=sums(NOW,b).gap,z=sums(WAS,b).gap;return `<td><b>${a?a.toFixed(2):'—'}</b>${a&&z&&Math.abs(a-z)>.005?` ← ${z.toFixed(2)}`:''}</td>`}).join('')}</tr></tbody></table></div>`}
$('#out').onclick=e=>{const p=e.target.closest('[data-play]'),c=e.target.closest('[data-cell]');if(p){st.pk=p.dataset.play;st.tab='play';play();all()}else if(c){st.bt=+c.dataset.cell;st.tab='one';all()}};
/* ---------- 亲手打 ---------- */
let FR=null;
function play(){const k=st.pk=st.pk||'火',key=st.bt+'|'+k;if(st.kit==='grad'&&!st.bt)return;
 $('#play').innerHTML=`<div class="pt"><div class="seg" id="pk" style="flex-wrap:wrap"></div><div class="seg" id="pf"></div><button class="bt p" id="pre">重新开打</button><span id="ps" role="status"></span><span class="mut"${tipA('左边改数，正在打的这一场马上就变。这里是另开的一份，进度不会带回正式存档，也不会动它')}>边打边改，马上生效</span></div><iframe title="带着改过的数进游戏" id="fr"></iframe>`;
 seg($('#pk'),M.rows.map((r,i)=>[r.k,i<9?'':r.n.replace(/法术|武技|法武/,''),r.n,r.ic]),k,v=>{st.pk=v;keep();play()});$('#pre').onclick=play;seg($('#pf'),[['x','耐打的首领',`首领气血加厚到 ${st.kit==='grad'?M.hxg:M.hx[st.bt]} 倍，能打三十秒上下，看得清一整圈出招`,M.ui.win],['b','现在的首领','就是游戏里现在的首领',M.ui.win],['m','小妖','本境最后两处的小妖，连着刷',M.ui.farm]],st.foe||'x',v=>{st.foe=v;keep();play()});
 const go=c=>{window.LABPLAY={kn:knAll(),who:{bt:st.bt,k,kit:st.kit,lay:layOf(st.bt),...c,all:1},th:(st.foe||'x')==='x'?st.kit==='grad'?M.hxg:M.hx[st.bt]:1,mob:st.foe==='m'};$('#fr').src='play.html?v='+V+'&t='+Date.now();FR=$('#fr')},hit=NOW[key];
 if(hit&&hit.c)go(hit.c);else ask({t:'cands',bt:st.bt,k,kit:st.kit,lay:layOf(st.bt),m:'boss'}).then(r=>r.r&&r.r[0]?go(r.r[0]):$('#play').insertAdjacentHTML('beforeend','<p class="empty">这一档没有备好的排法，换一路试试</p>'))}
setInterval(()=>{const e=$('#ps'),l=st.tab==='play'&&FR&&FR.contentWindow&&FR.contentWindow.labStat;if(!e||!l)return;const h=l.down?'<b style="color:var(--dn)">你倒下了</b>，点「重新开打」再来':st.foe==='m'?`斩了 <b>${l.k}</b> 只`:`这一场 ${(l.el||0).toFixed(0)} 秒${l.t.length?`　打完的：<b>${l.t.map(x=>x.toFixed(1)).join('、')} 秒</b>`:''}`;if(e.innerHTML!==h)e.innerHTML=h},400);
const knAll=()=>({...st.kn}),live=()=>{if(st.tab==='play'&&FR&&FR.contentWindow&&FR.contentWindow.labLive)FR.contentWindow.labLive(knAll())};
/* ---------- 方案、导出 ---------- */
const dlg=h=>{const d=$('#dlg');d.innerHTML=h;if(!d.open)d.showModal()};$('#dlg').onclick=e=>{if(e.target===$('#dlg'))$('#dlg').close()};
function schemes(){dlg(`<h3>${M.ui.save}方案</h3><div class="ac" style="margin:0"><input type="text" id="sn" maxlength="24" placeholder="给现在这组数起个名字" aria-label="方案名"><button class="bt p" id="sv">存下来</button></div>${st.sch.map(s=>`<div class="sch${JSON.stringify(s.kn)===JSON.stringify(st.kn)?' on':''}" data-s="${s.id}"><b>${esc(s.n)}</b><span class="mut">改 ${Object.keys(s.kn).length} 处</span><button class="bt s" data-d="use">套上</button><button class="bt s" data-d="cmp"${tipA('右边结果改成和这个方案比')}>和它比</button><button class="bt s" data-d="ow"${tipA('用现在这组数盖掉它')}>更新</button><button class="bt s" data-d="del">删掉</button></div>`).join('')||'<p class="empty">还没有存过方案</p>'}<div class="ac"><button class="bt" id="dc">关上</button></div>`);
 $('#sv').onclick=()=>{st.sch.push({id:'s'+Date.now(),n:$('#sn').value.trim()||'方案 '+(st.sch.length+1),kn:{...st.kn}});keep();chgBar();tabs();schemes()};$('#dc').onclick=()=>$('#dlg').close();
 $('#dlg').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const i=st.sch.findIndex(s=>s.id===b.closest('.sch').dataset.s),s=st.sch[i];({use(){snap();SNT=0;st.kn={...s.kn};all();$('#dlg').close()},cmp(){st.cmp=s.id;all();$('#dlg').close()},ow(){s.kn={...st.kn};all();schemes()},del(){if(b.dataset.sure){st.sch.splice(i,1);if(st.cmp===s.id)st.cmp='';all();schemes()}else{b.dataset.sure=1;b.textContent='真的删掉'}}})[b.dataset.d]()})}
function exportT(){const L=Object.keys(st.kn).map(i=>KM[i]).filter(Boolean),b=st.bt,o=[`平衡实验室导出 · 游戏 v${M.ver}`,'',`改了 ${L.length} 处：`,...M.groups.flatMap(([g,n])=>{const l=L.filter(k=>k.g===g);return l.length?[`【${n}】`,...l.map(k=>`  ${lbl(k)}：${kv(k,k.v)} → ${kv(k,val(k))}`)]:[]})];
 if(!L.length)o.push('  没有');if(M.rows.some(r=>NOW[b+'|'+r.k])){o.push('',`${M.realms[b]} · ${{bare:'普通装',full:'养满',ming:'铭满',grad:'毕业配装'}[st.kit]} · ${layOf(b)} 层 · ${MT[st.m][0]}${st.m==='boss'?st.thick?'（耐打的首领）':'（现在的首领）':''}，左边${cmpN()}、右边改过以后：`,...M.rows.map(r=>[r,NOW[b+'|'+r.k],WAS[b+'|'+r.k]]).filter(x=>x[1]&&x[2]).map(([r,n,w])=>`  ${r.n}：${mv(st.m,w.v)} → ${mv(st.m,n.v)}`));const a=sums(NOW,b),z=sums(WAS,b);if(a.gap&&z.gap)o.push(`  九路最强 ÷ 最弱：${z.gap.toFixed(2)} → ${a.gap.toFixed(2)}`)}
 o.push('','数据（贴回「导入」就能还原）：',JSON.stringify({lab:1,ver:M.ver,kn:st.kn}));return o.join('\n')}
function exportD(){dlg(`<h3>${M.ui.out}导出、导入</h3><textarea id="ex" aria-label="导出内容">${esc(exportT())}</textarea><div class="ac"><button class="bt p" id="ec">复制，发给我照着做</button><button class="bt" id="ei"${tipA('把别处导出的整段贴进上面的框，再点这里')}>导入框里的数</button><button class="bt" id="ex0">关上</button><span class="mut" id="em"></span></div>`);
 $('#ec').onclick=async()=>{const t=$('#ex');try{await navigator.clipboard.writeText(t.value)}catch(e){t.select();document.execCommand('copy')}$('#em').textContent='复制好了'};$('#ex0').onclick=()=>$('#dlg').close();
 $('#ei').onclick=()=>{const m=$('#ex').value.match(/\{"lab":1.*\}/);let o=null;try{o=JSON.parse(m[0])}catch(e){}if(!o||!o.kn){$('#em').textContent='没认出来，要带最后那一行数据';return}snap();SNT=0;const kn={};let no=0;for(const i in o.kn)KM[i]&&isFinite(o.kn[i])?kn[i]=+o.kn[i]:no++;st.kn=kn;all();$('#em').textContent=`套上了 ${Object.keys(kn).length} 处${no?`，有 ${no} 处这个版本没有`:''}`}}
/* ---------- 悬停说明 ---------- */
const tip=$('#tip');document.addEventListener('mousemove',e=>{const t=e.target.closest&&e.target.closest('[data-tip],[data-th]');if(!t||e.buttons){tip.hidden=true;return}const h=t.dataset.th?TH[t.dataset.th]:null,s=h||t.dataset.tip;if(!s){tip.hidden=true;return}if(tip.dataset.s!==s){tip.dataset.s=s;if(h)tip.innerHTML=h;else tip.textContent=s}tip.hidden=false;const w=tip.offsetWidth,q=tip.offsetHeight;tip.style.left=clamp(e.clientX+14,6,innerWidth-w-6)+'px';tip.style.top=(e.clientY+18+q>innerHeight-6?Math.max(6,e.clientY-q-12):e.clientY+18)+'px'});document.addEventListener('pointerdown',()=>tip.hidden=true,true);document.addEventListener('mouseleave',()=>tip.hidden=true);
function all(){keep();top();left();chgBar();tabs();const p=st.tab==='play';$('#play').hidden=!p;$('#out').hidden=p;if(p){const s=[st.bt,st.kit,st.lay,st.pk].join();if(play.s!==s){play.s=s;play()}live()}else{if(FR){$('#play').innerHTML='';FR=null;play.s=''}out();run()}}
ask({t:'meta'}).then(r=>{if(r.err){$('#out').innerHTML=`<p class="empty">${esc(r.err)}</p>`;return}M=r.r;M.knobs.forEach(k=>KM[k.id]=k);for(const i in st.kn)if(!KM[i])delete st.kn[i];M.kic=M.kicon;$('#logo').innerHTML=M.ui.flask;$('#ver').textContent='游戏 v'+M.ver;if(st.bt>4)st.bt=4;all()});
})();
