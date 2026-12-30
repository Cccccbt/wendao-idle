/* 万武归宗的出手画面（C 2026-12-30「应该四门根骨都有的，现在只有万剑」，两种里选了「漫天拳掌腿剑」）：拳、掌、腿、剑混着铺满天，一起砸下来，最后四色合成一击。
   零件是 js/moves.js 里的（patch.js 放出来的 MVK）；写进游戏时把这一段搬进 moves.js 的 MVA。 */
if(globalThis.MVK&&!LABV.miss.includes('画招的零件')){const {P,N,glow,ring,spray,cut,line,crack,dust,later,star,fist,palm,leg,blade,E3,IN,PAL}=MVK,{mKnock,hump}=PKIT,GY=176,M4=['拳','掌','腿','剑'];
/* 四色合成一击：四圈光往里收，再一齐炸开 */
const boom=(k=1)=>{glow(MX,MY-4,64*k,'#fff3c0',560);M4.forEach((p,i)=>ring(MX,MY-4,PAL[p][1],(60+i*13)*k,{n:1,dur:420+i*90,w:4.5}));P(540,[star(8,86*k,13,'#fff6d8')+star(8,50*k,12,'#fff',-22)],(i,f)=>[MX,MY-6,f*22,.2+E3(f)*.95,1-f*f]);spray(N(16,i=>`<path d="M12 0H-10" stroke="${PAL[M4[i%4]][1]}" stroke-width="3.4" stroke-linecap="round"/>`),{r:104*k,face:1,dur:560});ring(MX,GY,'#fff0c0',104*k,{flat:.22,w:5,n:2});crack();dust();mKnock(18)};
/* 漫天：拳、掌、腿、剑混在一起铺满天，再一齐砸下来 */
const DZW=(()=>{const S={拳:[()=>fist('#ffc890','#fff0dc','#d8743a'),0],掌:[()=>palm('#ffeec0','#dca04c'),90],腿:[()=>leg('#8fe6d6','#fff'),-90],剑:[()=>blade('#bcd8f4','#fff'),90]},n=34,T=1300,Z=i=>[1.25,.72,1,.8,1.4][i%5],
 at=i=>{const r=i%2,k=(i-r)/2;return [118+k*23+r*11,(r?74:40)-22*hump(k/16)+(i*7)%5*3]};
 return {h:'roar',t:780,sk:9,pre:()=>{P(T,N(n,i=>{const p=M4[(i+(i>>2))%4];return `<g transform="scale(${(p==='剑'?1.35:1)*Z(i)})" opacity="${Z(i)<.9?.72:1}">${S[p][0]()}</g>`}),(i,f)=>{const m=f*T,[X,Y]=at(i),b=i*9,ord=(i*11)%n,s=430+ord*13,g=sub(m,s,230),p=M4[(i+(i>>2))%4];if(m<b||g>=1)return null;const x1=MX-34+(i*17)%68,y1=MY-18+(i*13)%48,q=E3(sub(m,b,170));if(!g)return [X,Y-26*(1-q)+Math.sin(m/90+i)*1.6,0,1.35*q,q];const a=Math.atan2(y1-Y,x1-X)*57.3+S[p][1],e=IN(g);return [X+(x1-X)*e,Y+(y1-Y)*e,a*Math.min(1,g*4),1.35+.35*e,1]});
  /* 落下时拖的光 */P(T,N(n,i=>`<path d="M0 -2.4L-46 0 0 2.4z" fill="${PAL[M4[(i+(i>>2))%4]][1]}"/>`),(i,f)=>{const m=f*T,[X,Y]=at(i),g=sub(m,430+((i*11)%n)*13,230);if(g<=.1||g>=1)return null;const x1=MX-34+(i*17)%68,y1=MY-18+(i*13)%48,e=IN(g);return [X+(x1-X)*e,Y+(y1-Y)*e,Math.atan2(y1-Y,x1-X)*57.3,.4+e,.75]});
  N(7,i=>later(655+i*62,()=>{const c=PAL[M4[i%4]];P(200,[star(7,24,9,c[2],i*20)],(j,f)=>[MX-30+(i*23)%60,MY-16+(i*17)%44,0,.4+E3(f)*.7,1-f*f]);mKnock(5)}))},
 on:()=>later(330,()=>boom(1))}})()
MVA.dz_ww=DZW}
