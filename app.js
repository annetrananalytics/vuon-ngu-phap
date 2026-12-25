'use strict';
{
const $=(s,r=document)=>r.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const pick=a=>a[Math.floor(Math.random()*a.length)],mix=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt())|0;return(h>>>0).toString(36)};
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* ---------- Dữ liệu lưu ---------- */
const fresh=()=>({v:1,t:0,n:0,name:'Bé',pet:null,drops:0,suns:0,skin:0,tp:{},q:{},err:{},wrong:[],msg:'Ba mẹ chờ xem cây lựu đầu tiên của con!',today:'',num:8,music:true,fx:true,mine:[],last:''});
const clone=x=>JSON.parse(JSON.stringify(x));
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},del(k){try{localStorage.removeItem(k)}catch{}}};
/* Kho trên máy này, dùng khi chơi thử không đăng nhập */
const guest={cloud:false,cb:null,db:null,all:()=>ls.get('vuonKhach',{kids:{},diary:{}}),
 async save(o){if(!ls.set('vuonKhach',o))throw new Error('full');guest.cb?.(Object.entries(o.kids).map(([id,x])=>({id,...x})));guest.db?.()},
 watch(cb){guest.cb=cb;const o=guest.all();cb(Object.entries(o.kids).map(([id,x])=>({id,...x})));return()=>{guest.cb=null}},
 put(id,x){const o=guest.all();o.kids[id]=clone(x);return guest.save(o)},
 diary(id,cb){guest.db=()=>cb(guest.all().diary[id]||[]);guest.db();return()=>{guest.db=null}},
 putD(id,e){const o=guest.all(),d=(o.diary[id]||[]).filter(x=>x.id!==e.id);o.diary[id]=[e,...d];return guest.save(o)},
 async del(id){const o=guest.all();delete o.kids[id];delete o.diary[id];await guest.save(o)}};
let S=fresh(),D=[],store=null,kid='',kids=[],cloud=null,user=null,offKids=null,offD=null,tts=null,where='load',warn='';
const fail=e=>{console.warn(e);warn=e?.code==='permission-denied'?'Tài khoản này chưa được phép lưu. Ba mẹ báo người quản trị trang nhé.':'Chưa lưu được tiến độ. Ba mẹ kiểm tra mạng và bộ nhớ trình duyệt nhé.';const n=$('#warn');if(n){n.textContent=warn;n.hidden=false}};
const strip=o=>{const x=clone(o);delete x.id;delete x.draft;return x};
const save=()=>{if(!kid)return;S.t=Date.now();const x=strip(S),i=kids.findIndex(k=>k.id===kid);if(i>=0)kids[i]={id:kid,...x};store.put(kid,x).then(()=>{warn=''}).catch(fail)};
const saveDiary=e=>{const i=D.findIndex(x=>x.id===e.id);i<0?D.unshift(e):D[i]=e;return store.putD(kid,clone(e)).catch(fail)};
/* Máy khác vừa học xong thì nhận bản mới hơn, chỉ khi con đang ở vườn */
const adopt=()=>{const r=kids.find(k=>k.id===kid);if(r&&r.t>S.t){S={...fresh(),...clone(r)};delete S.id;return true}};
function use(st){offKids?.();offD?.();store=st;kid='';S=fresh();D=[];let firstTime=true;
 if(st.cloud){box('load','<h2>Đang mở cổng vườn…</h2><p id="lw" aria-live="polite"></p>');setTimeout(()=>{if(firstTime&&store===st&&$('#lw'))$('#lw').textContent='Đã đăng nhập, nhưng chưa nối được với nơi lưu tiến độ. Ba mẹ kiểm tra mạng rồi tải lại trang. Nếu vẫn vậy, người quản trị xem lại phần Firestore trong Firebase đã bấm Create database chưa.'},10000)}
 offKids=st.watch((l,cache)=>{kids=l.sort((a,b)=>(a.made||0)-(b.made||0));
  if(firstTime&&cache&&!l.length&&navigator.onLine)return;
  if(firstTime){firstTime=false;l.length?moVuon(l[0].id):addKid();return}
  if(kid&&!l.length){kid='';offD?.();addKid()}else if(!kid&&l.length)moVuon(l[0].id);else if(where==='home'&&adopt())home()},e=>{fail(e);where==='load'||where==='login'?loginPage(warn):0})}
function moVuon(id){const k=kids.find(x=>x.id===id);if(!k)return addKid();offD?.();kid=id;S={...fresh(),...clone(k)};delete S.id;S.draft=ls.get('nhap:'+id,null);D=[];
 offD=store.diary(id,d=>{D=clone(d).sort((a,b)=>b.t-a.t);if(where==='diary')diary()},fail);home()}

/* ---------- Âm thanh ---------- */
let ac,mus;
const ctx=()=>{try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}return ac};
function tone(f,t,d,v,type='sine',f2){const c=ctx();if(!c)return;const o=c.createOscillator(),g=c.createGain(),n=c.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(c.destination);o.start(n);o.stop(n+d+.05)}
function noise(d,v,fr){const c=ctx();if(!c)return;const b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/x.length);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fr;g.gain.value=v;s.connect(f).connect(g).connect(c.destination);s.start()}
const fx={yes(){if(S.fx){tone(1800,0,.12,.09,'sine',2700);tone(2200,.14,.14,.09,'sine',3100);tone(660,0,.3,.05);tone(990,.12,.4,.05)}},again(){if(S.fx)noise(.4,.12,2600)},water(){if(S.fx){noise(1.1,.16,900);[0,.2,.45,.7].forEach(t=>tone(700+Math.random()*500,t,.12,.05,'sine',1500))}},win(){if(S.fx)[523,659,784,1047].forEach((f,i)=>tone(f,i*.13,.5,.09,'triangle'))}};
const music=on=>{clearInterval(mus);mus=0;if(!on||!S.music||!ac)return;let i=0;const p=[262,294,330,392,440,523,587];mus=setInterval(()=>{if(document.hidden)return;if(i%8===0)tone(p[[0,3,4,3][i/8%4|0]]/2,0,3,.03);if(Math.random()<.6)tone(pick(p),0,1.6,.028,'triangle');if(Math.random()<.05)tone(2400,0,.1,.02,'sine',3000);i++},420)};
const plain=t=>t.replace(/\s*\([^)]*\)/g,'').replace(/[{}]|\b[sbvi]:/g,'');
const canSay=()=>!!tts||'speechSynthesis'in window;
async function speak(t){t=plain(fill(t)).replace(/___/g,'…');if(tts)try{await tts.speak(t,{language:'en',rate:.9});return}catch(e){if(e?.code==='busy')return}
 if('speechSynthesis'in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.85;speechSynthesis.speak(u)}}
