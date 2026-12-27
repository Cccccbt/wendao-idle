/* 回归：v0.125.0 物品图鉴：全部物品都在、数量与收集一致、未得到的不泄露名字、首次获得有记录、筛选搜索翻页、悬停和脉络、手机不溢出
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/dex.test.js   截图：SHOT=目录 */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const run=async(nm,o)=>{const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(900);
 const shot=async n=>{if(SHOT)await pg.screenshot({path:`${SHOT}/${nm}-${n}.png`})},w=ms=>pg.waitForTimeout(ms);
 const r=await pg.evaluate(async()=>{NOSAVE=true;$('#modal').hidden=true;S.root=['金'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=2;S.meta.lives=3;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[45]);
  const c=S.meta.codex.items;c.zhu=1;/* 早先得到 */Object.keys(ITEMS).forEach((k,i)=>{if(i%3&&k!=='huichun')add(k,2)});add('huichun',3);const f0=S.meta.itf.huichun.slice();add('huichun',1);cxSee('g_qingfeng');S.bank.lingzhi=5;delete c.lingzhi;recalc();S.view='codex';CXPG='sum';force=dirty=true;await new Promise(r=>setTimeout(r,400));
  const L=dexList(),bad=[];L.forEach(x=>{const h=TIPS.dex(x.k),g=dexGot(x.k);if(!h||/undefined|NaN|null/.test(h))bad.push([x.k,h.slice(0,160)]);if(!g&&(h.replace(/天剑阁/g,'').includes(x.n)||dexTile(x).includes(x.n)))bad.push([x.k,'露名',x.n]);if(!g&&/机缘/.test(h))bad.push([x.k,'没来处'])});
  return {n:L.length,/* 没得到过的只列本境界得得到的；得到过的一件不少 */tot:Object.keys(ITEMS).filter(k=>S.meta.codex.items[k]||!ITEMS[k].old&&rOf('i:'+k)<=S.bt).length+Object.keys(GEAR).filter(b=>S.meta.codex.items['g_'+b]||!GEAR[b].old&&rOf('g:'+b)<=S.bt).length,uniq:new Set(L.map(x=>x.k)).size,bad:bad.slice(0,8),nb:bad.length,f:f0,same:JSON.stringify(f0)===JSON.stringify(S.meta.itf.huichun),old:dexFirst('zhu'),now:dexFirst('huichun'),ic:DEXC.filter(c=>/undefined/.test(icon(...DEXI[c]))||icon(...DEXI[c]).length<90)}});
 ck(nm+' 全部物品都在，数量与收集一致',r.n===r.tot&&r.uniq===r.n,r);ck(nm+' 每件悬停都有内容，未得到的不露名、有来处',!r.nb,[r.nb,r.bad]);ck(nm+' 分类图标都有',!r.ic.length,r.ic);
 ck(nm+' 首次获得只记一次，含境界与世数',r.f[1]===2&&r.f[2]===3&&r.same&&/第 3 世 金丹/.test(r.now)&&r.old==='早先得到',r);
 await pg.locator('[data-cxpg="dex"]').click();await w(400);const a=await pg.evaluate(()=>({t:document.querySelectorAll('.dxt').length,no:document.querySelectorAll('.dxt.no').length,cat:document.querySelectorAll('.dxc').length,ov:document.documentElement.scrollWidth>innerWidth,sync:dexGot('lingzhi'),num:document.querySelector('.dxh .row b').textContent,row:[colRows()[0][2],dexList().length].join(' / '),cut:[...document.querySelectorAll('.dxt b,.dxc span')].filter(e=>e.scrollWidth>e.clientWidth+1).length}));
 ck(nm+' 图标格、分类、剪影',a.t===60&&a.no>5&&a.cat===17&&!a.ov&&!a.cut&&a.sync&&a.num===a.row,a);await shot('图鉴');if(o.hasTouch){await pg.evaluate(()=>{const e=document.querySelector('.dxh');scrollTo(0,e.getBoundingClientRect().top+scrollY-200)});await w(400);await shot('图鉴下');await pg.evaluate(()=>scrollTo(0,0));await w(300)}
 /* 翻页、分类、筛选、搜索（页面刷新后字还在） */
 await pg.locator('[data-dxp="1"]').click();await w(250);const p2=await pg.evaluate(()=>document.querySelector('.dxp span').textContent);await pg.locator('[data-dxc="丹药"]').click();await w(250);await pg.locator('[data-dxs="got"]').click();await w(250);const g=await pg.evaluate(()=>({n:document.querySelectorAll('.dxt').length,no:document.querySelectorAll('.dxt.no').length,all:[...document.querySelectorAll('.dxt')].every(e=>dexBy(e.dataset.tipk.slice(4)).c==='丹药')}));
 ck(nm+' 翻页和筛选',/^2 \//.test(p2)&&g.n>10&&!g.no&&g.all,[p2,g]);
 await pg.locator('#dxq').click();await pg.keyboard.type('回春',{delay:30});await w(150);await pg.evaluate(()=>{force=dirty=true});await w(500);const q=await pg.evaluate(()=>({v:$('#dxq').value,fo:document.activeElement.id,t:[...document.querySelectorAll('.dxt b')].map(e=>e.textContent)}));ck(nm+' 搜索',q.v==='回春'&&q.fo==='dxq'&&q.t.length>=1&&q.t.every(x=>x.includes('回春')),q);
 /* 悬停、点开脉络 */
 if(!o.hasTouch){await pg.locator('.dxt').first().hover();await w(350);const t=await pg.evaluate(()=>$('#tip').hidden?'':$('#tip').innerText);ck(nm+' 悬停有首次获得',/首次获得/.test(t),t);await shot('悬停');}
 await pg.locator('button.dxt').first().click();await w(350);const m=await pg.evaluate(()=>{const e=document.getElementById('maio');return !!e&&!e.hidden&&e.innerText.includes('回春丹')});ck(nm+' 点开脉络',m,m);
 const ms=await pg.evaluate(()=>{maiClose();DEX.q='';DEX.cat='all';DEX.st='all';const t=performance.now();for(let i=0;i<10;i++)vCodex();return (performance.now()-t)/10});ck(nm+' 生成一次不超过 30 毫秒',ms<30,ms);
 ck(nm+' 无报错',!errs.length,errs.slice(0,3))};
await Promise.all([run('1600',{viewport:{width:1600,height:1000}}),run('390',devices['iPhone 13'])]);
await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})();
