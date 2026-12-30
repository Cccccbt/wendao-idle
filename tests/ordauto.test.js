/* 自动排招与单选基础战法（v0.184.0）：搜出来的不比现在的差、招位守住、撤回、中途换装备作废、战法不耗灵力不上状态、老存档迁移、界面。
   照首领排（v0.202）：弱一点的人对炎龙，胜率或用时比原来好、换一批随机数也成立；不动存档和妖兽表；挑哪一套的先后；下拉选打谁。
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/ordauto.test.js；SHOT=目录/ 存截图 */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
const open=async(w,h)=>{const ph=w<500,p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:ph,isMobile:ph})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL+'?test=1');await p.waitForTimeout(600);await p.evaluate(()=>{if(!TESTMODE)setMode(true)});await p.waitForTimeout(400);
 await p.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S.tested=3;loseGear=()=>null;learnSpell=()=>false;gotIt=()=>{};(S.meta.sg=S.meta.sg||{}).off=true;tSetup(2,'火');S.root=['火','水','木'];S.gu=['拳'];S.spl.forEach(i=>S.shm[i]=MOVEXP[9]);recalc();S.act={sk:'combat',id:MAPS[2].zs[2].mons[0]};S.meta.lastFoe=S.act.id});return p};
const p=await open(1600,1000);
const R=await p.evaluate(()=>{const o={};
 /* 搜索：不动存档和战斗，不比现在的差，每招都排得下 */
 const hand=S.spl.filter(i=>SPLM[i].k==='fa'&&!SPLM[i].aux&&mvOpen(SPLM[i])).sort((x,y)=>SPLM[y].dmg-SPLM[x].dmg).slice(0,faSlots());ordSet(hand);
 const a=JSON.stringify([S.spells,S.bs,S.hp,S.mp,S.st,S.shm,S.bsm,S.inv]),rr=Math.random,r=aoRun(1);o.keep=[JSON.stringify([S.spells,S.bs,S.hp,S.mp,S.st,S.shm,S.bsm,S.inv])===a,Math.random===rr];o.r=r;o.fit=aoFit(r.l);o.bsok=bsOk(BSM[r.b]);
 /* 换上去再打一遍，换一批随机数还是更好 */
 const m=()=>{let s=0;for(let i=0;i<16;i++)s+=dpFight(i*3571+99,60).d;return s/16};const m0=m();ordSet(r.l,r.b,r.s);o.gain=[m()/m0,r.d/r.cur];
 const r2=aoRun(2);o.again=r2.d/r2.cur;
 /* 不看具体妖兽：换五行、换首领，每秒伤害一样 */
 {const l0=S.meta.lastFoe,k=dpKey(),n=Object.keys(MONM).length;o.pile=[0,3,5,-1].map(i=>{const id=i<0?MAPS[2].boss:MAPS[2].mons[i];S.meta.lastFoe=id;S.act={sk:'combat',id};return [dpFight(17,60).d,dpKey()===k]});o.pn=Object.keys(MONM).length===n;S.meta.lastFoe=l0;S.act={sk:'combat',id:l0}}
 /* 一招都没有：只排战法 */
 {const sp=S.spl;S.spl=[];ordSet([]);const e=aoRun(1);o.none=[e.l.length,bsOk(BSM[e.b])];S.spl=sp}
 /* 战法不耗灵力、不上状态 */
 ordSet([]);S.gear=[];S.eq={};S.gf=[];recalc();o.bs=BASIC.map(x=>{S.bsl.includes(x.id)||S.bsl.push(x.id);resetC();while(!C.mon)combat(.05);C.sh=0;S.mp=50;for(let i=0;i<30;i++){C.mhp=C.mon.hp;doBasic(x,C.mon)}const l=fxList('m').map(z=>z.k).filter(k=>/burn|chill|poison|bleed|zhen|frz|freeze/.test(k));return [x.id,S.mp,l.join(),C.sh||0,C.burn||0,C.chill||0,C.poison||0]});
 /* 轮到的招灵力不够：打选中的那种，等战意时法术类换普通攻击 */
 o.pad=[(S.bs='huodan',padBs('mp').id),padBs('zy').id];
 /* 老存档 */
 const mig=s=>{for(const m of MIGS)if(m[0]==='0.184.0')m[1](s,x=>o.note=x);return s};
 o.mig=mig({bs:'pugong',spells:['@bs','danhuo','@bs:huodan','@bs:huodan','pojun'],presets:[{bs:'pugong',spells:['@bs:hanshan','danhuo']},null]});o.mig2=mig({bs:'huodan',spells:['danhuo','@bs'],presets:[]});o.mig3=mig({bs:'huodan',spells:['danhuo'],presets:null});
 return o});
