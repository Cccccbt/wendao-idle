/* 回归：v0.142.0 重要获得的提示：每条来路都会记、会弹；普通材料不弹；一次多样并成一张；十分钟内同一样不重复弹；
   离线只进「出关」单子、后台几段并成一份；开局和转世不算；弹窗开着或鼠标停着不倒计时；点了去对应页；能关掉
   用法：node tests/got.test.js   截图：SHOT=目录 */
const {chromium,devices}=require('playwright'),path=require('path'),fs=require('fs');const R=path.join(__dirname,'..'),SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
/* 0. 源码：直接往功法、招式、战法、灵兽、法宝里塞东西的地方，要么经过 gotIt，要么在下面列明为什么不提 */
{const OKL=[/^function checkSpells/,/^function mkSample/,/^function ccUnseal/,/^\{id:'jian'/,/^if\(t==='(gf|sp)'\)/,/^if\(relic\)/],h=[];
 for(const f of ['core.js','grow.js','fightq.js','ui.js','ui2.js'])fs.readFileSync(path.join(R,'js',f),'utf8').split('\n').forEach((l,i)=>{const n=(l.match(/S\.(gf|spl|bsl|beasts|gear|dao)\.push\(/g)||[]).length,g=(l.match(/got(It|Gear)\(/g)||[]).length;if(n>g&&!OKL.some(r=>r.test(l)))h.push(f+':'+(i+1)+' '+l.slice(0,60))});
 ck('没有绕过登记的来路',!h.length,h)}
const open=async o=>{const c=await br.newContext({...o,defaultBrowserType:undefined}),p=await c.newPage();p.er=[];p.on('pageerror',e=>p.er.push(e.message));await p.goto('file://'+path.join(R,'index.html'));await p.waitForTimeout(700);return p};
const prep=(p,bt=2)=>p.evaluate(bt=>{NOSAVE=true;$('#modal').hidden=true;S=freshLife(freshMeta());resetC();S.root=['金','火'];S.gu=['剑'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=bt;for(const k in SK)if(gateOk(k))S.xp[k]=xpT(k)[40];ACH.forEach(a=>S.meta.ach[a[1]]=1);DAO.forEach(d=>S.dao.push(d.id));S.bsl=BASIC.map(b=>b.id);GOTM=true;S.gold=1e6;recalc();checkSpells();colRec();GOTM=false;
 window.clr=()=>{delete S.meta.codex.items['g_'+MON.find(m=>m.gd&&!isZC(m.gd[0])).gd[0]];S.gear=S.gear.filter(g=>!GEAR[g.b].yb);S.meta.got=[];S.meta.gotN=0;GOTQ.length=0;for(const k in GOTL)delete GOTL[k];[...GC].forEach(gcDrop);$('#modal').hidden=true;document.querySelectorAll('.gc').forEach(e=>e.remove())};clr();force=dirty=true},bt);
const w=(p,ms)=>p.waitForTimeout(ms),shot=async(p,n)=>{if(SHOT)await p.screenshot({path:`${SHOT}/${n}.png`})},cards=p=>p.evaluate(()=>[...document.querySelectorAll('.gc:not(.out)')].map(e=>e.innerText.replace(/\n+/g,' ')));

{const p=await open({viewport:{width:1600,height:1000}});
 ck('新开局不弹',(await cards(p)).length===0&&await p.evaluate(()=>!(S.meta.got||[]).length),await cards(p));
 await prep(p);
 /* 1. 每条来路 */
 const r=await p.evaluate(()=>{const o={},t=(n,f,want)=>{clr();f();const L=S.meta.got.map(e=>e.k+':'+e.x),q=GOTQ.map(e=>e.k+':'+e.x);if(!want.every(x=>L.includes(x)&&(q.includes(x)||/^\!/.test(x))))o[n]=[L,q,want]};
  t('功法',()=>learnGf('changchun'),['gf:changchun']);t('招式',()=>learnSpell('zhangxin'),['sp:zhangxin']);
  {const e=SPL.find(x=>x.evo&&!S.spl.includes(x.evo));t('招式进阶',()=>evoMove(e.id),['sp:'+e.evo])}
  t('玉简',()=>bookDrop(SPLM.wanjian,'x'),['i:mj_wanjian']);t('器谱',()=>puGet('pu_hongchen','x'),['i:pu_hongchen']);t('丹方',()=>dfGet('df_wufa','x'),['i:df_wufa']);
  {const m=MON.find(m=>m.gd&&!isZC(m.gd[0]));t('妖宝',()=>dropYb(m.gd[0],m),['g:'+m.gd[0]]);if($('#modal').hidden===false)o['妖宝弹窗']=1}
  t('灵兽',()=>addBeast('fox'),['b:fox']);for(const i of ['jin_jp','leisui','by_huwang','weimao','lingmai','xuehe_clue','k_yaowang','lg_seed','zk_jian','ccf_dd','cb_baigu','zt_shennong','zb_shennong'])t(i,()=>add(i,1),['i:'+i]);
  t('头一回得灵晶',()=>add('lingjing',1),['i:lingjing']);
  {const id=ACH[0][1];delete S.meta.ach[id];t('成就',()=>{S.bt=2;checkAch()},['ach:'+id])}
  {const q=QYC.find(q=>!q.steps[0].fight);t('奇缘开启',()=>{for(let i=0;i<=QYMAX;i++)qyRoll({sk:q.sk,gear:1})},['qy:'+QYC.find(x=>x.sk===q.sk&&qyLvOk(x)).id]);S.qy[q.id]={s:q.steps.length-1,t0:0,b0:0};t('奇缘圆满',()=>qyAdv(q.id),['qy:'+q.id+'*'])}
  t('宗门传承',()=>{S.meta.ccN={};ccS('dd').n=1;ccWin({cc:'dd',ccK:CCSTG[1][0],n:'x',id:'cc_dd_z'})},['cc:dd:1','i:mj_danhuo2']);
  {const d=DGS.find(d=>d.first.gf);S.gf=S.gf.filter(x=>x!==d.first.gf);t('秘境首通',()=>{S.dgRun={id:d.id,i:0,t0:0,mg:0};delete S.dgc.firsts[d.id];dgChest(d);S.dgRun=null},['gf:'+d.first.gf])}
  {const y=YW[0];S.gf=S.gf.filter(x=>x!==y.gf);t('妖王首斩',()=>{S.kills[y.id]=1;ywWin(MONM[y.id])},['gf:'+y.gf,'i:'+y.pu])}
  clr();const m=MONM.shanxiao;add('jin_jp',1);GSRC='';win(m);add('mu_jp',1);const src=S.meta.got.find(e=>e.x==='mu_jp').w;
  clr();add('yaopi',5);add('lingjing',1);add('tongding',3);add('huichun',2);newGear('qingfeng');const none=S.meta.got.filter(e=>e.x!=='lingjing'||e.n).map(e=>e.x);
  return {o,src,none}});
 ck('每条来路都登记并排进提示',!Object.keys(r.o).length,r.o);ck('来处写当时在斩的妖兽',r.src==='斩山魈',r.src);ck('普通材料、寻常法宝、再得灵晶不提',!r.none.length,r.none);
 const yb=await p.evaluate(()=>{const b=MON.find(m=>m.gd&&!isZC(m.gd[0])).gd[0],k='g_'+b,o=[];let G=[];delete S.meta.codex.items[k];for(const q of [1,1,0,2,2]){clr();S.meta.codex.items[k]=o.length?1:0;S.gear=G;gearAdd({u:S.uid++,b,q,af:[]});G=S.gear;o.push(GOTQ.length)}return o.join('')});ck('妖宝只提头一件和更好的',yb==='10010',yb);
 /* 2. 每一样都画得出来 */
 const inf=await p.evaluate(()=>{const L=[...GF.map(g=>['gf',g.id]),...SPL.filter(x=>!x.gone).map(x=>['sp',x.id]),...BASIC.map(b=>['bs',b.id]),...Object.keys(GEAR).map(b=>['g',b]),...Object.keys(ITEMS).filter(gotRank).map(i=>['i',i]),...TAMEM().map(m=>['b',m.id]),...ACH.map(a=>['ach',a[1]]),...DAO.map(d=>['dao',d.id]),...CHAL.map(c=>['ch',c.id]),...Object.keys(CCS).flatMap(c=>[['cc',c+':1'],['cc',c+':2']]),...QYC.flatMap(q=>[['qy',q.id],['qy',q.id+'*']])],h=[];
  L.forEach(([k,x])=>{const e={k,x,n:2,r:2,t:Date.now(),w:'某处',q:1},I=gotInfo(e);S.meta.got=[e];const s=I&&gcHtml({e})+TIPS.got(k+':'+x)+gotOff([e])+gotList();if(!I||!gotKind(e)||/undefined|NaN|\[object|null/.test(s)||!/某处/.test(s)||!NAV.some(n=>n[0]===I.go))h.push([k,x,I&&I.go])});clr();return {n:L.length,h:h.slice(0,10)}});
 ck(`全部 ${inf.n} 样都有图标、说明和去处`,!inf.h.length,inf.h);
 /* 3. 卡片：弹出、并数量、十分钟内不重复 */
 await p.evaluate(()=>{clr();S.view='cult';S.gf=S.gf.filter(x=>x!=='changchun');learnGf('changchun','斩九尾狐王，遗藏中有一卷《长春功》')});await w(p,900);let c=await cards(p);ck('得功法弹一张卡片',c.length===1&&/功法/.test(c[0])&&/《长春功》/.test(c[0])&&/修炼/.test(c[0]),c);
 ck('不挡操作',await p.evaluate(()=>{const b=document.querySelector('.gc').getBoundingClientRect(),v=$('#view').getBoundingClientRect();return b.left>=v.right-2&&b.right<=innerWidth&&b.bottom<=innerHeight}));await shot(p,'1-单张');
 await p.evaluate(()=>{add('jin_jp',1)});await w(p,600);await p.evaluate(()=>{add('jin_jp',1)});await w(p,600);c=await cards(p);const g=await p.evaluate(()=>S.meta.got.map(e=>[e.x,e.n]));ck('同一样十分钟内不重复弹，清单并数量',c.filter(x=>/精魄/.test(x)).length===1&&JSON.stringify(g)==='[["jin_jp",2],["changchun",1]]',[c,g]);
 /* 4. 一次很多 */
 await p.evaluate(()=>{clr();bookDrop(SPLM.longzhua,'x');puGet('pu_wuxing','x');add('by_huwang',3);add('leisui',1);addBeast('wolf');dropYb('yb_snake' in GEAR?'yb_snake':MON.find(m=>m.gd&&!isZC(m.gd[0])).gd[0],MONM.snake)});await w(p,900);c=await cards(p);ck('一次六样：两张加一张合并',c.length===3&&/另得 4 样/.test(c[2]),c);await shot(p,'2-一次多样');
 await p.locator('[data-gotall]').click();await w(p,400);const l=await p.evaluate(()=>({n:document.querySelectorAll('.glr').length,on:document.querySelector('[data-rlog=got]').classList.contains('on'),dot:$('#gotNew').hidden}));ck('点合并卡翻到清单，角标清掉',l.n===6&&l.on&&l.dot,l);await shot(p,'3-清单');
 await p.locator('.glr button').first().hover();await w(p,450);const tp=await p.evaluate(()=>$('#tip').hidden?'':$('#tip').innerText);ck('清单悬停有来处和时间',/这次得自|时间/.test(tp)&&/刚才/.test(tp),tp);await shot(p,'4-悬停');
 /* 5. 倒计时：弹窗开着、鼠标停着都不走；到点收起 */
 await p.evaluate(()=>{clr();modal('<h3>x</h3>');learnSpell('sanmei')||bookDrop(SPLM.sanmei,'x')});await w(p,900);ck('弹窗开着先等',!(await cards(p)).length);await p.evaluate(()=>{$('#modal').hidden=true});await w(p,600);c=await cards(p);ck('关了弹窗再弹',c.length===1,c);
 await p.locator('.gc .gcm').hover();const l0=await p.evaluate(()=>GC[0].left);await w(p,500);ck('鼠标停着不倒计时',await p.evaluate(l0=>GC[0]&&GC[0].left===l0,l0));await p.mouse.move(400,500);await p.evaluate(()=>GC[0].left=.3);await w(p,900);ck('到点收起，清单还在',!(await cards(p)).length&&await p.evaluate(()=>S.meta.got.length===1&&!GC.length));
 /* 6. 点卡片去对应页；叉号收起；关掉提示 */
 await p.evaluate(()=>{clr();S.view='cult';S.gf=S.gf.filter(x=>x!=='changchun');learnGf('changchun')});await w(p,700);await p.locator('.gc .gcm').click();await w(p,300);ck('点卡片去功法页',await p.evaluate(()=>S.view==='gf'&&!GC.length));
 await p.evaluate(()=>add('yansui',1));await w(p,700);await p.locator('.gcx').click();await w(p,400);ck('叉号收起',!(await cards(p)).length);
 await p.evaluate(()=>{S.view='opt';force=dirty=true});await w(p,300);await p.locator('[data-gotoff]').click();await p.evaluate(()=>{clr();add('ansui',1)});await w(p,700);ck('关掉后不弹仍记',!(await cards(p)).length&&await p.evaluate(()=>S.meta.got.length===1&&S.meta.noGot===1));await p.evaluate(()=>S.meta.noGot=0);
 /* 7. 离线 */
 const of=await p.evaluate(()=>{clr();S.view='cult';S.act=null;const t0=tick;let n=0;const f=t=>{t0(t);if(++n===5){learnGf('hunyuan','修炼中悟出');add('fengsui',2);add('yaopi',9)}};tick=f;S.gf=S.gf.filter(x=>x!=='hunyuan');offline(7200,true);const a=$('#mbody').innerText,first=[...$('#mbody').children].findIndex(e=>e.className==='goff');S.away=awayNew();S.gf=S.gf.filter(x=>x!=='hunyuan');n=0;offline(7200,true);n=0;offline(3600,true);add('leisui',1);tick=t0;awayShow();return {a,b:$('#mbody').innerText,q:GOTQ.length,rec:S.meta.got.map(e=>e.x),first}});await w(p,400);
 ck('出关单子列要紧所得，不另弹',/要紧所得 ?\n?2 样/.test(of.a)&&/《混元金身诀》/.test(of.a)&&/青岚灵髓/.test(of.a)&&!of.q&&of.first===2,of);ck('后台几段和中间的零星所得并成一份',/3 小时/.test(of.b)&&/灵髓 ×4/.test(of.b)&&/混元金身诀/.test(of.b)&&/要紧所得 ?\n?3 样/.test(of.b),of.b);await shot(p,'5-离线');
 const sh=await p.evaluate(()=>{clr();S.away=awayNew();add('leisui',1);const q0=GOTQ.length;awayShow();return [q0,GOTQ.map(e=>e.x),$('#modal').hidden]});ck('只切走一小会儿：回来照常弹卡片',sh[0]===0&&sh[1].join()==='leisui'&&sh[2],sh);
 /* 8. 转世带来的不算 */
 const rb=await p.evaluate(()=>{clr();S.bt=4;S.jie={4:1};S.meta.zt=['zb_shennong'];S.xp.cult=cultCap();S.jie={0:1,1:1,2:1,3:1,4:1};S.lhSet=S.lhSet||{sum:0,chal:[]};rebirth({});return [S.meta.lives,S.meta.got.map(e=>e.x),GOTQ.length,GOTM,has('zt_shennong')]});ck('转世布置不提',rb[0]===2&&!rb[1].length&&!rb[2]&&rb[3]===false&&rb[4],rb);
 ck('1600 无报错',!p.er.length,p.er.slice(0,3))}
{const p=await open(devices['iPhone 13']);await prep(p);await p.evaluate(()=>{clr();learnGf('changchun');puGet('pu_wuxing','x');add('leisui',1);add('by_huwang',3)});await w(p,900);const c=await cards(p),o=await p.evaluate(()=>({ov:document.documentElement.scrollWidth>innerWidth,r:[...document.querySelectorAll('.gc')].every(e=>{const b=e.getBoundingClientRect();return b.left>=0&&b.right<=innerWidth&&b.height<130})}));
 ck('手机：一张加合并，不溢出',c.length===2&&/另得 3 样/.test(c[1])&&!o.ov&&o.r,[c,o]);await shot(p,'6-手机');ck('手机无报错',!p.er.length,p.er.slice(0,3))}
await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})();
