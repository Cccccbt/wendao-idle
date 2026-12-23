// 手持兵器跟着类别变；侧栏图标不撞、招式图标和炼器器物不撞；卡片里的材料点一下（含材料不足、没见过、手机长按）弹出脉络
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,1500))};
const open=async o=>{const p=await(await b.newContext(o)).newPage();p.er=[];p.on('pageerror',e=>p.er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
 await p.evaluate(()=>{NOSAVE=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[50];S.bank={};S.meta.codex.items={};recalc()});return p};
const p=await open({viewport:{width:1600,height:1000}});
const h=await p.evaluate(()=>{const o={},n={},bad=[];S.act={sk:'combat',id:'huoling'};S.view='combat';const one=(b,p)=>{const g={u:S.uid++,b,q:1,af:[]};if(p)g.fm=p;S.gear=[g];S.eq={weapon:g.u};recalc();stageSync();const L=look(),pw=document.querySelector('#pw'),ph=document.querySelector('#ph');const s=weaponSvg(L,true)+limbSvg(L,true);if(/undefined|NaN/.test(s+weaponSvg(L,false)+limbSvg(L,false)))bad.push(b+p);if(pw.innerHTML.length<40&&!ph.querySelector('.limb'))bad.push('场景没画 '+b);return s};
 for(const p of P9)o[p]=one(p==='剑'?'hanshuang':'wp_'+WT[p].k+'3');
 for(const k of Object.keys(GEAR).filter(k=>GEAR[k].slot==='weapon'))for(const p of GEAR[k].rw===2||fmAble(k)?P9:[null])n[one(k,p)]=1;
 S.eq={};recalc();stageSync();return {kinds:new Set(Object.values(o)).size,all:Object.keys(n).length,bad}});
ck(`九类兵器各有手持画面（全部兵器 ${h.all} 种样子）`,h.kinds===9&&!h.bad.length&&h.all>60,h);
const ic=await p.evaluate(async()=>{const m={},dup=[];for(const x of NAV){if(/^[#!]/.test(x[0])||x[0]==='test')continue;const i=x[2]||SK[x[0]].ic;if(m[i])dup.push(m[i]+' = '+x[0]);m[i]=x[0]}
 const ras=async s=>{const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" '));await im.decode();const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.fillStyle='#10181a';x.fillRect(0,0,48,48);x.drawImage(im,0,0,48,48);return x.getImageData(0,0,48,48).data};
 const A=[],B=[],seen=new Set();for(const x of [...SPL.filter(x=>!x.gone),...BASIC])A.push([x.n,await ras(moveIcon(x))]);for(const a of ACT.forge){const k=a.out&&Object.keys(a.out)[0],s=a.gear?gArtIc(a.gear):k?icon(ITEMS[k].ic,ITEMS[k].c):'';if(s&&!seen.has(s)){seen.add(s);B.push([actName(a),await ras(s)])}}
 const near=[];for(const [n,q] of A)for(const [g,r] of B){let s=0;for(let i=0;i<q.length;i+=4)s+=Math.abs(q[i]-r[i])+Math.abs(q[i+1]-r[i+1])+Math.abs(q[i+2]-r[i+2]);s/=48*48*3;if(s<18)near.push(n+' ~ '+g+' '+s.toFixed(1))}return{dup,near,n:[A.length,B.length]}});
ck('侧栏每个系统图标不同',!ic.dup.length,ic.dup);ck(`招式 ${ic.n[0]} 个与炼器 ${ic.n[1]} 样器物没有近似图`,!ic.near.length,ic.near);
for(const k of ['cult','ti','fa','shen','alch','forge','fu','zhen','kui']){const r=await p.evaluate(k=>{S.view=k;S.act=null;force=true;render(true);const L=[...document.querySelectorAll('#view .cardw .ins>span,#view .cardw .ins>[data-mai]')],no=[];const act0=S.act;for(const e of L){if(!e.isConnected)continue;MAIV=null;e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));const o=document.getElementById('maio');if(!o||o.hidden||!/脉络/.test(o.textContent)||/脉络 · ？/.test(o.textContent))no.push(e.textContent);maiClose()}return{n:L.length,no:no.slice(0,5),dis:document.querySelectorAll('#view .cardw button.card[disabled]').length,act:S.act===act0}},k);
 ck(`${k}：${r.n} 处材料点开都是脉络，不会误开工`,r.n>0&&!r.no.length&&!r.dis&&r.act,r)}
// 真鼠标点材料不足的卡；点卡片空白处不会开工
await p.evaluate(()=>{S.view='alch';force=true;render(true)});const m=p.locator('.card[aria-disabled] .ins>[data-tipk]').first();await m.scrollIntoViewIfNeeded();await p.waitForTimeout(300);await m.click({force:true});await p.waitForTimeout(200);
ck('材料不足的卡片，鼠标点材料弹出脉络',await p.evaluate(()=>{const o=document.getElementById('maio');return !!o&&!o.hidden}));await p.evaluate(()=>maiClose());
await p.locator('.card[aria-disabled] .cta').first().click({force:true});ck('点材料不足的卡片不会开工',await p.evaluate(()=>!S.act));
const sh=await p.evaluate(()=>{S.view='farm';force=true;render(true);const a=!!document.querySelector('#view .card [data-tipk^="item:"]');S.view='shop';force=true;render(true);const t=[...document.querySelectorAll('#view .tabs button')].find(x=>/收购/.test(x.textContent));if(t)t.click();force=true;render(true);return{a,b:document.querySelectorAll('#view .tl li[data-tipk^="item:"]').length}});ck('灵田作物、坊市收购单也能点',sh.a&&sh.b>0,sh);
ck('电脑无报错',!p.er.length,p.er);
const q=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await q.evaluate(()=>{S.view='alch';force=true;render(true)});const mm=q.locator('.card[aria-disabled] .ins>[data-tipk]').first();await mm.scrollIntoViewIfNeeded();await q.waitForTimeout(300);await mm.tap({force:true});await q.waitForTimeout(250);
ck('手机点材料弹出脉络',await q.evaluate(()=>{const o=document.getElementById('maio');return !!o&&!o.hidden}));await q.evaluate(()=>maiClose());
const bx=await mm.boundingBox(),cd=await q.context().newCDPSession(q),pt=[{x:bx.x+bx.width/2,y:bx.y+bx.height/2}];await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:pt});await q.waitForTimeout(700);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await q.waitForTimeout(250);
const lp=await q.evaluate(()=>{const o=document.getElementById('maio');return{mai:!!o&&!o.hidden,goal:!$('#modal').hidden}});ck('手机长按材料也弹出脉络，不弹设目标',lp.mai&&!lp.goal,lp);ck('手机无报错',!q.er.length,q.er);
await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
