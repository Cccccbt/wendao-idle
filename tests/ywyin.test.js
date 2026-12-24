/* 回归：v0.144.1 妖王引子的灵石约为同阶斩妖半小时到手的灵石；差一枚不给打，够了只扣这么多，材料照旧
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/ywyin.test.js   截图：SHOT=目录 */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const pg=await br.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:2}),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;for(const k in SK)S.xp[k]=XPT[90];S.orders=[];recalc()});
const WANT=[1500,12000,27000,75000,150000];
ck('五只的灵石数',JSON.stringify(await pg.evaluate(()=>YWYIN))===JSON.stringify(WANT));
const r=await pg.evaluate(()=>YW.map(y=>{const o={n:y.n};stop();S.kills[MAPS[y.map].boss]=YWOPEN;y.yin.forEach(([i,n])=>S.bank[i]=n+1);
 S.gold=YWYIN[y.map]-1;o.why=ywWhy(y);ywFight(y.id);o.no=!(S.act&&S.act.id===y.id)&&S.gold===YWYIN[y.map]-1;
 S.gold=YWYIN[y.map]+7;ywFight(y.id);o.yes=!!(S.act&&S.act.id===y.id);o.left=S.gold;o.mat=y.yin.map(([i])=>S.bank[i]);o.q=y.yin.map(x=>x[1]);stop();return o}));
for(const x of r){ck(`${x.n}：少一枚灵石不能打，也不扣`,/灵石/.test(x.why)&&x.no,x);ck(`${x.n}：刚好够就能打，只扣定价`,x.yes&&x.left===7,x);ck(`${x.n}：材料各 20、信物 1，照旧扣`,x.q.join()==='20,20,1'&&x.mat.join()==='1,1,1',x)}
const loc=await pg.evaluate(()=>YW.flatMap(y=>{const mp=MAPS[y.map],drop=id=>[...mp.mons,mp.boss].some(m=>(MONM[m].drops||[]).some(d=>d[0]===id)||(SPMAT[m]||[])[0]===id);return y.yin.filter(([i])=>!drop(i)).map(([i])=>y.n+'：'+ITEMS[i].n)}));
ck('v0.144.2 五份引子的材料都在妖王所在地图掉',!loc.length,loc);
const ui=await pg.evaluate(()=>YW.map(y=>{const d=document.createElement('div');d.innerHTML=ywCard(y,false);const c=[...d.querySelectorAll('.dch')].find(e=>e.querySelector('i').textContent==='灵石');return c&&[c.querySelector('em').textContent,fmt(YWYIN[y.map]),c.title]}));
ck('卡片上写的就是定价，说明不再写「一小时」',ui.every(x=>x&&x[0]===x[1]&&!/一小时/.test(x[2])),ui);console.log('     卡片显示',ui.map(x=>x[0]).join('、'));
if(process.env.SHOT){await pg.evaluate(()=>{S.gold=4e5;S.view='yw';force=true;render()});await pg.waitForTimeout(600);await pg.screenshot({path:process.env.SHOT+'/yw.png'})}
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
