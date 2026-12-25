/* 回归：v0.138.0 基础妖材按类掉落：真打掉得出来，首领各 3、妖王各 10，宗门切磋不受影响，老存档旧材料还在
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/yaocai.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const pg=await br.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;for(const k in SK)S.xp[k]=XPT[90];S.orders=[];
 /* v0.155.0 化神苦战妖兽两三下就能打倒没穿法宝的人，这里只查掉落，穿齐五阶 */for(const sl of SLOTS){const b=Object.keys(GEAR).find(x=>GEAR[x].slot===sl&&GEAR[x].tier===5&&!GEAR[x].yb&&!GEAR[x].arch&&!GEAR[x].nr);if(b){const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[sl]=u}}recalc()});
const T=async(n,f)=>{const r=await pg.evaluate(f);ck(n,r===true,r)};
await T('每只普通妖兽打 60 只，本阶皮血骨（或魂）都掉得出来，不掉别阶的',()=>{const all=new Set(YCAI.flat().filter(Boolean));
 for(let s=0;s<5;s++)for(const id of MAPS[s].mons){S.bank={[S.food||'huichun']:1e6};stop();S.goal=null;S.queue=[];S.pend=[];S.qBack=null;S.bossC={};S.bossFrom=S.bossLoop=null;S.retreat=0;S.zo={[s]:3};fight(id);for(let i=0;i<3000&&(S.kills[id]||0)<60;i++){S.hp=maxHp();tick(.5);FX.length=0;if(C.mon)C.mhp=Math.min(C.mhp,1);if(!S.act)fight(id)}
  const got=Object.keys(S.bank).filter(i=>all.has(i)&&S.bank[i]>0).sort().join(),want=ycOf(id,s).slice().sort().join();if(got!==want)return [id,S.kills[id],got,want]}return true});
await T('首领必得各 3，妖魂归骷髅和魔',()=>MAPS.every((mp,s)=>ycOf(mp.boss,s).every(i=>MONM[mp.boss].drops.some(d=>d[0]===i&&d[1]===1&&d[2]===3)))&&ycOf('gujiang',1).join()==='yaohun'&&ycOf('tianmozun',4).join()==='yaohun5');
await T('妖王每次各 10',()=>{for(const y of YW)for(const n of [1,2]){S.bank={};S.kills[y.id]=n;ywWin({id:y.id,n:y.n});if(!ycOf(y.id,y.map).every(i=>S.bank[i]===10))return [y.id,n,S.bank]}return true});
await T('名字、图标、说明齐全',()=>YCAI.flat().filter(Boolean).concat('xiaomao','huhao','langchi','youlin').every(i=>ITEMS[i]&&ITEMS[i].n&&ITEMS[i].d&&ITEMS[i].v>0&&/<path/.test(icon(ITEMS[i].ic,ITEMS[i].c))&&itemCat(i)));
await T('老存档读入，旧材料一件不少',()=>{const o=JSON.parse(JSON.stringify(S));o.sv='0.137.1';o.meta.lastVer='0.137.1';o.bank={yaopi:7,mangpi:9,huojing:5,yaohun:3};const n=readSave(JSON.stringify(o));return n.bank.yaopi===7&&n.bank.mangpi===9&&n.bank.huojing===5&&n.bank.yaohun===3||n.bank});
ck('没有报错',!errs.length,errs);await br.close();process.exit(bad?1:0)})();
