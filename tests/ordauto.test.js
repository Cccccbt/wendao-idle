/* 自动排招与单选基础战法（v0.184.0）：搜出来的不比现在的差、招位守住、撤回、中途换装备作废、战法不耗灵力不上状态、老存档迁移、界面。
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/ordauto.test.js；SHOT=目录/ 存截图 */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
const open=async(w,h)=>{const ph=w<500,p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:ph,isMobile:ph})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL+'?test=1');await p.waitForTimeout(600);await p.evaluate(()=>{if(!TESTMODE)setMode(true)});await p.waitForTimeout(400);
 await p.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S.tested=3;loseGear=()=>null;learnSpell=()=>false;gotIt=()=>{};(S.meta.sg=S.meta.sg||{}).off=true;tSetup(2,'火');S.root=['火','水','木'];S.gu=['拳'];recalc();S.act={sk:'combat',id:MAPS[2].zs[2].mons[0]};S.meta.lastFoe=S.act.id});return p};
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
await p.close();
/* 界面 */
for(const [w,h] of [[1600,1000],[390,844]]){const q=await open(w,h),shot=async n=>process.env.SHOT&&(await q.evaluate(()=>{const e=document.querySelector('#modal').hidden&&document.getElementById('ots');if(e)e.scrollIntoView({block:'center'});document.getElementById('tip').hidden=true}),await q.waitForTimeout(150),0)||process.env.SHOT&&q.screenshot({path:`${process.env.SHOT}${n}-${w}.png`}),O=()=>q.evaluate(()=>S.spells.join()+'|'+S.bs);
 await q.evaluate(()=>{const l=S.spl.filter(i=>SPLM[i].k==='fa'&&!SPLM[i].aux&&mvOpen(SPLM[i])).sort((x,y)=>SPLM[y].dmg-SPLM[x].dmg).slice(0,faSlots());S.act=null;resetC();ordSet(l,'pugong');S.view='combat';cSec='cfg';S.cfgTab='zs';force=dirty=true});await q.waitForTimeout(500);const o0=await O();
 ok(await q.evaluate(()=>{const e=document.querySelector('[data-ao=go]'),t=document.querySelector('[data-obs]');return !!e.querySelector('svg')&&e.dataset.tip.length>20&&!!t.querySelector('svg')&&![...document.querySelectorAll('#ots .ot[data-oi]')].some(x=>x.classList.contains('o-bs'))}),w+' 有自动排招按钮，战法单独一格');
 await q.locator('[data-ao=go]').first().scrollIntoViewIfNeeded();await shot('1排之前');await q.locator('[data-ao=go]').first().click();await q.waitForTimeout(900);ok(await q.evaluate(()=>!!document.querySelector('[data-ao=stop] .aob i')),w+' 排的时候有进度条');await shot('2正在排');
 await q.waitForFunction(()=>!AOJ,null,{timeout:60000});await q.waitForTimeout(400);ok(await O()!==o0&&await q.evaluate(()=>AOR&&AOR.gain>0&&!!document.querySelector('[data-ao=undo]')),w+' 换上了，写明高多少',await O());await shot('3排好了');
 ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' 不横向溢出');
 await q.locator('[data-ao=undo]').first().click();await q.waitForTimeout(300);ok(await O()===o0,w+' 撤回到原来那套',await O());
 /* 中途换装备作废、点一下停 */
 await q.locator('[data-ao=go]').first().click();await q.waitForTimeout(300);await q.evaluate(()=>{S.eq.ring=null;recalc()});await q.waitForTimeout(500);ok(await q.evaluate(()=>!AOJ&&AOR&&AOR.bad)&&await O()===o0,w+' 中途换了装备就作废');
 await q.locator('[data-ao=go]').first().click();await q.waitForTimeout(300);await q.locator('[data-ao=stop]').first().click();await q.waitForTimeout(300);ok(await q.evaluate(()=>!AOJ)&&await O()===o0,w+' 点一下能停');
 /* 换战法 */
 await q.locator('[data-obs]').first().click();await q.waitForTimeout(400);await shot('4战法详情');await q.locator('#mvd [data-oact=bs]').click();await q.waitForTimeout(400);await shot('5换一种');await q.locator('#modal [data-opk=huodan]').first().click();await q.waitForTimeout(300);ok((await O()).endsWith('|huodan'),w+' 换一种战法',await O());await q.close()}
ok(!errs.length,'没有报错',errs.slice(0,3));await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('失败',e.message);process.exit(1)});
