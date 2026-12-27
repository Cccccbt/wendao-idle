/* ===================== 就地更新（v0.117.0） =====================
   页面每完成一个动作就要刷新一次。以前是整块 innerHTML 重写：悬停浮层会闪、展开的说明会收起、动画会重来。
   setH(元素, 新HTML) 改成逐个节点对比，只动变了的字和属性，没变的节点原样留着。
   保留不动的：details 的展开、正在输入的框、自绘下拉（select 后面的 button.sel）、LIVEKIDS 里由 fast() 逐帧写内容的格子。 */
const LIVEKIDS=new Set(['pst','mst','dpsNow','dpsTot']);
const mKey=n=>n.nodeType!==1?'':n.id||n.dataset.aid||n.dataset.fight||n.dataset.go||n.dataset.sel||n.dataset.tipk||'';
const mSame=(a,b)=>a.nodeType===b.nodeType&&a.nodeName===b.nodeName&&mKey(a)===mKey(b);
const mPick=n=>n.nodeType===1&&n.classList.contains('sel')&&n.previousSibling&&n.previousSibling._sync;
function mAttrs(o,n){const tipd=o.hasAttribute('data-tip')&&!o.hasAttribute('title')&&n.hasAttribute('title')&&!n.hasAttribute('data-tip'),sel=o.nodeName==='SELECT'&&o._sync;
 for(const a of [...o.attributes]){const k=a.name;if(n.hasAttribute(k)||(k==='open'&&o.nodeName==='DETAILS')||(k==='data-tip'&&(tipd||n.querySelector(':scope>title')))||(k==='data-ui'&&sel))continue;o.removeAttribute(k)}
 for(const a of n.attributes){const k=a.name,v=a.value;if(k==='open'&&o.nodeName==='DETAILS')continue;if(tipd&&k==='title'){if(o.dataset.tip!==v)o.dataset.tip=v;continue}if(o.getAttribute(k)!==v)o.setAttribute(k,v)}
 if(sel)o.classList.add('selhid')}
function mNode(o,n){
 if(o.nodeType!==1){if(o.nodeValue!==n.nodeValue)o.nodeValue=n.nodeValue;return}
 if(o.isEqualNode(n)&&o.nodeName!=='SELECT'&&!/^(INPUT|TEXTAREA)$/.test(o.nodeName)&&!o.querySelector('select,input,textarea'))return;
 mAttrs(o,n);
 if(o.nodeName==='SELECT'){if(o.innerHTML!==n.innerHTML)o.innerHTML=n.innerHTML;if(o.selectedIndex!==n.selectedIndex)o.selectedIndex=n.selectedIndex;if(o._sync){const b=o.nextSibling;o._sync();if(b&&b.classList){b.disabled=o.disabled;const c='sel'+(o.dataset.cls?' '+o.dataset.cls:'');if(b.className!==c)b.className=c}}return}
 if(o.nodeName==='INPUT'){if(o!==document.activeElement){o.checked=n.checked;if(o.type!=='checkbox'&&o.type!=='radio'&&o.value!==n.value)o.value=n.value}return}
 if(o.nodeName==='TEXTAREA'){if(o!==document.activeElement&&o.value!==n.value)o.value=n.value;return}
 if(o.id&&LIVEKIDS.has(o.id)&&o.firstChild)return;
 mKids(o,n)}
function mKids(o,n){
 /* SVG 的 <title> 悬停过一次就挪进 data-tip 了，别再加回来 */
 const t=n.firstElementChild;if(t&&t.nodeName==='title'&&o.dataset&&o.dataset.tip&&!o.querySelector(':scope>title')){if(o.dataset.tip!==t.textContent)o.dataset.tip=t.textContent;t.remove()}
 let c=o.firstChild;const drop=x=>{const nx=x.nextSibling,pk=nx&&mPick(nx);if(pk)nx.remove();x.remove()};
 for(let x=n.firstChild;x;){const nx=x.nextSibling;while(c&&mPick(c))c=c.nextSibling;
  if(c&&mSame(c,x)){mNode(c,x);c=c.nextSibling}
  else{let f=null;if(c&&x.nodeType===1){let i=0;for(let y=c.nextSibling;y&&i<40;y=y.nextSibling,i++)if(!mPick(y)&&mSame(y,x)&&(mKey(x)||i<3)){f=y;break}}
   /* 往后找得到同一个：旧位置没 key 的多半是删掉的，有 key 的可能只是换了位置，都把找到的挪上来 */
   if(f){const pk=f.nextSibling&&mPick(f.nextSibling)?f.nextSibling:null;o.insertBefore(f,c);if(pk)o.insertBefore(pk,c);mNode(f,x)}
   else o.insertBefore(x,c)}
  x=nx}
 while(c){if(mPick(c)){c=c.nextSibling;continue}const nx=c.nextSibling,after=nx&&mPick(nx)?nx.nextSibling:nx;drop(c);c=after}}
/* pre：对新内容先做一遍加工（页头说明折叠）；fresh：换了页，直接整块换 */
function setH(el,html,o={}){if(!el)return false;if(!o.force&&!o.fresh&&el.__h===html)return false;const was=el.__h;el.__h=html;
 if(o.fresh||(was===undefined&&!el.firstChild)){el.innerHTML=html;if(o.pre)o.pre(el);return true}
 const t=el.cloneNode(false);t.innerHTML=html;if(o.pre)o.pre(t);mKids(el,t);return true}
