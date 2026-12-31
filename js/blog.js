/* ===================== 战斗日志（v0.201.0） =====================
   斩妖、秘境、妖王页上逐招记：谁出的哪一招、打了多少、被什么加减了多少、挨了多少、服了几颗丹、怎么赢怎么输。
   只看不改：把战斗里的几个函数各包一层，前后量一量；倍数由 core.js 的 bm(键, 倍数, 几层) 顺手记下，原样返回。
   不进存档，只留在内存里；离线结算、战斗图的推算、实验室的后台线程都不记（BH 是空的，各处入口直接返回）。
   以后战斗里新加一个倍数：写成 d*=bm('新键',倍数)，再到 BLF 里给它一个图标和名字。 */
const BLON=typeof importScripts!=='function';
/* fs 各场（新的在后），cur 正在打的这场，st 正开着的行，n 给每场编号 */
const BL={fs:[],cur:null,st:[],n:0,off:0};/* off 只给测试用：关掉再打一遍，结果要一样 */
/* 平常的留最近几场，首领、妖王和打输的另外多留几场；一场最多记多少行 */
const BLKEEP={n:12,big:8,rows:400};
const blBig=f=>!!(f.m.boss||f.m.yw||f.m.ccb||f.end==='lose');

/* ---------- 开一场、收一场 ---------- */
function blStart(m,part){if(BL.cur&&!BL.cur.end)blEnd('off');
 const f=BL.cur={id:++BL.n,m,wm:C.wm,part:!!part,dg:!!S.dgRun,t0:C.ft||0,rows:[],cut:0,seq:0,ch:new Set(),dealt:0,taken:0,pill:0,max:0,end:'',t:0,pre:null,pet:0};
 BL.fs.push(f);BL.st=[];
 let n=0,b=0;for(let i=BL.fs.length-1;i>=0;i--){const x=BL.fs[i];if(x===f)continue;if(blBig(x)?++b>BLKEEP.big:++n>BLKEEP.n)BL.fs.splice(i,1)}
 return f}
function blEnd(k){const f=BL.cur;if(!f||f.end)return;f.end=k;f.t=C.ft||f.t;f.mhp=k==='win'?0:clamp((C.mhp||0)/(f.m.hp||1),0,1)}

/* ---------- 一行 ---------- */
/* k：me 你出手，pet 帮手，foe 它出手，dot 持续伤害，ev 状态，pill 服丹 */
function blRow(k,o){const f=BL.cur,r={i:f.seq++,k,t:C.ft||0,hits:[],...o};f.rows.push(r);if(f.rows.length>BLKEEP.rows){f.rows.shift();f.cut++}if(k==='pet')f.pet=1;return r}
const blTop=()=>BL.st[BL.st.length-1];
/* 开一行：之后的倍数、飘字、伤害都记到它名下。BH 换成这一行自己的一份，收的时候换回去 */
function blOpen(k,o){const r=blRow(k,o);r._bh=BH;r._m=C.mhp;r._in=0;BH=[];BL.st.push(r);return r}
function blClose(r){BH=r._bh;BL.st.pop();const drop=r._m-C.mhp-r._in,p=blTop();if(p)p._in+=r._m-C.mhp;delete r._bh;delete r._m;delete r._in;
 const v=r.hits.reduce((a,h)=>a+h.v,0);
 if(r.k==='foe'){if(v>0)blDealt(r,v)}
 else{r.v=v;/* 灼爆、崩解这些不走 hitMon 的，算在这一招的附带里 */if(drop-v>.5)r.x=Math.round(drop-v);if(v+(r.x||0)>0)blDealt(r,v+(r.x||0))}
 r.fh=blFh();blTidy(r)}
const blFh=()=>C.mon?clamp(C.mhp/C.mon.hp,0,1):0;
function blDealt(r,v){const f=BL.cur;f.dealt+=v;const h=Math.max(...r.hits.map(x=>x.v),r.x||0);if(h>f.max){f.max=h;f.maxI=r.i}}
/* 同一件事别说两遍：飘字和倍数、状态、追加的那一击重名的去掉 */
const BLDUP={引爆:'det',冰封:'mfrozen',五行克制:'ke',被克制:'bk'};
function blTidy(r){if(!r.tx)return;const nm=new Set(r.hits.map(h=>h.n).filter(Boolean)),has=k=>r.hits.some(h=>h.f.some(x=>x[0]===k))||(r.up||[]).some(x=>x[0]===k);
 r.tx=r.tx.filter(([v])=>{const n=v.replace(/[ ×\d,.]+$/,'');return !nm.has(n)&&!nm.has(n.replace('盾碎',''))&&!(BLDUP[n]&&has(BLDUP[n]))});if(!r.tx.length)delete r.tx}

/* ---------- core.js 里的几处入口 ---------- */
BLK.tx=(v,c)=>{if(!BL.cur)return;let r=blTop();
 if(!r){/* 这一刻没有招式开着：是妖兽自己的动静，或刚收的那一行补的飘字 */const l=BL.cur.rows,q=l[l.length-1];if(q&&(q.hits.some(h=>h.n&&v.startsWith(h.n))||q.ico==='ev'&&(q.n||'').startsWith(v.replace(/[ \d,]+$/,''))))return;r=blRow('ev',{fh:blFh()})}
 (r.tx=r.tx||[]).push([v,c])};