ok(R.keep[0]&&R.keep[1],'搜索不动存档、不动随机数',R.keep);ok(R.fit&&R.bsok,'每招都排得下，战法用得了',R.r);
ok(R.r.d>=R.r.cur&&R.gain[0]>1.05,'比按伤害高低手排的强，换一批随机数也成立',R.gain);ok(R.again<1.05,'换上后再排，不会又冒出好一大截的',R.again);
ok(new Set(R.pile.map(x=>x[0])).size===1&&R.pile.every(x=>x[1])&&R.pn,'每秒伤害不看具体妖兽，木桩不留在妖兽表里',[R.pile,R.pn]);ok(R.none[0]===0&&R.none[1],'没招可排时只选战法',R.none);
ok(R.bs.every(x=>x[1]===50&&!x[2]&&!x.slice(3).some(Boolean)),'基础战法不耗灵力，不上状态，不凝护盾',R.bs.filter(x=>x[1]!==50||x[2]||x.slice(3).some(Boolean)));
ok(R.pad[0]==='huodan'&&['pugong','guiyuan'].includes(R.pad[1]),'灵力不够打选中的，等战意时法术类换普通攻击',R.pad);
ok(R.mig.spells.join()==='danhuo,pojun'&&R.mig.bs==='huodan'&&R.mig.presets[0].spells.join()==='danhuo'&&R.mig.presets[0].bs==='hanshan'&&/火弹术/.test(R.note),'老存档：排得最多的战法留下，法术武技先后不变',[R.mig,R.note]);
ok(R.mig2.spells.join()==='danhuo'&&R.mig2.bs==='huodan'&&R.mig3.spells.join()==='danhuo'&&R.mig3.bs==='huodan','只排一招或没排战法的也对',[R.mig2,R.mig3]);
/* 照首领排 */
const weak=()=>{tSetup(2,'水');S.root=['水','木','土'];S.gu=['腿'];S.gear.forEach(g=>{g.q=1;g.mk=null;g.mks=[];g.jx=0});S.spl=['hanbing','aux_tu','aux_mu','lianhuan','luomu','xuanfeng'];S.shm={};S.spl.forEach(i=>S.shm[i]=MOVEXP[4]);S.bsm={};S.gf=[];['ti','fa','shen'].forEach(k=>S.xp[k]=XPT[54]);S.food='shengsheng';S.bank={shengsheng:12};S.fuA=S.fuD=null;S.beasts=[];S.pups=[];S.cmap=2;S.kills={yanlong:12};recalc();ordSet(['lianhuan','luomu'],'pugong')};
const Q=await p.evaluate(w=>{eval('('+w+')()');const o={},m=MONM.yanlong,j=()=>JSON.stringify([S.spells,S.bs,S.bank,S.kills,S.meta.bossRec,S.hp,Object.keys(MONM).length,m]);S.act=null;const a=j(),r=aoRun(1,m);o.keep=j()===a;o.r=r;o.fit=aoFit(r.l);
 const M=()=>{const l=[];for(let i=0;i<60;i++)l.push(hpFight(i*3571+99,240,{m}));return aoSum(l)};o.b=M();ordSet(r.l,r.b,r.s);o.a=M();
 /* 挑哪一套：胜率差得多看胜率，差不多看用时，都打不赢看剩几成；差得不多就不换 */
 const c=(n,w,t,left)=>({n,R:{w,t,left}}),k=(...l)=>aoPick(l,l[0]).n;o.pick=[k(c('现在',.5,20,.2),c('稳',.9,40,.05),c('快',.8,20,.1)),k(c('现在',.98,30,0),c('稳',1,30,0),c('快',.99,25,0)),k(c('现在',.99,30.2,0),c('一样',1,30,0)),k(c('现在',0,0,.5),c('打得多',0,0,.3)),k(c('现在',0,0,.31),c('差不多',0,0,.3))];
 /* 能选哪几只：选中那张地图的首领，妖王开了也有；正在打妖王就是它；没选是木桩 */
 OSV='b';osUse('b');S.osl='b';o.foe=[(S.aot='pile',aoFoe()),(delete S.aot,aoFoe().id),aoFoes().map(x=>x.m.id)];S.act={sk:'combat',id:YW[2].id};o.foe.push(aoFoe().id);S.act=null;S.kills={};o.foe.push(aoFoes().map(x=>x.m.id));OSV='w';S.osl='w';osUse('w');
 /* 秘境里的同名妖兽是另一份数，推算完要换回野外那只 */
 const id=Object.keys(DGM)[0],h=MONM[id];hpFight(1,1,{m:dgMon(id)});o.dg=[dgMon(id)!==h,MONM[id]===h];delete S.aot;return o},String(weak));
