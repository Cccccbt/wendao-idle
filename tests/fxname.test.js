// 界面不许露出内部代号：每个属性键都有中文名；逐页、逐标签、逐个悬停扫一遍文字
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const root=path.join(__dirname,'..'),b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,2500))};
const src=fs.readdirSync(root+'/js').map(f=>fs.readFileSync(root+'/js/'+f,'utf8')).join('\n');
const names=[...new Set([...src.matchAll(/^(?:const|let) ([A-Za-z_$][\w$]*)\s*=/gm)].map(m=>m[1]))];
const p=await(await b.newContext({viewport:{width:1600,height:1000}})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem('wendao-mode','test')}catch(e){}});
await p.goto('file://'+path.join(root,'index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(names=>{NOSAVE=true;const hi=setInterval(()=>{},1e9);for(let i=0;i<=hi;i++)clearInterval(i);S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;gainXp=()=>{};checkAch=()=>{};
const o={},LAT=/[A-Za-z]{2,}/,known=k=>{try{const t=fxText({[k]:.1});return !LAT.test(t)&&!/特殊效果|特效几率|undefined/.test(t)}catch(e){return false}};
// 一、属性键：数据里挂在 b、fx、yb 等加成字段上的，和实际汇总进 B 的
const F={},seen=new WeakSet,BAG=new Set(['b','fx','yb','bon','zo']);const bag=(q,w)=>{for(const k in q)if(typeof q[k]==='number')(F[k]=F[k]||[]).push(w)};
const walk=(q,w,d)=>{if(!q||typeof q!=='object'||q instanceof Node||seen.has(q)||d>7)return;seen.add(q);for(const k of Object.keys(q)){const v=q[k];if(BAG.has(k)&&v&&typeof v==='object'&&!Array.isArray(v))bag(v,w+'.'+k);walk(v,w+'.'+k,d+1)}};
for(const n of names){if(n==='S'||n==='C'||n==='LED')continue;let v;try{v=eval(n)}catch(e){continue}walk(v,n,0)}bag(FXSWAP,'');for(const k in FXSWAP)bag(FXSWAP[k],'FXSWAP.'+k);
// 二、养一个什么都有的存档
S.bt=4;for(const k in SK)S.xp[k]=XPT[98];S.stg={ti:BODY.length-1,shen:5};S.root=['火'];S.gu=['拳'];S.gf=GF.map(g=>g.id);S.dao=DAO.map(d=>d.id);S.daoe=S.dao.slice(0,daoSlots());SPL.forEach(x=>{if(!x.gone&&!S.spl.includes(x.id))S.spl.push(x.id);S.shm[x.id]=MOVEXP[9]});S.bsl=BASIC.map(x=>x.id);S.bsm={};BASIC.forEach(x=>S.bsm[x.id]=BSXP[9]);S.gold=1e9;
for(const k in ITEMS)S.bank[k]=50;S.gear=[];S.eq={};for(const g in GEAR){const x={u:S.uid++,b:g,q:3,af:[]};S.gear.push(x);if(GEAR[g].yb||!S.eq[GEAR[g].slot])S.eq[GEAR[g].slot]=x.u}
for(const id of TIZHI.map(t=>t.id)){S.body2=id;S.bodies=[id];recalc();bag(B,'B')}TAMEM().map(m=>m.id).slice(0,15).forEach(id=>{try{const x=addBeast(id);if(x){x.tier=4;x.lv=30}}catch(e){}});
S.spells=[SPL.find(x=>x.k==='fa'&&!x.gone).id,SPL.find(x=>x.k==='wu'&&!x.gone).id];recalc();bag(B,'B');
o.keys=Object.keys(F).length;o.un=Object.keys(F).filter(k=>!known(k)).map(k=>k+' '+[...new Set(F[k])].slice(0,3));o.wu=fxText({wuElDmg:.05});
// 三、扫文字
const hit={},OK=/\b(?:AI|HP|v?\d[\w.]*|UI|ID|JSON|GitHub|PR|px|Esc|Ctrl|Tab|Enter|Shift|iPhone|Safari|Chrome|WASM)\b/g,scan=(html,w)=>{const d=document.createElement('template');d.innerHTML=html;d.content.querySelectorAll('style,script,textarea,input,.log,#log').forEach(e=>e.remove());let t='';const W=document.createTreeWalker(d.content,NodeFilter.SHOW_TEXT);while(W.nextNode())t+=W.currentNode.data+'\n';d.content.querySelectorAll('[title],[data-tip],[aria-label]').forEach(e=>{for(const a of ['title','data-tip','aria-label'])t+=(e.getAttribute(a)||'')+'\n'});const m=t.replace(OK,'').match(/.{0,12}(?:[A-Za-z]{2,}|NaN).{0,8}/g);if(m)m.forEach(x=>{hit[x.trim()]=hit[x.trim()]||w})};
o.views=0;const tipk=new Set();const view=(w)=>{force=true;render(true);const h=document.querySelector('#view').outerHTML;scan(h,w);document.querySelectorAll('[data-tipk]').forEach(e=>tipk.add(e.dataset.tipk));o.views++};
const vs=[...new Set([...NAV.map(n=>n[0]),...(typeof NT!=='undefined'?NT.map(n=>n[0]):[]),...Object.keys(SK)])].filter(v=>v&&v!=='test'&&!/^[#!]/.test(v));for(const v of vs){S.view=v;try{view(v)}catch(e){(o.err=o.err||[]).push(v+':'+e.message)}
 // 页内标签
 const n=document.querySelectorAll('#view .tabs button,#view .seg button').length;for(let i=0;i<Math.min(n,14);i++){const t=document.querySelectorAll('#view .tabs button,#view .seg button')[i];if(!t||t.disabled)continue;t.click();try{view(v+'/'+t.textContent.trim())}catch(e){(o.err=o.err||[]).push(v+'/'+i+':'+e.message)}S.view=v}}
$('#modal').hidden=true;
WTAB.forEach(([k])=>{try{whoOpen(k);whoSync&&whoSync();const e=document.querySelector('#modal')||document.body;scan(e.innerHTML,'角色/'+k);document.querySelectorAll('[data-tipk]').forEach(q=>tipk.add(q.dataset.tipk));o.views++}catch(e){(o.err=o.err||[]).push('who '+k+e.message)}});
const M=(w,f)=>{try{f().forEach(h=>scan(h||'',w))}catch(e){(o.err=o.err||[]).push(w+e.message)}};
M('功法',()=>GF.map(g=>fxText(g.p)));M('道果',()=>DAO.map(g=>fxText(g.b)));M('妖宝',()=>Object.values(GEAR).flatMap(g=>[g.yb,g.fx].filter(Boolean).map(fxText)));
M('装备格',()=>S.gear.map(g=>{S.eq[GEAR[g.b].slot]=g.u;return dollHtml()}));
Object.keys(ITEMS).forEach(k=>tipk.add('item:'+k));SPL.forEach(x=>tipk.add('mv:'+x.id));Object.keys(MONM).forEach(k=>tipk.add('mon:'+k));DGS.forEach(d=>tipk.add('dg:'+d.id));Object.keys(SX).filter(k=>!SX[k].length).forEach(k=>tipk.add('st:'+k));
o.tips=0;for(const k of tipk){const i=k.indexOf(':'),f=TIPS[i<0?k:k.slice(0,i)];if(!f)continue;let h='';try{h=f(i<0?'':k.slice(i+1))}catch(e){continue}o.tips++;if(h)scan(h,'悬停 '+k)}
o.hit=Object.entries(hit).slice(0,60);return o},names);
ck(`属性都有中文名（${r.keys} 个）`,r.keys>60&&!r.un.length,r.un);ck('武技伤害：'+r.wu,r.wu==='武技伤害 +5%',r.wu);
ck(`页面与悬停没有内部代号（${r.views} 屏、${r.tips} 个悬停）`,!r.hit.length&&r.views>40&&r.tips>300,r.hit);ck('逐页没有报错',!r.err&&!er.length,[r.err,er]);
await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
