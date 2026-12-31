/* 引导小修：招牌状态的数不能是 0；入门完成卡在电脑上能收起；测完灵根根骨，开局顺序一法一武都用得上；打兵器那一步只认兵器 */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1440,height:900}}),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const z=await p.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;const o=[];for(let bt=0;bt<5;bt++){S.bt=bt;recalc();for(const k in SIGN){const t=sigText(k);if(/(^|[^\d.])0%|威力 0(；|，|$)|NaN|undefined/.test(t))o.push(bt+k+t)}}return o});ck('九路招牌状态五个境界都写着真数',!z.length,z);
const q=await p.evaluate(()=>{modal=()=>{};const o=[];for(let i=0;i<300;i++){S=freshLife(freshMeta());normalize(S);checkSpells();recalc();rootTest('');bodyTest('');if(i%3===0)rootTest('');if(i%5===0)bodyTest('');const l=ordOn(),k=l.map(e=>e.k).join();if(k!=='fa,wu'||S.spells.length!==2)o.push([S.root.join(''),S.gu.join(''),S.spells.join()])}return o});ck('开局顺序一法一武，没有用不了的招',!q.length,q.slice(0,4));
const w=await p.evaluate(()=>{const s=GUIDE.find(g=>/打一把|打一件/.test(g[1])),arm=ACT.forge.find(a=>a.gear&&GEAR[a.gear].slot==='armor'&&a.lv===1).id;S.st.acts[arm]=1;const a=s[3]()[0];S.st.acts.f2_tui=1;return [a,s[3]()[0]]});ck('打兵器那步：打衣服不算，打哪一路的兵器都算',w[0]===0&&w[1]===1,w);
await p.evaluate(()=>{$('#modal').hidden=true;S.root=['火'];S.gu=['拳'];S.tested=3;S.meta.hg={i:15,off:false,done:false};S.view='cult';force=dirty=true;render()});await p.waitForTimeout(300);
ck('入门完成卡电脑上有「收起」',await p.locator('[data-gdone]').isVisible());await p.locator('[data-gdone]').click({timeout:2000}).catch(()=>{});await p.waitForTimeout(300);ck('点了就收起',!await p.locator('.gdb.fin').count());
const h=await p.evaluate(()=>[zsHelp(),gearHelp()].map(t=>[/undefined|NaN/.test(t),/两套顺序|自动搭配/.test(t),/大招/.test(t)]));ck('问号里有两套顺序、自动搭配，没得过残卷不写大招',h.every(x=>!x[0]&&x[1]&&!x[2]),h);
ck('没有页面报错',!er.length,er);console.log(bad?bad+' 项失败':'全部通过');await b.close();process.exit(bad?1:0)})();