BLK.dot=(k,v)=>{const f=BL.cur;if(!f||v<=0)return;const q=f.rows[f.rows.length-1];let r=q&&q.k==='dot'?q:null;
 if(r)f.ch.add(r);else r=blRow('dot',{p:{},v:0,n:0});
 if(!r.p[k])r.p[k]=[0,0];r.p[k][0]+=v;r.p[k][1]++;r.v+=v;r.t1=C.ft||0;r.fh=blFh();f.dealt+=v};
BLK.hurt=(n,v)=>{const f=BL.cur;if(!f||v<=0)return;const q=f.rows[f.rows.length-1];if(q&&q.k==='foe'&&q.tag===n&&q.dot){q.in[0][0]+=v;q.rep++;q.hp=blHp();f.ch.add(q)}else blRow('foe',{tag:n,dot:1,rep:1,in:[[v,'']],hp:blHp(),fh:blFh()});f.taken+=v};
BLK.sh=v=>{const r=blTop();if(r&&v>0)r.ab=(r.ab||0)+v};
BLK.hit=(v,n)=>{const r=blTop();if(!r)return;(r.in=r.in||[]).push([v,n||'']);r.hp=blHp();BL.cur.taken+=v};
const blHp=()=>clamp(S.hp/maxHp(),0,1);

