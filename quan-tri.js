'use strict';
/* Trang quản trị: chỉ đọc. Mọi chữ lấy từ dữ liệu của bé đều qua esc() trước khi hiện. */
(()=>{
const $=s=>document.querySelector(s),m=$('#m'),V='https://www.gstatic.com/firebasejs/13.5.1/';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),num=x=>Number.isFinite(+x)?+x:0,arr=x=>Array.isArray(x)?x:[],obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const CH=['','Chặng 1: Ai, be và hiện tại đơn','Chặng 2: Đang làm và đã làm','Chặng 3: Movers','Chặng 4: Flyers','Chặng 5: Luyện đề'],T=id=>TOPICS.find(t=>t.id===id);
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),back=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d};
const vn=t=>new Date(t).toLocaleString('vi-VN',{day:'numeric',month:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'});
const ago=t=>{if(!t)return'Chưa học';const a=new Date(t),n=Math.round((back(0)-new Date(a.getFullYear(),a.getMonth(),a.getDate(),12))/864e5);return n<=0?'Hôm nay':n===1?'Hôm qua':n+' ngày trước'};
let F,U,auth,db,kids=[],at=0,sort='t',find='';

/* Gom số liệu của một bé */
function read(id,d){
 const tp=obj(d.tp),L=obj(d.log),tests=arr(d.tests).filter(x=>x&&typeof x==='object').map(x=>({k:x.k==='in'?'in':Math.min(5,Math.max(1,num(x.k))),ok:num(x.ok),n:Math.max(1,num(x.n)),t:num(x.t),by:arr(x.by)}));
 const pass=c=>tests.some(x=>x.k===c&&x.ok>=x.n*.8),stage=t=>{const p=obj(tp[t.id]),n=!p.open?0:!p.done?1:!p.prac?2:!p.use?3:num(p.rv)<4?4:5;return n>3&&pass(t.ch)?6:n};
 const st=Object.fromEntries(TOPICS.map(t=>[t.id,stage(t)])),day=k=>{const x=obj(L[k]);return{s:num(x.s),q:num(x.q),k:num(x.k),n:num(x.n)}},week=[6,5,4,3,2,1,0].map(i=>({d:back(i),...day(key(back(i)))}));
 const sum=(a,f)=>a.reduce((x,y)=>x+y[f],0),opened=TOPICS.filter(t=>st[t.id]>0),cur=[5,4,3,2,1].find(c=>opened.some(t=>t.ch===c))||0,pet=obj(d.pet);
 const days=Object.keys(L).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)).sort(),had=days.filter(k=>day(k).q||day(k).n);
 return{id,name:String(d.name||'Chưa đặt tên'),mail:String(d.mail||''),t:num(d.t),n:num(d.n),st,day,week,tests,pass,cur,pet,days,had,min:Math.round(sum(week,'s')/60),q:sum(week,'q'),k:sum(week,'k'),grown:TOPICS.filter(t=>st[t.id]>=3).length,err:obj(d.err),wrong:arr(d.wrong).filter(x=>x&&typeof x==='object'),skin:num(d.skin)}}
const face=k=>{try{return animal(ANI[k.pet.kind]?3:0,ANI[k.pet.kind]?k.pet.kind:'duck','still',k.skin)}catch{return''}};
const late=k=>k.t&&(Date.now()-k.t)>7*864e5;

/* ---------- Đăng nhập ---------- */
function box(h){$('#act').innerHTML='';m.innerHTML=`<div class="box">${h}</div>`}
function login(note=''){box(`<h2>Đăng nhập quản trị</h2><p>Dùng Gmail đã ghi trong luật Firestore. Đăng nhập ở đây không làm bé bị đăng xuất khỏi game trên máy này.</p>${note?`<p class="msg">${esc(note)}</p>`:''}<div class="row"><button class="go" id="gg">Đăng nhập bằng Google</button></div>`);
 $('#gg').onclick=async()=>{const p=new U.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});try{await U.signInWithPopup(auth,p)}catch(e){login({'auth/popup-closed-by-user':'Cửa sổ đăng nhập đã đóng. Bạn bấm lại khi sẵn sàng.','auth/popup-blocked':'Trình duyệt chặn cửa sổ đăng nhập. Bạn cho phép cửa sổ bật lên rồi bấm lại.','auth/unauthorized-domain':'Địa chỉ trang này chưa được thêm vào Authorized domains của Firebase.'}[e?.code]||'Chưa đăng nhập được: '+[e?.code,e?.message].filter(Boolean).join(' | '))}}}
