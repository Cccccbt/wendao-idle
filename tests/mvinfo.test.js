/* 招式详情弹窗（v0.181.0）：点开、字段、和前后招的关系、换看、操作、战斗里打开、战法伤害组成、手机不溢出。
   用法：node tests/mvinfo.test.js；SHOT=目录/ 存截图 */
const {chromium}=require('playwright'),path=require('path');let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
for(const [w,h] of [[1600,1000],[390,844]]){const ph=w<500,p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:ph,isMobile:ph})).newPage();p.on('pageerror',e=>errs.push(e.message));
const shot=async n=>{if(process.env.SHOT){await p.mouse.move(2,2);await p.waitForTimeout(300)}if(process.env.SHOT)await p.screenshot({path:`${process.env.SHOT}${n}-${w}.png`})},O=()=>p.evaluate(()=>S.spells.join()),T=s=>p.locator('#ots .ot[data-oi]').nth(s),txt=()=>p.evaluate(()=>document.getElementById('mvd').innerText);
await p.goto('file://'+path.join(__dirname,'..','index.html')+'?test=1');await p.waitForTimeout(600);await p.evaluate(()=>{if(!TESTMODE)setMode(true)});await p.waitForTimeout(400);p.setDefaultTimeout(5000);
await p.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S.tested=3;loseGear=()=>null;tSetup(2,'火');S.root=['火','水','土'];S.gu=['拳','掌'];const s=(S.meta.sg=S.meta.sg||{});s.off=true;for(const x of ['hanbing','feiyan','lieyan','bengquan','kaishan','aux_jin'])S.spl.includes(x)||S.spl.push(x);S.bsl.includes('hanshan')||S.bsl.push('hanshan');recalc();ordSet(['hanbing','bengquan','feiyan','kaishan','lieyan','@bs']);S.act=null;S.view='combat';cSec='cfg';S.cfgTab='zs';force=dirty=true});await p.waitForTimeout(500);
ok(await p.evaluate(()=>document.querySelectorAll('#ots .ot[data-oi]').length===6&&[...document.querySelectorAll('#ots .ot[data-oi]')].every(e=>!e.dataset.tip&&!e.dataset.tipk)),w+' 招位上没有挡旁边的悬停');
await T(0).scrollIntoViewIfNeeded();if(!ph){await T(0).hover();await p.waitForTimeout(500);ok(await p.evaluate(()=>document.getElementById('tip').hidden),w+' 鼠标停上去不弹小窗')}
await T(0).click();await p.waitForTimeout(3500);let t=await txt();
ok(['第 1 招','单次伤害','实战平均','占全部伤害','出手用时','耗灵力','命中','元素链','相克','暴击 ×1.25','招牌','熟练度','伤害来源','底数','倍率'].every(x=>t.includes(x))&&!/推算中|NaN|undefined/.test(t),w+' 法术：字段齐，推算出结果会自己填上',t);
ok(await p.evaluate(()=>[...document.querySelectorAll('#mvd .vt,#mvd .vch,#mvd h4')].every(e=>e.querySelector('svg'))),w+' 每个数值、标签、标题都有图标',await p.evaluate(()=>[...document.querySelectorAll('#mvd .vt,#mvd .vch,#mvd h4')].filter(e=>!e.querySelector('svg')).map(e=>e.innerText)));
ok(await p.evaluate(()=>document.querySelectorAll('.mvl .mvaw').length===2),w+' 前后招之间有箭头');
ok(await p.evaluate(()=>{const x=document.querySelector('#modal .box');return x.scrollWidth<=x.clientWidth&&document.documentElement.scrollWidth<=innerWidth}),w+' 窗口不横向溢出');await shot('1法术');
if(ph){await p.evaluate(()=>{document.querySelector('#modal .box').scrollTop=1e4});await p.waitForTimeout(200);await shot('1法术下半');}
await p.click('[data-omv="1"]');await p.waitForTimeout(400);t=await txt();ok(['第 2 招','耗战意','破绽'].every(x=>t.includes(x))&&!/元素链/.test(t),w+' 上面小图标换看武技',t);await shot('2武技');
await p.click('[data-omv="5"]');await p.waitForTimeout(400);t=await txt();ok(/攒战意/.test(t)&&/兵器攻击/.test(t)&&!/auto/.test(t),w+' 战法写攒多少战意、伤害来源',t);await shot('3战法');
await p.click('[data-omv="1"]');await p.click('#mvd [data-oact=l]');await p.waitForTimeout(300);ok((await O()).startsWith('bengquan,hanbing')&&/第 1 招/.test(await txt()),w+' 左移，窗口跟着这一招',await O());
await p.click('#mvd [data-oact=dup]');await p.waitForTimeout(300);ok((await O()).startsWith('bengquan,bengquan,hanbing')&&/第 2 招/.test(await txt()),w+' 再排一次',await O());
await p.click('#mvd [data-oact=out]');await p.waitForTimeout(500);ok((await O()).startsWith('bengquan,hanbing')&&await p.evaluate(()=>$('#modal').hidden&&!document.querySelector('.ot.osel')),w+' 拿掉就关窗，不留选中框',await O());
await T(0).click();await p.waitForTimeout(200);await p.click('#mvd [data-oact=swap]');await p.waitForTimeout(500);await p.click('#modal [data-opk=kaishan]');await p.waitForTimeout(300);ok((await O()).startsWith('kaishan,hanbing'),w+' 换招',await O());
await T(0).click();await p.waitForTimeout(200);await p.keyboard.press('Escape');ok(await p.evaluate(()=>$('#modal').hidden),w+' Esc 关窗');
/* 没出手、辅助招 */
await p.evaluate(()=>{ordSet(['aux_jin','hanbing','hanbing','hanbing','hanbing','hanbing','hanbing','hanbing','hanbing']);mvdOpen(0)});await p.waitForTimeout(400);t=await txt();ok(!/单次伤害|伤害来源|NaN|undefined/.test(t),w+' 辅助招不写伤害',t);await shot('4辅助');
await p.evaluate(()=>mvdOpen(8));ok(/用完了|未通/.test(await txt()),w+' 没出手的写明原因',await txt());
/* 每一招都打得开；战法组成 = 实际 */
const A=await p.evaluate(()=>{const o=[];S.root=[...ELS];S.gu=[...MENS];for(const x of SPL)if(!x.gone&&!S.spl.includes(x.id))S.spl.push(x.id);for(const x of BASIC)if(!S.bsl.includes(x.id))S.bsl.push(x.id);recalc();for(const x of SPL.filter(x=>!x.gone)){S.spells=[x.id,'@bs'];ordSet(S.spells);mvdOpen(0);const h=document.getElementById('mvd').innerText;if(!h.includes(x.n)||/NaN|undefined|Infinity|auto/.test(h))o.push(x.id)}
 S.bsm=S.bsm||{};for(const x of BASIC){for(const xp of [0,5000]){S.bsm[x.id]=xp;S.spells=['@bs:'+x.id,'huoqiu','bengquan'];ordSet(S.spells);mvdOpen(0);const h=document.getElementById('mvd').innerText,s=SX.bsa(x.id),r=sCalc(s);if(!h.includes(BSM[curBsId(S.spells[0])].n)||/NaN|undefined|auto/.test(h)||Math.abs(r/s.real-1)>1e-6)o.push([x.id,r,s.real])}}$('#modal').hidden=true;return o});ok(!A.length,w+' 全部招式都能打开，战法伤害组成和结算一致',A);
/* 战斗里 */
await p.evaluate(()=>{ordSet(['hanbing','bengquan','@bs']);S.act={sk:'combat',id:MAPS[2].mons[0]};cSec='fight';force=dirty=true});await p.waitForTimeout(900);await p.locator('.cdi').first().click();await p.waitForTimeout(400);
ok(await p.evaluate(()=>!!document.querySelector('#mvd [data-ocfg]')&&!document.querySelector('#mvd [data-oact]')),w+' 战斗里打开同一份，按钮是去排顺序');await p.click('#mvd [data-ocfg]');await p.waitForTimeout(400);ok(await p.evaluate(()=>$('#modal').hidden&&!!document.querySelector('#ots')),w+' 去排顺序');
}
ok(!errs.length,'没有报错',errs);await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log(e);process.exit(1)});
