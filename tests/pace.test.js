/* 升级快慢：各门技艺连备料练满一段要多久。node tests/pace.test.js [-v]
   出处：C 2026-12-24 选的方案甲（炼气期每门 1～20 级连备料 40～60 分钟，并统筹全部技艺）。它有意取代规格 31 里「1～20 级用时和重排前一样」 */
const fs=require('fs'),vm=require('vm'),path=require('path');
const ctx={console,Math,Date,JSON,localStorage:{getItem(){},setItem(){}},document:{},navigator:{}};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/data.js'),'utf8')+';this.X={ACT,MAPS,MON,CROPS,XPT,GATE,GEAR,LVCAP,SK,KTIME,KTYD}',ctx);
const {ACT,MAPS,MON,CROPS,XPT,GATE,GEAR,LVCAP,SK,KTIME,KTYD}=ctx.X;
/* 每种材料折成秒：斩妖按 KTIME（一只 6～10 秒），灵田按生长时间除以 60，其余现采现做 */
const costs=R=>{const c={},set=(i,t)=>{if(!(c[i]<=t)){c[i]=t;return 1}};
 MAPS.forEach(m=>m.req<=R&&m.mons.forEach(id=>MON.find(x=>x.id===id).drops.forEach(d=>set(d[0],(KTIME[id]||6)*(KTIME[id]>6&&/^yd\d$/.test(d[0])?KTYD:1)/(d[1]*(d[2]||1))))));
 if(R>=(GATE.farm||0))Object.values(CROPS).forEach(x=>x.lv<=LVCAP[R]&&set(x.out,x.t/60));
 for(let ch=1;ch;){ch=0;for(const k in ACT)if((GATE[k]||0)<=R)for(const a of ACT[k]){if(a.lv>LVCAP[R]||!a.out||a.pu||a.cc||(a.req||0)>R)continue;const t=a.t+prep(a,c);if(t<1e8)for(const o in a.out)if(set(o,t/a.out[o]))ch=1}}return c};
const prep=(a,c)=>Object.entries(a.in||{}).reduce((t,[i,n])=>t+(c[i]==null?1e9:c[i]*n),0),C=LVCAP.map((_,R)=>costs(R));
const mins=(k,s)=>{const R=Math.max(s,GATE[k]||0),c=C[R],l=ACT[k].filter(a=>(a.req||0)<=R&&!a.stg&&!a.pu&&!a.cc&&!a.tool&&!a.lf&&!a.zbao&&!a.dong&&!a.zc&&(!a.gear||!GEAR[a.gear].arch)&&prep(a,c)<1e8);let t=0;
 for(let L=s?LVCAP[s-1]:1;L<LVCAP[s];L++)t+=(XPT[L]-XPT[L-1])/Math.max(...l.filter(a=>a.lv<=L).map(a=>(a.xps?a.xps[s]:a.xp)/(a.t+prep(a,c))));return t/60};
let n=0;const ck=(ok,t)=>{if(!ok){n++;console.log('✗ '+t)}else if(process.argv.includes('-v'))console.log('✓ '+t)};
for(const k of ['alch','forge','ti','fa']){const m=mins(k,0);ck(m>=40&&m<=60,`${SK[k].n} 1～20 级连备料 ${m.toFixed(0)} 分钟，应在 40～60`)}
for(const k of ['shen','fu','zhen','yushou','kui']){const m=mins(k,0);ck(m>=25&&m<=45,`${SK[k].n} 补 1～20 级 ${m.toFixed(0)} 分钟，应在 25～45`)}
for(let s=1;s<5;s++){const b=(mins('alch',s)+mins('forge',s))/2;for(const k of ['ti','fa','shen','fu','zhen','kui','yushou']){const m=mins(k,s);ck(m>b*.6&&m<b*1.5,`${SK[k].n} 第 ${s+1} 段 ${(m/60).toFixed(1)} 小时，炼丹炼器平均 ${(b/60).toFixed(1)}`)}}
if(n){console.log(`${n} 处不合`);process.exit(1)}console.log('全部通过');
