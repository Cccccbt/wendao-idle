/* 平衡实验室：装在游戏脚本后面、sim.js 前面，后台线程和「亲手打」共用。
   招式层的新规矩和十一个大招已经写进游戏（js/bal.js、js/dazhao.js），这里只剩实验室自己要的几样：记大招打了多少、一次叠几层可以调、亲手打时显示大招开没开 */
const labNo=(...n)=>n.some(x=>LABV.miss.includes(x)),labPath=sp=>sp.k==='wu'?sp.men:sp.el;
/* 大招放了几次、占首领气血几成、每次凑了几种、乘到几倍：worker.js 每场取走 */let LABDZ={n:0,d:0,f:0,x:0,n9:0,d9:0};
{const o=spCast;spCast=(sid,sp,wu,cost,m)=>{const h0=C.mhp,k=sp.dz?dzS(sp.dz).size:0;o(sid,sp,wu,cost,m);const v=Math.max(0,Math.min(h0,h0-C.mhp))/m.hp;if(sp.dz){LABDZ.n++;LABDZ.d+=v;LABDZ.f+=k;LABDZ.x+=C.dzL||0}else if(sp.d9){LABDZ.n9++;LABDZ.d9+=v}}
 const h=hitMon,D=new Set(['噬妖藤','大手印','悬剑阵']);hitMon=(d,src,kw)=>{const c=HITCAT,m=C.mon,r=h(d,src,kw);if(D.has(c)&&m)LABDZ.d9+=r/m.hp;return r}}
/* 每招一次叠几层：LABV.sn[招] 是比游戏里多几层。带小数的攒着，凑够一层再给，不掷骰子 */
if(!labNo('一次叠几层')){const o=deepN;deepN=p=>{let n=o(p);const x=CAST&&LABV.sn[CAST.id];if(x&&labPath(CAST)===p){const R=C.snR=C.snR||{},t=(R[p]||0)+x,i=Math.floor(t+1e-9);R[p]=t-i;n+=i}return n}}
const labD9S=p=>{const z=C.d9&&C.mon?C.d9:{},T=k=>Math.max(0,(z[k]||0)-(C.ft||0)),s=k=>T(k).toFixed(1)+' 秒',q=v=>'+'+(v*100).toFixed(0)+'%',n=C.burn||0;return {p,...{
 火:()=>n?{on:n>=stCap('火')-BAL.d9.火.near,t:`灼烧 ${n} 层${n>=stCap('火')-BAL.d9.火.near?'，炸两遍':''}`}:null,水:()=>T('shui')?{on:1,t:`${s('shui')} · 寒气 ${C.chill||0} 层 ${q(d9V('水')*(C.chill||0))}`}:null,木:()=>T('teng')?{on:1,t:`藤 ${s('teng')} · 毒 ${C.poison||0} 层`}:null,
 土:()=>T('tu')?{on:1,t:`${s('tu')} · 下一招 ${q(z.tuN||0)}`}:null,金:()=>z.jin>0?{on:1,t:`还管 ${z.jin} 招`}:null,拳:()=>T('quan')?{on:1,t:`快拳 ${s('quan')}`}:null,掌:()=>z.zhang?{on:1,t:`再攒 ${z.zhang.left} 招`}:null,
 腿:()=>T('tui')?{on:1,t:`${s('tui')} · 多闪 ${q(d9V('腿')*wsOf('腿'))}`}:null,剑:()=>z.jian&&z.jian.left>0?{on:1,t:`${z.jian.n} 把 · 还射 ${z.jian.left} 轮`}:null}[p]()||{on:0,t:''}}};
