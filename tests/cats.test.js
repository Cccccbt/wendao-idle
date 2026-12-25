/* 页内分类（v0.166.0）：炼丹、炼器、储物袋、功法、招式五页。五个境界、两种宽度：每样东西都有归类、不多不少、每格有图标、件数对得上、按等级排、页面不横溢
   用法：node tests/cats.test.js   SHOT=目录/ 另存截图 */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([1600,390].map(async w=>{const p=await(await b.newContext({viewport:{width:w,height:w>500?1000:844},deviceScaleFactor:2,hasTouch:w<500,isMobile:w<500})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(700);
for(const bt of [0,1,4]){await p.evaluate(bt=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;S=freshLife(freshMeta());resetC();S.root=['火'];S.gu=['拳'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;while(S.bt<bt){S.xp.cult=cultCap();finishBreak(false,'',true,0)}for(const k in SK)S.xp[k]=xpT(k)[LVCAP[bt]-1];for(const i in ITEMS)if(!ITEMS[i].old&&rOf('i:'+i)<=bt)S.bank[i]=12;S.gf=GF.filter((g,i)=>rGf(g)<=bt&&i%3).map(g=>g.id);S.spl=SPL.filter((x,i)=>!x.gone&&rSpl(x.id)<=bt&&i%3).map(x=>x.id);recalc();LOG.length=0;$('#modal').hidden=true;
  window.CT={draw(v){S.view=v;force=dirty=true;render();document.querySelectorAll('.mig,.clog').forEach(x=>x.remove());$('#modal').hidden=true},ids(v){const q=s=>[...document.querySelectorAll('#view '+s)];return v==='alch'||v==='forge'?q('.cardw,.pulock').map(e=>e.dataset.aid||e.textContent):v==='bank'?q('.bank .slot').map(e=>e.dataset.sel):v==='gf'?q('.gfsec~.shop').length?(()=>{const o=[];q('.gfsec').forEach(h=>{for(let x=h.nextElementSibling;x&&!x.matches('.gfsec');x=x.nextElementSibling){if(x.tagName==='H4'&&!x.matches('.cath'))break;if(x.matches('.shop'))o.push(...[...x.children].map(c=>c.querySelector('h3').textContent.match(/《(.+?)》/)[1]))}});return o})():[]:q('.shop>.fig h3').map(e=>e.textContent)}}},bt);
 for(const v of ['alch','forge','bank','gf','zs']){const r=await p.evaluate(v=>{for(const k in CF)delete CF[k];actF[v]='all';bankF='all';CT.draw(v);const o={noic:[],cnt:[],lv:[],all:CT.ids(v).length};
   o.dup=o.all-new Set(CT.ids(v)).size;o.want=v==='alch'||v==='forge'?ACT[v].filter(a=>(!a.pu||has(a.pu))&&rAct(a)).length:v==='bank'?Object.keys(ITEMS).filter(k=>S.bank[k]).length:v==='gf'?GF.filter(g=>S.gf.includes(g.id)||rGf(g)<=S.bt).length:SPL.filter(x=>!x.gone&&(S.spl.includes(x.id)||(rSpl(x.id)<=S.bt||has('mj_'+x.id))&&x.src!=='evo')).length;
   o.other=[...document.querySelectorAll('#view .cbars .zchip,#view .cath')].map(e=>e.textContent.trim()).filter(t=>/其他|杂丹/.test(t));
   document.querySelectorAll('#view .cbars .zchip,#view .cath').forEach(e=>{if(!e.querySelector('svg'))o.noic.push(e.textContent)});
   if(v==='alch')document.querySelectorAll('#view .grid').forEach(g=>{const l=[...g.querySelectorAll('.cardw')].map(e=>ALLACT[e.dataset.aid].lv);if(l.some((x,i)=>i&&x<l[i-1]))o.lv.push(l)});
   o.ov=document.documentElement.scrollWidth-innerWidth;
   /* 逐格点：显示的件数等于格子上写的；第一排各格加起来等于全部 */
   const rows=[...document.querySelectorAll('#view .cbars>*')].map(r=>[...r.children].map(e=>[e.dataset.cf||(e.dataset.actf?'A'+e.dataset.actf:'B'+e.dataset.bankf),+e.querySelector('small').textContent,e.disabled]));o.rows=rows.length;
   const btn=k=>document.querySelector(k[0]==='A'&&/^A(alch|forge):/.test(k)?`#view [data-actf="${k.slice(1)}"]`:/^B/.test(k)?`#view [data-bankf="${k.slice(1)}"]`:`#view [data-cf="${k}"]`);
   rows.forEach(R=>{const s=R.slice(1).reduce((a,x)=>a+x[1],0);if(s!==R[0][1])o.cnt.push(['和',s,R[0][1]]);R.slice(1).forEach(([k,n,d])=>{if(d)return;btn(k).click();CT.draw(v);const g=CT.ids(v).length;if(g!==n)o.cnt.push([k,n,g])});btn(R[0][0]).click();CT.draw(v)});
   /* 两排同时选 */
   if(rows[1]){const a=rows[0].slice(1).find(x=>x[1]>1);btn(a[0]).click();CT.draw(v);const R=[...document.querySelectorAll('#view .cbars>*')][1],c=[...R.children].slice(1).find(e=>!e.disabled),n=+c.querySelector('small').textContent;c.click();CT.draw(v);const g=CT.ids(v).length;if(g!==n)o.cnt.push(['两排',a[0],c.dataset.cf,n,g])}
   for(const k in CF)delete CF[k];actF[v]='all';bankF='all';CT.draw(v);return o},v);
  const T=`${w} ${['炼气','筑基','','','化神'][bt]} ${v}：`;
  ck(T+'不多不少',r.all===r.want&&!r.dup,r);ck(T+'每格有图标、没有「其他」',!r.noic.length&&!r.other.length,r);ck(T+'件数和选中后一致',!r.cnt.length,r.cnt);ck(T+'按等级排、不横溢',!r.lv.length&&r.ov<=0,r);
  if(process.env.SHOT&&bt===4){await p.waitForTimeout(300);await p.evaluate(()=>{const e=document.querySelector('.cbars');scrollTo(0,e.getBoundingClientRect().top+scrollY-(innerWidth<500?170:90))});await p.waitForTimeout(250);await p.screenshot({path:process.env.SHOT+`${v}-${w}.png`})}}}
 ck(w+' 没有页面报错',!er.length,er)}));
await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