const out=()=>U.signOut(auth);
async function load(){
 m.innerHTML='<p>Đang tải danh sách…</p>';
 try{const s=await F.getDocsFromServer(F.collection(db,'users'));kids=[];s.docs.forEach(d=>{try{kids.push(read(d.id,obj(d.data())))}catch(e){console.warn(d.id,e)}});at=Date.now();list()}
 catch(e){console.warn(e);const no=e?.code==='permission-denied';box(`<h2>${no?'Tài khoản này chưa có quyền quản trị':'Chưa tải được danh sách'}</h2><p>Đang đăng nhập: <b>${esc(auth.currentUser?.email)}</b></p><p>${no?'Trong Firebase, mở Firestore, thẻ Rules, xem email ở dòng laQuanTri đã đúng email này chưa: chữ thường, còn dấu nháy, đã bấm Publish. Sửa xong chờ khoảng một phút.':'Bạn kiểm tra mạng rồi thử lại.'}</p><div class="row"><button class="go" id="re">Thử lại</button><button id="lo">Đổi tài khoản</button></div>`);$('#re').onclick=load;$('#lo').onclick=out}}

/* ---------- Danh sách ---------- */
const bars=w=>{const mx=Math.max(...w.map(x=>x.s),600);return`<div class="wk" role="img" aria-label="Phút học 7 ngày qua: ${w.map(x=>Math.round(x.s/60)).join(', ')}">${w.map(x=>`<u class="${x.s||x.q?'':'z'}" style="height:${Math.max(8,100*x.s/mx)}%"></u>`).join('')}</div>`};
function list(){
 const act=kids.filter(k=>k.t&&Date.now()-k.t<7*864e5).length,nm=kids.filter(late).length;
 $('#sub').textContent='Chỉ xem, không sửa được vườn của bé nào. Cập nhật lúc '+vn(at);
 $('#act').innerHTML='<button id="re">Tải lại</button><button id="xl">Chép bảng cho Excel</button><button id="lo">Đăng xuất</button>';$('#re').onclick=load;$('#lo').onclick=out;$('#xl').onclick=copy;
 m.innerHTML=`<p id="cp" class="msg" role="status" hidden></p><div class="key"><div><b>${kids.length}</b>bé có vườn</div><div><b>${act}</b>bé vào học trong 7 ngày qua</div><div><b>${kids.reduce((a,k)=>a+k.min,0)}</b>phút học trong 7 ngày qua</div><div><b>${nm}</b>bé hơn 7 ngày chưa vào</div></div>
 <div class="row"><input id="fi" type="search" placeholder="Tìm tên hoặc email" aria-label="Tìm tên hoặc email" value="${esc(find)}"><label class="row" for="so">Xếp theo <select id="so"><option value="t">Mới học gần đây</option><option value="min">Học nhiều phút nhất</option><option value="late">Lâu chưa vào nhất</option><option value="name">Tên</option></select></label></div><div id="ls"></div>
 <p><small>Số phút, số câu mỗi ngày được ghi từ phiên bản 10 của game, và chỉ tính lúc bé có chạm hoặc gõ. Ai đã đăng nhập mà chưa tạo vườn thì không hiện ở đây; bạn xem trong Firebase, mục Authentication, thẻ Users.</small></p>`;
 $('#so').value=sort;$('#so').onchange=e=>{sort=e.target.value;rows()};$('#fi').oninput=e=>{find=e.target.value;rows()};rows()}
const sorted=()=>{const f=find.trim().toLowerCase();return kids.filter(k=>!f||(k.name+' '+k.mail).toLowerCase().includes(f)).sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'vi'):sort==='late'?a.t-b.t:b[sort]-a[sort])};
function rows(){const l=sorted();$('#ls').innerHTML=l.length?l.map(k=>`<button class="kid" data-id="${esc(k.id)}"><span>${face(k)}</span><span><span class="nm">${esc(k.name)}</span><i>${esc(k.mail)||'Chưa có email, sẽ hiện khi bé vào học lần tới'}</i></span><span><span class="${late(k)?'late':''}">${ago(k.t)}</span><i>${k.n} buổi từ đầu</i></span><span>${bars(k.week)}<i>${k.min} phút trong 7 ngày</i></span><span>${k.cur?CH[k.cur].split(':')[0]:'Chưa bắt đầu'}, ${k.grown}/${TOPICS.length} cây<i>${k.q?`Đúng ${Math.round(100*k.k/k.q)}% của ${k.q} câu trong 7 ngày`:'Chưa có câu nào trong 7 ngày'}</i></span></button>`).join(''):`<p class="msg">${kids.length?'Không có bé nào khớp.':'Chưa có bé nào tạo vườn.'}</p>`;
 $('#ls').onclick=e=>{const b=e.target.closest('[data-id]');if(b){detail(kids.find(k=>k.id===b.dataset.id))}}}

