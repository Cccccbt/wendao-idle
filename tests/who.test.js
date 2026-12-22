// 角色面板七个标签、入口与关闭；脉络节点区分物品与动作；场景文字都带图标
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
const root=path.join(__dirname,'..'),mt={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});r.end(d)})});
let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'  ok  ':'  FAIL',n,c?'':JSON.stringify(x))};
(async()=>{await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/index.html`,b=await chromium.launch();
for(const w of [1600,390]){const cx=await b.newContext({viewport:{width:w,height:w<500?844:900},hasTouch:w<500,isMobile:w<500});await cx.addInitScript(()=>localStorage.setItem('wendao-mode','test'));const p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto(url);await p.waitForTimeout(700);
 await p.evaluate(()=>{$('#modal').hidden=true;S.root=['火'];S.tested=3;S.view='herb';force=dirty=true;render()});
 const tabs=async tag=>{for(const [k] of await p.evaluate(()=>WTAB)){const r=await p.evaluate(k=>{whoOpen(k);const b=$('#whbd');return {t:b.innerText,o:b.scrollWidth-b.clientWidth}},k);ok(`${w} ${tag} ${k}`,r.t.length>20&&!/undefined|NaN|null|\[object/.test(r.t)&&r.o<=0,r)}};
 await p.click(w<500?'#whoBtnM':'#whoBtn');ok(w+' 头像打开',await p.isVisible('#who'));
 await p.keyboard.press('Escape');ok(w+' Esc 关闭',!await p.isVisible('#who'));
 if(w>500){await p.click('#realm');ok('境界牌打开',await p.isVisible('#who'))}
 await tabs('新档');await p.evaluate(()=>{TV.tsbt='4';TV.tsp='剑';testAct('setup');testAct('allspl');testAct('allgf');TAMEM().forEach(m=>testAct('beast:'+m.id));testAct('qyall');$('#modal').hidden=true});await tabs('化神');
 let r=await p.evaluate(()=>{whoOpen('stat');const h=$('#whbd').innerText;return {p:h.includes(String(power())),hp:h.includes(fmt(maxHp()))}});ok(w+' 数字与结算一致',r.p&&r.hp,r);
 r=await p.evaluate(()=>{whoOpen('gear');$('#whbd [data-eqslot="weapon"]').click();const m=$('#modal').getBoundingClientRect(),e=document.elementFromPoint(m.left+m.width/2,m.top+m.height/2);const ok=!$('#modal').hidden&&!!e.closest('#modal');$('#modal').hidden=true;return ok});ok(w+' 点装备格弹窗在面板上面',r);
 r=await p.evaluate(()=>{whoOpen('sk');$('#whbd [data-go="alch"]').click();return [WHO,S.view]});ok(w+' 前往并关闭',r[0]===null&&r[1]==='alch',r);
 r=await p.evaluate(()=>{const bad=[];for(const id in MAI.n){const k=maiKind(id),K=id[0];if((K==='i'||K==='g')!==(k==='i')||(K==='e')!==(k==='e'))bad.push(id);if(k==='a'&&[...maiVb(id)].length!==1)bad.push(id);if(k==='a'&&maiVb(id)==='做')bad.push(id+'做')}S.meta.codex.items.huichun=1;maiOpen('i:huichun');const o=$('#maio');const x={bad,i:o.querySelectorAll('.mnd.ki').length,a:o.querySelectorAll('.mnd.ka').length,av:[...o.querySelectorAll('.mnd.ka')].every(e=>e.querySelector('.mvb')),iv:[...o.querySelectorAll('.mnd.ki')].every(e=>!e.querySelector('.mvb')),l:!!o.querySelector('.mleg'),t:/mleg/.test(TIPS.item('huichun'))&&/k[a] /.test(TIPS.item('huichun'))};maiClose();return x});
 ok(w+' 脉络区分物品与动作',!r.bad.length&&r.i&&r.a&&r.av&&r.iv&&r.l&&r.t,r);
 await p.evaluate(()=>{window.LB={};new MutationObserver(L=>L.forEach(m=>m.addedNodes.forEach(n=>{if(n.classList&&n.classList.contains('dmg'))LB[n.textContent.replace(/[\d,.]+/g,'#')]=!!n.querySelector('svg')}))).observe($('#stage'),{childList:true});S.beasts.length=0;fight('tianmo');S.view='combat';force=dirty=true;render()});
 await p.waitForTimeout(6000);r=await p.evaluate(()=>{['闪避','服丹','灼爆 9','冰封','打断！（冰封）','蓄力：天火','崩解 9','剑痕 ×3','聚气','炸炉','省料','省符','多出一炉','狂暴','落雷','魔影现身','分魂散','万剑 9','重伤','玄甲','第 2 关','丹火引爆 ×2','天魔解体','万兽合击','敌阵 -9'].forEach(t=>spawnText(300,60,t,'#fff'));return new Promise(f=>setTimeout(()=>f({n:Object.keys(LB).length,no:Object.keys(LB).filter(k=>!LB[k]),cap:!!document.querySelector('#stage .cap svg'),hp:!!document.querySelector('#stage .sbi svg'),m:$('#sbmn')?!$('#sbmn').textContent||!!$('#sbmn svg'):1}),50))});
 ok(w+' 场景文字都有图标',r.n>20&&!r.no.length&&r.cap&&r.hp&&r.m,r);ok(w+' 无脚本报错',!er.length,er);await cx.close()}
await b.close();srv.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