/* ---------- 把战斗里的函数各包一层 ---------- */
if(BLON){
const o={combat,hitMon,spCast,doBasic,bStrike,bHurt,bTaker,lianFin,eat,monHit,ywHurt,fxBy,win,loseAt,stop};
combat=dt=>{if(gains||BL.off){BH=null;return o.combat(dt)}
 const m0=C.mon;if(m0&&(!BL.cur||BL.cur.end||BL.cur.wm!==C.wm))blStart(m0,1);
 BH=[];BL.st=[];try{return o.combat(dt)}finally{BH=null;BL.st=[]}};
/* 打中妖兽的每一下：前面攒下的倍数加这一下自己的倍数 */
hitMon=(d,src,kw)=>{if(!BH||!C.mon||!BL.cur)return o.hitMon(d,src,kw);
 let r=blTop(),own=null;const nm=HITCAT;
 if(!r)r=own=nm?blOpen('me',{ico:'ev',n:nm}):src==='fu'?blOpen('pet',{ico:'item',id:S.fuA}):src==='kui'?blPup():blOpen('me',{ico:'ev',n:'追击'});
 /* 有自己名字的追加一击（剑意斩、反震、太一……）不吃这一招前面的倍数 */
 const sub=!own&&nm&&nm!=='武技'&&nm!==r.n?nm:!own&&r.k==='foe'?'反伤':'',pre=own?(src==='fu'?own._bh||[]:[]):sub?[]:BH,bh=BH,ms=C.msh||0,Y=C.yw,ys=Y?Y.sh:0,cs=C.capS,sa=C.stA||0,ra=C.rfA||0,h={v:0,n:sub,src};
 if(own)own._bh=[];BH=[];let v;try{v=o.hitMon(d,src,kw)}finally{h.f=[...pre,...BH];BH=bh}
 h.v=v;h.b=d/pre.reduce((a,x)=>a*x[1],1);
 /* 每一段各自浮动的，用完就丢，不带到下一段 */
 if(!sub&&!own)for(let i=BH.length-1;i>=0;i--)if(BH[i][0]==='roll'||r.bs)BH.splice(i,1);
 if(!sub&&!r.bs){if(r.b0==null)r.b0=h.b;else if(h.b<r.b0*.999&&r.ico!=='ring'){h.f.unshift(['lj',h.b/r.b0]);h.b=r.b0}}
 const ab=ms-(C.msh||0);if(ab>.5)h.ab=Math.round(ab);if(Y&&ys>Y.sh)h.ys=Math.round(ys-Y.sh);
 const ls=(C.stA||0)-(C.capS===cs?sa:0),rf=(C.rfA||0)-(C.capS===cs?ra:0);if(ls>0)r.ls=(r.ls||0)+ls;if(rf>0){r.rf=(r.rf||0)+rf;BL.cur.taken+=rf}
 if(h.f.some(x=>x[0]==='crit'))h.c=1;
 r.hits.push(h);if(own)blClose(own);return v};
/* 战傀一齐出手，合成一行 */
function blPup(){return blOpen('pet',{ico:'pup',n:'战傀'})}
spCast=(id,sp,wu,cost,m)=>{if(!BH||!BL.cur)return o.spCast(id,sp,wu,cost,m);
 const aux=!!(sp.aux||sp.dodge),zy=wu&&(C.zy||0)>=zyMax(),r=blOpen('me',{ico:'mv',id,n:sp.n,wu:wu?1:0,cost,aux:aux?1:0,again:blTop()?1:0});if(!aux)r.ch=hitCh(m,!wu,sp.el);if(zy)r.full=1;
 try{return o.spCast(id,sp,wu,cost,m)}finally{if(sp.aux)r.say=auxPop(sp);if(!aux&&!r.hits.length)r.miss=1;if(!wu&&C.ln&&C.ln.r.length)r.ring=C.ln.r.map(x=>[x.el,x.k]);blClose(r)}};
doBasic=(b,m)=>{if(!BH||!BL.cur)return o.doBasic(b,m);const fa=b.ty==='fa',r=blOpen('me',{ico:'bs',id:b.id,n:b.n,bs:1,pad:blTop()?'':C.pad||'',again:blTop()?1:0,ch:hitCh(m,fa,fa?b.el:'',fa?.15:.1)});if(r.pad)r.wt=(ordOn()[C.oi]||{}).id;
 try{return o.doBasic(b,m)}finally{if(!r.hits.length)r.miss=1;blClose(r)}};
lianFin=m=>{if(!BH||!BL.cur)return o.lianFin(m);const n0=BL.cur.seq,r=blOpen('me',{ico:'ring',n:'五行圆转'});try{return o.lianFin(m)}finally{blClose(r);if(!r.hits.length&&BL.cur.seq===n0+1)BL.cur.rows.pop()}};
bStrike=(b,m,k)=>{if(!BH||!BL.cur)return o.bStrike(b,m,k);const r=blOpen('pet',{ico:'mon',id:b.sp,n:bName(b)}),h0=S.hp;
 try{return o.bStrike(b,m,k)}finally{const x=FX[FX.length-1];if(x&&x.k==='beast'&&x.t)r.say=x.t;const h=S.hp-h0-(r.ls||0)+(r.rf||0);if(h>.5)r.heal=h;blClose(r)}};
bTaker=()=>{const t=o.bTaker(),r=BH&&blTop();if(r&&t){r.pet=t.sp;r.petN=bName(t)}return t};
bHurt=(b,m,d)=>{const h0=b.hp,v=o.bHurt(b,m,d),r=BH&&blTop();if(r){r.pd=h0-b.hp;r.down=b.hp<=0}return v};
monHit=(m,k,tag,ab)=>{if(!BH||!BL.cur)return o.monHit(m,k,tag,ab);const f=BL.cur,r=blOpen('foe',{tag:tag||'',ch:ab?1:monCh(m),...(ab?{bo:ab}:{})});
 try{return o.monHit(m,k,tag,ab)}finally{r.f=BH.filter(x=>!['b0'].includes(x[0]));const b=BH.find(x=>x[0]==='b0');if(b)r.b=b[1];if(!r.in&&!r.pd)r.miss=1;if(r.hp==null)r.hp=blHp();const w=BL.cur;BL.cur=f;blClose(r);BL.cur=w}};
/* 流血、落雷这些不经 monHit 的 */
ywHurt=(e,tag,c)=>{if(!BH||!BL.cur)return o.ywHurt(e,tag,c);const q=BL.cur.rows[BL.cur.rows.length-1],r=blOpen('foe',{tag,yw:1}),t0=C.taken,s0=(C.sh||0)+(C.fsh||0),h0=S.hp;
 try{return o.ywHurt(e,tag,c)}finally{const v=C.taken-t0,a=s0-(C.sh||0)-(C.fsh||0);r.in=[[v,'']];r.hp=clamp((h0-v)/maxHp(),0,1);if(a>.5)r.ab=a;BL.cur.taken+=v;blClose(r)}};
eat=()=>{if(!BH||!BL.cur)return o.eat();const n0=PILLN,h0=S.hp,id=S.food;o.eat();const n=PILLN-n0;if(n>0){BL.cur.pill+=n;blRow('pill',{ico:'item',id,num:n,heal:S.hp-h0,hp:blHp(),fh:blFh()})}};
/* 出招前后比出来的层数：哪些状态多了几层 */
fxBy=n=>{if(BH&&n==='铭刻'&&C.mon&&(!BL.cur||BL.cur.wm!==C.wm))blStart(C.mon);
 if(BH&&FXV&&!gains&&BL.cur){const up=[];for(const k in FXG){const v=FXG[k]()||0,a=FXV[k]||0;if(v>a+1e-9)up.push([k,v-a,v])}
  if(up.length){let r=blTop();if(!r&&n==='铭刻')BL.cur.pre=up;else{r=r||BL.cur.rows[BL.cur.rows.length-1];if(r){r.up=[...(r.up||[]),...up];BL.cur.ch.add(r)}}}}
 return o.fxBy(n)};
win=m=>{if(gains||!BL.cur||BL.cur.end)return o.win(m);const f=BL.cur,l0=S.loot||{g:0,it:{}},g0=l0.g||0,i0={...l0.it};blEnd('win');const bh=BH;BH=null;
 try{return o.win(m)}finally{BH=bh;const l=S.loot;if(l&&l.it){f.g=Math.max(0,(l.g||0)-g0);f.it=Object.keys(l.it).map(k=>[k,l.it[k]-(i0[k]||0)]).filter(x=>x[1]>0)}}};
loseAt=(m,hit,tag)=>{if(!gains&&BL.cur&&!BL.cur.end){BL.cur.by=[tag||'',Math.round(hit||0)];blEnd('lose')}return o.loseAt(m,hit,tag)};
stop=()=>{if(!gains&&BL.cur&&!BL.cur.end)blEnd('off');return o.stop()};
}