/* Chép bảng, dán thẳng vào Excel. Ô bắt đầu bằng = + - @ được chặn để không thành công thức */
const cell=v=>{const s=String(v??'').replace(/[\t\r\n]+/g,' ');return/^[=+\-@]/.test(s)?"'"+s:s};
async function copy(){
 const h=['Tên','Email','Lần học gần nhất','Số buổi','Phút 7 ngày','Câu 7 ngày','Đúng 7 ngày (%)','Chặng','Cây từ mức cây con','Bài khởi động','Thi chặng 1','Thi chặng 2','Thi chặng 3','Thi chặng 4','Thi thử','Lỗi hay gặp nhất'],best=(k,c)=>{const b=k.tests.filter(x=>x.k===c).sort((a,b)=>b.ok/b.n-a.ok/a.n)[0];return b?`${b.ok} trên ${b.n}`:''};
 const t=[h,...sorted().map(k=>[k.name,k.mail,k.t?vn(k.t):'',k.n,k.min,k.q,k.q?Math.round(100*k.k/k.q):'',k.cur||'',k.grown,best(k,'in'),...[1,2,3,4,5].map(c=>best(k,c)),errs(k)[0]?.[0]||''])].map(r=>r.map(cell).join('\t')).join('\n'),p=$('#cp');p.hidden=false;
 try{await navigator.clipboard.writeText(t);p.textContent=`Đã chép ${sorted().length} bé. Bạn mở Excel, chọn ô A1 rồi dán.`}catch{p.innerHTML='Máy không cho tự chép. Bạn bấm vào ô này, Ctrl+A rồi Ctrl+C:<br><textarea rows="5" style="width:100%"></textarea>';p.querySelector('textarea').value=t}}

