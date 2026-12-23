// 采集与御兽：等级越高，单次经验和每秒经验都越高（一次性的至宝不算；41 级起的御兽按动作加备料的总用时给经验，由 reach 与生成脚本管，不在这里比）
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;const bad=[],n={};for(const k of ['herb','wood','mine','yushou']){const L=ACT[k].filter(a=>!ZBM[a.id]&&!(k==='yushou'&&a.lv>40)&&a.xp>0&&!/^炼/.test(actName(a))).sort((a,b)=>a.lv-b.lv);n[k]=L.length;L.forEach((a,i)=>{const q=L[i-1];if(q&&a.lv>q.lv&&(a.xp<=q.xp||a.xp/a.t<=q.xp/q.t))bad.push(`${actName(a)} ${a.xp} / ${(a.xp/a.t).toFixed(2)} 不高于 ${actName(q)} ${q.xp} / ${(q.xp/q.t).toFixed(2)}`)})}return {bad,n}});
const ok=!r.bad.length&&r.n.herb>=19&&r.n.wood>=17&&r.n.mine>=18&&r.n.yushou>=9&&!er.length;console.log(ok?'全部通过':'FAIL '+JSON.stringify([r,er]));await b.close();process.exit(ok?0:1)})();