/* ===================== 界面 ===================== */
/* 每个倍数的 [图标, 名字, 行里的小签怎么写（没有就只在悬停里列）, 坏的] */
const BLF={roll:[()=>ori('pie'),'出手浮动'],lj:[()=>ori('hb'),'连击',()=>'连击'],
 zhu:[()=>fxIc('zhu'),'助燃',()=>'助燃'],zyf:[()=>asi('zy'),'满战意',()=>'满战意'],ts:[()=>tsi('all'),'特殊装备',()=>'装备'],
 ke:[()=>ori('ke'),'五行克制',()=>'克制'],bk:[()=>asi('red'),'被它克制',()=>'被克',1],hm:[()=>fxIc('env'),'秘境火脉'],
 /* 五类加成（规格 58）：每一类一个倍数 */wg:[()=>wli('g'),'装备本身'],wr:[()=>wli('r'),'灵根根骨'],wk:[()=>wli('k'),'铭刻共鸣'],wu:[()=>wli('u'),'独特效果',()=>'独特'],wo:[()=>wli('o'),'功法和其他'],wd:[()=>wli('d'),'大道'],ww:[()=>wli('w'),'人王剑'],cx:[()=>wli('c'),'满足条件',()=>'满足条件'],
 lian:[()=>ori('ring'),'元素链',n=>n+' 环'],hb:[()=>ori('hb'),'合并招位',n=>n+' 位'],
 pen:[()=>asi('wu'),'法宝威压',()=>'压制',1],rift:[()=>fxIc('rift'),'裂隙',()=>'裂隙'],ar:[()=>fxIc('armor'),'白骨甲',n=>'骨甲 '+n,1],shell:[()=>fxIc('shell'),'玄甲',()=>'玄甲',1],
 du:[()=>fxIc('poison'),'毒蚀',n=>'毒 '+n],det:[()=>fxIc('burn'),'引爆灼烧',n=>'引爆 '+n],
 jh:[()=>fxIc('jianhen'),'这一招的独门加成'],
 crit:[()=>asi('crit'),'暴击',()=>'暴击'],poz:[()=>ori('poz'),'破绽',n=>n+' 门'],
 zhen:[()=>fxIc('zhen'),'震伤',n=>'震伤 '+n],pj:[()=>fxIc('pojia'),'破甲',n=>'破甲 '+n],d9:[()=>ori('dz'),'大招加成',()=>'大招'],all:[()=>asi('dmg'),'全部伤害'],dmg:[()=>asi('dmg'),'伤害加成与研究'],
 th:[()=>fxIc('shock'),'雷击',()=>'雷击'],pc:[()=>asi('wu'),'破防'],dual:[()=>fxIc('chain'),'法武交加',()=>'法武交加'],hun:[()=>fxIc('stun'),'分魂护体',()=>'分魂',1],
 /* 它打你 */mul:[()=>fxIc('cast'),'这一下的分量'],weak:[()=>fxIc('weak'),'噬元'],def:[()=>asi('def'),'你的防御'],rage:[()=>fxIc('rage'),'狂暴与护势'],inn:[()=>asi('def'),'法衣差阶'],red:[()=>asi('red'),'减伤'],
 res:[()=>icon('book','#e8c56a'),'妖兽研究'],dz:[()=>icon('seal','#ffd76a'),'对症'],gui:[()=>asi('def'),'帮手石壳'],ao:[()=>asi('def'),'帮手护主'],dust:[()=>fxIc('dust'),'迷粉'],cap:[()=>asi('hp'),'单次六成封顶']};
/* 状态名：键去掉头一个字母（m 它身上，p 你身上） */
const BLS={burn:'灼烧',poison:'中毒',shock:'感电',chill:'寒气',frozen:'冰封',stun:'震魂',down:'倒地',zhen:'震伤',pojia:'破甲',shiheng:'失衡',jianhen:'剑痕',weak:'噬元',sh:'护盾',jy:'剑意',step:'身法',pburn:'灼身',pfz:'被控住'},BLSI={pburn:'burn',pfz:'frozen'},BLNOL=new Set(['frozen','stun','down','step','pfz','weak','pburn']);
const BLTX=[[/骨甲/,'armor'],[/玄甲/,'shell'],[/狂暴|解体|魔影|血河/,'rage'],[/水盾/,'sh'],[/落雷/,'bolt'],[/魂/,'stun'],[/灼|焰|火/,'burn'],[/回春|吸血/,'heal'],[/兽/,'weak'],[/封/,'frozen'],[/崩解|拳/,'zhen'],[/剑/,'jianhen'],[/倒/,'down'],[/雷|电/,'shock'],[/毒/,'poison'],[/反/,'sh']];
const blTxI=v=>{const x=BLTX.find(([r])=>r.test(v));return fxIc(x?x[1]:'cast')};
const blN=v=>fmt(Math.round(v)),blX=v=>'×'+v.toFixed(2),blT=t=>t.toFixed(1);

/* 一卷战报：卷轴上几行字，压着一把剑；全部：几行字 */
const blogI='<svg class="ori" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h12a2 2 0 0 1 2 2v12a2.500 2.500 0 0 1-2.500 2.500H7A2 2 0 0 1 5 18.500z" fill="#e9dcb4" stroke="#a8843a" stroke-width="1.400"/><path d="M8 8.500h7M8 11.800h4.500M8 15.100h3" stroke="#7a5f2c" stroke-width="1.500" stroke-linecap="round"/><path d="M21.500 9L13 18.600l-1.200 2.600 2.700-1.100L22.600 10z" fill="#e2483a" stroke="#fff3" stroke-width=".6"/></svg>',blAllI='<svg class="ori" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><circle cx="4.500" cy="6" r="1.700" fill="#5fb8a0"/><circle cx="4.500" cy="12" r="1.700" fill="#e2574a"/><circle cx="4.500" cy="18" r="1.700" fill="#ff8a3a"/></svg>';
/* 筛选：[键, 图标, 名字] */
const BLFT=[['all',()=>blAllI,'全部'],['me',()=>ori('bs'),'出手'],['pet',()=>icon('paw','#d9a07a'),'帮手'],['foe',()=>asi('hp'),'挨打'],['dot',()=>fxIc('burn'),'持续'],['ev',()=>fxIc('cast'),'动静']];
/* 界面现在的样子：pin 盯着看哪一场（0 是连着看），flt 筛选，n 每场先放多少行，hold 手停在上面时先不动 */
const BU={pin:0,flt:'all',lim:{},hold:0,wait:0,sc:0,el:null,vis:0};
const BLSHOW=4,BLLIM=60;

