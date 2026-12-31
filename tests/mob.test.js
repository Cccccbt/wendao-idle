/* 回归：v0.224.0 手机外壳：右滑出菜单、左滑出右栏、贴边起手、返回键先后、底部那条、横滚条不抢、电脑宽度不受影响
   用法：node tests/mob.test.js   截图：SHOT=目录 */
const {chromium}=require('playwright'),path=require('path');const R=path.join(__dirname,'..'),SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const open=async o=>{const c=await br.newContext(o),p=await c.newPage();p.setDefaultTimeout(5000);p.er=[];p.on('pageerror',e=>p.er.push(e.message));await p.goto('file://'+path.join(R,'index.html'));await p.waitForTimeout(600);
 await p.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S=freshLife(freshMeta());resetC();S.root=['金','火'];S.gu=['剑'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=1;for(const k in SK)if(gateOk(k))S.xp[k]=xpT(k)[30];ACH.forEach(a=>S.meta.ach[a[1]]=1);recalc();S.view='alch';force=dirty=true;render()});
 await p.addStyleTag({content:'#gots{display:none!important}'});await p.waitForTimeout(250);return p};
{const p=await open({viewport:{width:390,height:664},hasTouch:true,isMobile:true}),c=await p.context().newCDPSession(p),w=ms=>p.waitForTimeout(ms);
 const T=(t,x,y)=>c.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]});
 const sw=async(x0,y0,x1,y1,mid)=>{await T('touchStart',x0,y0);let r;for(let i=1;i<=10;i++){await T('touchMove',x0+(x1-x0)*i/10,y0+(y1-y0)*i/10);await w(16);if(mid&&i===6)r=await p.evaluate(mid)}await T('touchEnd');await w(320);return r};
 const st=()=>p.evaluate(()=>(drawOn()?'菜单':'')+(sideOn()?'右栏':'')+(document.querySelector('#modal:not([hidden])')?'弹窗':''));
 const is=async(n,want)=>{const s=await st();ck(n,s===want,s)},back=async()=>{await p.goBack().catch(()=>{});await w(300)};
 ck('页面不横向溢出',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const x=await sw(120,560,330,568,()=>$('#nav').getBoundingClientRect().left);await is('页面中间右滑开菜单','菜单');ck('菜单跟着手指走',x<-20&&x>-280,x);
 await sw(300,400,120,405);await is('左滑收菜单','');
 await sw(300,560,100,566);await is('左滑开右栏','右栏');ck('右栏在屏幕里',await p.evaluate(()=>{const r=$('#rside').getBoundingClientRect();return r.right<=innerWidth+1&&r.left>=0&&r.height>=innerHeight-1}));
 await sw(150,400,330,406);await is('右滑收右栏','');
 await sw(150,560,185,562);await is('只滑一点不开','');
 await sw(4,560,200,566);await is('贴边右滑开菜单','菜单');await back();await is('返回收菜单','');
 await p.evaluate(()=>modal('<h3>试</h3>'));await back();await is('返回先关弹窗','');await back();await is('再返回开菜单','菜单');ck('没离开页面',await p.evaluate(()=>typeof S==='object'));
 ck('菜单由返回打开时不再垫一层，再返回就离开',await p.evaluate(()=>!(history.state&&history.state.wd)));await p.evaluate(()=>closeDrawer());
 await p.evaluate(()=>scrollTo(0,0));await sw(8,560,12,330);ck('贴边竖滑照样翻页',await p.evaluate(()=>scrollY>120),await p.evaluate(()=>scrollY));await is('竖滑不开菜单','');
 /* 横着能滚的条让它自己滚 */
 const bx=await p.evaluate(()=>{const e=[...document.querySelectorAll('#view *')].find(e=>e.scrollWidth>e.clientWidth+30&&/auto|scroll/.test(getComputedStyle(e).overflowX));if(!e)return null;e.scrollIntoView({block:'center'});e.scrollLeft=0;const r=e.getBoundingClientRect();return r.top+r.height/2});
 if(bx!=null){await w(100);await sw(300,bx,120,bx+2);await is('横滚条上左滑不开右栏','')}else ck('找到横滚条',false);
 await p.evaluate(()=>{scrollTo(0,0);S.queue=[];const id=Object.keys(ALLACT).find(i=>ALLACT[i].sk==='herb');start(id);qAdd({id,g:{type:'n',v:9}});force=dirty=true;render()});await w(1200);
 const d=await p.evaluate(()=>[$('#dock').innerText.replace(/\s+/g,' '),parseFloat($('#dkp').style.width||$('#dkp').style.transform.replace(/[^\d.]/g,''))||0,qSlots(),QMAX,actName(ALLACT[S.act.id])]);
 ck('底部写着在做什么和排了几件',d[0].includes(d[4])&&d[0].includes(`${d[2]}/${d[3]}`),d);ck('底部进度在走',d[1]>0,d);
 for(const [k,s] of [['rdo','#rdo'],['rq','#rq'],['rmsg','#rmsg']]){await p.tap(`#dock [data-dk=${k}]`);await w(320);const v=await p.evaluate(s=>{const r=$(s).getBoundingClientRect();return sideOn()&&r.top<innerHeight-60&&r.bottom>60},s);ck('底部点开 '+k,v);if(SHOT)await p.screenshot({path:`${SHOT}/mob-${k}.png`});await p.tap('#rsh button');await w(300)}
 await p.tap('#dock [data-dk=nav]');await w(300);await is('底部菜单钮','菜单');await p.evaluate(()=>closeDrawer());await w(300);
 await T('touchStart',12,640);await T('touchEnd');await w(350);await is('贴边那一条里轻点照样有效','菜单');await p.evaluate(()=>closeDrawer());
 ck('底部那条不挡最后一行',await p.evaluate(()=>{scrollTo(0,1e6);return new Promise(r=>setTimeout(()=>{const e=$('#view').getBoundingClientRect();r(e.bottom<=$('#dock').getBoundingClientRect().top+1)},150))}));
 ck('大血量用万写',await p.evaluate(()=>hpShort(118000,118000)==='11.8 / 11.8万'&&hpShort(30,900)==='30 / 900'&&hpShort(12,118000)==='0.1 / 11.8万'));
 ck('没有报错',!p.er.length,p.er)}
{const p=await open({viewport:{width:1440,height:900}});ck('电脑宽度没有底部那条，右栏在原处',await p.evaluate(()=>getComputedStyle($('#dock')).display==='none'&&getComputedStyle($('#rsh')).display==='none'&&getComputedStyle($('#rside')).position!=='fixed'));
 ck('电脑上返回照旧',await p.evaluate(()=>{$('#view').click();return new Promise(r=>setTimeout(()=>r(!history.state),60))}));ck('电脑没有报错',!p.er.length,p.er)}
await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
