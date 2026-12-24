// 炼丹熟稔：前 30 级每级让炸炉率按比例降 1.5%，之后每级 0.15%，99 级降 55.35%；悬停来源的乘积和实际一致
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const p=await(await b.newContext({viewport:{width:1600,height:1000},deviceScaleFactor:2})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;S.root=['金'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.bt=1;const a=ACT.alch.find(x=>x.id==='a2');S.xp.alch=XPT[a.lv-1];S.xp.shen=0;recalc();
const at=l=>{S.mxp[a.id]=MXT[l];return burnP(a)};const o={b0:at(0),b10:at(10),b30:at(30),b99:at(99),other:burnP(ACT.alch.find(x=>x.id==='a7'))};
S.mxp[a.id]=MXT[20];const q=SX.ab(a.id);o.chain=q.mul.reduce((v,m)=>v*m.v,q.base[0].v)-q.real;o.has=q.mul.some(m=>m.n==='熟稔');
let f=0;S.mxp[a.id]=MXT[30];S.bank={};for(const i in a.in)S.bank[i]=1e6;NOSAVE=true;const g=gainXp;gainXp=()=>{};const n0=S.st.burns;for(let i=0;i<4000;i++){S.mxp[a.id]=MXT[30];complete(a)};FX.length=0;gainXp=g;o.real=(S.st.burns-n0)/4000;S.xp.alch=XPT[98];o.max=burnP(a);S.xp.alch=XPT[a.lv-1];
$('#modal').hidden=true;S.mxp[a.id]=MXT[20];S.view='alch';force=true;render();return o});
const eq=(x,y)=>Math.abs(x-y)<1e-9;
ck('没练过：约 30%',Math.abs(r.b0-.3)<.005,r);ck('熟稔 10 级：×0.85',eq(r.b10,r.b0*.85),r);ck('熟稔 30 级：×0.55，99 级：×0.4465',eq(r.b30,r.b0*.55)&&eq(r.b99,r.b0*.4465),r);
ck('来源列出熟稔且乘得回实际值',r.has&&Math.abs(r.chain)<1e-9,r);ck('实炼 4000 炉约 16.5%',Math.abs(r.real-.165)<.025,r);ck('等级高出 15 级仍不炸',r.max===0,r);
const el=p.locator('#view .rate[data-tipk="st:ab:a2"]');await el.scrollIntoViewIfNeeded();await p.waitForTimeout(500);await el.hover();await p.waitForTimeout(600);
ck('悬停成功率写到熟稔',await p.evaluate(()=>[...document.querySelectorAll('body *')].some(e=>e.children.length===0&&/炸炉 -30%/.test(e.textContent)&&e.getBoundingClientRect().width>0)));
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'炼丹熟稔-1600.png'});
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