ok(Q.keep,'照首领排：不动存档、妖兽表和战绩');ok(Q.fit&&!Q.r.same&&Q.r.A.w>Q.r.B.w+.1,'照首领排：胜率比原来高',Q.r);
ok(Q.a.w>Q.b.w+.05&&Math.abs(Q.a.w-Q.r.A.w)<.2,'换一批随机数再打，胜率还是更高，和写的对得上',[Q.b,Q.a,Q.r.A]);console.log('     炎龙',Q.r.B,'→',Q.r.A);
ok(Q.pick.join()==='稳,快,现在,打得多,现在','先比胜率，差不多比用时，都赢不了比剩几成，差一点点不换',Q.pick);
ok(Q.foe[0]===null&&Q.foe[1]==='yanlong'&&Q.foe[2].length===2&&Q.foe[3]===Q.foe[2][1]&&Q.foe[4].join()==='yanlong','首领那套默认照这张地图的首领，也能选木桩、开了的妖王',Q.foe);ok(Q.dg[0]&&Q.dg[1],'推算完秘境里的对手，野外同名那只不变',Q.dg);
await p.close();
/* 界面 */
for(const [w,h] of [[1600,1000],[390,844]]){const q=await open(w,h),shot=async n=>process.env.SHOT&&(await q.evaluate(()=>{const e=document.querySelector('#modal').hidden&&document.getElementById('ots');if(e)e.scrollIntoView({block:'center'});document.getElementById('tip').hidden=true}),await q.waitForTimeout(150),0)||process.env.SHOT&&q.screenshot({path:`${process.env.SHOT}${n}-${w}.png`}),O=()=>q.evaluate(()=>ordWith(OSV,()=>S.spells.join()+'|'+S.bs));
 await q.evaluate(()=>{const l=S.spl.filter(i=>SPLM[i].k==='fa'&&!SPLM[i].aux&&mvOpen(SPLM[i])).sort((x,y)=>SPLM[y].dmg-SPLM[x].dmg).slice(0,faSlots());S.act=null;S.aow='pile';resetC();ordSet(l,'pugong');S.view='combat';cSec='cfg';S.cfgTab='zs';force=dirty=true});await q.waitForTimeout(500);const o0=await O();
 ok(await q.evaluate(()=>{const e=document.querySelector('[data-ao=go]'),t=document.querySelector('[data-obs]');return !!e.querySelector('svg')&&e.dataset.tip.length>20&&!!t.querySelector('svg')&&![...document.querySelectorAll('#ots .ot[data-oi]')].some(x=>x.classList.contains('o-bs'))}),w+' 有自动排招按钮，战法单独一格');
 await q.locator('[data-ao=go]').first().scrollIntoViewIfNeeded();await shot('1排之前');await q.locator('[data-ao=go]').first().click();await q.waitForTimeout(900);ok(await q.evaluate(()=>!!document.querySelector('[data-ao=stop] .aob i')),w+' 排的时候有进度条');await shot('2正在排');
 await q.waitForFunction(()=>!AOJ,null,{timeout:60000});await q.waitForTimeout(400);ok(await O()!==o0&&await q.evaluate(()=>AOR&&AOR.w.gain>0&&/首领那套/.test(document.querySelector('.aor').innerText)&&!!document.querySelector('[data-ao=undo]')),w+' 换上了，写明高多少',await O());await shot('3排好了');
 ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' 不横向溢出');
 await q.locator('[data-ao=undo]').first().click();await q.waitForTimeout(300);ok(await O()===o0,w+' 撤回到原来那套',await O());
 /* 中途换装备作废、点一下停 */
 await q.locator('[data-ao=go]').first().click();await q.waitForTimeout(300);await q.evaluate(()=>{S.eq.ring=null;recalc()});await q.waitForTimeout(500);ok(await q.evaluate(()=>!AOJ&&AOR&&AOR.bad)&&await O()===o0,w+' 中途换了装备就作废');
 await q.locator('[data-ao=go]').first().click();await q.waitForTimeout(300);await q.locator('[data-ao=stop]').first().click();await q.waitForTimeout(300);ok(await q.evaluate(()=>!AOJ)&&await O()===o0,w+' 点一下能停');
 /* 换战法 */
 await q.locator('[data-obs]').first().click();await q.waitForTimeout(400);await shot('4战法详情');await q.locator('#mvd [data-oact=bs]').click();await q.waitForTimeout(400);await shot('5换一种');await q.locator('#modal [data-opk=huodan]').first().click();await q.waitForTimeout(300);ok((await O()).endsWith('|huodan'),w+' 换一种战法',await O());
 /* 打谁 */
 await q.evaluate(w=>{eval('('+w+')()');S.act=null;S.aot='pile';OSV='b';resetC();S.view='combat';cSec='cfg';S.cfgTab='zs';force=dirty=true},String(weak));await q.waitForTimeout(500);const o1=await O();await shot('6打木桩');
 await q.locator('.aor .sel.aos').first().click();await q.waitForTimeout(300);ok(await q.evaluate(()=>{const l=[...document.querySelectorAll('.pick .pk-o')];return l.length===3&&l.every(x=>x.querySelector('svg')&&x.querySelector('small'))}),w+' 下拉里木桩、首领、妖王都有图标');if(process.env.SHOT)await q.screenshot({path:`${process.env.SHOT}7打谁-${w}.png`});
 await q.locator('.pick .pk-o').nth(0).click();await q.waitForTimeout(400);ok(await q.evaluate(()=>S.aot==='boss'&&/炎龙/.test(document.querySelector('.aor .sel.aos').innerText)),w+' 选了首领，按钮上写着名字');
 await q.locator('[data-ao=go]').first().click();await q.waitForTimeout(600);await shot('8照首领排');await q.waitForFunction(()=>!AOJ,null,{timeout:60000});await q.waitForTimeout(400);await shot('9首领排好了');
 ok(await O()!==o1&&await q.evaluate(()=>{const t=document.querySelector('.aor').innerText;return /胜率/.test(t)&&/→/.test(t)&&/用时/.test(t)&&document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.aor .vch')].every(e=>e.querySelector('svg')&&e.dataset.tip)}),w+' 换上了，写明胜率和用时，不溢出');
 await q.locator('[data-ao=undo]').first().click();await q.waitForTimeout(300);ok(await O()===o1,w+' 照首领排的也能撤回',await O());
 await q.close()}
ok(!errs.length,'没有报错',errs.slice(0,3));await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('失败',e.message);process.exit(1)});
