/* ===================== 舞台动画 =====================
   规则：天地页（斩妖、秘境、宗门、洞府）点进去就切换舞台；其余页面舞台跟着「正在做的事」走。 */
const RM=matchMedia('(prefers-reduced-motion: reduce)');
/* 人物外观跟着装备走：九个部位都画在身上，eq 是各部位穿的是哪件 */
function look(){const w=eqG('weapon'),a=eqG('armor'),wb=w&&GEAR[w.b],ab=a&&GEAR[a.b],sc=typeof curSect==='function'&&inSect()?curSect().c:'#2f8f7a';
const yb=SLOTS.some(sl=>{const g=eqG(sl);return g&&GEAR[g.b].yb});
return {yb,sect:sc,robe:ab?(WEAR[a.b]?WEAR[a.b][0]:ab.c):'#e8f1f4',trim:sc,atier:ab?ab.tier:0,akey:a?a.b:'',
wkey:w?w.b:'',wc:wb?wb.c:'',wq:w?w.q:0,wtier:wb?wb.tier:0,wt:w?wtOf(w):'',eq:Object.fromEntries(SLOTS.map(sl=>[sl,eqG(sl)]).filter(x=>x[1]).map(([sl,g])=>[sl,{b:g.b,q:g.q}]))}}
/* 身上的穿戴：用法宝囊图标的那张图画到身上，外面罩成长袍。C 看图后定的样子：
   「同一套装备色调统一，其次服装要长袍，类似没穿的」「这四套风格我喜欢」（二到六阶成套打坐）。
   默认每件都用自己的颜色（C：「普通也不变色 可开关」）。玉简里打开「衣饰同色」（S.meta.wearHue）后，
   普通装备跟法衣走：三到六阶成套本来就同色，原样画；其余的把色相转到法衣那一色，深浅花样不变。高级法宝（isAdv）开着也用本色（规格 42）。
   WSET：普通装备每阶 [主色, 深色, 点缀色]；WEAR：高级法宝 [主色, 点缀色]，除兵器外新法宝都要补一行 */
