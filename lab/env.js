/* 平衡实验室：在 Web Worker 里跑整套游戏脚本。没有页面，凡是碰 document 的都接到一个什么都不做的替身上。
   存储也是假的：读不到、写不进，所以碰不到任何存档。 */
const NIL=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k===Symbol.iterator?function*(){}:k==='length'||k==='size'?0:k==='then'?undefined:k==='forEach'?()=>{}:NIL,set:()=>true,apply:()=>NIL,construct:()=>NIL,has:()=>true});
self.window=self;self.document=NIL;self.localStorage={getItem:k=>k==='wendao-mode'?'test':null,setItem(){},removeItem(){}};
self.innerWidth=1280;self.innerHeight=800;self.scrollY=0;self.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
for(const k of ['Element','HTMLElement','SVGElement','MutationObserver','ResizeObserver','IntersectionObserver','Image','Audio'])if(!self[k])self[k]=NIL;
self.requestAnimationFrame=()=>0;self.getComputedStyle=()=>NIL;self.alert=self.scrollTo=()=>{};
const LAB_SI=self.setInterval;self.setInterval=()=>0;
/* 开局随机的命格、资质固定下来，几个 Worker 才一样 */
{let a=7;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* 游戏里写死成 const 的单个数改不动，装进来之前把这几个换成 let（只换实验室这一份）。worker.js 和 play.html 都用 */
const LABLET=/^const (L9)=/gm;
