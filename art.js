/* Hình vẽ của game. Cây lựu có 6 bước (0 = chưa gieo), thú có 4 bước (0 = trứng). */
const svg=(vb,s,c='')=>`<svg viewBox="${vb}" class="${c}" ${c==='sc'?'preserveAspectRatio="xMidYMax slice" ':''}aria-hidden="true">${s}</svg>`;
const fruit=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/12})"><path d="M-4 11L-6 19-1 15 0 20 2 15 7 19 4 11Z" fill="#a50f2c"/><circle r="12" fill="#d91e3f"/><path d="M4-11A12 12 0 0 1 4 11 14 14 0 0 0 4-11Z" fill="#a50f2c"/><ellipse cx="-4" cy="-4" rx="3" ry="4" fill="#ff8a8f"/></g>`;
const bloom=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9-2Q-12 8-5 10L0 6 5 10Q12 8 9-2L4 2 0-5-4 2Z" fill="#ff5a26"/><path d="M-4-8H4L6-1Q0 4-6-1Z" fill="#c9202e"/><circle cy="4" r="2.4" fill="#ffd84a"/></g>`;
function tree(n){
 const soil='<ellipse cx="80" cy="150" rx="56" ry="11" fill="#5a2f1c"/><ellipse cx="74" cy="147" rx="44" ry="7" fill="#7b4429"/>';
 const leaf=(x,y,r,s=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0Q10-14 0-30-10-14 0 0Z" fill="#3fae4d"/>`;
 const crown=(k)=>`<g transform="translate(80 ${k<1?86:70}) scale(${k})"><path d="M-54 14C-66-12-44-36-26-36-18-58 20-60 30-38 54-40 66-10 50 12 40 32 14 28 0 30-20 34-46 34-54 14Z" fill="#1f7a3c"/><path d="M-46 4C-52-16-36-30-20-28-10-48 16-48 22-32 38-32 44-14 34-2 14 12-30 18-46 4Z" fill="#35a04a"/><path d="M-32-10Q-24-26-8-24-2-38 12-34" fill="none" stroke="#8ed65d" stroke-width="6" stroke-linecap="round"/></g>`;
 const trunk=(w,h)=>`<path d="M${80-w} 148Q${80-w*.5} ${148-h*.6} ${80-w*.6} ${148-h}H${80+w*.6}Q${80+w*.5} ${148-h*.6} ${80+w} 148Z" fill="#8a5533"/><path d="M80 148Q${80+w*.3} ${148-h*.6} 80 ${148-h}H${80+w*.6}Q${80+w*.5} ${148-h*.6} ${80+w} 148Z" fill="#663b21"/>`;
 const s=[soil,
  soil+'<ellipse cx="80" cy="139" rx="7" ry="10" fill="#d91e3f"/><path d="M80 129a7 10 0 0 1 0 20 12 14 0 0 0 0-20Z" fill="#a50f2c"/>',
  soil+'<path d="M80 147Q78 126 80 112" stroke="#3fae4d" stroke-width="5" fill="none" stroke-linecap="round"/>'+leaf(80,118,-52)+leaf(80,116,50),
  soil+trunk(5,46)+crown(.62),
  soil+trunk(9,60)+crown(1)+bloom(48,56)+bloom(84,36)+bloom(112,66)+bloom(74,82,.9)+bloom(104,92,.7),
  soil+trunk(10,60)+crown(1.06)+fruit(46,66,12)+fruit(84,44,11)+fruit(114,74,13)+fruit(76,90,11)][n];
 return svg('0 0 160 164',s)}
const SKINS=[['#f0552b','#b8321a','#ffd34d'],['#ffc21f','#d18a00','#20262e'],['#2f7fe0','#1a4fa3','#bff0ff'],['#e8478f','#a62462','#ffe1ee']];
/* kind: salamander (trơn, có đốm) hoặc iguana (có gai lưng). act: động tác */
function pet(n,skin=0,kind='salamander',act=''){
 const [a,b,c]=SKINS[skin]||SKINS[0],ig=kind==='iguana';
 if(!n)return svg('0 0 240 180',`<ellipse cx="120" cy="162" rx="62" ry="10" fill="#0003"/><path d="M50 160Q60 140 120 142T190 160Q120 176 50 160Z" fill="#8a5533"/><path d="M120 44C156 44 168 104 160 130 152 158 88 158 80 130 72 104 84 44 120 44Z" fill="#fff"/><path d="M128 45C158 52 168 106 160 130 153 154 112 158 96 148 150 146 148 86 128 45Z" fill="#dfe6ea"/><circle cx="104" cy="92" r="9" fill="${a}"/><circle cx="136" cy="116" r="11" fill="${a}"/><circle cx="128" cy="76" r="6" fill="${b}"/><circle cx="100" cy="126" r="6" fill="${b}"/>`,'egg');
 const sl=act==='sleep',k=[0,.68,.85,1][n];
 const spike=ig?`<path d="M92 84L98 66 106 80 114 60 123 77 133 58 142 76 153 62 159 82 170 72 173 92 186 86 186 104Z" fill="${c}"/>`:'';
 const spots=ig?`<path d="M118 92v30M138 90v32M158 96v24" stroke="${b}" stroke-width="6" stroke-linecap="round"/>`:`<circle cx="112" cy="94" r="6" fill="${c}"/><circle cx="134" cy="88" r="8" fill="${c}"/><circle cx="158" cy="98" r="6" fill="${c}"/>${n>1?`<circle cx="180" cy="112" r="5" fill="${c}"/><circle cx="126" cy="108" r="4" fill="${c}"/>`:''}${n>2?`<circle cx="50" cy="62" r="5" fill="${c}"/><circle cx="200" cy="126" r="4" fill="${c}"/>`:''}`;
 const gill=!ig&&n===1?`<g stroke="#ff9fb4" stroke-width="7" stroke-linecap="round"><path d="M92 66l16-14M95 78l20-6M92 90l18 4"/></g>`:'';
 const eye=sl?`<path d="M48 78q9 8 18 0" stroke="#1b1420" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<circle cx="57" cy="74" r="13" fill="#fff"/><circle cx="54" cy="75" r="8" fill="#1b1420"/><circle cx="51" cy="71" r="3" fill="#fff"/>`;
 const leg=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})" class="leg"><path d="M0 0V22" stroke="${b}" stroke-width="15" stroke-linecap="round"/><path d="M-8 28q4-6 8-4 6-2 9 4" stroke="${b}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
 const body=`<g class="body">${leg(108,118,12)}${leg(166,118,-10)}
  <path class="tail" d="M172 100C206 96 214 128 232 116 226 150 196 152 168 130Z" fill="${a}"/>${spike}
  <path d="M84 84C108 70 160 72 180 96 190 118 172 134 140 134 108 136 84 126 78 108Z" fill="${a}"/><path d="M82 112C100 126 150 130 182 108 184 126 164 136 136 135 106 136 86 126 82 112Z" fill="${b}"/>
  ${spots}${gill}<path d="M18 88C16 58 44 44 68 46 96 48 106 72 98 94 90 114 60 118 40 112 26 108 18 100 18 88Z" fill="${a}"/><path d="M20 94C36 110 74 112 97 92 90 114 60 118 40 112 28 108 22 102 20 94Z" fill="${b}"/>
  ${ig?`<path d="M44 113Q56 140 78 106Z" fill="${c}"/>`:''}${eye}<path d="M24 92Q38 ${sl?98:104} 58 96" stroke="#1b1420" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="74" cy="92" rx="8" ry="5" fill="#ff9d8a"/>${leg(92,122,20)}${leg(150,124,-6)}</g>`;
 const prop={sleep:'<g fill="#fff" stroke="#24306b" stroke-width="2" font-family="Grandstander,sans-serif" font-weight="800"><text x="66" y="36" font-size="30">z</text><text x="88" y="20" font-size="22">z</text></g>',
  swim:'<path d="M0 132q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0V180H0Z" fill="#2ba9d8" opacity=".88"/><path d="M0 146q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0" stroke="#c9f2ff" stroke-width="4" fill="none"/>',
  read:'<g transform="translate(4 112) rotate(-6)"><path d="M0 0Q18-8 34 2 50-8 68 0V44Q50 38 34 46 18 38 0 44Z" fill="#fff"/><path d="M34 2V46M8 12l18 2M8 22l18 2M42 14l18-2M42 24l18-2" stroke="#24306b" stroke-width="3"/><path d="M0 44Q18 38 34 46 50 38 68 44V50Q50 44 34 52 18 44 0 50Z" fill="#d91e3f"/></g>',
  eat:fruit(22,126,24)+'<path d="M4 116l12-14 8 10 10-8 6 14Z" fill="#fff3d0"/><g fill="#ff4d6a"><circle cx="16" cy="112" r="3"/><circle cx="25" cy="112" r="3"/><circle cx="33" cy="113" r="3"/></g>',
  dance:'<g fill="#24306b"><path d="M22 14v28a7 6 0 1 1-4-5V8l22-5v28a7 6 0 1 1-4-5V11Z"/><path transform="translate(168 6) scale(.9)" d="M22 14v28a7 6 0 1 1-4-5V8l22-5v28a7 6 0 1 1-4-5V11Z"/></g>',
  run:'<g stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M196 66h34M204 84h24M200 160h34"/></g>',jump:'<g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M92 170v-12M124 174v-14M156 170v-12"/></g>'}[act]||'';
 return svg('0 0 240 180',`<ellipse cx="124" cy="164" rx="${76*k}" ry="9" fill="#0003"/><g transform="translate(${124*(1-k)} ${164*(1-k)}) scale(${k})">${body}${prop}</g>`,'pet '+act)}
