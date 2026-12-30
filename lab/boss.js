/* 平衡实验室：五只首领的新本事（C 2026-12-30 14:46「ok」，数文件的 boss 段）。游戏里还没有，写进游戏以后这个文件就可以拿掉。
   装在 rules.js、d9.js 后面，sim.js 前面。LABV.bn 是总开关：0 是线上的老本事，1 是新的——
   拿掉狐火、龙息、天魔焰的蓄力和打断、炎龙狂暴加快出手、能闪的魔影和召唤；白骨甲、玄甲、开场护盾照旧。
   新本事到点就放，不蓄力、不停手、不占平常出手；走 monHit 那条挨打的算法，只是必中，护盾照挡。首领被冰封、震魂时放不出来，解控马上放，下一次从放出那一刻起算（倒地不算控，照放）。
   每样自己计时，记在 C.bm.nx；不碰白骨甲、玄甲共用的 C.bm.t。替身首领把 BOSSM 那一格拿掉了，这里也就没有。
   n 名字, f 开战几秒后第一次, e 之后每几秒, x 是平常一下的几倍, r 和 e2 气血几成以下改成每几秒, w 气血几成以下才有, burn 灼身几秒 */
const LABAB={huwang:[{n:'狐火',f:4,e:6,x:1,burn:3}],gujiang:[{n:'骨刺',f:4,e:5,x:1}],yanlong:[{n:'龙息',f:4,e:6,x:1,r:.5,e2:4},{n:'召唤',f:8,e:8,x:.5}],xuanwu:[{n:'寒潮',f:4,e:6,x:1}],tianmozun:[{n:'天魔焰',f:4,e:6,x:1,r:.3,e2:4},{n:'魔影',f:0,e:6,x:.5,w:.6},{n:'召唤',f:8,e:8,x:.5}]};
const labNB=m=>!!(LABV.bn&&m&&m.boss&&BOSSM[m.id]&&LABAB[m.id]),labAbs=m=>labNB(m)?LABAB[m.id].map((a,i)=>({...a,i})).filter(a=>a.e>0):[];
const labJ=v=>Math.abs(v*10-Math.round(v*10))<.01&&v>.05&&v<.95?'一二三四五六七八九'[Math.round(v*10)-1]+'成':pct(v),labX=x=>x===1?'和平常一下一样重':x===.5?'半下重':`是平常一下的 ${+x.toFixed(2)} 倍`,labS=v=>+v.toFixed(2);
/* 一样本事一句话，说明、悬停都用它，数跟着左边改 */
const labAbT=a=>`${a.n}：${a.w?`气血${labJ(a.w)}以下每 ${labS(a.e)} 秒一次`:`开战 ${labS(a.f)} 秒后每 ${labS(a.e)} 秒一次${a.r?`，气血${labJ(a.r)}以下每 ${labS(a.e2)} 秒一次`:''}`}，${labX(a.x)}${a.burn?`，并灼身 ${a.burn} 秒`:''}`;
for(const id in LABAB){const M=BOSSM[id];if(!M)continue;/* 老本事的几格：开着新的就当没有，线上那几处代码自己会跳过 */
 for(const k of ['cn','burn','enrage','p2','p3'])if(k in M){const v=M[k];Object.defineProperty(M,k,{get:()=>LABV.bn?undefined:v,enumerable:true,configurable:true})}
 const d=Object.getOwnPropertyDescriptor(M,'tip'),old=()=>d.get?d.get():d.value,keep={gujiang:1,xuanwu:1}[id];
 Object.defineProperty(M,'tip',{get:()=>LABV.bn?[...(keep?[old()]:[]),...LABAB[id].filter(a=>a.e>0).map(labAbT),'这些本事身法、无影都闪不开，护盾能挡；冰封、震魂只能往后推，一解控马上放'].join('；'):old(),enumerable:true,configurable:true})}
/* 必中 */let LABSURE=0;if(!labNo('妖兽准头')){const o=monCh;monCh=m=>LABSURE?1:o(m)}
const labHeld=()=>C.frozen>0||C.stun>0;
/* 每一拍的最后走一次（被控住、倒地时也走，时间照数） */
function LABBS(m,dt){const b=C.bm,A=labAbs(m);if(!A.length||!b||C.mon!==m||C.mhp<=0||C.heal>0||!S.act)return;const q=b.at||0,r=C.mhp/m.hp,N=b.nx=b.nx||LABAB[m.id].map(a=>a.f);b.at=q+dt;
 for(const a of A){if(a.w&&r>a.w){N[a.i]=Math.max(N[a.i],q+a.f);continue}if(q<N[a.i]-1e-9||labHeld())continue;
  if(a.w&&!(b.seen||0)){b.seen=1;ft(a.n+'现身','#c890ff')}N[a.i]=q+(a.r&&r<=a.r?a.e2:a.e);b.fr=b.fr||[];b.fr[a.i]=q;LABSURE=1;try{monHit(m,a.x,a.n)}finally{LABSURE=0}
  if(C.mon!==m||C.heal>0||!S.act||S.hp<=0)return;if(a.burn){fxQ();C.pburn=a.burn;fxBy(a.n)}if(C.mhp<=0)return}}
/* ---------- 界面 ---------- */
/* 还有几秒放：{a, left, dur}，最快的排前面；魔影没到气血线时没有 */
const labAbL=(m,e=0)=>{const b=C.bm;if(!b||!m)return [];const q=(b.at||0)+e,r=C.mhp/m.hp;return labAbs(m).filter(a=>!a.w||r<=a.w).map(a=>{const nx=(b.nx||[])[a.i]??a.f,fr=(b.fr||[])[a.i]||0;return {a,left:Math.max(0,nx-q),dur:Math.max(.1,nx-fr)}}).sort((x,y)=>x.left-y.left)};
/* 沿用首领蓄力那一条：下一次本事还有几秒。返回显不显示 */
function labCw(cw,w,e){const x=C.mon&&labAbL(C.mon,e)[0];if(!x)return false;const n=document.getElementById('mcn'),s=document.getElementById('mcs'),h=labHeld()&&x.left<=0;w('mcb',1-x.left/x.dur);if(n.dataset.n!==x.a.n){n.dataset.n=x.a.n;n.style.cssText=s.style.cssText='display:inline-flex;align-items:center;gap:3px;white-space:nowrap';n.innerHTML=fxIc('cast')+x.a.n;cw.dataset.tipk='fx:m.ab'+x.a.i}s.textContent=h?'解控就放':x.left.toFixed(2)+'秒后放';return true}
/* 悬停里的状态：每样本事一条 */
function labFxB(m,add){for(const {a,left,dur} of labAbL(m))add({k:'ab'+a.i,i:'cast',n:a.n,left,dur,when:1,bad:1,hint:1,from:m.n,rows:[['一下伤害',`×${labS(a.x)}`],['隔几秒',labS(a.e)+' 秒'],...(a.r?[[`气血${labJ(a.r)}以下`,`每 ${labS(a.e2)} 秒`]]:[]),...(a.burn?[['灼身',a.burn+' 秒']]:[])],d:'闪不开，护盾能挡；冰封、震魂时放不出来，解控马上放'})}
