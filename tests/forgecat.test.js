/* 炼器页按材质分类（v0.134.0）：每张方子归它用的锭，正练到的那段在最前（v0.220.0），组里锭在最前；点分类只剩那一组。用法：node tests/forgecat.test.js */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
for(const [w,h] of [[1600,1000],[390,844]]){const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:w<500,isMobile:w<500})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
 const open=bt=>p.evaluate(bt=>{NOSAVE=true;modal=()=>{};$('#modal').hidden=true;S.root=['金'];S.tested=3;S.meta.hg={i:15,off:true,done:true};S.meta.sg={off:1,d:{},p:{}};S.bt=bt;for(const k in SK)S.xp[k]=XPT[Math.min(98,LVCAP[bt])]||0;recalc();actF.forge='all';S.view='forge';force=dirty=true;render()},bt);
 for(const bt of [0,4]){await open(bt);await p.waitForTimeout(400);
  const r=await p.evaluate(()=>{const o={no:[],mis:[],ord:[],first:[]};ACT.forge.forEach(a=>{const c=catOf(a);if(a.zs||a.sp){if(c!=='专属妖宝')o.mis.push(actName(a));return}const m=forgeMat(a);if(!m){o.no.push(actName(a));return}if(ITEMS[m].n!==c+'锭'||!((a.in||{})[m]||(a.out||{})[m]))o.mis.push(actName(a)+' '+c)});
   const hs=[...document.querySelectorAll('#view h4.cath')],lv=n=>n==='专属妖宝'?999:ACT.forge.find(a=>a.out&&ITEMS[Object.keys(a.out)[0]].n===n+'锭').lv,ns=hs.map(e=>e.textContent.trim());const key=n=>n==='专属妖宝'?1e6:segR(rSeg(lv(n)),'forge')*1000+lv(n);ns.forEach((n,i)=>{if(i&&key(n)<=key(ns[i-1]))o.ord.push(n);const c=hs[i].nextElementSibling.querySelector('b');if(n!=='专属妖宝'&&c.firstChild.textContent!==n+'锭')o.first.push(n)});
   o.ns=ns;o.chips=[...document.querySelectorAll('#view .catbar .zchip')].length;o.wide=document.documentElement.scrollWidth-innerWidth;return o});
  const T=w+(bt?' 化神：':' 炼气：');ck(T+'每张方子都有材质且真用到',!r.no.length&&!r.mis.length,r);ck(T+'正练到的那段材质在前、锭在组首',r.ns.length>=5&&!r.ord.length&&!r.first.length,r);ck(T+'分类条齐、页面不横溢',r.chips===r.ns.length+1&&r.wide<=0,r);
  if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+`forge-${w}-${bt}.png`,fullPage:false})}
 ck(w+' 赤铜就有发冠、法衣、披风、云靴，1 级能做',await p.evaluate(()=>['发冠','法衣','披风','云靴'].every(s=>ACT.forge.some(a=>a.gear&&a.lv===1&&catOf(a)==='赤铜'&&GSLOTN[GEAR[a.gear].slot]===s))));
 await open(1);await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('[data-actf="forge:寒晶"]').click());await p.waitForTimeout(400);
 ck(w+' 点「寒晶」只剩寒晶的方子',await p.evaluate(()=>{const l=[...document.querySelectorAll('#view .cardw')].map(e=>catOf(ALLACT[e.dataset.aid]));return l.length>9&&l.every(c=>c==='寒晶')}));ck(w+' 没有页面报错',!er.length,er)}
await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
