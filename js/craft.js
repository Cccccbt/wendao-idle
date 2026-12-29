/* ---- 百艺场景：采集、灵田、炼丹、炼器、制符、傀儡 ----
   画面跟着进度 p 走，看一遍就知道在做什么：炼丹是投料、合盖、扇火、开炉出丹；炼器是锻打、淬火、出器；铸锭是熔矿、倒模、脱模。
   人物规矩同 stage.js：手臂垂着，只转手腕（setHold）；人的轻重用身子前后俯仰来表现 */
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const arc=(x0,y0,x1,y1,h,f)=>[x0+(x1-x0)*f,y0+(y1-y0)*f-h*4*f*(1-f)];
const rf=(a,b)=>a+Math.random()*(b-a);
const mixC=(a,b,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-f)+parseInt(b.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('');
const bareIc=h=>h.replace(/^<svg[^>]*>|<\/svg>$/g,'');
/* 物品图标画进场景，中心在原点，边长 s */
const itemIn=(id,s)=>{const it=ITEMS[id];return it?`<g transform="translate(${-s/2} ${-s/2}) scale(${(s/24).toFixed(3)})">${bareIc(icon(it.ic,it.c))}</g>`:''};
const gearIn=(b,s)=>{const a=gearArt(b,GEAR[b].wt);return a?`<g transform="translate(${-s/2} ${-s/2}) scale(${(s/32).toFixed(3)})" stroke="#0009" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round">${a}</g>`:`<g transform="translate(${-s/2} ${-s/2}) scale(${(s/24).toFixed(3)})">${bareIc(icon(GEAR[b].slot==='weapon'?'sword':'robe',GEAR[b].c))}</g>`};
const rays=(id,c)=>`<g id="${id}" opacity="0"><circle r="34" fill="url(#crgl)"/>${[0,60,120,180,240,300].map((a,i)=>`<path d="M-1.3 -15L0 -${i%2?27:35}L1.3 -15z" fill="${c}" opacity=".75" transform="rotate(${a})"/>`).join('')}</g>`;
/* 软边的烟、汽、光晕共用的渐变 */
const softDefs=c=>`<defs>${[['crpw','#fff',.9],['crpk','#1c1c22',.95],['crpd','#c8a880',.8],['crgl',c,.75]].map(([i,k,o])=>`<radialGradient id="${i}"><stop offset="0" stop-color="${k}" stop-opacity="${o}"/><stop offset=".55" stop-color="${k}" stop-opacity="${(o*.55).toFixed(2)}"/><stop offset="1" stop-color="${k}" stop-opacity="0"/></radialGradient>`).join('')}<linearGradient id="crbm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>`;
/* 循环冒的烟汽、火星：固定几个，按时间算位置，不增删节点 */
const pool=(id,n,mk)=>Array.from({length:n},(_,i)=>mk(id+i,i)).join('');
const puffs=(id,n,c)=>pool(id,n,k=>`<circle id="${k}" r="7.5" fill="${c}" opacity="0"/>`);
function puffRun(id,n,x,y,t,amt,rise=44,wide=12,sp=.55){for(let i=0;i<n;i++){const f=(t*sp+i/n)%1;setA(id+i,'transform',`translate(${(x+Math.sin(i*2.4+f*3)*wide*(.4+f)).toFixed(1)} ${(y-f*rise).toFixed(1)}) scale(${(.5+f*1.5).toFixed(2)})`);setA(id+i,'opacity',(amt*Math.sin(Math.PI*Math.min(1,f*1.05))*.75).toFixed(2))}}
/* 一簇火：每条火舌各晃各的，k 是火势 */
const TONG=[[-19,.62],[-10,.86],[0,1],[10,.88],[19,.6]];
const fireSvg=(id,c)=>`<g id="${id}">${TONG.map(([x],i)=>`<path id="${id}a${i}" d="M-8 0C-9 -9 -3 -13 -2 -26 5 -19 9 -10 8 0z" fill="${c[0]}"/>`).join('')}${TONG.slice(1,4).map(([x],i)=>`<path id="${id}b${i}" d="M-5 0C-6 -6 -1 -9 -1 -17 4 -12 6 -6 5 0z" fill="${c[1]}"/>`).join('')}</g>`;
function fireRun(id,x,y,k,t){TONG.forEach(([dx,h],i)=>{const w=Math.sin(t*9+i*1.9)*.13+Math.sin(t*14+i*3.1)*.08;setA(id+'a'+i,'transform',`translate(${x+dx} ${y}) skewX(${(Math.sin(t*5+i)*7).toFixed(1)}) scale(${(.8+k*.3).toFixed(2)} ${(h*k*(1+w)).toFixed(3)})`)});for(let i=0;i<3;i++)setA(id+'b'+i,'transform',`translate(${x+(i-1)*10} ${y}) scale(${(.8+k*.25).toFixed(2)} ${((i===1?1:.78)*k*(1+Math.sin(t*11+i*2.3)*.16)).toFixed(3)})`)}
/* 四溅的火星：带拖尾，受重力落下 */
function sparks(x,y,c,n=9){const o=Array.from({length:n},()=>[rf(-1,1)*95,-rf(45,135),rf(4,9)]);anim(430,o.map(()=>`<path stroke="${c}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`).join(''),(f,g)=>{const s=f*.43;o.forEach(([vx,vy,l],i)=>{const X=x+vx*s,Y=y+vy*s+190*s*s,uy=vy+380*s,m=Math.hypot(vx,uy)||1,e=g.children[i];e.setAttribute('d',`M${X.toFixed(1)} ${Y.toFixed(1)}l${(-vx/m*l).toFixed(1)} ${(-uy/m*l).toFixed(1)}`);e.setAttribute('opacity',(1-f*f).toFixed(2))})})}
/* 炸炉、开盖时喷出的一团烟 */
function smoke(x,y,c,n=9,sz=1){const o=Array.from({length:n},(_,i)=>[rf(-1,1)*34*sz,-rf(18,58)*sz,rf(8,15)*sz]);anim(900,o.map(q=>`<circle r="${q[2].toFixed(1)}" fill="${c}"/>`).join(''),(f,g)=>{const e=1-(1-f)*(1-f);o.forEach(([dx,dy],i)=>{g.children[i].setAttribute('transform',`translate(${(x+dx*e).toFixed(1)} ${(y+dy*e).toFixed(1)}) scale(${(.6+e).toFixed(2)})`)});g.setAttribute('opacity',((1-f)*.7).toFixed(2))})}
/* 一轮里敲 n 下，at 是一下当中落锤的时刻；返回 [这一下的相位, 已经敲了几下] */
/* 进度和计时偶尔会回退一两毫秒，退了两成以上才算新的一轮 */
let crHit=-1,crP=0;
function beats(p,n,at,fn){if(p<crP-.2)crHit=-1;crP=p;const k=Math.min(n-1,Math.floor(p*n)),ph=p*n-k,done=k+(ph>=at?1:0);if(done-1>crHit){crHit=done-1;fn(crHit)}return[ph,done]}
/* 动作越快，一轮里敲得越少，免得看成抖动 */
const hitsOf=a=>{const d=a?dur(a):3;return d<1.1?1:d<2?2:3};

/* ==== 百艺跟着主修和装备走 ====
   主修（fmPath，和兵器成形用同一个判法：出招顺序里排得最多的那一路）定用什么方式干活；装备定手里拿什么：
   兵器和主修同路，飞出去的、拿在手里的就是它本身；不同路时，术法从手里那件兵器上发出去，剑、轮、珠改用剑气、金光、水球，拳掌腿把兵器背着空手来。
   只改画面，不加数值。CRC：各路气劲的颜色 [主, 亮, 白] */
const CRC={火:['#ff6a2a','#ffc24a','#fff3c0'],水:['#58a6f0','#a8dcff','#ffffff'],木:['#4fae5a','#a8e27c','#f2ffdc'],土:['#b8864e','#e8c78e','#fff3d6'],金:['#e6b432','#ffe68a','#fffbe0'],拳:['#e0854a','#ffc890','#fff0dc'],掌:['#dca04c','#ffdf9c','#fff7de'],腿:['#3fb0a8','#a0ecdc','#f2fffb'],剑:['#86aed6','#dcecfa','#ffffff']};
const wake3=(c,x=-18,k=1)=>`<path d="M${x} -10h${-20*k}M${x-3} 0h${-28*k}M${x} 10h${-18*k}" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".75"/>`;
const palmQ=(a,b,w)=>`<path d="M-7 -4V-17M-2.4 -5V-21M2.4 -5V-20.4M7 -4V-16.4M-7.6 5L-13 -3" stroke="${a}" stroke-width="4.4" stroke-linecap="round" fill="none"/><path d="M-9.4 -5H9.4V3Q8.6 11 0 11T-9.4 3z" fill="${a}"/><path d="M-5 0Q0 -3 5 0M-4 4.6Q0 2.6 4.6 4.4" stroke="${b}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M-2.4 -12v-8M2.4 -12v-7.400" stroke="${w}" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>`;
const rockQ=`<path d="M-17 -5L-9 -16 6 -17 17 -7 15 8 5 16 -10 14 -18 5z" fill="#8a6a44"/><path d="M-17 -5L-9 -16 6 -17 17 -7 4 -4 -6 -7z" fill="#c8a06a"/><path d="M4 -4L6 15M-6 -7L-10 5" stroke="#5a3c1e" stroke-width="1.6" fill="none"/>`;
/* 朝右飞的气劲，中心在原点 */
const PROJ={火:`<path d="M-16 -25Q26 -18 20 0 26 18 -16 25 6 12 4 0 6 -12 -16 -25z" fill="${CRC.火[0]}"/><path d="M-6 -17Q19 -11 15 0 19 11 -6 17 9 8 8 0 9 -8 -6 -17z" fill="${CRC.火[1]}"/><path d="M-20 -14l-13 -3M-6 -5l-22 -1M-6 6l-20 3M-18 15l-12 5" stroke="${CRC.火[0]}" stroke-width="3" stroke-linecap="round"/>`,
水:`<path d="M-14 -26Q26 -20 21 0 26 20 -14 26 9 12 6 0 9 -12 -14 -26z" fill="${CRC.水[0]}"/><path d="M-3 -17Q20 -11 16 0 20 11 -3 17 11 8 10 0 11 -8 -3 -17z" fill="${CRC.水[2]}" opacity=".85"/>${[[-20,-15,3],[-28,-2,4],[-22,12,3],[-36,8,2.2]].map(([x,y,k])=>`<circle cx="${x}" cy="${y}" r="${k}" fill="${CRC.水[1]}"/>`).join('')}`,
木:`<path d="M-40 6Q-26 -10 -12 2T18 -2" stroke="${CRC.木[0]}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-40 -6Q-26 10 -12 -2T18 2" stroke="#2f7a44" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M10 -8L34 0 10 8 15 0z" fill="${CRC.木[1]}"/>${[[-28,-6,-50],[-14,6,120],[-2,-5,-40]].map(([x,y,a])=>`<path d="M0 0Q3 -8 12 -8 11 1 0 0z" fill="${CRC.木[1]}" transform="translate(${x} ${y}) rotate(${a+40})"/>`).join('')}`,
土:`${wake3(CRC.土[1],-20)}<g transform="rotate(12)">${rockQ}</g>`,
拳:`<path d="M-15 -9H-40M-16 0H-48M-15 9H-38" stroke="${CRC.拳[1]}" stroke-width="3" stroke-linecap="round" opacity=".7"/><g transform="scale(1.8)" opacity=".94"><path d="M-11 -5.5Q-6 -9 1 -8.6 6 -9.6 7.6 -6.6 10.4 -6 9.8 -3.2 11.8 -1.6 10 .8 11 3.4 8.6 4.8 8 8 3.4 8 -5 8.6 -11 5.5 -8.4 0 -11 -5.5z" fill="${CRC.拳[0]}"/><path d="M3.6 -5.4Q6 -6.4 7.6 -5.4M4.6 -2.2Q7 -3.2 9 -2.2M4.8 1.4Q7 .4 9.2 1.4" stroke="#8a4420" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M-6 -6Q-2 -7.6 2 -7" stroke="${CRC.拳[2]}" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M-4 2.2Q-1 -1 3 .2 6.4 1.6 4.6 4 1 5.8 -4 5z" fill="${CRC.拳[1]}"/></g>`,
掌:`${wake3(CRC.掌[1],-16)}<g transform="translate(0 5) scale(1.35)" opacity=".94">${palmQ(...CRC.掌)}</g>`,
腿:`${wake3(CRC.腿[1],-10,.8)}<path d="M-20 -22Q20 -24 24 4 25 16 14 22 16 0 -20 -22z" fill="${CRC.腿[0]}"/><path d="M-8 -18Q17 -15 20 6 20 12 16 15 15 -4 -8 -18z" fill="${CRC.腿[2]}" opacity=".85"/>`};
/* 从上往下砸的气劲，底端在原点下方约 20 */
const DROP={火:`<path d="M-15 4Q-20 -20 -8 -44 -6 -30 0 -52 6 -32 12 -42 20 -18 15 4z" fill="${CRC.火[0]}" opacity=".85"/><circle cy="4" r="16" fill="${CRC.火[0]}"/><circle cy="6" r="11" fill="${CRC.火[1]}"/><circle cy="8" r="5.5" fill="${CRC.火[2]}"/>`,
水:`<path d="M-14 -34L0 -42 14 -34 9 -4 0 22 -9 -4z" fill="${CRC.水[0]}"/><path d="M-14 -34L0 -42V22L-9 -4z" fill="${CRC.水[1]}"/><path d="M0 -42V22M-14 -34L0 -28 14 -34" stroke="#fff" stroke-width="1.4" fill="none" opacity=".8"/>`,
木:`<path d="M-12 -44H12L9 -4 0 22 -9 -4z" fill="#8a5a32"/><path d="M-12 -44H-3L-1 18 -9 -4z" fill="#b07a48"/><ellipse cy="-44" rx="12" ry="4" fill="#e2b77c"/><path d="M-12 -34Q0 -26 12 -34M-10 -16Q0 -8 10 -16" stroke="${CRC.木[0]}" stroke-width="3.4" fill="none"/><path d="M10 -34q10 -8 16 -2 -7 7 -16 2zM-9 -16q-10 -8 -16 -2 7 7 16 2z" fill="${CRC.木[1]}"/>`,
土:`<g transform="translate(0 -4) scale(1.35)">${rockQ}</g>`,
拳:`<g transform="rotate(90)">${`<path d="M-15 -9H-40M-16 0H-48M-15 9H-38" stroke="${CRC.拳[1]}" stroke-width="3" stroke-linecap="round" opacity=".7"/><g transform="scale(1.8)" opacity=".94"><path d="M-11 -5.5Q-6 -9 1 -8.6 6 -9.6 7.6 -6.6 10.4 -6 9.8 -3.2 11.8 -1.6 10 .8 11 3.4 8.6 4.8 8 8 3.4 8 -5 8.6 -11 5.5 -8.4 0 -11 -5.5z" fill="${CRC.拳[0]}"/><path d="M3.6 -5.4Q6 -6.4 7.6 -5.4M4.6 -2.2Q7 -3.2 9 -2.2M4.8 1.4Q7 .4 9.2 1.4" stroke="#8a4420" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M-6 -6Q-2 -7.6 2 -7" stroke="${CRC.拳[2]}" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M-4 2.2Q-1 -1 3 .2 6.4 1.6 4.6 4 1 5.8 -4 5z" fill="${CRC.拳[1]}"/></g>`}</g>`,
掌:`<g transform="translate(0 2) rotate(90) scale(1.25 1.7)" opacity=".94"><g transform="scale(.8 1)">${palmQ(...CRC.掌)}</g></g><path d="M-14 -20v-16M0 -22v-24M14 -20v-16" stroke="${CRC.掌[1]}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,
腿:`<g opacity=".92"><path d="M-9 -46Q2 -50 11 -46L8 -14Q9 -5 20 1 30 5 31 0 35 9 28 15H-12Q-15 6 -10 -8z" fill="${CRC.腿[0]}"/><path d="M-9 -46Q2 -50 11 -46L10.4 -38Q1 -42 -9.4 -38z" fill="#e8c65a"/><path d="M-9.4 -36Q-3 -20 -6 0L-12 14Q-15 6 -10 -8z" fill="#fff" opacity=".25"/><path d="M-12 15H28L27 20H-12z" fill="#f4ecd8"/><path d="M8 -14Q2 -8 -4 -9M12 -5Q6 1 0 0" stroke="${CRC.腿[1]}" stroke-width="2" fill="none" stroke-linecap="round"/></g><path d="M-22 -8v-22M38 -8v-18" stroke="${CRC.腿[1]}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`};
/* 随身的一套：P 主修，own 兵器同路，C 三色，c 法宝或气的颜色，body 拳掌腿，held 兵器拿在手里（术法从它上面发出去）
   away=法宝离手（剑、轮、珠、印飞出去），手上掐诀 */
function kitOf(away){const L=look(),P=fmPath(),h=L.wkey?HOLD[L.wt]:'',own=!!L.wkey&&L.wt===P,C=CRC[P],body=P==='拳'||P==='掌'||P==='腿',fly=P==='剑'||P==='金'||!!away&&(P==='水'||P==='土'),held=!body&&!fly&&!!h&&h!=='leg';
const c=own?hex3(L.wc):P==='剑'?'#9fd4ff':C[0];
return{L,P,own,C,c,body,fly,held,rest:body?54:held?-46:-24,arm:body?h==='hand'?hero('arm')+weaponArm(L):hero('tool')+toolArm(L,'',54):held?hero('arm')+weaponArm(L):(own&&fly?hero('arm'):hero('tool'))+jueArm(c)}}
/* 手跟着使劲：d 是往前往下压的角度。拳掌腿的手本来垂着，使劲时往前送 */
const kitHold=(K,d)=>setHold(K.body?54-clamp(d*4,-12,44):K.rest+d*2.4);
/* 离手的法宝：中心在原点，剑尖朝右。不是自己的兵器时是一道剑气、一轮金光、一团水、一块石 */
function flyArt(kit,s=1){const {L,P,c}=kit,k=(1.55+L.wtier*.07)*s;
if(!kit.own)return P==='剑'?`<g transform="scale(${s})" opacity=".88"><path d="M-30 0Q-6 -10 34 0 -6 10 -30 0z" fill="${c}" opacity=".45"/><path d="M-22 0Q-2 -5 32 0 -2 5 -22 0z" fill="#f4fbff"/><path d="M-38 -4h14M-42 3h16" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/></g>`:P==='金'?`<g transform="scale(${s})"><circle r="16" fill="${c}" opacity=".3"/>${[0,60,120,180,240,300].map(a=>`<path d="M-5 -13Q3 -22 11 -19 6 -14 6 -11z" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="12" fill="none" stroke="#fff6d0" stroke-width="3"/></g>`:P==='土'?`<g transform="scale(${s})">${rockQ}</g>`:`<g transform="scale(${s})"><circle r="17" fill="${c}" opacity=".3"/><circle r="12.5" fill="${c}"/><path d="M-9 2Q-4 -3 0 1T9 0Q8 9 0 10T-9 2z" fill="#3a7fd0"/><circle cx="-4" cy="-5" r="3.2" fill="#fff" opacity=".85"/></g>`;
return P==='剑'?`<path d="M${(-20*k).toFixed(1)} 0H${(13*k).toFixed(1)}" stroke="${c}" stroke-width="${12*s}" stroke-linecap="round" opacity=".25"/><g transform="rotate(90) scale(${k.toFixed(2)}) translate(-16 -16)">${heldArt(L)}</g>`:`<circle r="${(15*k*.72).toFixed(1)}" fill="${c}" opacity=".25"/><g transform="scale(${(k*.72).toFixed(2)}) translate(-16 -16)">${heldArt(L)}</g>`}
/* 砸下来的那件：自己的剑、轮、印，或一道气劲。底端都在原点下方约 20 */
const dropArt=K=>K.P==='剑'?`<g transform="translate(0 -12) rotate(90)">${flyArt(K,1.05)}</g>`:K.P==='金'||K.P==='土'&&K.own?`<g transform="translate(0 -4)"><g${K.P==='金'?' id="crspn"':''}>${flyArt(K,1.35)}</g></g>`:DROP[K.P];

/* ==== 炼丹 ==== */
const CAX=378,CAY=112;/* 丹炉的位置、炉口高度 */
let crA=null;
const FAN='<path d="M-5 0H13" stroke="#8a5a34" stroke-width="3" stroke-linecap="round"/><path d="M11 0C12 -13 24 -15 33 -7 36 -3 36 3 33 7 24 15 12 13 11 0z" fill="#e0c07a"/><path d="M12 0H34M13 -2L30 -8M13 2L30 8" stroke="#a88440" stroke-width="1.1" fill="none"/>';
/* 各路怎么催火：扇送火风（木修送枝叶添柴）、珠和轮绕炉、印镇在炉盖上、剑送剑气挑炉盖、拳掌腿隔空打炉腹 */
const AK={火:'fan',木:'fan',水:'orb',金:'orb',土:'seal',剑:'sword',拳:'fist',掌:'fist',腿:'fist'};
function alchSvg(){const a=actOf('alch'),fc=ALCHF(a?a.lv:1),o=a&&a.out?Object.keys(a.out)[0]:'',pc=o?ITEMS[o].c:'#ffd23a',ins=a&&a.in?Object.keys(a.in).filter(i=>ITEMS[i]).slice(0,4):[],np=o?clamp(a.out[o]|0,1,5):1;
const kit=kitOf(1),P=kit.P,L=kit.L,C=kit.C,wc=kit.c,K=AK[P];crA={no:0,lp:0,ins:ins.length,np,pc,fc,K,P,kit};
const orbR=d=>`<path d="M${CAX-60} 142A60 15 0 0 ${d} ${CAX+60} 142" stroke="${C[1]}" stroke-width="3.4" fill="none" stroke-linecap="round" class="crrb" opacity="0"/>`,orbG=id=>`<g id="${id}" opacity="0">${flyArt(kit,.8)}</g>`;
return `${scenery()}${softDefs(pc)}<defs><radialGradient id="crlt"><stop offset="0" stop-color="${fc[0]}" stop-opacity=".75"/><stop offset="1" stop-color="${fc[0]}" stop-opacity="0"/></radialGradient><linearGradient id="crb"><stop offset="0" stop-color="#8a6630"/><stop offset=".35" stop-color="#d0a558"/><stop offset="1" stop-color="#7a5626"/></linearGradient></defs>
<ellipse id="crfl" cx="${CAX}" cy="178" rx="84" ry="13" fill="url(#crlt)"/><g id="crback" opacity="0"><path d="M${CAX-20} ${CAY}L${CAX-40} 14H${CAX+40}L${CAX+20} ${CAY}z" fill="url(#crbm)"/></g>
<g id="hero" transform="translate(${K==='fist'?300:290} 176)">${P==='火'&&!L.wkey?hero('tool')+toolArm(L,FAN,-30):kit.arm}</g>
${K==='orb'?orbR(1)+orbG('crob'):''}<g fill="none" stroke="${K==='fan'?C[1]:'#fff'}" stroke-width="${K==='fan'?2.6:1.8}" stroke-linecap="round"><path id="crw0" opacity="0"/><path id="crw1" opacity="0"/></g>
${fireSvg('crf',fc)}${K==='sword'?`<path id="crqi" stroke="${mixC(wc,'#ffffff',.4)}" stroke-width="3.4" stroke-linecap="round" fill="none" opacity="0"/>`:''}
<g id="crpot"><g transform="translate(${CAX} 176)"><path d="M-29 -24C-33 -12 -36 -6 -38 0h8c1 -8 5 -14 10 -20zM29 -24C33 -12 36 -6 38 0h-8c-1 -8 -5 -14 -10 -20z" fill="#7a5626"/><path d="M-27 -60C-46 -52 -46 -26 -24 -18H24C46 -26 46 -52 27 -60z" fill="url(#crb)"/><path d="M-41 -44q41 9 82 0" stroke="#6a4a20" stroke-width="2.4" fill="none"/><path d="M-37 -27q37 8 74 0" stroke="#6a4a20" stroke-width="1.6" fill="none" opacity=".7"/><path d="M-38 -52q-13 -2 -11 -15M38 -52q13 -2 11 -15" stroke="#9a7436" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-62" rx="30" ry="5.5" fill="#6a4a20"/><ellipse cx="0" cy="-62.5" rx="24" ry="3.6" fill="#1c1208"/><ellipse id="crmo" cx="0" cy="-62.5" rx="24" ry="3.6" fill="${fc[1]}" opacity="0"/>
<circle cx="0" cy="-34" r="11.5" fill="#6a4a20"/><circle cx="0" cy="-34" r="9" fill="#1c1208"/><circle id="crwin" cx="0" cy="-34" r="9" fill="${fc[0]}"/><circle id="crwin2" cx="0" cy="-34" r="4" fill="${pc}"/><path d="M-9 -34H9M0 -43V-25" stroke="#6a4a20" stroke-width="1.8"/></g></g>
${pool('cri',ins.length,(k,i)=>`<g id="${k}" opacity="0"><circle r="12" fill="${ITEMS[ins[i]].c}" opacity=".25"/>${itemIn(ins[i],19)}</g>`)}
<g id="crlid"><path d="M-29 0C-27 -14 -13 -21 0 -21S27 -14 29 0z" fill="url(#crb)"/><path d="M-31 -3h62v5.5h-62z" fill="#8a6630"/><path d="M-19 -9q19 -8 38 0" stroke="#6a4a20" stroke-width="1.8" fill="none"/><path d="M-4 -20h8l-1.5 -5h-5z" fill="#8a6630"/><circle cy="-28" r="4.6" fill="#f2b632"/></g>
<g>${puffs('crs',6,'url(#crpw)')}</g><g>${pool('cre',5,k=>`<circle id="${k}" r="1.6" fill="${fc[1]}" opacity="0"/>`)}</g>
${K==='fan'?pool('crg',4,k=>`<path id="${k}" d="${P==='木'?'M-12 -1.6H3L5 -5 7 -1.6H12V1.6H-3L-6 5 -7 1.6H-12z':'M-9 0Q-3 -6 9 0 -3 6 -9 0z'}" fill="${P==='木'?'#9a6a3a':C[0]}" opacity="0"/>`)+(P==='木'?pool('crv',3,k=>`<path id="${k}" d="M0 0Q3 -8 12 -8 11 1 0 0z" fill="${C[1]}" opacity="0"/>`):''):K==='orb'?orbR(0)+orbG('crof')+pool('crd',5,k=>`<path id="${k}" d="M0 -5Q3.4 0 3.4 2a3.4 3.4 0 0 1-6.8 0Q-3.4 0 0 -5z" fill="${C[1]}" opacity="0"/>`):K==='fist'?`<circle id="crsh" cx="${CAX-40}" cy="148" fill="none" stroke="${C[1]}" stroke-width="3.5" opacity="0"/><g id="crfs" opacity="0">${PROJ[P]}</g>`:K==='sword'?`<g id="crsw">${flyArt(kit)}</g>`:`<g id="crseal">${flyArt(kit,1)}</g>`}
<g id="crray">${rays('crr',pc)}</g>${pool('crp',np,k=>`<g id="${k}" opacity="0"><circle r="9" fill="${pc}" opacity=".3"/><circle r="5.4" fill="${pc}"/><circle cx="-1.7" cy="-1.9" r="1.7" fill="#fff" opacity=".8"/></g>`)}
<g id="fx"></g>`}
/* 炼丹的节奏：投料到 PUT，炼到 OPEN，然后开炉。一炉不到四秒的丹，几次动作合演一炉，免得开炉合盖太赶 */
const PUT=.32,OPEN=.78;
function alchFrame(now,t,p,active,reduce){const A=crA;if(!A)return;
const D=active?dur(ALLACT[S.act.id]):5,M=Math.max(1,Math.round(5/D));if(active){if(p<A.lp-.2)A.no=(A.no+1)%M;A.lp=p;p=((A.no%M)+p)/M}
const n=A.ins,put=PUT,open=OPEN,cook=active?clamp((p-put)/(open-put),0,1):0,cooking=active&&p>put&&p<open;
/* 越炼越快的转动要按累计的角度算；直接写成 t×(快慢随火候变)，页面开得越久就转得越疯 */
const turn=(w,dw)=>t*w+dw*cook*cook/2*(open-put)*D*M;
/* 炉盖：投料时开着，合上后随火候越来越跳，成丹时掀开 */
const o=!active?0:p<put-.06?1:p<put?1-ease((p-put+.06)/.06):p<open?0:ease((p-open)/.08),jig=cooking&&!reduce?Math.abs(Math.sin(t*9))*(.4+2.6*cook*cook):0;
setA('crlid','transform',`translate(${(CAX+o*31).toFixed(1)} ${(CAY-o*15-jig).toFixed(1)}) rotate(${(o*38+(jig?Math.sin(t*12)*jig*.9:0)).toFixed(1)})`);
setA('crpot','transform',cooking&&cook>.6&&!reduce?`translate(${(Math.sin(t*22)*(cook-.6)*1.8).toFixed(2)} 0)`:'');
/* 投料：材料逐样从手边飞进炉口 */
let fed=0;for(let i=0;i<n;i++){const w=.23/n,f=active?(p-.01-i*w)/(w+.03):-1,on=f>0&&f<1;if(f>=1)fed=Math.max(fed,1-(f-1)*1.6);const q=arc(306,146,CAX,CAY+3,54,ease(clamp(f,0,1)));setA('cri'+i,'transform',`translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${(clamp(f,0,1)*200).toFixed(0)}) scale(${on?clamp((1-f)*5,.35,1).toFixed(2):1})`);setA('cri'+i,'opacity',on?clamp(f*6,0,1).toFixed(2):0)}
/* 火候 */
const heat=!active?.34:p<put?.5:p<open?.6+.75*cook:1.35-.8*ease((p-open)/.1);const fu=A.K==='fist'&&cooking&&!reduce?fistU(t):-1;fireRun('crf',CAX,177,fu>=0?heat*(.92+(fu>.4?.42*(1-ease((fu-.4)/.6)):0)):A.K==='fan'&&cooking?heat*(1.08+(reduce?0:.12*Math.max(0,Math.sin(turn(4,1.5)-.6)))):heat,reduce?0:t);
setA('crfl','opacity',(.3+heat*.5+(reduce?0:Math.sin(t*12)*.06)).toFixed(2));setA('crmo','opacity',(o*(.35+.5*Math.max(0,fed))).toFixed(2));
setA('crwin','opacity',(.25+heat*.5+(reduce?0:.12*Math.sin(t*8))).toFixed(2));setA('crwin2','r',(cook*7.6*(reduce?1:1+.12*Math.sin(t*10))).toFixed(1));setA('crwin2','opacity',active&&p<open+.05?(.25+.75*cook).toFixed(2):0);
/* 扇火：投料时停手，火候越足扇得越急 */
const fp=active?turn(4,1.5):t*2,fanning=!active||p>put-.02&&p<open,sw=fanning?Math.sin(fp):.3,own=A.K!=='fan';setHold(own?-24+(cooking?6+Math.sin(t*3)*3:p>open&&active?-12*ease((p-open)/.06):0):-22+sw*(active?25:8));
if(fu>=0)setHold(fu<.24?54+14*ease(fu/.24):fu<.4?68-56*ease((fu-.24)/.16):12+42*ease((fu-.5)/.5));else if(A.K==='fist')setHold(54+(reduce?0:Math.sin(t*2)*3));
const fl=fu<0?0:fu<.24?-4*ease(fu/.24):fu<.4?-4+13*ease((fu-.24)/.16):9*(1-ease((fu-.5)/.5));
setA('hero','transform',`translate(${(A.K==='fist'?300+fl*.9:290).toFixed(1)} 176) rotate(${(fu>=0?fl:own?(cooking?2.4:0):fanning&&active?1.6+sw*1.5:p>open&&active?-2*ease((p-open)/.06):0).toFixed(2)})`);
for(let i=0;i<2;i++){const f=(fp/6.2832+i*.5)%1,y=150+i*9,x=328+f*18;setA('crw'+i,'d',`M${x.toFixed(1)} ${y}q7 -4 13 0t11 1`);setA('crw'+i,'opacity',cooking&&!reduce&&!own?(Math.sin(Math.PI*f)*.38).toFixed(2):0)}
alchKit(A.K,t,p,cook,cooking,active,reduce,o,jig,turn);
/* 盖缝冒汽，火星上飘 */
puffRun('crs',6,CAX,CAY-14,t,reduce?0:cooking?.25+.75*cook:active&&p>open?.8*(1-(p-open)/(1-open)):0,52,17,.7);
for(let i=0;i<5;i++){const f=(t*.75+i*.2)%1;setA('cre'+i,'transform',`translate(${(CAX+(i-2)*15+Math.sin(t*3+i*2)*5).toFixed(1)} ${(168-f*46).toFixed(1)})`);setA('cre'+i,'opacity',reduce||!active?0:((1-f)*heat*.6).toFixed(2))}
/* 出丹：丹光冲起，丹药逐颗跃出 */
const out=active?clamp((p-open-.02)/(1-open-.02),0,1):0,gl=out?ease(out*3)*(1-.35*ease((out-.7)/.3)):0;setA('crback','opacity',(gl*.95).toFixed(2));setA('crr','opacity',(gl*.5).toFixed(2));setA('crray','transform',`translate(${CAX} 78) rotate(${reduce?0:(t*40%360).toFixed(0)}) scale(${(.5+.6*ease(out)).toFixed(2)})`);
for(let i=0;i<A.np;i++){const f=ease(clamp(out*1.7-i*.09,0,1)),dx=(i-(A.np-1)/2)*17;setA('crp'+i,'transform',`translate(${(CAX+dx*f).toFixed(1)} ${(CAY-(38-Math.abs(dx)*.2)*f+(reduce?0:Math.sin(t*6+i)*1.2*f)).toFixed(1)}) scale(${(.5+.5*f).toFixed(2)})`);setA('crp'+i,'opacity',out>0?clamp(f*4,0,1).toFixed(2):0)}
/* 掀盖那一下喷一口汽 */
if(p<crP-.2)crHit=-1;crP=p;if(active&&p>open&&crHit!==9){crHit=9;if(!reduce)smoke(CAX,CAY-6,'url(#crpw)',7,.8)}}

/* 一拳约 1.2 秒 */
const fistU=t=>(t/1.2)%1;
/* 自己的法宝怎么催火：扇送出一道道火风；珠绕炉而行，牵一圈水气压住火头，开炉时升到炉上洒露；剑悬在炉边往火里送剑气，成丹时挑开炉盖 */
function alchKit(K,t,p,cook,cooking,active,reduce,o,jig,turn){const open=OPEN;
if(K==='fist'){/* 拳：隔空一拳拳打在炉腹上，每一拳火头蹿一下 */const u=reduce?0:cooking?fistU(t):0,g=u>.4?(u-.4)/.6:0;setA('crsh','r',(8+26*ease(g*1.6)).toFixed(1));setA('crsh','opacity',g?(.95*(1-ease(g*1.5))).toFixed(2):0);const f=clamp((u-.28)/.12,0,1);setA('crfs','transform',`translate(${(318+18*f).toFixed(1)} ${crA.P==='腿'?158:150}) scale(.62)`);setA('crfs','opacity',u>.28&&g<.25?(.95*(1-g*4)).toFixed(2):0);return}
if(K==='fan'){for(let i=0;i<4;i++){const f=(turn(.9,.3)+i/4)%1;setA('crg'+i,'transform',`translate(${(326+f*34).toFixed(1)} ${(146+f*24+Math.sin(i*2.1)*4).toFixed(1)}) rotate(32) scale(${(.5+.7*f).toFixed(2)})`);setA('crg'+i,'opacity',cooking&&!reduce?(Math.sin(Math.PI*f)*(.5+.4*cook)).toFixed(2):0)}
if(crA.P==='木')for(let i=0;i<3;i++){const f=(t*.7+i/3)%1;setA('crv'+i,'transform',`translate(${(322+f*30).toFixed(1)} ${(138+f*30+Math.sin(f*7+i)*5).toFixed(1)}) rotate(${(f*300+i*90).toFixed(0)}) scale(.8)`);setA('crv'+i,'opacity',cooking&&!reduce?(Math.sin(Math.PI*f)*.9).toFixed(2):0)}return}
if(K==='seal'){/* 印：炼时压在炉盖上，盖子一跳它也一跳；开炉前先抬起 */const dn=active?ease((p-.29)/.05)*(1-ease((p-open+.05)/.045)):0,hx=322,hy=88+(reduce?0:Math.sin(t*2)*3),up=active&&p>open-.05?1-ease((p-.94)/.06):0,tx=CAX,ty=CAY-47-jig*1.6,x=hx+(tx-hx)*dn,y=hy+(ty-hy)*dn-Math.sin(Math.PI*dn)*24-up*18*(1-dn);
setA('crseal','transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(jig*Math.sin(t*12)*1.2).toFixed(1)})`);return}
if(K==='orb'){const up=active?ease((p-open)/.1)*(1-ease((p-.94)/.06)):0,go=active?ease((p-.24)/.08)*(1-up):0,th=reduce?.9:turn(1.2,.5),bk=Math.sin(th)<0&&go>.5;
const hx=326,hy=104+(reduce?0:Math.sin(t*2)*3),ox=CAX+60*Math.cos(th),oy=142+15*Math.sin(th),x=hx+(ox-hx)*go+(CAX-hx)*up,y=hy+(oy-hy)*go+(34-hy)*up;
for(const [id,on] of [['crof',!bk],['crob',bk]]){setA(id,'transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(1+.1*Math.sin(th)*go).toFixed(2)})`);setA(id,'opacity',on?1:0)}
document.querySelectorAll('.crrb').forEach(e=>e.setAttribute('opacity',(go*(.5+.35*cook)).toFixed(2)));
for(let i=0;i<5;i++){const f=((reduce?0:t*1.3)+i*.2)%1;if(up>.3){setA('crd'+i,'transform',`translate(${(CAX+(i-2)*12).toFixed(1)} ${(44+f*40).toFixed(1)}) scale(.8)`);setA('crd'+i,'opacity',reduce?0:(Math.sin(Math.PI*f)*.9*up).toFixed(2))}else{const a=th-.3-i*.26;setA('crd'+i,'transform',`translate(${(CAX+60*Math.cos(a)).toFixed(1)} ${(142+15*Math.sin(a)).toFixed(1)}) scale(${(1-i*.13).toFixed(2)})`);setA('crd'+i,'opacity',Math.sin(a)>0?(go*(.9-i*.13)).toFixed(2):0)}}return}
/* 剑：平时浮在肩前；炼时斜指炉底；开炉前插到盖沿下，跟着盖子一起挑起 */
const go=active?ease((p-.24)/.07):0,li=active?ease((p-open+.05)/.045):0,bk=active?ease((p-.95)/.05):0,bob=reduce?0:Math.sin(t*2.2)*2.5;
const hx=298,hy=64+bob;let x=hx+(334-hx)*go,y=hy+(143-hy)*go,a=-12+48*go;
const oa=o*.663,lx=CAX+o*31-31*Math.cos(oa),ly=CAY-o*15-jig-31*Math.sin(oa),sa=-6-22*o,ra=sa/57.3,tx=lx+9-34*Math.cos(ra),ty=ly+3-34*Math.sin(ra);
x+=(tx-x)*li;y+=(ty-y)*li;a+=(sa-a)*li;x+=(hx-x)*bk;y+=(hy-y)*bk;a+=(-12-a)*bk;
setA('crsw','transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})`);
const q=go*(1-ease((p-open+.05)/.02)),r=a/57.3,X=x+30*Math.cos(r),Y=y+30*Math.sin(r),w=reduce?0:Math.sin(t*11)*2.4;setA('crqi','d',`M${X.toFixed(1)} ${Y.toFixed(1)}Q${((X+CAX)/2).toFixed(1)} ${(Y+8+w).toFixed(1)} ${CAX-6} 171`);setA('crqi','opacity',(q*(.5+.4*cook)).toFixed(2))}

/* ==== 炼器 ==== */
const CHX=330,CVX=378,CVY=154,CBX=452;/* 人、砧上落锤处、砧面高度、水桶 */
let crF=null;
const HAMMER='<path d="M-7 0H29" stroke="#8a5a34" stroke-width="3.6" stroke-linecap="round"/><path d="M23 -10.5h12.5v21H23z" fill="#8a94a4"/><path d="M23 -10.5h12.5v4H23zM23 6.5h12.5v4H23z" fill="#5c6675"/>';
const HOT=['#fff0b0','#ffb03a','#f0602a','#b8402a'];
const hotC=f=>{f=clamp(f,0,.999)*3;const i=f|0;return mixC(HOT[i],HOT[i+1],f-i)};
/* 各路怎么打铁：法修隔空御锤，锤头裹着本系的气；土修落印；剑修以剑代锤；拳掌腿不用锤，一道气劲砸下来 */
const forgeTool=K=>K.P==='剑'?`<g transform="translate(18 0)">${flyArt(K,1.1)}</g>`:K.fly&&K.P!=='水'||K.body?`<g transform="translate(29 1) scale(.72)">${dropArt(K)}</g>`:`<circle cx="29" r="19" fill="${K.C[0]}" opacity=".28"/><g transform="translate(29 0) rotate(-90)">${`<path d="M-6 -12Q-20 -4 -26 -14 -24 6 -6 12z" fill="${K.C[0]}" opacity=".85"/><path d="M-6 -7Q-14 -2 -19 -7 -17 4 -6 7z" fill="${K.C[1]}" opacity=".9"/>`}</g>${HAMMER}`;
function forgeSvg(){const fa=actOf('forge')||[...ACT.forge].reverse().find(x=>!canDo(x,1))||ACT.forge[0],o=fa.out&&Object.keys(fa.out)[0],busy=!!actOf('forge');
const ingot=!fa.gear&&!fa.tool&&o&&ITEMS[o].ic==='ingot',blade=fa.gear&&GEAR[fa.gear].slot==='weapon'||fa.tool&&fa.tool.sk==='wood';
const col=fa.gear?GEAR[fa.gear].c||'#cfe7e0':fa.tool?TOOLC[fa.tool.t]||'#9a8a6a':o?ITEMS[o].c:'#e08a4a';
const made=fa.gear?gearIn(fa.gear,34):fa.tool?`<g transform="translate(-15 -15) scale(1.25)">${bareIc(icon(TOOLIC[fa.tool.sk],col))}</g>`:o?itemIn(o,30):'';
const mat=fa.in?Object.keys(fa.in).filter(i=>ITEMS[i])[0]:'';
crF={ingot,blade,col,n:hitsOf(fa),busy};stForge={kind:ingot?'ingot':'smith',col};const kit=kitOf(1);crF.kit=kit;crF.P=kit.P;
const lights=(x,rx)=>`<defs><radialGradient id="crlt"><stop offset="0" stop-color="#ff8a3a" stop-opacity=".7"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient></defs><ellipse id="crfl" cx="${x}" cy="177" rx="${rx}" ry="12" fill="url(#crlt)"/>`;
if(ingot)return `${scenery()}${softDefs(col)}${lights(394,80)}
<g id="hero" transform="translate(320 176)">${kit.body?hero('tool')+toolArm(look(),'<path d="M-6 -1.5L40 -4l9 3.4M-6 1.5L40 4l9 -3.4" stroke="#8a94a4" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',-22):kit.arm}</g>
${mat?`<g id="crore" opacity="0">${itemIn(mat,18)}</g>`:''}
<g id="crcup">${kit.body?'':`<ellipse cy="-14" rx="40" ry="24" fill="${kit.c}" opacity=".2"/><path d="M-34 -13A34 7 0 0 0 36 -13" stroke="${mixC(kit.c,'#ffffff',.3)}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}<path d="M-25 -27H27L31 -30 27 -20 20 0H-18z" fill="#5c6470"/><path d="M-25 -27H27l-1.6 5H-23.6z" fill="#7a8494"/><ellipse cx="1" cy="-27" rx="25" ry="4.6" fill="#2a2e36"/><ellipse id="melt" cx="1" cy="-27" rx="22" ry="3.6" fill="#ff8a3a"/></g>
<g transform="translate(394 176)"><path d="M-30 -22h60v4h-60z" fill="#3a3f48"/><path d="M-29 -22h7V0h-7zM22 -22h7V0h-7z" fill="#4a4f58"/><path d="M-18 0l30 -5M-14 -5l30 5" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/></g>${fireSvg('crf',['#ff7a2a','#ffd36a'])}
<path id="pour" stroke="#ff9a3a" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0"/><path id="pour2" stroke="#ffe9a0" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0"/>
<g transform="translate(464 176)"><path d="M-25 -15h50l-4 15h-42z" fill="#3a3f48"/><ellipse cx="0" cy="-15" rx="25" ry="4.4" fill="#565d69"/><ellipse cx="0" cy="-15" rx="20" ry="3" fill="#1c1f25"/><ellipse id="crmld" cx="0" cy="-15" rx="20" ry="3" fill="#ffb03a" opacity="0"/></g>
<g>${puffs('crs',5,'url(#crpw)')}</g><g id="crray">${rays('crr',col)}</g><g id="crout" opacity="0">${o?itemIn(o,32):''}</g><g id="fx"></g>`;
return `${scenery()}${softDefs(col)}<defs><clipPath id="crdip"><rect width="640" height="172"/></clipPath></defs>${lights(CVX+6,78)}
<g transform="translate(${CVX+4} 176)"><path d="M-17 0V-11h34V0z" fill="#6a4a2a"/><path d="M-17 -8h34" stroke="#4a3018" stroke-width="2"/><path d="M-13 -11h26l-4 -5h-18z" fill="#2c3038"/><path d="M-26 -22h62q-7 6 -20 6h-30q-10 0 -12 -6z" fill="#454b56"/><path d="M-26 -22h62l-3 2.6h-57z" fill="#6c7584"/></g>
<g transform="translate(${CBX} 176)"><ellipse cx="0" cy="-29" rx="20" ry="5" fill="#4a3320"/><ellipse id="crwat" cx="0" cy="-27.5" rx="17.5" ry="3.8" fill="#6fb0e8"/></g>
<g clip-path="url(#crdip)"><g id="hot"><ellipse id="crhl" rx="30" ry="11" fill="#ff8a3a" opacity="0"/><path id="crpc" fill="${col}"/></g></g>
<g transform="translate(${CBX} 176)"><path d="M-20 -28.5A20 5 0 0 0 20 -28.5L16.5 0h-33z" fill="#7a5232"/><path d="M-19.2 -20q19.2 6 38.4 0M-17.6 -7q17.6 5 35.2 0" stroke="#4a4f58" stroke-width="2.4" fill="none"/><path d="M-8 -23.5L-7 0M8 -23.5L7 0" stroke="#5a3a22" stroke-width="1.2"/></g>
<g id="hero" transform="translate(${CHX} 176)">${kit.arm}</g><g id="crham">${forgeTool(kit)}</g>
<g>${puffs('crs',7,'url(#crpw)')}</g><g id="crray">${rays('crr',col)}</g><g id="crout" opacity="0">${made}</g><g id="fx"></g>`}
/* 砧上那块料：s 是锻打的成数，由厚坯敲成长条（兵刃）或薄片（其余） */
function blank(blade,s){const w=blade?13+16*s:11+6*s,h=blade?10-5.4*s:10-4.6*s,tip=blade?s*7:0;return `M${(-w).toFixed(1)} ${(-h).toFixed(1)}H${(w-tip).toFixed(1)}L${(w+tip*.6).toFixed(1)} ${(-h/2).toFixed(1)}L${(w-tip).toFixed(1)} 0H${(-w).toFixed(1)}q-2.5 ${(-h/2).toFixed(1)} 0 ${(-h).toFixed(1)}z`}
function forgeFrame(now,t,p,active,reduce){const F=crF;if(!F)return;
if(F.ingot)return ingotFrame(F,t,p,active,reduce);
const END=.68,DIP=.78,UP=.88;
/* 锻打：慢抡快落，落锤有回弹；身子跟着前倾 */
let W=-52+(reduce?0:Math.sin(t*1.5)*3),lean=0,s=0,sq=0;const HIT=-9,UPW=-86,AT=.66;
if(active&&p<END){const [ph,done]=beats(p/END,F.n,AT,()=>{if(!reduce){sparks(CVX-5,CVY-5,'#ffd23a',10);sparks(CVX-5,CVY-7,F.kit.C[1],5);anim(140,`<ellipse cx="${CVX-5}" cy="${CVY-5}" rx="13" ry="5" fill="#fff6d0"/>`,(f,g)=>g.setAttribute('opacity',(.8*(1-f)).toFixed(2)))}});
s=done/F.n;if(ph<.5){const f=ease(ph/.5);W=-52+(UPW+52)*f;lean=-3*f}else if(ph<AT){const f=clamp((ph-.52)/(AT-.52),0,1);W=UPW+(HIT-UPW)*f*f;lean=-3+9*f*f}else{const f=(ph-AT)/(1-AT);W=f<.3?HIT-13*Math.sin(f/.3*Math.PI):HIT+(-52-HIT)*ease((f-.3)/.7);lean=6*(1-ease(f));sq=f<.35?Math.sin(f/.35*Math.PI):0}
if(reduce){W=-52;lean=0;sq=0}}
else if(active){s=1;beats(1,1,2,()=>{})}
/* 锤、剑绕着柄端抡；印和气劲直上直下 */const dr=F.kit.body||F.P==='土'||F.P==='金',hf=clamp((HIT-W)/(HIT-UPW),0,1);setA('crham','transform',dr?`translate(${CVX-33} ${(CVY-23-54*hf).toFixed(1)})`:`translate(${CVX-34} ${CVY-17}) rotate(${(W-HIT).toFixed(1)})`);setA('crham','opacity',active&&p>=END+.03&&F.kit.body?0:1);if(F.P==='金')setA('crspn','transform',`rotate(${reduce?0:(t*500%360).toFixed(0)})`);
kitHold(F.kit,active&&p<END&&!reduce?lean*1.6:reduce?0:Math.sin(t*1.5));setA('hero','transform',`translate(${CHX-(F.kit.body?4:10)} 176) rotate(${lean.toFixed(2)})`);
/* 料：新坯落砧，边敲边冷；敲成后御空飞进水桶 */
const pc=document.getElementById('crpc'),cold=!active;if(pc)pc.setAttribute('d',blank(F.blade,active?s:0));
const heat=cold?1:p<END?s*.55:clamp(.6+(p-END)/(DIP-END)*.15,0,.75);setA('crpc','fill',cold?mixC(F.col,'#3a3f48',.45):hotC(heat));
let x=CVX+4,y=CVY,r=0,op=1;if(active){if(p<.05){const f=ease(p/.05);y=CVY-26*(1-f);op=f}else if(p>END&&p<DIP){const f=ease((p-END)/(DIP-END)),q=arc(CVX+4,CVY,CBX,132,30,f);x=q[0];y=q[1];r=f*(F.blade?90:0)}else if(p>=DIP){const f=clamp((p-DIP)/.035,0,1);x=CBX;y=132+38*f;r=F.blade?90:0;op=f<1?1:0}}
setA('hot','transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${(1+sq*.07).toFixed(3)} ${(1-sq*.25).toFixed(3)})`);setA('hot','opacity',op.toFixed(2));
setA('crhl','opacity',cold||p>DIP?0:(.34*(1-heat*.6)+(reduce?0:.05*Math.sin(t*9))).toFixed(2));setA('crfl','opacity',cold||p>DIP?0:(.75*(1-heat*.7)+sq*.25).toFixed(2));
/* 淬火：入水一声白汽 */
const st=active&&p>DIP?1-clamp((p-DIP)/(1-DIP),0,1):0;puffRun('crs',7,CBX,144,t,reduce?0:st*1.7,62,15,.95);
setA('crwat','fill',active&&p>DIP&&p<UP?mixC('#e8f6ff','#6fb0e8',clamp((p-DIP)/(UP-DIP),0,1)):'#6fb0e8');setA('crwat','transform',st&&!reduce?`translate(0 ${(Math.sin(t*30)*.9*st).toFixed(2)})`:'');
if(active&&p>DIP+.02&&crHit!==9){crHit=9;if(!reduce){smoke(CBX,142,'url(#crpw)',9,1);sparks(CBX,146,'#bfe0ff',7)}}else if(active&&p<END&&crHit===9)crHit=-1;
made3(active?clamp((p-UP+.02)/(1.02-UP),0,1):0,CBX,150,104,t,reduce)}
/* 成品从 y0 升到 y1，背后放光 */
function made3(f,x,y0,y1,t,reduce){const e=ease(f*1.5);setA('crout','transform',`translate(${x} ${(y0+(y1-y0)*e).toFixed(1)}) scale(${(.55+.5*e).toFixed(2)})`);setA('crout','opacity',f?clamp(f*5,0,1).toFixed(2):0);setA('crr','opacity',(.55*ease((f-.2)*2)).toFixed(2));setA('crray','transform',`translate(${x} ${(y0+(y1-y0)*e).toFixed(1)}) rotate(${reduce?0:(t*45%360).toFixed(0)})`)}
/* 铸锭：投矿、熔化、夹着坩埚一倾，铁水入模，冷了脱模 */
function ingotFrame(F,t,p,active,reduce){const T0=.5,T1=.58,T2=.74,T3=.82;
const tl=active?p<T0?0:p<T1?ease((p-T0)/(T1-T0)):p<T2?1:1-ease((p-T2)/(T3-T2)):0,full=!active?.25:p<.08?.25:p<T1?1:p<T2?1-.75*(p-T1)/(T2-T1):.25;
setA('crcup','transform',`translate(${(394+tl*7).toFixed(1)} ${(154-tl*8).toFixed(1)}) rotate(${(tl*44).toFixed(1)})`);if(F.kit.body)setHold(-22-tl*14);else kitHold(F.kit,tl*7+(reduce?0:Math.sin(t*1.5)));setA('hero','transform',`translate(${(320+tl*12).toFixed(1)} 176) rotate(${(tl*4).toFixed(2)})`);
const f=active?(p-.01)/.09:-1,q=arc(338,146,395,128,34,ease(clamp(f,0,1)));setA('crore','transform',`translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${(clamp(f,0,1)*160).toFixed(0)})`);setA('crore','opacity',f>0&&f<1?1:0);
const m=active?clamp((p-.1)/.36,0,1):0;setA('melt','fill',active?mixC('#a03a1a','#ffc04a',p<T0?m:1):'#5a3428');setA('melt','rx',(14+8*full+(active&&!reduce?Math.sin(t*7)*.7:0)).toFixed(1));
const k=active?.55+.5*m*(p<T1?1:.6):.34;fireRun('crf',394,175,k,reduce?0:t);setA('crfl','opacity',(.25+k*.6).toFixed(2));
/* 铁水从坩埚嘴流进模子：先头落下，末尾收断 */
const a=clamp((p-T1+.02)/.04,0,1),b=clamp((p-T2+.03)/.04,0,1),lx=443,ly=146,on=active&&a>0&&b<1;const P=u=>[lx+20*Math.sqrt(u),ly+15*u];const y0=P(b),y1=P(a),d=`M${y0.map(v=>v.toFixed(1)).join(' ')}Q${(lx+20*Math.sqrt((a+b)/2)+3).toFixed(1)} ${(ly+15*(a+b)/2-3).toFixed(1)} ${y1.map(v=>v.toFixed(1)).join(' ')}`;
['pour','pour2'].forEach(i=>{setA(i,'d',d);setA(i,'opacity',on?1:0)});
if(p<crP-.2)crHit=-1;crP=p;if(on&&a===1&&!reduce){const i=(p-T1)/(T2-T1)*3|0;if(i>crHit){crHit=i;sparks(464,160,'#ffd23a',5)}}
const fill=active?clamp((p-T1-.02)/(T2-T1),0,1):0,cool=clamp((p-T2)/.14,0,1);setA('crmld','opacity',p>.9&&active?0:fill.toFixed(2));setA('crmld','fill',mixC('#ffc85a',F.col,cool));
puffRun('crs',5,464,158,t,reduce||!active?0:p>T2?.9*(1-(p-T2)/(1-T2)):0,46,14,.8);
made3(active?clamp((p-.88)/.12,0,1):0,464,158,112,t,reduce)}

/* ==== 伐木：御剑斩树 ====
   人掐剑诀，飞剑绕树盘旋，一剑深过一剑；断口裂开后上半截从断口倒下，砸地扬尘，化成木料 */
const TRX=452,CUTH=22;/* 树的位置、断口离地多高 */
let crW=null;
/* 树的样子按名字分：竹、雷击木、松，其余阔叶（带花的加花，神木更大）；返回 [图, 树干半宽] */
function woodTree(o,col){const n=(ITEMS[o]||{}).n||'',lt=mixC(hex3(col),'#ffffff',.28),dk=mixC(hex3(col),'#10201c',.38);
if(/竹/.test(n)){const lf=(x,y,d,k=1)=>[0,28,-26].map(r=>`<path d="M0 0q9 -5 ${19*k} 1q-10 5 -${19*k} -1z" fill="${r?'#5fae6a':'#7fcf86'}" transform="translate(${x} ${y}) scale(${d} 1) rotate(${r+12})"/>`).join('');
return [[[-14,112,-1],[1,126,1],[15,104,1]].map(([x,h,d])=>`<path d="M${x} 0V-${h}" stroke="${dk}" stroke-width="7.5"/><path d="M${x-1.4} 0V-${h}" stroke="${col}" stroke-width="4.4"/>${Array.from({length:Math.floor(h/21)},(_,i)=>`<path d="M${x-4.4} -${18+i*21}h8.8" stroke="${lt}" stroke-width="2"/>`).join('')}${lf(x,-h+2,d)}${lf(x,-h+24,-d,.9)}${lf(x,-h+44,d,.8)}`).join(''),19]}
const wd=mixC('#7a5232',hex3(col),.18),wk=mixC(wd,'#160e0a',.4);
if(/雷击/.test(n))return [`<path d="M-15 0Q-9 -6 -9 -20L-7 -78 -2 -96 2 -80 7 -90 9 -20Q9 -6 15 0z" fill="#3a2c28"/><path d="M-6 -56L-30 -80M-24 -74l-3 -16M7 -48L31 -70M25 -65l12 1" stroke="#3a2c28" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-2 -92L3 -70 -3 -58 3 -40 -1 -28" stroke="#ff8a4a" stroke-width="2" fill="none"/><path d="M-26 -92l5 8 -4 2 6 9M30 -80l-4 7 4 1 -5 9" stroke="#bfe0ff" stroke-width="1.8" fill="none"/>`,10];
const big=/建木|扶桑|不死|万年|菩提/.test(n),w=big?13:9.5,k=big?1.16:1,trunk=`<path d="M${-w-7} 0Q${-w} -5 ${-w} -18L${-w+3} -78H${w-3}L${w} -18Q${w} -5 ${w+7} 0z" fill="${wd}"/><path d="M${w-4.5} -4L${w-6} -74H${w-3}L${w} -18Q${w} -6 ${w+4} -1z" fill="${wk}"/><path d="M-3 -10v-16M2 -34v-15M-4 -50v-12" stroke="${wk}" stroke-width="1.6" stroke-linecap="round"/>`;
if(/松/.test(n))return [trunk+[[-40,40,34],[-66,32,30],[-90,23,28]].map(([y,r,h])=>`<path d="M${-r} ${y}Q${-r*.4} ${y-h*.45} 0 ${y-h-6}Q${r*.4} ${y-h*.45} ${r} ${y}Q${r*.5} ${y+7} 0 ${y+4}Q${-r*.5} ${y+7} ${-r} ${y}z" fill="${dk}"/><path d="M${-r*.86} ${y-2}Q${-r*.36} ${y-h*.45} -1 ${y-h-3}L${r*.2} ${y-5}Q${-r*.3} ${y+2} ${-r*.86} ${y-2}z" fill="${col}"/>`).join(''),w];
const B=[[-25,-70,19],[25,-72,20],[0,-66,20],[-14,-92,22],[15,-93,22],[0,-106,18]].map(b=>b.map((v,i)=>i===1?-62+(v+62)*k:v*k)),dot=/桃|凤|枫|扶桑|檀|梧桐/.test(n);
return [`${trunk}<path d="M-2 -52L-18 -70M3 -48L19 -68" stroke="${wd}" stroke-width="5" stroke-linecap="round"/>${big?`<circle cy="-86" r="54" fill="${col}" opacity=".16"/>`:''}${B.map(([x,y,r])=>`<circle cx="${x}" cy="${y+3}" r="${r}" fill="${dk}"/>`).join('')}${B.map(([x,y,r])=>`<circle cx="${x-2}" cy="${y-2}" r="${r*.84}" fill="${col}"/>`).join('')}${B.map(([x,y,r])=>`<path d="M${x-r*.62} ${y-r*.15}q${r*.12} -${r*.55} ${r*.68} -${r*.55}" stroke="${lt}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>`).join('')}${dot?[[-28,-74],[-12,-98],[9,-84],[26,-78],[2,-112],[20,-100],[-4,-68]].map(([x,y])=>`<circle cx="${x*k}" cy="${-62+(y+62)*k}" r="2.8" fill="${mixC(lt,'#ffffff',.4)}"/>`).join(''):''}`,w]}
/* 落叶、碎屑：先溅开，再晃着落 */
function leaves(x,y,w,h,c,n){const o=Array.from({length:n},()=>[x+rf(-w,w),y+rf(-h,h),rf(-26,26),rf(2,5),rf(0,6)]);anim(1250,o.map((q,i)=>`<path d="M-4.5 0Q0 -4 4.5 0 0 4 -4.5 0z" fill="${c[i%c.length]}"/>`).join(''),(f,g)=>o.forEach(([a,b,v,s,r],i)=>{const e=1-(1-f)*(1-f),Y=Math.min(182,b-10*Math.sin(Math.PI*Math.min(1,f*2.2))+88*f*f+8*f);tr(g.children[i],a+v*e+Math.sin(f*6+r)*5,Y,Math.sin(f*7+r)*70);g.children[i].setAttribute('opacity',(f>.75?(1-f)*4:1).toFixed(2))}))}
function woodSvg(){const a=actOf('wood'),o=outItem('wood'),col=outCol('wood'),c=TOOLC[S.tools.wood||0],[art,w]=woodTree(o,col),d=a?dur(a):3;
crW={w,drop:/竹|雷击/.test((ITEMS[o]||{}).n||'')?16:0,n:d>4.8?4:hitsOf(a),lf:/竹/.test((ITEMS[o]||{}).n||'')?['#5fae6a','#7fcf86']:[hex3(col),mixC(hex3(col),'#ffffff',.3),mixC(hex3(col),'#10201c',.25)]};
const chip=mixC('#f0d6a0',hex3(col),.15),ring=/竹/.test((ITEMS[o]||{}).n||'')?[-14,1,15].map(x=>`<ellipse cx="${x}" cy="-${CUTH}" rx="4" ry="1.8" fill="${chip}"/>`).join(''):`<ellipse cy="-${CUTH}" rx="${w}" ry="3.4" fill="${chip}"/><ellipse cy="-${CUTH}" rx="${w*.5}" ry="1.6" fill="none" stroke="#a87a48" stroke-width="1"/>`;crW.chip=chip;
const kit=kitOf(),P=kit.P,C=kit.C,wc=kit.c;Object.assign(crW,{kit,P,C,shot:!kit.fly,crush:kit.body&&P!=='腿'||P==='土',x0:kit.body?352:326});
const sw=id=>`<g id="${id}" opacity="0">${kit.fly?flyArt(kit):PROJ[P]}</g>`;
return `${scenery()}${softDefs(col)}<defs><clipPath id="crup"><rect x="-90" y="-190" width="180" height="${190-CUTH}"/></clipPath><clipPath id="crdn"><rect x="-90" y="-${CUTH}" width="180" height="${CUTH+8}"/></clipPath></defs>
<ellipse cx="${TRX}" cy="178" rx="${w+24}" ry="5" fill="#000" opacity=".22"/>${sw('crsb')}
<g id="tgt"><g id="crstp"><g clip-path="url(#crdn)">${art}</g><g id="crcut" opacity="0">${ring}</g></g><g id="crtop"><g clip-path="url(#crup)">${art}</g></g><path id="crnot" fill="${P==='火'?'#3a1c12':chip}"${P==='火'?` stroke="${CRC.火[1]}" stroke-width="1.6"`:''}/>${P==='火'?`<g id="crnfg" opacity="0">${fireSvg('crnf',CRC.火)}</g>`:''}</g>
<path id="crsl" fill="${mixC(wc,'#ffffff',.72)}" opacity="0"/>
<g id="hero" transform="translate(${crW.x0} 176)">${kit.arm}</g>
<path id="crtl" stroke="${mixC(hex3(wc),'#ffffff',.45)}" stroke-width="${P==='金'?6:3}" stroke-linecap="round" fill="none" opacity="0"/>${sw('crsf')}
<g id="crray">${rays('crr',col)}</g><g id="crout" opacity="0">${itemIn(o,34)}</g><g id="fx"></g>`}
/* 一剑的走向：身前蓄势、直斩过树、从树后绕回身前。k 是第几剑，进出的高低各不同 */
const SWH=[380,106],bez=(P,f)=>{const g=1-f;return[0,1].map(i=>g*g*g*P[0][i]+3*g*g*f*P[1][i]+3*g*f*f*P[2][i]+f*f*f*P[3][i])};
function swordAt(ph,k){const s=k%2?-1:1,cy=176-CUTH,A=[370,cy-32+s*8],E=[524,cy+s*7-4];
if(ph<.4){const f=ease(ph/.4);return[SWH[0]+(A[0]-SWH[0])*f,SWH[1]+(A[1]-SWH[1])*f,0]}
if(ph<.56){const f=(ph-.4)/.16,e=f*f*(1.6-.6*f);return[...bez([A,[400,cy-4-s*5],[470,cy-s*1],E],e),0]}
const f=ease((ph-.56)/.44);return[...bez([E,[590,cy-26],[470,42],SWH],f),1]}
function woodFrame(now,t,p,active,reduce){const F=crW;if(!F)return;
const T0=.05,T1=.66,T2=.8,HITP=.5,cy=176-CUTH;let sx=SWH[0]+Math.sin(t*1.3)*2,sy=SWH[1]+Math.sin(t*2)*3,sa=-14,back=0,done=0,shake=0,lean=0,sl=0,k=0,trail='',op=active&&F.shot?0:1,W=null,dx=0;const P=F.P,cast=F.shot&&!F.kit.body;if(P==='金')sa=0;
if(active&&!reduce&&p>=T0&&p<T1){const u=(p-T0)/(T1-T0),[ph,dn]=beats(u,F.n,HITP,i=>{leaves(TRX,96,34,24,F.lf,5+i*2);leaves(TRX,cy,8,3,[F.chip],F.crush?10:5);sparks(TRX-(F.shot?F.w:0),cy,F.shot?F.C[1]:'#fff6d8',P==='火'||P==='水'?11:4);if(P==='木')leaves(TRX,cy,14,8,F.C,7);if(F.crush)anim(320,`<circle r="16" fill="none" stroke="${F.C[1]}" stroke-width="4"/><circle r="9" fill="${F.C[2]}"/>`,(f,g)=>{tr(g,TRX-F.w,cy,0);g.children[0].setAttribute('r',(10+30*ease(f)).toFixed(1));g.children[0].setAttribute('opacity',(1-f).toFixed(2));g.children[1].setAttribute('opacity',(.9*Math.max(0,1-f*2.5)).toFixed(2))})});done=dn;k=Math.min(F.n-1,Math.floor(u*F.n));
if(F.shot){const f=clamp((ph-.4)/(HITP-.4),0,1);if(ph<.4)sx=-99;else{const g=clamp((ph-HITP)/.16,0,1),x0=cast?360:404,y0=cast?142:P==='腿'?160:150,xe=F.crush?TRX-F.w-12:TRX-6;sx=x0+(xe-x0)*f+(F.crush?4*g:62*g);sy=y0+(cy-y0)*f;sa=0;op=ease(f*4)*(1-g)}}
else{const q=swordAt(ph,k),q2=swordAt(Math.min(.999,ph+.012),k),q0=swordAt(Math.max(0,ph-.05),k);sx=q[0];sy=q[1];back=q[2]&&sx>TRX-30;
const dir=Math.atan2(q2[1]-q[1],q2[0]-q[0])*57.3;sa=ph<.4?-14+(8+14)*ease(ph/.4):ph<.56?dir:dir;if(ph>.86){let d=((-14-dir)%360+540)%360-180;sa=dir+d*ease((ph-.86)/.14)}
if(P==='金')sa=ph>.86?0:ph*1500;
if(ph>.42&&ph<.98&&!(ph>.86))trail=`M${q0[0].toFixed(1)} ${q0[1].toFixed(1)}L${sx.toFixed(1)} ${sy.toFixed(1)}`}
if(ph>=HITP){const f=(ph-HITP)/(1-HITP);shake=Math.sin(f*22)*(F.crush?5:3.2)*Math.exp(-f*5);sl=F.shot?0:clamp(1-f*2.4,0,1);lean=5*(1-ease(f*1.6))}else lean=ph>.36?-2+7*ease((ph-.36)/.14):-2*ease(ph/.36);
/* 术法：手里的兵器往后蓄，一下挥出；拳掌：沉身后坐，跨步跟上一拳，再退回来 */
if(cast)W=F.kit.held?0:9;if(W!=null)W+=ph<.34?-50-36*ease(ph/.34):ph<.47?-86+100*ease((ph-.34)/.13):14-64*ease((ph-.52)/.4);
if(F.kit.body){dx=ph<.3?-9*ease(ph/.3):ph<.46?-9+37*ease((ph-.3)/.16):28*(1-ease((ph-.6)/.36));lean=ph<.3?-5*ease(ph/.3):ph<.46?-5+17*ease((ph-.3)/.16):12*(1-ease((ph-.56)/.36));W=ph<.3?66:ph<.46?66-52*ease((ph-.3)/.16):14+40*ease((ph-.6)/.36);
/* 腿：拧身后仰，脚下扫出腿风 */if(P==='腿'){lean=ph<.3?6*ease(ph/.3):ph<.46?6-20*ease((ph-.3)/.16):-14*(1-ease((ph-.56)/.36));W=54}}}
else if(active){if(p<T0&&p<crP-.2)crHit=-1;if(p>=T1){done=F.n;if(reduce)crHit=9}crP=p}
if(active&&reduce&&p<T1)done=Math.floor(p/T1*F.n);
/* 人：剑诀随剑势前指 */
setHold(cast?W??(F.kit.held?-50:-24)+Math.sin(t*1.5)*3:F.kit.body?W??54:-24+lean*2.2+(active?0:Math.sin(t*1.5)*2));setA('hero','transform',`translate(${(F.x0+dx).toFixed(1)} 176) rotate(${lean.toFixed(2)})`);setA('crjue','opacity',(active?.35+.25*Math.sin(t*8):.15).toFixed(2));
/* 剑：绕到树后时画在树的后面 */
for(const [id,on] of [['crsf',!back],['crsb',back]]){setA(id,'transform',`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${sa.toFixed(1)})`);setA(id,'opacity',on&&!(F.shot&&!active)?op.toFixed(2):0)}
setA('crtl','d',trail);setA('crtl','opacity',trail&&!back?.6:0);
if(sl){const s=k%2?-1:1,h=8*sl;setA('crsl','d',`M${TRX-58} ${cy-s*7}Q${TRX} ${cy-h-2} ${TRX+62} ${cy+s*6-4}Q${TRX} ${cy+h-1} ${TRX-58} ${cy-s*7}z`)}setA('crsl','opacity',(sl*.9).toFixed(2));
/* 断口：一剑比一剑深 */
const cut=done/F.n,fall=active&&p>=T1?clamp((p-T1)/(T2-T1),0,1):0,w1=F.w+1,nx=-w1+2*w1*cut;
setA('crnot','d',cut&&!fall?F.crush?`M${-w1} ${-CUTH-9}L${(nx-5).toFixed(1)} ${-CUTH-6}L${(nx-9).toFixed(1)} ${-CUTH-2}L${nx.toFixed(1)} ${-CUTH}L${(nx-7).toFixed(1)} ${-CUTH+3}L${(nx-4).toFixed(1)} ${-CUTH+6}L${-w1} ${-CUTH+7}z`:`M${-w1} ${-CUTH-3.4}L${nx.toFixed(1)} ${-CUTH}L${-w1} ${-CUTH+2.6}z`:'');setA('crcut','opacity',fall?1:0);if(P==='火'){const on=cut&&!reduce?1-ease((p-T2)/.08):0;setA('crnfg','transform',`translate(${(-w1*.5).toFixed(1)} ${-CUTH+2}) scale(.42)`);setA('crnfg','opacity',on.toFixed(2));if(on)fireRun('crnf',0,0,.5+.5*cut,t)}
/* 倒下：越倒越快，砸地弹一下 */
let an=0;if(fall){const hit=.72;an=fall<hit?84*Math.pow(fall/hit,2.6):84-7*Math.sin((fall-hit)/(1-hit)*Math.PI)*(1-(fall-hit)/(1-hit)*.5);if(fall>=hit&&crHit!==9){crHit=9;if(!reduce){for(const x of [500,532,562])smoke(x,178,'url(#crpd)',4,.75);leaves(540,150,38,14,F.lf,14);const st=document.getElementById('stage');if(st){st.style.transform='translate(0,2px)';setTimeout(()=>st.style.transform='',90)}}}}
const grow=active&&p<T0?ease(p/T0):1,gone=active?ease((p-.85)/.07):0,sway=reduce?0:Math.sin(t*1.1)*.5;
setA('tgt','transform',`translate(${TRX} 176) scale(${(.8+.2*grow).toFixed(3)})`);setA('tgt','opacity',grow.toFixed(2));
setA('crtop','transform',`translate(${(fall?F.w*fall*.5:0).toFixed(1)} ${(F.drop*(an/84)**2).toFixed(1)}) rotate(${(an+(fall?0:shake+sway)).toFixed(2)} ${fall?F.w:0} ${-CUTH})`);setA('crtop','opacity',(1-gone).toFixed(2));
made3(active?clamp((p-.86)/.12,0,1):0,520,164,120,t,reduce)}

/* 剑诀：没拿工具、隔空御物时的手 */
const jueArm=(c,rest=-24)=>toolArm(look(),`<circle id="crjue" cx="9" r="8" fill="${c}" opacity=".3"/><path d="M2 -1.6H11.5M2 1.2H11" stroke="#f1c9a5" stroke-width="2.3" stroke-linecap="round"/>`,rest);
/* 做一次要很久的（令符要几分钟）：画面按六秒左右一遍来回演，不放慢 */
const loopP=(a,p)=>{const d=a?dur(a):0;return d>12?(p*Math.round(d/6))%1:p};

/* ==== 掘矿：凌空砸石，砸下来的是自己的剑、轮、印，或本路的气劲 ==== */
const RKX=448;let crM=null;
const ROCK='M-40 0L-37 -20 -26 -36 -8 -47 14 -45 31 -31 40 -13 41 0z',RKCUT='M-2 -48L4 -36 -4 -26 5 -14 -2 -4 1 2';
function mineSvg(){const a=actOf('mine'),o=outItem('mine'),col=outCol('mine'),c=TOOLC[S.tools.mine||0];const kit=kitOf(1),kc=mixC(kit.c,'#ffffff',.25);crM={n:a&&dur(a)>4.8?4:hitsOf(a),col:hex3(col),kit,P:kit.P};
const half=(id,l)=>`<g id="${id}"><g clip-path="url(#cr${l?'rl':'rr'})"><path d="${ROCK}" fill="#5c6462"/><path d="M-37 -20L-26 -36 -8 -47 14 -45 2 -30 -14 -22z" fill="#7a8380"/><path d="M41 0L40 -13 31 -31 20 -16 24 0z" fill="#434a48"/><g transform="translate(-13 5) scale(.86)">${oreSvg(o,col)}</g></g><path d="${RKCUT}" stroke="#1c2020" stroke-width="2.4" fill="none" id="${id}e" opacity="0"/></g>`;
return `${BG('#0c1414','#1a2422')}<path d="M380 176l20-120 80-30 60 20 100 0v130z" fill="#2e3432"/><path d="M400 56l80-30 60 20M470 60l-14 40M560 80l10 44" stroke="#fff2" stroke-width="2" fill="none"/>${ground()}${workers()}${softDefs(col)}<defs><clipPath id="crrl"><path d="M-60 -90H-2V-48L4 -36 -4 -26 5 -14 -2 -4 1 6H-60z"/></clipPath><clipPath id="crrr"><path d="M60 -90H-2V-48L4 -36 -4 -26 5 -14 -2 -4 1 6H60z"/></clipPath></defs>
<ellipse cx="${RKX}" cy="178" rx="50" ry="6" fill="#000" opacity=".28"/><ellipse id="crsh" cx="${RKX}" cy="130" rx="24" ry="5" fill="#000" opacity="0"/>
<g id="tgt">${half('crra',1)}${half('crrb',0)}<path id="crck" d="${RKCUT}M4 -36L18 -31M-4 -26L-19 -19M5 -14L20 -7" stroke="#ffe9a0" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="58" stroke-dashoffset="58"/></g>
<g id="hero" transform="translate(326 176)">${kit.P==='水'?kitOf().arm:kit.arm}</g>
<path id="crbe" d="" fill="${kc}" opacity="0"/><g id="crseal">${dropArt(kit)}</g>
<g id="crray">${rays('crr',col)}</g><g id="crout" opacity="0">${itemIn(o,34)}</g><g id="fx"></g>`}
function mineFrame(now,t,p,active,reduce){const F=crM;if(!F)return;const T0=.05,T1=.7,AT=.6,TOP=64,HIT=113;
let y=active?TOP:96+Math.sin(t*2)*3,x=active?RKX:392,s=active?1.5:1,r=active?0:Math.sin(t*1.3)*4,done=0,lean=0,jolt=0,gl=0;
if(active&&!reduce&&p<T1){const u=clamp((p-T0)/(T1-T0),0,.9999),[ph,dn]=beats(u,F.n,AT,i=>{sparks(RKX,128,F.kit.C[1],10);leaves(RKX,128,24,6,['#7a8380','#5c6462',F.col],6);smoke(RKX-34,174,'url(#crpd)',2,.6);smoke(RKX+34,174,'url(#crpd)',2,.6)});done=dn;
if(ph<.45)y=TOP-8*ease(ph/.45);else if(ph<AT){const f=(ph-.45)/(AT-.45);y=TOP-8+(HIT-TOP+8)*f*f;gl=f}else{const f=(ph-AT)/(1-AT);y=f<.25?HIT:HIT+(TOP-HIT)*ease((f-.25)/.75);jolt=Math.exp(-f*8)*Math.sin(f*40)*2.2;gl=1-f*3}
lean=ph<.45?-3*ease(ph/.45):ph<AT?-3+8*(ph-.45)/(AT-.45):5*(1-ease((ph-AT)/(1-AT)*1.5))}
else if(active){if(p>=T1)done=F.n;else done=Math.floor(p/T1*F.n);crP=p}
if(F.P==='金')setA('crspn','transform',`rotate(${reduce?0:(t*600%360).toFixed(0)})`);setA('crseal','opacity',active||F.kit.fly&&F.kit.own?1:.0);setA('crseal','transform',`translate(${x} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s})`);setA('crbe','opacity',(clamp(gl,0,1)*.35).toFixed(2));setA('crbe','d',`M${RKX-22} ${TOP-14}H${RKX+22}L${RKX+24} ${(y-18).toFixed(1)}H${RKX-24}z`);
setA('crsh','opacity',active&&done<F.n?clamp((y-TOP)/80,0,.5).toFixed(2):0);
kitHold(F.kit,lean+(active?0:Math.sin(t*1.5)));setA('hero','transform',`translate(326 176) rotate(${lean.toFixed(2)})`);setA('crjue','opacity',(active?.35+.25*Math.sin(t*8):.15).toFixed(2));
const open=active&&p>=T1?ease((p-T1)/.09):0,gone=active?ease((p-.88)/.08):0,grow=active&&p<T0?ease(p/T0):1;
if(open&&crHit!==9){crHit=9;if(!reduce){smoke(RKX,170,'url(#crpd)',9,1.1);sparks(RKX,140,F.col,9)}}else if(!open&&crHit===9)crHit=-1;
setA('tgt','transform',`translate(${(RKX+jolt).toFixed(1)} ${(176+26*(1-grow)).toFixed(1)})`);setA('tgt','opacity',grow.toFixed(2));
for(const [id,d] of [['crra',-1],['crrb',1]]){setA(id,'transform',`translate(${(d*15*open).toFixed(1)} 0) rotate(${(d*20*open).toFixed(1)} ${d*34} 0)`);setA(id,'opacity',(1-gone).toFixed(2));setA(id+'e','opacity',open?1:0)}
setA('crck','stroke-dashoffset',(58*(1-done/F.n)).toFixed(1));setA('crck','opacity',done&&!open?.9:0);
made3(active?clamp((p-.76)/.2,0,1):0,RKX,158,104,t,reduce)}

/* ==== 制符：凌空画符、抄纸、研墨 ==== */
let crU=null;
const FUX=412,FUY=92;/* 符悬在哪 */
const FUP={frm:'M-24 -37H24V37H-24z',lt:'M-9 -29H9M-9 -25H9',ser:'M-21 -10H21V0H-21V10H21V20H-21',tail:'M-15 27q15 8 30 0M0 25v9'};
const lowTable=(x,w)=>`<g transform="translate(${x} 176)"><path d="M${-w} -21h${2*w}l-3 6h${6-2*w}z" fill="#8a5f38"/><path d="M${-w+3} -15h${2*w-6}v3h${6-2*w}z" fill="#5a3a22"/><path d="M${-w+8} -12h6l-3 12h-6zM${w-8} -12h-6l3 12h6z" fill="#6a452a"/></g>`;
const F0=k=>k.P==='剑'?.72:.5;
/* 手里的家什：拳掌腿自己拿着；其余隔空御使，家什裹着一层气，人掐诀或挥着自己的兵器 */
const fuTool=(kit,h,rest)=>kit.body?`<g id="hero" transform="translate(318 176)">${hero('tool')}${toolArm(look(),h,rest)}</g>`:`<g id="hero" transform="translate(310 176)">${kit.arm}</g><g id="crfl"><path d="M0 0H36" stroke="${kit.c}" stroke-width="17" stroke-linecap="round" opacity=".25"/>${h}</g>`;
const fuHold=(F,W,d,t)=>{if(F.kit.body)setHold(W,d);else{setA('crfl','transform',`translate(${(336+(d||0)).toFixed(1)} ${(148+Math.sin(t*2)).toFixed(1)}) rotate(${W.toFixed(1)})`);kitHold(F.kit,(W+26)*.1)}};
function fuSvg(){const a=actOf('fu')||[...ACT.fu].reverse().find(x=>!canDo(x,1))||ACT.fu[1],o=a.out?Object.keys(a.out)[0]:'',it=ITEMS[o]||ITEMS.fu_huo,nm=o?it.n:'',col=hex3(it.c),kind=/纸$/.test(nm)?'zhi':/墨$/.test(nm)?'mo':'fu';const kit=kitOf(1);crU={kind,col,o,kit,P:kit.P};
const H=(arm)=>`<g id="hero" transform="translate(318 176)">${hero('tool')}${arm}</g>`,end=`<g id="crray">${rays('crr',col)}</g><g id="crout" opacity="0">${o?itemIn(o,32):''}</g><g id="fx"></g>`;
if(kind==='zhi'){/* 竹帘入浆，捞起一层，揭到纸垛上 */const pp=mixC('#f6ecc8',col,.3);crU.pp=pp;
return `${scenery()}${softDefs(col)}<g transform="translate(386 176)"><ellipse cx="0" cy="-25" rx="38" ry="6" fill="#4a3320"/><ellipse id="crwat" cx="0" cy="-23.5" rx="34" ry="4.6" fill="${mixC('#dfe8d8',col,.18)}"/></g>${fuTool(kit,`<g><path d="M-3 0H46" stroke="#7a5a2a" stroke-width="3.4" stroke-linecap="round"/><path d="M12 -2.6H44v5.2H12z" fill="#c9a860"/><path d="M16 -2.6v5.2M21 -2.6v5.2M26 -2.6v5.2M31 -2.6v5.2M36 -2.6v5.2M41 -2.6v5.2" stroke="#8a6a32" stroke-width="1"/><path id="crwet" d="M13 -5H43v3H13z" fill="${pp}" opacity="0"/></g>`,-26)}
<g>${pool('crdr',4,k=>`<path id="${k}" d="M0 -3q2.4 4 0 5.4q-2.4 -1.4 0 -5.4z" fill="#dfeef6" opacity="0"/>`)}</g><g transform="translate(386 176)"><path d="M-38 -25A38 6 0 0 0 38 -25L33 0H-33z" fill="#7a5232"/><path d="M-36.6 -16q36 7 73.2 0" stroke="#4a4f58" stroke-width="2.2" fill="none"/></g>
${lowTable(476,34)}<g transform="translate(476 155)">${[0,1,2,3].map(i=>`<path d="M-24 ${-i*2.6}h48v-2.6h-48z" fill="${i%2?pp:mixC(pp,'#8a6a32',.22)}"/>`).join('')}</g><g id="crsht" opacity="0"><path d="M-24 0h48v-3h-48z" fill="${pp}"/><ellipse cy="-1" rx="30" ry="7" fill="${col}" opacity=".18"/></g>${end}`}
if(kind==='mo'){return `${scenery()}${softDefs(col)}<path d="M326 170h96l-4 7h-88z" fill="#8a5f38"/><path d="M330 177h88l-2 3h-84z" fill="#5a3a22"/><g transform="translate(364 171)"><path d="M-26 0l4 -7h44l4 7z" fill="#3a3f48"/><ellipse cy="-7" rx="22" ry="4.4" fill="#22252c"/><ellipse id="ink" cy="-7" rx="8" ry="2" fill="${mixC('#15151c',col,.3)}"/><path id="crsw" d="M-9 -7q9 -3 18 0" stroke="${mixC(col,'#ffffff',.3)}" stroke-width="1.4" fill="none" opacity="0"/></g><g transform="translate(404 171)"><path d="M-7 0q-4 -9 3 -12v-3h8v3q7 3 3 12z" fill="#8fc4b2"/><path d="M-5 -15h10" stroke="#4f8a78" stroke-width="2.4"/></g>
${fuTool(kit,`<g><path d="M1 -4.4H27v8.8H1z" fill="#1c1c26" stroke="#4a4a5a" stroke-width=".8"/><path d="M6 -4.4v8.8M10 -4.4v8.8" stroke="#f2b632" stroke-width="1.6"/></g>`,40)}
<g>${pool('crdr',7,k=>`<circle id="${k}" r="2.6" fill="${mixC('#4a4a62',col,.6)}" opacity="0"/>`)}</g>${end}`}
const ch=FUCH[o]||it.ch||(nm||'符')[0],ink=['fu_huo','fu_lei','fu_wl'].includes(o)?'#d0303a':mixC(col,'#7a1410',hsl(col)[2]>.6?.55:.15);crU.ink=ink;
return `${scenery()}${softDefs(col)}<defs><mask id="crmk" maskUnits="userSpaceOnUse" x="-30" y="-20" width="60" height="50"><path id="crser" d="${FUP.ser}" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/></mask></defs>${lowTable(420,58)}
<g transform="translate(420 155)"><path d="M-8 0h34v-2.4h-34zM-6 -2.4h34v-2.4h-34zM-8 -4.8h34v-2.4h-34z" fill="#e8c65a" stroke="#b8923a" stroke-width=".5"/><path d="M-46 0l3 -5h22l3 5z" fill="#3a3f48"/><ellipse cx="-32" cy="-5" rx="9" ry="2" fill="${ink}"/><path d="M36 0v-9h10v9z" fill="#b3261e"/><path d="M38 -9q3 -6 6 0z" fill="#d8b04a"/></g>
<ellipse id="crhal" cx="${FUX}" cy="${FUY}" rx="50" ry="56" fill="url(#crgl)" opacity="0"/>
<g id="crtal"><path d="M-30 -43H30V43H-30z" fill="#f2d36b" stroke="#b8923a"/><path d="M-30 -43H30v5H-30z" fill="#fff" opacity=".18"/>
<path id="cr_frm" d="${FUP.frm}" fill="none" stroke="${ink}" stroke-width="1.8"/><path id="cr_lt" d="${FUP.lt}" fill="none" stroke="${ink}" stroke-width="2.2"/><g mask="url(#crmk)"><text x="0" y="18" font-size="36" font-weight="700" fill="${ink}" text-anchor="middle">${ch}</text></g><path id="cr_tail" d="${FUP.tail}" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
<g id="crstm" transform="translate(16 28)" opacity="0"><path d="M-7 -7H7V7H-7z" fill="#c0281e"/><path d="M-4 -4v8M0 -4v8M4 -4v8M-4 0h8" stroke="#f6dfa0" stroke-width="1.3" fill="none"/></g>
<circle id="crtip" r="5.4" fill="${kit.C[1]}" opacity="0"/><circle id="crtip2" r="2" fill="#fff" opacity="0"/></g>
${(x=>x[0]==='1'?H(x.slice(1)):`<g id="hero" transform="translate(318 176)">${x}</g>`)(kit.body?(HOLD[kit.L.wt]==='hand'&&kit.L.wkey?hero('arm')+weaponArm(kit.L,-46):'1'+toolArm(look(),`<circle cx="9" r="8" fill="${kit.c}" opacity=".4"/><path d="M2 0H12" stroke="#f1c9a5" stroke-width="2.6" stroke-linecap="round"/>`,-46)):kit.fly||kit.held?kit.arm:'1'+toolArm(look(),`<path d="M-7 0H21" stroke="#7a5232" stroke-width="3" stroke-linecap="round"/><path d="M-9 0h4" stroke="#d8b04a" stroke-width="3.6"/><path d="M20 -2.8Q29 -3 35 0 29 3 20 2.8z" fill="${ink}"/><path d="M19 -2.8h3.4v5.6H19z" fill="#f4ead0"/>`,-46))}<path id="crln" d="" stroke="${mixC(kit.c,'#ffffff',.3)}" stroke-width="${kit.body?4:2.4}" stroke-linecap="round" fill="none" opacity="0"/>${kit.fly?`<g id="crpen">${flyArt(kit,F0(kit))}</g>`:''}${end}`}
function fuFrame(now,t,p0,active,reduce){const F=crU;if(!F)return;const p=active?loopP(ALLACT[S.act.id],p0):0;
if(p<crP-.2)crHit=-1;crP=p;const once=(k,at,fn)=>{if(active&&p>at&&crHit<k){crHit=k;if(!reduce)fn()}};
if(F.kind==='zhi'){/* 入浆、捞起滴水、揭纸上垛 */
const W=!active?-26:p<.2?-26+36*ease(p/.2):p<.36?10+Math.sin((p-.2)/.16*9.4)*3*(reduce?0:1):p<.52?10-40*ease((p-.36)/.16):p<.7?-30:-30+4*ease((p-.7)/.3),ln=active?(p<.36?6*ease(p/.2):6*(1-ease((p-.36)/.16))):0;
fuHold(F,W,0,t);setA('hero','transform',`translate(${F.kit.body?318:310} 176) rotate(${(ln*(F.kit.body?1:.4)).toFixed(2)})`);once(1,.17,()=>sparks(386,150,'#e6f2f4',6));once(2,.92,()=>burst(476,146,F.col,5));
setA('crwet','opacity',active&&p>.3&&p<.6?1:0);setA('crwat','transform',active&&p>.12&&p<.5&&!reduce?`translate(0 ${(Math.sin(t*22)*.7).toFixed(2)})`:'');
for(let i=0;i<4;i++){const f=(t*1.9+i/4)%1;setA('crdr'+i,'transform',`translate(${352+i*6} ${(136+f*16).toFixed(1)})`);setA('crdr'+i,'opacity',active&&p>.42&&p<.66&&!reduce?(1-f).toFixed(2):0)}
const f=clamp((p-.6)/.24,0,1),q=arc(356,130,476,146,24,ease(f));setA('crsht','transform',`translate(${q[0].toFixed(1)} ${(q[1]).toFixed(1)}) rotate(${(-28*(1-f)).toFixed(1)})`);setA('crsht','opacity',active&&p>.6?1:0);made3(active?clamp((p-.86)/.13,0,1):0,476,144,110,t,reduce);return}
if(F.kind==='mo'){/* 一圈圈研，墨越研越多；墨珠跃起，凝成一锭 */
const g=active&&p<.72,w=g&&!reduce?t*9:0;fuHold(F,30+Math.sin(w)*6,Math.cos(w)*1.5,t);setA('hero','transform',`translate(${((F.kit.body?318:310)+(g&&!reduce?Math.cos(w)*1.6:0)).toFixed(1)} 176) rotate(${(g?4+Math.sin(w)*1.5:active?0:3).toFixed(2)})`);
const m=active?clamp(p/.72,0,1)*(1-.8*ease((p-.74)/.12)):.15;setA('ink','rx',(7+13*m).toFixed(1));setA('ink','ry',(1.8+2*m).toFixed(1));setA('crsw','opacity',g?.6:0);setA('crsw','transform',`translate(${(Math.cos(w)*4).toFixed(1)} ${(Math.sin(w)*1.4).toFixed(1)})`);
for(let i=0;i<7;i++){const f=clamp((p-.73-i*.012)/.12,0,1),q=arc(364+(i-3)*4,163,446,112,26+i*3,ease(f));setA('crdr'+i,'transform',`translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})`);setA('crdr'+i,'opacity',f>0&&f<1?1:0)}
made3(active?clamp((p-.84)/.14,0,1):0,446,114,106,t,reduce);return}
/* 画符：起纸、画框、敕令、正字、符脚、落印。笔尖的光点沿真笔画走，字跟着笔尖显出来 */
const SEG=[['cr_frm',.09,.27],['cr_lt',.29,.34],['crser',.37,.7],['cr_tail',.72,.8]];let tip=null;
for(const [id,a,b] of SEG){const e=document.getElementById(id);if(!e)return;const L=e._len||(e._len=e.getTotalLength()),f=clamp((p-a)/(b-a),0,1);e.setAttribute('stroke-dasharray',L.toFixed(1)+' '+(L+20).toFixed(1));e.setAttribute('stroke-dashoffset',(L*(1-f)).toFixed(1));e.setAttribute('stroke-opacity',f>0?1:0);if(active&&p>=a-.025&&p<=b+.01){const q=e.getPointAtLength(L*f);tip=[q.x,q.y]}}
const up=active?ease(p/.08):1,fin=active?ease((p-.88)/.12):0,ty=active?FUY+52*(1-up)-8*fin:FUY+(reduce?0:Math.sin(t*1.6)*2);
setA('crtal','transform',`translate(${FUX} ${ty.toFixed(1)}) scale(${((.55+.45*up)*(1+.08*Math.sin(fin*Math.PI))).toFixed(3)} ${(.12+.88*up).toFixed(3)})`);
for(const i of ['crtip','crtip2']){setA(i,'opacity',tip?(i==='crtip'?.55:1):0);if(tip)setA(i,'transform',`translate(${tip[0].toFixed(1)} ${tip[1].toFixed(1)})`)}
const hx=331,hy=148,want=tip?Math.atan2(ty+tip[1]-hy,FUX+tip[0]-hx)*57.3:-40+Math.sin(t*1.5)*2;F.w=F.w==null?want:F.w+(want-F.w)*.35;setHold(F.w);
/* 法宝当笔：剑尖点着笔画走，轮、珠、印贴着笔尖转；没离手的，从手上（兵器上）牵一道气到笔尖。拳掌腿以指代笔 */
{const X=tip?FUX+tip[0]:0,Y=tip?ty+tip[1]:0,a=F.w/57.3,rr=F.kit.held?40:16;if(F.kit.fly){const T=tip?[X-17,Y-15]:[352,92+(reduce?0:Math.sin(t*2)*3)],q=F.pn&&!reduce?F.pn:T;F.pn=[q[0]+(T[0]-q[0])*.4,q[1]+(T[1]-q[1])*.4];setA('crpen','transform',`translate(${F.pn[0].toFixed(1)} ${F.pn[1].toFixed(1)}) rotate(${F.P==='剑'?(tip?41:-60):F.P==='金'?(reduce?0:t*420%360).toFixed(0):0})`)}
const x0=hx+Math.cos(a)*rr,y0=hy+Math.sin(a)*rr;setA('crln','d',tip&&!F.kit.fly?`M${x0.toFixed(1)} ${y0.toFixed(1)}Q${((x0+X)/2).toFixed(1)} ${((y0+Y)/2+7*Math.sin(t*6)).toFixed(1)} ${X.toFixed(1)} ${Y.toFixed(1)}`:'');setA('crln','opacity',tip&&!F.kit.fly?.7:0)}
setA('hero','transform',`translate(318 176) rotate(${(tip?1.5+Math.sin((F.w+45)*.12)*1.2:0).toFixed(2)})`);
const st=active?clamp((p-.83)/.04,0,1):0;setA('crstm','opacity',st?1:0);setA('crstm','transform',`translate(16 28) scale(${(2.4-1.4*ease(st)).toFixed(2)})`);once(5,.87,()=>sparks(FUX+16,FUY+28,'#ff8a5a',6));
setA('crhal','opacity',(active?(tip?.12:0)+.75*fin:.08).toFixed(2));setA('crhal','cy',ty.toFixed(1))}

/* ==== 傀儡术：牵丝拼傀 ==== */
let crK=null;const KPX=424;
/* 各部件：[编号, 装好后的位置, 散在地上时的位置和转角] */
const KPT=[['l',0,-11,506,170,90],['t',0,-36,540,166,24],['a',-21,-36,388,172,80],['b',21,-36,572,172,-70],['h',0,-62,474,166,-24],['c',0,-37,452,168,0]];
function kuiSvg(){const a=actOf('kui'),u=a&&a.pup,c=hex3(u?(u.corpse?'#5a7a5a':['#b9874a','#b9874a','#7a8290','#a8e4ff','#ffd76a','#f2b632'][u.tier]):'#b9874a'),d=mixC(c,'#1a1410',.4),l=mixC(c,'#ffffff',.3);const kit=kitOf(1),thr=!kit.fly&&!kit.body||kit.P==='水'||kit.P==='土';crK={c,kit,P:kit.P,thr};
const A={l:`<path d="M-12 -11h9V7h-9zM3 -11h9V7H3z" fill="${d}"/><path d="M-14 6h13v5h-13zM1 6h13v5H1z" fill="${c}"/><path d="M-12 -2h9M3 -2h9" stroke="${l}" stroke-width="1.6"/>`,
t:`<path d="M-15 -14Q0 -19 15 -14L12 14H-12z" fill="${c}"/><path d="M-15 -14Q0 -19 15 -14l-.8 6Q0 -12 -14.2 -8z" fill="${l}"/><circle r="7" cy="-1" fill="${d}"/><path d="M-12 9h24" stroke="${d}" stroke-width="2"/>`,
a:`<circle cy="-11" r="5" fill="${l}"/><path d="M-3.4 -8h6.8l-1 14h-4.8z" fill="${d}"/><circle cy="9" r="4.4" fill="${c}"/>`,
h:`<path d="M-11 -7Q-11 -11 -7 -11H7Q11 -11 11 -7V6Q11 10 7 10H-7Q-11 10 -11 6z" fill="${c}"/><path d="M-11 -5H11v-2Q11 -11 7 -11H-7Q-11 -11 -11 -7z" fill="${l}"/><path d="M-3 -11h6l-1 -6h-4z" fill="${d}"/><circle cy="-18" r="2.6" fill="#d0303a"/><path d="M-7.4 -1.5h5.4v4h-5.4zM2 -1.5h5.4v4H2z" fill="#1a1410"/><path d="M-4 6h8" stroke="${d}" stroke-width="1.6"/>`,
c:`<path d="M0 -5.4L4.8 0 0 5.4 -4.8 0z" fill="#e8404a" stroke="#ffd0c0" stroke-width="1"/>`};A.b=A.a;
return `${scenery()}${softDefs('#ff8a6a')}<ellipse cx="${KPX}" cy="178" rx="30" ry="5" fill="#000" opacity=".25"/>
<g id="crpup"><g id="crglw" opacity="0"><ellipse cy="-40" rx="52" ry="58" fill="url(#crgl)"/></g>${KPT.map(k=>`<g id="crk_${k[0]}">${A[k[0]]}</g>`).join('')}<g id="creye" opacity="0"><path d="M-7.4 -63.5h5.4v4h-5.4zM2 -63.5h5.4v4H2z" fill="#9ff4ff"/></g></g>
<g fill="none" stroke="${mixC(kit.C[1],'#ffffff',.2)}" stroke-width="${kit.P==='木'?2.6:1.5}">${pool('crth',KPT.length,k=>`<path id="${k}" opacity="0"/>`)}</g>
<g id="hero" transform="translate(306 176)">${thr?kitOf().arm:kit.arm}</g>${thr?'':`<g id="crcar" opacity="0">${kit.fly?flyArt(kit,.85):`<g transform="scale(.8)">${PROJ[kit.P]}</g>`}</g>`}<g id="fx"></g>`}
function kuiFrame(now,t,p,active,reduce){const F=crK;if(!F)return;const n=KPT.length,W=.74/n,LIT=.79;if(p<crP-.2)crHit=-1;crP=p;
const hx=330,hy=140,wake=active?clamp((p-LIT)/.05,0,1):0,jf=active?clamp((p-.86)/.12,0,1):0,jump=reduce?0:Math.sin(jf*Math.PI)*15,sq=jf>0&&jf<1?1+.06*Math.sin(jf*Math.PI):1;let ty=0,car=null;
KPT.forEach(([k,ax,ay,gx,gy,gr],i)=>{const f=active?clamp((p-.02-i*W)/(W*.86),0,1):0,e=ease(f),q=arc(gx,gy,KPX+ax,176+ay,36,e),wob=f>0&&f<1&&!reduce?Math.sin(t*13)*3*(1-f):0;const wave=k==='b'&&jf>0?-150*Math.sin(Math.min(1,jf*1.15)*Math.PI):0;
setA('crk_'+k,'transform',`translate(${(q[0]-KPX).toFixed(1)} ${(q[1]-176).toFixed(1)}) rotate(${(gr*(1-e)+wob).toFixed(1)})${wave?` rotate(${wave.toFixed(1)} 0 -11)`:''}`);
/* 装上那一下 */if(f>=1&&crHit<i){crHit=i;if(!reduce){sparks(KPX+ax,176+ay,'#ffe9a0',5);if(k==='c')anim(320,`<circle cx="${KPX}" cy="139" r="8" fill="none" stroke="#ff9a8a" stroke-width="3"/>`,(z,g)=>{g.firstChild.setAttribute('r',(8+38*z).toFixed(1));g.setAttribute('opacity',(1-z).toFixed(2))})}}
/* 牵丝：正在动的那件绷得最亮 */const mov=f>0&&f<1,mx=(hx+q[0])/2,sag=mov?-8:10+Math.sin(t*2+i)*2;if(mov&&!F.thr)car=[q[0],q[1],f];setA('crth'+i,'d',`M${hx} ${hy}Q${mx.toFixed(1)} ${((hy+q[1])/2+sag).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`);setA('crth'+i,'opacity',active&&F.thr?((mov?.95:f>=1?.35:0)*(1-wake)).toFixed(2):0);if(mov)ty=(q[1]-150)*.35});
/* 剑和轮托着部件飞；拳掌腿一道气劲把部件推过去 */if(!F.thr){const fl=F.kit.fly;if(car){setA('crcar','transform',fl?`translate(${car[0].toFixed(1)} ${(car[1]+17).toFixed(1)}) rotate(${F.P==='金'?(reduce?0:t*500%360).toFixed(0):180})`:`translate(${(car[0]+30).toFixed(1)} ${car[1].toFixed(1)}) scale(-1 1)`);setA('crcar','opacity',clamp(Math.min(car[2],1-car[2])*9,0,.95).toFixed(2))}else if(fl&&F.kit.own){setA('crcar','transform',`translate(352 ${(104+(reduce?0:Math.sin(t*2)*3)).toFixed(1)}) rotate(-20)`);setA('crcar','opacity',1)}else setA('crcar','opacity',0)}
setA('crpup','transform',`translate(${KPX} ${(176-jump).toFixed(1)}) scale(${(2-sq).toFixed(3)} ${sq.toFixed(3)})`);setA('creye','opacity',wake.toFixed(2));setA('crglw','opacity',(wake*(.85-.4*jf)).toFixed(2));
F.w=(F.w||0)+(ty-(F.w||0))*.25;if(F.kit.body)setHold(54-(car?26*Math.sin(car[2]*Math.PI):0));else setHold(F.kit.rest+F.w+(active?0:Math.sin(t*1.5)*2));setA('hero','transform',`translate(306 176) rotate(${(active?clamp(-F.w*.12,-3,3):0).toFixed(2)})`);setA('crjue','opacity',(active&&!wake?.35+.25*Math.sin(t*8):.12).toFixed(2))}

/* ==== 灵田 ====
   水修行雨、木修催生、火修撒草木灰、土修添灵壤，各从手里的兵器上引一小片云；剑修、金修用自己的剑和轮松土；拳修隔空震土；掌修掌心落雨；腿修提着葫芦轻身跑着浇 */
const FARMD={火:['#ff9a4a','M0 -2.4L2 0 0 2.4 -2 0z'],水:['#a8dcff',''],木:['#a8e27c','M0 0Q1 -5 6 -5 6 1 0 0z'],土:['#c8a06a','M-2.4 -1L0 -2.6 2.6 0 0 2.4z'],掌:['#a8dcff',''],腿:['#a8dcff','']};
let crG=null;
function farmSvg(){syncPlots();const n=Math.min(8,S.farm.length),X=Array.from({length:n},(_,i)=>n===1?360:n<=4?360+(i-(n-1)/2)*96:150+i*(420/(n-1)));const kit=kitOf(),P=kit.P,D=FARMD[P],till=!D;crG={n,X,at:null,kit,P,till};
return `${BG()}<path d="M0 156Q160 148 320 154T640 150V220H0z" fill="#6a4a2c"/><path d="M0 172Q320 164 640 170M0 208Q320 200 640 206" stroke="#523620" stroke-width="3" fill="none"/>${softDefs('#ffe9a0')}${workers()}
<g id="hero" transform="translate(300 178)"><g id="crhf">${P!=='腿'?kit.arm:hero('tool')+toolArm(look(),'<g transform="translate(4 0)"><path d="M-3 0H4" stroke="#6a4a2a" stroke-width="2.4"/><circle cx="8" r="5" fill="#d8a048"/><circle cx="17.5" r="7.4" fill="#d8a048"/><path d="M4 -3.4Q12.6 1.6 11.6 -4.4" stroke="#b3261e" stroke-width="2" fill="none"/><path d="M-1 -2h4.6v4H-1z" transform="translate(25 0)" fill="#8a5a24"/></g>',-34)}</g></g>
<g>${pool('crdr',9,k=>`<path id="${k}" d="${D&&D[1]||'M0 -3.4q2.6 4.4 0 6q-2.6 -1.6 0 -6z'}" fill="${D?D[0]:'#8a6240'}" opacity="0"/>`)}</g>
${X.map((x,i)=>`<g transform="translate(${x.toFixed(0)} 196)"><ellipse rx="34" ry="8.5" fill="#3a2414"/><ellipse cy="-1.6" rx="28" ry="5.6" fill="#50341e"/><ellipse id="crmst${i}" cy="-1.6" rx="28" ry="5.6" fill="#2a1a10" opacity="0"/><circle id="crrip${i}" cy="-26" r="30" fill="url(#crgl)" opacity="0"/><g id="crop${i}"></g></g>`).join('')}<g id="crcl" opacity="0">${till?`<g transform="scale(.62)">${dropArt(kit)}</g>`:P==='掌'?`<g transform="scale(1 .72)">${DROP.掌}</g>`:P==='腿'?'':`<g fill="${mixC(kit.C[1],'#ffffff',.35)}" opacity=".85"><circle cx="-15" r="8"/><circle cx="-3" cy="-5" r="11"/><circle cx="11" cy="-1" r="9"/><path d="M-20 2h38a5 5 0 0 1 -4 6h-30a5 5 0 0 1 -4 -6z"/></g>`}</g><g id="fx"></g>`}
const sprout=(f,c)=>{const h=8+34*f,k=.5+.6*f;return `<path d="M0 0Q${2*f} ${-h/2} 0 ${-h}" stroke="#3f8a63" stroke-width="${2+f*1.4}" fill="none"/>${[[.35,1,k],[.6,-1,k*.9],[.85,1,k*.7]].filter((_,i)=>f>i*.28).map(([y,d,s])=>`<path d="M0 0C${5*d} -9 ${14*d} -10 ${19*d} -7 ${15*d} 1 ${6*d} 3 0 0z" fill="${d>0?'#5fae6a':'#78c47e'}" transform="translate(0 ${-h*y}) scale(${s})"/>`).join('')}${f>.7?`<circle cy="${-h-2}" r="${(1.5+(f-.7)*12).toFixed(1)}" fill="${c}"/>`:`<path d="M0 ${-h}q-3 -5 0 -8q3 3 0 8z" fill="#9fdc9a"/>`}`};
function farmFrame(now,t,p,active,reduce){const F=crG;if(!F)return;const grow=[];
S.farm.slice(0,F.n).forEach((pl,i)=>{const g=document.getElementById('crop'+i);if(!g)return;const c=pl.seed&&CROPS[pl.seed],f=c?clamp(pl.t/c.t,0,1):0,key=c?pl.seed+(f>=1?'x':Math.floor(f*20)):'';/* 长了一截才重画 */if(g._k!==key){g._k=key;const col=c&&ITEMS[c.out].c;g.innerHTML=!c?'':f>=1?`<g transform="scale(1.06)">${herbSvg(c.out,col)}</g>`:sprout(Math.floor(f*20)/20,col)}
if(c&&f<1)grow.push(i);if(c)g.setAttribute('transform',reduce?'':`rotate(${(Math.sin(t*1.7+i*1.3)*(f>=1?2.4:3.4)).toFixed(2)})`);setA('crrip'+i,'opacity',c&&f>=1?(.35+.2*Math.sin(t*2.4+i)).toFixed(2):0)});
/* 挨个浇：走到一块地前，停下倒水，再去下一块；没有要浇的就站着看 */
const gap=F.P==='腿'?40:58,spot=i=>F.X[i]-gap;let x=F.at??spot(0),dir=1,walk=0,pour=0,tgt=-1;
if(grow.length&&!reduce){const T=4.4,k=Math.floor(t/T)%grow.length,f=t%T/T,to=spot(grow[k]);if(F.k!==grow[k]){F.k=grow[k];F.from=F.at??to}const d=to-F.from,w=clamp(Math.abs(d)/110/T,.0,.5);if(f<w){walk=1;x=F.from+d*ease(f/w);dir=d<0?-1:1}else{x=to;pour=clamp((f-w)*9,0,1)*clamp((1-f)*9,0,1);tgt=grow[k]}}else if(!grow.length)x=F.at??spot(Math.floor((F.n-1)/2));F.at=x;
setA('hero','transform',`translate(${x.toFixed(1)} ${(180-(walk?Math.abs(Math.sin(t*9))*(F.P==='腿'?13:3):0)).toFixed(1)}) rotate(${(walk?Math.sin(t*9)*1.8*dir:pour*3).toFixed(2)})`);setA('crhf','transform',`scale(${dir} 1)`);
if(F.P==='腿')setHold(-34+pour*52+(reduce?0:Math.sin(t*2)*1.5));else kitHold(F.kit,pour*(4+Math.sin(t*3))+(reduce?0:Math.sin(t*2)*.6));
/* 灵云、掌影停在苗上方；松土的在苗两边一下一下地扎 */
if(F.P!=='腿'){const cx=x+gap;let cy=126;if(F.till){const u=t*1.7,b=u%1,sd=Math.floor(u)%2?1:-.5,d=b<.45?1-ease(b/.45)*0-(b/.45)**3:b<.6?0:ease((b-.6)/.4);cy=182-26*clamp(d,0,1);if(F.P==='金')setA('crspn','transform',`rotate(${(t*600%360).toFixed(0)})`);setA('crcl','transform',`translate(${(cx+sd*24).toFixed(1)} ${cy.toFixed(1)})`);
for(let i=0;i<9;i++){const f=clamp((b-.45)/.5,0,1),v=(i-4)*4.4;setA('crdr'+i,'transform',`translate(${(cx+sd*24+v*f).toFixed(1)} ${(194-(16+i*5%9)*4*f*(1-f)).toFixed(1)})`);setA('crdr'+i,'opacity',pour>.8&&f>0&&f<1?.95:0)}}
else{setA('crcl','transform',`translate(${cx.toFixed(1)} ${(cy+Math.sin(t*2)*2).toFixed(1)})`);for(let i=0;i<9;i++){const f=(t*1.1+i/9)%1;setA('crdr'+i,'transform',`translate(${(cx+(i*5%9-4)*4.6+(F.P==='木'||F.P==='火'?Math.sin(f*6+i)*4:0)).toFixed(1)} ${(138+f*54).toFixed(1)}) rotate(${F.P==='水'||F.P==='掌'?0:(f*220+i*50).toFixed(0)})`);setA('crdr'+i,'opacity',pour>.8?(f>.9?0:.95):0)}}
setA('crcl','opacity',(pour*.95).toFixed(2))}
else for(let i=0;i<7;i++){const f=(t*1.6+i/7)%1;setA('crdr'+i,'transform',`translate(${(x+42+f*3+(i%3-1)*2.4*f).toFixed(1)} ${(163+f*f*31).toFixed(1)})`);setA('crdr'+i,'opacity',pour>.8?(f>.9?0:.95):0)}
for(let i=0;i<F.n;i++)setA('crmst'+i,'opacity',i===tgt?(.8*pour).toFixed(2):0)}


/* ==== 寻灵草 ====
   灵草藏在草窠里，寻着了先松开根土，再整株起出来。剑、轮绕根划一圈再托起；火水木土从兵器上引一道气松土；掌修掌心一吸；拳修、腿修震地，震三下草自己跳出来 */
let crHb=null;const HBX=430;
const HRBD={火:'st',水:'st',木:'st',土:'st',剑:'cut',金:'cut',掌:'suck',拳:'hit',腿:'hit'};
function herbScene(){const kit=kitOf(),P=kit.P,o=outItem('herb'),col=hex3(outCol('herb')),K=HRBD[P],D=FARMD[P];crHb={kit,P,K,col};
const g=(x,h,b,c)=>`<path d="M${x-3} 0Q${x-1+b*.4} ${-h*.6} ${x+b} ${-h} ${x+3+b*.3} ${-h*.5} ${x+3} 0z" fill="${c}"/>`;
return `${scenery()}${softDefs(col)}<ellipse cx="${HBX}" cy="178" rx="44" ry="6" fill="#000" opacity=".22"/><circle id="crhal" cx="${HBX}" cy="140" r="44" fill="url(#crgl)" opacity="0"/>
<g transform="translate(${HBX} 176)"><g id="crgb">${g(-34,26,-8,'#2f6a4a')}${g(-20,34,-5,'#3f8a63')}${g(20,32,6,'#2f6a4a')}${g(35,24,9,'#3f8a63')}</g></g>
${K==='cut'?'<g id="crob"></g>':''}<path id="crrg" d="M${HBX-32} 174A32 7 0 0 0 ${HBX+32} 174A32 7 0 0 0 ${HBX-32} 174z" stroke="${kit.C[1]}" stroke-width="3" fill="none" stroke-dasharray="150" stroke-dashoffset="150" opacity="0"/>
<g id="herb"><g id="crrt" opacity="0"><path d="M0 -2Q-5 6 -10 9M0 -2Q-1 8 -2 14M0 -2Q5 6 9 10" stroke="#c8a878" stroke-width="2" fill="none" stroke-linecap="round"/></g>${herbSvg(o,col)}</g>
<g transform="translate(${HBX} 176)"><path d="M-30 3Q-22 -8 -6 -7 0 -10 8 -7 24 -7 30 3z" fill="#5a3a22"/><path d="M-22 -1Q-10 -7 2 -6" stroke="#7a5232" stroke-width="2" fill="none"/><g id="crgf">${g(-26,17,-6,'#4a9a6a')}${g(-12,12,-3,'#3f8a63')}${g(14,14,4,'#4a9a6a')}${g(27,16,7,'#3f8a63')}</g></g>
${K==='st'?`<path id="crln" d="" stroke="${kit.C[1]}" stroke-width="${P==='木'?4:3}" stroke-linecap="round" fill="none" opacity="0"/>`:''}<g>${pool('crdr',9,k=>`<path id="${k}" d="${D&&D[1]||(K==='st'?'M0 -3.4q2.6 4.4 0 6q-2.6 -1.6 0 -6z':'M-2.4 -1L0 -2.6 2.6 0 0 2.4z')}" fill="${K==='st'?kit.C[1]:K==='suck'?kit.C[1]:'#8a6240'}" opacity="0"/>`)}</g>
<g id="hero" transform="translate(326 176)">${kit.arm}</g>${K==='st'?'':`<g id="crcl" opacity="0">${K==='cut'?flyArt(kit,.85):`<g transform="scale(${K==='suck'?.85:.72})">${DROP[P]}</g>`}</g>`}
<g id="crray">${rays('crr',col)}</g><g id="crout" opacity="0">${itemIn(o,32)}</g><g id="fx"></g>`}
function herbFrame(now,t,p,active,reduce){const F=crHb;if(!F)return;const T0=.1,T1=.62,K=F.K,w=active?clamp((p-T0)/(T1-T0),0,1):0,on=active&&w>0&&w<1&&!reduce;let hop=0,lean=active&&w>0&&w<1?2.5:0,rot=reduce?0:Math.sin(t*1.8)*2.4,show=0;
if(p<crP-.2)crHit=-1;if(K!=='hit'||!on)crP=p;
const up=active?ease((p-T1)/.2):0,q=arc(HBX,174,HBX-26,126,16,up);
if(K==='hit'){let y=0;if(on){const [ph]=beats(w*.999,3,.5,i=>{sparks(HBX-46,174,F.kit.C[1],7);leaves(HBX-10,172,20,2,['#8a6240','#5a3a22'],5+i*2)});y=ph<.5?-46*(1-(ph/.5)**2):0;show=ph<.5?1:clamp(1-(ph-.5)*4,0,1);const f=clamp((ph-.5)/.4,0,1);hop=Math.sin(f*Math.PI)*(5+5*Math.min(2,Math.floor(w*3)));rot+=Math.sin(f*18)*7*(1-f);lean=ph<.5?-2+7*(ph/.5)**2:5*(1-ease((ph-.5)*2))}
setA('crcl','transform',`translate(${HBX-48} ${(161+y).toFixed(1)})`)}
else if(K==='cut'){/* 绕根一圈半，再钻到根下托起来 */const th=Math.PI+w*9.42,bk=Math.sin(th)<0,x=HBX+36*Math.cos(th),y=168+8*Math.sin(th),idle=F.kit.own?1:0;let X=364+(reduce?0:Math.sin(t*1.3)*2),Y=106+(reduce?0:Math.sin(t*2)*3),a=-14;const g=active?ease((p-T0*.3)/(T0*.7)):0;
if(active&&p<T1){X+=(x-X)*g;Y+=(y-Y)*g;a=F.P==='金'?0:-14+(th*57.3+90+14)*g*0+(8+14)*g*(bk?-1:1)}else if(active){const b=ease((p-.84)/.1);X=q[0]+(X-q[0])*b;Y=q[1]+9+(Y-q[1]-9)*b;a=-14*b}
show=active?Math.max(idle,g*(1-(idle?0:ease((p-.84)/.08)))):idle;if(F.P==='金')a=reduce?0:t*600%360;setA('crcl','transform',`translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${a.toFixed(1)})`)}
else if(K==='suck'){show=active?ease(p/T0)*(1-ease((p-.8)/.08)):0;setA('crcl','transform',`translate(${HBX} ${(84+(reduce?0:Math.sin(t*5)*2)-10*up).toFixed(1)})`);hop=on?w*5+Math.sin(t*26)*1.2*w:0}
else{const a=(F.kit.rest+6)/57.3,rr=F.kit.held?42:16,x0=338+Math.cos(a)*rr,y0=148+Math.sin(a)*rr,x1=q[0],y1=q[1]-3,s=active?ease(p/T0)*(1-ease((p-.86)/.06)):0;setA('crln','d',`M${x0.toFixed(1)} ${y0.toFixed(1)}Q${((x0+x1)/2).toFixed(1)} ${(Math.min(y0,y1)-14+Math.sin(t*4)*5).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`);setA('crln','opacity',(s*(.55+(reduce?0:.2*Math.sin(t*9)))).toFixed(2));if(on)rot+=Math.sin(t*20)*2*w}
setA('crcl','opacity',show.toFixed(2));
/* 飞溅的土、往根上落的气 */
for(let i=0;i<9;i++){const f=(t*1.5+i/9)%1,v=(i-4)*7;let x,y,o=0;if(K==='st'){x=HBX+v*(1-f*.5);y=128+f*44;o=on?.9*(1-f*f):0}else if(K==='suck'){x=HBX+v*(1-f);y=172-f*70;o=on||up&&up<1?.85*Math.sin(Math.PI*f):0}else{x=HBX+v*(1+f);y=172-34*f*(1-f)*(1+i%3*.4);o=K==='cut'&&on&&w>.1?.9:0}setA('crdr'+i,'transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${F.P==='水'?0:(f*200+i*40).toFixed(0)})`);setA('crdr'+i,'opacity',o.toFixed(2))}
setA('crrg','stroke-dashoffset',(150*(1-w)).toFixed(1));setA('crrg','opacity',active&&w>0?(.85*(1-ease((p-T1)/.15))).toFixed(2):0);
if(active&&p>T1&&crHit!==9){crHit=9;if(!reduce){leaves(HBX,170,16,3,['#8a6240','#5a3a22',F.col],8);sparks(HBX,166,F.col,6)}}
const gone=active?ease((p-.84)/.06):0,grow=active?ease(p/.06):1;setA('herb','transform',`translate(${q[0].toFixed(1)} ${(q[1]-hop).toFixed(1)}) rotate(${(rot*(1-up*.6)).toFixed(1)}) scale(${(.35+.65*grow).toFixed(2)})`);setA('herb','opacity',(1-gone).toFixed(2));setA('crrt','opacity',up>.02?1:0);
setA('crhal','opacity',(.3+(active?.35*w:0)+(reduce?0:.12*Math.sin(t*2.6))-gone*.3).toFixed(2));for(const [id,k] of [['crgb',1],['crgf',1.5]])setA(id,'transform',reduce?'':`skewX(${(Math.sin(t*1.7+k)*4*k).toFixed(1)})`);
kitHold(F.kit,lean*1.4+(reduce?0:Math.sin(t*1.5)));setA('hero','transform',`translate(326 176) rotate(${(lean-3*up*(1-gone)).toFixed(2)})`);
made3(active?clamp((p-.85)/.14,0,1):0,HBX-26,122,102,t,reduce)}

/* ==== 布阵 ====
   人坐阵心不动，六处阵脚一处处落下：剑修插六道剑、金修落六轮、水珠土印火种灵木各镇一方，拳掌腿隔空砸出阵眼；阵脚齐了，阵纹连起来，阵光冲天 */
let crZ=null;
const ZNP=[0,1,2,3,4,5].map(i=>{const a=(-90+[0,2,4,3,5,1][i]*60)/57.3;return[320+150*Math.cos(a),166+33*Math.sin(a)]});
function zhenSvg(){const za=actOf('zhen'),o=za&&za.out?Object.keys(za.out)[0]:'',zc=o?hex3(ITEMS[o].c):'#c890ff',kit=kitOf(1),c=kit.C[1];crZ={kit,P:kit.P,o};
const art=kit.P==='剑'?`<g transform="translate(0 -16) rotate(90)">${flyArt(kit,.8)}</g>`:kit.P==='金'||kit.P==='水'||kit.P==='土'?`<g transform="translate(0 -15)">${flyArt(kit,.72)}</g>`:`<g transform="translate(0 -12) scale(.6)">${DROP[kit.P]}</g>`;
const node=i=>`<g transform="translate(${ZNP[i][0].toFixed(1)} ${ZNP[i][1].toFixed(1)})"><ellipse id="cznl${i}" rx="22" ry="7" fill="${c}" opacity="0"/><ellipse id="cznr${i}" rx="14" ry="4.4" fill="none" stroke="${c}" stroke-width="2" opacity="0"/><g id="czn${i}" opacity="0">${art}</g></g>`,bk=[0,1,2,3,4,5].filter(i=>ZNP[i][1]<166),ft=[0,1,2,3,4,5].filter(i=>ZNP[i][1]>=166);
return `${BG('#160f26','#251a3d')}${softDefs(zc)}<ellipse cx="320" cy="168" rx="205" ry="44" fill="#0b0716"/><g id="crback" opacity="0"><path d="M170 166L140 0H500L470 166z" fill="url(#crbm)"/></g><g transform="translate(320 166) scale(1 .22)"><circle id="zc1" r="150" fill="none" stroke="${zc}" stroke-width="5" stroke-dasharray="943" stroke-dashoffset="943"/><circle id="zc2" r="100" fill="none" stroke="${kit.C[1]}" stroke-width="4" stroke-dasharray="629" stroke-dashoffset="629"/><path id="zc3" d="M0 -150L130 75H-130Z M0 150L130 -75H-130Z" fill="none" stroke="#f2b632" stroke-width="4" stroke-dasharray="1600" stroke-dashoffset="1600"/></g>
${bk.map(node).join('')}<g transform="translate(320 140)">${SITTER('#8a5ad0')}</g>${ft.map(node).join('')}<g id="crray">${rays('crr',zc)}</g><g id="crout" opacity="0">${o?itemIn(o,30):''}</g><g id="fx"></g>`}
function zhenFrame(now,t,p0,active,reduce){const F=crZ;if(!F)return;const p=active?loopP(ALLACT[S.act.id],p0):0,stay=!F.kit.body,W=.1;if(p<crP-.2)crHit=-1;crP=p;const lit=active?ease((p-.82)/.06):0,end=active?ease((p-.95)/.05):0;
for(let i=0;i<6;i++){const f=active?clamp((p-.03-i*W)/W,0,1):0,d=clamp(f/.6,0,1),[x,y]=ZNP[i],hit=f>=.6;setA('czn'+i,'transform',`translate(0 ${(-(reduce?0:90)*(1-d*d)-(hit&&stay&&!reduce?Math.sin(t*2+i)*1.2+1.2:0)).toFixed(1)})`);setA('czn'+i,'opacity',!f?0:hit&&!stay?clamp(1-(p-.03-i*W-.06)/.05,0,1).toFixed(2):(clamp(d*3,0,1)*(1-end)).toFixed(2));
setA('cznl'+i,'opacity',hit?((.35+.35*lit+(reduce?0:.1*Math.sin(t*4+i)))*(1-end)).toFixed(2):0);const g=clamp((p-.03-i*W-.06)/.07,0,1);setA('cznr'+i,'rx',(14+26*g).toFixed(1));setA('cznr'+i,'ry',(4.4+8*g).toFixed(1));setA('cznr'+i,'opacity',hit&&g<1?(1-g).toFixed(2):0);
if(hit&&active&&crHit<i){crHit=i;if(!reduce)sparks(x,y-3,F.kit.C[1],6)}}
setA('zc1','stroke-dashoffset',(943*(1-clamp(p/.62,0,1))).toFixed(0));setA('zc2','stroke-dashoffset',(629*(1-clamp((p-.2)/.45,0,1))).toFixed(0));setA('zc3','stroke-dashoffset',(1600*(1-clamp((p-.62)/.2,0,1))).toFixed(0));
setA('crback','opacity',(lit*(1-end)*(.75+(reduce?0:.15*Math.sin(t*7)))).toFixed(2));made3(active?clamp((p-.84)/.14,0,1):0,320,62,42,t,reduce)}

/* ==== 御兽 ====
   驯练：主修的招收着力打过去，灵兽跃起躲开；喂养：从手上（兵器上）渡一道灵气进食盆；温养、化形：法宝或气劲绕着灵兽转 */
const YBX=390,YART=k=>k.fly?flyArt(k,.8):`<g transform="scale(.7)">${PROJ[k.P]}</g>`;
let crY=null;
/* 按动作名分画法，以后加新的不用再登记 */
const beastWay=a=>!a||!a.in||a.gear||/同修|共修/.test(a.n||'')?'train':/温养|化形|淬羽/.test(a.n||'')?'refine':'feed';
function beastSvg(){const b=S.beasts[0],ya=actOf('yushou'),yk=beastWay(ya),kit=kitOf(1),C=kit.C,orb=yk==='refine';crY={kit,P:kit.P,yk,b:!!b};
let ex='';if(yk==='feed'&&ya)ex=`<g transform="translate(340 176)"><circle id="crhal" cy="-16" r="26" fill="url(#crgl)" opacity="0"/><path d="M-18 -10h36l-5 10h-26z" fill="#8a6a42"/><path d="M-18 -10h36l-1.4 3h-33.200z" fill="#a8845a"/><g transform="translate(0 -17)">${itemIn(Object.keys(ya.in)[0],18)}</g></g>`;
const ob=id=>`<g id="${id}" opacity="0">${YART(kit)}</g>`,half=d=>`<path d="M${YBX-62} 140A62 16 0 0 ${d} ${YBX+62} 140" stroke="${C[1]}" stroke-width="3" fill="none" stroke-linecap="round" class="crrb" opacity="0"/>`;
return `${scenery()}${softDefs(C[1])}${b&&orb?half(1)+ob('crob'):''}<ellipse id="crsh" cx="${YBX}" cy="178" rx="36" ry="5" fill="#000" opacity="${b?.22:0}"/><g id="hero" transform="translate(250 176)">${b?(kit.fly&&kit.own&&(orb||yk==='train')?kit.arm:kit.fly?kitOf().arm:kit.arm):hero(false,false,false,'','front')}</g>
${b?`<g id="bst" transform="translate(${YBX} 176)"><g id="bsf"><g transform="translate(-40 -84) scale(1.25)">${bScene(b)}</g></g></g>`:''}${ex}${orb?ingrFloat(ya).replace('translate(392 112)',`translate(${YBX} 60)`):''}
${b&&orb?half(0)+ob('crof'):b&&yk==='train'?ob('crof'):''}${yk==='feed'?`<path id="crln" d="" stroke="${C[1]}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0"/>`:''}<g>${pool('crdr',6,k=>`<circle id="${k}" r="2.6" fill="${C[1]}" opacity="0"/>`)}</g><g id="fx"></g>`}
function beastFrame(now,t,p,active,reduce){const F=crY;if(!F||!F.b)return;const k=F.yk,mv=active&&!reduce;let bx=YBX,by=176,br=0,lean=0,d=reduce?0:Math.sin(t*1.5),hx=250;if(p<crP-.2)crHit=-1;crP=p;
if(k==='train'){const n=2,ph=mv?p*n%1:0,f=clamp((ph-.22)/.5,0,1),x=300+230*f,j=clamp((ph-.24)/.4,0,1);by-=mv?Math.sin(Math.PI*j)*52:Math.abs(d)*4;br=mv?-14*Math.sin(Math.PI*2*j):0;d=mv?(ph<.2?-3*ease(ph/.2):-3+11*ease((ph-.2)/.1)-8*ease((ph-.5)/.3)):d;lean=mv?d*.6:0;
const o=mv?clamp(f*9,0,1)*clamp((1-f)*6,0,1):0,own=F.kit.fly&&F.kit.own,bk=mv?ease((ph-.76)/.2):1;setA('crof','transform',f<1&&mv?`translate(${x.toFixed(1)} 158) rotate(${F.P==='金'?(t*700%360).toFixed(0):0})`:`translate(300 ${(108+(reduce?0:Math.sin(t*2)*3)).toFixed(1)}) rotate(${F.P==='剑'?-20:0})`);setA('crof','opacity',(f<1&&mv&&f>0?o:own?bk:0).toFixed(2));if(own&&mv&&f===0)setA('crof','opacity',1)}
else if(k==='refine'){const th=reduce?.8:t*(active?2.4:1),bk=Math.sin(th)<0,x=YBX+62*Math.cos(th),y=140+16*Math.sin(th);by-=(active?6+8*p:2)+(reduce?0:Math.sin(t*1.5)*3);for(const [id,on] of [['crof',!bk],['crob',bk]]){setA(id,'transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(.85+.15*Math.sin(th)).toFixed(2)})${F.P==='金'?` rotate(${(t*500%360).toFixed(0)})`:F.kit.fly&&F.P!=='剑'?'':` scale(${bk?1:-1} 1)`}`);setA(id,'opacity',on?(active?.95:.5):0)}
document.querySelectorAll('.crrb').forEach(e=>e.setAttribute('opacity',active?(.35+.4*p).toFixed(2):.15));setA('ingr','transform',`translate(${YBX} ${(56+(active?p*56:0)).toFixed(1)}) scale(${(1-(active?.5*p:0)).toFixed(2)})`);setA('ingr','opacity',active?(1-ease((p-.8)/.18)).toFixed(2):1);d=active?4+d:d;
for(let i=0;i<6;i++){const f=(t*.8+i/6)%1;setA('crdr'+i,'transform',`translate(${(YBX+(i-2.500)*15).toFixed(1)} ${(172-f*70).toFixed(1)})`);setA('crdr'+i,'opacity',mv?(Math.sin(Math.PI*f)*.8*p).toFixed(2):0)}}
else{/* 喂养：渡气入盆，灵兽低头吃 */const e=mv?Math.max(0,Math.sin(t*5))*10:0;bx=YBX+10-e*.6;by+=e*.4;br=-e*.8;const a=(F.kit.body?20:F.kit.rest+8)/57.3,rr=F.kit.held?40:15,x0=262+Math.cos(a)*rr,y0=148+Math.sin(a)*rr;setA('crln','d',`M${x0.toFixed(1)} ${y0.toFixed(1)}Q${((x0+340)/2).toFixed(1)} ${(126+(reduce?0:Math.sin(t*4)*5)).toFixed(1)} 340 158`);setA('crln','opacity',active?(.5+(reduce?0:.2*Math.sin(t*8))).toFixed(2):0);setA('crhal','opacity',active?.6:.15);d=active?6:d;
for(let i=0;i<6;i++){const f=(t*.9+i/6)%1,g=1-f,mx=(x0+340)/2;setA('crdr'+i,'transform',`translate(${(g*g*x0+2*g*f*mx+f*f*340).toFixed(1)} ${(g*g*y0+2*g*f*126+f*f*158).toFixed(1)})`);setA('crdr'+i,'opacity',mv?.9:0)}}
setA('bst','transform',`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${br.toFixed(1)})`);setA('crsh','cx',bx.toFixed(1));setA('crsh','rx',(36-(176-by)*.25).toFixed(1));kitHold(F.kit,d);setA('hero','transform',`translate(${hx.toFixed(1)} 176) rotate(${lean.toFixed(2)})`)}