const ear=(t,l='Nghe')=>canSay()?`<button class="ear" data-say="${esc(t)}" aria-label="Nghe câu tiếng Anh">${IC.ear}${l}</button>`:'';
document.addEventListener('click',e=>{ctx();const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say);else if(where==='home'&&!mus)music(true)});

/* ---------- Chủ điểm, cây, câu hỏi ---------- */
const kind=()=>S.pet?.kind||'salamander',fill=s=>s.replace(/\{pet\}/g,kind());
/* Tô màu; "a iguana" thành "an iguana" */
const an=s=>s.replace(/\b([Aa]) iguana/g,'$1n iguana');
const rich=s=>an(fill(s)).replace(/\{([sbvi]):([^{}]*)\}/g,'<span class="$1">$2</span>');
const T=id=>TOPICS.find(t=>t.id===id),P=id=>S.tp[id]??={open:0,prac:0,use:0,rv:0,due:0};
const get=id=>S.tp[id]||{open:0,prac:0,use:0,rv:0,due:0};
const stage=id=>{const p=get(id);return !p.open?0:!p.done?1:!p.prac?2:!p.use?3:p.rv<4?4:5};
const STG=['Chưa gieo','Hạt','Mầm','Cây con','Ra hoa','Kết quả'];
const petStage=()=>S.n<1?0:S.n<6?1:S.n<11?2:3;
const ALL={};
const items=id=>(ALL[kind()+id]??=T(id).q.trim().split('\n').map(l=>{const[k,...x]=an(fill(l)).split('|');return{k,x,t:id,id:id+hash(l)}}));
const rank=q=>{const r=S.q[q.id];return !r?1:r.w>0?0:2+r.r};
function choose(id,n,not=[]){
 const pool=mix(items(id).filter(q=>!not.includes(q.id))).sort((a,b)=>rank(a)-rank(b)),by={};pool.forEach(q=>(by[q.k]??=[]).push(q));
 const ks=mix(Object.keys(by)).sort((a,b)=>'SCLOFT'.indexOf(a)-'SCLOFT'.indexOf(b)),out=[];
 while(out.length<n&&ks.some(k=>by[k].length))for(const k of ks)if(by[k].length&&out.length<n)out.push(by[k].shift());
 return out.sort((a,b)=>'SCLOFT'.indexOf(a.k)-'SCLOFT'.indexOf(b.k)).reduce((a,q)=>{const m=a.length;if(m>2&&a.slice(-3).every(z=>z.k===q.k))a.splice(1,0,q);else a.push(q);return a},[])}
const mineQ=()=>S.mine.map(m=>({k:'F',x:[m.w,m.a],t:'mine',id:'mine'+hash(m.w+m.a)}));
const due=()=>TOPICS.filter(t=>get(t.id).prac&&get(t.id).rv<4&&get(t.id).due<=day());
const next=()=>T(S.today&&get(S.today).use?'':S.today)||TOPICS.find(t=>stage(t.id)<4)||due()[0]||pick(TOPICS);
const answers=q=>q.k==='C'?[q.x[1]]:q.k==='O'?[q.x[0]]:q.k==='S'?[q.x[1]]:q.x[q.x.length-1].split(';');

/* ---------- Màn hình chính ---------- */
const ACTS=[['sleep','is sleeping'],['eat','is eating a pomegranate'],['jump','is jumping'],['swim','is swimming'],['read','is reading a book'],['dance','is dancing'],['run','is running']];
let act=-1;
const screen=(w,h)=>{where=w;app.innerHTML=h;scrollTo(0,0)};
let wide=innerWidth;addEventListener('resize',()=>{const c=(wide<=560)!==(innerWidth<=560);wide=innerWidth;if(c&&where==='home')home()});
function home(){
 const t=next(),h=new Date().getHours(),ps=petStage(),dn=DECOR.find(d=>S.drops<d[0]),tall=innerWidth<=560,back=TOPICS.filter(t=>stage(t.id)>2).slice(0,8).map((t,i)=>`<g transform="${tall?`translate(${[398,682,540,470,612,404,690,545][i]} ${[258,254,206,214,212,196,192,176][i]}) scale(${i<2?.8:.7})`:`translate(${[250,400,560,720,880,1040,120,1130][i]} ${[262,250,256,244,238,250,270,262][i]}) scale(.72)`}">${tree(stage(t.id))}</g>`)[tall?'reverse':'slice']().join('').replace(/<svg viewBox/g,'<svg width="160" height="164" viewBox');
 const dl=due();
 screen('home',`<p id="warn" class="warn" role="status" ${warn?'':'hidden'}>${esc(warn)}</p><section id="scene" class="${h<5||h>=18?'night':h>=15?'eve':''}">${scene(h,S.drops,back,tall)}
 <div class="top"><h1>Vườn của ${esc(S.name)}</h1><div class="row"><button id="who">Tài khoản</button><span class="chip" title="Giọt nước">${IC.drop}${S.drops}</span><span class="chip" title="Tia nắng">${IC.sun}${S.suns}</span><button id="diary">Nhật ký</button><button id="mom">Góc của ba mẹ</button></div></div>
 <div class="mid"><button id="pet" aria-label="Chạm để xem ${esc(S.pet.name)} làm gì">${pet(ps,S.skin,kind())}</button><div class="say">
 ${S.msg?`<p class="leaf"><small>Lời nhắn của ba mẹ</small><br>${esc(S.msg)}</p>`:''}
 <p id="line">${ps?`${esc(S.pet.name)} chờ con nãy giờ. Con chạm vào bạn ấy thử xem!`:`${esc(S.pet.name)} còn trong trứng. Học xong buổi đầu tiên là nở!`}</p>
 <button class="go" id="go">Vào vườn: ${esc(t.name.replace('V-ing','V\u2011ing'))}</button>${dl.length?`<p><small>Hôm nay có ${dl.length} cây chờ con ghé thăm.</small></p>`:''}</div></div></section>
 <section class="beds"><div class="row" style="justify-content:space-between"><h2>Vườn lựu</h2>${dn?`<small>Thêm ${dn[0]-S.drops} giọt nước nữa, vườn có ${dn[1]}.</small>`:''}</div>
 ${[[1,'Chặng 1: Nền Starters'],[2,'Chặng 2: be + V-ing']].map(([c,n])=>`<h3>${n}</h3><div class="plots">${TOPICS.filter(x=>x.ch===c).map(x=>`<button class="plot ${x.id===t.id?'on':''}" data-t="${x.id}">${tree(stage(x.id))}<span>${x.name}</span><small>${STG[stage(x.id)]}${dl.includes(x)?', chờ ôn':''}</small></button>`).join('')}</div>`).join('')}
 <p class="lock">Chặng 3 (Movers), Chặng 4 (Flyers) và Chặng 5 (luyện đề) sẽ mở sau khi vườn lựu này xanh tốt.</p></section>`);
 $('#go').onclick=()=>start(t);$('#mom').onclick=gate;$('#diary').onclick=diary;$('#who').onclick=account;
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>start(T(b.dataset.t)));
 $('#pet').onclick=()=>{if(!ps){$('#line').textContent='Quả trứng lắc nhẹ. Bên trong có tiếng động!';fx.again();return}const m=Math.min(ACTS.length,2+Math.floor(S.n/2));act=(act+1)%m;const[a,v]=ACTS[act],s=`${S.pet.name} ${v}.`;$('#pet').innerHTML=pet(ps,S.skin,kind(),a);$('#line').innerHTML=`<span class="en"><span class="s">${esc(S.pet.name)}</span> <span class="b">is</span> <span class="v">${v.slice(3).split(' ')[0].slice(0,-3)}</span><span class="i">ing</span>${esc(v.slice(3).split(' ').slice(1).map(x=>' '+x).join(''))}.</span>`;speak(s)};
 music(true)}

