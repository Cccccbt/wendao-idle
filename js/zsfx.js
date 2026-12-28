/* ===================== 专属妖宝：战斗画面（规格 53） =====================
   规矩在 js/zhuanshu.js，说明在 js/zstip.js。这里只看 C.zx、C.burn 有几团几层几格来画，再接 FX 里 k:'zx' 的事件补上扑咬、炸开那几下；页面藏着时 frame() 不跑，也就不画。
   四层画布在 stage.js 的斗法场景里：zxb 人身后，zxm 妖兽身后，zxf 最前，zxh 自己头顶的血条上，zxt 妖兽头顶的血条上。
   这个文件是公用的画法和火修五件；水木土金在 js/zsfxfa.js，拳掌腿剑在 js/zsfxwu.js，都从 ZXA 取画法，往四张表里加：
     DRAW[打法](t,still,m)　一直在的东西，每帧摆一次；m 是这件自己的记事本，换了妖宝就清空
     HIT[打法](e,m)　妖宝打出一下：e.v 打了多少，e.n 几份；没写的只飘一行带图标的数
     ACT[打法](e,m)　不带伤害的动静（规矩那边发 zxFx('act',{w:打法})）
     CAST[打法](sp,m,late)　你放出一招本路的，late 毫秒后打到
   一样东西一个 key，每帧用 put() 摆一次；这一帧没摆到的自己淡掉。飞出去的用 shoot()。 */