const DECOR=[[25,'bướm'],[60,'cái ao'],[110,'chú chim'],[170,'nấm đỏ'],[240,'đèn lồng'],[330,'cầu vồng']];
/* m = màn hình dọc: dồn mọi thứ vào giữa vì hai bên bị cắt */
function scene(h,d,trees,m){
 const at=(dx,s)=>m?`<g transform="translate(${dx} 0)">${s}</g>`:s;
 const t=h<5||h>=18?2:h>=15?1:0,[s1,s2,hi,mid,near]=[['#58c4ee','#c9f1f5','#8fd3a0','#4eb562','#2f9447'],['#ff8f5e','#ffd98c','#d98d63','#7d9a45','#4b7f35'],['#1b1f5c','#4b3f94','#2d3f78','#1f5a58','#174a3e']][t];
 const has=i=>d>=DECOR[i][0];
 return svg('0 0 1200 460',`<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient></defs><rect width="1200" height="460" fill="url(#sk)"/>
 <g transform="translate(${m?-190:0} ${m?55:0})">${t===2?'<circle cx="930" cy="92" r="42" fill="#fff6cf"/><circle cx="948" cy="82" r="36" fill="#262766"/>'+[80,210,330,480,610,720,1040,1130].map((x,i)=>`<circle cx="${x}" cy="${30+i*37%130}" r="${2+i%2}" fill="#fff"/>`).join(''):`<circle cx="930" cy="${t?170:96}" r="86" fill="#fff" opacity=".25"/><circle cx="930" cy="${t?170:96}" r="54" fill="#ffe45c"/>`}</g>
 ${has(5)&&t<2?['#e8384f','#ffb02e','#ffe45c','#3fae4d','#2f7fe0'].map((c,i)=>`<path d="M${120+i*13} 330A${330-i*13} ${290-i*13} 0 0 1 ${780-i*13} 330" fill="none" stroke="${c}" stroke-width="13" opacity=".75"/>`).join(''):''}
 ${t<2?'<g fill="#fff" opacity=".85"><path d="M150 96a26 26 0 0 1 48-14 24 24 0 0 1 42 14 17 17 0 0 1 0 34h-90a17 17 0 0 1 0-34Z"/><path d="M640 60a20 20 0 0 1 38-10 19 19 0 0 1 32 10 14 14 0 0 1 0 26h-70a13 13 0 0 1 0-26Z"/></g>':''}
 <path d="M0 260C140 180 280 210 420 250S760 180 900 220 1110 190 1200 230V460H0Z" fill="${hi}"/><path d="M0 320C200 260 380 300 600 296S1000 260 1200 300V460H0Z" fill="${mid}"/>
 ${trees}<path d="M0 394C240 350 420 384 640 376S1010 392 1200 356V460H0Z" fill="${near}"/>
 ${has(1)?at(-290,'<ellipse cx="1010" cy="424" rx="130" ry="22" fill="#1c6f9c"/><ellipse cx="1004" cy="420" rx="118" ry="17" fill="#53c3ea"/><path d="M930 418h40M1010 426h54" stroke="#e2fbff" stroke-width="4" stroke-linecap="round"/><path d="M960 412q14-12 28 0Z" fill="#3fae4d"/>'):''}
 ${has(3)?(m?[[430,416,1],[466,428,.7]]:[[70,424,1],[112,436,.7]]).map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-7 0h14l-3-26h-8Z" fill="#fff3e0"/><path d="M-26-22Q0-60 26-22Z" fill="#d91e3f"/><circle cx="-8" cy="-32" r="4" fill="#fff"/><circle cx="8" cy="-30" r="5" fill="#fff"/></g>`).join(''):''}
 ${has(4)?(m?[[560,165]]:[[470,60],[820,84]]).map(([x,y])=>`<path d="M${x} 0V${y}" stroke="#7a3b1f" stroke-width="3"/><ellipse cx="${x}" cy="${y+22}" rx="24" ry="21" fill="#e8384f"/><ellipse cx="${x}" cy="${y+22}" rx="11" ry="21" fill="#ff8a5e"/><path d="M${x-10} ${y}h20M${x-10} ${y+43}h20" stroke="#ffd34d" stroke-width="6"/>`).join(''):''}
 ${has(2)?'<g transform="translate(${m?690:1070} ${m?170:150})"><path d="M0 0q26-22 46 0l14 2-12 8q-14 22-40 12L-14 30Z" fill="#ffd34d"/><path d="M8 4q14-24 30-14-6 20-30 14Z" fill="#f08a1c"/><circle cx="42" cy="2" r="3" fill="#222"/></g>':''}
 ${has(0)?(m?[[450,200,'#ff5a86'],[745,235,'#7a4be0']]:[[400,196,'#ff5a86'],[860,250,'#7a4be0']]).map(([x,y,c])=>`<g transform="translate(${x} ${y})" fill="${c}"><path d="M0 0Q-26-26-28-4-26 10 0 4ZM0 0Q26-26 28-4 26 10 0 4ZM0 4Q-18 6-16 20-6 24 0 6ZM0 4Q18 6 16 20 6 24 0 6Z"/><path d="M0-6V20" stroke="#222" stroke-width="4" stroke-linecap="round"/></g>`).join(''):''}`,'sc')}
const IC={drop:svg('0 0 24 24','<path d="M12 2Q21 13 19 17A7.5 7.5 0 0 1 5 17Q3 13 12 2Z" fill="#2ba9d8"/><path d="M8 16a4 4 0 0 0 3 4" stroke="#fff" stroke-width="2" fill="none"/>'),sun:svg('0 0 24 24','<g stroke="#f2a100" stroke-width="2.6" stroke-linecap="round"><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2"/></g><circle cx="12" cy="12" r="6" fill="#ffc21f"/>'),ear:svg('0 0 24 24','<path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>')};
if(typeof module!=='undefined')module.exports={tree,pet,scene};
