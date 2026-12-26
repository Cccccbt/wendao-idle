/* 说明文字对得上数据：入门引导、上手引导、装备栏提示、修行指南、物品说明里的名字、等级、材料。
   起因：v0.130～0.132 内容重排后，引导还写着「五级炼化妖丹」。用法：node tests/text.test.js */
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const R=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(R,'js',f),'utf8');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(R,'index.html'));await p.waitForTimeout(600);
const D=await p.evaluate(()=>{NOSAVE=true;return {items:Object.values(ITEMS).map(x=>x.n),gear:Object.values(GEAR).map(x=>x.n),acts:Object.values(ALLACT).map(a=>[a.id,actName(a)])}});

/* 1. 引导源码里不许写死等级和物品名：去掉 ${…} 以后不能再有「N 级」或物品、法宝、动作的名字 */
const strip=s=>{let o='',d=0;for(let i=0;i<s.length;i++){if(s[i]==='$'&&s[i+1]==='{'){d++;i++}else if(d&&s[i]==='{')d++;else if(d&&s[i]==='}')d--;else if(!d)o+=s[i]}return o.replace(/\/\*[\s\S]*?\*\//g,'')};
const ui=rd('ui.js'),names=[...new Set([...D.items,...D.gear,...D.acts.map(a=>a[1])])].filter(n=>n.length>=3);
const cut=(a,z)=>{const i=ui.indexOf(a),j=ui.indexOf(z,i);if(i<0||j<0)throw new Error('找不到 '+a);return ui.slice(i,j)};
for(const [n,s] of [['入门引导',cut('const GUIDE=[','const GFREE=')],['装备栏提示',cut('const SLOTHINT=','function lockedView')],['上手引导',rd('guide.js')]]){const t=strip(s);
 ck(n+'没有写死等级',!/[0-9一二三四五六七八九十]+ ?级/.test(t),t.match(/.{0,20}[0-9一二三四五六七八九十]+ ?级.{0,10}/g));const h=names.filter(x=>t.includes(x)&&x!=='身外化身');ck(n+'没有写死物品名',!h.length,h)}

/* 2. 撤下的名字不再出现在给人看的文字里（更新记录、搬迁说明除外） */
const GONE='炼化青叶灵气 吞吐灵晶 服紫霞丹 雪莲吐纳 药浴淬体 铁木桩功 寒潭锻骨 青叶凝神 寒竹听风 紫云观想 服凝元丹 七彩观想 妖兽肉喂养 核心阵纹 傀儡躯干 傀儡关节 狼王牙 灵芝孢子 安神草种'.split(' ');
const shown=await p.evaluate(()=>{const o=[];for(const i in ITEMS)if(!ITEMS[i].old&&ITEMS[i].d)o.push(ITEMS[i].n+'：'+ITEMS[i].d);DAO.forEach(x=>o.push(x.n+'：'+x.d));ACH.forEach(x=>o.push(x[3]));GF.forEach(x=>o.push(x.n+'：'+x.d));for(const k in SYSLINE)o.push(SYSLINE[k]);for(const k in SK)if(k!=='combat')o.push(sysFlow(k));QYC.forEach(q=>q.steps.forEach(s=>o.push(s.t+(s.btn||''))));
 for(const k in GATEDESC)o.push(GATEDESC[k]);GUIDE.forEach(g=>o.push(g[1]+g[2]));SG.forEach(g=>g.st.forEach(s=>o.push(sgV(s[1])+sgV(s[2]))));for(const k in SLOTHINT)o.push(SLOTHINT[k]);o.push(guideSec());return o});
{const h=shown.filter(t=>GONE.some(g=>t.includes(g)));ck('没有提到撤下的东西',!h.length,h.slice(0,5));const u=shown.filter(t=>/undefined|NaN|\[object/.test(t));ck('没有空值',!u.length,u.slice(0,5))}
for(const f of ['ui.js','ui2.js','guide.js','core.js','mai.js','eff.js','use.js']){const t=rd(f).replace(/\/\*[\s\S]*?\*\//g,''),h=GONE.filter(g=>t.includes(g));ck(f+' 没有提到撤下的东西',!h.length,h)}

/* 3. 物品说明：说「炼某某、做某某」，某某的方子里就得有它；说某妖兽掉落，那只妖兽就得掉它 */
const M=await p.evaluate(()=>{const by={},add=(n,i)=>(by[n]=by[n]||new Set()).add(i),bad=[],CN='零一二三四五',KD={labor:'劳作傀',dan:'丹傀',qi:'器傀',war:'战傀',hufa:'护法傀'};
 for(const n of [...Object.values(ITEMS),...Object.values(GEAR)].map(x=>x.n))by[n]=by[n]||new Set();
 for(const a of Object.values(ALLACT)){const n=[];if(a.gear)n.push(GEAR[a.gear].n);for(const o in a.out||{})n.push(ITEMS[o].n);if(a.pup)n.push(CN[a.pup.tier]+'阶'+KD[a.pup.kind]);for(const x of n)for(const i in a.in||{})add(x,i)}
 const ns=Object.keys(by).filter(n=>n.length>1).sort((a,b)=>b.length-a.length),V='炼|做|画|磨成|做成|打';
 for(const i in ITEMS){const it=ITEMS[i];if(it.old||!it.d||it.pu||/秘方|图谱|器谱|玉简/.test(it.d))continue;
  for(const seg of it.d.split(/[，。；]/)){let t=seg;if(!new RegExp('('+V+')').test(t)||/炼成|只当|残|所得|来源|时(消耗|服用)|同阶|打成的/.test(t))continue;for(const n of ns)if(n!==it.n&&new RegExp('(^|炼|做|画|磨成|、|也)'+n).test(t)){t=t.split(n).join('▮');if(!by[n].has(i))bad.push(`${it.n}：「${seg}」，但${n}的方子里没有它`)}}
  const d=it.d.match(/([一-龥]+?)掉落/);if(d){const m=MON.filter(m=>d[1].endsWith(m.n)).sort((a,b)=>b.n.length-a.n.length)[0];if(m){const ok=(m.drops||[]).some(x=>x[0]===i)||(m.uq&&m.uq[0]===i)||(SPMAT[m.id]&&SPMAT[m.id][0]===i)||JSON.stringify(m).includes('"'+i+'"');if(!ok&&!/^by_/.test(i)&&!/灵材|骨材/.test(it.d))bad.push(`${it.n}：说${m.n}掉落，其实不掉`)}}}
 return bad});
ck('物品说明的用途、来处和数据一致',!M.length,M);

/* 4. 代码里按 id 数动作次数的，动作要还在（注明由谁接替的除外） */
{const ids=new Set(D.acts.map(a=>a[0])),sk=new Set(await p.evaluate(()=>Object.keys(SK))),OK=new Set(['n4']),h=[];for(const f of fs.readdirSync(path.join(R,'js'))){if(f==='save.js')continue;for(const m of rd(f).matchAll(/(?:S\.st\.acts(?:\|\|\{\}\))?\.|\bGA\('|\bgA\('|\bgLv\('|\bgIn\('|ALLACT\.)([a-z][a-z_0-9]*)/g))if(!ids.has(m[1])&&!sk.has(m[1])&&!OK.has(m[1]))h.push(f+' '+m[1])}ck('按 id 引用的动作都还在',!h.length,h)}

/* 5. 新档照着引导一步步做：每一步要做的事当时都做得到，十五步走完 */
const G=await p.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);modal=()=>{};S.root=['火'];S.tested=3;S.meta.hg={i:0,off:false,done:false};S.bt=0;S.gold=0;recalc();S.view='cult';const log=[],T=(f,n)=>{for(let i=0;i<n&&!f();i++){tick(.5);goalTick();FX.length=0}return f()};
 const go=(id,f,n)=>{if(!gAllow(ALLACT[id].sk))return '还锁着 '+SK[ALLACT[id].sk].n;const w=canDo(ALLACT[id]);if(w)return actName(ALLACT[id])+' 做不了：'+w;stop();start(id);return T(f,n||4000)?'':actName(ALLACT[id])+' 做了很久没够'};
 const did={};
 for(let k=0;k<60;k++){guideStep();const i=S.meta.hg.i;if(i>=GUIDE.length)return {i,log};const st=GUIDE[i],ok=()=>gDone(st);let e='';if(did[i]>6)return {i,t:st[1],log};did[i]=(did[i]||0)+1;
  const need=(id,n)=>{const a=ALLACT[id],x=Object.keys(a.in||{});for(const m of x){const lack=()=>(S.bank[m]||0)>=a.in[m]*n;if(lack())continue;const P=Object.values(ALLACT).find(q=>q.out&&q.out[m]&&!canDo(q,1));if(!P)return '没处得 '+ITEMS[m].n;const w=need(P.id,Math.ceil(a.in[m]*n/P.out[m])*(P.sk==='alch'?3:1)/* 会炸炉，料多备些 */);if(w)return w;const z=go(P.id,lack);if(z)return z}return ''};
  if(st[0]==='combat'){stop();S.hp=maxHp();fight(MAPS[0].mons[0]);T(()=>{S.hp=maxHp();return ok()},20000)}
  else if(st[0]==='gear'){const g=S.gear.find(x=>GEAR[x.b].slot==='weapon');if(g)S.eq.weapon=g.u}else if(st[0]==='zs'){S.view='zs';force=dirty=true;render();const q=document.querySelector('#ots .emp.gdhl');if(!q)e='没有亮着的空格';else{ordClick(q.dataset);const o=document.querySelector('#modal [data-opk]');if(o)ordClick(o.dataset);else ordPicked(S.spl.find(id=>mvOpen(SPLM[id])))}}
  else if(/队列/.test(st[1])){S.queue=[{id:'x2',g:{type:'n',v:3}},{id:'x1',g:{type:'n',v:3}}]}
  else{const m={0:'x1',1:'h1',2:'w1',3:'a1',6:'x2',7:'x1',8:'m1',9:'f1',10:'f2',12:'tb1'}[i];if(i===6&&!(S.bank.yd1>0)){fight(MAPS[0].mons[0]);T(()=>{S.hp=maxHp();return S.bank.yd1>=3},20000)}
   const w=ALLACT[m].in?need(m,i===12?3:i===3?1:1):'';e=w||go(m,()=>ok()||!S.act)}
  if(e&&!ok())log.push(st[1]+'：'+e)}return {i:S.meta.hg.i,t:(GUIDE[S.meta.hg.i]||[])[1],log}});
ck('新档能照引导走完十五步',G.i>=15&&!G.log.length,G);
ck('没有页面报错',!er.length,er);console.log(bad?bad+' 项失败':'全部通过');await b.close();process.exit(bad?1:0)})();
