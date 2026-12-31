// 入门第 12 步：光点引到法宝囊，点亮着的「装备」就穿上兵器并进下一步；卡片和悬停不再写和脉络重复的用途标签
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
for(const [w,h] of [[1600,900],[390,844]]){const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:w<500,isMobile:w<500})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{NOSAVE=true;S.root=['金'];S.gu=['拳'];S.meta.hg={i:9};S.eq={};S.gear=[];newGear('qingfeng');S.view='forge';$('#modal').hidden=true;force=dirty=true;render()});await p.waitForTimeout(300);
const a=await p.evaluate(()=>({t:$('.gdb b').textContent,dot:!!document.querySelector('#navList [data-go="gear"].gd'),go:!!document.querySelector('.gdb [data-go="gear"]'),lock:!!document.querySelector('#navList [data-go="gear"].glk')}));
ck(w+' 光点指向法宝囊',a.t==='装备兵器'&&a.dot&&a.go&&!a.lock,a);
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+`guide-1-${w}.png`});
await p.click(w>500?'#navList [data-go="gear"]':'.gdb [data-go="gear"]');await p.waitForTimeout(400);
ck(w+' 兵器格和「装备」亮光',...await p.evaluate(()=>{const q=[...document.querySelectorAll('#view .gdhl')].map(e=>e.className+e.textContent);return [S.view==='gear'&&q.length===2&&/^ds ds-weapon/.test(q[0])&&/装备$/.test(q[1]),[S.view,q]]}));
ck(w+' 没有和脉络重复的标签',await p.evaluate(()=>!/合剑材料|用于 \d+ 个方子|中服用/.test($('#view').textContent+Object.keys(ALLACT).map(TIPS.act).join('')+Object.keys(ITEMS).map(TIPS.item).join(''))));
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+`guide-2-${w}.png`});
if(w>500)await p.click('#view .gab.gdhl');else{await p.click('#view .ds.gdhl');await p.waitForTimeout(300);await p.click('[data-eqpick]')}await p.waitForTimeout(400);
const c=await p.evaluate(()=>({w:!!S.eq.weapon,i:S.meta.hg.i,hl:document.querySelectorAll('#view .gdhl').length}));ck(w+' 穿上后进下一步',c.w&&c.i>=10&&!c.hl,c);ck(w+' 无报错',!er.length,er)}
await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
