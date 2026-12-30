/* ===================== 首领的本事（C 2026-12-30「ok」） =====================
   数在 bal.js 的 BAL.boss。每样本事自己计时，到点就放：不蓄力、不停手、不占平常出手，也不和白骨甲、玄甲共用计时（那两样记在 C.bm.t）。
   走 monHit 那条挨打的算法，只是必中：身法、无影、失衡都闪不开，护盾照挡。首领被冰封、震魂时放不出来，解控马上放，下一次从放出那一刻起算；倒地照放。
   C.bm.at 开战几秒了，nx 每样下一次几秒放，fr 每样上一次几秒放的 */
const boAb=m=>m&&m.boss&&BOSSM[m.id]&&BAL.boss[m.id]?BAL.boss[m.id].ab:[];
const boHeld=()=>C.frozen>0||C.stun>0;
/* 每一拍的最后走一次：被控住、倒地时也走，时间照数 */
function bossAb(m,dt){const A=boAb(m),b=C.bm;if(!A.length||!b||C.mon!==m||C.mhp<=0||C.heal>0||!S.act)return;
 const q=b.at||0,r=C.mhp/m.hp,N=b.nx=b.nx||A.map(a=>a.f);b.at=q+dt;
 for(let i=0;i<A.length;i++){const a=A[i];if(!(a.e>0))continue;if(a.w&&r>a.w){N[i]=Math.max(N[i],q+a.f);continue}if(q<N[i]-1e-9||boHeld())continue;
  if(a.w&&!b.seen){b.seen=1;ft(a.n+'现身','#c890ff');if(!gains)log(`${m.n}召出${a.n}助战`,'warn')}
  N[i]=q+(a.r&&r<=a.r?a.e2:a.e);(b.fr=b.fr||[])[i]=q;monHit(m,a.x,a.n,a.k);
  if(C.mon!==m||C.heal>0||!S.act||S.hp<=0)return;if(a.burn){fxQ();C.pburn=a.burn;fxBy(a.n)}if(C.mhp<=0)return}}
/* ---------- 说明 ---------- */
const boCn=v=>{const k=Math.round(v*10);return Math.abs(v*10-k)<.01&&k>0&&k<10?(k===5?'一半':'一二三四五六七八九'[k-1]+'成'):pct(v)},boX=x=>x===1?'和平常一下一样重':x===.5?'平常一下的一半重':`平常一下的 ${n2(x)} 倍重`,boS=v=>String(+v.toFixed(2));
const boWhen=a=>a.w?`气血低于${boCn(a.w)}后每 ${boS(a.e)} 秒一次`:`开战 ${boS(a.f)} 秒后每 ${boS(a.e)} 秒一次${a.r?`，气血低于${boCn(a.r)}后每 ${boS(a.e2)} 秒一次`:''}`;
const BORULE='首领的本事闪不开，护盾能挡；冰封、震魂只能往后推，一解控马上放';
const boTxt=m=>{const A=boAb(m).filter(a=>a.e>0),M=BOSSM[m.id];return [...(M&&M.tip?[M.tip]:[]),...A.map(a=>`${a.n}：${boWhen(a)}，${boX(a.x)}${a.burn?`，并灼身 ${boS(a.burn)} 秒`:''}`),...(A.length?[BORULE]:[])].join('；')};
/* 还有几秒放：{a,i,left,dur}，最快的排前面；还没到气血线的不列 */
const boNext=(m,e=0)=>{const b=C.bm;if(!b||!m)return [];const q=(b.at||0)+e,r=C.mhp/m.hp;return boAb(m).map((a,i)=>({a,i})).filter(({a})=>a.e>0&&(!a.w||r<=a.w)).map(x=>{const nx=(b.nx||[])[x.i]??x.a.f,fr=(b.fr||[])[x.i]||0;return {...x,left:Math.max(0,nx-q),dur:Math.max(.1,nx-fr)}}).sort((x,y)=>x.left-y.left)};
/* 斩妖页那一条：下一次本事还有几秒 */
function boBar(w,e){const cw=document.getElementById('mcw');if(!cw)return;const x=C.mon&&boNext(C.mon,e)[0];cw.hidden=!x;if(!x)return;const n=document.getElementById('mcn'),s=document.getElementById('mcs'),h=boHeld()&&x.left<=0;
 w('mcb',1-x.left/x.dur);if(n.dataset.k!==x.a.k){n.dataset.k=x.a.k;n.innerHTML=fxIc(x.a.k)+x.a.n;cw.dataset.tipk='fx:m.'+x.a.k}
 const t=h?'解控就放':x.left.toFixed(2)+' 秒后放';if(s.textContent!==t)s.textContent=t;cw.classList.toggle('hot',!h&&x.left<=1)}
/* 对手那一栏：这只首领有哪些本事，悬停看怎么放 */
const boChips=m=>{const A=boAb(m).filter(a=>a.e>0),M=BOSSM[m.id]||{},o=[];if(M.armor)o.push(['armor','白骨甲']);if(M.shell)o.push(['shell','玄甲']);
 return A.length?`<div class="dchs boch">${o.map(([k,n])=>`<span class="dch" data-tipk="boab:${m.id}.${k}">${fxIc(k)}${n}</span>`).join('')}${A.map(a=>`<span class="dch" data-tipk="boab:${m.id}.${a.k}">${fxIc(a.k)}${a.n}</span>`).join('')}</div>`:''};
function boTip(v){const [id,k]=v.split('.'),m=MONM[id],a=boAb(m).find(x=>x.k===k);if(!a)return tpH((k==='armor'?'白骨甲':'玄甲'),m.n)+tpP(BOSSM[id].tip);
 return `<div class="tth"><b>${fxIc(k)}${a.n}</b><span>${m.n}</span></div>`+tpR(ori('clk')+(a.w?`气血低于${boCn(a.w)}后`:`开战 ${boS(a.f)} 秒后`),`每 ${boS(a.e)} 秒一次`)+(a.r?tpR(asi('hp')+`气血低于${boCn(a.r)}后`,`每 ${boS(a.e2)} 秒一次`):'')+tpR(asi('atk')+'一下多重',a.x===1?'和平常一样':a.x===.5?'平常的一半':`平常的 ${n2(a.x)} 倍`)+(a.burn?tpR(fxIc('burn')+'灼身',`${boS(a.burn)} 秒`):'')+tpP(BORULE)}
