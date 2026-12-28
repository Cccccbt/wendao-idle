/* 四十五件专属妖宝的战斗画面：每件真打一阵，画得出来、不报错；开了「减少动态效果」只摆静态的，也不报错。
   先起本地服务：python3 -m http.server 8765 */
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('不对：'+m)}};
const setup=k=>{NOSAVE=true;for(let i=0;i<9999;i++)clearInterval(i);modal=()=>{};$('#modal').hidden=true;SGS().off=true;S.tested=3;checkAch=()=>{};
  const id=ZXG[k],[p,bt]=ZSB[id],wu=!FA5.includes(p);S.bt=bt;S.root=wu?[]:[p];S.gu=wu?[p]:[];for(const s in SK)S.xp[s]=XPT[[18,38,58,78,95][bt]];S.gear=[];S.eq={};S.beasts=[];S.pups=[];S.food=null;S.spn=null;
  const give=b=>{const u=S.uid++;S.gear.push({u,b,q:2,af:[]});S.eq[GEAR[b].slot]=u},w=Object.keys(GEAR).find(x=>{const G=GEAR[x];return G.slot==='weapon'&&G.tier===bt+1&&(G.wt||'剑')===p&&!G.yb&&!G.fx&&!G.sect&&!G.old});if(w)give(w);give(id);
  S.spells=SPL.filter(x=>x.k===(wu?'wu':'fa')&&(wu?x.men:x.el)===p&&!x.aux&&!x.gone&&(x.bt==null||x.bt<=bt)).slice(-2).map(x=>x.id);S.shm=S.shm||{};S.spells.forEach(x=>S.shm[x]=MOVEXP[5]);S.spl=[...new Set([...S.spl,...S.spells])];
  const mon=MAPS[bt].zs[0].mons[0];MONM[mon].hp=1e12;MONM[mon].atk*=.2;recalc();S.view='combat';S.act={sk:'combat',id:mon};resetC();force=true;render(true);recalc();S.hp=maxHp()*.9;S.mp=maxMp();
  window.SEEN=0;window.LOOK=()=>{SEEN=Math.max(SEEN,[...document.querySelectorAll('#zxb > *,#zxm > *,#zxf > *,#zxh > *')].length)}};
(async()=>{const br=await chromium.launch();const kinds=await (async()=>{const p=await br.newPage();await p.goto('http://localhost:8765/index.html');const r=await p.evaluate(()=>({k:Object.keys(ZXG),t:Object.keys(ZXG).map(k=>[k,!!ZXA.DRAW[k]])}));r.t.forEach(([k,d])=>ok(d,k+' 没有画面'));await p.close();return r.k})();
ok(kinds.length===45,'应有四十五件，实际 '+kinds.length);
const open=async still=>{const cx=await br.newContext({viewport:{width:1000,height:760},reducedMotion:still?'reduce':'no-preference'}),pg=await cx.newPage();pg.er=[];pg.on('pageerror',e=>pg.er.push(e.message));
  await pg.clock.install({time:new Date('2026-12-28T10:00:00')});await pg.goto('http://localhost:8765/index.html');await pg.clock.pauseAt(new Date('2026-12-28T10:01:00'));await pg.evaluate(()=>{let s=7;Math.random=()=>(s=(s*16807)%2147483647)/2147483647});return pg};
/* 一页接着打好几件，省得每件都重开 */
const run=async(ks,still)=>{const pg=await open(still);for(const k of ks){pg.er.length=0;await pg.evaluate(setup,k);for(let i=0;i<(still?3:30);i++){if(i>8&&await pg.evaluate('SEEN'))break;await pg.clock.runFor(1000);await pg.evaluate('LOOK()')}
  ok(!pg.er.length,k+(still?'（静态）':'')+' 报错：'+pg.er[0]);if(!still)ok(await pg.evaluate('SEEN')>0,k+' 打了三十秒什么也没画')}};
await Promise.all([run(kinds.filter((_,i)=>i%2),false),run(kinds.filter((_,i)=>i%2===0),false),run(kinds,true)]);
await br.close();console.log(bad?bad+' 处不对':'全部通过');process.exit(bad?1:0)})();