function blIco(r,f){const m=f.m;
 if(r.k==='foe'||r.k==='ev'&&!r.ico)return r.k==='ev'?blTxI(r.tx?r.tx[0][0]:''):r.bo?fxIc(r.bo):sprite(m);
 if(r.k==='dot')return Object.keys(r.p).map(k=>fxIc(k)).join('');
 if(r.ico==='mv')return moveIcon(SPLM[r.id]);if(r.ico==='bs')return moveIcon(BSM[r.id]);if(r.ico==='mon')return sprite(MONM[r.id]);
 if(r.ico==='item'){const I=ITEMS[r.id];return I?icon(I.ic,I.c):fxIc('pill')}if(r.ico==='pup')return icon('puppet','#d9b07a');if(r.ico==='ring')return ori('ring');
 return blTxI(r.n||'')}
const blName=(r,f)=>r.k==='foe'?r.tag||'出手':r.k==='dot'?Object.keys(r.p).map(k=>BLS[k]).join('、'):r.k==='ev'?r.tx.map(x=>x[0]).join('、'):r.k==='pill'?ITEMS[r.id].n:r.ico==='item'?(ITEMS[r.id]||{}).n:r.n;
const blCh=(i,t,c)=>`<span class="blc ${c||''}">${i}${t}</span>`;
/* 一行里的小签：只放这一下特别的，常驻的加成在悬停里 */
function blChips(r){const o=[],seen=new Set();
 if(r.again)o.push(blCh(ori('loop'),'再出手','g'));
 if(r.pad)o.push(blCh(asi(r.pad),(r.pad==='mp'?'灵力':'战意')+'不够','r'));
 (r.hits||[]).forEach(h=>{if(h.n)return;h.f.forEach(([k,x,n])=>{const F=BLF[k];if(!F||!F[2]||seen.has(k)||k==='poz'&&!(n>1)||k==='lj')return;seen.add(k);o.push(blCh(F[0](),F[2](n),F[3]?'r':k==='crit'||k==='kec'?'y':''))})});
 (r.hits||[]).filter(h=>h.n&&h.v>0).forEach(h=>o.push(blCh(blTxI(h.n),`${h.n} ${blN(h.v)}`,'y')));
 if(r.say)o.push(blCh(r.ico==='mv'?moveIcon(SPLM[r.id]):fxIc('zhu'),r.say,'g'));
 if(r.up)r.up.forEach(([k,d,v])=>{const q=k.slice(1),b=k==='ppburn'||k==='ppfz';o.push(blCh(fxIc(BLSI[q]||q),BLNOL.has(q)?BLS[q]:q==='sh'?`${BLS[q]} ${blN(v)}`:`${BLS[q]} ${n2(Math.floor(v*10)/10)}${chev('up')}`,b?'r':'s'))});
 if(r.k!=='ev'&&r.tx)r.tx.forEach(([v])=>o.push(blCh(blTxI(v),v.replace(/\d{4,}/g,x=>fmt(+x)),r.k==='foe'?'r':'y')));
 if(r.pet)o.push(blCh(sprite(MONM[r.pet]),`${r.petN}挡下${r.down?'，倒下':''}`));
 if(r.ab>.5)o.push(blCh(fxIc('sh'),`盾挡 ${blN(r.ab)}`,'g'));
 {const a=(r.hits||[]).reduce((s,h)=>s+(h.ab||0)+(h.ys||0),0);if(a>.5)o.push(blCh(fxIc('msh'),`它的盾挡 ${blN(a)}`,'r'))}
 if(r.ls>.5)o.push(blCh(asi('steal'),'+'+blN(r.ls),'g'));if(r.heal>.5&&r.k!=='pill')o.push(blCh(asi('hp'),'+'+blN(r.heal),'g'));
 return o.join('')}
function blVal(r){const h=r.hits||[],main=h.filter(x=>!x.n).length;
 if(r.miss)return `<b class="blmi">${r.k==='foe'?asi('dodge')+'闪开':asi('eva')+'没打中'}</b>`;
 if(r.k==='foe'){const v=(r.in||[]).reduce((a,x)=>a+x[0],0);return r.pet?`<b class="pt">-${blN(r.pd||0)}</b>`:`${r.rep>1?`<small>${r.rep} 次</small>`:''}<b class="in">-${blN(v)}</b>`}
 if(r.k==='pill')return `${r.num>1?`<small>${r.num} 颗</small>`:''}<b class="he">+${blN(r.heal)}</b>`;
 if(r.k==='ev'||r.aux)return '';
 const v=r.v+(r.x||0),n=r.k==='dot'?Math.max(...Object.values(r.p).map(x=>x[1])):main;return `${n>1?`<small>${n} ${r.k==='dot'?'次':'下'}</small>`:''}<b class="${h.some(x=>x.c)?'cr':''}">${blN(v)}</b>`}
/* 行尾的细条：它出手看你的气血，其余看它的气血 */
const blBar=r=>{const me=r.k==='foe'||r.k==='pill',p=me?r.hp:r.fh;return p==null?'':`<i class="blb${me?' me':''}"><u style="width:${(p*100).toFixed(1)}%"></u></i>`};
const blRowH=(r,f)=>`<li class="blr k-${r.k}${f.maxI===r.i?' top':''}" data-bi="${r.i}" data-tipk="bl:${f.id}.${r.i}"><time>${blT(r.t)}</time><span class="bli">${blIco(r,f)}</span><span class="blm"><b>${blName(r,f)}</b>${blChips(r)}</span><span class="blv"><span>${blVal(r)}</span>${blBar(r)}</span></li>`;