/* ---------- Đăng nhập, chọn bé ---------- */
const box=(w,h)=>screen(w,`<section id="play"><div class="card">${h}</div></section>`);
const RIENG=`<details><summary>Trang này lưu những gì?</summary><p>Tên gọi của bé, tiến độ học, các câu làm sai và bài viết của bé. Google cho trang biết tên và email của tài khoản đăng nhập.</p><p>Mỗi tài khoản chỉ mở được dữ liệu của mình. Người quản trị trang về mặt kỹ thuật có thể xem dữ liệu, và không dùng vào việc nào khác ngoài vận hành game. Trang không có quảng cáo và không theo dõi.</p><p>Ba mẹ nên dùng tên gọi ở nhà, không ghi họ tên đầy đủ, trường lớp hay địa chỉ. Ba mẹ xóa dữ liệu của bé bất cứ lúc nào trong Góc của ba mẹ.</p></details>`;
const inApp=/FBAN|FBAV|Instagram|Zalo|Line\/|MicroMessenger|TikTok/i.test(navigator.userAgent);
function loginPage(note=''){
 const has=Object.keys(guest.all().kids).length;
 box('login',`<div style="max-width:300px;justify-self:center;width:70%">${pet(3,0)}</div><h1 style="text-align:center">Khu vườn ngữ pháp</h1><p style="text-align:center">Trồng lựu, nuôi kỳ nhông và học ngữ pháp tiếng Anh từ Starters đến Flyers.</p>
 ${inApp?`<div class="bug"><b>Ba mẹ mở trang bằng Chrome hoặc Safari nhé.</b><p>Google không cho đăng nhập bên trong Zalo hay Facebook. Ba mẹ chép địa chỉ này rồi dán vào trình duyệt:</p><p class="ov"><b>${esc(location.href.split('#')[0])}</b></p><button id="cp">Chép địa chỉ</button></div>`:''}
 ${cloud?`<label class="ck" for="ag"><input type="checkbox" id="ag" ${ls.get('dongY',false)?'checked':''}>Ba mẹ hoặc người giám hộ đã đọc phần "Trang này lưu những gì" và đồng ý cho con lưu tiến độ học ở đây.</label><button class="go" id="gg">Đăng nhập bằng Google</button>`:`<p class="bug">${typeof firebaseConfig==='undefined'?'File config.js đang bị lỗi. Người quản trị trang dán lại khối firebaseConfig nhé.':firebaseConfig.projectId?'Chưa kết nối được tới Google. Ba mẹ kiểm tra mạng rồi tải lại trang.':'Trang chưa nối với Firebase, nên chỉ chơi thử được trên máy này.'}</p>`}
 <button id="gs">${has?'Tiếp tục vườn chơi thử trên máy này':'Chơi thử, không đăng nhập'}</button><p id="lm" class="${note?'bug':''}" aria-live="polite">${esc(note)}</p>${RIENG}<p><small>${BAN}</small></p>`);
 $('#gs').onclick=()=>use(guest);
 if($('#cp'))$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(location.href.split('#')[0]);$('#cp').textContent='Đã chép'}catch{$('#cp').textContent='Ba mẹ nhấn giữ địa chỉ để chép'}};
 if($('#gg'))$('#gg').onclick=async()=>{const m=x=>{$('#lm').className='bug';$('#lm').textContent=x};if(!$('#ag').checked)return m('Con nhờ ba mẹ đọc và đánh dấu vào ô đồng ý trước nhé.');ls.set('dongY',true);
  try{await cloud.login()}catch(e){console.warn(e);if(where!=='login')return;m({'auth/popup-closed-by-user':'Cửa sổ đăng nhập đã đóng. Con bấm lại khi sẵn sàng.','auth/cancelled-popup-request':'Cửa sổ đăng nhập đã đóng. Con bấm lại khi sẵn sàng.','auth/popup-blocked':'Trình duyệt chặn cửa sổ đăng nhập. Ba mẹ cho phép cửa sổ bật lên rồi bấm lại.','auth/unauthorized-domain':'Địa chỉ trang này chưa được thêm vào Authorized domains của Firebase.','auth/operation-not-allowed':'Firebase chưa bật đăng nhập bằng Google.','auth/configuration-not-found':'Firebase chưa bật đăng nhập bằng Google.','auth/network-request-failed':'Mạng đang chập chờn. Ba mẹ thử lại nhé.'}[e.code]||'Chưa đăng nhập được. Ba mẹ chụp dòng này gửi người quản trị: '+[e?.code,e?.name,String(e?.message||e)].filter(Boolean).join(' | ').slice(0,300))}}}
const footer=()=>`<div class="sec">${store.cloud?`<p class="ov">Đang đăng nhập: <b>${esc(user?.email)}</b></p><p>Bạn khác muốn học trên máy này thì đăng xuất trước, rồi bạn ấy đăng nhập bằng tài khoản Google của mình.</p><div class="row"><button id="lo">Đăng xuất</button><span id="lm" aria-live="polite"></span></div>`:`<p>Đang chơi thử. Tiến độ chỉ nằm trên trình duyệt này.</p><div class="row"><button id="lg">Đăng nhập để lưu lâu dài</button></div>`}${RIENG}<p><small>${BAN}</small></p></div>`;
function wire(){
 if($('#lg'))$('#lg').onclick=()=>{offKids?.();offD?.();kid='';loginPage()};
 if($('#lo'))$('#lo').onclick=async()=>{$('#lm').textContent='Đang gửi nốt tiến độ…';try{await cloud.logout();location.reload()}catch{if($('#lm'))$('#lm').textContent='Máy đang mất mạng, còn tiến độ chưa gửi. Con nối mạng rồi đăng xuất nhé.'}}}
