/* 每件法宝（高级、普通防具饰品、普通兵器）都有自己的图，不退回部位轮廓，且互不相同；能成形的兵器九种样子都画得出（v0.116.0）
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/gearart.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{const bad=[],seen={},put=(k,a)=>{if(!a)bad.push(k+' 没有图');else if(/undefined|NaN/.test(a))bad.push(k+' 图形有误');else if(seen[a])bad.push(k+' 与 '+seen[a]+' 相同');seen[a]=k};
 const ks=Object.keys(GEAR);
 for(const k of ks){put(k,gearArt(k));if(GEAR[k].rw===2||fmAble(k))for(const p of P9)if(p!=='剑')put(k+p,gearArt(k,p))}
 for(const k of ks)if(!/ ga"/.test(gArtIc(k)))bad.push(k+' 还是部位轮廓');
 /* 普通防具饰品不许只换颜色：去掉颜色后仍要互不相同 */
 const sh={};for(const [k,f] of Object.entries(baseGear.art)){const s=f().replace(/#[0-9a-f]{3,8}/g,'');if(sh[s])bad.push(k+' 只是 '+sh[s]+' 换了颜色');sh[s]=k}
 return {n:ks.length,m:Object.keys(seen).length,bad}});
const ok=!r.bad.length&&!errs.length;console.log(ok?`全部通过：${r.n} 件，${r.m} 张图`:'FAIL '+JSON.stringify([r,errs]));await br.close();process.exit(ok?0:1)})();