const BLEND={win:['win','胜'],lose:['lose','败'],off:['off','撤'],'':['on','战']};
const blSeal=f=>`<em class="ble ${BLEND[f.end][0]}">${BLEND[f.end][1]}</em>`;
const blSec=f=>Math.max(0,(f.end?f.t:C.ft||0)-f.t0);
const blStat=(i,v,t,c)=>`<span class="bls ${c||''}"${tipA(t)}>${i}${v}</span>`;
function blHeadH(f){const s=blSec(f);return `<span class="blh1"><span class="bli">${sprite(f.m)}</span><b>${f.m.n}</b>${blSeal(f)}</span><span class="blh2">${blStat(ori('clk'),blT(s)+' 秒',f.part?'从半路开始记的，用时只算记下的这一段':'这一场打了多久')}${blStat(ori('dps'),blN(f.dealt),`你和帮手一共打出 ${blN(f.dealt)}${s>0?`，每秒 ${blN(f.dealt/s)}`:''}`)}${f.max?blStat(asi('crit'),blN(f.max),'这一场最痛的一下，行上有金边','y'):''}${blStat(asi('hp'),blN(f.taken),'你一共挨了多少（护盾挡下的不算）','r')}${f.pill?blStat(fxIc('pill'),f.pill,'这一场自动服了几颗疗伤丹'):''}${f.end==='win'?(f.it||[]).slice(0,5).map(([k,n])=>`<span class="bls" data-tipk="item:${k}">${icon(ITEMS[k].ic,ITEMS[k].c)}${n}</span>`).join(''):''}${f.end==='lose'?blStat(asi('dmg'),`${f.by[0]||'出手'} ${fmt(f.by[1])}`,`倒在这一下，它还剩 ${pct(f.mhp)} 气血`,'r'):''}</span>`}
const blPreH=f=>f.pre?`<li class="blr k-ev"><time>0.0</time><span class="bli">${icon('seal','#ffd76a')}</span><span class="blm"><b>铭刻起手</b>${blChips({up:f.pre})}</span><span class="blv"></span></li>`:'';
function blFightH(f){const L=BU.lim[f.id]||BLLIM,l=f.rows.slice(-L),more=f.rows.length-l.length;f.ui=f.seq;f.ch.clear();
 return `<section class="blf" data-bf="${f.id}"><header class="blh">${blHeadH(f)}</header><ol>${l.slice().reverse().map(r=>blRowH(r,f)).join('')}${more?`<li class="blmore"><button type="button" class="btn sm" data-bl="more:${f.id}">${chev('dn')}更早 ${more} 条</button></li>`:f.cut?`<li class="blmore"${tipA('一场最多记 '+BLKEEP.rows+' 条')}>${ori('cut')}再早的 ${f.cut} 条没留</li>`:blPreH(f)}</ol></section>`}
const blView=()=>BU.pin?BL.fs.filter(f=>f.id===BU.pin):BL.fs.slice(-BLSHOW).reverse();
const blStrip=()=>BL.fs.length<2?'':[...BL.fs].reverse().map(f=>`<button type="button" class="blk ${BLEND[f.end][0]}${BU.pin===f.id?' on':''}" data-bl="pin:${f.id}" aria-pressed="${BU.pin===f.id}" aria-label="${f.m.n}"${tipA(`${f.m.n} · ${{win:'胜',lose:'败',off:'撤离','':'正在打'}[f.end]}${f.end?` · ${blT(blSec(f))} 秒`:''}\n${BU.pin===f.id?'再点一下，回到连着看':'点一下只看这一场'}`)}>${sprite(f.m)}<i></i></button>`).join('');
const blFts=()=>BLFT.filter(([k])=>k!=='pet'||BL.fs.some(f=>f.pet)).map(([k,i,n])=>`<button type="button" class="chip${BU.flt===k?' on':''}" data-bl="flt:${k}" aria-pressed="${BU.flt===k}">${i()}${n}</button>`).join('');
const blEmpty=()=>`<li class="blno">${blogI}开打以后，每一招都记在这里</li>`;
function blInner(){const off=!!S.meta.blf;return `<div class="cfgh blt"><b${tipA('你和帮手的每一招、它的每一下都按先后记着，新的在上面\n把手停在某一行上，看这一下是怎么算出来的\n只留最近几场，关掉游戏就清空')}>${blogI}战斗日志</b><button type="button" class="btn sm blfd" data-bl="fold" aria-expanded="${!off}">${chev(off?'dn':'up')}${off?'展开':'收起'}</button></div>${off?'':`<div class="blks" id="blks">${blStrip()}</div><div class="blfts" id="blfts">${blFts()}</div><div class="blw"><button type="button" class="btn sm blnew" id="blnew" data-bl="new" hidden></button><div class="bll f-${BU.flt}" id="bll" tabindex="0" aria-label="战斗日志">${blView().map(blFightH).join('')||`<ol>${blEmpty()}</ol>`}</div></div>`}`}
LIVEKIDS.add('blg');
const blPanel=()=>`<div class="cfg blg" id="blg">${document.getElementById('blg')?'':blInner()}</div>`;
/* 妖王、秘境打完一场就停，页上没有战况了：刚打的那场还留着给人看 */
const blAfter=k=>{const f=BL.cur;return f&&(k==='yw'?f.m.yw:f.dg)?blPanel():''};
function blDraw(){const e=document.getElementById('blg');if(e){e.innerHTML=blInner();BU.wait=0;BU.sc=0;BU.sg=''}}