function account(){music(false);page('account',`<h1>Tài khoản</h1><div class="sec"><h2>Chuyển vườn cũ sang</h2><p>Dán bản sao lưu vào đây. Vườn cũ sẽ thay vườn đang có trên tài khoản này.</p><label for="bu">Bản sao lưu<textarea id="bu" rows="3"></textarea></label><div class="row"><button id="im">Chuyển vườn cũ sang</button><span id="bm" aria-live="polite"></span></div></div>${footer()}`);wire();$('#im').onclick=nap}
function nap(){try{const o=readBackup($('#bu').value.trim());S={...o.S,made:S.made||Date.now()};save();o.D.forEach(saveDiary);home()}catch{$('#bm').textContent='Bản sao lưu chưa đúng, chưa thay đổi gì. Ba mẹ chép lại toàn bộ nhé.'}}
const BAN='Phiên bản 8';
const newId=()=>'vuon';
/* Đọc bản sao lưu, bỏ những phần không đúng dạng */
const readBackup=t=>{const o=JSON.parse(t);if(o?.S?.v!==1||!Array.isArray(o.D))throw 0;return{S:{...fresh(),...strip(o.S),name:String(o.S.name||'Bé').slice(0,20)},D:o.D.filter(e=>e&&typeof e.x==='string'&&/^[\w-]{1,40}$/.test(e.id)).map(e=>({id:e.id,t:+e.t||0,p:String(e.p||''),q:String(e.q||'').slice(0,200),x:e.x.slice(0,900),c:String(e.c||'').slice(0,200)}))}};
function addKid(){
 music(false);let k='salamander';const old=store.cloud?Object.entries(guest.all().kids)[0]:null;
 box('add',`<h1>Trồng khu vườn của con</h1>${old?`<div class="bug"><p>Trên máy này có vườn chơi thử của ${esc(old[1].name)}. Nếu đó là vườn của con, con đưa lên tài khoản này nhé.</p><button id="mv">Đúng, đưa vườn của con lên</button></div>`:''}<div class="fb y" id="old"><button id="im0">Con đã có vườn từ trước? Chuyển sang đây</button><div id="imb" hidden style="display:grid;gap:10px;margin-top:12px"><p>Ở bản cũ, ba mẹ vào Góc của ba mẹ (hoặc Góc của mẹ), bấm "Lấy bản sao lưu", rồi dán vào đây.</p><label for="bu">Bản sao lưu<textarea id="bu" rows="3"></textarea></label><button id="im">Chuyển vườn cũ sang</button><p id="im2" aria-live="polite"></p></div></div><h3>Hoặc trồng vườn mới</h3><label for="kn">Tên gọi ở nhà của con<input id="kn" maxlength="20" autocomplete="off" placeholder="Ví dụ: Bi"></label><h3>Con chọn một bạn kỳ nhông</h3>
 <div class="row" id="ks">${[['salamander','Kỳ nhông (salamander)'],['iguana','Kỳ nhông xanh, có gai (iguana)']].map(([a,b],i)=>`<button data-k="${a}" class="opt ${i?'':'yes'}" style="flex:1 1 240px;font-size:18px" aria-pressed="${!i}">${pet(3,i?2:0,a)}${b}</button>`).join('')}</div>
 <label for="pn">Con đặt tên cho bạn ấy<input id="pn" maxlength="16" placeholder="Ví dụ: Ruby" autocomplete="off"></label><p id="am" aria-live="polite"></p><div class="row"><button class="go" id="ok">Mở cổng vườn</button></div>
 ${footer()}`);wire();
 if($('#mv'))$('#mv').onclick=()=>{const d=guest.all().diary[old[0]]||[],x=strip(old[1]);make({...fresh(),...x},d);guest.del(old[0]).catch(()=>{})};
 $('#im0').onclick=()=>{$('#imb').hidden=false;$('#bu').focus()};
 $('#ks').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;k=b.dataset.k;app.querySelectorAll('[data-k]').forEach(x=>{x.classList.toggle('yes',x===b);x.setAttribute('aria-pressed',x===b)})};
 const make=(x,d)=>{const id=newId();x.made=Date.now();x.t=Date.now();kids=[{id,...x}];store.put(id,strip(x)).catch(fail);d.forEach(e=>store.putD(id,e).catch(fail));moVuon(id)};
 $('#ok').onclick=()=>{const n=$('#kn').value.trim();if(!n){$('#am').textContent='Con điền tên gọi của mình nhé.';$('#kn').focus();return}make({...fresh(),name:cap(n),pet:{kind:k,name:cap($('#pn').value.trim()||'Ruby')},skin:k==='iguana'?2:0},[])};
 $('#im').onclick=()=>{try{const o=readBackup($('#bu').value.trim());make(o.S,o.D)}catch{$('#im2').textContent='Bản sao lưu chưa đúng. Ba mẹ chép lại toàn bộ nhé.'}}}

/* ---------- Một buổi học ---------- */
let R=null;
const frame=(step,pct,html)=>{screen('play',`<section id="play"><div class="bar"><button id="stop">Nghỉ ở đây</button><div class="track"><i style="width:${pct}%"></i></div><span>${step}</span></div><div class="card">${html}</div></section>`);$('#stop').onclick=()=>{save();R.did?finish(true):home()}};
function start(t){
 if(adopt()){home();return start(t)}
 music(false);R={t,did:0,drops:0,suns:0,before:stage(t.id),pb:petStage(),good:[]};S.last=t.id;
 const dl=due(),old=[];for(const x of dl.slice(0,2))old.push(...choose(x.id,2).map(q=>({...q,rv:x.id})));
 const m=mineQ().filter(q=>!(S.q[q.id]?.r>1));if(m.length)old.push(pick(m));
 const w=TOPICS.filter(x=>get(x.id).open).flatMap(x=>items(x.id)).filter(q=>S.q[q.id]?.w>0&&!old.some(o=>o.id===q.id));old.push(...mix(w).slice(0,5-old.length));
 R.old=old.map(q=>q.id);
 const go=()=>get(t.id).done?practice():explore();
 old.length?run('Ôn lại',old,0,18,res=>{for(const x of dl.slice(0,2)){const r=res.filter(a=>a.q.rv===x.id);if(!r.length)continue;const p=P(x.id);if(r.every(a=>a.ok)){p.rv++;p.due=day()+([1,3,7,14][p.rv]||0);R.good.push('Con vẫn nhớ "'+x.name+'" sau mấy ngày.')}else p.due=day()+1}save();go()}):go()}
