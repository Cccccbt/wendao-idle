// 功法、道果、成就、跨世挑战：已得的整段在前。功法页：已得的整段在未得的前面，一部不多一部不少；藏经阁、感悟里已得的也在前
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([1600,390].map(async w=>{const p=await(await b.newContext({viewport:{width:w,height:w>500?1000:844},deviceScaleFactor:2})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(700);
const run=o=>p.evaluate(o=>{NOSAVE=true;S.bt=4;S.root=['金'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.gf=o==='all'?GF.map(g=>g.id):o==='none'?[]:GF.filter((g,i)=>i%3===1).map(g=>g.id);recalc();S.view='gf';force=dirty=true;render();
 const v=$('#view'),h=[...v.querySelectorAll('.gfsec')].map(e=>e.dataset.gfsec).join(''),cs=[...v.querySelectorAll('.shop')].map(s=>[...s.children].map(c=>/未得|data-gfbuy/.test(c.innerHTML)?0:1));
 const lib=[...v.querySelectorAll('h4')].findIndex(e=>/^藏经阁/.test(e.textContent)),main=cs.slice(0,lib).flat(),vault=cs[lib];
 const up=a=>a.every((x,i)=>!i||a[i-1]>=x);return {h,n:main.length,own:main.filter(x=>x).length,tot:GF.length,has:S.gf.length,up:up(main),vault:up(vault),ov:document.documentElement.scrollWidth-innerWidth}},o);
const r=await run('mix');ck(w+' 混着时已得在前',r.h==='10'&&r.up&&r.vault&&r.n===r.tot&&r.own===r.has&&r.ov<=0,r);if(process.env.SHOT){await p.evaluate(()=>{const e=document.querySelector('.gfsec');e.scrollIntoView();scrollBy(0,-90)});await p.waitForTimeout(400);await p.screenshot({path:process.env.SHOT+`gf-${w}.png`})}
const a=await run('all');ck(w+' 全得时没有未得段',a.h==='1'&&a.n===a.tot,a);const z=await run('none');ck(w+' 一部没有时只有未得段',z.h==='0'&&z.n===z.tot,z);for(const [v,n,o] of [['dao','道果',0],['ach','成就',1],['life','跨世挑战',2]]){const r=await p.evaluate(([v,o])=>{S.bt=4;S.dao=DAO.filter((d,i)=>i%3===1).map(d=>d.id);S.meta.ach={};ACH.forEach((a,i)=>{if(i%4===2)S.meta.ach[a[1]]=1});S.meta.chal={};CHAL.forEach((c,i)=>{if(i%3===1)S.meta.chal[c.id]=1});S.view=v;force=dirty=true;render();
 const V=$('#view'),hs=[...V.querySelectorAll('.gfsec')],q=o===1?'.achs>.ach':'.shop>.fig',it=e=>{let n=[];for(let x=e.nextElementSibling;x&&!x.matches('.gfsec');x=x.nextElementSibling){if(o===2&&x.tagName==='H4')break;if(x.matches('.shop,.achs'))n.push(...x.children)}return n},A=hs.map(it),own=o===0?e=>/data-daoeq/.test(e.innerHTML):o===1?e=>e.matches('.ok'):e=>/已达成/.test(e.innerHTML);
 const tot=o===0?DAO.length:o===1?ACH.filter(a=>!/^niming/.test(a[1])||S.meta.ach[a[1]]).length:CHAL.filter(c=>!c.hide).length;
 return {h:hs.map(e=>e.dataset.gfsec).join(''),ok:A.length===2&&A[0].length>0&&A[0].every(own)&&!A[1].some(own),n:A.flat().length,tot,ov:document.documentElement.scrollWidth-innerWidth}},[v,o]);
 ck(w+' '+n+'已得在前',r.h==='10'&&r.ok&&r.n===r.tot&&r.ov<=0,r);if(process.env.SHOT){await p.evaluate(()=>{document.querySelector('.gfsec').scrollIntoView();scrollBy(0,-90)});await p.waitForTimeout(400);await p.screenshot({path:process.env.SHOT+`${v}-${w}.png`})}}
ck(w+' 无报错',!er.length,er)}));
await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
