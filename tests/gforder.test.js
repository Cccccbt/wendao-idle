// 功法页：已得的整段在未得的前面，一部不多一部不少；藏经阁、感悟里已得的也在前
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([1600,390].map(async w=>{const p=await(await b.newContext({viewport:{width:w,height:w>500?1000:844},deviceScaleFactor:2})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(700);
const run=o=>p.evaluate(o=>{NOSAVE=true;S.root=['金'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.gf=o==='all'?GF.map(g=>g.id):o==='none'?[]:GF.filter((g,i)=>i%3===1).map(g=>g.id);recalc();S.view='gf';force=dirty=true;render();
 const v=$('#view'),h=[...v.querySelectorAll('.gfsec')].map(e=>e.dataset.gfsec).join(''),cs=[...v.querySelectorAll('.shop')].map(s=>[...s.children].map(c=>/未得|data-gfbuy/.test(c.innerHTML)?0:1));
 const lib=[...v.querySelectorAll('h4')].findIndex(e=>/^藏经阁/.test(e.textContent)),main=cs.slice(0,lib).flat(),vault=cs[lib];
 const up=a=>a.every((x,i)=>!i||a[i-1]>=x);return {h,n:main.length,own:main.filter(x=>x).length,tot:GF.length,has:S.gf.length,up:up(main),vault:up(vault),ov:document.documentElement.scrollWidth-innerWidth}},o);
const r=await run('mix');ck(w+' 混着时已得在前',r.h==='10'&&r.up&&r.vault&&r.n===r.tot&&r.own===r.has&&r.ov<=0,r);if(process.env.SHOT){await p.evaluate(()=>{const e=document.querySelector('.gfsec');e.scrollIntoView();scrollBy(0,-90)});await p.waitForTimeout(400);await p.screenshot({path:process.env.SHOT+`gf-${w}.png`})}
const a=await run('all');ck(w+' 全得时没有未得段',a.h==='1'&&a.n===a.tot,a);const z=await run('none');ck(w+' 一部没有时只有未得段',z.h==='0'&&z.n===z.tot,z);ck(w+' 无报错',!er.length,er)}));
await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