/* 每十分之一秒对一次：只补新的行，改过的行换掉，别的不动。手停在列表上、或往下翻着看时先不动，只报有几条新的。
   面板不在屏幕里就不画（刷怪时省一笔），滚到了再补上；滚动位置靠 scroll 事件记，不在这里量，免得逼浏览器重排 */
const blIO=typeof IntersectionObserver==='function'?new IntersectionObserver(l=>{const x=l[l.length-1];if(x.target!==BU.el)return;BU.vis=x.isIntersecting;if(BU.vis)blSync()},{rootMargin:'200px'}):null;
document.addEventListener('scroll',e=>{if(e.target.id==='bll')BU.sc=e.target.scrollTop},true);
function blSync(){const e=document.getElementById('blg');if(!e)return;if(!e.firstChild){blDraw();return}
 if(blIO&&BU.el!==e){if(BU.el)blIO.unobserve(BU.el);BU.el=e;BU.vis=0;BU.sc=0;blIO.observe(e)}
 if(S.meta.blf||blIO&&!BU.vis)return;
 const L=document.getElementById('bll');if(!L)return;
 const nb=document.getElementById('blnew'),V=blView(),live=V.filter(f=>f.ui==null||f.seq>f.ui);
 const sg=BL.fs.map(f=>f.id+f.end).join();if(BU.sg!==sg){BU.sg=sg;setH(document.getElementById('blks'),blStrip());setH(document.getElementById('blfts'),blFts())}
 if(BU.hold||BU.sc>6){const n=live.reduce((a,f)=>a+f.seq-(f.ui||0),0);if(n!==BU.wait){BU.wait=n;nb.hidden=!n;nb.innerHTML=`${chev('up')}${n} 条新的`}return}
 if(BU.wait){BU.wait=0;nb.hidden=true}
 const no=L.querySelector('.blno');if(no&&V.length)L.innerHTML='';
 const ids=new Set(V.map(f=>f.id));L.querySelectorAll('.blf').forEach(s=>{if(!ids.has(+s.dataset.bf))s.remove()});
 for(let i=V.length-1;i>=0;i--){const f=V[i];let s=L.querySelector(`.blf[data-bf="${f.id}"]`);
  if(!s){L.insertAdjacentHTML('afterbegin',blFightH(f));f.uh=f.end;continue}
  if(f.seq-f.ui>40){s.outerHTML=blFightH(f);f.uh=f.end;continue}
  if(!f.end||f.uh!==f.end||f.ch.size||f.seq>f.ui){f.uh=f.end;setH(s.firstChild,blHeadH(f))}
  const ol=s.lastChild;if(f.ch.size){f.ch.forEach(r=>{if(r.i<f.ui){const x=ol.querySelector(`[data-bi="${r.i}"]`);if(x)x.outerHTML=blRowH(r,f)}});f.ch.clear()}
  if(f.seq>f.ui){const add=f.rows.filter(r=>r.i>=f.ui);f.ui=f.seq;ol.insertAdjacentHTML('afterbegin',add.reverse().map(r=>blRowH(r,f)).join(''));
   if(f.maxI!=null){const o=ol.querySelector('.top'),x=ol.querySelector(`[data-bi="${f.maxI}"]`);if(o&&o!==x)o.classList.remove('top');if(x)x.classList.add('top')}
   const lim=BU.lim[f.id]||BLLIM;if(!BU.lim[f.id]&&ol.childElementCount>lim+30){f.ui=null;s.outerHTML=blFightH(f)}}}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bl]');if(!b)return;e.stopPropagation();const [k,v]=b.dataset.bl.split(':');
 if(k==='fold')S.meta.blf=S.meta.blf?0:1;else if(k==='flt')BU.flt=v;else if(k==='pin')BU.pin=BU.pin===+v?0:+v;else if(k==='more')BU.lim[v]=(BU.lim[v]||BLLIM)+150;
 const L=document.getElementById('bll'),y=L&&k==='more'?L.scrollTop:0;if(k==='new')BU.hold=0;blDraw();const N=document.getElementById('bll');if(N&&y)N.scrollTop=y},true);
/* 鼠标停在列表上就先不动，好让人看悬停；手机上靠往下翻来停 */
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')BU.hold=e.target.closest&&e.target.closest('#bll')?1:0});
document.documentElement.addEventListener('mouseleave',()=>BU.hold=0);

