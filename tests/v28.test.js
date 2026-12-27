/* 回归：去除魔道（规格 28）。旧版魔修存档读进来改回正道、逐项折算、重读不重复发；代码和数据表里没有残留
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/v28.test.js */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const URL=process.env.URL||'http://localhost:8765/index.html';
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};const dir=path.join(__dirname,'..');
/* 残留：更新记录、迁移说明、妖兽画法的代号不算 */
const BAN=/入魔|魔修|魔道|煞气|善缘|恶业|血炼|血池|噬魂幡|万魂幡|魔种|魔尊转世|化煞|黑市/;
for(const f of ['index.html',...fs.readdirSync(path.join(dir,'js')).map(x=>'js/'+x)].filter(f=>f!=='js/save.js')){const L=fs.readFileSync(path.join(dir,f),'utf8').split('\n').map((l,i)=>[i+1,l]).filter(([,l])=>!/^\s*\['0\.\d+\.\d+','20/.test(l)&&BAN.test(l.replace(/\/\*[\s\S]*?\*\//g,'').replace(/广结善缘/g,'')));if(L.length)ok(false,`${f} 残留 ${L.map(x=>x[0]).join('、')} 行`)}
ok(!bad,'界面和数据表没有魔道字样');
(async()=>{const br=await chromium.launch(),pg=await(await br.newContext()).newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(500);
const raw=fs.readFileSync(path.join(__dirname,'fixtures/v0122-mo.json'),'utf8');
const r=await pg.evaluate(raw=>{NOSAVE=true;const o=JSON.parse(raw),m=readSave(raw),m2=readSave(JSON.stringify(m)),s=JSON.stringify(m);const pick=x=>({dx:x.meta.daoxin,gold:x.gold,yx:x.bank.yaoxue,jx:x.gear.map(g=>g.jx||0).join()});
 return{fail:LOADFAIL&&LOADFAIL.why,demon:m.demon,sect:m.sect.id,a:pick(o),b:pick(m),c:pick(m2),got:m.v28.got.length,old:m.meta.old28,gear:m.gear.every(g=>GEAR[g.b]),spl:[...m.spl,...m.spells].every(x=>!x||SPLM[x]),gf:m.gf.every(x=>GFM[x]),bank:Object.keys(m.bank).filter(k=>!ITEMS[k]),bs:BSM[m.bs]&&1,dup:new Set(m.spells.filter(Boolean)).size===m.spells.filter(Boolean).length}},raw);
ok(!r.fail&&r.demon===false&&r.sect==='xh','读档成功，改回正道，仍在血河宗');ok(r.b.dx===r.a.dx+75,`道心 ${r.a.dx} → ${r.b.dx}`);ok(r.b.yx===r.a.yx+2000,'血池退妖血 2000');ok(r.b.gold>r.a.gold&&r.b.jx!==r.a.jx,'灵石、祭炼入账');
ok(JSON.stringify(r.b)===JSON.stringify(r.c),'再读一次不重复折算');ok(r.gear&&r.spl&&r.gf&&r.bs&&r.dup&&!r.bank.length,'没有指向已删条目的引用 '+r.bank);ok(r.old&&r.old.ach.includes('魔道轮回'),'旧成就保留');
await pg.evaluate(r=>{localStorage.clear();localStorage.setItem(KEY,r)},raw);await pg.reload();await pg.waitForTimeout(1500);
const t=await pg.evaluate(()=>{const seen=[];offline(3600,false);const c0=S.xp.cult;S.bt=2;S.xp.cult=XPC[45];recalc();const c1=S.xp.cult;killXp(MONM.huoling);const hi=S.xp.cult-c1;const c2=S.xp.cult;killXp(MONM.fox);const lo=S.xp.cult-c2;return{hi,lo,note:JSON.stringify(S.meta.migNote||'').includes('重归正道')}});
ok(t.note,'变更说明列出折算');ok(t.hi>0&&t.lo>0&&t.lo<t.hi,`斩妖长修为，低境界妖兽更少（${t.hi.toFixed(1)}、${t.lo.toFixed(1)}）`);ok(!errs.length,'无报错 '+errs.slice(0,2));
const d=await pg.evaluate(()=>{NOSAVE=true;S.bt=3;S.dao=S.dao.filter(x=>x!=='daoxin'&&x!=='shanyuan');S.st.sxl=0;S.st.xmDx=0;S.xp.shen=XPT[79];S.xp.cult=cultCap();recalc();const T=tribNew(true);T.simR=1;T.hp=T.hpMax=1e9;while(!T.done)tribStep(T,.25);
 const m=mk();mkOrdersFill();const T0=m.ord[0],K=()=>{const it=m.ord[0].items;it.forEach(([id,n])=>S.bank[id]=(S.bank[id]||0)+n);mkDeliver(0)};m.ord[0]={...T0,f:'丹鼎谷'};K();const a=S.st.sxl;for(let i=0;i<30;i++){m.ord[0]={...T0,f:'散修联盟'};K()}
 const r={xm:T.xmDx,a,n:S.st.sxl,sy:S.dao.includes('shanyuan')};S.st.xmDx=1;checkDao();r.dx=S.dao.includes('daoxin');r.mai=!!MAI.n['e:kx:huoling'];S.view='combat';S.act={sk:'combat',id:'huoling'};resetC();force=true;render();r.ui=!!document.querySelector('#view .kxp');return r});
ok(d.xm>0&&d.xm<1,`记下心魔一段过后剩下的道心 ${(d.xm*100).toFixed(0)}%`);ok(d.a===0&&d.n===30&&d.sy,'广结善缘只数散修联盟的收购单');ok(d.dx,'道心坚定');ok(d.mai&&d.ui,'脉络图和斩妖页都列出修为');
ok(!errs.length,'仍无报错 '+errs.slice(0,2));
await br.close();console.log(bad?`${bad} 项不通过`:'全部通过');process.exit(bad?1:0)})();