function explore(again){
 const t=R.t;P(t.id).open=1;save();
 frame('Khám phá',20,`<h2>${t.name}</h2><p>Con đọc ba câu này, để ý các chữ có màu.</p><div class="ex">${t.ex.map(e=>`<div><span class="big">${rich(e[0])}</span> ${ear(e[0].replace(/\{[sbvi]:([^{}]*)\}/g,'$1'))}<small>${e[1]}</small></div>`).join('')}</div>
 <p class="row"><small><span class="s">chủ ngữ</span> &nbsp; <span class="b">be, trợ động từ</span> &nbsp; <span class="v">động từ</span> &nbsp; <span class="i">đuôi</span></small></p>
 <h3>${t.ask[0]}</h3><div class="row" id="os">${mix(t.ask[1].map((o,i)=>[o,i])).map(([o,i])=>`<button class="opt" style="font-size:18px" data-i="${i}">${esc(o)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div><div class="row"><button class="go" id="nx" hidden>Con hiểu rồi, luyện thôi</button></div>`);
 $('#os').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;if(b.dataset.i!=='0'){b.classList.add('no');b.disabled=true;fx.again();$('.fb').textContent='Con nhìn lại các chữ có màu trong ba câu trên nhé.';return}
  b.classList.add('yes');app.querySelectorAll('#os button').forEach(x=>x.disabled=true);fx.yes();$('.fb').className='fb y';$('.fb').innerHTML=`<p>${t.rule}</p><p class="fx" style="margin-top:10px">${rich(t.f)}</p>`;$('#nx').hidden=false;$('#nx').focus();const p=P(t.id);if(!p.done){p.done=1;add(2,0);R.did=1}save()};
 $('#nx').onclick=again||practice}
const add=(d,s)=>{S.drops+=d;S.suns+=s;R.drops+=d;R.suns+=s};
function practice(){
 const t=R.t;run('Luyện tập',choose(t.id,S.num,R.old),30,72,res=>{const own=res.filter(r=>!r.extra),ok=own.filter(r=>r.ok).length;R.did=1;if(ok>=Math.ceil(own.length*.8)){const p=P(t.id);if(!p.prac){p.prac=1;p.due=day()+1}}save();write()},true)}

/* Hỏi lần lượt. ok = đúng trong hai lần thử */
function run(step,qs,a,b,done,extra){
 const list=[...qs],res=[];let i=0,added=0;
 const nx=()=>{if(i>=list.length)return done(res);const q=list[i++];ask(q,step,a+(b-a)*(i-1)/list.length,(tries,shown)=>{const ok=tries<=2&&!shown;res.push({q,ok,extra:q.extra});const r=S.q[q.id]??={r:0,w:0};if(ok){r.r++;r.w=Math.max(0,r.w-1);add(tries===1?2:1,tries>1?1:0)}else{r.w=2;if(extra&&added<2){const same=choose(q.t,30,[...list.map(x=>x.id)]).find(x=>x.k===q.k);if(same){added++;list.splice(i,0,{...same,extra:1})}}}save();nx()})};nx()}
const VN=/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const HEAD={C:'Chọn từ đúng',O:'Xếp thành câu: chạm vào từng từ theo thứ tự',F:'Bắt sâu: câu này có lỗi. Con sửa lại cho đúng.',S:'Mỗi ngày hay ngay bây giờ?',L:'Nhìn hình và viết câu "đang làm"'};
function ask(q,step,pct,done){
 const t=T(q.t)||{h:'Con đọc to câu này lên. Chỗ nào nghe chưa ổn?',ok:'Con sửa đúng câu ba mẹ gửi rồi!',f:'',rule:''},ans=answers(q);let tries=0,over=false,built=[];
 const typed=q.k==='F'||q.k==='T'||q.k==='L';
 const tiles=q.k==='O'?mix(q.x[0].split(' ').map((w,i)=>({w,i}))):[];
 const body={C:()=>`<p class="big">${esc(q.x[0]).replace('___','<span id="gap">____</span>')}</p><div class="row" id="os">${mix([q.x[1],...q.x[2].split(',')]).map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`,
  S:()=>`<p class="big">${esc(q.x[0])}</p><div class="row" id="os"><button class="opt" data-o="day">Mỗi ngày</button><button class="opt" data-o="now">Ngay bây giờ</button></div>`,
  O:()=>`<p class="big" style="font-size:22px">${esc(q.x[1])}</p><div class="row tiles slot" id="sl" aria-label="Câu của con"></div><div class="row tiles" id="tl">${tiles.map((w,i)=>`<button data-i="${i}">${esc(w.w)}</button>`).join('')}</div>`,
  F:()=>`<p class="big">${esc(q.x[0])}</p>`,T:()=>`<p class="big">${esc(q.x[1])}</p>`,
  L:()=>`<div class="pic">${pet(3,S.skin,kind(),q.x[0])}</div><p>Dùng: <b class="v">${esc(q.x[1])}</b></p>`}[q.k]();
 frame(step,pct,`<h3>${q.k==='T'?esc(q.x[0]):HEAD[q.k]}</h3>${body}${typed?`<label for="in">Câu của con<input id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${q.k==='F'?esc(q.x[0].replace(/\s*\([^)]*\)/,'')):''}"></label>`:''}<div class="fb" id="fb" aria-live="polite"></div><div class="row">${typed||q.k==='O'?'<button class="go" id="ck">Xong</button>':''}<button class="go" id="nx" hidden>Tiếp tục</button>${t.f?'<button id="fo">Xem công thức</button>':''}</div>`);
 const fb=$('#fb'),formula=()=>t.f?`<p class="fx" style="margin-top:10px">${rich(t.f)}</p>`:'';
 if($('#fo'))$('#fo').onclick=()=>{fb.className='fb';fb.innerHTML=formula()};
 const full=()=>q.k==='C'?q.x[0].replace('___',q.x[1]):q.k==='S'?q.x[0]:ans[0];
 const end=(shown,note='')=>{over=true;$('#nx').hidden=false;if($('#ck'))$('#ck').hidden=true;if($('#fo'))$('#fo').hidden=true;if($('#in'))$('#in').readOnly=true;const en=full();
  if(shown){fb.className='fb';fb.innerHTML=`<p>Câu này khó thật. Mình cùng xem đáp án nhé:</p><p class="big">${esc(en)}</p><p>${t.rule}</p>`}else{fx.yes();fb.className='fb y';fb.innerHTML=`<p><b>${tries>1?'Con tự sửa được rồi! Tặng con một tia nắng.':t.ok}</b></p>${q.k!=='S'?`<p>${esc(plain(en))} ${ear(plain(en))}</p>`:''}${ans.length>1&&typed?`<p><small>Cũng đúng: ${esc(ans.find(a=>norm(a)!==norm($('#in').value)))}</small></p>`:''}${note}`}
  $('#nx').onclick=()=>done(tries,shown);setTimeout(()=>$('#nx')?.focus(),50)};
 const miss=(v,wrong)=>{fx.again();const tag=wrong?diagnose(wrong,q.k==='C'?[q.x[0].replace('___',q.x[1])]:ans):'other';if(tries===1){S.err[tag]=(S.err[tag]||0)+1;if(wrong){S.wrong.unshift({w:wrong.slice(0,160),a:full().slice(0,160),t:Date.now(),g:tag});S.wrong=S.wrong.slice(0,40)}}
  if(tries>=3)return end(true);fb.className='fb';fb.innerHTML=`<p>${tries===1?'Gần đúng rồi. ':'Mình xem công thức nhé. '}${ERR[tag]?.[1]||t.h}</p>${tries>1?formula():''}`};
 const say=x=>{fx.again();fb.className='fb';fb.textContent=x;fb.scrollIntoView({block:'nearest'})};
 /* Câu chỉ cần một từ thì gõ cả cụm hoặc cả câu cũng được */
 const whole=v=>q.k==='T'&&!/ /.test(ans[0])&&/___|…/.test(q.x[1])&&ans.some(a=>(' '+norm(q.x[1].replace(/___|…/,a))).endsWith(' '+norm(v))&&norm(v).split(' ').includes(norm(a)));
 const send=v=>{if(over)return;if(!v.trim()){say('Ô này còn trống. Con gõ câu trả lời vào rồi bấm Xong nhé.');$('#in').focus();return}if(VN.test(v)){say('Bàn phím đang bật tiếng Việt nên chữ bị thêm dấu. Con chuyển sang tiếng Anh (EN) rồi gõ lại nhé.');$('#in').focus();return}if(q.k==='F'&&norm(v)===norm(q.x[0])){fb.className='fb';fb.textContent='Câu vẫn y như cũ. Con tìm xem con sâu trốn ở chữ nào?';return}tries++;if(right(v,ans)||whole(v)){const sent=/ .*[.?!]$/.test(ans[0]);let n='';if(typed&&sent&&(!/^[A-Z]/.test(v.trim())||!/[.?!]$/.test(v.trim())))n='<p><small>Lần sau con nhớ viết hoa đầu câu và đặt dấu cuối câu nhé.</small></p>';end(false,n)}else miss(v,v)};
 if($('#os'))$('#os').onclick=e=>{const b=e.target.closest('[data-o]');if(!b||over)return;tries++;if(b.dataset.o===ans[0]){b.classList.add('yes');if($('#gap')){$('#gap').textContent=ans[0];$('#gap').className='b'}end(false)}else{b.classList.add('no');b.disabled=true;if(tries>=2&&q.k==='C'){tries=3;miss(0,'')}else if(q.k==='S'){over=true;tries=1;S.err.other=(S.err.other||0)+1;end(true)}else miss(0,q.x[0].replace('___',b.dataset.o))}};
 if(q.k==='O'){const draw=()=>{$('#sl').innerHTML=built.map((i,k)=>`<button data-k="${k}">${esc(tiles[i].w)}</button>`).join('');app.querySelectorAll('#tl button').forEach((b,i)=>b.classList.toggle('used',built.includes(i)));0};draw();
  $('#tl').onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!over){built.push(+b.dataset.i);draw()}};$('#sl').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&!over){built.splice(+b.dataset.k,1);draw()}};
  $('#ck').onclick=()=>{const v=built.map(i=>tiles[i].w).join(' '),left=tiles.length-built.length;if(over)return;if(left)return say(built.length?`Còn ${left} từ ở hàng dưới. Con chạm nốt vào các từ đó nhé.`:'Con chạm vào từng từ ở dưới, theo đúng thứ tự của câu nhé.');tries++;if(v===q.x[0])end(false);else{fx.again();if(tries>=3)return end(true);fb.className='fb';const sol=q.x[0].split(' '),n=sol.findIndex((w,i)=>w!==tiles[built[i]].w);fb.innerHTML=`<p>${n?`${n} từ đầu đúng rồi. Con xem lại từ chỗ đó nhé.`:'Từ có chữ viết hoa đứng đầu câu con nhé.'}</p>${tries>1?formula():''}`}}}
 else if($('#in')){$('#ck').onclick=()=>send($('#in').value);$('#in').onkeydown=e=>{if(e.key==='Enter'&&!over){e.preventDefault();send($('#in').value)}};$('#in').focus()}
 }

/* Góc viết */
function write(){
 const t=R.t,[vn,en,min,g]=t.w;
 frame('Góc viết',76,`<h2>${vn}</h2><p>Con viết ít nhất ${min} câu. Có thể bắt đầu bằng: <b>${esc(en)}</b></p><p class="fx">${rich(t.f)}</p><div class="row">${g.map(x=>`<span class="ov" style="background:#eef2ef;border-radius:12px;padding:6px 12px;font-size:16px">${esc(x)}</span>`).join('')}</div>
 <label for="tx">Bài của con<textarea id="tx" rows="5" maxlength="900" spellcheck="false" autocapitalize="off">${esc(S.draft?.id===t.id?S.draft.x:'')}</textarea></label>
 <div>${['Đầu câu viết hoa','Cuối câu có dấu','Câu nào cũng có động từ','Con đã đọc to lại một lần'].map((x,i)=>`<label class="ck" for="c${i}"><input type="checkbox" id="c${i}">${x}</label>`).join('')}</div>
 <div id="bugs" style="display:grid;gap:10px" aria-live="polite"></div><div class="row"><button class="go" id="ck">Kiểm tra bài</button><button id="sv" hidden>Cất vào nhật ký</button><button id="sk">Để lần sau viết</button></div>`);
 let checked=false,clean=false;const tx=$('#tx');tx.oninput=()=>{S.draft={id:t.id,x:tx.value};ls.set('nhap:'+kid,S.draft)};
 const keep=()=>{const v=tx.value.trim();const r=checkText(v);const gram=r.out.filter(o=>o[2]);if(r.n>=min&&!gram.length&&new RegExp(t.use,'i').test(v.replace(/’/g,"'")))P(t.id).use=1;saveDiary({id:'d'+Date.now().toString(36),t:Date.now(),p:t.id,q:vn,x:v,c:''});add(5,checked&&clean&&R.fixed?2:0);R.did=1;R.wrote=1;S.draft=null;ls.del('nhap:'+kid);save();oral()};
 $('#ck').onclick=()=>{const v=tx.value.trim(),b0=$('#bugs');if(!v||VN.test(v)){b0.innerHTML=`<p class="bug">${v?'Bàn phím đang bật tiếng Việt nên chữ bị thêm dấu. Con chuyển sang tiếng Anh (EN) rồi sửa lại nhé.':'Con viết vào ô ở trên trước nhé.'}</p>`;tx.focus();return}const boxes=[0,1,2,3].filter(i=>!$('#c'+i).checked).length,r=checkText(v),b=$('#bugs');
  if(r.n<min){b.innerHTML=`<p class="bug">Con có ${r.n} câu rồi. Viết thêm ${min-r.n} câu nữa nhé, thử trả lời một câu gợi ý ở trên.</p>`;return}
  if(!checked&&boxes){b.innerHTML='<p class="bug">Trước khi kiểm tra, con tự dò theo bốn ô ở trên rồi đánh dấu vào nhé.</p>';checked=true;return}
  checked=true;clean=!r.out.length;if(r.out.length){R.fixed=1;fx.again();for(const o of r.out)if(o[2]&&!R['e'+o[0]]){R['e'+o[0]]=1;S.err[o[2]]=(S.err[o[2]]||0)+1;S.wrong.unshift({w:o[0].slice(0,160),a:'',t:Date.now(),g:o[2]});S.wrong=S.wrong.slice(0,40)}b.innerHTML=r.out.slice(0,3).map(o=>`<div class="bug"><b>${esc(o[0])}</b><br>${esc(o[1])}</div>`).join('');$('#sv').hidden=false;$('#sv').textContent='Cất bài như vậy'}
  else{fx.yes();b.innerHTML='<p class="fb y"><b>Con viết đủ câu, và app không thấy lỗi nào trong các lỗi app biết tìm.</b> Con đưa ba mẹ đọc thêm nhé.</p>';$('#sv').hidden=false;$('#sv').className='go';$('#sv').textContent='Cất vào nhật ký';$('#ck').hidden=true;tx.addEventListener('input',()=>{$('#ck').hidden=false;$('#sv').hidden=true;$('#sv').className=''},{once:true})}};
 $('#sv').onclick=keep;$('#sk').onclick=oral}
function oral(){const s=pick(R.t.say);frame('Ba mẹ và con',94,`<h2>Con gọi ba mẹ lại đây nhé!</h2><p>Ba mẹ hỏi con câu này, con trả lời bằng miệng:</p><p class="big">${esc(s)}</p><p><small>Ba mẹ ơi: nếu con nói thiếu, ba mẹ chỉ cần đọc lại câu đúng một cách tự nhiên.</small></p><div class="row"><button class="go" id="a">Con nói rồi</button><button id="z">Hôm nay ba mẹ bận</button></div>`);$('#a').onclick=()=>{add(3,0);R.good.push('Con nói tiếng Anh với ba mẹ.');finish()};$('#z').onclick=()=>finish()}
function finish(early){
 S.n++;save();const st=stage(R.t.id),up=st>R.before,ps=petStage(),pu=ps>R.pb;const old=SKINS.map((_,i)=>[0,10,25,45][i]);
 const sk=old.findIndex((n,i)=>i&&S.suns>=n&&S.suns-R.suns<n);
 const nextTip={1:'Con làm xong phần khám phá là hạt nảy mầm.',2:'Con làm đúng nhiều hơn ở phần luyện tập là mầm thành cây con.',3:'Con viết được bài có dùng ngữ pháp này là cây ra hoa.',4:'Cây sẽ kết quả khi con vẫn nhớ bài sau 1, 3, 7 và 14 ngày.',5:'Cây đã có quả. Con giỏi giữ vườn lắm!'}[st]||'';
 screen('end',`<section id="play"><div class="card end"><h1>${early?'Hôm nay vậy là được rồi':'Tưới cây thôi!'}</h1><div class="t" id="tr">${tree(R.before)}</div><p id="tt">Con có thêm <b>${R.drops}</b> giọt nước${R.suns?` và <b>${R.suns}</b> tia nắng`:''}.</p><button class="go" id="wa">Tưới cây</button><div id="more" hidden style="display:grid;gap:14px;justify-items:center"></div></div></section>`);
 $('#more').style.display='none';
 $('#wa').onclick=()=>{fx.water();$('#wa').hidden=true;setTimeout(()=>{if(where!=='end')return;up&&fx.win();$('#tr').className='t grow';$('#tr').innerHTML=tree(st);$('#tt').innerHTML=(up?`<b>Cây của con lớn lên: ${STG[st].toLowerCase()}!</b> `:'')+nextTip;
  const m=$('#more');m.hidden=false;m.style.display='grid';m.innerHTML=`${R.wrote?'<p>Bài viết của con đã nằm trong nhật ký.</p>':''}${R.good.map(g=>`<p>${esc(g)}</p>`).join('')}${pu?`<h2>${R.pb?esc(S.pet.name)+' lớn thêm rồi!':'Trứng nở rồi!'}</h2><div class="t grow">${pet(ps,S.skin,kind())}</div>`:''}${sk>0?`<p><b>${esc(S.pet.name)} có màu mới.</b> Con đổi màu trong nhật ký nhé.</p>`:''}<button class="go" id="hm">Về vườn</button>`;$('#hm').onclick=home;$('#hm').focus()},900)}}

/* ---------- Nhật ký ---------- */
const dt=t=>new Date(t).toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'numeric'});
const page=(w,h)=>{screen(w,`<section id="play"><div class="bar"><button id="bk">Về vườn</button></div><div class="card">${h}</div></section>`);$('#bk').onclick=home};
function diary(){music(false);page('diary',`<h1>Nhật ký khu vườn</h1><h3>Màu của ${esc(S.pet.name)}</h3><div class="row">${SKINS.map((c,i)=>{const n=[0,10,25,45][i],ok=S.suns>=n||i===S.skin;return`<button data-c="${i}" ${ok?'':'disabled'} class="${S.skin===i?'opt yes':''}" style="width:130px;font-size:15px;${ok?'':'opacity:.55'}">${pet(3,i,kind())}${ok?(S.skin===i?'Đang chọn':'Chọn'):n+' tia nắng'}</button>`}).join('')}</div>
 ${D.length?D.map(e=>`<article class="sec"><small>${dt(e.t)} · ${T(e.p)?.name||''}</small><p><b>${esc(e.q)}</b></p><p class="ov" style="white-space:pre-wrap">${esc(e.x)}</p>${ear(e.x)}${e.c?`<p class="fb y"><small>Ba mẹ viết</small><br>${esc(e.c)}</p>`:''}</article>`).join(''):'<p class="sec">Chưa có bài nào. Viết xong một bài trong Góc viết, bài sẽ nằm ở đây để con đọc lại.</p>'}`);
 app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{S.skin=+b.dataset.c;save();diary()})}

/* ---------- Góc của ba mẹ ---------- */
function gate(){music(false);const a=12+Math.floor(Math.random()*8),b=6+Math.floor(Math.random()*3);page('gate',`<h2>Góc của ba mẹ</h2><label for="g">Ba mẹ tính giúp: ${a} × ${b} = ?<input id="g" inputmode="numeric" autocomplete="off"></label><div class="row"><button class="go" id="ok">Mở</button></div><p id="m" aria-live="polite"></p>`);const f=()=>+$('#g').value===a*b?mom():$('#m').textContent='Chưa đúng, ba mẹ thử lại nhé.';$('#ok').onclick=f;$('#g').onkeydown=e=>{if(e.key==='Enter')f()};$('#g').focus()}
function mom(){
 const er=Object.entries(S.err).filter(([k])=>k!=='other').sort((a,b)=>b[1]-a[1]).slice(0,3),mx=er[0]?.[1]||1;
 page('mom',`<h1>Góc của ba mẹ</h1><div class="fb y"><small>Việc nhỏ hôm nay, dưới 3 phút</small><p>${MOM[day()%MOM.length]}</p></div>
 <div class="sec"><h2>Ba lỗi con hay gặp nhất</h2>${er.length?`<div class="bars">${er.map(([k,n])=>`<div><span><b>${ERR[k][0]}</b> <small>${ERR[k][2]}</small></span><span>${n}</span><i style="width:${n/mx*100}%"></i></div>`).join('')}</div>`:'<p>Chưa có dữ liệu. Sau buổi đầu tiên, lỗi của con sẽ hiện ở đây.</p>'}
 ${S.wrong.length?`<details><summary>Những câu con viết hoặc chọn sai gần đây</summary>${S.wrong.slice(0,15).map(w=>`<p class="ov" style="margin-top:8px">${esc(w.w)}${w.a?`<br><small>Câu đúng: ${esc(w.a)}</small>`:''}</p>`).join('')}</details>`:''}</div>
 <div class="sec"><h2>Bài viết của con</h2>${D.length?D.slice(0,6).map(e=>`<div style="display:grid;gap:8px"><small>${dt(e.t)} · ${esc(e.q)}</small><p class="ov" style="white-space:pre-wrap">${esc(e.x)}</p><label for="k${e.id}">Lời của ba mẹ<input id="k${e.id}" data-d="${e.id}" maxlength="200" value="${esc(e.c)}" placeholder="Khen một điều cụ thể, chọn một lỗi để sửa"></label></div>`).join(''):'<p>Con chưa viết bài nào.</p>'}</div>
 <div class="sec"><h2>Lời nhắn trên chiếc lá</h2><label for="ms">Con sẽ thấy khi mở vườn<input id="ms" maxlength="140" value="${esc(S.msg)}"></label></div>
 <div class="sec"><h2>Bài cho hôm nay</h2><label for="td">Chủ điểm<select id="td"><option value="">Theo thứ tự lộ trình</option>${TOPICS.map(t=>`<option value="${t.id}" ${S.today===t.id?'selected':''}>${t.name}, ${STG[stage(t.id)].toLowerCase()}</option>`).join('')}</select></label><label for="nu">Số câu luyện mỗi buổi<select id="nu">${[5,8,12].map(n=>`<option ${S.num===n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="ck" for="mu"><input type="checkbox" id="mu" ${S.music?'checked':''}>Nhạc nền ở vườn (tự tắt khi con học)</label><label class="ck" for="ef"><input type="checkbox" id="ef" ${S.fx?'checked':''}>Tiếng chim, lá, nước</label><small>Con đã học ${S.n} buổi.</small></div>
 <div class="sec"><h2>Thêm câu con hay sai</h2><p>Mỗi buổi, một câu của ba mẹ sẽ hiện ở phần ôn cho tới khi con sửa đúng hai lần.</p><label for="w1">Câu sai của con<input id="w1" maxlength="160" autocomplete="off"></label><label for="w2">Câu đúng (nhiều cách thì cách nhau bằng dấu ;)<input id="w2" maxlength="300" autocomplete="off"></label><div class="row"><button class="go" id="ad">Thêm câu</button><span id="am" aria-live="polite"></span></div>${S.mine.map((m,i)=>`<div class="row" style="flex-wrap:nowrap;justify-content:space-between"><span class="ov">${esc(m.w)}<br><small>${esc(m.a)}</small></span><button data-x="${i}">Xóa</button></div>`).join('')}</div>
 <div class="sec"><h2>Sao lưu tiến độ</h2><p>${store.cloud?'Tiến độ đang được lưu theo tài khoản Google đang đăng nhập.':'Hiện chỉ lưu trên trình duyệt này. Ba mẹ nên chép bản sao lưu.'}</p><textarea id="bu" rows="3" aria-label="Dữ liệu sao lưu"></textarea><div class="row"><button id="ex">Lấy bản sao lưu</button><button id="im">Nạp lại từ ô trên</button><span id="bm" aria-live="polite"></span></div></div>
 <div class="sec"><h2>Xóa vườn của bé</h2><p>Xóa hết tiến độ và bài viết, không lấy lại được. Nếu còn phân vân, ba mẹ lấy bản sao lưu trước.</p><label for="dn">Gõ đúng tên "${esc(S.name)}" để xóa<input id="dn" autocomplete="off"></label><div class="row"><button id="dl">Xóa vĩnh viễn</button><span id="dm" aria-live="polite"></span></div></div>`);
 const on=(id,f)=>$(id).onchange=e=>{f(e.target);save()};
 on('#ms',e=>S.msg=e.value.trim());on('#td',e=>S.today=e.value);on('#nu',e=>S.num=+e.value);on('#mu',e=>S.music=e.checked);on('#ef',e=>S.fx=e.checked);
 app.querySelectorAll('[data-d]').forEach(i=>i.onchange=()=>{const e=D.find(x=>x.id===i.dataset.d);if(e)saveDiary({...e,c:i.value.trim()})});
 $('#ad').onclick=()=>{const w=$('#w1').value.trim(),a=$('#w2').value.split(';').map(x=>x.trim()).filter(Boolean).join(';');if(!w||!a){$('#am').textContent='Ba mẹ điền cả hai ô nhé.';return}if(right(w,a.split(';'))){$('#am').textContent='Hai câu đang giống nhau.';return}S.mine.push({w,a});save();const y=scrollY;mom();scrollTo(0,y)};
 app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{S.mine.splice(+b.dataset.x,1);save();const y=scrollY;mom();scrollTo(0,y)});
 $('#ex').onclick=async()=>{$('#bu').value=JSON.stringify({S,D});$('#bu').select();try{await navigator.clipboard.writeText($('#bu').value);$('#bm').textContent='Đã chép.'}catch{$('#bm').textContent='Ba mẹ bấm Ctrl+C để chép.'}};
 $('#im').onclick=()=>{try{const o=readBackup($('#bu').value.trim());S={...o.S,made:S.made||Date.now()};save();o.D.forEach(saveDiary);home()}catch{$('#bm').textContent='Dữ liệu chưa đúng, chưa thay đổi gì.'}};
 $('#dl').onclick=async()=>{if($('#dn').value.trim()!==S.name){$('#dm').textContent='Tên chưa khớp.';return}$('#dl').disabled=true;const id=kid;try{await store.del(id);ls.del('nhap:'+id)}catch(e){fail(e);if($('#dm'))$('#dm').textContent=warn}}}

/* ---------- Khởi động ---------- */
(async()=>{
 if(typeof firebaseConfig!=='undefined'&&firebaseConfig.projectId)try{const m=await import('./cloud.js?v=8');cloud=await m.connect(firebaseConfig);cloud.onUser(u=>{const same=user?.uid===u?.uid;user=u;if(u){if(!same||!store?.cloud)use(cloud.store)}else if(store!==guest)loginPage()});return}catch(e){console.warn(e);cloud=null}
 loginPage()})();
}