/* ---------- Chi tiết một bé ---------- */
const errs=k=>Object.entries(k.err).map(([e,n])=>[Object.hasOwn(ERR,e)&&e!=='other'?ERR[e][0]:e.startsWith('t:')&&T(e.slice(2))?T(e.slice(2)).name:'',num(n)]).filter(x=>x[0]&&x[1]>0).sort((a,b)=>b[1]-a[1]);
const STG=['Chưa gieo','Mới mở','Xong khám phá','Luyện đạt','Viết được bài','Nhớ lâu','Đã qua bài thi'];
async function detail(k){
 const fort=[...Array(14)].map((_,i)=>{const d=back(13-i);return{d,...k.day(key(d))}}),mx=Math.max(...fort.map(x=>x.s),600),e=errs(k).slice(0,5),em=e[0]?.[1]||1;
 $('#act').innerHTML='<button id="bk">Về danh sách</button>';$('#bk').onclick=list;scrollTo(0,0);
 m.innerHTML=`<div class="row"><div style="width:110px">${face(k)}</div><div><h2 style="font-size:30px">${esc(k.name)}</h2><p>${esc(k.mail)||'Chưa có email'}</p><small>${k.t?'Lần học gần nhất: '+vn(k.t)+'. ':''}${k.n} buổi từ đầu.</small></div></div>
 <section style="display:grid;gap:8px"><h2>Phút học 14 ngày qua</h2><div class="ch">${fort.map(x=>`<div title="${x.q} câu, đúng ${x.k}">${x.s?Math.max(1,Math.round(x.s/60)):''}<u class="${x.s?'':'z'}" style="height:${x.s?Math.max(4,Math.round(105*x.s/mx)):3}px"></u><em>${x.d.getDate()}<span>/${x.d.getMonth()+1}</span></em></div>`).join('')}</div>${k.had.length?`<small>Tổng 14 ngày: ${fort.reduce((a,x)=>a+x.q,0)} câu, đúng ${fort.reduce((a,x)=>a+x.k,0)}.</small>`:'<small>Chưa có số liệu theo ngày. Số liệu bắt đầu từ lần bé học bằng phiên bản 10.</small>'}</section>
 <div class="cols"><section><h2>Tiến độ từng chặng</h2>${[1,2,3,4,5].map(c=>{const l=TOPICS.filter(t=>t.ch===c),d=l.filter(t=>k.st[t.id]>=3).length;return`<div class="ln"><b>${CH[c]}</b><span>${d}/${l.length}${k.pass(c)?', đã qua bài thi':''}</span><div class="bar"><b style="width:${100*d/l.length}%"></b></div></div>`}).join('')}<details><summary>Xem từng chủ điểm</summary>${TOPICS.filter(t=>k.st[t.id]>0).map(t=>`<div class="ln" style="padding:4px 0"><span>${esc(t.name)}</span><small>${STG[k.st[t.id]]}</small></div>`).join('')||'<p>Chưa mở chủ điểm nào.</p>'}</details></section>
 <section><h2>Lỗi hay gặp</h2>${e.length?e.map(([a,n])=>`<div class="ln"><span>${esc(a)}</span><b>${n}</b><div class="bar"><b style="width:${100*n/em}%;background:var(--red)"></b></div></div>`).join(''):'<p>Chưa ghi nhận lỗi nào.</p>'}</section>
 <section><h2>Các bài test</h2>${k.tests.length?k.tests.slice(0,10).map(x=>`<div class="ln"><span>${x.k==='in'?'Bài khởi động':x.k===5?'Thi thử':'Bài thi '+CH[x.k].split(':')[0]} <small>${vn(x.t)}</small></span><b>${x.ok}/${x.n}</b><div class="bar"><b style="width:${Math.min(100,100*x.ok/x.n)}%"></b></div></div>`).join(''):'<p>Bé chưa làm bài test nào.</p>'}</section>
 <section><h2>Câu sai gần đây</h2>${k.wrong.length?k.wrong.slice(0,10).map(w=>`<p class="w bad">${esc(w.w)}${w.a?`<br><small>Đúng: ${esc(w.a)}</small>`:''}</p>`).join(''):'<p>Chưa có câu sai nào.</p>'}</section>
 <section style="grid-column:1/-1"><h2>Bài viết của bé</h2><div id="di" style="display:grid;gap:10px"><p>Đang tải…</p></div></section></div>`;
 const box=$('#di');try{const s=await F.getDocsFromServer(F.collection(db,'users',k.id,'diary')),l=s.docs.map(d=>obj(d.data())).sort((a,b)=>num(b.t)-num(a.t));if(!box.isConnected)return;box.innerHTML=l.length?l.slice(0,30).map(d=>`<div><small>${vn(num(d.t))}. ${esc(d.q)}</small><p class="w">${esc(d.x)}</p>${d.c?`<small>Ba mẹ viết: ${esc(d.c)}</small>`:''}</div>`).join('')+(l.length>30?`<small>Còn ${l.length-30} bài cũ hơn.</small>`:''):'<p>Bé chưa cất bài viết nào.</p>'}catch(e){console.warn(e);if(box.isConnected)box.innerHTML='<p class="msg">Chưa tải được bài viết. Bạn về danh sách rồi mở lại.</p>'}}

/* ---------- Khởi động ---------- */
(async()=>{
 if(typeof firebaseConfig==='undefined'||!firebaseConfig.projectId)return box('<h2>Trang chưa nối với Firebase</h2><p class="msg">Bạn dán khối firebaseConfig vào file config.js trước, như ở Phần 3 của hướng dẫn.</p>');
 try{const A=await import(V+'firebase-app.js');[U,F]=await Promise.all([import(V+'firebase-auth.js'),import(V+'firebase-firestore.js')]);
  /* Tên app riêng, để tài khoản quản trị không lẫn với tài khoản của bé trên cùng máy */
  const app=A.initializeApp(firebaseConfig,'quan-tri');auth=U.initializeAuth(app,{persistence:[U.browserLocalPersistence,U.browserSessionPersistence,U.inMemoryPersistence],popupRedirectResolver:U.browserPopupRedirectResolver});auth.languageCode='vi';db=F.getFirestore(app);
  U.onAuthStateChanged(auth,u=>{kids=[];u?load():login()})}
 catch(e){console.warn(e);box('<h2>Chưa kết nối được tới Google</h2><p class="msg">Bạn kiểm tra mạng rồi tải lại trang.</p>')}})();
})();
