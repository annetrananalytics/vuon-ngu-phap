/* So câu trả lời và đoán loại lỗi. Không đụng tới giao diện. */
const norm=t=>(' '+t.toLowerCase().replace(/[’‘`´]/g,"'")+' ').replace(/[.,!?;:"“”]/g,' ').replace(/\bcannot\b/g,'can not').replace(/\bcan't\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not').replace(/'ll\b/g,' will').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'s(?= (not )?got\b)/g,' has').replace(/'s\b/g,' is').replace(/\s+/g,' ').trim();
const BE=['am','is','are','was','were'];
/* Bỏ đuôi -ing về các dạng gốc có thể có */
const bases=w=>{const r=w.slice(0,-3);return[r,r+'e',r.replace(/(.)\1$/,'$1')]};
const isIng=w=>/^[a-z]{2,}ing$/.test(w)&&!/^(thing|something|nothing|anything|everything|morning|evening|spring|king|ring|sing|bring|string|wing|swing|during|ceiling|interesting|exciting|boring|wedding|building|sleeping bag)$/.test(w);
/* 's có thể là is hoặc has, nên thử cả hai */
const right=(v,a)=>[v,v.replace(/[’']s\b/g,' has')].some(y=>a.some(x=>norm(x)===norm(y)));
/* Khoảng cách chữ, để biết lỗi chính tả */
const dist=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
function diagnose(v,ans){
 const t=norm(v).split(' '),best=ans.map(a=>norm(a).split(' ')).sort((x,y)=>dist(x,t)-dist(y,t))[0],hb=a=>a.filter(w=>BE.includes(w));
 const ti=t.filter(isIng),ai=best.filter(isIng),tb=hb(t),ab=hb(best);
 for(let i=0;i<t.length-1;i++)if(/^(was|were)$/.test(t[i])&&!isIng(t[i+1])&&!best.includes(t[i+1])&&ans.some(a=>norm(a).split(' ').some(w=>isIng(w)&&bases(w).includes(t[i+1]))||!hb(norm(a).split(' ')).length))return'wasBase';
 if(ai.length&&ab.length){
  if(ti.length>=ai.length&&tb.length<ab.length)return'noBe';
  if(tb.length>=ab.length&&ti.length<ai.length)return ai.some(w=>!t.includes(w)&&t.some(x=>x!==w&&/in+g?$/.test(x)&&dist(x,w)<3))?'spell':'noIng';
  if(ti.length===ai.length&&ai.some(w=>!ti.includes(w))&&ai.every(w=>ti.some(x=>dist(x,w)<3)))return'spell'}
 if(tb.length>ab.length)return'extraBe';
 if(tb.length&&tb.length===ab.length&&tb.join()!==ab.join())return'wrongBe';
 if(t.length===best.length){const d=t.map((w,i)=>[w,best[i]]).filter(([a,b])=>a!==b);if(d.length===1&&(d[0][0]+'s'===d[0][1]||d[0][1]+'s'===d[0][0]||d[0][0]+'es'===d[0][1]||d[0][1]+'es'===d[0][0]))return's'}
 return'other'}
const VERBS='play go get wash prepare hang do eat drink run swim sleep read write draw jump climb feed grow plant cook make take watch look walk sing dance ride fly come give help work study sit stand wake brush build catch carry sweep'.split(' ');
/* Kiểm bài viết: chỉ những lỗi app nhận ra được */
function checkText(txt){
 const out=[],s=txt.replace(/[’‘]/g,"'").split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(Boolean);
 s.forEach(x=>{const l=x.toLowerCase();let m;
  if(!/^["'(]*[A-Z0-9]/.test(x))out.push([x,'Chữ đầu câu viết hoa nhé.']);
  if(!/[.!?]["')]*$/.test(x))out.push([x,'Câu này chưa có dấu kết thúc.']);
  if(/(^|[^\w'])i(?=[\s'])/.test(x))out.push([x,'I (con) luôn viết hoa.']);
  if(m=l.match(/\b(was|were) (\w+)\b/)){if(VERBS.includes(m[2]))out.push([x,'was không phải là "đã". Con thử đổi '+m[2]+' sang dạng quá khứ, hoặc thêm -ing.','wasBase'])}
  if((m=l.match(/\b(am|is|are) (\w+)\b/))&&VERBS.includes(m[2]))out.push([x,'Có '+m[1]+' rồi mà '+m[2]+' chưa có -ing. Hoặc nếu là thói quen thì bỏ '+m[1]+'.','noIng']);
  for(const n of l.matchAll(/(^|[^\w]|while |and |when )(i|he|she|we|they|you|it|(?:the|my|our|his|her) (\w+)) (\w+ing)\b/g))if(isIng(n[4])&&!VERBS.includes(n[3])&&!isIng(n[3]||'')&&!/\b(am|is|are|was|were|like|love|see|hear|watch) (i|he|she|we|they|you|it|the|my|our|his|her)\b/.test(l)&&!/\b(is|are|was|were|am)\b/.test(l.slice(n.index,n.index+n[0].length))){out.push([x,'Trước '+n[4]+' có thể đang thiếu am, is, are hoặc was.','noBe']);break}
  if(/(^|[^\w])(?<!and )(they|we|you) (is|am|was)\b|(?<!and )\b(he|she|it) (are|am|were)\b|(?<!and )\bi (is|are|were)\b/.test(l))out.push([x,'Con xem lại am, is, are có hợp với chủ ngữ không.','wrongBe'])});
 return{n:s.length,out}}
if(typeof module!=='undefined')module.exports={norm,right,diagnose,checkText};
