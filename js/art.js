/* 图标与妖兽立绘 */
function icon(ic,c){
c=c||'#7fd0b8';
const s={
herb:`<path d="M16 29V13" stroke="#3f8a63" stroke-width="2"/><path d="M16 23c-6 0-9-4-9-8 5 0 9 3 9 8zM16 19c6 0 9-4 9-8-5 0-9 3-9 8z" fill="#5fae6a"/><circle cx="16" cy="9" r="5.5" fill="${c}"/><circle cx="14.5" cy="7.5" r="1.8" fill="#fff9"/>`,
seed:`<ellipse cx="16" cy="20" rx="7" ry="9" fill="#a8743f"/><path d="M16 11c0-5 4-7 8-7-1 4-4 7-8 7z" fill="${c}"/><path d="M13 18q3 3 6 0" stroke="#0003" stroke-width="1.5" fill="none"/>`,
grain:`<path d="M16 29V8" stroke="#c9a24a" stroke-width="2"/>${[0,1,2,3].map(i=>`<ellipse cx="${13}" cy="${10+i*5}" rx="3" ry="2" fill="${c}" transform="rotate(-30 13 ${10+i*5})"/><ellipse cx="${19}" cy="${12+i*5}" rx="3" ry="2" fill="${c}" transform="rotate(30 19 ${12+i*5})"/>`).join('')}`,
log:`<rect x="3" y="11" width="24" height="11" rx="5.5" fill="${c}"/><ellipse cx="26" cy="16.5" rx="3.5" ry="5.5" fill="#f1e2b0"/><ellipse cx="26" cy="16.5" rx="1.5" ry="2.5" fill="${c}"/><path d="M10 11v11M17 11v11" stroke="#0003" stroke-width="1.5"/>`,
ore:`<path d="M4 23l3-11 9-6 9 4 4 11-7 5H10z" fill="#6c7470"/><path d="M4 23l3-11 9-6" stroke="#fff4" stroke-width="1.5" fill="none"/><circle cx="12" cy="16" r="2.6" fill="${c}"/><circle cx="19" cy="12.5" r="2" fill="${c}"/><circle cx="20" cy="21" r="2.8" fill="${c}"/>`,
ingot:`<path d="M4 22l4-9h16l4 9z" fill="${c}"/><path d="M8 13h16l-3-5H11z" fill="${c}" opacity=".7"/><path d="M4 22h24" stroke="#0004" stroke-width="1.5"/><path d="M11 10h6" stroke="#fff8" stroke-width="1.5"/>`,
pill:`<circle cx="16" cy="16" r="14" fill="${c}" opacity=".18"/><circle cx="16" cy="16" r="9" fill="${c}"/><circle cx="16" cy="16" r="9" fill="none" stroke="#0002" stroke-width="1.5"/><circle cx="12.8" cy="12.5" r="2.6" fill="#fffa"/>`,
core:`<circle cx="16" cy="16" r="13" fill="none" stroke="${c}" stroke-width="1.5" opacity=".5"/><circle cx="16" cy="16" r="9.5" fill="${c}"/><path d="M16 8c4 4 4 12 0 16" stroke="#fff7" stroke-width="2" fill="none"/>`,
bone:`<path d="M9 23l14-14" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="7" cy="21" r="3.5" fill="${c}"/><circle cx="11" cy="25" r="3.5" fill="${c}"/><circle cx="21" cy="7" r="3.5" fill="${c}"/><circle cx="25" cy="11" r="3.5" fill="${c}"/>`,
blood:`<path d="M16 4c5 8 9 12 9 17a9 9 0 0 1-18 0c0-5 4-9 9-17z" fill="${c}"/><path d="M12 20a4 4 0 0 0 4 4" stroke="#fff7" stroke-width="2" fill="none"/>`,
skin:`<path d="M6 8l6 2 4-4 4 4 6-2-2 8 3 8-7-2-4 6-4-6-7 2 3-8z" fill="${c}"/><path d="M11 14l10 4M12 19l8-6" stroke="#0002" stroke-width="1.4"/>`,
soul:`<path d="M16 4c6 0 10 5 10 11 0 7-6 9-6 13-2-3-4-3-6-1-1-3-4-3-6 0 0-5-4-6-4-12C4 9 10 4 16 4z" fill="${c}" opacity=".85"/><circle cx="12.5" cy="14" r="2" fill="#0e2b2c"/><circle cx="19.5" cy="14" r="2" fill="#0e2b2c"/>`,
meat:`<path d="M8 22c-4-8 2-16 10-16s12 8 8 14-12 8-18 2z" fill="${c}"/><path d="M8 22l-4 4" stroke="#efe6d2" stroke-width="4" stroke-linecap="round"/><path d="M13 12q5-2 9 2" stroke="#fff6" stroke-width="2" fill="none"/>`,
sword:`<path d="M27 3l2 2-17 17-2-2z" fill="${c}"/><path d="M27 3l2 2" stroke="#fff" stroke-width="1.2"/><path d="M8 18l6 6" stroke="#6a4a2a" stroke-width="2.5"/><path d="M11 21l-5 5" stroke="#3a2a1a" stroke-width="3" stroke-linecap="round"/><path d="M6 26c-2 1-3 3-2 5" stroke="#e2483a" stroke-width="1.8" fill="none"/>`,
robe:`<path d="M10 4h12l3 6 4 18H3l4-18z" fill="${c}"/><path d="M10 4l6 10 6-10" fill="#0002"/><path d="M5 19h22" stroke="#f2b632" stroke-width="2"/>`,
gem:`<path d="M16 4l9 9-9 15-9-15z" fill="${c}"/><path d="M7 13h18M16 4l-4 9 4 15 4-15z" stroke="#fff6" stroke-width="1" fill="none"/>`,
compass:`<circle cx="16" cy="16" r="12" fill="#2a3a38" stroke="${c}" stroke-width="2.5"/><circle cx="16" cy="16" r="7" fill="none" stroke="${c}" stroke-width="1" opacity=".6"/><path d="M16 6l3 10-3 10-3-10z" fill="${c}"/><circle cx="16" cy="16" r="2" fill="#fff"/>`,
seal:`<rect x="7" y="14" width="18" height="14" rx="2" fill="${c}"/><path d="M11 14V9q5-6 10 0v5" fill="${c}" opacity=".8"/><path d="M11 19h10M11 23h10M16 17v9" stroke="#0006" stroke-width="1.5"/>`,
hoe:`<path d="M6 28L22 8" stroke="#8a5a32" stroke-width="3" stroke-linecap="round"/><path d="M19 5l9 3-2 7-9-5z" fill="${c}"/>`,
axe:`<path d="M8 28L22 8" stroke="#8a5a32" stroke-width="3" stroke-linecap="round"/><path d="M17 5c7-3 12 2 11 10l-9-3z" fill="${c}"/>`,
pick:`<path d="M10 28L21 10" stroke="#8a5a32" stroke-width="3" stroke-linecap="round"/><path d="M6 11q12-9 23 1l-4 1q-7-6-15 0z" fill="${c}"/>`,
stone:`<path d="M16 3l8 8-8 18-8-18z" fill="#7fe0c0"/><path d="M8 11h16M16 3v26" stroke="#fff8"/>`,
lotus:`<path d="M16 26c-4-4-4-11 0-17 4 6 4 13 0 17z" fill="${c}"/><path d="M16 26c-6-1-10-6-10-12 5 2 9 6 10 12zM16 26c6-1 10-6 10-12-5 2-9 6-10 12z" fill="${c}" opacity=".7"/><path d="M5 27h22" stroke="#2f8f7a" stroke-width="2"/>`,
body:`<circle cx="16" cy="6" r="4" fill="#f1c9a5"/><path d="M8 12q8-4 16 0l-2 9h-3l-1 8h-4l-1-8h-3z" fill="${c}"/><path d="M3 15q4-6 7-1M29 15q-4-6-7-1" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
flame:`<path d="M16 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 3 4 0-4 0-7 2-10z" fill="${c}"/><path d="M16 15c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 2-4 4-8z" fill="#ffe07a"/>`,
eye:`<path d="M3 16q13-12 26 0-13 12-26 0z" fill="none" stroke="${c}" stroke-width="2.5"/><circle cx="16" cy="16" r="5" fill="${c}"/><circle cx="16" cy="16" r="2" fill="#0e2b2c"/><path d="M16 3v4M16 25v4" stroke="${c}" stroke-width="2"/>`,
field:`<path d="M2 26h28" stroke="#7a5232" stroke-width="3"/>${[6,13,20,27].map(x=>`<path d="M${x} 25V15" stroke="#3f8a63" stroke-width="2"/><circle cx="${x}" cy="13" r="3" fill="${c}"/>`).join('')}`,
fu:`<path d="M9 3h14v26H9z" fill="#f2d36b"/><path d="M9 3h14v26H9z" fill="none" stroke="#0002"/><path d="M16 6v20M12 9h8M12 14q4 3 8 0M12 20l8 3" stroke="${c}" stroke-width="1.8" fill="none"/>`,
paper:`<path d="M8 4h16v24H8z" fill="#f4ecd8"/><path d="M8 4h16v24H8z" fill="none" stroke="#0002"/><path d="M11 9h10M11 13h10M11 17h7" stroke="${c}" stroke-width="1.2"/>`,
ding:`<path d="M6 12h20l-2 11H8z" fill="${c}"/><path d="M6 12h20" stroke="#0004" stroke-width="1.5"/><path d="M9 12V7M23 12V7" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/><path d="M10 23l-2 6M22 23l2 6M16 23v6" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/><path d="M11 17h10" stroke="#0003" stroke-width="1.5"/><path d="M13 9q3-6 6 0" fill="none" stroke="#ff8a3a" stroke-width="1.5"/>`,
furnace:`<path d="M9 6h14l3 20H6z" fill="${c}"/><path d="M9 6h14" stroke="#0004" stroke-width="2"/><path d="M12 26v-6q4-5 8 0v6z" fill="#2a1a12"/><path d="M14 25q2-6 4 0z" fill="#ffd36b"/><path d="M5 26h22" stroke="#0005" stroke-width="2.5"/>`,
hoe:`<path d="M8 28L22 8" stroke="#9a6a3a" stroke-width="3" stroke-linecap="round"/><path d="M18 5l9 3-3 8z" fill="${c}"/><path d="M18 5l9 3-3 8z" fill="none" stroke="#0003"/>`,
pick:`<path d="M9 28L21 11" stroke="#9a6a3a" stroke-width="3" stroke-linecap="round"/><path d="M8 9q10-8 20 2-9-4-20-2z" fill="${c}"/><path d="M8 9q10-8 20 2" fill="none" stroke="#0003"/>`,
axe:`<path d="M10 28L22 6" stroke="#9a6a3a" stroke-width="3" stroke-linecap="round"/><path d="M17 9q8-4 11 3-3 6-9 4z" fill="${c}"/><path d="M17 9q8-4 11 3-3 6-9 4z" fill="none" stroke="#0003"/>`,
brush:`<path d="M24 4L12 20" stroke="#7a4a2a" stroke-width="3.5" stroke-linecap="round"/><path d="M12 20l-3 2-3 7 7-3 2-3z" fill="${c}"/><circle cx="24.5" cy="3.8" r="1.6" fill="#f2d36b"/>`,
hetu:`<rect x="4" y="5" width="24" height="22" rx="2" fill="#f4ecd8"/><path d="M4 5h24M4 27h24" stroke="${c}" stroke-width="2.5"/>${[[10,11,1],[16,11,0],[22,11,1],[10,16,0],[16,16,1],[22,16,0],[10,21,1],[16,21,0],[22,21,1]].map(([x,y,w])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${w?'#222':'#fff'}" stroke="#222" stroke-width=".8"/>`).join('')}`,
beastbook:`<path d="M5 6q6-2 11 1 5-3 11-1v21q-6-2-11 1-5-3-11-1z" fill="#efe3c4"/><path d="M16 7v21" stroke="#0003"/><ellipse cx="22" cy="19" rx="3" ry="2.5" fill="${c}"/><circle cx="19.5" cy="15" r="1.2" fill="${c}"/><circle cx="22" cy="14" r="1.2" fill="${c}"/><circle cx="24.5" cy="15" r="1.2" fill="${c}"/><path d="M8 12h5M8 16h5M8 20h5" stroke="#0004"/>`,
pan:`<path d="M16 3l9 4 4 9-4 9-9 4-9-4-4-9 4-9z" fill="#34364a"/><circle cx="16" cy="16" r="8" fill="none" stroke="${c}" stroke-width="2"/><path d="M16 8v16M8 16h16" stroke="${c}" stroke-width="1.2"/><circle cx="16" cy="16" r="2.4" fill="${c}"/>`,
puppet:`<rect x="11" y="3" width="10" height="9" rx="2" fill="${c}"/><rect x="9" y="13" width="14" height="10" rx="2" fill="${c}"/><path d="M9 15l-5 6M23 15l5 6M12 23l-2 7M20 23l2 7" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="7" r="1.3" fill="#0e2b2c"/><circle cx="18" cy="7" r="1.3" fill="#0e2b2c"/><path d="M16 1v2" stroke="#f2b632" stroke-width="2"/>`,
paw:`<ellipse cx="16" cy="21" rx="7" ry="6" fill="${c}"/><circle cx="8" cy="13" r="3" fill="${c}"/><circle cx="13" cy="8" r="3" fill="${c}"/><circle cx="19" cy="8" r="3" fill="${c}"/><circle cx="24" cy="13" r="3" fill="${c}"/>`,
house:`<path d="M2 14Q16 2 30 14" stroke="${c}" stroke-width="3" fill="none"/><path d="M7 14h18v14H7z" fill="${c}" opacity=".85"/><rect x="13" y="19" width="6" height="9" fill="#0005"/><path d="M4 14h24" stroke="#f2b632" stroke-width="1.5"/>`,
flag:`<path d="M7 3v26" stroke="#7a5a3a" stroke-width="2.5"/><path d="M9 5h18l-4 6 4 6H9z" fill="${c}"/><circle cx="16" cy="11" r="2.5" fill="#f2b632"/>`,
book:`<path d="M4 6h11v21H4zM17 6h11v21H17z" fill="${c}"/><path d="M15 6v21h2V6" fill="#0004"/><path d="M7 11h5M20 11h5M7 15h5" stroke="#fff8" stroke-width="1.5"/>`,
fruit:`<circle cx="16" cy="18" r="10" fill="${c}"/><path d="M16 8c0-3 2-5 5-5" stroke="#3f8a63" stroke-width="2" fill="none"/><path d="M16 8c-3-3-7-2-8 1 3 1 6 1 8-1z" fill="#5fae6a"/><circle cx="12" cy="15" r="2.5" fill="#fff7"/>`,
wheel:`<circle cx="16" cy="16" r="12" fill="none" stroke="${c}" stroke-width="2.5"/><path d="M16 4v24M4 16h24M7.5 7.5l17 17M24.5 7.5l-17 17" stroke="${c}" stroke-width="1.5"/><circle cx="16" cy="16" r="4" fill="${c}"/>`,
codex:`<rect x="6" y="4" width="20" height="24" rx="2" fill="${c}"/><rect x="10" y="8" width="12" height="8" fill="#0003"/><path d="M10 20h12M10 24h8" stroke="#fff8" stroke-width="1.5"/>`,
portal:`<ellipse cx="16" cy="17" rx="10" ry="13" fill="${c}"/><ellipse cx="16" cy="17" rx="6" ry="9" fill="#0e2b2c"/><path d="M12 13q4-4 8 0M11 19q5 5 10 0" stroke="${c}" stroke-width="1.5" fill="none"/>`,
tea:`<path d="M6 12h18v6a9 9 0 0 1-18 0z" fill="#e9e4d8"/><path d="M24 14h2a3 3 0 0 1 0 6h-3" stroke="#e9e4d8" stroke-width="2" fill="none"/><ellipse cx="15" cy="12" rx="9" ry="2" fill="${c}"/>`,
egg:`<ellipse cx="16" cy="17" rx="9" ry="12" fill="${c}"/><path d="M8 15l4 3 4-4 4 4 4-3" stroke="#2f8f7a" stroke-width="1.8" fill="none"/>`,
map:`<path d="M4 7l8-3 8 3 8-3v21l-8 3-8-3-8 3z" fill="${c}"/><path d="M12 4v21M20 7v21" stroke="#0003"/><path d="M7 18q5-6 10 0t8-2" stroke="#e2483a" stroke-width="1.5" fill="none" stroke-dasharray="2 2"/>`,
gear:`<path d="M10 4h12l3 6 4 18H3l4-18z" fill="#5c6470"/><path d="M21 2l3 3-9 11-3-3z" fill="${c}"/>`,
cross:`<path d="M5 5l17 17M27 5L10 22" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><path d="M8 25l5-5M24 25l-5-5" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/>`,
bag:`<path d="M9 12c-4 6-4 15 7 15s11-9 7-15z" fill="${c}"/><path d="M10 12h12M12 12l-2-6h12l-2 6" stroke="${c}" stroke-width="2" fill="none"/><circle cx="16" cy="19" r="3" fill="#f2b632"/>`,
slip:`<rect x="9" y="4" width="14" height="24" rx="2" fill="${c}"/><path d="M12 9h8M12 13h8M12 17h8M12 21h5" stroke="#0003" stroke-width="1.5"/>`,
coin:`<circle cx="16" cy="16" r="11" fill="#f2b632"/><circle cx="16" cy="16" r="7.5" fill="none" stroke="#b07b10" stroke-width="1.6"/>`
};
return `<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">${s[ic]||s.gem}</svg>`;
}
/* 妖兽：形状 + 配色 */
function sprBody(m){
const a=m.col||['#888','#ccc','#ff3a3a'],[c1,c2,c3]=a;
const S={
ape:`<circle cx="12" cy="30" r="6" fill="${c1}"/><circle cx="52" cy="30" r="6" fill="${c1}"/><circle cx="32" cy="34" r="20" fill="${c1}"/><ellipse cx="32" cy="39" rx="13" ry="14" fill="${c2}"/><path d="M22 30h7M35 30h7" stroke="#2a1a12" stroke-width="3"/><circle cx="26" cy="34" r="2.5" fill="#fff"/><circle cx="38" cy="34" r="2.5" fill="#fff"/><path d="M28 40h8l-4 5z" fill="${c3}"/><path d="M25 48q7 5 14 0" stroke="#2a1a12" stroke-width="2" fill="none"/><path d="M27 48l1 4M37 48l-1 4" stroke="#fff" stroke-width="2"/>`,
fox:`<path d="M44 52c14-4 17-22 8-32 0 8-4 11-8 11 4-7 2-15-4-19 2 11-4 17-6 23z" fill="${c2}"/><path d="M12 8l10 16h20L52 8l-2 22-18 26-18-26z" fill="${c1}"/><path d="M16 32l16 24 16-24-16 6z" fill="#fff3e6"/><circle cx="32" cy="52" r="2.5" fill="#1a1a1a"/><path d="M21 30l8 3-8 1zM43 30l-8 3 8 1z" fill="${c3}"/>`,
wolf:`<path d="M14 8l9 15h18l9-15 2 23-8 15-12 12-12-12-8-15z" fill="${c1}"/><path d="M17 13l5 9M47 13l-5 9" stroke="#0004" stroke-width="2"/><path d="M24 42l8 15 8-15z" fill="${c2}"/><circle cx="32" cy="50" r="3" fill="#111"/><path d="M21 33l8 2-8 3z" fill="${c3}"/><path d="M43 33l-8 2 8 3z" fill="${c3}"/>`,
skull:`<path d="M14 30c0-14 8-22 18-22s18 8 18 22c0 6-3 9-6 11v10H20V41c-3-2-6-5-6-11z" fill="${c1}"/><ellipse cx="25" cy="31" rx="5" ry="6" fill="#1d1622"/><ellipse cx="39" cy="31" rx="5" ry="6" fill="#1d1622"/><circle cx="25" cy="32" r="1.8" fill="${c3}"/><circle cx="39" cy="32" r="1.8" fill="${c3}"/><path d="M32 37l-3 5h6z" fill="#1d1622"/><path d="M24 51v-6M29 51v-6M35 51v-6M40 51v-6" stroke="#1d1622" stroke-width="1.5"/>`,
jiao:`<path d="M20 44c-10 2-16 0-18-4M44 44c10 2 16 0 18-4" stroke="${c2}" stroke-width="1.5" fill="none"/><path d="M20 16l-8-12 13 9zM44 16l8-12-13 9z" fill="${c2}"/><path d="M12 28c0-10 9-16 20-16s20 6 20 16l-4 18-16 13-16-13z" fill="${c1}"/><path d="M22 44h20L32 57z" fill="#0004"/><path d="M19 27l9 3-9 3zM45 27l-9 3 9 3z" fill="${c3}"/>`,
snake:`<path d="M10 56c0-12 30-6 30-18S14 30 18 18s26-6 26 2" stroke="${c1}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="44" cy="18" r="10" fill="${c1}"/><circle cx="47" cy="15" r="2.2" fill="${c3}"/><path d="M53 20l7 2-7 1" stroke="#e2483a" stroke-width="2" fill="none"/><path d="M14 52q8-4 14 0" stroke="${c2}" stroke-width="2" fill="none"/>`,
wisp:`<path d="M32 6c12 0 20 10 20 22 0 14-12 16-12 28-4-6-8-6-12-2-2-6-8-6-12 0 0-10-8-12-8-24C8 16 20 6 32 6z" fill="${c1}" opacity=".9"/><path d="M32 14c6 0 10 6 10 12" stroke="${c2}" stroke-width="3" fill="none"/><circle cx="25" cy="28" r="4" fill="${c3}"/><circle cx="39" cy="28" r="4" fill="${c3}"/>`,
lizard:`<ellipse cx="32" cy="38" rx="22" ry="14" fill="${c1}"/><path d="M14 30l-6-10 12 6zM50 30l6-10-12 6z" fill="${c2}"/><ellipse cx="32" cy="26" rx="14" ry="11" fill="${c1}"/><circle cx="25" cy="24" r="3" fill="${c3}"/><circle cx="39" cy="24" r="3" fill="${c3}"/><path d="M24 34h16" stroke="#0005" stroke-width="2"/><path d="M14 46l20 2 16-4" stroke="${c2}" stroke-width="3" fill="none" stroke-dasharray="4 4"/>`,
bird:`<path d="M4 30l22-6-6 14zM60 30l-22-6 6 14z" fill="${c2}"/><ellipse cx="32" cy="34" rx="12" ry="16" fill="${c1}"/><circle cx="32" cy="20" r="9" fill="${c1}"/><path d="M32 22l-4 6h8z" fill="#f2b632"/><circle cx="28" cy="18" r="2" fill="${c3}"/><circle cx="36" cy="18" r="2" fill="${c3}"/><path d="M26 50l-4 10M38 50l4 10" stroke="${c2}" stroke-width="3"/>`,
dragon:`<path d="M16 22L4 26l10 4M48 22l12 4-10 4" fill="${c2}"/><path d="M19 16l-6-11 12 8zM45 16l6-11-12 8z" fill="#f2b632"/><path d="M12 28c0-10 9-16 20-16s20 6 20 16l-4 18-16 13-16-13z" fill="${c1}"/><path d="M22 44h20L32 57z" fill="#0004"/><path d="M19 27l9 3-9 3zM45 27l-9 3 9 3z" fill="${c3}"/>`,
turtle:`<ellipse cx="32" cy="38" rx="24" ry="16" fill="${c1}"/><path d="M18 34l14-10 14 10-14 10z" fill="${c2}"/><circle cx="54" cy="26" r="8" fill="${c2}"/><circle cx="56" cy="24" r="2" fill="${c3}"/><path d="M14 50l-4 6M50 50l4 6" stroke="${c2}" stroke-width="5" stroke-linecap="round"/>`,
demon:`<path d="M14 12l8 12M50 12l-8 12" stroke="${c2}" stroke-width="5" stroke-linecap="round"/><path d="M14 28c0-10 8-14 18-14s18 4 18 14v14c0 8-8 14-18 14s-18-6-18-14z" fill="${c1}"/><path d="M20 30l9 4-9 2zM44 30l-9 4 9 2z" fill="${c3}"/><path d="M24 46q8 6 16 0" stroke="${c3}" stroke-width="2.5" fill="none"/><path d="M27 46v4M37 46v4" stroke="#fff" stroke-width="2"/>`,
star:`<path d="M32 4l7 18 19 1-15 12 6 19-17-11-17 11 6-19L6 23l19-1z" fill="${c1}"/><circle cx="26" cy="28" r="3" fill="${c3}"/><circle cx="38" cy="28" r="3" fill="${c3}"/><path d="M28 38q4 3 8 0" stroke="#0006" stroke-width="2" fill="none"/>`,
crow:`<path d="M2 24q16-10 26 6M62 24q-16-10-26 6" stroke="${c2}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="32" cy="32" r="14" fill="${c1}"/><path d="M32 34l-6 8h12z" fill="${c2}"/><circle cx="27" cy="28" r="2.5" fill="${c3}"/><circle cx="37" cy="28" r="2.5" fill="${c3}"/><path d="M26 46l-2 12M32 46v12M38 46l2 12" stroke="${c2}" stroke-width="2.5"/><circle cx="32" cy="32" r="20" fill="none" stroke="#ffd23a" stroke-width="2" opacity=".6"/>`,
rival:`<path d="M18 62c0-16 6-24 14-24s14 8 14 24z" fill="${c1}"/><circle cx="32" cy="26" r="11" fill="#f1c9a5"/><path d="M21 27c0-13 22-13 22 0-4-6-18-6-22 0z" fill="#1d1d24"/><circle cx="32" cy="12" r="5" fill="#1d1d24"/><path d="M28 28h2M34 28h2" stroke="#222" stroke-width="2"/><path d="M48 20l-6 36" stroke="${c3}" stroke-width="3"/>`
};
return (S[m.sp]||S.ape)+(m.boss?`<path d="M22 1l3 7 7-6 7 6 3-7v10H22z" fill="#f2b632" stroke="#8a5a00" stroke-width="1"/>`:'');
}
/* 灵兽按阶位变样子：凡兽小而朴素，灵兽额生青玉，妖兽披蓝焰鬃，圣兽紫环双翼，神兽金冠金翼放光。
   都画在 64×64 里；配饰颜色按阶位，本体颜色逐阶向阶位色靠，认得出是哪种妖兽。box=1 时（卡片、列表）本体收小给配饰留位 */
const BTC=['#9fb0a8','#5fe0b8','#6fa8ff','#c07cff','#ffc93a'];
const cMix=(a,b,k)=>{const h=x=>{x=x.replace('#','');if(x.length<6)x=[...x.slice(0,3)].map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(x.substr(i,2),16))},A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const BWING=(c,d)=>`<path d="M20 40C10 40 2 32 0 16c6 5 9 5 11 4-3-4-4-8-3-13 5 9 12 12 15 21z" fill="${c}"/><path d="M19 38C12 36 6 30 4 22M20 34C14 28 11 20 10 14" stroke="${d}" stroke-width="1.5" fill="none"/>`;
const BMIR=x=>x+`<g transform="translate(64 0) scale(-1 1)">${x}</g>`;
/* 头顶位置：额饰和金冠戴在这里 */
const BHEAD={ape:[32,15],fox:[32,17],wolf:[32,22],skull:[32,8],jiao:[32,12],snake:[44,8],wisp:[32,7],lizard:[32,15],bird:[32,11],dragon:[32,12],turtle:[54,18],demon:[32,14],star:[32,8],crow:[32,18]};
function bstBody(sp,tier){const m=MONM[sp],t=clamp(tier|0,0,4),c=BTC[t],o=m.col||['#888888','#cccccc','#ff3a3a'];
 const col=t?[cMix(o[0],c,[0,.04,.08,.1,.14][t]),cMix(o[1],c,[0,.3,.4,.45,.6][t]),t>=3?'#ffffff':o[2]]:[cMix(o[0],'#6f6a62',.3),cMix(o[1],'#8a857a',.35),o[2]];
 const k=[.74,.86,.86,.84,.84][t],[hx,hy]=BHEAD[m.sp]||[32,12],top=t===4?`<g transform="translate(${hx-32} ${hy-13})"><path d="M20 1l5 7 7-9 7 9 5-7-2 15H22z" fill="#ffd23a" stroke="#8a5a00" stroke-width="1.2"/><circle cx="32" cy="10" r="2.6" fill="#e2483a"/></g>`:t?`<path d="M${hx} ${hy-5}l4 6-4 6-4-6z" fill="${c}" stroke="#fff" stroke-width="1"/>`:'',body=`<g transform="translate(32 ${t===4?60:59}) scale(${k}) translate(-32 -58)">${sprBody({...m,col,boss:t===4?0:m.boss})}${top}</g>`;
 const gnd=t?`<ellipse cx="32" cy="58" rx="${20+t*2.5}" ry="4.5" fill="${c}" opacity="${.18+t*.06}"/>`:'';
 if(!t)return body;
 if(t===1)return gnd+body+BMIR(`<path d="M8 56q-5-6 0-12 5 6 0 12z" fill="${c}" opacity=".85"/>`);
 if(t===2)return gnd+`<path d="M32 2l5 11 8-9 1 12 11-5-4 12 10 1-8 9 7 8-10 2 1 9H11l1-9-10-2 7-8-8-9 10-1-4-12 11 5 1-12 8 9z" fill="${c}" opacity=".5"/><path d="M32 9l4 9 7-6 1 10 9-2-4 10 7 4-7 6 2 9H13l2-9-7-6 7-4-4-10 9 2 1-10 7 6z" fill="#bfe0ff" opacity=".35"/>`+body+BMIR(`<path d="M10 58q-6-5-3-12 1 4 3 4 0-5 3-7 3 9-3 15z" fill="${c}"/>`);
 if(t===3)return gnd+`<circle cx="32" cy="28" r="25" fill="${c}" opacity=".16"/><circle cx="32" cy="28" r="25" fill="none" stroke="${c}" stroke-width="2"/><circle cx="32" cy="28" r="21" fill="none" stroke="#ecd6ff" stroke-width="1" stroke-dasharray="3 4"/>`+BMIR(BWING(c,'#f0dcff'))+body+BMIR(`<circle cx="9" cy="50" r="3" fill="${c}" stroke="#fff" stroke-width=".8"/>`);
 return gnd+`<g stroke="${c}" stroke-width="2.4" stroke-linecap="round">${[...Array(16)].map((_,i)=>{const a=i*Math.PI/8,r=i%2?29:32;return `<path d="M${(32+Math.cos(a)*24).toFixed(1)} ${(30+Math.sin(a)*24).toFixed(1)}L${(32+Math.cos(a)*r).toFixed(1)} ${(30+Math.sin(a)*r).toFixed(1)}"/>`}).join('')}</g><circle cx="32" cy="30" r="23" fill="${c}" opacity=".28"/><circle cx="32" cy="30" r="23" fill="none" stroke="#fff3c4" stroke-width="1.5"/>`
  +BMIR(`<g transform="translate(0 12)">${BWING('#e8872e','#ffd76a')}</g>`+BWING(c,'#fff6d8'))+body
  +BMIR(`<circle cx="7" cy="52" r="3.4" fill="#fff3c4" stroke="${c}" stroke-width="1.5"/><path d="M14 58q3-5 0-9 6 3 5 9z" fill="#ff9a3a"/>`)}
const bSprite=(sp,t)=>`<svg viewBox="0 0 64 64" aria-hidden="true">${bstBody(sp,t)}</svg>`;
/* 场景里不受方框限制：越高阶个头越大，以脚下为准放大 */
const bScene=b=>{const k=[1.15,1.15,1.3,1.5,1.7][b.tier]||1;return `<g transform="translate(32 60) scale(${k}) translate(-32 -60)">${bstBody(b.sp,b.tier)}</g>`};
const sprite=m=>`<svg viewBox="0 0 64 64" aria-hidden="true">${sprBody(m)}</svg>`;

/* 招式图标：按动画类型 + 五行配色 */
const MVG={
ball:c=>`<circle cx="18" cy="15" r="7" fill="${c}"/><path d="M12 18q-6 2-8 8 6-1 9-5" fill="${c}" opacity=".6"/><circle cx="20" cy="13" r="2.5" fill="#fff8"/>`,
breath:c=>`<path d="M5 16q8-10 22-9-6 5-6 9t6 9q-14 1-22-9z" fill="${c}"/><path d="M9 16q7-4 13-4" stroke="#fff8" stroke-width="1.5" fill="none"/>`,
shard:c=>`<path d="M8 26l4-14 3 14zM15 24l5-18 4 18zM23 26l3-10 3 10z" fill="${c}"/><path d="M20 8l1 8" stroke="#fff9" stroke-width="1"/>`,
rain:c=>[6,13,20,26].map((x,i)=>`<path d="M${x} ${4+i*3}l2 7-2 3-2-3z" fill="${c}"/>`).join('')+`<path d="M4 27h24" stroke="${c}" stroke-width="2" opacity=".5"/>`,
vine:c=>`<path d="M6 28q2-10 10-12t10-12" stroke="${c}" stroke-width="3" fill="none"/><path d="M12 18q-6-2-6-7 5 0 6 7zM20 12q6 0 7-5-6 0-7 5z" fill="${c}"/>`,
rock:c=>`<path d="M5 24l4-10 8-5 8 4 3 11z" fill="${c}"/><path d="M9 14l6 4 10-5M15 18v6" stroke="#0005" stroke-width="1.5" fill="none"/>`,
sword:c=>`<path d="M16 3l3 4v14h-6V7z" fill="${c}"/><path d="M10 21h12v2H10zM15 23h2v6h-2z" fill="${c}" opacity=".8"/><path d="M16 5v15" stroke="#fff9" stroke-width="1"/>`,
thread:c=>`<path d="M4 8l6 6-4 4 8 6 4-6 8 6" stroke="${c}" stroke-width="2.5" fill="none"/><circle cx="26" cy="24" r="2.5" fill="${c}"/>`,
bolt:c=>`<path d="M18 3L8 18h7l-3 11 12-16h-7l4-10z" fill="${c}"/>`,
bolt5:c=>`<path d="M16 3l3.6 8.4 9 .8-6.9 6 2.1 8.8L16 22.3 8.2 27l2.1-8.8-6.9-6 9-.8z" fill="${c}"/><circle cx="16" cy="16" r="3" fill="#fff"/>`,
soul:c=>`<path d="M10 26q-4-8 0-14t12-2 2 10-6 6-4-4-4 4z" fill="${c}" opacity=".85"/><circle cx="13" cy="15" r="1.6" fill="#10181a"/><circle cx="19" cy="15" r="1.6" fill="#10181a"/>`,
blood:c=>`<path d="M16 4q9 11 9 16a9 9 0 0 1-18 0q0-5 9-16z" fill="${c}"/><path d="M12 20a4 4 0 0 0 4 4" stroke="#fff8" stroke-width="1.5" fill="none"/>`,
circle:c=>`<circle cx="16" cy="16" r="11" stroke="${c}" stroke-width="2.5" fill="none"/><circle cx="16" cy="16" r="6" stroke="${c}" stroke-width="1.5" fill="none" stroke-dasharray="2 2"/><circle cx="16" cy="16" r="2" fill="${c}"/>`,
ring:c=>`<circle cx="16" cy="16" r="10" stroke="${c}" stroke-width="4" fill="none"/>`,
palm:c=>`<path d="M10 28V14l2-8 2 8 1-10 2 10 1-8 2 9 1-5 2 6-1 12z" fill="${c}"/>`,
fist:c=>`<rect x="7" y="9" width="17" height="15" rx="5" fill="${c}"/><path d="M11 9v6M15 9v6M19 9v6" stroke="#0005" stroke-width="1.5"/><path d="M3 15h4M2 19h5" stroke="${c}" stroke-width="2" opacity=".6"/>`,
slash:c=>`<path d="M5 26Q8 8 27 5q-14 7-17 21z" fill="${c}"/><path d="M8 24Q12 11 24 7" stroke="#fff8" stroke-width="1" fill="none"/>`,
kick:c=>`<path d="M8 4h6l2 14 10 4v5H9z" fill="${c}"/><path d="M27 12q2 6-2 10" stroke="${c}" stroke-width="2" fill="none" opacity=".6"/>`,
step:c=>`<ellipse cx="11" cy="22" rx="4" ry="6" fill="${c}"/><ellipse cx="21" cy="11" rx="4" ry="6" fill="${c}" opacity=".6"/><path d="M4 8h6M2 13h5" stroke="${c}" stroke-width="2" opacity=".5"/>`,
claw:c=>`<path d="M7 6q4 10 2 22M14 4q4 12 2 24M21 6q4 10 2 22" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`};
const WUC='#e8b06a';
function moveIcon(x){const t=x.ic||({qslash:'slash',heavy:'slash',fsword:'sword'})[x.fx]||(typeof SPLFX!=='undefined'&&SPLFX[x.id])||(x.k==='wu'?'fist':'ball');const c=x.k==='wu'?WUC:(ELC[x.el]||'#c890ff');return `<svg viewBox="0 0 32 32" class="mvi">${(MVG[t]||MVG.ball)(c)}</svg>`}
/* 功法图标：卷轴 + 首字，按主修/辅修/身法配色 */
const GFC={main:'#f2b632',aux:'#7fb8f0',move:'#7fcf7a'};
function gfIcon(g){const c=GFC[g.slot]||'#c890ff';return `<svg viewBox="0 0 32 32" class="mvi"><rect x="7" y="4" width="18" height="24" rx="2" fill="#f3ead2"/><rect x="5" y="3" width="22" height="4" rx="2" fill="${c}"/><rect x="5" y="25" width="22" height="4" rx="2" fill="${c}"/><text x="16" y="21" text-anchor="middle" font-size="12" fill="#2a1a10" font-family="Ma Shan Zheng,Noto Serif SC,serif">${g.n[0]}</text></svg>`}

/* 大道徽记：圆形法印底，中间画出每条道的标志物 */
function lawIcon(id,sz=40){const L=(typeof LAWM!=='undefined'&&LAWM[id])||{c:'#e8c56a'},c=L.c,g='lg'+id+sz;
const art={
jian:`<path d="M24 6l3 4v20h-6V10z" fill="#e8eef4" stroke="#fff" stroke-width=".6"/><path d="M24 7v22" stroke="#9fb0c0" stroke-width="1"/><rect x="16" y="29" width="16" height="3" rx="1.5" fill="${c}"/><rect x="22.5" y="32" width="3" height="7" fill="#7a5a3a"/><circle cx="24" cy="41" r="2.2" fill="${c}"/><path d="M14 12l4 3M34 12l-4 3M12 20l5 1M36 20l-5 1" stroke="${c}" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>`,
fa:`<circle cx="24" cy="24" r="8" fill="#bfe0ff"/><circle cx="24" cy="24" r="4.5" fill="#fff"/><ellipse cx="24" cy="24" rx="15" ry="6" fill="none" stroke="${c}" stroke-width="1.3" transform="rotate(-25 24 24)"/>${[['#f2d27a',0],['#7fd08a',72],['#6fb8ff',144],['#ff7a4a',216],['#c8a070',288]].map(([cc,a])=>{const r=a*Math.PI/180;return `<circle cx="${(24+14*Math.cos(r)).toFixed(1)}" cy="${(24+14*Math.sin(r)).toFixed(1)}" r="2.8" fill="${cc}"/>`}).join('')}`,
ti:`<circle cx="24" cy="25" r="17" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="2 3"/><rect x="14" y="17" width="20" height="17" rx="5" fill="#f0c890" stroke="#8a5a2a" stroke-width="1.1"/>${[16.5,21.5,26.5,31.5].map(x=>`<rect x="${x-2.6}" y="13.5" width="5.2" height="8" rx="2.6" fill="#f6d4a0" stroke="#8a5a2a" stroke-width="1"/>`).join('')}<path d="M14 27c4 0 8 0 10 2s0 5-3 5h-4" fill="#f0c890" stroke="#8a5a2a" stroke-width="1.1"/><path d="M17 34v5h14v-5" fill="#d9a07a" stroke="#8a5a2a" stroke-width="1"/><path d="M11 16l3 2M37 16l-3 2M10 24h3M38 24h-3" stroke="#ffd36a" stroke-width="1.5" stroke-linecap="round"/>`,
dan:`<path d="M13 22h22l-2 12c-1 3-3 4-9 4s-8-1-9-4z" fill="#c8913a" stroke="#6a4a1a" stroke-width="1"/><rect x="11" y="19" width="26" height="4" rx="2" fill="#e0b050"/><path d="M16 37l-2 5M32 37l2 5M24 38v4" stroke="#6a4a1a" stroke-width="2" stroke-linecap="round"/><path d="M18 17c-2-3 2-4 0-8M24 16c-2-3 2-5 0-9M30 17c-2-3 2-4 0-8" stroke="#fff" stroke-width="1.5" fill="none" opacity=".75" stroke-linecap="round"/><circle cx="24" cy="29" r="3" fill="#ff7a3a"/>`,
qi:`<path d="M12 34h24l-3 4H15z" fill="#7d8796"/><rect x="16" y="30" width="16" height="5" rx="1" fill="#a9b4c4"/><rect x="21" y="35" width="6" height="6" fill="#5d6776"/><g transform="rotate(-35 26 18)"><rect x="18" y="12" width="14" height="7" rx="1.5" fill="#cfd7e0" stroke="#5d6776" stroke-width="1"/><rect x="24" y="19" width="3" height="13" fill="#8a5a3a"/></g><path d="M11 26l3-2M10 30l4 0M37 25l-3-2" stroke="#ffd36a" stroke-width="1.6" stroke-linecap="round"/>`,
zhen:`<circle cx="24" cy="26" r="15" fill="none" stroke="${c}" stroke-width="1.4"/><path d="M24 11l13 22.5H11z M24 41L11 18.5h26z" fill="none" stroke="${c}" stroke-width="1.1" opacity=".85"/><rect x="18.5" y="13" width="11" height="22" rx="1" fill="#f2e2a0" stroke="#a07a2a" stroke-width=".8"/><path d="M21 17h6M24 17v14M21 22l6 4M27 22l-6 4M21 31h6" stroke="#c0302a" stroke-width="1.3" stroke-linecap="round"/>`};
return `<svg class="lawic" width="${sz}" height="${sz}" viewBox="0 0 48 48"><defs><radialGradient id="${g}" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="#0c1418"/></radialGradient></defs><circle cx="24" cy="24" r="23" fill="url(#${g})" stroke="${c}" stroke-width="1.5"/>${art[id]||''}</svg>`}