const WSET=[,['#8fc4b2','#4f8a78','#eef6ea'],['#7f8c9a','#4c5866','#d3dae2'],['#cfe6f5','#8fc2e4','#4a98d0'],['#30348c','#20235f','#f2d36b'],['#8a4ad8','#5f2fa0','#e6d0ff'],['#d8622a','#7c3218','#ffd98a']];
const WEAR={longlin:['#3f98a4','#f2d36b'],yb_manjia:['#8a9a4a','#4a3a1a'],yb_xiejia:['#a09888','#5a5248'],yb_xuanwu:['#3a7a62','#b8d86a'],zc_hanyuan:['#7ab8f0','#2a68b8'],zc_zhenwen:['#5f7fb8','#f0f6ff'],huanyue:['#6a56b8','#b9a8f0'],yb_huqiu:['#e08a48','#fff6e6'],zc_fentian:['#c8401a','#ffb02a'],yb_guibei:['#2f5a4a','#6fae8a'],yb_wuyu:['#e8901a','#ffe08a'],yb_jiaoxue:['#2a7ab0','#8adcf0'],yb_yw3:['#7a4af0','#ffd23a'],yulei:['#4a4ab8','#ffe14a'],zc_yuling:['#b8844a','#2f8f7a'],zc_yushou:['#6a4a34','#f0dcb0'],zc_jieyun:['#5a5a8a','#a8e4ff'],yb_langya:['#6a7688','#fff6e0'],zc_luoxia:['#e8784a','#7a4a9a'],zc_dihuo:['#5a3a34','#ff9a2a'],zc_qianji:['#9a7a4a','#7fd0b8'],zc_qihun:['#5a4a44','#5ad0ff'],yb_xingzhao:['#4a3a9a','#bff0ff'],yb_yw2:['#3f8fc0','#f2d36b','horn'],zc_guwen:['#e6d6b4','#a88a5a','spike'],yb_yingguan:['#4a5ab8','#e0a83a','lotus'],zc_sanfeng:['#3aa07a','#e0b84a','peak'],zc_fushen:['#7a68c0','#d0402a','flat'],yb_mozun:['#4a2a54','#c03a5a','horn'],yb_yw1:['#fff6e4'],yb_guzhu:['#efe6d2'],zc_fuwen:['#d0402a'],changsheng:['#7fd8a8'],yb_hunyu:['#7a5ab0'],zc_canmeng:['#ff9ad8'],zc_shennong:['#5fc07a'],
xuanwudun:['#2f6a5a','#f2d36b'],yb_huzhu:['#ff9a3a','#ffd98a'],yb_huoxin:['#c02a1a','#ffc02a'],yb_yw5:['#ffd23a','#d8361a'],zc_lingshe:['#2f8a4a','#c8f07a'],zc_dongtian:['#7ad0f0','#d9b04a'],
yb_bingjie:['#7ad0ff'],yb_mozhi:['#d060ff'],yb_yw4:['#6affb0'],zc_jianxin:['#9cc8ff'],zc_xuehe:['#e0202a'],zc_yunjie:['#b8a8e8']};
Object.assign(WEAR,tsArt.wear,zsArt.wear);
const wBase=(b,sl)=>{if(WEAR[b])return WEAR[b];const s=WSET[GEAR[b].tier]||WSET[1];return sl==='armor'||sl==='head'?[s[0],s[2]]:[s[1],s[2]]};
const hex3=c=>c.length===4?'#'+[1,2,3].map(i=>c[i]+c[i]).join(''):c;
const hsl=c=>{c=hex3(c);const [r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;return [d?((M===r?(g-b)/d+6:M===g?(b-r)/d+2:(r-g)/d+4)*60)%360:0,d?d/(1-Math.abs(2*l-1)):0,l]};
const unhsl=(h,s,l)=>'#'+[0,8,4].map(n=>{const k=(n+h/30)%12;return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')}).join('');
/* 整张图换到法衣的色相；不动带透明度的描边 */
const tint=(a,to)=>{const [h,s]=hsl(to);return a.replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/gi,c=>{const [,q,l]=hsl(c);return q<.06?c:unhsl(h,Math.min(q,s+.08)*.85,l)})};
/* 这个部位要转成的颜色，空就是用原色 */
const wTint=(L,sl)=>{const e=L.eq[sl],r=L.eq.armor;if(!S.meta.wearHue||!e||!r||sl==='armor'||isAdv(e.b))return '';const t=GEAR[r.b].tier;return !isAdv(r.b)&&GEAR[e.b].tier===t&&t>=3?'':L.robe};
/* 人物身上不描黑边（v0.145.2，C：「顺便把边框黑线去掉」），只留图案自己的线条；法宝囊图标的描边照旧 */
const WGRP='stroke="none" stroke-linejoin="round" stroke-linecap="round"';
/* (x,y) 是图标中心，kx、ky 是横竖缩放 */
function wearSvg(L,sl,x,y,kx,ky=kx,r=0){const e=L.eq[sl];if(!e)return '';const t=wTint(L,sl),a=gearArt(e.b);return `<g class="wr-${sl}" transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${kx} ${ky}) translate(-16 -16)" ${WGRP}>${t?tint(a,t):a}</g>`}
/* 头上戴的（v0.145.2，C：「你这头盔放在哪」）。HEADFIT：[横缩放, 竖缩放, 图标里冠底的 y, 冠底落在头心上方多少]。
   冠箍要宽到箍住额头，冠底压在发际，不许顶在头顶上，也不许盖到眼睛；新发冠要补一行，没补的按 HFIT0。
   盔不能直接用图标（图标是合面的），HEADWORN 单画戴着的样子，坐标以头心为原点，颜色和图标一致 */
const HFIT0=[.94,.76,28.5,4.4],HEADFIT={qingyuguan:[.88,.78,26.6,6],bingpoguan:[.92,.73,29.4,3.8],xingchenguan:[1.06,.78,28,4.4],zxhead:[1,.74,29,3.8],hyhead:[.94,.73,28.4,4],yb_yingguan:[.92,.76,30.6,3.6],yb_mozun:[1.06,.76,28,4.4],yb_yw2:[1.06,.8,28,4.4],zc_sanfeng:[.94,.77,29,4.2],zc_guwen:[.94,.76,28.6,4.2],zc_fushen:[1,.76,29,4.2]};
const HEADWORN={xuantieguan:'<path d="M0 -13Q-2.4 -17.6 1.6 -21 1 -17 5 -15.8 3 -13.6 0 -13z" fill="#b8402a"/><path d="M-12.4 6.6C-13.6 -7 -9.4 -14.4 0 -14.4S13.6 -7 12.4 6.6L8.8 4.4 9.2 -3.4H-9.2L-8.8 4.4z" fill="#76849a"/><path d="M0 -14.4C9.4 -14.4 13.6 -7 12.4 6.6L8.8 4.4 9.2 -3.4H0z" fill="#546074" stroke="none"/><path d="M-12.6 -6.6Q0 -9.6 12.6 -6.6L12.7 -2.8Q0 -5.8 -12.7 -2.8z" fill="#2f3946"/><path d="M-1.7 -14.4h3.4V-3.6L0 -1.6-1.7 -3.6z" fill="#c0cad8"/><circle cx="-10.6" cy=".8" r=".9" fill="#d8e0ea" stroke="none"/><circle cx="10.6" cy=".8" r=".9" fill="#d8e0ea" stroke="none"/>'};
/* 侧面戴着的样子（v0.149.0，C：「人头朝向和头盔对的上吗」「要根据动作来」「应该是装备适配动作」）：脸朝右，坐标以头心为原点，
   颜色和图标一致，冠上的宝石徽记转到前额那一侧。新头盔发冠必须补一项 */
const hsBand=(c,x=10.6)=>`<path d="M-${x} -9Q0 -6.6 ${x} -9L${x-.5} -4.4Q0 -2.2 -${x-.5} -4.4z" fill="${c}"/>`;
const HEADSIDE={
qingyuguan:'<path d="M-6.8 -10Q-10.4 -20 -4.6 -25Q5.4 -20.4 5.8 -10z" fill="#6fc4a0"/><path d="M-2.6 -11Q-5.4 -18 -4.2 -23.4Q1.2 -18.6 1.6 -11" fill="none" stroke="#2f7a5e" stroke-width="1"/><path d="M2.4 -12q.6-3.6-2.6-7.4 4.6 2.6 4.4 7.4z" fill="#fff9"/><path d="M-8 -11.4H6.8L8 -6Q0 -4.6 -9 -6z" fill="#c9a46a"/><path d="M-8.2 -8.4H7.2" stroke="#7a5a2a" stroke-width=".8"/><circle cx="-1.6" cy="-13.6" r="2.3" fill="#d9b070"/><circle cx="-1.6" cy="-13.6" r="1.3" fill="#a8ecd0"/>',
xuantieguan:'<path d="M2 -13.6Q-1.6 -20.6 -10.4 -20.8-7.4 -18 -12 -15.4-6 -11.6 1 -12.6z" fill="#b8402a"/><path d="M-11.6 7.4C-14.6 -6 -9.6 -14.4 0 -14.4 7.6 -14.4 12.4 -9.6 12.4 -3.4H4.2L3.4 5.2 -.8 7.6 -4.6 4.6z" fill="#76849a"/><path d="M-11.6 7.4C-14.6 -6 -9.6 -14.4 0 -14.4Q-6.6 -7 -4.6 4.6z" fill="#546074"/><path d="M-.6 -14.4Q9.6 -14.4 12.2 -6.4L9.6 -5.8Q7.4 -11.6 -.6 -12.2z" fill="#c0cad8"/><path d="M-12.8 -4.6Q0 -8.8 12 -7L15 -2.6Q2 -5.2 -12.6 -.8z" fill="#2f3946"/><circle cx="1.2" cy="1.6" r=".9" fill="#d8e0ea"/>',
bingpoguan:'<path d="M-10 -7L-13.4 -18 -4.6 -8z" fill="#8accf4"/><path d="M-7 -7L-4.4 -21.4 3 -7z" fill="#b4e4ff"/><path d="M-.4 -7L6.4 -26 9.8 -7z" fill="#e8faff"/><path d="M6.4 -26L9.8 -7H5.6z" fill="#8fd0f8"/><path d="M-4.2 -17L-2.6 -9.4M5.6 -20.6L4.6 -9.4" stroke="#4a98d0" stroke-width=".9" fill="none"/>'+hsBand('#dfeaf4')+'<path d="M8.2 -9.2l1.5 2.8-1.5 2.8-1.5-2.8z" fill="#3a9be0"/>',
xingchenguan:'<path d="M-7 -8V-19.6H6.4V-8z" fill="#2c2f7a"/><path d="M-8 -8.8H8L8.6 -4.6Q0 -2.6 -8.6 -4.6z" fill="#f2d36b"/><path d="M-13 -22.2L13.6 -19.4 13.4 -16.8 -13 -19.4z" fill="#3d42a0"/><path d="M-13 -21.6L13.6 -18.8" stroke="#f2d36b" stroke-width="1"/>'+[[12.4,-17],[9.6,-17.4],[-12,-19.4],[-9.4,-19]].map(([x,y])=>`<path d="M${x} ${y}v7.4" stroke="#f2d36b" stroke-width=".7"/><circle cx="${x}" cy="${y+3.4}" r=".9" fill="#fff2b8"/><circle cx="${x}" cy="${y+7.4}" r="1" fill="#ffd76a"/>`).join('')+'<path d="M6.6 -9.2l.8 1.9 1.5.6-1.5.7-.8 1.9-.8-1.9-1.5-.7 1.5-.6z" fill="#fff"/><circle cx="-1" cy="-22.6" r="1.4" fill="#ffe27a"/>',
zxhead:'<path d="M-3 -7Q-14 -8 -15 -17.4-8 -16.4 -3 -10zM4 -7Q12 -8.4 14 -16 7.6 -15.4 4 -10z" fill="#7a3ac8"/><path d="M-2 -7Q-10.6 -12 -9.6 -22.4-3 -18.4 -.6 -9z" fill="#a868f0"/><path d="M3 -7Q11.4 -12.4 9.8 -23 3.6 -18.6 1.6 -9z" fill="#a868f0"/><path d="M1.4 -6.6Q-5.4 -15.6 -.4 -26 7.4 -16.6 1.4 -6.6z" fill="#e2c4ff"/><path d="M8.6 -19.6L5.8 -14.4H7.8L6.2 -10.2 10 -15.4H8z" fill="#ffe27a"/>'+hsBand('#d8dcec',10.2)+[[-7,-6.2],[-2.4,-5.4],[2.4,-5.4],[7,-6.2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="#8a4ad8"/>`).join(''),
hyhead:'<path d="M9.8 -7Q12 -14 8.6 -19.4 7.8 -16.4 5.6 -15.6 6 -22.6 -.6 -27.4.6 -21 -3 -17.4-5.6 -20.6 -10.4 -21.4-7.8 -18 -9.2 -14.8-11.6 -16 -14.4 -15.4-10.8 -12 -10.4 -7z" fill="#ff7a2a"/><path d="M7.6 -7Q8.8 -11 7 -14 5.8 -11.6 3.8 -11.4 3.6 -16 .4 -19 .4 -14.6 -2.4 -12.4-4.6 -14.4 -7 -14.8-6 -11.6 -8 -7z" fill="#ffd98a"/>'+hsBand('#3a1a14',10.8)+'<path d="M-10.4 -5Q0 -2.8 10.4 -5" stroke="#ffc04a" stroke-width="1.1" fill="none"/><ellipse cx="8.2" cy="-8.6" rx="2" ry="3.2" fill="#fff"/><path d="M8.2 -11.8a2 3.2 0 0 0 0 6.4 1 1.6 0 0 0 0-3.2 1 1.6 0 0 1 0-3.2z" fill="#1a1a22"/>',
yb_yingguan:[['#7a8aff',-62],['#b8c4ff',-42],['#7a8aff',-22],['#b8c4ff',-4],['#fff',14]].map(([c,a])=>`<g transform="translate(-.5 -7) rotate(${a})"><path d="M0 0Q-4 -8 -.4 -19.6 3.8 -8.4 .4 0z" fill="${c}"/><path d="M0 -2V-14" stroke="#3a4aa8" stroke-width=".8"/></g>`).join('')+hsBand('#e0a83a')+'<path d="M9 -11.6L5.8 -6.6H8L6.8 -3.2 10.6 -8H8.4z" fill="#fff"/>',
yb_mozun:'<path d="M9.8 -7L8 -15.6 3.4 -12.4 -.4 -20 -4.6 -12.4 -9 -15 -10.6 -7z" fill="#2a1a34"/><path d="M-6 -8.6C-14 -10.4 -15.4 -19 -8.6 -25.6 -9.4 -19 -6.6 -15.4 -.6 -13.6z" fill="#e8dcc8"/>'+hsBand('#2a1a34')+'<path d="M-10.4 -5Q0 -2.8 10.4 -5" stroke="#c03a5a" stroke-width="1.6" fill="none"/><path d="M4 -9.8Q7.6 -13 10.4 -10.4 9.6 -7 4 -9.8z" fill="#ff3a5a"/><ellipse cx="8.4" cy="-10" rx=".8" ry="1.9" fill="#1a0a14"/><circle cx="-.4" cy="-19.6" r="1.4" fill="#c03a5a"/>',
yb_yw2:'<path d="M9.8 -7L8.4 -14.6 5.6 -13 3.4 -21.6 -2 -13 -8 -14.6 -10.4 -7z" fill="#1f5fa8"/><path d="M-1.4 -7.4C-8 -7.6 -14.6 -11.4 -15.4 -20.4-12.6 -17.6 -10.6 -17.8-11 -21 -9.6 -23.6-4 -19.4 -1.4 -7.4z" fill="#6ad8f0"/><path d="M-3 -9L-13 -17.4M-3 -10L-9 -20" stroke="#1f5fa8" stroke-width=".7"/>'+hsBand('#1f5fa8')+'<path d="M-1 -10.4q2 2.6 4 0M3 -10.4q2 2.6 4 0M1 -7.4q2 2.6 4 0" stroke="#9fe8ff" stroke-width="1.1" fill="none"/><path d="M-10.4 -4.8Q0 -2.6 10.4 -4.8" stroke="#f2d36b" stroke-width="1.5" fill="none"/><circle cx="8" cy="-13" r="2.5" fill="#fff"/><circle cx="7.3" cy="-13.7" r=".8" fill="#bff0ff"/>',
zc_sanfeng:'<path d="M-11.4 -7L-6.6 -18.4 1 -7z" fill="#3aa07a"/><path d="M-6.4 -7L1 -25.4 8.4 -7z" fill="#2f8f6a"/><path d="M2.4 -7L7.4 -17.6 11 -7z" fill="#3aa07a"/><path d="M1 -25.4l2.9 7.2-1.8-.8-1.1 1.8-1.2-1.8-1.7.8zM-6.6 -18.4l1.9 2.9-1.5.3-1.6.1zM7.4 -17.6l1.1 3.2-1-.2-1.5.1z" fill="#f4fff8"/><path d="M-8 -10.4q4-2.6 8 0t8 0" stroke="#c8f0dc" stroke-width="1.3" fill="none"/>'+hsBand('#e0b84a',11)+'<ellipse cx="8.4" cy="-6.3" rx="1.2" ry="1.7" fill="#2f8f6a"/>',
zc_guwen:'<path d="M-10.8 -7L-13 -17.4 -7.4 -12.6 -6.4 -21.4 -2.6 -13.4 .8 -23.6 3.4 -13.4 7.4 -20.6 8 -12.4 11 -15.4 10.4 -7z" fill="#efe2c4"/>'+hsBand('#a88a5a',10.8)+'<path d="M-8.4 -7v2.6M-5.6 -6.4v2.6M-2.8 -6v2.6M0 -6v2.6" stroke="#fff0d0" stroke-width="1.2"/><path d="M3.4 -9.6C3.4 -13.6 10.6 -14.2 11 -9.8L11.4 -7.8 10.4 -7.4 10.2 -5H6.4L6 -7Q3.6 -7.4 3.4 -9.6z" fill="#fff6e0"/><ellipse cx="8.8" cy="-9.4" rx="1.1" ry="1.3" fill="#3a1a1a"/><path d="M7.4 -6.6v1.6M8.8 -6.6v1.6" stroke="#3a1a1a" stroke-width=".5"/>',
zc_fushen:'<path d="M-8.4 -7V-18Q0 -25.4 7.6 -18V-7z" fill="#4a3a8a"/><path d="M-3 -16L-12.4 -21.4 -15 -18.4 -12.6 -14.8 -3 -12z" fill="#8a7ad0"/>'+hsBand('#f2d36b')+'<path d="M4 -22.4L8.4 -21.4 10.4 -6.8 9 -7.6 7.8 -6 6.4 -7.6 5 -6.4z" fill="#f6e3a0"/><path d="M6.4 -19.8L7.6 -9.4M5.2 -17.6l3-.2M5.8 -14.4q1.6 1.2 3 -.2M6.2 -11.2l3-.2" stroke="#d0402a" stroke-width="1.1" fill="none"/>'};
Object.assign(HEADFIT,tsArt.fit);Object.assign(HEADSIDE,tsArt.side);
/* side=侧脸朝右。朝向只由动作定（见 hero），头盔发冠跟着换画法 */
function hatSvg(L,x,y,side){const b=L.eq.head.b,w=(side?HEADSIDE:HEADWORN)[b];if(w){const t=wTint(L,'head');return `<g class="wr-head" transform="translate(${x} ${y})" ${WGRP}>${t?tint(w,t):w}</g>`}
const [kx,ky,by,up]=HEADFIT[b]||HFIT0;return wearSvg(L,'head',x,+(y-up-(by-16)*ky).toFixed(2),kx,ky)}
/* 头：头发、五官、发冠一起画，y 是头心。face：front 正脸两只眼，side 侧脸朝右一只眼、不画鼻子（C：「不要鼻子」），shut 正脸闭目（打坐）。没戴冠是发髻加一根金簪 */
function headSvg(L,x,y,face='front'){const side=face==='side';return `<g class="hd-${face}"><circle cx="${x}" cy="${y}" r="11" fill="#f1c9a5"/>${side
?`<g transform="translate(${x} ${y})"><path d="M9.6 -5.4Q3 -7.4 .8 -4.4L.4 1.4 -2 -1.6Q-5 -2.6 -5 1.4 -4.6 4.4 -6.4 8.8 -11.6 5 -11.2 -2C-11 -15.4 7.6 -14.8 9.6 -5.4z" fill="#1d1d24"/><path d="M-4 .6a2 2.4 0 1 1 1.6 3.6" fill="#e2b48e"/><circle cx="6" cy="-.2" r="1.4" fill="#222"/>${L.eq.head?'':'<circle cx="-3.4" cy="-13.6" r="5" fill="#1d1d24"/><path d="M-9 -15.4L2.4 -13.6" stroke="#f2b632" stroke-width="2"/>'}</g>`
:`<path d="M${x-11} ${y}c0-15 22-15 22 0-4-6-18-6-22 0z" fill="#1d1d24"/>${L.eq.head?'':`<circle cx="${x}" cy="${y-14}" r="5" fill="#1d1d24"/><path d="M${x-7} ${y-15}h14" stroke="#f2b632" stroke-width="2"/>`}${face==='shut'
?`<path d="M${x-5} ${y+1}q2 2 4 0M${x+1} ${y+1}q2 2 4 0" stroke="#222" stroke-width="1.3" fill="none"/>`
:`<circle cx="${x-4}" cy="${y+.6}" r="1.4" fill="#222"/><circle cx="${x+4}" cy="${y+.6}" r="1.4" fill="#222"/>`}`}${L.eq.head?hatSvg(L,x,y,side):''}</g>`}
/* 披风：画在身后。二到六阶的普通披风用原图；竹叶、狐尾、龟甲、羽翼这些张开来太乱，画成素披风 */
function capeSvg(L,sit){const e=L.eq.back;if(!e)return '';if(!WEAR[e.b]&&GEAR[e.b].tier>1)return sit?wearSvg(L,'back',0,-22,2.1,1.6):wearSvg(L,'back',0,-24,1.8,1.65);
const w=wBase(e.b,'back'),t=wTint(L,'back'),d=sit?'M-11 -42C-24 -34 -27 -16 -33 0H33C27 -16 24 -34 11 -42z':'M-10 -45C-17 -34 -19 -14 -22 0H22C19 -14 17 -34 10 -45z',c=t?tint(w[0],t):w[0];
return `<g class="wr-back"><path d="${d}" fill="${c}"/></g>`}
/* 法衣：上身是原图，腰带以下罩一幅直垂到脚的袍摆，和没穿时一样长；held 时收掉右边垂着的袖子，右臂由场景画；held='none' 两边都收掉 */
function robeSvg(L,held,c){const e=L.eq.armor;if(!e)return `<path d="M-14 0l4-46h20l4 46z" fill="${L.robe}"/><path d="M-2 -46l-3 46M2 -46l3 46" stroke="${c||L.trim}" stroke-width="3"/>`;
const a=wearSvg(L,'armor',0,-28.5,1.32),w=wBase(e.b,'armor');return `<path d="M-14 0l4-46h20l4 46z" fill="${L.robe}"/>${held?`<clipPath id="armcl"><path d="M${held==='none'?-11:-60} -90H${held==='none'?11:9}V10H${held==='none'?-11:-60}z"/></clipPath><g clip-path="url(#armcl)">${a}</g>`:a}<g class="wr-skirt"><path d="M-11.6 -20Q-14 -9 -17 0H17Q14 -9 11.6 -20z" fill="${L.robe}"/><path d="M-3 -19.4L-5 -.6M3 -19.4L5 -.6" stroke="${w[1]}" stroke-width="2.4"/></g>`}
/* 靴子被长袍盖住，只从下摆露出一点鞋尖 */
const shoeSvg=L=>{const e=L.eq.feet;if(!e)return '';const w=wBase(e.b,'feet'),t=wTint(L,'feet');return `<g class="wr-feet" fill="${t?tint(w[0],t):w[0]}"><path d="M-9.5 2.8Q-9.5 -2 -4.5 -2T1 2.8z"/><path d="M4 2.8Q4 -2 9 -2T14.5 2.8z"/></g>`};
/* 手上的灵戒：一粒宝石，高级法宝用自己的配色 */
const ringDot=(L,x,y)=>L.eq.ring?`<circle class="wr-ring" cx="${x}" cy="${y}" r="1.7" fill="${(WEAR[L.eq.ring.b]||[GEAR[L.eq.ring.b].c])[0]}"/>`:'';
/* 穿着妖宝：一圈橙色妖气 */
const ybAura=(L,cy)=>L.yb?`<ellipse class="yba" cx="0" cy="${cy}" rx="22" ry="34" fill="none" stroke="#ff9a3a" stroke-width="2" opacity=".5" stroke-dasharray="4 6"/>`:'';
/* 头和身体：不画脖子，头直接压在领口上，下巴盖住领口一点。C 喜欢这样 */
/* 手臂：沿横轴画，肩在原点，手在 20 处；始终垂着，任何场景都不举手（举重物用 liftArms）。
   护腕和手露在最前面 */
const sleeve=L=>`<path d="M0 -4.8L15 -6.4Q17 0 15 6.4L0 4.8A4.8 4.8 0 0 1 0 -4.8z" fill="${L.robe}"/>`;
/* 侧身时手臂叠在同色的法衣上，压暗一点才分得出来 */
const sleeveS=L=>`${sleeve(L)}${sleeve({robe:'#000'}).replace('/>',' opacity=".08"/>')}`;
const cuffHand=(L,ring)=>`${wearSvg(L,'hand',14,0,.36,.36,90)}${HOLD[L.wt]==='hand'&&L.wkey?'':`<circle cx="20" cy="0" r="4" fill="#f1c9a5"/>${ring?ringDot(L,21,2):''}`}`;
/* 举重物的两臂：肩在领口两侧，肘朝外弯，小臂竖直，掌心朝上托在 (±x,y)，y 是重物的底边。在身前、头后，不挡脸 */
const liftArms=(L,x,y)=>[-1,1].map(d=>`<g class="lift"><g transform="scale(${d} 1)"><ellipse cx="${x}" cy="${y+2.6}" rx="5.4" ry="3.2" fill="#f1c9a5"/><path d="M${x-2.6} ${y+4}h5.2v7h-5.2z" fill="#f1c9a5"/><path d="M7 -41.5Q12 -42 ${x-5.4} -52L${x-4.6} ${y+8.5}Q${x} ${y+7} ${x+4.6} ${y+8.5}L${x+6.4} -48Q${x+5} -40 ${x-3} -36.5L9 -30.5z" fill="${L.robe}"/></g>${wearSvg(L,'hand',d*x,y+13,.36)}${d>0?ringDot(L,x+2,y+3):''}</g>`).join('');
const ARMR=[9,-41,72],ARML=[-9,-41,108];
/* 侧身只看得见靠外的一条手臂，肩在身子正中（C 圈出胸前那只手：「这只手奇怪」）：ARMS 拿东西往前伸，ARMD 空手垂着（手让开丹田的金丹）；另一条被身子挡住，不画 */
const ARMS=[1,-41,50],ARMD=[1,-41,62];
const atArm=([x,y,r],h)=>`<g transform="translate(${x} ${y}) rotate(${r})">${h}</g>`;
/* 拿东西的右臂：手臂不动，手里的东西握在掌心，按手腕转（setHold）。stW 是不动手时朝哪个角 */
let stW=-50,stWt='',stA=72;/* stA 是这条手臂的角度 */
const holdAt=(W,d=0)=>`rotate(${-stA}) translate(${(17*Math.cos(stA*Math.PI/180)).toFixed(1)} ${(17*Math.sin(stA*Math.PI/180)).toFixed(1)}) rotate(${W.toFixed(1)}) translate(${d.toFixed(1)} 0)`;
const setHold=(W,d)=>setA('rh','transform',holdAt(W,d));
/* inner 是手里拿的，画在原点朝右 */
function liveArm(L,inner,rest,front){const A=front?ARMR:ARMS;stA=A[2];stW=rest??stA;return atArm(A,`${front?sleeve(L):sleeveS(L)}<g id="rh" transform="${holdAt(stW)}">${inner}</g>${cuffHand(L,1)}`)}
/* 兵器：剑、扇、杖握在手里，珠、印、轮托在掌上，拳套掌套戴在手上。w 是招式给的转角，戴的和托的少转一些 */
const HOLDW={剑:-50,火:-55,木:-62,水:-60,土:-60,金:-60,拳:null,掌:null}/* null=顺着手臂 */,weaponArm=(L,front)=>(stWt=L.wt,liveArm(L,weaponSvg(L,true),L.wt in HOLDW?HOLDW[L.wt]:-50,front));
const swing=(wt,w)=>HOLD[wt]==='grip'?clamp(stW+w*.8,-88,30):stW+w*(HOLD[wt]==='orb'?.3:.15);/* 往后不扫过脸，往前不插进地里 */
/* 采集炼器的工具：戴着拳套掌套时手套照画 */
const toolArm=(L,inner='',rest=-30)=>liveArm(L,(HOLD[L.wt]==='hand'&&L.wkey?`<g transform="rotate(${ARMS[2]-rest})">${weaponSvg(L,true)}</g>`:'')+inner,rest);
/* 手持的器形跟着兵器类别走（v0.129.2）：扇、杖、剑握在手里，珠、印、轮浮在身前，拳套掌套戴在手上，胫甲穿在腿上。
   图形和法宝囊的图标同源（gearart.js） */
const HOLD={火:'grip',木:'grip',剑:'grip',水:'orb',土:'orb',金:'orb',拳:'hand',掌:'hand',腿:'leg'};
const heldArt=L=>{const p=L.wt,b=L.wkey,a=p==='剑'?gearArt.upright(b):gearArt(b,p);return a?`<g ${WGRP}>${a}</g>`:''};
/* 套在手脚上的：手套两只、胫甲两只，贴着身子画；held 时右手那只跟着出手动作，由 weaponSvg 画 */
function limbSvg(L,held){const h=HOLD[L.wt];if(!L.wkey||h!=='hand'&&h!=='leg')return '';const a=heldArt(L),at=(x,y,r,k)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k}) translate(-16 -16)">${a}</g>`;
return `<g class="limb">${h==='leg'?at(-7,L.eq.feet?-15:-9,4,.56)+at(7,L.eq.feet?-15:-9,-4,.56):at(-15.5,-20,198,.5)+(held?'':at(15.5,-20,162,.5))}</g>`}
/* 兵刃：held=拿在手里（画在原点朝右，由 weaponArm 放到手上）；否则背在身后 */
function weaponSvg(L,held){const hd=HOLD[L.wt];if(!L.wkey||hd==='leg')return '';
if(hd==='hand')return held?`<g class="wpn" transform="translate(6 0) rotate(90) scale(${(.62+L.wtier*.03).toFixed(2)}) translate(-16 -20)">${heldArt(L)}</g>`:'';
{const a=hd&&heldArt(L);if(a){const k=1.1+L.wtier*.08,q=L.wq>=2?QC[L.wq]:'';
if(hd==='orb'){const o=(x,y,r,z)=>`<g class="wpn" transform="translate(${x} ${y}) rotate(${r}) scale(${z.toFixed(2)})">${q?`<circle r="18" fill="${q}" opacity=".08"/>`:''}<g transform="translate(-16 -16)">${a}</g></g>`;return held?o(6+13*k*.62,0,60,k*.62):o(-27,-62,0,k*.55)}
const body=`${!q?'':L.wt==='剑'?`<path d="M10 0H${Math.round(30*k)}" stroke="${q}" stroke-width="12" stroke-linecap="round" opacity=".15"/>`:`<circle cx="${Math.round(18*k)}" r="${Math.round(15*k)}" fill="${q}" opacity=".13"/>`}${L.wt==='木'?`<path d="M-20 0H${Math.round(16*k)}" stroke="#7a5a3a" stroke-width="3.4" stroke-linecap="round"/>`:''}<g transform="rotate(90) scale(${k.toFixed(2)}) translate(-16 -29)">${a}</g>`;
return held?`<g class="wpn">${body}</g>`:L.wt==='剑'?`<g transform="translate(-10 -50) rotate(62) scale(.8)">${body}</g>`:/* 扇、杖斜背着，露出头 */`<g transform="translate(0 -34) rotate(-124) scale(.85)">${body}</g>`}}
return ''}
/* 品阶灵光（v0.109.0）：看当前境界那次突破的档位，第二档青色光轮，第三档金色光轮加上浮光尘；玉简可关 */
const glowT=()=>S.meta.noGlow?0:Math.max(0,jieCurT());
/* 圆满：前四个境界的层都攒在身上会乱，改成一整幅构图（fullBack）：身后一轮大法轮、脚下莲台、轮顶道果与三花；法相、旧气场、呼吸圈、天穹大圆让位 */
const fxFull=()=>!S.meta.noGlow&&S.bt>=4&&jieT(4)!=null;
function jieGlow(cy=-44){const t=glowT();if(!t)return '';const c=t===2?'#ffc83a':'#4fdce8',full=fxFull()&&cy===-44;
return `${full?'':`<g class="jg jgl"><circle cx="0" cy="${cy}" r="42" fill="${c}" opacity="${t===2?.26:.2}"/><circle cx="0" cy="${cy}" r="42" fill="none" stroke="${c}" stroke-width="${t===2?3:2}" opacity=".9"/></g>`}${t===2?`<g fill="#ffe08a">${[[-34,0],[-20,1.7],[24,.9],[38,2.5],[-44,3.1]].map(([x,d])=>`<circle class="jgm" cx="${x}" cy="-4" r="2" style="animation-delay:-${d}s"/>`).join('')}</g>`:''}`}
/* 境界异象（v0.109.0）：每个境界一种，样子按品阶分三档（灰白 / 青 / 金）。跟灵光共用玉简里的开关。
   炼气灵气缠身、筑基道台、金丹丹田金丹、元婴头顶元婴、化神身后法相、圆满头顶道果与三花 */
const JC=['#d5dee0','#4fdce8','#ffc83a'];
const spin=(h,rev,s)=>`<g class="jsp${rev?' rv':''}"${s?` style="animation-duration:${s}s"`:''}>${h}</g>`;
const jrays=(r0,r1,n,c,w=1.4)=>Array.from({length:n},(_,i)=>{const a=i/n*6.2832,x=Math.cos(a),y=Math.sin(a);return `<path d="M${(x*r0).toFixed(1)} ${(y*r0).toFixed(1)}L${(x*r1).toFixed(1)} ${(y*r1).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`}).join('');
const bloom=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${[-60,-30,0,30,60].map(a=>`<path d="M0 3q-5-7 0-14q5 7 0 14z" fill="${c}" opacity="${a?.75:1}" transform="rotate(${a})"/>`).join('')}</g>`;
/* 圆满法轮：轮上四颗珠是前四次突破，颜色看各自的档位，轮顶的道果是第五次。斩妖时整体缩小，让开头顶血条 */
function fullBack(){const t=jieT(4),c=JC[t],rim=70,cy=-52,bead=(i,a)=>{const k=jieT(i)||0,x=(Math.sin(a)*rim).toFixed(1),y=(cy-Math.cos(a)*rim).toFixed(1);return `<circle cx="${x}" cy="${y}" r="9" fill="${JC[k]}" opacity=".3"/><circle cx="${x}" cy="${y}" r="5" fill="${JC[k]}" stroke="#1a1408" stroke-width="1"/><circle cx="${x-1.4}" cy="${y-1.6}" r="1.4" fill="#fff"/>`};
return `<g transform="scale(${stScene==='combat'?.7:1})"><g class="${t?'jgl':''}"><circle cx="0" cy="${cy}" r="${rim}" fill="${c}" opacity="${[.05,.1,.13][t]}"/><circle cx="0" cy="${cy}" r="${rim}" fill="none" stroke="${c}" stroke-width="${[1.6,2.4,3.2][t]}" opacity="${t?.9:.6}"/>${t?`<circle cx="0" cy="${cy}" r="${rim-8}" fill="none" stroke="${c}" stroke-width="1.2" opacity=".6"/><g transform="translate(0 ${cy})" opacity=".75">${spin(`<circle r="${rim-4}" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="2 9"/>`,0,50)}</g>`:''}${t===2?`<clipPath id="fullcl"><path d="M-100 -160H100V4H-100z"/></clipPath><g clip-path="url(#fullcl)"><g transform="translate(0 ${cy})" opacity=".8">${spin(jrays(rim+6,rim+17,28,c,2.6),1,70)}</g></g>`:''}</g>${bead(1,-.72)}${bead(2,.72)}${bead(0,-1.3)}${bead(3,1.3)}<g transform="scale(1.25)"><ellipse cx="0" cy="7" rx="50" ry="8" fill="${['#6d777a','#1f6f78','#8a6414'][t]}"/><ellipse cx="0" cy="2" rx="50" ry="9" fill="${['#8b979a','#2c98a3','#c8952a'][t]}"/>${t?[-44,-30,-15,0,15,30,44].map(x=>`<path d="M${x-8} 7q8 -15 16 0q-8 9 -16 0z" fill="${['','#7fe6ee','#ffd96a'][t]}" stroke="${['','#1f6f78','#a8781a'][t]}" stroke-width=".7"/>`).join(''):''}</g></g>`}
function jieBack(){if(S.meta.noGlow)return '';const b=S.bt;
if(b===0)return `<g fill="none" stroke="#8ff0cf" stroke-width="2.6" stroke-linecap="round">${[['M-34 -4q-14-18 4-34t-2-34',0],['M34 0q14-20-4-36t4-30',1.5],['M-22 2q-24-8-20-26',2.6],['M20 4q26-10 18-30',.8],['M-8 -78q-18-14-4-34',3.4],['M10 -80q18-16 2-38',2]].map(([d,s])=>`<path class="jqi" d="${d}" style="animation-delay:-${s}s"/>`).join('')}</g>`;
if(b===1){const t=jieT(0)||0,c=JC[t];return `${t===2?`<path class="jg" d="M-40 0L-54 -190H54L40 0z" fill="${c}" opacity=".17"/>`:''}<ellipse cx="0" cy="7" rx="50" ry="10" fill="${['#6d777a','#1f6f78','#8a6414'][t]}"/><ellipse cx="0" cy="2" rx="50" ry="10" fill="${['#8b979a','#2c98a3','#c8952a'][t]}"/><ellipse class="${t?'jda':''}" cx="0" cy="2" rx="40" ry="7" fill="none" stroke="${['#c3ccce','#c9fbff','#fff3c4'][t]}" stroke-width="1.6" stroke-dasharray="${t?'7 5':'none'}"/>${t===2?[-44,-30,-15,0,15,30,44].map(x=>`<path d="M${x-7} 6q7 -13 14 0q-7 8 -14 0z" fill="#ffd96a" stroke="#a8781a" stroke-width=".7"/>`).join(''):''}`}
if(fxFull())return fullBack();
if(b>=4){const t=jieT(3)||0,c=JC[t],o=[.13,.24,.32][t];return `${t?`<g transform="translate(0 -112)" opacity="${t===2?.6:.4}">${spin(`<circle r="50" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="10 6"/>${t===2?jrays(56,70,16,c,2.4):''}`,0,30)}</g>`:''}<g class="${t?'jfl':''}"><g transform="scale(2.35)" fill="${c}" opacity="${o}"><path d="M-30 0c6-10 14-13 14-20c0-14 6-22 16-22s16 8 16 22c0 7 8 10 14 20z"/><circle cx="0" cy="-49" r="8.5"/><circle cx="0" cy="-60" r="3.6"/></g></g>`}
return ''}
/* 画在角色身前或头顶；bare=头顶有东西（举石炼体），不画头顶的 */
function jieFront(bare){if(S.meta.noGlow)return '';const b=S.bt;
if(b===2){const t=jieT(1)||0,c=['#e8d9a0','#7ff0fa','#ffd24a'][t],orb=(a,rev)=>`<g transform="translate(0 -26) rotate(${a}) scale(1 .34)">${spin(`<circle r="33" fill="none" stroke="${c}" stroke-width="1.6" opacity=".7"/><circle cx="33" r="4" fill="${c}"/>`,rev,6)}</g>`;
return `${t?`<circle class="jg" cx="0" cy="-26" r="${t===2?17:12}" fill="${c}" opacity=".4"/>`:''}${t===2?`<g transform="translate(0 -26)" opacity=".85">${spin(jrays(9,16,9,c,1.8),0,14)}</g>`:''}<circle cx="0" cy="-26" r="${[4,5.5,7][t]}" fill="${c}"/><circle cx="-1.5" cy="-28" r="${1+t*.5}" fill="#fff"/>${t?orb(-18):''}${t===2?orb(18,1):''}`}
if(bare)return '';
if(b===3){const t=jieT(2)||0,c=['#cfd8e6','#8ff2fa','#ffd86a'][t];
return `<g transform="translate(0 -84)"><g class="jfl">${t?`<circle cy="-12" r="${t===2?22:18}" fill="${c}" opacity=".22"/><circle cy="-12" r="${t===2?22:18}" fill="none" stroke="${c}" stroke-width="1.4" opacity=".9"/>`:''}${t===2?`<g transform="translate(0 -12)" opacity=".8">${spin(jrays(25,31,12,c),0,16)}</g>`:''}<g opacity="${[.65,.9,1][t]}"><path d="M-13 1c2-5 7-6 13-6s11 1 13 6z" fill="${c}"/><path d="M-7 -2c0-10 3-14 7-14s7 4 7 14z" fill="${c}"/><circle cy="-20" r="6" fill="#fff6e6"/><circle cy="-27" r="2" fill="${c}"/><path d="M-3 -20q1 1 2 0M1 -20q1 1 2 0" stroke="#5a4a3a" stroke-width=".8" fill="none"/></g>${t===2?bloom(-10,5,'#ffb8c8',.8)+bloom(10,5,'#ffb8c8',.8)+bloom(0,6,'#ffd0da',.9):''}</g></g>`}
const y=jieT(4);if(b>=4&&y!=null){const c=['#cfd8d2','#6fe8f0','#ffcf4a'][y];
return `<g transform="${stScene==='combat'?'translate(0 -83) scale(.7)':'translate(0 -122)'}"><g class="jfl">${y?`<circle r="${y===2?17:13}" fill="${c}" opacity=".35"/>`:''}<path d="M0 -8c8 0 9 6 8 9s-4 7-8 7-7-4-8-7 0-9 8-9z" fill="${c}"/><path d="M0 -8q1-5 6-6q-1 5-6 6z" fill="#7fcf7a"/><circle cx="-3" cy="-2" r="1.8" fill="#fff" opacity=".9"/>${y?bloom(-26,7,y===2?'#fff0b0':c,1)+bloom(26,7,y===2?'#fff0b0':c,1):''}${y===2?bloom(0,-14,'#fff0b0',1.1):''}</g></g>`}
return ''}
/* 天上的异象：第二、三档才有。筑基灵气冲霄、金丹丹霞绕月、元婴流星、化神法轮当空、圆满天花飘落 */
function jieSky(){const t=glowT(),i=jieCur();if(!t)return '';const c=JC[t],n=t===2;
if(i===0)return `<g stroke="${c}" stroke-linecap="round">${(n?[40,96,150,210,430,486,540,600]:[70,170,470,570]).map((x,k)=>`<path class="jqi" d="M${x} 176V${n?30+k%3*18:80+k%2*20}" stroke-width="${n?4:3}" style="animation-delay:-${k*.7}s"/>`).join('')}</g>`;
if(i===1)return `<g class="jg" fill="none" stroke="${c}">${(n?[32,46,62,80]:[34,50]).map((r,k)=>`<circle cx="560" cy="48" r="${r}" stroke-width="${n?4-k*.7:2.5}" opacity="${.75-k*.14}"/>`).join('')}</g>`;
if(i===2)return `<g stroke="${c}" stroke-width="${n?3:2}" stroke-linecap="round">${(n?[[120,20],[260,50],[420,14],[520,60],[600,24]]:[[180,26],[470,40]]).map(([x,y],k)=>`<path class="jms" d="M${x} ${y}l34 -15" style="animation-delay:-${(k*1.3).toFixed(1)}s"/>`).join('')}</g>`;
if(i===3)return `<g transform="translate(320 84)" opacity="${n?.55:.4}">${spin(`<circle r="112" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="26 9"/>${jrays(118,n?138:128,n?24:12,c,2.5)}`,0,60)}${n?spin(`<circle r="150" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="6 14"/>`,1,80):''}</g>`;
const cloud=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${f?-k:k} ${k})"><path class="jfl" style="animation-delay:-${x%5}s" d="M-40 10h74c14 0 15-17 2-18c-1-14-22-16-26-3c-8-11-24-5-20 6c-9-3-14 3-11 8c-8-1-15 2-19 7z"/></g>`;
return `<g fill="${c}" fill-opacity="${n?.2:.12}" stroke="${c}" stroke-opacity="${n?.75:.5}" stroke-width="1.8" stroke-linejoin="round">${n?cloud(196,104,.95)+cloud(444,104,.95,1)+cloud(130,60,.6)+cloud(492,58,.6,1):cloud(196,104,.8)+cloud(444,104,.8,1)}</g><g fill="${n?'#ffd76a':'#8ff2fa'}">${Array.from({length:n?14:7},(_,k)=>`<g transform="translate(${(n?24:50)+k*(n?45:90)} ${(k*47)%80+10})"><path class="jpt" d="M0 0q5-6 10 0q-5 6-10 0z" style="animation-delay:-${(k*1.1)%7}s"/></g>`).join('')}</g>`}
/* ---- 侧身（v0.149.0，C：「不只是头盔 所有装备都要」）：朝右，对着目标的动作用。全身装备都换成侧面 ----
   法衣、披风的图是正面的，turn 把它从中缝折成两半：靠前那半收窄、靠后那半放宽，中缝挪到 c，和人转过身去一样。新装备不用另画 */
const turn=(svg,c,kb,kf,cut='')=>`<clipPath id="tnb${cut}"><path d="M${cut?-11:-60} -120H.2V20H${cut?-11:-60}z"/></clipPath><clipPath id="tnf${cut}"><path d="M-.2 -120H${cut?9:60}V20H-.2z"/></clipPath><g transform="translate(${c} 0) scale(${kf} 1)"><g clip-path="url(#tnf${cut})">${svg}</g></g><g transform="translate(${c} 0) scale(${kb} 1)"><g clip-path="url(#tnb${cut})">${svg}</g></g>`;
function robeSide(L){const e=L.eq.armor,w=e&&wBase(e.b,'armor'),base=`<path class="rb-side" d="M-8 -46h14.6Q8.4 -22 12.4 0H-15Q-9 -22 -8 -46z" fill="${L.robe}"/>`;
if(!e)return `${base}<path d="M4.6 -46Q5.4 -22 8.6 0M.6 -46Q.6 -22 1.6 0" stroke="${L.trim}" stroke-width="2.6" fill="none"/>`;
return `${base}${turn(wearSvg(L,'armor',0,-28.5,1.32),3,1,.46,'a')}<g class="wr-skirt"><path d="M-8.6 -20Q-11 -9 -17 0H13.6Q9.6 -9 7.8 -20z" fill="${L.robe}"/><path d="M5.6 -19.4Q7 -9 10 -.6M1.4 -19.4Q2 -9 3.4 -.6" stroke="${w[1]}" stroke-width="2.2" fill="none"/></g>`}
/* 披风搭在背后往后飘，身前看不见 */
function capeSide(L){const e=L.eq.back;if(!e)return '';if(!WEAR[e.b]&&GEAR[e.b].tier>1)return `<g transform="rotate(5 0 -44)">${turn(wearSvg(L,'back',0,-24,1.8,1.65),-9,.5,.62)}</g>`;
const w=wBase(e.b,'back'),t=wTint(L,'back');return `<g class="wr-back"><path d="M3 -45C-9 -45 -13 -32 -16 -18 -18 -9 -22 -4 -27 0H2z" fill="${t?tint(w[0],t):w[0]}"/></g>`}
const shoeSide=L=>{const e=L.eq.feet;if(!e)return '';const w=wBase(e.b,'feet'),t=wTint(L,'feet');return `<g class="wr-feet" fill="${t?tint(w[0],t):w[0]}">${[-9.5,3].map(x=>`<path transform="translate(${x} 0)" d="M0 2.8V-2H6.4Q11.6 -1 12.4 2.8z"/>`).join('')}</g>`};
function limbSide(L,held){const h=HOLD[L.wt];if(!L.wkey||h!=='hand'&&h!=='leg')return '';const a=heldArt(L),at=(x,y,r,kx,ky=kx)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${kx} ${ky}) translate(-16 -16)">${a}</g>`,y=L.eq.feet?-15:-9;
return `<g class="limb">${h==='leg'?at(5.4,y,-3,.42,.54)+at(-5.6,y,4,.46,.56):held?'':at(1,-19,176,.5)}</g>`}
function heroSide(held,bare,plain){const L=look(),wb=weaponSvg(L,false);return `${plain?'':jieBack()+jieGlow()}${ybAura(L,-36)}<g class="bd-side">${capeSide(L)}${held==='arm'||!wb?'':`<g transform="translate(-4 0)">${wb}</g>`}${wearSvg(L,'off',-33,-40,.4,.5)}${shoeSide(L)}${robeSide(L)}${wearSvg(L,'neck',4,-37,.3,.42)}${held?'':atArm(ARMD,sleeveS(L)+cuffHand(L,1))}${limbSide(L,held)}${headSvg(L,0,-55,'side')}</g>${plain?'':jieFront(bare)}`}
/* plain=残影，只画人不带异象。held：'arm' 右臂由场景用 weaponArm 画；'tool' 右臂由场景用 toolArm 画，兵器背着；'none' 两臂都由场景画，画好的从 arms 传进来 */
/* face 是人的朝向，由动作定，全身装备跟着换：手里拿着东西对着目标（斩妖、出征、采集、炼器）默认侧身，空手站着、举重物默认正面；别的动作由场景指定 */
function hero(held,bare,plain,arms='',face=held==='arm'||held==='tool'?'side':'front'){if(face==='side')return heroSide(held,bare,plain);const L=look();return `${plain?'':jieBack()+jieGlow()}${ybAura(L,-36)}${capeSvg(L)}${held==='arm'?'':weaponSvg(L,false)}${wearSvg(L,'off',-33,-40,.5)}${held==='none'?'':atArm(ARML,sleeve(L))}${held?'':atArm(ARMR,sleeve(L))}${shoeSvg(L)}${robeSvg(L,held)}${arms}${held==='none'?'':atArm(ARML,cuffHand(L))}${held?'':atArm(ARMR,cuffHand(L,1))}${held==='none'?'':limbSvg(L,held)}${wearSvg(L,'neck',0,-37,.42)}${headSvg(L,0,-55)}${plain?'':jieFront(bare)}`}
const SITTER=c=>{const L=look(),e=L.eq.armor,t=e?wBase(e.b,'armor')[1]:c;return `${aura()}${jieBack()}${jieGlow()}${ybAura(L,-30)}${capeSvg(L,1)}${weaponSvg(L,false).replace('translate(-10 -50)','translate(-14 -44)')}${wearSvg(L,'off',-36,-34,.5)}<path d="M-20 -4c0-24 9-38 20-38s20 14 20 38z" fill="${L.robe}"/><path d="M0 -42l-6 36M0 -42l6 36" stroke="${t}" stroke-width="3"/>${wearSvg(L,'armor',0,-23,1.42)}<path d="M-30 0c6-10 18-14 30-14s24 4 30 14z" fill="${e?L.robe:'#d6e6ea'}"/>${HOLD[L.wt]==='hand'?`<g transform="translate(0 12)">${limbSvg(L,false)}</g>`:L.eq.hand||L.eq.ring||e?`<g transform="translate(0 9)">${atArm(ARML,cuffHand(L))}${atArm(ARMR,cuffHand(L,1))}</g>`:''}${wearSvg(L,'neck',0,-30,.42)}${headSvg(L,0,-52,'shut')}${jieFront()}`};
const MINI=c=>`<path d="M-7 0l2-22h10l2 22z" fill="${c}"/><circle cx="0" cy="-27" r="6" fill="#f1c9a5"/><path d="M-6 -28c0-8 12-8 12 0z" fill="#1d1d24"/>`;
const ELHEX={金:'#ffe07a',木:'#7fcf7a',水:'#9cc8ff',火:'#ff8a3a',土:'#d9b07a',魂:'#c890ff'};
const MAPBG=[['#0e2b2c','#17423f'],['#2a1a22','#4a2a30'],['#2a1010','#4f1d14'],['#0c1e2e','#1d3d58'],['#120a22','#2a1648']];
const DGBG={luoxia:['#3a1e2a','#7a3a3a','#f2a06a'],wangu:['#161b19','#2e3a33','#c8d0c0'],fentian:['#2a0e0a','#5a1a10','#ff6a2a'],hanyuan:['#0c1e2e','#1f4a66','#bfe8ff'],tianwai:['#0e0820','#2a1648','#c890ff'],zudi:['#0f2a26','#1f5a4a','#7fe0c0'],xuehe:['#1c0406','#4a0c10','#e2483a']};
const TIANDI=['combat','dg','sect','dong'];
let stYs='train',stKey='',stScene='',stTrib=null,strikeIdx=-1,lastP=0,dgI=-1,stForge={};
const FUCH={fu_huo:'火',fu_lei:'雷',fu_wl:'敕',fu_jin:'金',fu_xw:'玄',fu_xing:'行',fu_ling:'灵',fu_hufa:'护',fu_yushou:'御',fu_ys1:'驯',fu_ys2:'御',fu_yinqi:'引',fu_qingqi:'清',fu_tongmai:'脉',fu_yinlei:'雷',fu_zhumai:'筑',fu_pojin:'破'};
const NS='http://www.w3.org/2000/svg';let ANIMS=[],MVW={m:null,at:0},MGH=null;

/* ---- 背景：天空、远山；宗主有自家山门 ---- */
function sectGate(){const t=S.meta.town;if(!(t&&S.sect.own))return '';
return `<g transform="translate(470 92)" opacity=".85"><path d="M-46 14h92l-10-10h-72z" fill="#0b1f20"/><rect x="-36" y="14" width="72" height="26" fill="#123130"/><path d="M-30 -6h60l-8-10h-44z" fill="#0b1f20"/><rect x="-22" y="-6" width="44" height="20" fill="#123130"/><path d="M-14 -24h28l-14-12z" fill="#0b1f20"/><path d="M60 40v-50" stroke="#0b1f20" stroke-width="3"/><path id="ban" d="M60 -10h22l-4 8 4 8h-22z" fill="#2f8f7a"/></g>`}
/* 境界背景：炼气青山竹林、筑基云海、金丹霞光、元婴星河、化神金色天穹 */
const REALMSKY=[['#0e2b2c','#17423f','#f6efd2'],['#123a4a','#1d4f5c','#eaf6ff'],['#3a1e2a','#5a2a30','#ffb070'],['#070d22','#121c3a','#cfe0ff'],['#3a2a10','#4a3818','#fff0b0']];
function realmLayer(){const b=Math.min(S.bt,4);
if(b===0)return `<g opacity=".55" fill="#0f3230">${Array.from({length:9},(_,i)=>{const x=20+i*72+(i%2)*20;return `<path d="M${x} 176V${96+(i*37)%40}" stroke="#1f5a48" stroke-width="3"/><path d="M${x} ${110+(i*37)%40}l-12 -6M${x} ${124+(i*29)%30}l12 -6" stroke="#2f7a5a" stroke-width="2"/>`}).join('')}</g>`;
if(b===1)return `<g fill="#eaf6ff" opacity=".22"><ellipse cx="120" cy="150" rx="170" ry="18"/><ellipse cx="460" cy="140" rx="200" ry="20"/><ellipse cx="300" cy="164" rx="260" ry="14"/></g><g fill="#eaf6ff" opacity=".12"><ellipse cx="200" cy="100" rx="90" ry="10"><animate attributeName="cx" values="200;240;200" dur="18s" repeatCount="indefinite"/></ellipse></g>`;
if(b===2)return `<g opacity=".35">${Array.from({length:7},(_,i)=>`<path d="M560 48L${i*100-20} 220" stroke="#ffb070" stroke-width="${6-i%3*2}" opacity=".5"/>`).join('')}</g><path d="M0 120q160-30 320-10t320-20" stroke="#ff7a8a" stroke-width="16" fill="none" opacity=".18"/>`;
if(b===3)return `<g fill="#cfe0ff">${Array.from({length:46},(_,i)=>`<circle cx="${(i*137)%640}" cy="${(i*53)%140}" r="${i%5?0.9:1.7}" opacity="${.3+(i%4)*.15}"/>`).join('')}</g><path d="M-20 130Q200 20 660 40" stroke="#9cb8ff" stroke-width="40" fill="none" opacity=".09"/><path d="M-20 130Q200 20 660 40" stroke="#ffffff" stroke-width="8" fill="none" opacity=".08"/>`;
return `<g opacity="${fxFull()?.3:.4}">${Array.from({length:9},(_,i)=>`<path d="M320 -20L${i*80} 220" stroke="#ffe07a" stroke-width="3" opacity=".35"/>`).join('')}</g><g fill="#5a4320" opacity=".8"><path d="M70 92q30-10 60 0l-10 14h-40z"/><path d="M500 70q34-12 68 0l-12 16h-44z"/></g>${fxFull()?'':'<circle cx="320" cy="-10" r="90" fill="#fff0b0" opacity=".12"/>'}`}
const BG=(sky,hill,deco=true)=>{const rs=REALMSKY[Math.min(S.bt,4)],own=sky===undefined;sky=sky||rs[0];hill=hill||rs[1];
return `<rect width="640" height="220" fill="${sky}"/>${own?realmLayer():''}<circle cx="560" cy="48" r="22" fill="${own?rs[2]:'#f6efd2'}" opacity="${own&&S.bt>=3?.5:.9}"/><path d="M0 170C40 150 60 80 100 76s40 80 80 82 40-110 90-112 50 100 100 102 50-60 90-62 40 50 80 52 60-40 100-40v62H0Z" fill="${hill}"/>${own&&S.bt===0?realmLayer():''}${own?jieSky():''}${deco?sectGate():''}`};
/* 人物气场：境界越高越盛 */
const AURAC=['#7fe0c0','#9fdcff','#ffd76a','#c890ff','#fff0b0'];
function aura(){if(fxFull())return '';const b=Math.min(S.bt,4),c=AURAC[b],r=26+b*8;let h=`<circle cx="0" cy="-34" r="${r}" fill="${c}" opacity="${.08+b*.03}"><animate attributeName="r" values="${r};${r+5};${r}" dur="3.2s" repeatCount="indefinite"/></circle>`;
if(b>=2)h+=`<g opacity=".55"><circle cx="0" cy="-34" r="${r+8}" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 7"><animateTransform attributeName="transform" type="rotate" from="0 0 -34" to="360 0 -34" dur="14s" repeatCount="indefinite"/></circle></g>${S.meta.noGlow?'<circle cx="0" cy="-30" r="5" fill="#ffd76a" opacity=".85"/>':''}`;
if(b>=3&&S.meta.noGlow)h+=`<g transform="translate(0 -84)" opacity=".8"><circle r="5" fill="#ffe8c0"/><path d="M-4 3l-2 9h12l-2-9z" fill="#ffe8c0"/></g>`;
if(b>=4)h+=`<g opacity=".5">${Array.from({length:12},(_,i)=>`<path d="M0 -34L${Math.round(Math.cos(i/12*6.283)*(r+22))} ${Math.round(-34+Math.sin(i/12*6.283)*(r+22))}" stroke="${c}" stroke-width="1.5"/>`).join('')}</g>`;
return h}
/* 突破过场 */
function btCutscene(){const n=REALMS[S.bt].n;const d=document.createElement('div');d.className='btcut';d.innerHTML=`<div class="pillar" style="--c:${AURAC[Math.min(S.bt,4)]}"></div><div class="btn2">${n}</div><div class="sub">破境而入</div>`;document.body.appendChild(d);document.body.classList.add('btc');setTimeout(()=>{d.remove();document.body.classList.remove('btc')},RM.matches?1200:2800)}
const GRC=[['#1f5550','#2f8f7a'],['#1f4658','#3a7a9a'],['#4a2626','#a0583a'],['#1c2046','#5a4ab0'],['#4a3a1a','#a07a20']];
const ground=()=>{const g=GRC[Math.min(S.bt,4)];return `<rect y="176" width="640" height="44" fill="${g[0]}"/><path d="M0 176h640" stroke="${g[1]}" stroke-width="2"/>`};
/* 战斗场景：全部出战灵兽与随行战傀站在你身后，多了分两排、缩小 */
/* 灵兽站在你左边，战傀在前排挡着；尽量大又不压到人。一两只并肩，三四只分两排（后排垫高、先画）。坐标以 pb（x=120）为原点：左边可用 -84～58，前排 118～250 */
const BSCALE=[1.45,1.5,1.55,1.65,1.75];
function pbZone(a,hi,lo,per,s,wd,up,draw,reg){const out=[];
for(let r=0;r*per<a.length;r++){const row=a.slice(r*per,(r+1)*per),w=row.map(wd),sum=w.reduce((p,q)=>p+q,0),hr=hi-(r%2?14:0),gap=row.length>1?Math.min(4,(hr-lo-sum)/(row.length-1)):0;let x=hr;
row.forEach((o,i)=>{const cx=Math.max(lo+w[i]/2,x-w[i]/2);x-=w[i]+gap;const cy=-r*up-(i%2?5:0);out.push(`<g transform="translate(${cx.toFixed(1)} ${cy})"><g id="pa${reg(o,cx,cy)}"><g transform="scale(${s})">${draw(o)}</g></g></g>`)})}
return out.reverse().join('')}
function partnerSvg(bs,ws){const lo=Math.max(-84,Math.min(-30,stLeft-114)),old=pKeep(),n=bs.length,m=Math.min(6,ws.length),s=n<=1?.98:n<=2?.78:.68,q=m<=2?.95:m<=4?.75:.62;
return pbZone(bs.slice(0,6),58,lo,n<=4?2:3,s,b=>66*BSCALE[b.tier]*s,n<=4?44:34,b=>`<g transform="translate(-32 -60)">${bScene(b)}</g>`,(b,x,y)=>{pReg(old,b.u,b.sp,x,y,s,BSCALE[b.tier]);return b.u})
+pbZone(ws.slice(0,6),250,118,m<=4?2:3,q,()=>44*q,40*q,()=>`<g transform="scale(2)">${MINI('#d9b34a')}<rect x="-8" y="-40" width="16" height="3" rx="1.5" fill="#d0303a"/></g>`,(p,x,y)=>{pReg(old,'p'+p.u,'pup',x,y,q,.8);return 'p'+p.u})}
/* ---- 背景劳作：灵兽、傀儡在一旁干活 ---- */
function workers(){const ws=[];const jobIc=p=>{const a=p.job&&ALLACT[p.job.id||p.job];return a&&SK[a.sk]?`<g transform="translate(-7 -62) scale(.6)">${icon(SK[a.sk].ic,SK[a.sk].c).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`:''};
S.beasts.filter(b=>b.role&&b.role.startsWith('work')).slice(0,2).forEach(b=>ws.push(`<g transform="scale(.5)">${bScene(b)}</g>`));
S.pups.filter(p=>p.job&&p.kind!=='avatar').slice(0,3).forEach(p=>{
if(p.kind==='dz'){const c=typeof curSect==='function'&&inSect()?curSect().c:'#2f8f7a';ws.push(`<g transform="translate(14 0)">${MINI('#e8f1f4')}<path d="M-1 -22l-1 22M1 -22l1 22" stroke="${c}" stroke-width="2"/>${jobIc(p)}</g>`)}
else if(p.kind==='yy'){ws.push(`<g transform="translate(14 0)" opacity=".75"><ellipse cx="0" cy="-16" rx="14" ry="22" fill="#ffd76a" opacity=".25"/>${MINI('#ffe9a8')}<path d="M-5 -35h10" stroke="#f2b632" stroke-width="2"/>${jobIc(p)}</g>`)}
else ws.push(`<g><rect x="-8" y="-30" width="16" height="14" rx="3" fill="#b9874a"/><rect x="-10" y="-16" width="20" height="16" rx="3" fill="#9a7040"/><circle cx="0" cy="-23" r="2.4" fill="#d0303a"/><g transform="translate(14 8)">${jobIc(p)}</g></g>`)});
/* 出战的灵兽平时跟在身边（御兽页已经有它，不重复画） */
const fb=S.view!=='yushou'&&S.beasts.find(b=>b.role==='fight'),W=ws.slice(0,fb?4:5).map(w=>`<g transform="translate(-14 ${w.includes('scale(.5)')?-34:0})">${w}</g>`),xs=[586,534,482,62,118];
const g=W.map((w,i)=>[xs[i],`<g transform="scale(1.45)">${w}</g>`]);if(fb)g.push([232,`<g transform="scale(.8) translate(-32 -60)">${bScene(fb)}</g>`]);
return g.map(([x,w],i)=>`<g id="wk${i}" data-x="${x}" transform="translate(${x} 176)">${w}</g>`).join('')}
/* ---- 洞府随品阶与设施变化 ---- */
function dongDeco(){const d=S.dong,g=d.g;let h='';
if(g>=1)h+=`<path d="M200 176c0-70 50-110 120-110s120 40 120 110" fill="none" stroke="#0b1f20" stroke-width="16" opacity=".8"/>`;
if(g>=2)for(let i=0;i<5;i++)h+=`<path id="cr${i}" d="M${222+i*49} ${120-(i%2)*24}l6-14 6 14-6 8z" fill="#7fe0c0" opacity=".7"/>`;
if(g>=3)h+=`<path d="M266 70h108l-14-14h-80z" fill="#2f8f7a"/><path d="M280 56h80l-40-22z" fill="#2f8f7a"/>`;
if(d.b.lingquan)h+=`<ellipse cx="130" cy="190" rx="44" ry="9" fill="#7fb8f0" opacity=".6"/><ellipse id="rip" cx="130" cy="190" rx="10" ry="2" fill="none" stroke="#e0f4ff" stroke-width="1.5"/>`;
if(d.b.tian)h+=`<g transform="translate(520 188)"><rect x="-36" y="-4" width="72" height="10" fill="#5a3a22"/>${[-24,-8,8,24].map(x=>`<path d="M${x} -4v-12" stroke="#5fae6a" stroke-width="3"/>`).join('')}</g>`;
return h}
function scenery(sky,hill){return `${BG(sky,hill)}${ground()}${workers()}`}

/* ---- 工具与目标 ---- */
function toolSvg(k,c){
if(k==='wood')return `<path d="M-4 0H34l8 0-8 3H-4z" fill="#dfe8ee" stroke="${c}" stroke-width="1"/><path d="M-4 -4v8M-10 0h6" stroke="${c}" stroke-width="3"/><path d="M0 0H36" stroke="${c}" stroke-width="7" opacity=".25" stroke-linecap="round"/>`;
if(k==='mine')return `<rect x="-16" y="-14" width="32" height="24" rx="3" fill="${c}" stroke="#ffe07a" stroke-width="1.5"/><path d="M-9 -14v-8q9-10 18 0v8" fill="${c}" stroke="#ffe07a" stroke-width="1.5"/><path d="M-10 -4h20M-10 3h20M0 -10v18" stroke="#0007" stroke-width="2"/><rect x="-22" y="-18" width="44" height="32" rx="6" fill="none" stroke="#ffe07a" opacity=".35"/>`;
return `<circle r="11" fill="#1f3330" stroke="${c}" stroke-width="2.5"/><circle r="6" fill="none" stroke="${c}" opacity=".6"/><path d="M0 -9l2.5 9L0 9l-2.5-9z" fill="${c}"/><circle r="15" fill="${c}" opacity=".15"/>`}
const actOf=v=>S.act&&S.act.sk===v?ALLACT[S.act.id]:null;
function outItem(v){const a=actOf(v)||[...(ACT[v]||[])].reverse().find(x=>!canDo(x,1));return a&&a.out?Object.keys(a.out)[0]:''}
function outCol(v){const a=actOf(v)||[...(ACT[v]||[])].reverse().find(x=>!canDo(x,1));return a&&a.out?ITEMS[Object.keys(a.out)[0]].c:'#888'}

/* ---- 场景选择 ---- */
const warM=()=>{const t=S.meta&&S.meta.town;return t&&t.march&&(selfMarch()||t.march.mode==='self'||S.view==='sect')?t.march:null};
function sceneOf(){
if(stTrib)return 'trib';if(S.act&&S.act.sk==='combat'&&MONM[S.act.id]&&(MONM[S.act.id].war||MONM[S.act.id].jz))return 'combat';if(warM())return 'war';if(S.view==='shop')return 'fair';
if(TIANDI.includes(S.view)&&!(S.act&&S.act.sk!=='combat'&&(S.view==='combat'||S.view==='dg')&&!S.dgRun)){if(S.view==='combat')return S.act&&S.act.sk==='combat'?'combat':'mapidle';if(S.view==='dg')return S.dgRun?'combat':'dgidle';
if(S.view==='sect')return S.act&&S.act.sk==='combat'&&['sect_rival','zongzhu'].includes(S.act.id)?'combat':'sect';return 'dong'}
if(S.view==='yw'&&!(S.act&&S.act.sk!=='combat'))return S.act&&S.act.sk==='combat'?'combat':'mapidle';if(S.act)return S.act.sk;if(SK[S.view])return S.view;return 'cult'}
function combatBg(){if(S.dgRun){const c=DGBG[S.dgRun.id]||DGBG.luoxia;return BG(c[0],c[1],false)+`<g>${Array.from({length:10},(_,i)=>`<circle id="mote${i}" r="${1.5+i%3}" fill="${c[2]}" opacity=".6"/>`).join('')}</g>`}
const id=S.act&&S.act.id;if(MONM[id]&&MONM[id].jz)return `<defs><radialGradient id="jzb2" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#2a3640"/><stop offset="1" stop-color="#0c1014"/></radialGradient></defs><rect width="640" height="220" fill="url(#jzb2)"/><path d="M0 130l70-50 50 30 80-60 60 40 60-30 80 50 70-40 90 50 80-30v130H0z" fill="#141a20"/><g stroke="#5a6a74" stroke-width="2.4">${Array.from({length:22},(_,i)=>{const x=14+i*29,h=16+(i*7)%14,r=((i*37)%30)-15;return `<g transform="translate(${x} 178) rotate(${r})"><path d="M0 0v-${h}"/><path d="M-5 -${h*.3}h10" stroke="#6a5a3a"/></g>`}).join('')}</g>`;if(MONM[id]&&MONM[id].war)return `<defs><linearGradient id="wsky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1418"/><stop offset="1" stop-color="#5a2a1e"/></linearGradient></defs><rect width="640" height="220" fill="url(#wsky2)"/><circle cx="540" cy="40" r="22" fill="#e0703c" opacity=".5"/><path d="M0 150l60-30 70 22 80-40 90 34 70-26 100 30 80-24 90 20v84H0z" fill="#2b1612" opacity=".9"/><g opacity=".55">${Array.from({length:9},(_,i)=>`<g transform="translate(${20+i*14} ${168+(i%2)*4}) scale(.45)"><path d="M-12 0l4-40h16l4 40z" fill="#2f8f7a"/><circle cx="0" cy="-48" r="9" fill="#f1c9a5"/></g><g transform="translate(${620-i*14} ${168+(i%2)*4}) scale(.45)"><path d="M-12 0l4-40h16l4 40z" fill="#7a2a30"/><circle cx="0" cy="-48" r="9" fill="#f1c9a5"/></g>`).join('')}</g>`;if(id==='sect_rival'||id==='zongzhu')return `${BG('#0e2b2c','#17423f')}<g fill="#0b1f20">${Array.from({length:26},(_,i)=>`<circle id="cw${i}" cx="${20+i*24}" cy="${150+(i%3)*5}" r="7"/>`).join('')}</g><rect x="90" y="166" width="460" height="12" fill="#7a5232"/>`;
const mi=MAPS.findIndex(m=>m.mons.includes(id)||m.boss===id);const c=MAPBG[Math.max(0,mi)];return BG(c[0],c[1])}
/* 昼夜：跟本机时间走 */
const todPhase=()=>{const h=new Date().getHours();return h>=20||h<5?'night':h<7?'dawn':h>=17?'dusk':'day'};
function todLayer(){const ph=todPhase();if(ph==='day')return '';if(ph==='night')return `<g class="tod" pointer-events="none"><rect width="640" height="220" fill="#0a1440" opacity=".32"/>${Array.from({length:14},(_,i)=>`<circle class="star" cx="${(i*97)%640}" cy="${8+(i*53)%70}" r="${1+i%2*.6}" fill="#fff" style="animation-delay:${(i*.37)%3}s"/>`).join('')}</g>`;return `<rect class="tod" width="640" height="220" fill="#ff8a3a" opacity=".12" pointer-events="none"/>`}
/* 斩妖天气：寒渊下雪、焚天原火星、落霞谷薄雾、天外魔域紫光 */
function weather(){if(S.dgRun)return '';const id=S.act&&S.act.id,mi=MAPS.findIndex(m=>m.mons.includes(id)||m.boss===id);const W={1:['mist','#ffffff'],2:['ember','#ff7a2a'],3:['snow','#eaf6ff'],4:['ember','#c890ff']}[mi];if(!W)return '';
if(W[0]==='mist')return `<g class="wx mist" pointer-events="none">${[0,1,2].map(i=>`<ellipse cx="${100+i*220}" cy="${150+i*8}" rx="160" ry="16" fill="#fff" opacity=".08" style="animation-delay:${-i*3}s"/>`).join('')}</g>`;
return `<g class="wx ${W[0]}" pointer-events="none">${Array.from({length:22},(_,i)=>`<circle cx="${(i*61)%640}" cy="0" r="${W[0]==='snow'?1.6+i%3*.6:1.2+i%2}" fill="${W[1]}" style="animation-delay:${-(i*.53)%6}s;animation-duration:${4+i%5}s"/>`).join('')}</g>`}
/* 正在服用/炼化的东西，飘在人物前面 */
function ingrFloat(a){if(!a||!a.in)return '';const i=Object.keys(a.in)[0],it=ITEMS[i];return it?`<g id="ingr" transform="translate(392 112)"><circle r="14" fill="${it.c}" opacity=".18"/><g transform="translate(-10 -10) scale(.84)">${icon(it.ic,it.c).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></g>`:''}
const ALCHF=lv=>lv<20?['#ff8a3a','#ffd23a']:lv<40?['#ff4a2a','#ffb03a']:lv<60?['#3a8aff','#bfe8ff']:lv<80?['#a04aff','#e8c8ff']:['#fff0b0','#ffffff'];
/* 炼体各项的画面：举重物、药浴、寒潭、引雷、打木桩、磨皮、火灼、服丹 */
const TIK={t1:['load','ding','#b08a4a'],tx4:['load','rock','#c9a650'],tx8:['load','block','#4a4f58'],tx10:['load','block','#2a3a5a'],tx12:['load','rainbow',''],tx13:['load','rock','#8a6a42'],
t2:['bath','','#c88a3a'],t6:['bath','','#b3261e'],t5:['bath','','#7a1020'],t3:['pool','',''],t4:['thunder','','#e6f0ff'],tx9:['thunder','','#d8b0ff'],tx1:['post','',''],tx3:['grind','','#b07ae0'],tx7:['grind','','#ffd76a'],tx5:['fire','',''],tx2:['pill','',''],tx6:['pill','',''],tx11:['pill','','']};
/* 服丹练体时，加成格里正用着哪件器具就画哪件，没有就是打坐服丹 */
const TIA={tongshadai:['load','bag','#a8865a'],hanjingzhuang:['post','','#a8e4ff'],zhenshi:['load','rock','#c9a46a'],fuzhongzhuang:['load','block','#6a80b0'],sushentai:['load','rock','#a08a5a']};
const tiK=a=>{if(!a||a.sk!=='ti')return TIK.t1;const g=a.in&&!a.stg?TIA[aidOn('ti')]||TIK.tx2:null;return g||TIK[a.id]||TIK.t1};
/* 炼法：每项归到五种画面之一，并用所耗材料着色 */
const FAK={fa1:'fa1',fab1:'fa2',fab2:'fa2',fab3:'fa6',fab4:'fa2',fab5:'fa2',fab6:'fa6',fac1:'fa2',fac2:'fa2',fac3:'fa6',fac4:'fa2',fac5:'fa2',fac6:'fa6',fac7:'fa2',fac8:'fa2',fac9:'fa6',fx0:'fa1',fx2:'fa1',fx4:'fa1',fx6:'fa1',fx8:'fa1',fa2:'fa2',fx3:'fa2',fx12:'fa2',fa3:'fa3',fx5:'fa3',fx9:'fa3',fx11:'fa3',fx13:'fa3',fa4:'fa4',fx1:'fa4',fx10:'fa4',fa5:'fa5',fx7:'fa5',fa6:'fa6'};
/* 神识：神游类是元神出窍 */
const ASTRAL=['nb2','nb4','nx5','nx12'];
/* 御兽：驯、喂、炼、对练、巡山、操演 */
const YSK={y1:'train',yx2:'spar',yx5:'patrol',yx10:'pack',yx14:'pack',yx3:'refine',yb4:'refine',yb1:'refine',yb5:'refine',yb2:'train',yb6:'train',yx4:'refine',yx7:'refine',yx18:'refine'};
const inCol=a=>a&&a.in?(ITEMS[Object.keys(a.in)[0]]||{}).c:null;
/* 灵草形态按名字：莲、芝、参、果、花、草 */
function herbSvg(o,col){const n=(ITEMS[o]||{}).n||'';
if(/莲/.test(n))return `<ellipse cx="0" cy="-2" rx="30" ry="6" fill="#3a7aa8" opacity=".6"/><ellipse cx="-14" cy="-4" rx="12" ry="4" fill="#3f8a63"/><path d="M0 -8c-12-4-16-16-10-26 4 8 8 12 10 14 2-2 6-6 10-14 6 10 2 22-10 26z" fill="${col}"/><path d="M0 -10c-4-8-2-18 0-24 2 6 4 16 0 24z" fill="#fff8"/>`;
if(/芝|孢/.test(n))return `<path d="M-3 0v-22h6V0z" fill="#e8d8b0"/><path d="M-22 -20c0-16 44-16 44 0z" fill="${col}"/><path d="M-14 -24h28" stroke="#fff5" stroke-width="2"/>`;
if(/参|还魂/.test(n))return `<path d="M0 0V-30" stroke="#3f8a63" stroke-width="3"/>${[-1,1].map(d=>`<path d="M0 -24c${d*14} -2 ${d*20} -10 ${d*20} -18 ${-d*10} 0 ${-d*18} 8 ${-d*20} 18z" fill="#5fae6a"/>`).join('')}<circle cx="-3" cy="-36" r="4" fill="${col}"/><circle cx="4" cy="-38" r="4" fill="${col}"/><circle cx="0" cy="-43" r="4" fill="${col}"/>`;
if(/果|提/.test(n))return `<path d="M0 0V-26" stroke="#6a4a2a" stroke-width="4"/><circle cx="0" cy="-38" r="20" fill="#3f8a63"/>${[[-9,-36],[8,-42],[2,-28],[11,-30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${col}"/>`).join('')}`;
if(/花/.test(n))return `<path d="M0 0V-30" stroke="#3f8a63" stroke-width="3"/><path d="M0 -12c-14 0-20-9-20-18 11 0 20 7 20 18z" fill="#5fae6a"/>${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-48" rx="5" ry="9" fill="${col}" transform="rotate(${r} 0 -40)"/>`).join('')}<circle cx="0" cy="-40" r="5" fill="#ffe07a"/>`;
return `<path d="M0 0V-34" stroke="#3f8a63" stroke-width="3"/><path d="M0 -12c-14 0-20-9-20-18 11 0 20 7 20 18zM0 -20c14 0 20-9 20-18-11 0-20 7-20 18z" fill="#5fae6a"/><circle cx="0" cy="-40" r="10" fill="${col}"/><circle cx="-3" cy="-43" r="3" fill="#fff9"/>`}
/* 灵木：竹类画竹子，雷击木焦黑带电，其余是树 */
function treeSvg(o,col){const n=(ITEMS[o]||{}).n||'';
if(/竹/.test(n))return [-14,0,14].map((x,k)=>`<path d="M${x} 0V-${110-k*12}" stroke="${col}" stroke-width="7"/>${[30,60,90].map(y=>`<path d="M${x-4} -${y}h8" stroke="#0003" stroke-width="2"/>`).join('')}<path d="M${x} -${90-k*10}l16 -10M${x} -${60-k*6}l-16 -8" stroke="#5fae6a" stroke-width="3"/>`).join('');
if(/雷击/.test(n))return `<rect x="-10" y="-70" width="20" height="70" fill="#3a2a22"/><circle cx="0" cy="-92" r="30" fill="#2a3a2a"/><path d="M-6 -110l8 14-6 2 8 16" stroke="#e6f0ff" stroke-width="2" fill="none"/>`;
const big=/建木|扶桑|不死/.test(n);return `<rect x="-${big?14:10}" y="-${big?80:70}" width="${big?28:20}" height="${big?80:70}" fill="#7a5232"/><circle cx="0" cy="-${big?104:92}" r="${big?40:34}" fill="${col}"/><circle cx="-24" cy="-72" r="20" fill="${col}"/><circle cx="24" cy="-74" r="22" fill="${col}"/>${big?`<circle cx="0" cy="-104" r="46" fill="${col}" opacity=".18"/>`:''}`}
/* 矿：晶、砂、石画晶簇，其余是矿脉 */
function oreSvg(o,col){const n=(ITEMS[o]||{}).n||'';
if(/晶|砂|石|壤/.test(n))return [[-4,-26,16],[16,-40,12],[30,-18,10],[6,-8,8]].map(([x,y,h])=>`<path d="M${x} ${y-h}l${h*.45} ${h}-${h*.45} ${h*.6}-${h*.45}-${h*.6}z" fill="${col}" stroke="#fff6" stroke-width=".8"/>`).join('');
return [[-6,-30,7],[14,-50,6],[22,-14,8],[40,-36,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join('')}
/* 左上角「正在 / 待命」前面的图标：这一景属于哪个系统 */
const capIc=v=>v==='fair'?icon('coin'):v==='war'?icon('flag','#f2b632'):v==='trib'?icon('bolt','#9cc8ff'):v==='combat'?(S.dgRun?icon('portal','#c890ff'):icon('cross','#e2786a')):v==='mapidle'?icon('cross','#e2786a'):v==='dgidle'?icon('portal','#c890ff'):v==='sect'?icon('flag','#2f8f7a'):v==='dong'?icon('house','#d9b07a'):SK[v]?icon(SK[v].ic,SK[v].c):icon('wheel','#7fd0b8');
function stageSync(){
const el=document.getElementById('stage');if(!el)return;
const v=sceneOf();const a=S.act?ALLACT[S.act.id]:null;
const key=[S.view==='yw'?'yw':'',todPhase(),SLOTS.map(sl=>(S.eq[sl]||'')+'q'+((eqG(sl)||{}).q||0)).join('.'),S.sect.id,v,S.bt,S.act?S.act.id:'',v==='ti'?aidOn('ti')||'':'',S.tools[v]||0,S.dgRun?S.dgRun.id:'',v==='farm'?S.farm.length:'',S.beasts.map(b=>b.role+b.tier).join(),S.pups.map(p=>p.job?1:0).join(),S.dong.g,Object.values(S.dong.b).join(),S.sect.own,S.sect.missionPay,v==='yushou'?(S.beasts[0]?.sp||''):'',!!S.meta.noGlow,!!S.meta.wearHue,JSON.stringify(S.jie||{}),TIANDI.includes(S.view)||!S.act?S.view:'',S.eq.weapon,S.eq.armor,(eqG('weapon')||{}).fm,(eqG('weapon')||{}).q,(eqG('armor')||{}).q,(warM()||{}).vid,v==='fair'?fairKey():''].join('|');
if(key===stKey)return;stKey=key;stScene=v;strikeIdx=-1;el.dataset.sc=v;
let svg='',cap;
if(v==='war'){const M=warM(),V=RIVALS.find(x=>x.id===M.vid);cap=`${M.mode==='self'?'宗主亲征':'弟子出征'} · ${V.n}`}else if(v==='trib')cap=stTrib.xm?'渡劫 · 天雷与心魔':'渡劫 · 九天雷劫';
else if(v==='combat')cap=S.dgRun?`${DGS.find(d=>d.id===S.dgRun.id).n} · 第 ${S.dgRun.i+1} 关`:MONM[S.act.id]&&MONM[S.act.id].war?'宗门战 · '+MONM[S.act.id].n:MONM[S.act.id]&&MONM[S.act.id].jz?MONM[S.act.id].n:['sect_rival','zongzhu'].includes(S.act.id)?'宗门大比':'斩妖 · '+MONM[S.act.id].n;
else if(v==='mapidle')cap=S.view==='yw'?'妖王 · 选一位妖王':'斩妖 · 选一处地方';else if(v==='dgidle')cap='秘境 · 选一处秘境';else if(v==='sect')cap=sectName()==='宗门'?'拜山入宗':sectName();else if(v==='dong')cap='洞府';else if(v==='fair')cap=!a?S.act?S.dgRun?'秘境':'斩妖 · '+(MONM[S.act.id]||{n:''}).n:'坊市':actName(a);
else cap=a&&a.sk===v?actName(a):(SK[v]?SK[v].n:'');
const busy=!!S.act;
if(v==='war'){const M=warM(),V=RIVALS.find(x=>x.id===M.vid),me=M.mode==='self';
const fig=(id,x,c,dir,k)=>`<g id="${id}" data-x="${x}" transform="translate(${x} 182)"><g transform="scale(${dir*.62} .62)"><path d="M-12 0l4-40h16l4 40z" fill="${c}"/><circle cx="0" cy="-48" r="9" fill="#f1c9a5"/><path d="M-9 -50c0-12 18-12 18 0-3-5-15-5-18 0z" fill="#1d1d24"/><path d="M6 -30l26 -22" stroke="${k}" stroke-width="3" stroke-linecap="round"/></g></g>`;
const flag=(x,c,n,id)=>`<g id="${id}" transform="translate(${x} 182)"><path d="M0 0V-120" stroke="#5a3a22" stroke-width="4"/><path d="M0 -118h${x<320?54:-54}v34h${x<320?-54:54}z" fill="${c}"/><text x="${x<320?27:-27}" y="-95" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${n}</text></g>`;
svg=`<defs><linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1418"/><stop offset="1" stop-color="#5a2a1e"/></linearGradient></defs><rect width="640" height="220" fill="url(#wsky)"/><circle cx="520" cy="46" r="26" fill="#e0703c" opacity=".55"/>
<path d="M0 150l60-30 70 22 80-40 90 34 70-26 100 30 80-24 90 20v84H0z" fill="#2b1612" opacity=".9"/><rect y="182" width="640" height="38" fill="#3a2016"/><path d="M0 182h640" stroke="#6a3a22" stroke-width="2"/>
${flag(34,'#2f8f7a',(S.meta.town.name||'我')[0],'wfa')}${flag(606,'#a8323a',V.n[0],'wfb')}
<g id="wdust" opacity=".5">${Array.from({length:8},(_,i)=>`<ellipse id="wd${i}" cx="320" cy="184" rx="14" ry="6" fill="#8a6a50"/>`).join('')}</g>
${Array.from({length:7},(_,i)=>fig('wa'+i,120+i*22,'#2f8f7a',1,'#cfe8ff')).join('')}${Array.from({length:7},(_,i)=>fig('wb'+i,520-i*22,'#7a2a30',-1,'#ffb0a0')).join('')}
${me?`<g id="whero" transform="translate(250 182)">${hero('arm')}${weaponArm(look())}</g>`:''}
${[0,1,2].map(i=>`<path id="wsl${i}" d="" stroke="#fff6d0" stroke-width="3" fill="none" stroke-linecap="round" opacity="0"/>`).join('')}
<g transform="translate(170 204)"><rect width="300" height="9" rx="4" fill="#0008"/><rect id="wbar" width="150" height="9" rx="4" fill="#2f8f7a"/><rect x="150" width="150" height="9" rx="4" fill="#a8323a" id="wbar2"/><path d="M-38 -1v11M-38 -1h8l-2 3 2 3h-8" stroke="#7fd0b8" stroke-width="1.4" fill="#2f8f7a"/><path d="M308 -1v11M308 -1h8l-2 3 2 3h-8" stroke="#ffb0a0" stroke-width="1.4" fill="#a8323a"/><text x="-6" y="8" text-anchor="end" font-size="10" fill="#bfe8d8">我方</text><text x="320" y="8" font-size="10" fill="#ffb0a0">${V.n}</text></g>
<rect id="flash" width="640" height="220" fill="#fff" opacity="0"/><g id="fx"></g>`}
else if(v==='trib'){svg=`<rect width="640" height="220" fill="#0a0c14"/><g id="cloud">${Array.from({length:9},(_,i)=>`<ellipse cx="${30+i*75}" cy="${18+(i%2)*10}" rx="70" ry="26" fill="#1c2030"/>`).join('')}</g>${ground()}
<g id="xm" opacity="0">${[230,410].map(x=>`<g transform="translate(${x} 176)" opacity=".7"><path d="M-14 0l4-46h20l4 46z" fill="#2a0a14"/><circle cx="0" cy="-55" r="11" fill="#2a0a14"/><circle cx="-4" cy="-57" r="2" fill="#e2483a"/><circle cx="4" cy="-57" r="2" fill="#e2483a"/></g>`).join('')}</g>
<g transform="translate(320 176)">${SITTER('#2f8f7a')}</g><circle id="shield" cx="320" cy="146" r="46" fill="none" stroke="#f2b632" stroke-width="2" opacity=".5"/>
${[0,1,2].map(i=>`<path id="lb${i}" d="" stroke="#e6f0ff" stroke-width="3" fill="none" opacity="0"/>`).join('')}<rect id="flash" width="640" height="220" fill="#fff" opacity="0"/><g id="fx"></g>`}
else if(v==='cult'||v==='shen'){const ia=actOf(v),c=inCol(ia)||(v==='shen'?'#c890ff':'#7fe0c0'),astral=v==='shen'&&ia&&ASTRAL.includes(ia.id);svg=`${BG()}<path d="M0 220V180c80-14 160-10 240 0s180 8 260-4 100 0 140 4v40z" fill="#1f5550"/>${dongDeco()}<path d="M230 220l24-44h132l26 44z" fill="#0b1f20"/>${workers()}
<g${fxFull()?' display="none"':''}><circle id="aura" cx="320" cy="150" r="40" fill="${c}" opacity=".15"/><circle id="ring" cx="320" cy="150" r="54" fill="none" stroke="${c}" stroke-width="1.5" opacity=".4"/></g>
<g id="hero" transform="translate(320 176)">${SITTER(v==='shen'?'#8a5ad0':'#2f8f7a')}</g>${ingrFloat(ia)}${astral?`<g id="astral" opacity=".55"><g transform="scale(1.4)">${MINI('#e0c8ff')}</g></g>`:''}
<g>${Array.from({length:12},(_,i)=>`<circle id="q${i}" r="${2+i%3}" fill="${i%4===0?'#f2b632':c}"/>`).join('')}</g><g id="fx"></g>`}
else if(v==='herb'){const col=outCol('herb');svg=`${scenery()}<g transform="translate(400 176)"><path d="M-40 0c10-20 20-24 30-10M40 0c-8-18-20-22-28-8" stroke="#3f8a63" stroke-width="3" fill="none"/></g>
<path id="beam" d="M352 146L400 138" stroke="${col}" stroke-width="3" opacity=".0" stroke-linecap="round"/>
<g id="herb" transform="translate(400 176)"><circle cx="0" cy="-40" r="16" fill="${col}" opacity=".18"/>${herbSvg(outItem('herb'),col)}</g>
<g id="hero" transform="translate(320 176)">${hero('tool')}${toolArm(look(),`<g transform="translate(15 0) scale(.85)"><g id="arm">${toolSvg('herb',TOOLC[S.tools.herb||0])}</g></g>`)}</g><g id="fx"></g>`}
else if(v==='wood'){const col=outCol('wood');svg=`${scenery()}<g id="tgt" transform="translate(440 176)">${treeSvg(outItem('wood'),col)}</g><path d="M428 176h24" stroke="#5a3a22" stroke-width="6"/>
<g id="hero" transform="translate(376 176)">${hero('tool')}${toolArm(look(),`<g transform="translate(4 0)">${toolSvg('wood',TOOLC[S.tools.wood||0])}</g>`,-40)}</g><g id="fx"></g>`}
else if(v==='mine'){const col=outCol('mine');svg=`${BG('#0c1414','#1a2422')}<path d="M380 176l20-120 80-30 60 20 100 0v130z" fill="#3a403e"/><path d="M400 56l80-30 60 20" stroke="#fff2" stroke-width="2" fill="none"/>${ground()}${workers()}
<g id="tgt" transform="translate(410 150)">${oreSvg(outItem('mine'),col)}</g>
<g id="hero" transform="translate(352 176)">${hero('tool')}${toolArm(look(),`<g transform="translate(17 0) rotate(20) scale(.62)">${toolSvg('mine',TOOLC[S.tools.mine||0])}</g>`,-20)}</g><g id="fx"></g>`}
else if(v==='ti'){const K=tiK(a),id=a&&a.sk==='ti'?a.id:'t1',kind=K[0],col=K[2];
if(kind==='load'){const obj=K[1]==='ding'?`<path d="M-30 -106h60l-6 28h-48z" fill="${col}"/><path d="M-38 -112h76v7h-76z" fill="#7a5a2a"/><path d="M-20 -78l-5 10M20 -78l5 10" stroke="${col}" stroke-width="5"/><circle cx="0" cy="-92" r="5" fill="#f2d36b"/>`
:K[1]==='bag'?`<path d="M-26 -104q-14 26 0 32h52q14-6 0-32z" fill="${col}"/><path d="M-22 -112h44l-6 8h-32z" fill="#8a6a42"/><path d="M-22 -103h44" stroke="#d8483a" stroke-width="3"/><path d="M-29 -88h58v9h-58z" fill="#e08a4a"/>`
:K[1]==='block'?`<rect x="-34" y="-104" width="68" height="30" rx="3" fill="${col}"/><path d="M-34 -96h68M-12 -104v30M14 -104v30" stroke="#0003" stroke-width="2"/>`
:K[1]==='rainbow'?`<path d="M-40 -74c-6-22 14-36 40-36s46 14 40 36z" fill="#8a8a9a"/>${['#ff6a5a','#ffd76a','#7fcf7a','#7fb8f0','#c890ff'].map((c,k)=>`<circle cx="${-26+k*13}" cy="${-86+(k%2)*8}" r="5" fill="${c}"/>`).join('')}`
:`<path d="M-40 -74c-6-22 14-36 40-36s46 14 40 36z" fill="${col}"/><path d="M-20 -90l12 6 10-10" stroke="#0004" stroke-width="2" fill="none"/>`;
/* 没在练时把东西搁在脚边，人垂手站着。人压低到 .86，手臂不跟着压扁；鼎是托着两只鼎足 */const arms=`<g transform="scale(1 ${1/.86})">${liftArms(look(),K[1]==='ding'?25:K[1]==='bag'?20:24,{ding:-67.5,bag:-72}[K[1]]||-74)}</g>`;
svg=a&&a.sk==='ti'?`${scenery()}<g id="hero" transform="translate(320 176)"><g transform="scale(1 .86)">${hero('none',true,false,arms)}</g><g id="rock">${obj}</g></g><g id="fx"></g>`:`${scenery()}<g transform="translate(400 250)">${obj}</g><g id="hero" transform="translate(320 176)">${hero()}</g><g id="fx"></g>`}
else if(kind==='thunder')svg=`${BG('#0a0c18','#141a2a')}${ground()}<g id="cloud">${[200,320,440].map(x=>`<ellipse cx="${x}" cy="24" rx="80" ry="22" fill="#1c2030"/>`).join('')}</g><g id="hero" transform="translate(320 176)">${hero()}</g><path id="lb0" d="" stroke="${col}" stroke-width="3" fill="none"/><rect id="flash" width="640" height="220" fill="#fff" opacity="0"/><g id="fx"></g>`;
else if(kind==='post')svg=`${scenery()}<g id="post" transform="translate(372 176)"><rect x="-9" y="-84" width="18" height="84" rx="3" fill="${col||'#6a4a2a'}"/><path d="M-9 -64h-14M-9 -42h-16M9 -54h14" stroke="${col?'#6fb8dc':'#5a3a22'}" stroke-width="6" stroke-linecap="round"/></g><g id="hero" transform="translate(312 176)">${hero(false,false,false,'','side')}</g><g id="fx"></g>`;
else if(kind==='grind')svg=`${scenery()}<g id="hero" transform="translate(320 176)">${hero()}</g><g id="orb">${[0,1,2,3].map(k=>`<path id="gr${k}" d="M0 -9l6 9-6 9-6-9z" fill="${col}" stroke="#fff6"/>`).join('')}</g><g id="fx"></g>`;
else if(kind==='fire')svg=`${scenery()}<ellipse cx="320" cy="130" rx="36" ry="54" fill="#ff7a2a" opacity=".18" id="fglow"/><g id="hero" transform="translate(320 176)">${hero()}</g>${[-34,0,34].map((x,k)=>`<g id="fl${k}" transform="translate(${320+x} 178)"><path d="M-14 0c0-14 8-18 6-32 10 8 14 16 14 22 2-8 2-12 6-18 4 10 8 16 8 28z" fill="#ff7a2a"/><path d="M-6 0c0-8 4-10 3-18 6 5 8 9 8 13z" fill="#ffd23a"/></g>`).join('')}<g id="fx"></g>`;
else if(kind==='pill')svg=`${scenery()}<circle id="pring" cx="320" cy="140" r="46" fill="none" stroke="#ffd76a" stroke-width="2" opacity=".4"/><g id="hero" transform="translate(320 176)">${SITTER('#c88a3a')}</g>${ingrFloat(a&&a.sk==='ti'?a:null)}<g id="fx"></g>`;
else{const col=kind==='pool'?'#9cc8ff':K[2];svg=`${scenery()}<g transform="translate(320 176)">${kind==='pool'?`<ellipse cx="0" cy="-4" rx="110" ry="16" fill="${col}" opacity=".7"/>${[-80,-40,50,90].map(x=>`<path d="M${x} -10l6-12 6 12z" fill="#e8f6ff"/>`).join('')}`:`<path d="M-56 -40h112l-8 40h-96z" fill="#7a5232"/><ellipse cx="0" cy="-40" rx="56" ry="9" fill="${col}"/>`}
<g id="hero" transform="translate(0 ${kind==='pool'?-8:-36})">${jieGlow(-14)}<path d="M-19 6q2-11 12-13h14q10 2 12 13z" fill="#f1c9a5" stroke="#0003" stroke-width=".8"/><circle cx="0" cy="-16" r="11" fill="#f1c9a5"/><path d="M-11 -16c0-15 22-15 22 0-4-6-18-6-22 0z" fill="#1d1d24"/><circle cx="0" cy="-30" r="5" fill="#1d1d24"/><path d="M-5 -15q2-2 4 0M1 -15q2-2 4 0" stroke="#222" stroke-width="1.2" fill="none"/></g>
${[0,1,2,3].map(i=>`<path id="st${i}" d="M${-30+i*20} -50q-6-10 0-20t0-20" stroke="${kind==='pool'?'#e8f6ff':'#fff'}" stroke-width="3" fill="none" opacity=".4"/>`).join('')}</g><g id="fx"></g>`}}
else if(v==='forge'){const fa=actOf('forge')||[...ACT.forge].reverse().find(x=>!canDo(x,1))||ACT.forge[0];
let kind='ingot',col='#e08a4a',ic='ingot';
if(fa.gear){const g=GEAR[fa.gear];kind=g.slot==='weapon'?'blade':'armor';col=g.c||'#cfe7e0';}
else if(fa.tool){kind='tool';col=TOOLC[fa.tool.t]||'#9a8a6a';ic=TOOLIC[fa.tool.sk]}
else if(fa.out){const o=Object.keys(fa.out)[0];col=ITEMS[o].c;ic=ITEMS[o].ic;kind=ic==='ingot'?'ingot':'part'}
const piece=kind==='blade'?`<path d="M-34 0h56l10 -3-10-3h-56z" fill="${col}"/><rect x="-44" y="-7" width="10" height="8" fill="#6a4a2a"/><path d="M-34 -9v12" stroke="#c9a640" stroke-width="3"/>`
:kind==='armor'?`<path d="M-22 -2l6-14h32l6 14-8 2-4-6v8h-20v-8l-4 6z" fill="${col}"/>`
:kind==='ingot'?'':`<g transform="translate(-14 -24) scale(1.2)">${icon(ic,col).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;
if(kind==='ingot')svg=`${scenery()}<g transform="translate(400 176)"><ellipse cx="0" cy="-1" rx="26" ry="3" fill="#ff5a1a" opacity=".6"/><path d="M-18 -2l30 -6M-14 -8l30 6" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/><g id="ffl"><path d="M-20 -4c-4-8 0-14-1-22 6 4 8 9 8 13 1-7 4-12 8-18 4 7 6 12 5 18 2-4 5-7 8-9 2 8 0 14-3 18z" fill="#ff7a2a"/><path d="M-10 -4c-2-6 1-10 1-14 4 4 4 7 4 9 2-4 3-6 6-9 2 6 2 10-1 14z" fill="#ffd36a"/></g><rect x="-38" y="-32" width="9" height="32" rx="1" fill="#4a4f58"/><rect x="29" y="-32" width="9" height="32" rx="1" fill="#4a4f58"/><rect x="-42" y="-34" width="84" height="4" rx="1" fill="#3a3f48"/><path d="M-34 -56h68l-8 22h-52z" fill="#5c6470"/><ellipse id="melt" cx="0" cy="-56" rx="30" ry="6" fill="#ff8a3a"/></g>
<g transform="translate(480 176)"><rect x="-26" y="-14" width="52" height="14" fill="#3a3f48"/><rect id="ing" x="-20" y="-12" width="40" height="10" rx="2" fill="${col}" opacity="0"/></g><path id="pour" d="M432 121q28 0 46 40" stroke="#ff8a3a" stroke-width="5" fill="none" opacity="0"/>
<g id="hero" transform="translate(320 176)">${hero('tool')}${toolArm(look(),'<path d="M-4 -1l44 -4M-4 1l44 4" stroke="#7a8494" stroke-width="2.6" stroke-linecap="round"/>',28)}</g><g id="fx"></g>`;
else svg=`${scenery()}<g transform="translate(400 176)"><path d="M-46 -40h92l-12 14v26h-68v-26z" fill="#3a3f48"/><g id="hot" transform="translate(0 -42)">${piece}</g><rect id="heat" x="-40" y="-56" width="80" height="16" fill="#ff8a3a" opacity="0"/></g>
<g transform="translate(500 176)"><path d="M-18 0l-4-30h44l-4 30z" fill="#5a6b78"/><ellipse cx="0" cy="-30" rx="22" ry="5" fill="#7fb8f0"/></g><ellipse id="steam" cx="500" cy="120" rx="20" ry="12" fill="#fff" opacity="0"/>
<g id="hero" transform="translate(330 176)">${hero('tool')}${toolArm(look(),'<path d="M-6 0H26" stroke="#8a5a34" stroke-width="3.6" stroke-linecap="round"/><path d="M21 -9h11v18h-11z" fill="#8a94a4" stroke="#0008" stroke-width=".9"/>',-70)}</g><g id="fx"></g>`;stForge={kind,col}}
else if(v==='fa'){const fa0=a&&a.sk==='fa'?a:null,id=FAK[fa0?fa0.id:'fa1']||'fa1',tc=inCol(fa0),C5=['#ffe07a','#7fcf7a','#9cc8ff','#ff8a3a','#d9b07a'];
const base=`${BG('#101a2a','#1b2c40')}<path d="M0 220V180c80-14 160-10 240 0s180 8 260-4 100 0 140 4v40z" fill="#1f5550"/>${workers()}`;
let extra='';
if(id==='fa1')extra=`<g id="mand" transform="translate(320 120)" opacity=".5">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M0 -46q8 20 0 34q-8-14 0-34z" fill="${tc||'#c890ff'}" transform="rotate(${i*45})"/>`).join('')}<circle r="14" fill="none" stroke="#f2b632" stroke-width="2"/></g>`;
else if(id==='fa2')extra=`<g>${Array.from({length:10},(_,i)=>`<circle id="dr${i}" r="4" fill="${tc||'#9cc8ff'}"/>`).join('')}</g><circle id="core" cx="320" cy="132" r="6" fill="#bfe8ff"/>`;
else if(id==='fa3')extra=`<g>${C5.map((c,i)=>`<circle id="eo${i}" r="9" fill="${c}"/>`).join('')}</g>`;
else if(id==='fa4')extra=`<ellipse cx="320" cy="186" rx="120" ry="16" fill="#7fb8f0" opacity=".6"/><ellipse id="rip" cx="320" cy="186" rx="10" ry="2" fill="none" stroke="#e0f4ff" stroke-width="1.5"/><g id="veins" opacity=".7"><path d="M320 150v-30M306 150l-14-18M334 150l14-18" stroke="#9cc8ff" stroke-width="2" fill="none"/></g>`;
else if(id==='fa5')extra=`<g id="cloud">${[220,320,420].map(x=>`<ellipse cx="${x}" cy="22" rx="80" ry="20" fill="#1c2030"/>`).join('')}</g><path id="lb0" d="" stroke="#e6f0ff" stroke-width="3" fill="none"/><rect id="flash" width="640" height="220" fill="#fff" opacity="0"/>`;
else extra=`<circle id="aura" cx="320" cy="150" r="50" fill="#b3261e" opacity=".2"/>`;
svg=`${base}${extra}<g id="hero" transform="translate(320 176)">${SITTER('#5a7ad0')}</g>${ingrFloat(fa0)}<g id="fx"></g>`}
else if(v==='alch'){const aa=actOf('alch'),pc=aa&&aa.out?ITEMS[Object.keys(aa.out)[0]].c:'#ffd23a',fc=ALCHF(aa?aa.lv:1);svg=`${scenery()}<g id="flame" transform="translate(320 180)"><path d="M-30 0c0-20 14-26 10-46 14 10 20 22 20 30 4-14 2-20 10-30 8 16 20 26 20 46z" fill="${fc[0]}"/><path d="M-14 0c0-12 8-16 6-28 8 6 12 14 12 18 2-8 2-12 6-18 4 10 10 16 10 28z" fill="${fc[1]}"/></g>
<g transform="translate(320 150)"><path d="M-52 -40h104l-10 56h-84z" fill="#b08a4a"/><path d="M-58 -46h116v10h-116z" fill="#8a6a32"/><path d="M-26 -60h52l-6 14h-40z" fill="#8a6a32"/><circle cx="0" cy="-64" r="7" fill="#f2b632"/><path d="M-44 16l-8 22M44 16l8 22" stroke="#6a4a22" stroke-width="6"/></g><circle id="glow" cx="320" cy="100" r="30" fill="${pc}" opacity="0"/><circle id="pill" cx="320" cy="86" r="7" fill="${pc}" opacity="0"/><g id="fx"></g>`}
else if(v==='fu'){const fa=actOf('fu')||[...ACT.fu].reverse().find(x=>!canDo(x,1))||ACT.fu[1],o=fa.out?Object.keys(fa.out)[0]:'fu_huo',it=ITEMS[o];
const desk=`<rect x="200" y="140" width="240" height="14" fill="#7a5232"/><path d="M220 154v22M420 154v22" stroke="#5a3a22" stroke-width="6"/>`;
if(o==='fuzhi')svg=`${scenery()}${desk}<g transform="translate(320 140)">${[0,1,2,3].map(i=>`<rect id="sh${i}" x="-34" y="${-6-i*4}" width="68" height="4" fill="#f2d36b" stroke="#c9a640" stroke-width=".6" opacity="0"/>`).join('')}<rect x="-70" y="-10" width="30" height="10" fill="#5fae6a"/><g id="press" transform="translate(0 -40)"><rect x="-40" y="-10" width="80" height="10" rx="3" fill="#8a6a42"/><path d="M0 -10v-18" stroke="#5a3a22" stroke-width="5"/></g></g><g id="fx"></g>`;
else if(o==='lingmo')svg=`${scenery()}${desk}<g transform="translate(320 140)"><ellipse cx="0" cy="-4" rx="46" ry="10" fill="#2a2a30"/><ellipse id="ink" cx="0" cy="-5" rx="20" ry="4" fill="#1a1a22"/><g id="stick"><rect x="-8" y="-64" width="16" height="58" rx="3" fill="#20202a" stroke="#4a4a5a"/><path d="M-8 -50h16" stroke="#f2b632" stroke-width="2"/></g></g><g id="fx"></g>`;
else{const ch=FUCH[o]||it.ch||it.n[0],ink=['fu_huo','fu_lei','fu_wl'].includes(o)?'#d0303a':it.c;
svg=`${scenery()}${desk}<g transform="translate(320 104)"><rect x="-32" y="-46" width="64" height="94" fill="#f2d36b" stroke="#c9a640"/><rect x="-26" y="-40" width="52" height="82" fill="none" stroke="${ink}" stroke-width="1.5" stroke-dasharray="300" stroke-dashoffset="300" id="frm"/>
<text id="lt" x="0" y="-26" font-size="10" fill="${ink}" text-anchor="middle" opacity="0">敕令</text><text id="ch" x="0" y="20" font-size="38" font-weight="500" fill="${ink}" fill-opacity="0" stroke="${ink}" stroke-width="1" stroke-dasharray="400" stroke-dashoffset="400" text-anchor="middle">${ch}</text>
<path id="tail" d="M-14 30q14 8 28 0M0 26v14" stroke="${ink}" stroke-width="2" fill="none" stroke-dasharray="80" stroke-dashoffset="80"/></g>
<g id="brush" transform="translate(340 80)"><path d="M0 0l20-40" stroke="#5a3a22" stroke-width="4"/><path d="M0 0l-3 6 6 0z" fill="#1a1a1a"/></g><circle id="seal" cx="320" cy="104" r="40" fill="${it.c}" opacity="0"/><g id="fx"></g>`}}
else if(v==='zhen'){const za=actOf('zhen'),zc=za&&za.out?ITEMS[Object.keys(za.out)[0]].c:'#c890ff';svg=`${BG('#160f26','#251a3d')}<ellipse cx="320" cy="180" rx="200" ry="34" fill="#0b0716"/><g transform="translate(320 180) scale(1 .3)"><circle id="zc1" r="150" fill="none" stroke="${zc}" stroke-width="5" stroke-dasharray="943" stroke-dashoffset="943"/><circle id="zc2" r="100" fill="none" stroke="#7fe0c0" stroke-width="4" stroke-dasharray="629" stroke-dashoffset="629"/><path id="zc3" d="M0 -150L130 75H-130Z M0 150L130 -75H-130Z" fill="none" stroke="#f2b632" stroke-width="4" stroke-dasharray="1600" stroke-dashoffset="1600"/></g><g transform="translate(320 150)">${SITTER('#8a5ad0')}</g><g id="fx"></g>`}
else if(v==='kui'){const ka=actOf('kui'),kc=ka&&ka.pup?(ka.pup.corpse?'#5a7a5a':['#b9874a','#b9874a','#7a8290','#a8e4ff','#ffd76a','#f2b632'][ka.pup.tier]):'#b9874a';svg=`${scenery()}<rect x="250" y="150" width="140" height="10" fill="#7a5232"/><g transform="translate(320 150)"><rect id="kp1" x="-12" y="-70" width="24" height="20" rx="4" fill="${kc}" opacity=".2"/><rect id="kp2" x="-16" y="-48" width="32" height="30" rx="4" fill="${kc}" opacity=".2"/><path id="kp3" d="M-16 -44l-14 20M16 -44l14 20M-8 -18l-4 18M8 -18l4 18" stroke="#5c6470" stroke-width="6" stroke-linecap="round" opacity=".2"/><circle id="kp4" cx="0" cy="-34" r="5" fill="#d0303a" opacity=".2"/></g><g id="fx"></g>`}
else if(v==='farm'){syncPlots();const n=Math.min(8,S.farm.length);svg=`${BG()}<rect y="150" width="640" height="70" fill="#5a3a22"/>${S.farm.slice(0,n).map((p,i)=>{const x=60+i*(520/Math.max(1,n-1||1));return `<g transform="translate(${n===1?320:x} 190)"><ellipse rx="30" ry="8" fill="#3a2414"/><g id="crop${i}"></g></g>`}).join('')}<g id="fx"></g>`}
else if(v==='yushou'){const b=S.beasts[0],ya=actOf('yushou'),yk=ya?(YSK[ya.id]||(ya.in?'feed':'train')):'train',spr=b?bScene(b):'',bm=x=>`<g transform="translate(-40 -84) scale(1.25)">${x}</g>`;
let ex='';if(yk==='feed'&&ya){const it=ITEMS[Object.keys(ya.in)[0]];ex=`<g transform="translate(338 176)"><path d="M-18 -10h36l-5 10h-26z" fill="#8a6a42"/><g transform="translate(-9 -24) scale(.75)">${icon(it.ic,it.c).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></g>`}
else if(yk==='refine')ex=`<circle id="bring" cx="380" cy="130" r="50" fill="none" stroke="${inCol(ya)||'#c890ff'}" stroke-width="3" opacity=".5"/>`;
const pack=yk==='pack'?S.beasts.slice(1,3).map((x,k)=>`<g id="bp${k}" transform="translate(${470+k*60} 176)"><g transform="translate(-24 -50) scale(.75)">${bScene(x)}</g></g>`).join(''):'';
svg=`${scenery()}<g id="hero" transform="translate(250 176)">${hero(false,false,false,'',b?'side':'front')}</g>${ex}${b?`<g id="bst" transform="translate(380 176)"><g id="bsf">${bm(spr)}</g></g>`:''}${pack}${yk==='refine'?ingrFloat(ya).replace('translate(392 112)','translate(380 60)'):''}<g id="fx"></g>`;stYs=yk}
else if(v==='combat'){svg=`${combatBg()}${ground()}<g id="portal" opacity="0" transform="translate(440 130)"><ellipse rx="34" ry="50" fill="none" stroke="${S.dgRun?(DGBG[S.dgRun.id]||DGBG.luoxia)[2]:'#c890ff'}" stroke-width="5"/><ellipse rx="22" ry="34" fill="#0008"/></g><g id="pj" transform="translate(200 176)">${jieBack()+jieGlow()}</g><g id="ph" transform="translate(200 176)">${hero('arm',false,true)}${jieFront()}${weaponArm(look())}</g><g id="pb" transform="translate(120 176)"></g><ellipse id="mglow" cx="440" cy="128" rx="62" ry="58" fill="#ff4a3a" opacity="0"/><g id="mh" transform="translate(440 176)"></g><g id="mg" transform="translate(440 176)"></g>
<rect x="160" y="40" width="80" height="6" rx="3" fill="#0008"/><rect id="phb" x="160" y="40" width="80" height="6" rx="3" fill="#e2483a"/><rect x="160" y="49" width="80" height="4" rx="2" fill="#0008"/><rect id="pmb" x="160" y="49" width="80" height="4" rx="2" fill="#7fb8f0"/><rect x="160" y="55" width="80" height="3" rx="1.5" fill="#0008"/><rect id="pzb" x="160" y="55" width="0" height="3" rx="1.5" fill="#f28a3a"/>
<g id="bossv" opacity="0"><rect width="640" height="220" fill="url(#bvg)"/></g><defs><radialGradient id="bvg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#8a0a0a" stop-opacity=".75"/></radialGradient></defs><text id="mnm" x="440" y="68" text-anchor="middle" font-size="12" fill="#fff" stroke="#0009" stroke-width="3" paint-order="stroke"></text><rect x="400" y="40" width="80" height="6" rx="3" fill="#0008"/><rect id="mhb" x="400" y="40" width="0" height="6" rx="3" fill="#e2483a"/><rect x="400" y="49" width="80" height="3" rx="1.5" fill="#0008"/><rect id="mtb" x="400" y="49" width="0" height="3" rx="1.5" fill="#ffb03a"/><g id="fx"></g>`;C.shown=undefined;MVW.m=undefined;MGH=null;C.shownB=undefined;dgI=S.dgRun?S.dgRun.i:-1}
else if(v==='mapidle'){const mi=Math.min(S.bt,4),c=MAPBG[mi];svg=`${BG(c[0],c[1])}${ground()}<g id="hero" transform="translate(300 176)">${hero('arm',false,false,'','front')}${weaponArm(look(),1)}</g><path id="grass" d="M380 176q6-16 12 0q6-18 12 0q6-14 12 0" fill="#3f8a63"/><g id="fx"></g>`}
else if(v==='dgidle'){svg=`${BG('#120a22','#2a1648')}${ground()}<g transform="translate(420 120)"><ellipse id="pt1" rx="40" ry="58" fill="none" stroke="#c890ff" stroke-width="5"/><ellipse id="pt2" rx="26" ry="40" fill="none" stroke="#7fe0c0" stroke-width="3"/><ellipse rx="22" ry="34" fill="#0009"/></g><g transform="translate(290 176)">${hero()}</g><g id="fx"></g>`}
else if(v==='sect'){const t=S.meta.town,own=!!(t&&S.sect.own),n=own?Math.min(8,2+Math.floor(t.disc/5)):4,mission=S.sect.missionPay&&S.time<S.sect.mission;
svg=`${BG()}${ground()}<g transform="translate(400 176)"><rect x="-90" y="-50" width="180" height="50" fill="#123130"/><path d="M-110 -50h220l-24-24h-172z" fill="${own?'#2f8f7a':'#0b1f20'}"/><rect x="-20" y="-36" width="40" height="36" fill="#0b1f20"/><path d="M-100 0h200" stroke="#7a5232" stroke-width="4"/>${own?`<text x="0" y="-56" font-size="13" fill="#f2b632" text-anchor="middle">${(t.name||'宗门').slice(0,6)}</text>`:''}</g>
${[200,600].map(x=>`<g transform="translate(${x} 176)"><path d="M0 0v-70" stroke="#5a3a22" stroke-width="3"/><path id="fl${x}" d="M0 -70h26l-5 8 5 8h-26z" fill="${own?'#f2b632':'#2f8f7a'}"/></g>`).join('')}
${Array.from({length:n},(_,i)=>`<g id="dz${i}" transform="translate(${120+i*50} 176)">${MINI(i%3?'#d6e6ea':'#7fd0b8')}</g>`).join('')}
${mission?`<g id="mar">${[0,1,2,3].map(i=>`<g transform="translate(${-i*22} 0)">${i?MINI('#d6e6ea'):`<g transform="scale(.7)">${hero(false,false,false,'','side')}</g>`}</g>`).join('')}</g>`:''}<g id="fx"></g>`}
else if(v==='dong'){const d=S.dong,F=DONG.filter(f=>d.b[f.id]>0);
svg=`<rect width="640" height="220" fill="#0c1716"/><path d="M0 0h640v40c-120 30-200-10-320 10S80 20 0 50z" fill="#081010"/>${dongDeco()}<rect y="176" width="640" height="44" fill="#1a2a28"/><path d="M0 176h640" stroke="#2f8f7a" stroke-width="2"/>
<g transform="translate(320 176)">${SITTER('#2f8f7a')}</g>${fxFull()?'':'<circle id="aura" cx="320" cy="150" r="40" fill="#7fe0c0" opacity=".12"/>'}
${F.map((f,i)=>{/* 手机上左侧被状态条挡住，字也看不清：只在右侧排图标，名称等级看下方卡片 */const mb=innerWidth<=760,x=mb?408+i%5*29:i<7?20+i*32:424+(i-7)*34,y=mb?66+(i/5|0)*31:112;return `<g transform="translate(${x} ${y})"><title>${f.n} ${d.b[f.id]} 级</title><circle r="14" fill="#132826" stroke="#2f8f7a"/><g transform="translate(-10 -10) scale(.65)">${icon(f.ic,'#7fd0b8').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>${mb?'':`<text y="28" font-size="10" fill="#93ada6" text-anchor="middle">${f.n.slice(0,2)}${d.b[f.id]}</text>`}</g>`}).join('')}
${F.length?'':'<text x="320" y="60" font-size="13" fill="#93ada6" text-anchor="middle">洞府空空，去建些设施吧</text>'}<g id="fx"></g>`}
if(v==='combat')svg=svg.replace('<g id="fx"></g>',weather()+'<g id="fx"></g>');svg=svg.replace(/<g id="fx"><\/g>(?![\s\S]*<g id="fx">)/,todLayer()+'<g id="fx"></g>');
/* 场景里两边的人物和头顶血条：悬停、长按看身上的状态 */if(v==='combat')svg+='<rect data-tipk="fxs:p" x="152" y="34" width="96" height="146" fill="transparent"/><rect data-tipk="fxs:m" x="380" y="34" width="120" height="146" fill="transparent"/>';
el.innerHTML=`${v==='fair'?fairScene()+fairChips():`<svg viewBox="0 0 640 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${svg}</svg>`}<div class="sbat"><div class="sbl"><div class="sbrow" data-tipk="fxs:p"><span class="sbi">${asi('hp')}<em>你</em></span><span id="sbht"></span></div><span class="bar" data-tipk="fxs:p"><i id="sbh"></i></span><div class="sbp" id="sbp" hidden><div class="sbrow"><span class="t" id="sbpt"></span></div><span class="bar"><i id="sbpf"></i></span><div class="sbpe" id="sbpe"></div></div></div><div class="sbr" id="sbr" data-tipk="fxs:m" hidden><div class="sbrow"><span id="sbmn"></span><span id="sbmt"></span></div><span class="bar"><i id="sbmh"></i></span></div>${S.view==='cult'?`<div class="sbj">${jieMarks()}</div>`:''}</div><button class="stc" data-stc="1" aria-label="收起场景">${chev(S.meta.stc?'dn':'up')}</button><button id="qyi" class="qyi" data-qyi="1" hidden>${icon('slip','#c890ff')}</button><span class="cap">${v==='war'||v==='trib'||warFighting()?'':selfMarch()?'宗主亲征中 · ':busy&&(v==='fair'||(a?a.sk===v:v==='combat'))?'正在 · ':busy?'':'待命 · '}${cap}</span>`;{const c=el.querySelector('.cap'),t=c.textContent;c.innerHTML=capIc(v!=='fair'?v:a?a.sk:S.act?'combat':v)+'<span></span>';c.lastChild.textContent=t}if(v==='fair')fairAfter(el);qyIco();
}
/* 挨打闪光：上一只还没倒就闪它 */
const monEl=()=>MGH?document.getElementById('mg'):document.getElementById('mh');
function flashMon(reduce){const mh=monEl();if(!mh||reduce)return;mh.dataset.fl=1;mh.style.filter='brightness(2.2)';setTimeout(()=>{mh.style.filter='';delete mh.dataset.fl},80)}
/* 场景画按 slice 铺满：把 640×220 的画面坐标换算成容器内的像素位置 */
/* 窗口窄时两边会被裁。斩妖时把画面往右挪，只留到妖兽右侧，左边的伙伴就不会被切掉；stLeft 是挪完后看得见的最左边 */
let stPan=0,stLeft=0,stPanAt=0;
function panSync(st,now){if(now-stPanAt<400)return;stPanAt=now;const W=st.clientWidth||640,H=st.clientHeight||220,k=Math.max(W/640,H/220),cut=Math.max(0,(640-W/k)/2),pan=Math.round(clamp(640-cut-512,0,cut));stLeft=Math.round(cut-pan);stPan=pan;const v=st.querySelector('svg[viewBox$=" 640 220"]');if(v&&v.getAttribute('viewBox')!==`${-pan} 0 640 220`)v.setAttribute('viewBox',`${-pan} 0 640 220`)}
function stPos(st,x,y){if(stScene==='combat')x+=stPan;const r=st.getBoundingClientRect(),W=r.width||640,H=r.height||220,k=Math.max(W/640,H/220);return [(W-640*k)/2+x*k,H-220*k+y*k,r,k]}
/* 场景上所有文字标签都带图标：先看调用处给的，再按字面找（v0.128.0） */
const stIc=k=>({mon:`<svg viewBox="0 0 16 16" class="msi">${ASI.mobDmg}</svg>`,boss:`<svg viewBox="0 0 16 16" class="msi">${ASI.bossDmg}</svg>`})[k]||asi(k);
let MPLO=0;
const STXI=[[/^暴击/,()=>asi('crit')],[/闪避|未中/,()=>asi('dodge')],[/服丹/,()=>icon('pill','#7fe0c0')],[/炸炉|多出一炉/,()=>icon('ding','#ff8a3a')],[/省料/,()=>icon('bag','#d9b07a')],[/省符/,()=>icon('slip','#c9a6ff')],[/灵力/,()=>asi('mp')],[/灼爆|引爆|狂暴|解体/,()=>mvi('ball','#ff8a3a')],[/冰封/,()=>mvi('shard','#bfe8ff')],[/崩解/,()=>mvi('fist','#e8b06a')],[/倒地|失衡/,()=>mvi('kick','#ffd76a')],[/剑/,()=>mvi('sword','#e8f6ff')],[/雷/,()=>mvi('bolt','#ffe07a')],[/魂|魔影/,()=>mvi('soul','#c890ff')],[/玄甲|盾|护/,()=>mvi('ring','#d9b07a')],[/打断/,()=>mvi('slash','#ffe07a')],[/蓄力/,()=>mvi('circle','#ff8a8a')],[/重伤/,()=>asi('hp')],[/万兽/,()=>asi('mobDmg')],[/骨刺/,()=>mvi('claw','#ece6d8')],[/敌阵/,()=>icon('flag','#ff8a8a')],[/^妖宝|^得 |祭炼/,()=>icon('gem','#ffb03a')],[/^第 .* 关|破关/,()=>icon('portal','#c890ff')],[/奇缘/,()=>icon('slip','#c890ff')],[/契约|孵化/,()=>icon('paw','#d9b07a')],[/^斩|研究/,()=>icon('cross','#e2786a')],[/灵根|灵种/,()=>icon('lotus','#7fcf7a')],[/收集|圆满|挑战|成就/,()=>icon('star','#f2b632')],[/修为/,()=>icon(SK.cult.ic,SK.cult.c)],[/经验/,()=>icon('star','#f2b632')]];
const stTxtIc=t=>{const r=STXI.find(x=>x[0].test(t));return r?r[1]():''};
function spawnText(x,y,txt,col,cls,ic){const st=document.getElementById('stage');if(!st||st.hidden)return;const d=document.createElement('div');d.className='dmg'+(cls?' '+cls:'');d.innerHTML=(ic||stTxtIc(String(txt)))+'<span></span>';d.lastChild.textContent=txt;d.style.color=col;{const q=stPos(st,x,y);d.style.left=q[0]+'px';/* 刚冒出来的字还没飘走就错开一行，免得几招同时打中叠成一团 */const now=performance.now(),row=Math.max(17,q[2].height*.085),near=[...st.querySelectorAll('.dmg')].filter(e=>now-e._t<420&&Math.abs(e._x-q[0])<150).map(e=>e._y);let ty=q[1];for(let i=0;i<5&&near.some(v=>Math.abs(v-ty)<row-1);i++)ty+=row;d._t=now;d._x=q[0];d._y=ty;d.style.top=ty+'px'}st.appendChild(d);setTimeout(()=>d.remove(),950)}
function spawnItem(id,x,y){const st=document.getElementById('stage');if(!st||!id)return;let ic=null;if(id.startsWith&&id.startsWith('g:')){const g=GEAR[id.slice(2)];ic=gearArt(id.slice(2))?gArtIc(id.slice(2)):icon(g.slot==='weapon'?'sword':'robe',g.c)}else if(ITEMS[id])ic=icon(ITEMS[id].ic,ITEMS[id].c);if(!ic)return;const d=document.createElement('div');d.className='fly';d.innerHTML=ic;const q=stPos(st,x,y),r=q[2];d.style.left=q[0]+'px';d.style.top=q[1]+'px';d.style.setProperty('--fx',(r.width*.92-q[0])+'px');d.style.setProperty('--fy',(-q[1])+'px');st.appendChild(d);setTimeout(()=>d.remove(),950)}
function burst(x,y,col,n=8){const g=document.getElementById('fx');if(!g)return;for(let i=0;i<n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');const a=Math.random()*Math.PI*2,s=20+Math.random()*30;c.setAttribute('r',2+Math.random()*2.5);c.setAttribute('fill',col);c.setAttribute('cx',x);c.setAttribute('cy',y);c.style.transition='transform .6s ease-out, opacity .6s';g.appendChild(c);requestAnimationFrame(()=>{c.style.transform=`translate(${Math.cos(a)*s}px,${Math.sin(a)*s-10}px)`;c.style.opacity='0'});setTimeout(()=>c.remove(),650)}}
const setA=(id,attr,val)=>{const e=document.getElementById(id);if(e)e.setAttribute(attr,val)};
function armAngle(p){if(p<.7)return -20-90*(p/.7);if(p<.85)return -110+150*((p-.7)/.15);return 40-60*((p-.85)/.15)}
function bolt(x0,y0,y1){let x=x0,d=`M${x} ${y0}`;for(let y=y0+20;y<y1;y+=20){x+=rnd(-16,16);d+=`L${x} ${y}`}return d+`L${x0} ${y1}`}
/* 一个周期内敲 n 次：返回该次敲击的相位；跨过敲击点时触发一次 */
function strikes(p,n,fn){const ph=(p*n)%1,idx=Math.floor(p*n);if(p<lastP)strikeIdx=-1;lastP=p;if(ph>.72&&idx!==strikeIdx){strikeIdx=idx;fn(idx)}return ph}

/* ---- 战斗法术动画：每门法术按类型播放，命中时再跳伤害数字 ---- */
const HX=214,HY=128,MX=440,MY=128;
function anim(dur,html,upd){const fx=document.getElementById('fx');if(!fx)return;const g=document.createElementNS(NS,'g');g.innerHTML=html;fx.appendChild(g);ANIMS.push({t0:performance.now(),dur,g,upd});upd(0,g)}
const kids=g=>g.children,tr=(e,x,y,r=0,sc=1)=>e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${sc.toFixed(2)})`);
const sub=(f,d,w)=>clamp((f-d)/w,0,1);
function playTalisman(c,el){anim(520,`<g><rect x="-9" y="-14" width="18" height="28" fill="#f2d36b" stroke="#c9a640"/><path d="M0 -9v18M-5 -4h10" stroke="${c}" stroke-width="2"/></g>`,(f,g)=>{const ff=sub(f,0,.85);tr(g,HX+(MX-HX)*ff,HY-50*Math.sin(ff*Math.PI),ff*720,1);g.setAttribute('opacity',f<.88?1:0)});return 450}
let lastTickAt=performance.now();
function frame(now){
/* 脚本还没全部载入时先不画：ui2.js 晚到一步，进度条会报错，被存档保护当成读档失败 */
requestAnimationFrame(frame);if(document.readyState==='loading')return;smoothBars(now);if(typeof marchLive==='function')marchLive();
const st=document.getElementById('stage');if(document.hidden||!st||st.hidden)return;
const reduce=RM.matches||!!S.meta.rm;
if(stTrib&&now-stTrib.at>3600){stTrib=null;stKey=''}
if(stKey==='')stageSync();
/* 页面在后台时攒下的飘字只留最近的，免得切回来一次画几千个把页面卡住；渡劫的不丢 */
if(FX.length>60){const k=FX.length-40;for(let i=k-1;i>=0;i--)if(FX[i].k!=='trib')FX.splice(i,1)}
while(FX.length){const f=FX.shift();
if(f.k==='trib'){if(!reduce){stTrib={at:now,ok:f.ok,xm:f.xm};stKey='';stageSync()}continue}
if(reduce)continue;
if(f.k==='done'){{const a=S.act&&ALLACT[S.act.id];if(a&&a.sk===f.sk&&!reduce){spawnText(560,62,`+${Math.round(xpGain(a))} ${a.sk==='cult'?'修为':'经验'}`,'#bff3e6','',icon(SK[a.sk].ic,SK[a.sk].c));if(f.id&&ITEMS[f.id])setTimeout(()=>spawnText(560,92,`+${ITEMS[f.id].n}`,ITEMS[f.id].c,'',icon(ITEMS[f.id].ic,ITEMS[f.id].c)),160)}}if(stScene==='cult'||stScene==='shen')burst(320,150,stScene==='shen'?'#e0c8ff':'#bff3e6',12);else if(stScene==='herb')spawnItem(f.id,380,130);else if(stScene==='wood'){burst(400,110,'#7fcf7a',10);spawnItem(f.id,400,120)}else if(stScene==='mine')spawnItem(f.id,430,120);else if(stScene==='forge'){spawnItem(f.id,400,110)}else if(stScene==='ti')burst(320,110,'#ffd76a',8);else if(stScene==='fa')burst(320,130,'#c890ff',12);else if(stScene==='alch'){burst(320,90,'#ffd23a',14);spawnItem(f.id,320,80)}else if(stScene==='fu'||stScene==='zhen'||stScene==='kui'){burst(320,100,'#f2b632',12);spawnItem(f.id,320,90)}}
else if(f.k==='war'){if(stScene==='war'){const M=warM();if(M){const fa=M.hpA/M.hpAm,fb=M.hpB/M.hpBm,fr=170+clamp(fa/(fa+fb+1e-9),.05,.95)*300;spawnText(Math.min(600,fr+60),58+rnd(0,40),'-'+fmt(f.a),'#ffd23a','',asi('atk'));spawnText(Math.max(40,fr-60),58+rnd(0,40),'-'+fmt(f.b),'#ff8a8a','',asi('hp'))}}}
else if(f.k==='txt'&&stScene!=='combat')spawnText(320,52,f.v,f.c,'big');
else if(f.k==='item')spawnItem(f.id,380,110);
else if(f.k==='harvest'&&stScene==='farm'){burst(320,160,'#7fcf7a',12);spawnItem(f.id,320,150)}
else if(f.k==='burn'&&stScene==='alch'){burst(320,90,'#333',16);spawnText(320,70,'炸炉','#ccc')}
else if(f.k==='insight')spawnText(320,204,f.t||'有所得','#f2b632','',stTxtIc(f.t||'')||icon('star','#f2b632'));
else if(stScene==='combat'){
if(f.k==='dmg'){if(f.who==='m'){if(f.crit&&f.v){spawnText(440,74,'暴击 -'+f.v,'#ff6a3a','big');burst(440,130,'#ff6a3a',12);if(!reduce){st.style.transform='translate(-4px,2px)';setTimeout(()=>st.style.transform='',110)}}else spawnText(440,80,f.v?'-'+f.v:'闪避','#ffd23a','',f.v?asi('atk'):asi('dodge'));if(f.v){burst(440,130,'#ffd23a',5);flashMon(reduce)}}else{spawnText(200,80,f.v?'-'+f.v:'闪避','#ff8a8a','',f.v?asi('hp'):asi('dodge'));if(f.v){st.style.transform='translate(3px,-2px)';setTimeout(()=>st.style.transform='',90)}}}
else if(f.k==='spell'){const x=SPLM[f.id]||BSM[f.id]||(f.id===LIANMV.id?LIANMV:{}),c0=MVPAL(x),col=f.crit?'#ff6a3a':c0[2],d=playMove(f.id,{miss:f.miss,crit:f.crit,kill:!C.mon});if(x.dodge||x.aux){spawnText(200,60,x.aux?auxPop(x):f.n,x.aux?ELC[x.el]:'#bfe8ff','',moveIcon(x));continue}setTimeout(()=>{if(f.miss)spawnText(f.bs?470:440,f.bs?84:60,f.bs?'未中':`${f.n} · 未中`,'#9fb8b0','',x.id?moveIcon(x):'');else if(f.bs)spawnText(470,84,`${f.crit?'暴击 ':''}-${f.v}`,col,f.crit?'big':'',x.id?moveIcon(x):'');else spawnText(440,60,`${f.crit?'暴击 · ':''}${f.n} -${f.v}`,col,f.crit?'big':'',x.id?moveIcon(x):'')},d)}
else if(f.k==='fu'){const d=playTalisman(f.c||'#d0303a',f.el);setTimeout(()=>{spawnText(440,60,`${f.n} -${f.v}`,'#f2d36b','',icon('slip',f.c||'#f2d36b'));burst(440,120,f.c||'#f2d36b',10)},d)}
else if(f.k==='yb'){if(!reduce){const fx=document.getElementById('fx');burst(440,120,'#ff9a3a',24);burst(440,120,'#fff2c0',12)}spawnText(440,50,'妖宝 · '+f.n,'#ff9a3a','big')}
else if(f.k==='beast'||f.k==='pup'||f.k==='bhurt')partnerFx(f,now);
else if(f.k==='txt')spawnText(f.who==='p'?200:440,50,f.v,f.c);
else if(f.k==='heal')spawnText(200,60,'服丹','#7fe0c0');
else if(f.k==='kill'){/* 倒下的画面在 #mg 那边 */}}
else if(f.k==='bt'){burst(320,140,'#f2b632',30);btCutscene()}}
ANIMS=ANIMS.filter(an=>{if(!an.g.isConnected)return false;const f=(now-an.t0)/an.dur;if(f>=1){an.g.remove();return false}an.upd(f,an.g);return true});
const t=now/1000,act=S.act;
st.querySelectorAll('.bm').forEach(e=>e.setAttribute('opacity',(.15+.2*Math.sin(t*4)).toFixed(2)));
let p=0;const active=act&&act.sk===stScene&&act.sk!=='combat';
if(active){const a=ALLACT[act.id];if(a)p=clamp((S.prog+(now-lastTickAt)/1000)/dur(a),0,1)}
{const hud=document.getElementById('sbp');if(hud){const a=act&&act.sk!=='combat'&&ALLACT[act.id];hud.hidden=!a;if(a){const d=dur(a);document.getElementById('sbpf').style.width=(p*100).toFixed(1)+'%';const o=a.out&&Object.keys(a.out)[0];const tx=`${a.n||(o?ITEMS[o].n:SK[a.sk].n)} · 还剩 ${Math.max(0,d*(1-p)).toFixed(2)} 秒 · 每次 +${n2(effXpEach(a))} ${a.sk==='cult'?'修为':'经验'}${mGain(a)&&mEach(a)?`、+${n2(mEach(a))} 熟练度`:''}`;const ht=document.getElementById('sbpt');if(ht.dataset.a!==a.id){ht.dataset.a=a.id;ht.innerHTML=`${o?icon(ITEMS[o].ic,ITEMS[o].c):icon(SK[a.sk].ic,SK[a.sk].c)}<em></em>`}const he=ht.lastChild;if(he.textContent!==tx)he.textContent=tx;const pe=document.getElementById('sbpe'),nw=performance.now();if(pe&&typeof effHud==='function'&&(!pe._t||nw-pe._t>1000||pe.dataset.h==='')){pe._t=nw;const h=effHud();if(pe.dataset.h!==h){const ox=pe.querySelector('.effx'),st=ox?ox.scrollTop:0;pe.dataset.h=h;setH(pe,h);effFit(pe,st)}}}}}
if(stScene!=='yushou')setA('ingr','transform',`translate(392 ${(112+Math.sin(t*2)*5).toFixed(1)})`);setA('astral','transform',`translate(320 ${(96+Math.sin(t*1.2)*10).toFixed(1)})`);
// 背景劳作的灵兽与傀儡
for(let i=0;i<6;i++){const e=document.getElementById('wk'+i);if(e)e.setAttribute('transform',`translate(${+e.dataset.x+Math.sin(t*.8+i)*6} ${176-Math.abs(Math.sin(t*3+i))*4})`)}
setA('ban','d',`M60 -10h22l${-4+Math.sin(t*3)*2} 8 ${4+Math.sin(t*3)*2} 8h-22z`);
if(stScene==='war'){const M=warM();if(M){const sd=M.seed||0,fa=clamp(M.hpA/M.hpAm,0,1),fb=clamp(M.hpB/M.hpBm,0,1);
let m=clamp(fa/(fa+fb+1e-9)+Math.sin(t*1.3+sd)*.03,.05,.95);
const front=170+m*300;setA('wbar','width',(m*300).toFixed(1));setA('wbar2','x',(m*300).toFixed(1));setA('wbar2','width',((1-m)*300).toFixed(1));
for(let i=0;i<7;i++){const ph=t*5+i*1.3,lunge=Math.max(0,Math.sin(ph))*14;setA('wa'+i,'transform',`translate(${(front-26-i*20+lunge).toFixed(1)} ${(182-Math.abs(Math.sin(ph*1.1))*5).toFixed(1)})`);setA('wb'+i,'transform',`translate(${(front+26+i*20-Math.max(0,Math.sin(ph+1.7))*14).toFixed(1)} ${(182-Math.abs(Math.sin(ph*1.2+1))*5).toFixed(1)})`)}
for(let i=0;i<8;i++)setA('wd'+i,'transform',`translate(${(front-320+Math.sin(t*1.7+i)*40).toFixed(1)} ${(Math.sin(t*3+i)*2).toFixed(1)}) scale(${(1+((t*.6+i*.13)%1)*1.6).toFixed(2)})`);
const ht=t*1.4%3,jump=ht<.6?Math.sin(ht/.6*Math.PI)*46:0;setA('whero','transform',`translate(${(front-60+(ht<.6?ht/.6*40:0)).toFixed(1)} ${(182-jump).toFixed(1)})`);
const k=Math.floor(now/380);if(k!==window.WARK){window.WARK=k;if(!reduce){const i=k%3,x=front+rnd(-24,24),y=rnd(120,160);setA('wsl'+i,'d',`M${x-26} ${y-20}Q${x} ${y+10} ${x+28} ${y-12}`);burst(x,y,k%2?'#fff2c0':'#ff9a6a',6);if(selfMarch()&&ht<.62&&ht>.5){burst(front,130,'#bff3e6',16);setA('flash','opacity',.25)}}}
for(let i=0;i<3;i++){const e=document.getElementById('wsl'+i);if(e)e.setAttribute('opacity',k%3===i?(1-(now%380)/380).toFixed(2):0)}
{const fl=document.getElementById('flash');if(fl)fl.setAttribute('opacity',Math.max(0,(+fl.getAttribute('opacity')||0)-.03).toFixed(2))}
setA('wfa','transform',`translate(34 182) rotate(${Math.sin(t*2)*1.5})`);setA('wfb','transform',`translate(606 182) rotate(${Math.sin(t*2+1)*1.5})`)}}
else if(stScene==='trib'){const e=now-stTrib.at;
setA('cloud','transform',`translate(${Math.sin(t*2)*4} 0)`);
const k=Math.floor(e/700),ph=(e%700)/700;
for(let i=0;i<3;i++){if(ph<.08&&k%3===i&&!reduce){setA('lb'+i,'d',bolt(320+rnd(-30,30),30,130));burst(320,130,'#e6f0ff',10)}setA('lb'+i,'opacity',k%3===i?Math.max(0,1-ph*2.5).toFixed(2):0)}
setA('flash','opacity',ph<.1?(.5*(1-ph*10)).toFixed(2):0);
setA('shield','opacity',(.3+.3*Math.sin(t*10)).toFixed(2));
setA('xm','opacity',stTrib.xm?(.4+.4*Math.sin(t*4)).toFixed(2):0);
if(e>3200)setA('shield','stroke',stTrib.ok?'#f2b632':'#e2483a');}
else if(stScene==='cult'||stScene==='shen'){const ap=active?p:(t*.15)%1;
setA('aura','r',40+28*ap);setA('aura','opacity',(active?.12+.3*ap:.1).toFixed(2));setA('ring','r',54+6*Math.sin(t*2));setA('hero','transform',`translate(320 ${176+Math.sin(t*1.6)*1.5})`);
for(let i=0;i<12;i++){const f=(ap*(active?1:.6)+i/12)%1,ang=i*.5236+t*.25,cl=fxFull(),r=cl?92+60*(1-f):130*(1-f);setA('q'+i,'cx',(320+Math.cos(ang)*r).toFixed(1));setA('q'+i,'cy',(140+Math.sin(ang)*r*.55).toFixed(1));setA('q'+i,'opacity',(f<.15?f/.15:cl?(1-f)*.8:1-f*.6).toFixed(2))}
for(let i=0;i<5;i++)setA('cr'+i,'opacity',(.45+.35*Math.sin(t*2+i)).toFixed(2));
setA('rip','rx',(10+((t*12)%34)).toFixed(1));setA('rip','opacity',(1-((t*12)%34)/34).toFixed(2))}
else if(stScene==='herb'){// 托起灵盘，灵光牵引灵草
const q=active?p:(Math.sin(t)*.5+.5)*.3;setA('arm','transform',`rotate(${(t*60%360).toFixed(0)})`);
setA('beam','opacity',active?(.25+.35*Math.abs(Math.sin(t*4))).toFixed(2):'0');
const lift=active&&q>.7?(q-.7)/.3:0;setA('herb','transform',`translate(${400-lift*40} ${176-lift*60}) rotate(${(Math.sin(t*2)*4).toFixed(1)})`);setA('herb','opacity',(1-lift*.7).toFixed(2))}
else if(stScene==='wood'){// 御剑斩木：飞剑盘旋，两斩一倒
const ph=active&&!reduce?strikes(p<.8?p/.8:.99,2,()=>{burst(432,130,'#d9b07a',6)}):.3;
setHold(active?(ph<.6?-40-48*(ph/.6):-88+98*((ph-.6)/.4)):-40+Math.sin(t*1.5)*3);
const fall=active&&p>.82?Math.min(1,(p-.82)/.15):0;setA('tgt','transform',`translate(440 176) rotate(${(fall*75).toFixed(1)})`);setA('tgt','opacity',(1-Math.max(0,fall-.8)*4).toFixed(2))}
else if(stScene==='mine'){// 祭出开山印，三次镇压，碎石飞溅
const ph=active&&!reduce?strikes(p,3,()=>{burst(420,120,'#ffe07a',7)}):.2;
setHold(-20,active?(ph<.65?-4*(ph/.65):-4+26*((ph-.65)/.35)):Math.sin(t*1.5));/* 印从掌上推出去压在矿上 */
setA('tgt','transform',`translate(${410+(active&&ph>.85?Math.sin(now/15)*2:0)} 150)`)}
else if(stScene==='forge'&&stForge.kind==='ingot'){// 熔矿、倒模、出锭
setA('ffl','transform',`scale(${(1+Math.sin(t*12)*.04).toFixed(3)} ${(1+Math.sin(t*9)*.12+(active?.15:0)).toFixed(3)})`);setA('melt','fill',active?`hsl(${20+20*p},100%,${50+15*p}%)`:'#a0522d');
const pour=active&&p>.55&&p<.85?1:0;setA('pour','opacity',pour);setHold(28-58*sub(p,.45,.1)*(active?1-sub(p,.85,.1):0));
setA('ing','opacity',active?clamp((p-.6)/.3,0,1).toFixed(2):.3);if(active&&p>.86&&strikeIdx!==9){strikeIdx=9;burst(480,160,stForge.col,8)}if(active&&p<.5)strikeIdx=-1}
else if(stScene==='forge'){// 锤三下，火星四溅，最后淬火；砧上是正在炼的那件
const q=active?Math.min(p/.85,.999):0;const ph=active&&!reduce&&p<.85?strikes(q,3,()=>{burst(392,126,'#ffd23a',9)}):.2;
const ang=active&&p<.85?(ph<.6?-60-26*(ph/.6):-86+60*((ph-.6)/.4)):-70+Math.sin(t*1.5)*3;setHold(ang);
setA('heat','opacity',active&&p<.85?(.35*(1-q)).toFixed(2):0);setA('hot','transform',`translate(0 ${-42-(active&&p>.9?(p-.9)/.1*20:0)})`);
const sm=active&&p>.85?(p-.85)/.15:0;setA('steam','opacity',(sm*.7*(1-sm*.5)).toFixed(2));setA('steam','cy',(140-sm*30).toFixed(1));setA('steam','rx',(16+sm*20).toFixed(1))}
else if(stScene==='ti'){const kind=tiK(act)[0];
if(kind==='load'){const b=active?Math.sin(p*Math.PI*6)*4:Math.sin(t*2)*2;setA('hero','transform',`translate(320 ${(176+Math.abs(b)).toFixed(1)})`)/* 重物和手一起动，不另外挪，免得脱手 */}
else if(kind==='thunder'){const ph=active&&!reduce?strikes(p,3,()=>{setA('lb0','d',bolt(320+rnd(-10,10),20,110));burst(320,120,'#e6f0ff',8)}):0;const hit=ph>=.72?1-(ph-.72)/.28:0;setA('lb0','opacity',hit.toFixed(2));setA('flash','opacity',(hit>.8?.3:0));setA('hero','transform',`translate(${320+(hit>.5?Math.sin(now/20)*2:0)} 176)`)}
else if(kind==='post'){const ph=active&&!reduce?strikes(p,4,()=>{burst(364,128,'#c8a070',6)}):.2;const ext=ph>.6&&ph<.85?(ph-.6)/.25:ph>=.85?1-(ph-.85)/.15:0;setA('hero','transform',`translate(${(312+ext*26).toFixed(1)} 176)`);setA('post','transform',`translate(372 176) rotate(${(ext>.8?Math.sin(now/15)*2:0).toFixed(1)})`)}
else if(kind==='grind'){const sp=active?2.4:.6;for(let k=0;k<4;k++){const an=t*sp+k*Math.PI/2;setA('gr'+k,'transform',`translate(${(320+Math.cos(an)*38).toFixed(1)} ${(130+Math.sin(an)*14).toFixed(1)}) rotate(${(t*120)%360})`)}if(active&&!reduce)strikes(p,3,()=>burst(320+rnd(-14,14),120,'#ffffff',5))}
else if(kind==='fire'){for(let k=0;k<3;k++)setA('fl'+k,'transform',`translate(${320+(k-1)*34} 178) scale(${(1+Math.sin(t*9+k)*.08).toFixed(3)} ${(1+(active?.25:0)+Math.sin(t*7+k*2)*.14).toFixed(3)})`);setA('fglow','opacity',(active?.22+.12*Math.sin(t*6):.1).toFixed(2))}
else if(kind==='pill'){setA('pring','r',(46+(active?p*14:0)+Math.sin(t*2)*2).toFixed(1));setA('pring','opacity',(active?.6-.4*p:.25).toFixed(2))}
else{for(let i=0;i<4;i++){setA('st'+i,'opacity',(.2+.3*Math.sin(t*2+i)).toFixed(2));setA('st'+i,'transform',`translate(0 ${(-((t*14+i*7)%20)).toFixed(1)})`)}setA('hero','transform',`translate(0 ${((kind==='pool'?-8:-36)+Math.sin(t*1.5)*2).toFixed(1)})`)}}
else if(stScene==='fa'){const id=FAK[act&&act.sk==='fa'?act.id:'fa1']||'fa1',sp=active?1:.3;
if(id==='fa1'){setA('mand','transform',`translate(320 120) rotate(${(t*20*sp)%360}) scale(${(1+.1*Math.sin(t*2)).toFixed(2)})`);setA('mand','opacity',(active?.35+.4*p:.25).toFixed(2))}
else if(id==='fa2'){for(let i=0;i<10;i++){const f=((t*.4*sp)+i/10)%1,a=i*.63+t*.5,r=120*(1-f);setA('dr'+i,'cx',(320+Math.cos(a)*r).toFixed(1));setA('dr'+i,'cy',(132+Math.sin(a)*r*.5).toFixed(1));setA('dr'+i,'opacity',(f<.1?f*10:1).toFixed(2))}setA('core','r',(6+(active?p*8:0)).toFixed(1))}
else if(id==='fa3'){for(let i=0;i<5;i++){const a=t*sp*1.2+i*1.2566;setA('eo'+i,'cx',(320+Math.cos(a)*80).toFixed(1));setA('eo'+i,'cy',(120+Math.sin(a)*30).toFixed(1));setA('eo'+i,'r',(7+2*Math.sin(t*3+i)).toFixed(1))}}
else if(id==='fa4'){setA('rip','rx',(10+((t*14)%110)).toFixed(1));setA('rip','opacity',(1-((t*14)%110)/110).toFixed(2));setA('veins','opacity',(.3+.5*(active?p:.2)).toFixed(2))}
else if(id==='fa5'){const ph=active&&!reduce?strikes(p,2,()=>{setA('lb0','d',bolt(320+rnd(-8,8),20,100));burst(320,110,'#e6f0ff',8)}):0;const hit=ph>=.72?1-(ph-.72)/.28:0;setA('lb0','opacity',hit.toFixed(2));setA('flash','opacity',hit>.8?.3:0)}
else{setA('aura','r',(50+10*Math.sin(t*3)).toFixed(1))}
setA('hero','transform',`translate(320 ${176+Math.sin(t*1.6)*1.5})`)}
else if(stScene==='alch'){const s=active?.8+.5*p:.7;setA('flame','transform',`translate(320 180) scale(${(s+Math.sin(t*12)*.05).toFixed(3)})`);setA('glow','opacity',active&&p>.85?((p-.85)/.15*.6).toFixed(2):0);setA('pill','opacity',active&&p>.88?1:0);setA('pill','cy',(86-(active&&p>.88?(p-.88)/.12*30:0)).toFixed(1))}
else if(stScene==='fu'){const q=active?p:0;
if(document.getElementById('press')){setA('press','transform',`translate(0 ${-40+Math.abs(Math.sin(q*Math.PI*4))*24})`);for(let i=0;i<4;i++)setA('sh'+i,'opacity',q>i*.22+.1?1:0)}
else if(document.getElementById('stick')){const a=t*(active?6:1.5);setA('stick','transform',`translate(${Math.cos(a)*14} ${Math.sin(a)*3})`);setA('ink','rx',(20+(active?q*12:0)).toFixed(1))}
else{setA('frm','stroke-dashoffset',(300*(1-clamp(q/.2,0,1))).toFixed(0));setA('lt','opacity',clamp((q-.2)/.1,0,1).toFixed(2));
const cq=clamp((q-.3)/.45,0,1);setA('ch','stroke-dashoffset',(400*(1-cq)).toFixed(0));setA('ch','fill-opacity',clamp((q-.7)/.1,0,1).toFixed(2));setA('tail','stroke-dashoffset',(80*(1-clamp((q-.78)/.1,0,1))).toFixed(0));
setA('seal','opacity',q>.9?(.5*(1-(q-.9)/.1)).toFixed(2):0);
const bx=q<.2?296+28*Math.sin(q*30):q<.75?300+Math.sin(q*40)*16:310,by=q<.2?70+q*300:q<.75?70+cq*44:118;setA('brush','transform',`translate(${active?bx.toFixed(1):340} ${active?(by-6+Math.sin(t*20)*1.5).toFixed(1):80})`)}}
else if(stScene==='zhen'){const q=active?p:0;setA('zc1','stroke-dashoffset',(943*(1-clamp(q*3,0,1))).toFixed(0));setA('zc2','stroke-dashoffset',(629*(1-clamp(q*3-1,0,1))).toFixed(0));setA('zc3','stroke-dashoffset',(1600*(1-clamp(q*3-2,0,1))).toFixed(0))}
else if(stScene==='kui'){const q=active?p:0;['kp1','kp2','kp3','kp4'].forEach((id,i)=>setA(id,'opacity',(.2+.8*clamp(q*4-i,0,1)).toFixed(2)))}
else if(stScene==='farm'){S.farm.slice(0,8).forEach((pl,i)=>{const g=document.getElementById('crop'+i);if(!g)return;if(!pl.seed){g.innerHTML='';return}const c=CROPS[pl.seed],f=clamp(pl.t/c.t,0,1),h=6+40*f,col=ITEMS[c.out].c;g.innerHTML=`<path d="M0 0V${-h}" stroke="#3f8a63" stroke-width="3"/><path d="M0 ${-h*.4}c-10 0-14-6-14-12 8 0 14 5 14 12zM0 ${-h*.6}c10 0 14-6 14-12-8 0-14 5-14 12z" fill="#5fae6a"/>${f>=1?`<circle cx="0" cy="${-h-6}" r="8" fill="${col}"/>`:''}`})}
else if(stScene==='yushou'){const k=stYs;
if(k==='feed'){const d=active?Math.max(0,Math.sin(t*5))*10:0;setA('bst','transform',`translate(${380-d*.6} ${176+d*.4}) rotate(${(-d*.8).toFixed(1)})`)}
else if(k==='spar'){const ph=active&&!reduce?strikes(p,4,()=>burst(315,130,'#ffd76a',6)):.2;const L1=ph>.55&&ph<.85?Math.sin((ph-.55)/.3*Math.PI):0;setA('hero','transform',`translate(${250+L1*30} 176)`);setA('bst','transform',`translate(${380-(ph<.5?Math.sin(ph/.5*Math.PI)*36:0)} 176)`)}
else if(k==='patrol'){const x=380+Math.sin(t*(active?.9:.4))*150,dir=Math.cos(t*(active?.9:.4))>0?1:-1;setA('bst','transform',`translate(${x.toFixed(1)} ${176-Math.abs(Math.sin(t*6))*4})`);setA('bsf','transform',`scale(${-dir} 1)`)}
else if(k==='pack'){const j=active?12:4;setA('bst','transform',`translate(380 ${176-Math.abs(Math.sin(t*4))*j})`);for(let i=0;i<2;i++)setA('bp'+i,'transform',`translate(${470+i*60} ${176-Math.abs(Math.sin(t*4+1+i))*j})`)}
else if(k==='refine'){setA('bst','transform',`translate(380 ${176-Math.sin(t*1.5)*4})`);setA('bring','r',(50+(active?p*16:0)+Math.sin(t*3)*3).toFixed(1));setA('bring','opacity',(active?.7-.5*p:.3).toFixed(2));setA('ingr','transform',`translate(380 ${(60+(active?p*50:0)).toFixed(1)})`)}
else{setA('bst','transform',`translate(380 ${176-Math.abs(Math.sin(t*3))*(active?16:6)})`)}}
else if(stScene==='mapidle'){setA('hero','transform',`translate(${300+Math.sin(t*.7)*30} 176)`);setA('grass','transform',`skewX(${(Math.sin(t*2)*6).toFixed(1)})`)}
else if(stScene==='dgidle'){setA('pt1','transform',`rotate(${(t*40)%360})`);setA('pt2','transform',`rotate(${(-t*60)%360})`);setA('pt1','rx',(40+Math.sin(t*2)*3).toFixed(1))}
else if(stScene==='sect'){const own=S.sect.own&&S.meta.town;
for(let i=0;i<8;i++){const e=document.getElementById('dz'+i);if(!e)continue;const x=120+i*50+Math.sin(t*.5+i*1.7)*22;e.setAttribute('transform',`translate(${x.toFixed(1)} ${176-Math.abs(Math.sin(t*4+i))*2})`)}
[200,600].forEach(x=>setA('fl'+x,'d',`M0 -70h26l${-5+Math.sin(t*3+x)*2} 8 ${5+Math.sin(t*3+x)*2} 8h-26z`));
const mx=((t*30)%760)-60;setA('mar','transform',`translate(${mx.toFixed(1)} 176)`)}
else if(stScene==='dong'){setA('aura','r',(40+8*Math.sin(t*1.5)).toFixed(1));for(let i=0;i<5;i++)setA('cr'+i,'opacity',(.45+.35*Math.sin(t*2+i)).toFixed(2));setA('rip','rx',(10+((t*12)%34)).toFixed(1));setA('rip','opacity',(1-((t*12)%34)/34).toFixed(2))}
else if(stScene==='combat'){
const m=act&&act.sk==='combat'?C.mon:null;
/* 妖兽出场和倒下的画面。伤害在出手那一刻就结算，招式要飞一会儿才打到，所以：
   死掉的那只留在 #mg 里等最后一击打到（C.land）再倒；倒完空一小会儿，下一只才原地浮现，能挨打时已经站好 */
const nx=!m&&act&&act.sk==='combat'&&!reduce&&!(C.heal>0)&&C.resp<=.35?curMon():null,vm=m||nx,mgE=document.getElementById('mg'),mb=x=>`<g transform="translate(-58 -116) scale(1.8)">${sprBody(x)}</g>`;
if(C.shown&&!m&&!reduce&&act&&act.sk==='combat'&&mgE){MGH={m:C.shown,at:clamp(C.land||0,now,now+360)};mgE.innerHTML=mb(C.shown)}C.shown=m;
if(vm!==MVW.m){MVW.at=m&&MVW.m===undefined?0:now;/* 换页重画时已经在打的那只不用再走一遍出场 */MVW.m=vm;const g=document.getElementById('mh');if(g)g.innerHTML=vm?mb(vm):'';setA('bossv','opacity',vm&&vm.boss?1:0)}
if(MGH&&(!mgE||!mgE.firstChild))MGH=null;
if(MGH){const d=(now-MGH.at)/220;if(d>=0&&!MGH.dn){MGH.dn=1;burst(440,130,'#fff',14);spawnText(440,100,'斩','#ffe07a')}if(d>=1){mgE.innerHTML='';MGH=null}else{const q=Math.max(0,d);mgE.setAttribute('transform',`translate(${(440+knockX(now)-22*q).toFixed(1)} 176) rotate(${(-24*q).toFixed(1)}) scale(1 ${(1-.35*q).toFixed(3)})`);mgE.setAttribute('opacity',(1-q*q).toFixed(2))}}
{const nm=document.getElementById('mnm'),w=vm||(MGH&&MGH.m),tx=w?(w.boss?'首领 · ':'')+w.n:'';if(nm&&nm.textContent!==tx)nm.textContent=tx}
setA('portal','opacity',S.dgRun&&!m?(.6+.3*Math.sin(t*6)).toFixed(2):0);setA('portal','transform',`translate(440 130) rotate(${(t*30)%360})`);
if(S.dgRun&&S.dgRun.i!==dgI){dgI=S.dgRun.i;if(!reduce){spawnText(320,40,`第 ${dgI+1} 关`,(DGBG[S.dgRun.id]||DGBG.luoxia)[2]);burst(440,130,(DGBG[S.dgRun.id]||DGBG.luoxia)[2],16)}const cp=st.querySelector('.cap>span');if(cp)cp.textContent=`正在 · ${DGS.find(d=>d.id===S.dgRun.id).n} · 第 ${dgI+1} 关`}
for(let i=0;i<10;i++)setA('mote'+i,'cx',((i*67+t*(10+i*3))%660-10).toFixed(1)),setA('mote'+i,'cy',(40+((i*37+t*(6+i))%140)).toFixed(1));
for(let i=0;i<26;i++)setA('cw'+i,'cy',(150+(i%3)*5-Math.abs(Math.sin(t*5+i))*3).toFixed(1));
panSync(st,now);const fbs=S.beasts.filter(b=>b.role==='fight'&&b.inj<=S.time),fws=S.pups.filter(p=>p.kind==='war'&&p.fight),fk=fbs.map(b=>b.u+':'+b.tier).join()+'|'+fws.map(p=>p.u).join()+'|'+stLeft;if(fk!==C.shownB){C.shownB=fk;const g=document.getElementById('pb');if(g)g.innerHTML=partnerSvg(fbs,fws)}
const hp=(reduce?null:heroPose(now))||{},lunge=(at,dir)=>{const d=now-at;return d<320&&!reduce?Math.sin(Math.PI*d/320)*70*dir:0};
setA('ph','transform',`translate(${(200+(hp.x||0)).toFixed(1)} ${(176+(hp.y||0)+Math.sin(t*2)*1.5).toFixed(1)}) rotate(${(hp.r||0).toFixed(1)}) scale(${((hp.sx||1)*(hp.fx||1)).toFixed(3)} ${(hp.sy||1).toFixed(3)})`);setA('ph','opacity',hp.op==null?1:clamp(hp.op,0,1).toFixed(2));/* 境界异象跟着走，不跟着翻身 */setA('pj','transform',`translate(${(200+(hp.x||0)).toFixed(1)} ${(176+(hp.y||0)*.4+Math.sin(t*2)*1.5).toFixed(1)})`);setA('pj','opacity',hp.op==null?1:clamp(hp.op,0,1).toFixed(2));setHold(swing(stWt,hp.w||0));
{const en=reduce?1:clamp((now-MVW.at)/280,0,1);setA('mh','transform',`translate(${(440+lunge(C.mAt,-1)+(MGH?0:knockX(now))).toFixed(1)} ${(176+Math.sin(t*2.4+1)*2).toFixed(1)})`);setA('mh','opacity',en.toFixed(2))}
setA('pb','transform','translate(120 176)');partnerFrame(now,t,reduce);
setA('phb','width',(80*clamp(S.hp/maxHp(),0,1)).toFixed(1));setA('pmb','width',(80*clamp(S.mp/maxMp(),0,1)).toFixed(1));setA('pzb','width',(80*clamp((C.zy||0)/zyMax(),0,1)).toFixed(1));
{const lo=m&&C.mpLow!=null&&S.time-C.mpLow<1.5;/* 灵力见底：蓝条变暗并闪一下 */if(lo&&!MPLO)MPLO=now;if(!lo)MPLO=0;setA('pmb','opacity',lo?(!reduce&&now-MPLO<300?1:.45):1);setA('pmb','fill',lo&&!reduce&&now-MPLO<300?'#e8f6ff':'#7fb8f0')}setA('mhb','width',m?(80*clamp(C.mhp/m.hp,0,1)).toFixed(1):nx?80:0);const mtp=m?clamp(((C.mt||0)+(act?Math.min(.15,Math.max(0,(now-lastTickAt)/1000))*monStep(m):0))/m.spd,0,1):0;setA('mtb','width',(80*mtp).toFixed(1));setA('mtb','fill',m&&monHeld()?'#8fa6b2':'#ffb03a');if(m&&m.boss&&!reduce)setA('bossv','opacity',(.75+.25*Math.sin(t*3)).toFixed(2));
/* 怪物蓄力：出手前身后泛红 */setA('mglow','opacity',m&&!reduce&&!monHeld()&&mtp>.75?((mtp-.75)*1.6).toFixed(2):0)}
}
requestAnimationFrame(frame);