const ZXA=(()=>{
const TAU=Math.PI*2,E2=f=>1-(1-f)*(1-f),hump=f=>Math.sin(Math.PI*clamp(f,0,1)),mix=(a,b,f)=>a+(b-a)*f;
/* 过三点的一段路：从 a 经 b 上方到 c */
const arc=(a,b,h,f)=>[mix(a[0],b[0],f),mix(a[1],b[1],f)-h*hump(f)];
const flameP=(a,b,c)=>`<path d="M1 -13Q9 -5 7.500 3a7.500 7.500 0 0 1-15 0Q-8 -2 -4 -6 -3.500 -2.500 -1.700 -2.500 1.700 -6 1 -13z" fill="${a}"/><path d="M.6 -5Q4.600 0 4 4.500a4 4 0 0 1-8 0Q-4 0 .6 -5z" fill="${b}"/>${c?`<circle cy="5" r="1.900" fill="${c}"/>`:''}`;
const glowP=(r,c,o=.3)=>`<circle r="${r}" fill="${c}" opacity="${o*.55}"/><circle r="${r*.66}" fill="${c}" opacity="${o}"/>`;
/* 火鸦：脸朝左（朝着人）。翅膀收着、扬起、落下三张 */
const crow=w=>`${glowP(11,'#ff7a2a',.26)}<path d="M4 -3L15 -1 12 1.500 14 4 4 2z" fill="#d8481a"/><path d="M-9 -5Q-7 -9.500 -3 -8.500 5 -8 6 -1 4 4 -2 3.500 -7 2 -9 -5z" fill="#ff7a2a"/><path d="M-7 0Q-3 4 2 2.500 -2 5 -5 3z" fill="#ffc24a"/><path d="M-8.500 -7.500L-14 -4.500 -8.500 -4z" fill="#ffe08a"/><circle cx="-6.300" cy="-6" r="1.200" fill="#fff6d0"/>${w}`,
 WING={rest:'<path d="M-3 -5Q4 -7 11 0 5 1.500 1 0z" fill="#b8341a"/><path d="M-2 -4Q3 -5 8 -.5" stroke="#ffb04a" stroke-width=".9" fill="none"/>',up:'<path d="M-3 -4Q-2 -15 9 -19 7 -14 10 -13 6 -11 8 -8 4 -7 4 -2z" fill="#e2521a"/><path d="M-1 -5Q1 -12 7 -16" stroke="#ffc24a" stroke-width="1" fill="none"/>',dn:'<path d="M-3 -3Q0 8 10 11 8 7 11 5.500 7 4 8 1 4 0 4 -3z" fill="#e2521a"/><path d="M0 -1Q3 5 8 8.500" stroke="#ffc24a" stroke-width="1" fill="none"/>'};
/* 三足金乌：脸朝右扑下去 */
const jinwu=w=>`${glowP(20,'#ffb02a',.34)}<path d="M-6 0Q-18 2 -26 -5 -20 -4 -18 -6 -24 -8 -26 -13 -16 -9 -6 -5z" fill="#ff9a2a"/><path d="M-7 -4Q-2 -9 6 -8 12 -7 12 -2 9 5 0 5 -6 4 -7 -4z" fill="#ffc83a"/><path d="M11 -6L19 -2.500 11.500 -1z" fill="#fff0b0"/><circle cx="8.500" cy="-4.500" r="1.400" fill="#7a1a08"/><path d="M5 -8L6 -13 8 -8.500 11 -12 10 -7z" fill="#ff7a2a"/><path d="M-1 4.500l-2 7M2 5l0 7.500M5 4.500l2 7" stroke="#ff7a2a" stroke-width="1.700" stroke-linecap="round"/>${w}`,
 JW={up:'<path d="M-4 -4Q-8 -20 4 -29 3 -23 8 -23 5 -18 10 -16 5 -12 6 -5z" fill="#ff8a2a"/><path d="M-1 -6Q-2 -17 4 -24M3 -6Q3 -13 7 -17" stroke="#fff0a8" stroke-width="1.200" fill="none"/>',dn:'<path d="M-4 -2Q-4 14 8 20 6 14 11 13 7 9 11 6 6 4 6 -2z" fill="#ff8a2a"/><path d="M-1 0Q0 11 7 16M3 0Q4 6 9 9" stroke="#fff0a8" stroke-width="1.200" fill="none"/>'};
const ART={
fox:`${glowP(15,'#6fd0ff',.3)}<path d="M1 -19Q11 -10 10 1 9 10 0 11.500T-10 1Q-10.500 -6 -5 -11 -4.500 -6.500 -2 -6.500 2 -11 1 -19z" fill="#3fa8e8" opacity=".85"/><path d="M-6.600 -8.500L-2.400 -4H2.400L6.600 -8.500 7.400 1 0 9-7.400 1z" fill="#e8fbff"/><path d="M-7.400 1L-2.400 2 0 9zM7.400 1L2.400 2 0 9z" fill="#8fe0ff"/><path d="M-4.400 -.8l2.600 1.300M4.400 -.8L1.800 .5" stroke="#1b4c86" stroke-width="1.500" stroke-linecap="round"/><circle cy="7.200" r="1" fill="#1b4c86"/>`,
puff:'<circle r="7" fill="#58bdf2" opacity=".5"/><circle r="4" fill="#d8f6ff" opacity=".8"/>',puffR:'<circle r="6" fill="#ff7a2a" opacity=".5"/><circle r="3.400" fill="#ffe08a" opacity=".85"/>',puffG:'<circle r="9" fill="#ff9a2a" opacity=".45"/><circle r="5" fill="#fff0a8" opacity=".85"/>',
crow:crow(WING.rest),crowU:crow(WING.up),crowD:crow(WING.dn),
flame:flameP('#ff7a2a','#ffd76a','#fffbe0'),blue:glowP(12,'#3a78ff',.28)+flameP('#2f62e8','#8fc8ff','#f0fbff'),blue2:glowP(16,'#5aa0ff',.42)+flameP('#4a86ff','#bfe6ff','#fff'),
/* 日头与光芒 */sun:`${glowP(27,'#ff9a2a',.3)}<circle r="14" fill="#ff8a1a"/><circle r="12" fill="#ffb82e"/><circle r="8.500" fill="#ffe68a"/>`,rays:Array.from({length:12},(_,i)=>`<path d="M-2.200 -15.500L0 -${i%2?20:24} 2.200 -15.500z" fill="${i%2?'#ffc83a':'#ff8a2a'}" transform="rotate(${i*30})"/>`).join(''),
/* 日中的三足乌影 */wu:'<path d="M-8 -1Q-5 -3 -4 -6 -1 -8 2 -6L6 -4.500 2.500 -3.500Q7 -1 7.500 3 4 1.500 3 2.500 4 5 1 6H-2Q-6 4 -8 -1z" fill="#7a2408"/><path d="M-2 5.500l-1 4M.200 6v4.200M2 5.500l1.200 3.800" stroke="#7a2408" stroke-width="1.200"/>',
jwU:jinwu(JW.up),jwD:jinwu(JW.dn),
heart:`${glowP(13,'#ff3a1a',.4)}<path d="M0 7C-5.500 3 -7 .4 -7 -2.600 -7 -5 -5.400 -6.400 -3.600 -6.400 -1.900 -6.400 -.7 -5.300 0 -4 .7 -5.300 1.900 -6.400 3.600 -6.400 5.400 -6.400 7 -5 7 -2.600 7 .4 5.500 3 0 7z" fill="#e2281a"/><path d="M.3 -3Q3.600 .4 2.200 2.800 0 5 -2.200 2.800 -3.200 .6 .3 -3z" fill="#ffd27a"/>`,
hp:'<rect y="-3" width="1" height="6" fill="#fff"/>'};
/* ---------- 摆东西 ---------- */
const N=new Map();let NOW=0,DT=0,LAST=0;
/* 画在哪层、叫什么、哪张图、位置、转角、大小（sy 另给竖向）、深浅 */
function put(ly,key,art,x,y,r=0,s=1,o=1,sy=s){let n=N.get(key);if(!n||!n.g.isConnected){const g=document.createElementNS(NS,'g');n={g};N.set(key,n)}
 if(n.ly!==ly||!n.g.isConnected){const L=document.getElementById(ly);if(!L)return;L.appendChild(n.g);n.ly=ly}if(n.art!==art){n.g.innerHTML=ART[art];n.art=art}
 n.at=NOW;n.o=clamp(o,0,1);n.g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s.toFixed(3)} ${sy.toFixed(3)})`);n.g.setAttribute('opacity',n.o.toFixed(2))}
function sweep(){for(const [k,n] of N){if(n.at===NOW)continue;const f=(NOW-n.at)/220;if(f>=1||!n.g.isConnected||!n.o){n.g.remove();N.delete(k)}else n.g.setAttribute('opacity',(n.o*(1-f)).toFixed(2))}}
/* 一次性的碎屑：fn(i,f) 给出 [x,y,转,大小,深浅]，没有就藏起来 */
const bits=(dur,arr,fn)=>anim(dur,arr.map(h=>`<g opacity="0">${ART[h]||h}</g>`).join(''),(f,g)=>[...g.children].forEach((e,i)=>{const q=fn(i,f);if(!q){e.setAttribute('opacity',0);return}tr(e,q[0],q[1],q[2]||0,q[3]==null?1:q[3]);e.setAttribute('opacity',clamp(q[4]==null?1:q[4],0,1).toFixed(2))}));
const dots=(n,c,r=2.4)=>Array.from({length:n},(_,i)=>`<circle r="${r*(.7+i%3*.3)}" fill="${c[i%c.length]}"/>`);
/* 横坐标可以给函数：妖兽扑出去、退回来时跟着它走 */
const X=x=>typeof x==='function'?x():x,mxAt=d=>()=>V.mx+d;
/* 四下溅开 */
const splash=(x,y,n,c,R=34,dur=480)=>{const a=Array.from({length:n},(_,i)=>[i/n*TAU+rnd(-.3,.3),rnd(.55,1.1)]);bits(dur,dots(n,c),(i,f)=>[X(x)+Math.cos(a[i][0])*R*a[i][1]*E2(f),y+Math.sin(a[i][0])*R*a[i][1]*E2(f)+14*f*f,0,1-f*.5,1-f*f])};
const ringP=(x,y,c,R,dur=420,w=3)=>anim(dur,`<circle fill="none" stroke="${c}" stroke-width="${w}"/>`,(f,g)=>{const e=g.firstChild;e.setAttribute('cx',X(x));e.setAttribute('cy',y);e.setAttribute('r',(4+R*E2(f)).toFixed(1));e.setAttribute('opacity',(1-f).toFixed(2))});
const flash=(x,y,c,R,dur=260)=>anim(dur,`<circle fill="${c}"/><circle fill="#fff"/>`,(f,g)=>{[...g.children].forEach((e,i)=>{e.setAttribute('cx',X(x));e.setAttribute('cy',y);e.setAttribute('r',(R*(i?.55:1)*(.4+.6*E2(f))).toFixed(1));e.setAttribute('opacity',((i?.95:.6)*(1-f)).toFixed(2))})});
const say=(k,v,big,x=big?440:476,y=big?100:92)=>{if(v)spawnText(x,y,`${ZXN[k]} -${Math.round(v)}`,CATC[ZXN[k]],big?'big':'',gArtIc(ZXG[k]))};
/* 妖兽身上停火的地方，离脚底多远 */
const SPOT=[[-28,-80],[26,-90],[-2,-106],[36,-58],[-38,-52],[12,-48],[-14,-32],[38,-28],[-34,-16],[4,-74],[24,-10],[-6,-8]];
/* ---------- 看到的和算好的差一口气：招式飞到才换层数 ---------- */
const V={k:'',mon:null,burn:0,wait:0,fox:new Map(),peck:null,gh:null,sun:null,jw:null,heart:0,hx:200};let Q=[];
const K={hy:134,sx:152};
/* ---------- 事件 ---------- */
/* 要等这一招打到才演的 */const LATE={foxin:1,lit:1,relit:1,hit:1},HIT={},ACT={},CAST={};let MEM={};const mem=k=>MEM[k]=MEM[k]||{};
const ON={
hit:e=>{if(HIT[e.w]&&V.k)return HIT[e.w](e,mem(e.w));say(e.w,e.v);flashMon(false)},
act:e=>{if(ACT[e.w])ACT[e.w](e,mem(e.w))},
foxin:e=>{V.fox.set(e.i,{born:NOW});const x=V.mx,a=Array.from({length:10},()=>[rnd(0,TAU),rnd(24,46)]);bits(260,dots(10,['#8fe0ff','#fff','#ffb04a']),(i,f)=>[x+Math.cos(a[i][0])*a[i][1]*(1-f),MY-6+Math.sin(a[i][0])*a[i][1]*(1-f),0,1,.4+.6*f])},
fox:e=>{const o=V.fox.get(e.i)||{};V.fox.set(e.i,Object.assign(o,{bite:NOW,hit:0,v:e.v,last:!e.n,n:e.n}))},
lit:e=>{V.peck={at:NOW,out:1,n:e.n,v:e.v};V.burn=C.burn||e.n},peck:e=>{V.peck={at:NOW,n:e.n,v:e.v}},
ghost:e=>{V.gh={at:NOW,n:e.n,v:e.v};V.burn=0;V.wait=0},
relit:e=>{const s=V.sun,x0=K.sx+(s?s.w:0),y0=s?s.y:100,x1=V.mx-10;anim(420,'<path fill="none" stroke="#ff9a2a" stroke-width="7" stroke-linecap="round" opacity=".45"/><path fill="none" stroke="#fff0a8" stroke-width="2.600" stroke-linecap="round"/>',(f,g)=>{const a=clamp(f*2.2-.6,0,1),b=clamp(f*2.2,0,1),d=`M${mix(x0,x1,a).toFixed(1)} ${mix(y0,MY+6,a).toFixed(1)}L${mix(x0,x1,b).toFixed(1)} ${mix(y0,MY+6,b).toFixed(1)}`;[...g.children].forEach(p=>p.setAttribute('d',d))});V.flare=NOW+190},
sun:e=>{V.jw={at:NOW,v:e.v}},
blood:e=>{const w=ZXV.blood.hp,h=clamp(S.hp/maxHp(),0,1),a=[160+80*(h+w/2),46],b=[V.hx+3,K.hy],c=[HX+18,HY-4],at=u=>u<.6?[mix(a[0],b[0],E2(u/.6))+16*hump(u/.6),mix(a[1],b[1],u/.6)]:[mix(b[0],c[0],(u-.6)/.4),mix(b[1],c[1],(u-.6)/.4)];
 anim(520,'<path fill="none" stroke="#ff2a1a" stroke-width="8" stroke-linecap="round" opacity=".4"/><path fill="none" stroke="#ff8a6a" stroke-width="3.200" stroke-linecap="round"/>',(f,g)=>{const q=clamp(f*1.6,0,1),p=clamp(f*1.6-.6,0,1),d='M'+Array.from({length:9},(_,i)=>at(mix(p,q,i/8)).map(n=>n.toFixed(1)).join(' ')).join('L');[...g.children].forEach(e=>e.setAttribute('d',d))});
 V.beat=NOW;V.cut={at:NOW,w,h};if(e.v)spawnText(236,30,'火灵心 -'+Math.round(e.v),'#ff8a6a','',gArtIc(ZXG.blood));splash(HX+14,HY-4,12,['#ff3a1a','#ff8a5a'],28,460)}};
/* ---------- 一直在的 ---------- */
const DRAW={
fox(t,still){const L=zxC().fox,pend=i=>Q.some(e=>e.e==='foxin'&&e.i===i);L.forEach(f=>{if(!V.fox.has(f.i)&&!pend(f.i))V.fox.set(f.i,{})});const live=L.filter(f=>V.fox.has(f.i));
 for(const [i,o] of V.fox){const k=live.findIndex(f=>f.i===i),f=live[k];if(!f&&!(o.bite&&o.last)){V.fox.delete(i);continue}
  if(f){const want=t*1.15+k*TAU/live.length;if(o.a==null)o.a=want;else{const d=((want-o.a)%TAU+TAU*1.5)%TAU-Math.PI;o.a+=d*Math.min(1,DT*5)}o.s=o.s?mix(o.s,.72+.1*(f.n||0),Math.min(1,DT*6)):.72+.1*f.n}
  const s=o.s||.75,a=o.a||0,hm=[V.hx+Math.cos(a)*54,K.hy-2+Math.sin(a)*17+(still?0:Math.sin(t*3+i)*2)],fr=Math.sin(a)>-.1,fl=still?0:Math.sin(t*11+i*2)*.06;
  if(o.born!=null){const q=(NOW-o.born)/760;if(q>=1)delete o.born;else{const g=clamp((q-.3)/.7,0,1),p=arc([V.mx,MY-6],hm,46,E2(g));put('zxf','fox'+i,'fox',p[0],p[1],0,s*(q<.3?.3+q/.3*.9:1.2-.2*g),q<.3?q/.3:1);trail('fox'+i,'puff',r=>g-r*.07>0?arc([V.mx,MY-6],hm,46,E2(g-r*.07)):null,s);continue}}
  if(o.bite){const q=(NOW-o.bite)/(o.last?460:860),h=o.last?.8:.42,to=[V.mx-16,MY-8+(i%3-1)*12];if(!o.hit&&q>=h){o.hit=1;say('fox',o.v);flash(mxAt(-8),to[1],'#8fe0ff',17);splash(mxAt(-8),to[1],o.last?16:8,['#8fe0ff','#fff','#58bdf2'],o.last?46:28);flashMon(false)}
   if(q>=1||o.last&&q>=h){delete o.bite;if(o.last){V.fox.delete(i);continue}}
   else{const go=q<h?Math.pow(q/h,1.7):q<h+.1?1:1-E2((q-h-.1)/(.9-h)),P=g=>arc(hm,to,q<h?34:-10,clamp(g,0,1)),p=P(go),bk=q>h+.1;put('zxf','fox'+i,'fox',p[0],p[1],q<h?14*go:bk?-10*go:0,s*(1+.45*hump((q-h+.16)/.32)));trail('fox'+i,'puff',r=>P(go-(bk?-1:1)*r*.09),s,q>h&&!bk?0:1);continue}}
  put(fr?'zxf':'zxb','fox'+i,'fox',hm[0],hm[1],Math.cos(a)*5,s*(fr?1:.86),fr?1:.8,s*(fr?1:.86)*(1+fl))}},
crow(t,still){const p=V.peck,n=p?Math.max(p.n,V.burn):V.burn,q=p?(NOW-p.at)/760:1;if(p&&!p.hit&&q>=.5){p.hit=1;say('crow',p.v);flash(mxAt(0),MY,'#ff9a3a',22);splash(mxAt(0),MY,14,['#ff7a2a','#ffd76a','#fff2c0'],40);flashMon(false)}if(p&&q>=1)V.peck=null;
 for(let i=0;i<Math.min(n,SPOT.length);i++){const [x,y]=SPOT[i],h=[V.mx+x,176+y],fx=x<0?1:-1;put('zxf','cf'+i,'flame',h[0],h[1]+8,0,.62,.9,.62*(still?1:1+.16*Math.sin(t*10+i*1.7)));
  const g=p?clamp((q-i*.02)/(1-.02*n),0,1):1;if(g<1){const top=[h[0]+(x||8)*1.1,h[1]-34],mid=[V.mx+x*.18,MY+(i%3-1)*8],from=p.out?[V.mx+x*.3,168]:h,pt=u=>u<.28?arc(from,top,6,E2(u/.28)):u<.5?arc(top,mid,-4,Math.pow((u-.28)/.22,1.6)):arc(mid,h,16,E2((u-.5)/.5)),b=pt(g),dv=g>.28&&g<.5;put('zxf','cr'+i,dv?'crowU':Math.floor(NOW/75+i)%2?'crowU':'crowD',b[0],b[1],dv?-fx*34:0,.95*fx,1,.95);trail('cr'+i,'puffR',r=>g-r*.035>0?pt(g-r*.035):null,.6,dv?1:.5)}
  else put('zxf','cr'+i,!still&&(t*1.3+i*.77)%4<.22?'crowU':'crow',h[0],h[1]+(still?0:Math.sin(t*2.6+i*1.3)*1.2),0,.86*fx,1,.86)}},
blood(t,still){const e=ordOn()[C.oi%Math.max(1,ordOn().length)],sp=e&&SPLM[e.id],lo=sp&&zxFire(sp)&&S.mp<spPay(sp)*fastMp()*tsCost('fa',sp),on=zxHeart()&&lo?1:zxC().cd>0?.12:.34;V.heart=mix(V.heart,on,Math.min(1,DT*4));const b=V.beat?Math.max(0,1-(NOW-V.beat)/420):0,h=V.heart,p=still?0:Math.sin(t*(on===1?9:3))*.08*h;put('zxf','heart','heart',V.hx+3,K.hy,0,.42+.34*h+p+b*.6,.35+.65*Math.max(h,b));
 if(V.cut){const q=(NOW-V.cut.at)/620;if(q>=1)V.cut=null;else if(q<.25||q>.4&&q<.6||q>.72)put('zxh','cut','hp',160+80*V.cut.h,43,0,80*V.cut.w,1-q*.6,1.25)}},
ghost(t,still){const g=V.gh;if(g){const q=(NOW-g.at)/240;if(q>=1){const R=26+g.n*5,x=mxAt(0),y=142;flash(x,y,'#4a86ff',R*1.15,380);ringP(x,y,'#8fc8ff',R*1.5,520,4);ringP(x,y,'#fff',R,380,2.500);splash(x,y,10+g.n*2,['#4a86ff','#bfe6ff','#fff'],R*1.35,620);const m=g.n;bits(620,Array.from({length:m},()=>ART.blue2),(i,f)=>{const a=(i+.5)/m*Math.PI;return [V.mx-Math.cos(a)*R*1.1*E2(f),y-Math.sin(a)*R*.9*E2(f)+10*f*f,0,1.25*(1-f*.5),1-f*f]});say('ghost',g.v,1);flashMon(false);V.gh=null}
  else for(let i=0;i<g.n;i++){const a=(i/g.n)*TAU+t*.5+q*2.4,r=1-E2(q);put('zxf','gf'+i,'blue2',V.mx+Math.cos(a)*56*r,mix(162,146,q)+Math.sin(a)*13*r,0,.9+.35*q)}return}
 const n=V.burn,full=n>=ZXV.ghost.n;for(let i=0;i<n;i++){const a=(i/n)*TAU+t*(full?1.1:.5),c=Math.sin(a),k=still?1:1+.14*Math.sin(t*9+i*1.9);put(c>0?'zxf':'zxm','gf'+i,full?'blue2':'blue',V.mx+Math.cos(a)*56,162+c*13-(full&&!still?2+2*Math.sin(t*5+i):0),0,(full?.98:.8)*(1+.14*c),c>0?1:.85,(full?.98:.8)*(1+.14*c)*k)}},
sun(t,still){const z=zxC().sun,v=ZXV.sun,tg={y:z?168-z/v.n*84:182,s:z?.6+z/v.n*.65:.4,o:z?.5+z/v.n*.5:0},s=V.sun=V.sun||{...tg,w:0};for(const k of ['y','s','o'])s[k]=mix(s[k],tg[k],still?1:Math.min(1,DT*4.500));s.w=mix(s.w,(V.hx-200)*.3,Math.min(1,DT*4));const full=z>=v.n,x=K.sx+s.w,j=V.jw;
 if(s.o>.02){put('zxb','rays','rays',x,s.y,still?0:t*22,s.s*(full?1.1+.05*Math.sin(t*4):.95),s.o*.9);put('zxb','sun','sun',x,s.y,0,s.s,s.o);if(full&&!j)put('zxb','wu','wu',x,s.y,0,s.s*(1.05+(still?0:.05*Math.sin(t*3))),clamp((zxC().st||0)*2,0,1)*.92)}
 const n=V.burn,fl=V.flare&&NOW>V.flare?Math.max(0,1-(NOW-V.flare)/420):0;for(let i=0;i<Math.min(n,SPOT.length);i++){const [a,b]=SPOT[i];put('zxf','cf'+i,'flame',V.mx+a,176+b+6,0,.72+fl*.55,.92,(.72+fl*.55)*(still?1:1+.16*Math.sin(t*10+i*1.7)))}
 if(j){const q=(NOW-j.at)/1150,h=[x,s.y],top=[x+90,34],to=[V.mx-6,MY-12],P=u=>u<.24?arc(h,top,10,E2(u/.24)):u<.46?arc(top,to,-14,Math.pow((u-.24)/.22,1.7)):u<.54?to:arc(to,h,58,E2((u-.54)/.46));
  if(!j.hit&&q>=.46){j.hit=1;say('sun',j.v,1);flash(mxAt(0),to[1]+8,'#ffb02a',40,360);ringP(mxAt(0),to[1]+8,'#ffe08a',52,480,4);splash(mxAt(0),to[1]+8,24,['#ffd23a','#ff8a2a','#fff6c8'],64,640);flashMon(false)}
  if(q>=1)V.jw=null;else{const b=P(q),dv=q>.24&&q<.46,bk=q>.54,k=q<.24?.45+q/.24*.75:bk?mix(1.2,.45,(q-.54)/.46):1.2;put('zxf','jw',dv?'jwU':Math.floor(NOW/95)%2?'jwU':'jwD',b[0],b[1],dv?30:bk?8:-12,k*(bk?-1:1),1,k);trail('jw','puffG',r=>q-r*.022>0?P(q-r*.022):null,k*.9,dv||bk?1:.6)}}}};
/* 拖尾：往回退几步各留一团 */
function trail(key,art,pt,s,o=1){for(let r=1;r<=8;r++){const p=pt(r*.62);if(p&&o)put('zxf',key+'t'+r,art,p[0],p[1],0,s*(1.05-r*.095),o*(.7-r*.075))}}
/* ---------- 公用：飞出去的、炸开的、慢一拍的数、人影 ---------- */
const SH=[];let SN=0;const at2=p=>typeof p==='function'?p():p,E3=u=>u*u*(1.6-.6*u);
/* 从 from 飞到 to（可以给函数，跟着人或妖兽走）：art 图，dur 多久，delay 等多久再走（hold 等的时候先摆着），h 拱多高，rot 转角（不给就顺着飞的方向，turn 另外打转），s 大小，tr 拖尾用哪张图，hit 到了做什么 */
const shoot=o=>SH.push({at:NOW,id:'s'+SN++,dur:260,h:0,s:1,o:1,delay:0,ly:'zxf',ease:E3,...o});
function shots(){for(let i=SH.length-1;i>=0;i--){const o=SH[i],q=(NOW-o.at-o.delay)/o.dur;if(q<0&&!o.hold)continue;if(q>=1){SH.splice(i,1);if(o.hit)o.hit();continue}
 const A=at2(o.from),B=at2(o.to),P=u=>arc(A,B,o.h,clamp(u,0,1)),u=o.ease(Math.max(0,q)),p=P(u),b=P(u-.03),c=P(u+.03),v=k=>typeof o[k]==='function'?o[k](Math.max(0,q)):o[k],s=v('s'),r=o.rot!=null?v('rot'):Math.atan2(c[1]-b[1],c[0]-b[0])*180/Math.PI;
 put(o.ly,o.id,o.art,p[0],p[1],r+(o.turn||0)*Math.max(0,q),s*(o.fx||1),v('o'),s);if(o.tr&&q>0)trail(o.id,o.tr,g=>u-g*.055>0?P(u-g*.055):null,s*(o.trs||1),.9)}}
/* 打到了：飘字、一闪、溅开，R 是多大 */
const boom=(k,v,{x=mxAt(0),y=MY,c,R=30,n=10,big=0,ring=0}={})=>{say(k,v,big);flash(x,y,c[0],R*.75,280);splash(x,y,n,c,R*1.3,520);if(ring)ringP(x,y,c[1]||c[0],R*1.7,480,3.500);flashMon(false)};
/* 数变了，等这一招打到再变：m 记事本里的 key */
const lag=(m,key,v)=>{const w='_'+key;if(m[key]==null)m[key]=v;if(m[key]!==v){if(!m[w])m[w]=NOW;if(NOW>=(C.land||0)||NOW-m[w]>700){m[key]=v;m[w]=0}}else m[w]=0;return m[key]};
/* 慢慢靠过去 */
const ease=(m,key,v,k=6)=>m[key]=m[key]==null?v:mix(m[key],v,Math.min(1,DT*k));
/* 把人的样子染成一个颜色的影子：dye(人的图, [暗, 中, 亮]) */
const dye=(h,c)=>h.replace(/(fill|stroke)(="|:)\s*(#[0-9a-fA-F]{3,8}|url\([^)]*\)|[a-z]+)/g,(a,k,q,v)=>{if(v==='none'||v==='currentColor'&&k==='stroke')return a;let l=.5;if(v[0]==='#'){const x=v.length<6?[1,2,3].map(i=>parseInt(v[i]+v[i],16)):[1,3,5].map(i=>parseInt(v.slice(i,i+2),16));l=(x[0]*.3+x[1]*.59+x[2]*.11)/255}return k+q+c[l<.3?0:l<.66?1:2]}).replace(/ id="[^"]*"/g,'');
/* 穿着现在这一身的影子，换了衣裳重画 */
const shade=(m,name,c)=>{const key=JSON.stringify(S.eq);if(m.eq!==key){m.eq=key;ART[name]=dye(hero('arm',false,true)+weaponArm(look()),c)}return name};
/* ---------- 每帧 ---------- */
function zxFrame(now,t,still,hx,mx){const ks=zxWorn().filter(k=>DRAW[k]),k=ks.join();NOW=now;DT=Math.min(.1,(now-LAST)/1000);LAST=now;V.mx=mx;V.hx=mix(V.hx,200+hx,still?1:Math.min(1,DT*9));V.rx=200+hx;
 if(k!==V.k){Q=[];SH.length=0;MEM={};Object.assign(V,{k,burn:C.burn||0,peck:null,gh:null,sun:null,jw:null,cut:null,heart:0});V.fox.clear()}
 if(k&&fxFight()){if(V.mon!==C.mon){V.mon=C.mon;V.burn=C.burn||0;V.wait=0}
  if(V.burn!==(C.burn||0)){if(!V.wait)V.wait=now;if(now>=(C.land||0)||now-V.wait>700){V.burn=C.burn||0;V.wait=0}}else V.wait=0}
 else V.burn=0;
 Q=Q.filter(e=>{if((LATE[e.e]||e.late)&&now<(C.land||0)&&now-e.at<700)return true;ON[e.e](e);return false});for(const x of ks)DRAW[x](t,still,mem(x));
 shots();sweep()}
const zxEvent=(e,now)=>{if(ON[e.e]&&(V.k||e.e==='hit'))Q.push(Object.assign(e,{at:now}))};
/* 放出一招（stage.js 演招式时叫） */
const zxSpell=(id,miss,now)=>{const sp=SPLM[id];if(!sp||miss||!V.k)return;for(const k of zxWorn())if(CAST[k]&&zxMine(k,sp))CAST[k](sp,mem(k),Math.max(0,(C.land||0)-now))};
return {TAU,E2,E3,hump,mix,arc,glowP,flameP,ART,put,trail,bits,dots,X,mxAt,splash,ringP,flash,say,SPOT,V,K,DRAW,HIT,ACT,CAST,shoot,boom,lag,ease,dye,shade,now:()=>NOW,zxFrame,zxEvent,zxSpell}})();
const {zxFrame,zxEvent,zxSpell}=ZXA;