/* ---------- 悬停：这一下是怎么算出来的 ---------- */
const blFac=F=>F.map(([k,x,n])=>{const q=BLF[k];return q?tpR(q[0]()+q[1]+(n?` ${n2(n)}`:''),blX(x),x<1?'bad':''):''}).join('');
function blHitTip(h,r){return tpR((r.bs?ori('bs')+'战法底子':h.n?blTxI(h.n)+h.n+'底子':r.k==='pet'?asi('atk')+'出手底子':asi('atk')+'这一招的底子'),blN(h.b))+blFac(h.f)+(h.ab?tpR(fxIc('msh')+'护体挡下','-'+blN(h.ab),'bad'):'')+(h.ys?tpR(fxIc('sh')+'水盾挡下',blN(h.ys),'bad'):'')+tpR(asi('dmg')+'打出',`<b>${blN(h.v)}</b>`)}
TIPS.bl=a=>{const [fi,i]=a.split('.').map(Number),f=BL.fs.find(x=>x.id===fi),r=f&&f.rows.find(x=>x.i===i);if(!r)return '';
 const tm=`第 ${n2(r.t)} 秒`,T=tpH(`<span class="bltt">${blIco(r,f)}</span>${r.k==='foe'?f.m.n+' · ':''}${blName(r,f)}`,tm),o=[];
 if(r.k==='foe'){
  if(r.b!=null){o.push(tpR(asi('atk')+'它这一下',blN(r.b)));const cp=r.f.filter(x=>x[0]==='cap');
   /* 它的倍数写成加减几成，玩家好懂 */o.push(r.f.filter(x=>x[0]!=='cap').map(([k,x])=>{const q=BLF[k];return q?tpR(q[0]()+q[1],blX(x),x>1?'bad':''):''}).join(''));
   if(r.ab>.5)o.push(tpR(fxIc('sh')+'护盾挡下','-'+blN(r.ab)));o.push(blFac(cp))}
  else if(r.ab>.5)o.push(tpR(fxIc('sh')+'护盾挡下','-'+blN(r.ab)));
  if(r.pet)o.push(r.miss?'':tpR(sprite(MONM[r.pet])+r.petN+'挨下',blN(r.pd||0)));
  else (r.in||[]).forEach(([v,n],j)=>o.push(tpR((n?fxIc('shock')+n+'追加':asi('hp')+'你挨下')+(r.rep>1?`（${r.rep} 次）`:''),`<b>${blN(v)}</b>`,'bad')));
  if(r.miss)o.push(tpP(r.pet?r.petN+'闪开了':'你闪开了，多攒 '+n2(12*tsZy())+' 战意'));
  if(r.ch!=null)o.push(tpR(asi('hit')+'它的命中率',pct(r.ch)));
  r.hits.forEach(h=>o.push(tpR(blTxI(h.n)+(h.n||'反伤'),'它受 '+blN(h.v))));
  if(r.hp!=null&&!r.pet)o.push(tpR(asi('hp')+'你的气血还剩',pct(r.hp)));return T+o.join('')}
 if(r.k==='dot'){for(const k in r.p)o.push(tpR(fxIc(k)+BLS[k]+`（${r.p[k][1]} 次）`,blN(r.p[k][0])));o.push(tpR(asi('mobDmg')+'它的气血还剩',pct(r.fh)));return T+o.join('')}
 if(r.k==='pill')return T+tpR(fxIc('pill')+'服下',r.num+' 颗')+tpR(asi('hp')+'回气血','+'+blN(r.heal))+tpR(asi('hp')+'服完还剩',pct(r.hp));
 if(r.k==='ev')return T+tpR(asi('mobDmg')+'它的气血还剩',pct(r.fh));
 if(r.pad){const w=r.wt&&SPLM[r.wt];o.push(tpP(`${asi(r.pad)}${r.pad==='mp'?'灵力':'战意'}不够放${w?`「${w.n}」`:'下一招'}，先打一下战法`,'hint'))}
 const m=r.hits.filter(h=>!h.n),s=r.hits.filter(h=>h.n),big=m.slice().sort((x,y)=>y.v-x.v)[0];
 if(big){if(m.length>1)o.push(`<div class="tts">最痛的一下（共 ${m.length} 下）</div>`);o.push(blHitTip(big,r));if(m.length>1)o.push(m.map((h,j)=>tpR(`第 ${j+1} 下`,blN(h.v)+(h.c?asi('crit'):''))).join(''))}
 s.forEach(h=>o.push(`<div class="tts">追加 · ${h.n}</div>`+blHitTip(h,r)));
 if(r.x)o.push(tpR(fxIc('chain')+(r.tx?r.tx.map(x=>x[0].replace(/[ \d,]+$/,'')).join('、'):'附带'),blN(r.x)));
 if(r.miss)o.push(tpP('没打中'));if(r.say)o.push(tpP(r.say));
 if(r.ring&&!r.miss)o.push(tpR(ori('ring')+'这时接着的环',r.ring.map(([e,k])=>elDot(e)).join('')));
 if(r.up)r.up.forEach(([k,d,v])=>{const q=k.slice(1);o.push(tpR(fxIc(BLSI[q]||q)+BLS[q],BLNOL.has(q)?'挂上':q==='sh'?`+${blN(d)}，共 ${blN(v)}`:`+${n2(d)}，共 ${n2(v)}`))});
 if(r.ls>.5)o.push(tpR(asi('steal')+'吸血','+'+blN(r.ls)));if(r.heal>.5)o.push(tpR(asi('hp')+'回气血','+'+blN(r.heal)));if(r.rf>.5)o.push(tpR(asi('red')+'被它反震','-'+blN(r.rf),'bad'));
 if(r.cost>0)o.push(tpR(asi(r.wu?'zy':'mp')+(r.wu?'耗战意':'耗灵力'),n2(r.cost)));
 if(r.ch!=null)o.push(tpR(asi(r.wu?'hitwu':'hitfa')+'命中率',pct(r.ch)));
 if(!r.aux)o.push(tpR(asi('mobDmg')+'它的气血还剩',pct(r.fh)));
 return T+o.join('')};
{const r0=render,f0=fast;render=()=>{r0();blSync()};fast=()=>{f0();blSync()}}
