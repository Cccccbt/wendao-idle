// 测试模式：八个标签都能开、每个工具都生效、撤销与重置可靠、正式存档不受影响
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
const root=path.join(__dirname,'..'),mt={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});r.end(d)})});
let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'  ok  ':'  FAIL',n,c?'':JSON.stringify(x))};
(async()=>{await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/index.html`,b=await chromium.launch(),cx=await b.newContext({viewport:{width:1600,height:900}});
const p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto(url);await p.waitForTimeout(500);
// 正式模式：没有测试页内容，动作不生效
let r=await p.evaluate(()=>{save();const g=S.gold;testAct('gold:1000000');return {v:vTest(),same:S.gold===g,tst:!!S.tst}});
ok('正式模式动不了测试功能',r.v===''&&r.same&&!r.tst,r);
await p.evaluate(()=>{NOSAVE=true;const o=JSON.parse(localStorage.getItem('wendao-full-v5'));o.gold=777;o.last=Date.now();localStorage.setItem('wendao-full-v5',JSON.stringify(o));localStorage.setItem('wendao-mode','test')});
const real=await p.evaluate(()=>localStorage.getItem('wendao-full-v5'));
await p.goto(url);await p.waitForTimeout(700);
await p.evaluate(()=>{$('#modal').hidden=true;S.tested=3;S.view='test';testAct('fromreal');S.root=['火'];S.tested=3;$('#modal').hidden=true;force=dirty=true;render()});
ok('复制正式存档',await p.evaluate(()=>S.gold===777&&S.tst===1));
const J=f=>p.evaluate(f);
for(const k of ['role','item','gear','mon','qy','beast','time','save']){await p.evaluate(k=>{testAct('tab:'+k);render()},k);r=await J(()=>[$('#tpage').innerText.length,/undefined|NaN/.test($('#tpage').innerText)]);ok('标签 '+k,r[0]>40&&!r[1],r)}
// 真点击：搜索后点第一格
await J(()=>{testAct('tab:item');render()});await p.fill('#tiq','凝露草');await p.fill('#tin','37');
r=await J(()=>[$('#tres').querySelectorAll('.dxt').length,$('#tres').innerText]);ok('按名字搜物品',r[0]>=1&&r[0]<5&&r[1].includes('凝露草'),r);
await p.click('#tres .dxt');r=await J(()=>{const i=Object.keys(ITEMS).find(k=>ITEMS[k].n==='凝露草');return {n:S.bank[i],dx:JSON.stringify(S.meta.codex||{}).includes('"'+i+'"')}});ok('给任意数量，不记见闻录',r.n===37&&!r.dx,r);
r=await J(()=>{S.bank={};TV.tin='500';testAct('mats');const uq=Object.keys(S.bank).filter(tUniq),all=Object.keys(ITEMS).filter(i=>!tUniq(i)).every(i=>S.bank[i]===500);const u=Object.keys(ITEMS).find(i=>i.startsWith('df_'));testAct('give:'+u);testAct('give:'+u);return {uq,all,one:S.bank[u]}});ok('普通材料不含图谱等，唯一物品只给一件',!r.uq.length&&r.all&&r.one===1,r);
r=await J(()=>{const out={};for(let bt=0;bt<5;bt++)for(const p of P9){testAct('wipe0');TV.tsbt=bt;TV.tsp=p;testAct('setup');const q=[];if(S.bt!==bt)q.push('bt'+S.bt);if(mainPath()!==p)q.push('路'+mainPath());if(!S.spells.length)q.push('无招式');if(!(maxHp()>0))q.push('hp');const n=SLOTS.filter(s=>S.eq[s]).length;if(n<9)q.push('装备'+n);if(q.length)out[bt+p]=q}return out});ok('一键成型 45 种',!Object.keys(r).length,r);
r=await J(()=>{const g=S.gear.length,w=Object.keys(GEAR).find(k=>GEAR[k].slot==='weapon'&&mkBlank(k)&&mkPaths({b:k}).includes('火'));TV.tgm='火';TV.tgj='5';TV.tge='1';testAct('gear:'+w);const x=S.gear.at(-1);return {n:S.gear.length-g,b:x.b===w,jx:x.jx,q:x.q,mk:x.mk,eq:S.eq.weapon===x.u}});ok('给指定装备、祭炼、铭刻并穿上',r.n===1&&r.b&&r.jx===5&&r.q===3&&r.eq&&r.mk==='火',r);
r=await J(()=>{const f=[];MAPS.forEach(m=>[...m.mons,m.boss].forEach(i=>{testAct('mon:'+i);combat(.5);if(!C.mon||C.mon.id!==i)f.push(i)}));YW.forEach(y=>{testAct('yw:'+y.id);combat(.5);if(!C.mon||C.mon.id!==y.id)f.push(y.id)});DGS.forEach(d=>{testAct('dg:'+d.id);if(!S.dgRun)f.push(d.id)});stop();return f});ok('直接打每只妖兽、首领、妖王、秘境',!r.length,r);
r=await J(()=>{stop();S.dgRun=null;testAct('mon:'+MAPS[4].boss);testAct('tf:pile');for(let i=0;i<200;i++){S.hp=maxHp();combat(.1)}const a=C.mon&&C.mhp>0&&C.mon.id===MAPS[4].boss;testAct('tf:pile');testAct('tf:god');testAct('tf:kill');const k=S.kills[MAPS[4].boss]||0;for(let i=0;i<100;i++)combat(.1);const d=S.kills[MAPS[4].boss]>k;testAct('tf:god');testAct('tf:kill');stop();return {a,d,hp:S.hp}});ok('木桩、不会死、一击必杀',r.a&&r.d,r);
r=await J(()=>{testAct('qyrall');const id=QYC[0].id;testAct('qyo:'+id);const a=S.qy[id].s===0;testAct('qyn:'+id);const c=S.qy[id].s===1||S.qy[id].done;QYC.forEach(q=>testAct('qyd:'+q.id));const d=QYC.every(q=>S.qy[q.id].done),e=Object.keys(S.qyB).length>0;testAct('qyr:'+id);const g=!S.qy[id];testAct('qyrall');return {a,c,d,e,g,z:!Object.keys(S.qyB).length&&!Object.keys(S.qy).length}});ok('奇缘遇到、推进、圆满、重置',Object.values(r).every(Boolean),r);
r=await J(()=>{$('#modal').hidden=true;testAct('bclr');TV.tbt='4';TV.tbl='50';TV.tby='2';TAMEM().forEach(m=>testAct('beast:'+m.id));const n=S.beasts.length===TAMEM().length&&S.beasts.every(b=>b.tier===4&&b.lv===50);const b=S.beasts[0];testAct(`btier:${b.u}:1`);const t=S.beasts[0].tier===1&&S.beasts[0].lv===20;testAct('bfight:'+b.u);const f=S.beasts[0].role==='fight';testAct('bdel:'+b.u);return {n,t,f,d:S.beasts.length===TAMEM().length-1}});ok('灵兽阶位、等级、出战、放归',Object.values(r).every(Boolean),r);
r=await J(()=>{const f=[];for(const k of ['sect:ql','rank:4','leader','gold:1','dao:100','full','contrib','allspl','allgf','maxly','lvall:60','bosses','res','ripe','heal','orders','off:3600','setroot','spd:10','spd:1','bt:4','bt:2']){try{testAct(k)}catch(e){f.push([k,e.message])}$('#modal').hidden=true}return {f,l:L('dan'),bt:S.bt}});ok('其余按钮都不报错',!r.f.length&&r.bt===2,r);
r=await J(()=>{const f=[];for(const x of TRST){testAct('rst:'+x[0]);render();$('#modal').hidden=true;try{recalc()}catch(e){f.push([x[0],e.message])}}return {f,g:S.gear.length,b:Object.keys(S.bank).filter(k=>k!=='huichun').length,l:L('forge'),be:S.beasts.length,bt:S.bt}});ok('逐个重置系统',!r.f.length&&r.g===0&&r.b===0&&r.l===1&&r.be===0&&r.bt===2,r);
r=await J(()=>{const g=S.gold;testAct('gold:5');testAct('undo');const u=S.gold===g;testAct('ssave:1');testAct('gold:9');testAct('sload:1');return {u,s:S.gold===g}});ok('撤销与存档位',r.u&&r.s,r);
const code=await J(()=>{save();return enc()});
r=await J(()=>localStorage.getItem('wendao-full-v5'));ok('正式存档一个字没动',r===real);
await J(()=>localStorage.removeItem('wendao-mode'));await p.goto(url);await p.waitForTimeout(500);
r=await p.evaluate(c=>{const g=S.gold;svImport(c);return {t:$('#modal').innerText,g:S.gold===g}},code);ok('正式模式拒收测试存档',r.t.includes('测试模式')&&r.g,r);
ok('无脚本报错',!er.length,er);
await b.close();srv.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
