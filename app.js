'use strict';
{
const $=(s,r=document)=>r.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const pick=a=>a[Math.floor(Math.random()*a.length)],mix=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt())|0;return(h>>>0).toString(36)};
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* ---------- Dữ liệu lưu ---------- */
const fresh=()=>({v:1,t:0,n:0,name:'Bé',pet:null,drops:0,suns:0,skin:0,tp:{},q:{},err:{},wrong:[],msg:'Ba mẹ chờ xem cái cây đầu tiên của con!',tests:[],opn:2,all:false,ex:null,seen:0,today:'',num:8,music:true,fx:true,mine:[],last:''});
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
const save=()=>{if(!kid)return;unsaved=0;S.t=Date.now();const x=strip(S),i=kids.findIndex(k=>k.id===kid);if(i>=0)kids[i]={id:kid,...x};store.put(kid,x).then(()=>{warn=''}).catch(fail)};
const saveDiary=e=>{const i=D.findIndex(x=>x.id===e.id);i<0?D.unshift(e):D[i]=e;return store.putD(kid,clone(e)).catch(fail)};
/* Máy khác vừa học xong thì nhận bản mới hơn, chỉ khi con đang ở vườn */
const adopt=()=>{const r=kids.find(k=>k.id===kid);if(r&&r.t>S.t){S={...fresh(),...clone(r)};delete S.id;return true}};
function use(st){offKids?.();offD?.();store=st;kid='';S=fresh();D=[];let firstTime=true;
 if(st.cloud){box('load','<h2>Đang mở cổng vườn…</h2><p id="lw" aria-live="polite"></p>');setTimeout(()=>{if(firstTime&&store===st&&$('#lw'))$('#lw').textContent='Đã đăng nhập, nhưng chưa nối được với nơi lưu tiến độ. Ba mẹ kiểm tra mạng rồi tải lại trang. Nếu vẫn vậy, người quản trị xem lại phần Firestore trong Firebase đã bấm Create database chưa.'},10000)}
 offKids=st.watch((l,cache)=>{kids=l.sort((a,b)=>(a.made||0)-(b.made||0));
  if(firstTime&&cache&&!l.length&&navigator.onLine)return;
  if(firstTime){firstTime=false;l.length?moVuon(l[0].id):addKid();return}
  if(kid&&!l.length){kid='';offD?.();addKid()}else if(!kid&&l.length)moVuon(l[0].id);else if(where==='home'&&adopt())home()},e=>{fail(e);where==='load'||where==='login'?loginPage(warn):0})}
function moVuon(id){const k=kids.find(x=>x.id===id);if(!k)return addKid();offD?.();kid=id;S={...fresh(),...clone(k)};delete S.id;S.draft=ls.get('nhap:'+id,null);D=[];migrate();
 offD=store.diary(id,d=>{D=clone(d).sort((a,b)=>b.t-a.t);if(where==='diary')diary()},fail);home()}

/* Vườn từ bản cũ: cây đang có là cây lựu, bạn thú cũ ở lại luống đầu tiên */
function migrate(){if(!S.pet||S.pet.tid||S.mig)return;S.mig=1;if(!S.skin)S.skin=4;for(const id in S.tp)if(S.tp[id].open)S.tp[id].pl??='luu';const f=TOPICS.find(t=>S.tp[t.id]?.open&&!S.tp[t.id].an);if(f){S.tp[f.id].an=S.pet.kind;S.tp[f.id].nm=S.pet.name;S.pet.tid=f.id}}
/* Kho trên tài khoản Claude, khi game chạy trong Claude */
const claudeStore=db=>{let busy=0,wait=null;const put=async(id,x)=>{if(busy){wait=[id,x];return}busy=1;try{await db.doc('garden/state').set(clone(x))}finally{busy=0;if(wait){const w=wait;wait=null;put(...w).catch(fail)}}};
 return{cloud:true,claude:true,put,watch:(cb,err)=>db.doc('garden/state').onSnapshot(s=>cb(s.exists?[{...clone(s.data()),id:'vuon'}]:[],s.metadata?.fromCache),err),
 diary:(id,cb,err)=>db.collection('diary').onSnapshot(s=>cb(s.docs.map(d=>clone(d.data()))),err),putD:(id,e)=>db.doc('diary/'+e.id).set(clone(e)),
 async del(){const s=await db.collection('diary').get();for(const d of s.docs)await db.doc('diary/'+d.id).delete();await db.doc('garden/state').delete()}}};

/* Nhật ký học theo ngày: s giây, q số câu, k số câu đúng, n số buổi. Giữ 60 ngày gần nhất.
   Chỉ tính giờ khi trang đang mở và con có chạm hoặc gõ trong 90 giây vừa rồi */
const dkey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const log=()=>{const L=S.log??={},k=dkey();if(!L[k]){L[k]={s:0,q:0,k:0,n:0};const o=Object.keys(L).sort();while(o.length>60)delete L[o.shift()]}return L[k]};
const count=(q,k)=>{const l=log();l.q+=q;l.k+=k};
let seenAt=0,unsaved=0;for(const e of['pointerdown','keydown','input'])addEventListener(e,()=>{seenAt=Date.now()},true);
setInterval(()=>{if(kid&&!document.hidden&&Date.now()-seenAt<9e4&&!['load','login','kids','add'].includes(where)){log().s+=15;unsaved+=15}},15000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&kid&&unsaved>=15)save()});

/* ---------- Âm thanh ---------- */
let ac,mus;
const ctx=()=>{try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}return ac};
function tone(f,t,d,v,type='sine',f2){const c=ctx();if(!c)return;const o=c.createOscillator(),g=c.createGain(),n=c.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(c.destination);o.start(n);o.stop(n+d+.05)}
function noise(d,v,fr){const c=ctx();if(!c)return;const b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/x.length);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fr;g.gain.value=v;s.connect(f).connect(g).connect(c.destination);s.start()}
const fx={yes(){if(S.fx){tone(1800,0,.12,.09,'sine',2700);tone(2200,.14,.14,.09,'sine',3100);tone(660,0,.3,.05);tone(990,.12,.4,.05)}},again(){if(S.fx)noise(.4,.12,2600)},water(){if(S.fx){noise(1.1,.16,900);[0,.2,.45,.7].forEach(t=>tone(700+Math.random()*500,t,.12,.05,'sine',1500))}},win(){if(S.fx)[523,659,784,1047].forEach((f,i)=>tone(f,i*.13,.5,.09,'triangle'))}};
const music=on=>{clearInterval(mus);mus=0;if(!on||!S.music||!ac)return;let i=0;const p=[262,294,330,392,440,523,587];mus=setInterval(()=>{if(document.hidden)return;if(i%8===0)tone(p[[0,3,4,3][i/8%4|0]]/2,0,3,.03);if(Math.random()<.6)tone(pick(p),0,1.6,.028,'triangle');if(Math.random()<.05)tone(2400,0,.1,.02,'sine',3000);i++},420)};
const plain=t=>t.replace(/\s*\([^)]*\)/g,'').replace(/[{}]|\b[sbvi]:/g,'');
const canSay=()=>!!tts||'speechSynthesis'in window;
async function speak(t){t=plain(t).replace(/___/g,'…');if(tts)try{await tts.speak(t,{language:'en',rate:.9});return}catch(e){if(e?.code==='busy')return}
 if('speechSynthesis'in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.85;speechSynthesis.speak(u)}}
const ear=(t,l='Nghe')=>canSay()?`<button class="ear" data-say="${esc(t)}" aria-label="Nghe câu tiếng Anh">${IC.ear}${l}</button>`:'';
document.addEventListener('click',e=>{ctx();const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say);else if(where==='home'&&!mus)music(true)});

/* ---------- Chủ điểm, cây, câu hỏi ---------- */
const CH=['','Chặng 1: Ai, be và hiện tại đơn','Chặng 2: Đang làm và đã làm','Chặng 3: Movers','Chặng 4: Flyers','Chặng 5: Luyện đề'];
const T=id=>TOPICS.find(t=>t.id===id),inCh=c=>TOPICS.filter(t=>t.ch===c),P=id=>S.tp[id]??={open:0,prac:0,use:0,rv:0,due:0};
const get=id=>S.tp[id]||{open:0,prac:0,use:0,rv:0,due:0};
const kindOf=id=>get(id).an||S.pet?.kind||'gecko',plOf=id=>get(id).pl||PLS[Math.max(0,TOPICS.findIndex(t=>t.id===id))%PLS.length];
const en=k=>ANI[k]?.en||'gecko',fill=(s,id)=>s.replace(/\{pet\}/g,en(kindOf(id)));
/* Tô màu; "a iguana" thành "an iguana" */
const an=s=>s.replace(/\b([Aa]) iguana/g,'$1n iguana');
const rich=(s,id)=>an(fill(s,id)).replace(/\{([sbvi]):([^{}]*)\}/g,'<span class="$1">$2</span>');
const passed=c=>S.tests.some(t=>t.k===c&&t.ok>=t.n*.8),openCh=c=>c<=Math.max(2,S.opn||2)||S.all||passed(c-1);
const ready=c=>inCh(c).every(t=>get(t.id).prac);
const stage=id=>{const p=get(id),n=!p.open?0:!p.done?1:!p.prac?2:!p.use?3:p.rv<4?4:5;return n>3&&passed(T(id).ch)?6:n};
const flower=id=>!!PL[plOf(id)].fl,STG=(n,id)=>[['Chưa gieo','Hạt','Mầm','Cây con','Ra hoa','Kết quả','Đã tiến hóa'],['Chưa gieo','Hạt','Mầm','Cây non','Có nụ','Nở rộ','Đã tiến hóa']][+flower(id)][n];
const plName=id=>(PL[plOf(id)].vn)+(stage(id)===6?' thần kỳ':'');
/* Con vật lớn theo chủ điểm và học dần 4 kỹ năng */
const learned=id=>{const p=get(id);return !p.done?0:!p.prac?1:!p.use?2:p.rv<4&&stage(id)<6?3:4},anStage=id=>Math.min(3,learned(id));
const petStage=()=>!S.pet?0:S.pet.tid?anStage(S.pet.tid):S.n<1?0:S.n<6?1:S.n<11?2:3,petSk=()=>!S.pet?0:S.pet.tid?learned(S.pet.tid):Math.min(4,1+Math.floor(S.n/3));
const ALL={};
const items=id=>(ALL[kindOf(id)+id]??=(t=>t.exam?(t.sets||[]).map(x=>({k:'R',x,t:id,id:id+hash(x.text)})):t.q.trim().split('\n').map(l=>{const[k,...x]=an(fill(l,id)).split('|');return{k,x,t:id,id:id+hash(l)}}))(T(id)));
const rank=q=>{const r=S.q[q.id];return !r?1:r.w>0?0:2+r.r};
function choose(id,n,not=[]){
 const pool=mix(items(id).filter(q=>!not.includes(q.id)&&!q.x.mock)).sort((a,b)=>rank(a)-rank(b)),by={};pool.forEach(q=>(by[q.k]??=[]).push(q));
 const ks=mix(Object.keys(by)).sort((a,b)=>'SCLOFT'.indexOf(a)-'SCLOFT'.indexOf(b)),out=[];
 while(out.length<n&&ks.some(k=>by[k].length))for(const k of ks)if(by[k].length&&out.length<n)out.push(by[k].shift());
 return out.sort((a,b)=>'SCLOFT'.indexOf(a.k)-'SCLOFT'.indexOf(b.k)).reduce((a,q)=>{const m=a.length;if(m>2&&a.slice(-3).every(z=>z.k===q.k))a.splice(1,0,q);else a.push(q);return a},[])}
const mineQ=()=>S.mine.map(m=>({k:'F',x:[m.w,m.a],t:'mine',id:'mine'+hash(m.w+m.a)}));
const due=()=>TOPICS.filter(t=>!t.exam&&get(t.id).prac&&get(t.id).rv<4&&get(t.id).due<=day());
/* Việc nên làm tiếp: một chủ điểm {t} hoặc bài thi cuối chặng {c} */
function next(){
 const d=S.today&&T(S.today);if(d&&!get(d.id).use)return{t:d};
 const o=[1,2,3,4,5].filter(openCh);
 for(const c of o){const u=inCh(c).find(t=>!get(t.id).prac);if(u)return{t:u};
  if(!passed(c)&&(S.opn||2)<=c+1){const l=S.tests.find(x=>x.k===c),w=l&&day()===Math.floor((l.t-new Date().getTimezoneOffset()*6e4)/864e5)&&l.by.filter(b=>b.ok<b.n*.8&&T(b.t));return w?.length?{t:T(w[0].t)}:{c}}}
 for(const c of o){const u=inCh(c).find(t=>stage(t.id)<4);if(u)return{t:u};if(!passed(c))return{c}}
 return{t:due()[0]||pick(TOPICS.filter(t=>!t.exam))}}
const answers=q=>q.k==='C'?[q.x[1]]:q.k==='O'?[q.x[0]]:q.k==='S'?[q.x[1]]:q.x[q.x.length-1].split(';');
const errOf=k=>ERR[k]||(k.startsWith('t:')&&T(k.slice(2))?[T(k.slice(2)).name,'','']:ERR.other);

/* ---------- Màn hình chính ---------- */
let act=-1;
const screen=(w,h)=>{if(dlg?.open)dlg.close();where=w;app.innerHTML=h;scrollTo(0,0)};
let wide=innerWidth;addEventListener('resize',()=>{const c=(wide<=560)!==(innerWidth<=560);wide=innerWidth;if(c&&where==='home')home()});
const sized=(s,w,h)=>s.replace('<svg ',`<svg width="${w}" height="${h}" `);
/* Câu tiếng Anh tô màu theo ngữ pháp: Ruby is climbing a tree. */
const doing=(nm,k)=>{const[v,...z]=k[1].split(' ');return`<span class="big" style="font-size:22px"><span class="s">${esc(nm)}</span> <span class="b">is</span> <span class="v">${v.slice(0,-3)}</span><span class="i">ing</span>${z.length?' '+z.join(' '):''}.</span>`};
function home(){
 if(!S.seen&&!S.n&&!S.tests.length&&!Object.keys(S.tp).length)return welcome();
 const nx=next(),t=nx.t,h=new Date().getHours(),ps=petStage(),dn=DECOR.find(d=>S.drops<d[0]),tall=innerWidth<=560;
 const back=TOPICS.filter(t=>stage(t.id)>1).sort((a,b)=>stage(b.id)-stage(a.id)).slice(0,8).map((t,i)=>`<g transform="${tall?`translate(${[398,682,540,470,612,404,690,545][i]} ${[258,254,206,214,212,196,192,176][i]}) scale(${i<2?.8:.7})`:`translate(${[250,400,560,720,880,1040,120,1130][i]} ${[262,250,256,244,238,250,270,262][i]}) scale(.72)`}">${sized(plant(stage(t.id),plOf(t.id)),160,164).replace(/<g class="aura">.*?<\/g>/,'')}</g>`)[tall?'reverse':'slice']().join('');
 const pos=tall?{ao:[[900,362],[985,350],[1060,372]],troi:[[430,150],[600,170],[700,205]],dat:[[392,340],[470,318],[590,312],[690,322]]}:{ao:[[880,362],[975,350],[1062,366]],troi:[[330,120],[160,150],[840,60]],dat:[[395,372],[500,384],[640,380],[760,372]]},put={ao:'',troi:'',dat:''},cnt={ao:0,troi:0,dat:0};
 for(const x of TOPICS){const a=get(x.id).an;if(!a||!anStage(x.id)||S.pet?.tid===x.id)continue;const w=ANI[a].home,p=pos[w][cnt[w]++];if(!p)continue;let v=sized(animal(anStage(x.id),a,'still'),240,180);if(w!=='dat')v=v.replace(/<ellipse c[^>]*fill="#0003"\/>/,'');put[w]+=`<g transform="translate(${p[0]} ${p[1]}) scale(${tall?.36:.42})">${v}</g>`}
 const dl=due(),go=t?'Vào vườn: '+t.name.replace('V-ing','V\u2011ing'):'Thi qua '+CH[nx.c].split(':')[0];
 const bed=c=>{const o=openCh(c),ts=inCh(c),tt=S.tests.filter(x=>x.k===c).sort((a,b)=>b.ok/b.n-a.ok/a.n)[0];
  if(!o)return`<div class="lock"><h3>${CH[c]}</h3><p>${ts.length} chủ điểm. Mở khi con qua bài thi ${CH[c-1].split(':')[0]}.</p></div>`;
  return`<h3>${CH[c]}</h3><div class="plots">${ts.map(x=>{const n=stage(x.id),a=get(x.id).an;return`<button class="plot ${x.id===t?.id?'on':''}" data-t="${x.id}"><div class="pp">${plant(n,plOf(x.id))}${a?animal(anStage(x.id),a,'still',S.pet?.tid===x.id?S.skin:0):''}</div><span>${x.name}</span><small>${n?STG(n,x.id):'Chưa gieo'}${dl.includes(x)?', chờ ôn':''}</small></button>`}).join('')}<button class="plot gatec ${nx.c===c?'on':''}" data-x="${c}" ${ready(c)||passed(c)?'':'disabled'}>${IC.gate}<span>${c===5?'Thi thử':'Bài thi '+CH[c].split(':')[0]}</span><small style="color:inherit">${passed(c)?'Đã qua, '+tt.ok+'/'+tt.n:tt?'Lần tốt nhất '+tt.ok+'/'+tt.n:ready(c)?'Sẵn sàng':'Luyện hết các luống để mở'}</small></button></div>`};
 screen('home',`<p id="warn" class="warn" role="status" ${warn?'':'hidden'}>${esc(warn)}</p>${store.cloud&&!store.claude&&ls.get('dongY',0)!==2?`<div class="warn" id="ntc"><b>Ba mẹ đọc giúp con:</b> người quản trị trang nay có trang xem email, ngày giờ học, tiến độ, câu sai và bài viết của các bé. Chi tiết nằm trong mục Tài khoản. <button id="nto" style="margin:6px">Ba mẹ đã đọc</button></div>`:''}<section id="scene" class="${h<5||h>=18?'night':h>=15?'eve':''}">${scene(h,S.drops,back,tall,put)}
 <div class="top"><h1>Vườn của ${esc(S.name)}</h1><div class="row"><button id="who">Tài khoản</button><span class="chip" title="Giọt nước">${IC.drop}${S.drops}</span><span class="chip" title="Tia nắng">${IC.sun}${S.suns}</span><button data-bk="">Sổ tay</button><button id="diary">Nhật ký</button><button id="mom">Góc của ba mẹ</button></div></div>
 <div class="mid"><button id="pet" aria-label="${S.pet?'Chạm để xem '+esc(S.pet.name)+' làm gì':'Quả trứng'}">${animal(ps,S.pet?.kind||'duck','',S.skin)}</button><div class="say">
 ${S.msg?`<p class="leaf"><small>Lời nhắn của ba mẹ</small><br>${esc(S.msg)}</p>`:''}
 <p id="line">${!S.pet?'Con vào một luống đất, chọn cây để trồng và bạn thú để nuôi nhé!':ps?`${esc(S.pet.name)} chờ con nãy giờ. Con chạm vào bạn ấy thử xem!`:`${esc(S.pet.name)} còn trong trứng. Học xong phần khám phá là nở!`}</p>
 <button class="go" id="go">${esc(go)}</button>${dl.length?`<p><small>Hôm nay có ${dl.length} cây chờ con ghé thăm.</small></p>`:''}</div></div></section>
 <section class="beds"><button class="bkc" data-bk="bando"><b>Bản đồ ngữ pháp</b><span>Xem cả bảng ngôi, bảng các thì và máy chia động từ</span></button><div class="row" style="justify-content:space-between"><h2>Khu vườn</h2>${dn?`<small>Thêm ${dn[0]-S.drops} giọt nước nữa, vườn có ${dn[1]}.</small>`:''}</div>
 ${S.tests.some(x=>x.k==='in')?'':`<div class="lock"><p>Con làm bài khởi động để biết nên bắt đầu từ đâu nhé. Phần nào con vững rồi, cây sẽ mọc sẵn.</p><button id="in0" style="margin-top:10px">${S.ex?.k==='in'?'Làm tiếp bài khởi động':'Làm bài khởi động'}</button></div>`}
 ${[1,2,3,4,5].map(bed).join('')}</section>`);
 if($('#nto'))$('#nto').onclick=()=>{ls.set('dongY',2);$('#ntc').remove()};$('#go').onclick=()=>t?start(t):gateTest(nx.c);$('#mom').onclick=gate;$('#diary').onclick=diary;$('#who').onclick=account;if($('#in0'))$('#in0').onclick=()=>test('in');
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const x=T(b.dataset.t);get(x.id).an?plot(x):start(x)});
 app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>gateTest(+b.dataset.x));
 $('#pet').onclick=()=>{if(!ps){$('#line').textContent='Quả trứng lắc nhẹ. Bên trong có tiếng động!';fx.again();return}act=(act+1)%petSk();const k=ANI[S.pet.kind].sk[act];$('#pet').innerHTML=animal(ps,S.pet.kind,k[0],S.skin);$('#line').innerHTML=doing(S.pet.name,k);speak(`${S.pet.name} is ${k[1]}.`)};
 music(true)}
function welcome(){S.seen=1;save();
 screen('welcome',`<section id="play"><div class="card"><h1>Chào ${esc(S.name)}!</h1><div class="tri">${[['duck','swim'],['gecko','climb'],['bird','sing']].map(([k,a])=>`<figure>${animal(3,k,a)}</figure>`).join('')}</div><p>Mỗi chủ điểm là một luống đất. Con chọn cây để trồng và bạn thú để nuôi. Con học đến đâu, cây lớn đến đó, còn bạn thú học thêm kỹ năng mới.</p><p>Trước tiên, con làm bài khởi động khoảng 15 phút. Câu nào chưa biết, con bấm "Con chưa biết". Không có điểm xấu đâu.</p><div class="row"><button class="go" id="a">Làm bài khởi động</button><button id="b">Bắt đầu từ đầu</button></div></div></section>`);
 $('#a').onclick=()=>test('in');$('#b').onclick=home}
/* Chọn cây và con vật khi mở một chủ điểm */
function choosePlot(t,cb){
 music(false);let pl=get(t.id).pl||'',a='';const had=!!get(t.id).pl,used=id=>TOPICS.some(x=>get(x.id).an===id),usedP=id=>TOPICS.some(x=>get(x.id).pl===id);
 page('choose',`<h1>${t.name}</h1>${had?`<p>Luống này đã có ${PL[pl].vn.toLowerCase()}. Con chọn thêm một bạn thú nhé.</p>`:`<h2>Con trồng cây gì?</h2><div class="pickg" id="pp">${PLS.map(k=>`<button data-p="${k}" aria-pressed="false">${plant(5,k)}<b>${PL[k].vn}</b><small>${PL[k].en}${usedP(k)?' · đã có':''}</small></button>`).join('')}</div>`}
 <h2>Con nuôi bạn nào?</h2><div class="pickg" id="aa">${Object.keys(ANI).map(k=>`<button data-a="${k}" aria-pressed="false">${animal(3,k,'still')}<b>${ANI[k].vn}</b><small>${ANI[k].en}${used(k)?' · đã có':''}</small></button>`).join('')}</div>
 <label for="pn">Con đặt tên cho bạn ấy<input id="pn" maxlength="16" autocomplete="off" placeholder="Ví dụ: Ruby"></label><p id="am" aria-live="polite"></p><div class="row"><button class="go" id="ok">Gieo hạt</button><button id="rd">Chọn giúp con</button></div>`);
 const mark=(box,k,v)=>app.querySelectorAll(box+' button').forEach(b=>{const y=b.dataset[k]===v;b.classList.toggle('yes',y);b.setAttribute('aria-pressed',y)});
 if($('#pp'))$('#pp').onclick=e=>{const b=e.target.closest('[data-p]');if(b){pl=b.dataset.p;mark('#pp','p',pl)}};
 $('#aa').onclick=e=>{const b=e.target.closest('[data-a]');if(b){a=b.dataset.a;mark('#aa','a',a);speak(ANI[a].en)}};
 $('#rd').onclick=()=>{if(!had){const f=PLS.filter(k=>!usedP(k));pl=pick(f.length?f:PLS);mark('#pp','p',pl)}const f=Object.keys(ANI).filter(k=>!used(k));a=pick(f.length?f:Object.keys(ANI));mark('#aa','a',a);$('#aa .yes').scrollIntoView({block:'center'})};
 $('#ok').onclick=()=>{if(!pl||!a){$('#am').textContent=!pl?'Con chọn một cái cây trước nhé.':'Con chọn thêm một bạn thú nhé.';return}const p=P(t.id);p.pl=pl;p.an=a;p.nm=cap($('#pn').value.trim()||pick(['Ruby','Coco','Mochi','Bơ','Miu','Tôm','Bông','Kem']));if(!S.pet)S.pet={kind:a,name:p.nm,tid:t.id};save();cb()}}
/* Trang của một luống: cây, bạn thú, kỹ năng */
function plot(t){
 music(false);const p=get(t.id),n=stage(t.id),k=learned(t.id),A=ANI[p.an],as=anStage(t.id),me=S.pet?.tid===t.id;
 page('plot',`<h1>${t.name}</h1><div class="duo"><div>${plant(n,plOf(t.id))}</div><div id="pv">${animal(as,p.an,'',me?S.skin:0)}</div></div><p id="pl" aria-live="polite"><b>${plName(t.id)}</b>: ${STG(n,t.id).toLowerCase()}. <b>${esc(p.nm)}</b> là ${A.vn.toLowerCase()}${as?'':', còn trong trứng'}.</p><p><small>${tip(t.id)}</small></p>
 <h2>Kỹ năng của ${esc(p.nm)}</h2><div class="skl">${A.sk.map((x,i)=>i<k?`<button data-s="${i}">${cap(x[2])}<br><small>${x[3]}</small></button>`:`<button disabled>Chưa học<br><small>${['Xong phần khám phá','Đúng 8 trên 10 câu luyện','Viết bài có dùng ngữ pháp này','Nhớ bài sau 14 ngày, hoặc qua bài thi chặng'][i]}</small></button>`).join('')}</div>
 <div class="row"><button class="go" id="st">Học luống này</button>${p.done?'<button id="ex">Xem lại bài giảng</button>':''}${me||!as?'':'<button id="hr">Chọn làm bạn đồng hành</button>'}</div>`);
 app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const x=A.sk[+b.dataset.s];$('#pv').innerHTML=animal(as,p.an,x[0],me?S.skin:0);$('#pl').innerHTML=doing(p.nm,x);speak(`${p.nm} can ${x[2]}. ${p.nm} is ${x[1]}.`)});
 $('#st').onclick=()=>start(t);if($('#ex'))$('#ex').onclick=()=>{R={t,did:0,drops:0,suns:0,before:n,sk:k,good:[]};explore(()=>plot(t))};
 if($('#hr'))$('#hr').onclick=()=>{S.pet={kind:p.an,name:p.nm,tid:t.id};S.skin=0;save();home()}}
const tip=id=>{const t=T(id),f=flower(id);return[ 'Con chọn cây và bạn thú để bắt đầu.','Con làm xong phần khám phá là hạt nảy mầm.','Con làm đúng nhiều hơn ở phần luyện tập là mầm thành cây con.',t.exam?'Con làm tốt thêm một bài nữa là cây ra hoa.':'Con viết được bài có dùng ngữ pháp này là cây '+(f?'có nụ.':'ra hoa.'),`${t.exam?'':'Cây sẽ '+(f?'nở rộ':'kết quả')+' khi con vẫn nhớ bài sau 1, 3, 7 và 14 ngày. '}Qua bài thi của chặng là cây tiến hóa.`,'Qua bài thi của chặng là cây tiến hóa.','Cây đã tiến hóa. Con giỏi giữ vườn lắm!'][stage(id)]};

/* ---------- Đăng nhập, chọn bé ---------- */
const box=(w,h)=>screen(w,`<section id="play"><div class="card">${h}</div></section>`);
const RIENG=`<details><summary>Trang này lưu những gì?</summary><p>Tên gọi của bé, tiến độ học, các câu làm sai và bài viết của bé. Google cho trang biết tên và email của tài khoản đăng nhập.</p><p>Trang cũng ghi ngày học, số phút học và số câu đã làm.</p><p>Mỗi tài khoản chỉ mở được dữ liệu của mình. Riêng người quản trị trang xem được email, tên gọi, ngày giờ học, tiến độ, câu sai và bài viết của các bé, để hỗ trợ và cải tiến game. Trang không có quảng cáo và không chuyển dữ liệu cho ai khác.</p><p>Ba mẹ nên dùng tên gọi ở nhà, không ghi họ tên đầy đủ, trường lớp hay địa chỉ. Ba mẹ xóa dữ liệu của bé bất cứ lúc nào trong Góc của ba mẹ.</p></details>`;
const inApp=/FBAN|FBAV|Instagram|Zalo|Line\/|MicroMessenger|TikTok/i.test(navigator.userAgent);
function loginPage(note=''){
 const has=Object.keys(guest.all().kids).length;
 box('login',`<div style="max-width:300px;justify-self:center;width:70%">${animal(3,'swan')}</div><h1 style="text-align:center">Khu vườn ngữ pháp</h1><p style="text-align:center">Trồng cây, nuôi thú và học ngữ pháp tiếng Anh từ Starters đến Flyers.</p>
 ${inApp?`<div class="bug"><b>Ba mẹ mở trang bằng Chrome hoặc Safari nhé.</b><p>Google không cho đăng nhập bên trong Zalo hay Facebook. Ba mẹ chép địa chỉ này rồi dán vào trình duyệt:</p><p class="ov"><b>${esc(location.href.split('#')[0])}</b></p><button id="cp">Chép địa chỉ</button></div>`:''}
 ${cloud?`<label class="ck" for="ag"><input type="checkbox" id="ag" ${ls.get('dongY',0)===2?'checked':''}>Ba mẹ hoặc người giám hộ đã đọc phần "Trang này lưu những gì" và đồng ý cho con lưu tiến độ học ở đây.</label><button class="go" id="gg">Đăng nhập bằng Google</button>`:`<p class="bug">${typeof firebaseConfig==='undefined'?'File config.js đang bị lỗi. Người quản trị trang dán lại khối firebaseConfig nhé.':firebaseConfig.projectId?'Chưa kết nối được tới Google. Ba mẹ kiểm tra mạng rồi tải lại trang.':'Trang chưa nối với Firebase, nên chỉ chơi thử được trên máy này.'}</p>`}
 <button id="gs">${has?'Tiếp tục vườn chơi thử trên máy này':'Chơi thử, không đăng nhập'}</button><p id="lm" class="${note?'bug':''}" aria-live="polite">${esc(note)}</p>${RIENG}<p><small>${BAN}</small></p>`);
 $('#gs').onclick=()=>use(guest);
 if($('#cp'))$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(location.href.split('#')[0]);$('#cp').textContent='Đã chép'}catch{$('#cp').textContent='Ba mẹ nhấn giữ địa chỉ để chép'}};
 if($('#gg'))$('#gg').onclick=async()=>{const m=x=>{$('#lm').className='bug';$('#lm').textContent=x};if(!$('#ag').checked)return m('Con nhờ ba mẹ đọc và đánh dấu vào ô đồng ý trước nhé.');ls.set('dongY',2);
  try{await cloud.login()}catch(e){console.warn(e);if(where!=='login')return;m({'auth/popup-closed-by-user':'Cửa sổ đăng nhập đã đóng. Con bấm lại khi sẵn sàng.','auth/cancelled-popup-request':'Cửa sổ đăng nhập đã đóng. Con bấm lại khi sẵn sàng.','auth/popup-blocked':'Trình duyệt chặn cửa sổ đăng nhập. Ba mẹ cho phép cửa sổ bật lên rồi bấm lại.','auth/unauthorized-domain':'Địa chỉ trang này chưa được thêm vào Authorized domains của Firebase.','auth/operation-not-allowed':'Firebase chưa bật đăng nhập bằng Google.','auth/configuration-not-found':'Firebase chưa bật đăng nhập bằng Google.','auth/network-request-failed':'Mạng đang chập chờn. Ba mẹ thử lại nhé.'}[e.code]||'Chưa đăng nhập được. Ba mẹ chụp dòng này gửi người quản trị: '+[e?.code,e?.name,String(e?.message||e)].filter(Boolean).join(' | ').slice(0,300))}}}
const footer=()=>`<div class="sec">${store.claude?'<p>Tiến độ đang được lưu theo tài khoản Claude.</p>':store.cloud?`<p class="ov">Đang đăng nhập: <b>${esc(user?.email)}</b></p><p>Bạn khác muốn học trên máy này thì đăng xuất trước, rồi bạn ấy đăng nhập bằng tài khoản Google của mình.</p><div class="row"><button id="lo">Đăng xuất</button><span id="lm" aria-live="polite"></span></div>`:`<p>Đang chơi thử. Tiến độ chỉ nằm trên trình duyệt này.</p><div class="row"><button id="lg">Đăng nhập để lưu lâu dài</button></div>`}${RIENG}<p><small>${BAN}</small></p></div>`;
function wire(){
 if($('#lg'))$('#lg').onclick=()=>{offKids?.();offD?.();kid='';loginPage()};
 if($('#lo'))$('#lo').onclick=async()=>{$('#lm').textContent='Đang gửi nốt tiến độ…';try{await cloud.logout();location.reload()}catch{if($('#lm'))$('#lm').textContent='Máy đang mất mạng, còn tiến độ chưa gửi. Con nối mạng rồi đăng xuất nhé.'}}}
function account(){music(false);page('account',`<h1>Tài khoản</h1><div class="sec"><h2>Tên của con</h2><label for="kn">Tên gọi ở nhà<input id="kn" maxlength="20" autocomplete="off" value="${esc(S.name)}"></label><div class="row"><button id="ks">Lưu tên</button><span id="km" aria-live="polite"></span></div></div><div class="sec"><h2>Chuyển vườn cũ sang</h2><p>Dán bản sao lưu vào đây. Vườn cũ sẽ thay vườn đang có trên tài khoản này.</p><label for="bu">Bản sao lưu<textarea id="bu" rows="3"></textarea></label><div class="row"><button id="im">Chuyển vườn cũ sang</button><span id="bm" aria-live="polite"></span></div></div>${footer()}`);wire();$('#im').onclick=nap;
 const sv=()=>{const n=$('#kn').value.trim();if(!n){$('#km').textContent='Con điền tên gọi của mình nhé.';$('#kn').focus();return}S.name=cap(n);save();$('#kn').value=S.name;$('#km').textContent=`Đã lưu. Chào ${S.name}!`};
 $('#ks').onclick=sv;$('#kn').onkeydown=e=>{if(e.key==='Enter')sv()}}
function nap(){try{const o=readBackup($('#bu').value.trim());S={...o.S,made:S.made||Date.now()};save();o.D.forEach(saveDiary);home()}catch{$('#bm').textContent='Bản sao lưu chưa đúng, chưa thay đổi gì. Ba mẹ chép lại toàn bộ nhé.'}}
const BAN='Phiên bản 12';
const newId=()=>'vuon';
/* Đọc bản sao lưu, bỏ những phần không đúng dạng */
const readBackup=t=>{const o=JSON.parse(t);if(o?.S?.v!==1||!Array.isArray(o.D))throw 0;return{S:{...fresh(),...strip(o.S),name:String(o.S.name||'Bé').slice(0,20)},D:o.D.filter(e=>e&&typeof e.x==='string'&&/^[\w-]{1,40}$/.test(e.id)).map(e=>({id:e.id,t:+e.t||0,p:String(e.p||''),q:String(e.q||'').slice(0,200),x:e.x.slice(0,900),c:String(e.c||'').slice(0,200)}))}};
function addKid(){
 music(false);const old=store.cloud?Object.entries(guest.all().kids)[0]:null;
 box('add',`<h1>Trồng khu vườn của con</h1>${old?`<div class="bug"><p>Trên máy này có vườn chơi thử của ${esc(old[1].name)}. Nếu đó là vườn của con, con đưa lên tài khoản này nhé.</p><button id="mv">Đúng, đưa vườn của con lên</button></div>`:''}<div class="fb y" id="old"><button id="im0">Con đã có vườn từ trước? Chuyển sang đây</button><div id="imb" hidden style="display:grid;gap:10px;margin-top:12px"><p>Ở bản cũ, ba mẹ vào Góc của ba mẹ (hoặc Góc của mẹ), bấm "Lấy bản sao lưu", rồi dán vào đây.</p><label for="bu">Bản sao lưu<textarea id="bu" rows="3"></textarea></label><button id="im">Chuyển vườn cũ sang</button><p id="im2" aria-live="polite"></p></div></div><h3>Hoặc trồng vườn mới</h3><label for="kn">Tên gọi ở nhà của con<input id="kn" maxlength="20" autocomplete="off" placeholder="Ví dụ: Bi"></label><p id="am" aria-live="polite"></p><div class="row"><button class="go" id="ok">Mở cổng vườn</button></div>
 ${footer()}`);wire();
 if($('#mv'))$('#mv').onclick=()=>{const d=guest.all().diary[old[0]]||[],x=strip(old[1]);make({...fresh(),...x},d);guest.del(old[0]).catch(()=>{})};
 $('#im0').onclick=()=>{$('#imb').hidden=false;$('#bu').focus()};
 const make=(x,d)=>{const id=newId();x.made=Date.now();x.t=Date.now();kids=[{id,...x}];kid=id;store.put(id,strip(x)).catch(fail);d.forEach(e=>store.putD(id,e).catch(fail));moVuon(id)};
 $('#ok').onclick=()=>{const n=$('#kn').value.trim();if(!n){$('#am').textContent='Con điền tên gọi của mình nhé.';$('#kn').focus();return}make({...fresh(),name:cap(n)},[])};
 $('#im').onclick=()=>{try{const o=readBackup($('#bu').value.trim());make(o.S,o.D)}catch{$('#im2').textContent='Bản sao lưu chưa đúng. Ba mẹ chép lại toàn bộ nhé.'}}}

/* ---------- Một buổi học ---------- */
let R=null;
const frame=(step,pct,html,stop)=>{screen('play',`<section id="play"><div class="bar"><button id="stop">Nghỉ ở đây</button><div class="track"><i style="width:${pct}%"></i></div><span>${step}</span></div><div class="card">${html}</div></section>`);$('#stop').onclick=stop||(()=>{save();R.did?finish(true):home()})};
function start(t){
 if(adopt()){home();return start(t)}
 if(!get(t.id).an)return choosePlot(t,()=>start(t));
 music(false);R={t,did:0,drops:0,suns:0,before:stage(t.id),sk:learned(t.id),good:[]};S.last=t.id;
 const dl=due(),old=[];for(const x of dl.slice(0,2))old.push(...choose(x.id,2).map(q=>({...q,rv:x.id})));
 const m=mineQ().filter(q=>!(S.q[q.id]?.r>1));if(m.length)old.push(pick(m));
 const w=TOPICS.filter(x=>get(x.id).open&&!x.exam).flatMap(x=>items(x.id)).filter(q=>S.q[q.id]?.w>0&&!old.some(o=>o.id===q.id));old.push(...mix(w).slice(0,5-old.length));
 R.old=old.map(q=>q.id);
 const go=()=>get(t.id).done?practice():explore();if(t.exam)return go();
 old.length?run('Ôn lại',old,0,18,res=>{for(const x of dl.slice(0,2)){const r=res.filter(a=>a.q.rv===x.id);if(!r.length)continue;const p=P(x.id);if(r.every(a=>a.ok)){p.rv++;p.due=day()+([1,3,7,14][p.rv]||0);R.good.push('Con vẫn nhớ "'+x.name+'" sau mấy ngày.')}else p.due=day()+1}save();go()}):go()}
/* Dựng các khối bài giảng thành trang: chữ, ví dụ, bảng */
const blocks=(l,id)=>l.map(k=>typeof k==='string'?`<p>${rich(k,id)}</p>`:k.x?`<div class="ex">${k.x.map(([a,v])=>`<div><span class="big">${rich(a,id)}</span> ${ear(fill(a,id).replace(/\{[sbvi]:([^{}]*)\}/g,'$1').replace(/<[^>]*>/g,''))}<small>${rich(v,id)}</small></div>`).join('')}</div>`:`<div class="tw" tabindex="0"><table>${k.b.map((r,i)=>`<tr>${r.map((c,j)=>i?j?`<td>${rich(c,id)}</td>`:`<th scope="row">${rich(c,id)}</th>`:`<th scope="col">${rich(c,id)}</th>`).join('')}</tr>`).join('')}</table></div>`).join('');
const LEG='<p class="row"><small><span class="s">chủ ngữ</span> &nbsp; <span class="b">be, trợ động từ</span> &nbsp; <span class="v">động từ</span> &nbsp; <span class="i">đuôi</span></small></p>';
const quizB=(l)=>`<div class="row" id="os">${mix(l.map((o,i)=>[o,i])).map(([o,i])=>`<button class="opt" style="font-size:18px" data-i="${i}">${esc(o)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
/* Mỗi bước một ý: đọc, xem bảng, trả lời một câu rồi mới sang bước sau */
function explore(again,i=0){
 const t=R.t,L=LES[t.id],n=L?.st.length||0;P(t.id).open=1;save();if(i>=n)return recap(again);
 const[nm,k,q,o,why]=L.st[i];
 frame(`Bước ${i+1} trên ${n+1}`,14+10*i/n,`<h2>${nm}</h2>${blocks(k,t.id)}${LEG}<div class="tryb"><h3>${rich(q,t.id)}</h3>${quizB(o)}</div><div class="row"><button class="go" id="nx" hidden>${i+1<n?'Bước tiếp theo':'Xem lại cả bài'}</button>${i?'<button id="pv0">Bước trước</button>':''}<button data-bk="${L.bk}">Mở sổ tay</button></div>`);
 if($('#pv0'))$('#pv0').onclick=()=>explore(again,i-1);
 $('#os').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const f=$('.fb');if(b.dataset.i!=='0'){b.classList.add('no');b.disabled=true;fx.again();f.className='fb';f.textContent='Chưa phải. Con nhìn lại phần ở trên rồi chọn lại nhé.';return}
  b.classList.add('yes');app.querySelectorAll('#os button').forEach(x=>x.disabled=true);fx.yes();f.className='fb y';f.innerHTML=`<p><b>Đúng rồi!</b> ${rich(why,t.id)}</p>`;$('#nx').hidden=false;$('#nx').focus()};
 $('#nx').onclick=()=>explore(again,i+1)}
function recap(again){
 const t=R.t,L=LES[t.id],n=L?.st.length||0;
 frame(L?`Bước ${n+1} trên ${n+1}`:'Khám phá',26,`<h2>${t.name}</h2><p>${t.exam?'Con đọc ba ví dụ này để biết mẹo làm bài.':'Cả bài gói trong mấy dòng này:'}</p>${t.exam?'':`<p class="fx">${rich(t.f,t.id)}</p>`}${blocks([{x:t.ex}],t.id)}${t.exam?'':LEG}
 ${L?.hoi?`<div class="hoi"><h3>Con có thắc mắc không?</h3>${L.hoi.map(([q,a])=>`<details><summary>${rich(q,t.id)}</summary><p>${rich(a,t.id)}</p></details>`).join('')}</div>`:''}
 <div class="tryb"><h3>${t.ask[0]}</h3>${quizB(t.ask[1])}</div><div class="row"><button class="go" id="nx" hidden>Con hiểu rồi, luyện thôi</button>${n?'<button id="pv0">Bước trước</button>':''}${L?`<button data-bk="${L.bk}">Mở sổ tay</button>`:''}</div>`);
 if($('#pv0'))$('#pv0').onclick=()=>explore(again,n-1);
 $('#os').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const f=$('.tryb .fb');if(b.dataset.i!=='0'){b.classList.add('no');b.disabled=true;fx.again();f.className='fb';f.textContent='Con nhìn lại các ví dụ ở trên nhé.';return}
  b.classList.add('yes');app.querySelectorAll('#os button').forEach(x=>x.disabled=true);fx.yes();f.className='fb y';f.innerHTML=`<p>${t.rule}</p>`;$('#nx').hidden=false;$('#nx').focus();const p=P(t.id);if(!p.done){p.done=1;add(2,0);R.did=1}save()};
 $('#nx').onclick=again||practice}

/* ---------- Sổ tay ngữ pháp: mở chồng lên trang đang học, đóng lại thì học tiếp ---------- */
let dlg=null,M={v:0,t:'htd',f:'+'};
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-bk]');if(b)book(b.dataset.bk)});
function book(id='',mt){
 if(!dlg){dlg=document.createElement('dialog');dlg.id='book';dlg.setAttribute('aria-label','Sổ tay ngữ pháp');document.body.append(dlg);dlg.onclick=e=>{if(e.target===dlg)dlg.close()}}
 if(mt)M={...M,t:mt};const k=BOOK[id],gs=[...new Set(Object.values(BOOK).map(b=>b.g))],q=x=>dlg.querySelector(x);
 dlg.innerHTML=`<div class="bkh"><button id="bx">Đóng sổ</button>${k?'<button data-bk="">Mục lục</button>':''}</div><div class="card">${k?`<h2>${k.n}</h2>${id==='bando'?mapB():id==='may'?'<div id="mc"></div>':id==='bqt'?irrB():blocks(k.k)+(k.m?`<button data-mt="${k.m}">Thử với động từ khác</button>`:'')}${k.k?LEG:''}${k.hs?`<p><small>Học kỹ hơn ở: ${k.hs.map(h=>`<b>${T(h).name}</b>`).join('; ')}</small></p>`:''}`
  :`<h2>Sổ tay ngữ pháp</h2><p>Con quên chỗ nào thì mở trang đó. Đang làm bài cũng mở được, đóng sổ là học tiếp.</p>${gs.map(g=>`<h3>${g}</h3><div class="bkl">${Object.entries(BOOK).filter(([,b])=>b.g===g).map(([i,b])=>`<button data-bk="${i}"><b>${b.n}</b><small>${b.d}</small></button>`).join('')}</div>`).join('')}`}</div>`;
 q('#bx').onclick=()=>dlg.close();dlg.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>book('may',b.dataset.mt));
 if(id==='may')mach();if(id==='bqt')q('#iq').oninput=e=>{const v=e.target.value.trim().toLowerCase();let n=0;dlg.querySelectorAll('tr[data-w]').forEach(r=>{r.hidden=!r.dataset.w.includes(v);n+=!r.hidden});q('#in0').hidden=n>0};
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;q('#bx').focus({preventScroll:true})}
function mapB(){const c=(t,a,ex,ids)=>{const on=ids.some(i=>get(i).done);return`<button data-bk="${a}" class="mp ${on?'on':''}"><b>${t}</b><span>${rich(ex)}</span><small>${on?'Con đã học':'Chưa học'}</small></button>`},E=v=>`{s:She} ${v}`;
 return`<p>Con hỏi hai câu: việc đó xảy ra <b>khi nào</b>, và là việc <b>bình thường</b> hay <b>đang dở dang</b>? Chạm vào một ô để xem cách chia từng ngôi.</p><div class="map"><i></i><b>Việc bình thường</b><b>Đang dở dang</b>
 <b>Quá khứ</b>${c('Quá khứ đơn','qkd',E('{v:play}{i:ed}'),['ped'])}${c('Quá khứ tiếp diễn','qktd',E('{b:was} {v:play}{i:ing}'),['was'])}
 <b>Hiện tại</b>${c('Hiện tại đơn','htd',E('{v:play}{i:s}'),['simple'])}${c('Hiện tại tiếp diễn','httd',E('{b:is} {v:play}{i:ing}'),['now'])}
 <b>Tương lai</b>${c('will, be going to','tl',E('{b:will} {v:play}'),['fut'])}<i></i></div>${c('Hiện tại hoàn thành','htht',E('{b:has} {v:play}{i:ed}')+' (đã từng, đã xong, không nói lúc nào)',['perf'])}
 <h3>Ba câu hỏi trước khi viết một động từ</h3><p><b>1. Khi nào?</b> Tìm từ báo hiệu (every day, now, yesterday) để chọn ô trên bản đồ.</p><p><b>2. Ai?</b> Đổi chủ ngữ về bảy từ I, you, he, she, it, we, they.</p><p><b>3. Động từ nào?</b> Có quy tắc thì thêm đuôi, bất quy tắc thì đổi hẳn chữ.</p><div class="row"><button class="go" data-bk="may">Mở máy chia động từ</button></div>`}
const irrB=()=>`<p>V1 là nguyên mẫu. V2 là quá khứ. V3 đi sau have, has. Ở quá khứ, dạng này dùng chung cho mọi ngôi.</p><label for="iq">Tìm động từ<input id="iq" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ví dụ: go"></label><div class="tw" tabindex="0"><table class="irr"><tr><th scope="col">V1</th><th scope="col">V2</th><th scope="col">V3</th><th scope="col">Nghĩa</th></tr>${IRR.map(([a,b,c,v])=>`<tr data-w="${a} ${b} ${c} ${v}"><th scope="row">${a}</th><td><span class="v">${b.replace('/',', ')}</span></td><td><span class="v">${c}</span></td><td>${v}</td></tr>`).join('')}</table></div><p id="in0" hidden>Không có trong bảng. Có thể động từ này theo quy tắc, con thêm -ed nhé.</p>`;
/* Máy chia động từ: một động từ, đủ bảy ngôi */
const WHY={'htd+':'Chỉ nhóm S (he, she, it) thêm s.','htd-':'Nhờ do, does. Nhóm S dùng doesn\'t, động từ giữ nguyên.','htd?':'Do hoặc Does đứng đầu, động từ giữ nguyên.','qkd+':'Ngôi nào cũng giống nhau.','qkd-':'didn\'t dùng cho mọi ngôi, động từ về nguyên mẫu.','qkd?':'Did đứng đầu cho mọi ngôi, động từ về nguyên mẫu.','httd':'be đổi theo ngôi: am, is, are. Động từ luôn có đuôi -ing.','qktd':'be đổi theo ngôi: was, were. Động từ luôn có đuôi -ing.','tl':'will dùng cho mọi ngôi, động từ giữ nguyên.','gt':'be đổi theo ngôi, rồi going to và động từ nguyên mẫu.','htht':'Nhóm S dùng has, còn lại dùng have. Động từ ở dạng V3.'};
function mach(){
 const box=dlg.querySelector('#mc'),v=VB[M.v],off=v[6]&&/httd|qktd/.test(M.t),be=v[0]==='be'&&/^(htd|qkd)$/.test(M.t),rw=(g,ps)=>ps.map((p,i)=>`<tr class="${isS(p)&&M.t!=='qkd'&&M.t!=='tl'?'sg':''}">${i?'':`<th scope="row" rowspan="${ps.length}">${g}</th>`}<td>${rich(sent(p,v,M.t,M.f))}</td></tr>`).join('');
 const seg=(n,l,c)=>`<div class="seg" role="group" aria-label="${n}">${l.map(([a,b])=>`<button data-${c}="${a}" aria-pressed="${String(M[c])===String(a)}">${b}</button>`).join('')}</div>`;
 box.innerHTML=`<p>Con chọn ba thứ, máy viết câu cho cả bảy ngôi.</p><h3>Động từ</h3>${seg('Động từ',VB.map((x,i)=>[i,x[0]]),'v')}<h3>Thì</h3>${seg('Thì',TN.map(x=>[x[0],x[1]]),'t')}<h3>Kiểu câu</h3>${seg('Kiểu câu',[['+','Khẳng định'],['-','Phủ định'],['?','Câu hỏi']],'f')}
 ${off?`<p class="fb">Ở mức này, be tả trạng thái nên không đi với đuôi -ing. Con chọn thì khác hoặc động từ khác nhé.</p>`:`<p class="fx"><b>Để ý:</b> ${be?(M.t==='htd'?'be có ba dạng: am, is, are. ':'be có hai dạng: was, were. ')+(M.f==='+'?'':M.f==='-'?'Thêm not sau be.':'Đưa be lên trước.'):WHY[M.t+M.f]||WHY[M.t]}</p><div class="tw" tabindex="0"><table class="mt"><tr><th scope="col">Ngôi</th><th scope="col">Câu</th></tr>${rw('1, một',['I'])}${rw('1, nhiều',['We'])}${rw('2',['You'])}${rw('3, nhiều',['They'])}${rw('3, một<br><small>(nhóm S)</small>',['He','She','It'].slice(0,/^(get up|be|go|eat|swim)$/.test(v[0])?3:2))}</table></div>`}
 <div class="tryb" id="qz"></div>`;
 for(const c of'vtf')box.querySelectorAll(`[data-${c}]`).forEach(b=>b.onclick=()=>{M[c]=c==='v'?+b.dataset.v:b.dataset[c];mach();dlg.querySelector(`[data-${c}="${M[c]}"]`)?.focus({preventScroll:true})});
 quiz()}
/* Đố con: chỉ hỏi các thì con đã mở. Mỗi câu đúng ngay lần đầu được một giọt nước, tối đa 10 giọt mỗi ngày */
function quiz(){
 const z=dlg.querySelector('#qz'),ok=[['htd','simple'],['httd','now'],['qkd','ped'],['qktd','was'],['tl','fut'],['gt','fut']].filter(x=>get(x[1]).open).map(x=>x[0]);
 const t=pick(ok.length?ok:['htd']),l=VB.filter(x=>!(x[6]&&t!=='htd'&&t!=='qkd')&&x[0]!=='have'),v=pick(l),p=pick(PS.filter(x=>x!=='It')),[a,w]=conj(p,v,t),right=[a,w].filter(Boolean).join(' '),[b,s,g]=v;
 const o={htd:v[0]==='be'?['am','is','are','be']:[b,s,'is '+b,'are '+b],httd:['is '+g,'am '+g,'are '+g,'is '+b,g],qkd:v[0]==='be'?['was','were','is','be']:['was '+b,'were '+b,s,b],qktd:['was '+g,'were '+g,'was '+b,g],tl:['will '+s,'will '+g,'wills '+b],gt:['is going to '+b,'are going to '+b,'am going to '+b,'going to '+b,'is going to '+s]}[t].filter(x=>x!==right);
 let first=true;z.innerHTML=`<h3>Đố con</h3><p class="big">${p} ____ ${v[5]} ${TN.find(x=>x[0]===t)[2]}.</p><div class="row">${mix([right,...mix(o).slice(0,3)]).map(x=>`<button class="opt" style="font-size:18px" data-o="${x}">${x}</button>`).join('')}</div><div class="fb" aria-live="polite"></div><div class="row"><button id="qn">Câu khác</button></div>`;
 z.querySelector('#qn').onclick=quiz;z.onclick=e=>{const c=e.target.closest('[data-o]');if(!c||c.disabled)return;const f=z.querySelector('.fb');if(c.dataset.o!==right){first=false;c.classList.add('no');c.disabled=true;fx.again();f.className='fb';f.innerHTML=`Con hỏi: khi nào? ${p==='I'?'':`${p} thuộc ${isS(p)?'nhóm S':'nhóm số nhiều hoặc you'}. `}${WHY[t+'+']||WHY[t]}`;return}
  c.classList.add('yes');z.querySelectorAll('[data-o]').forEach(x=>x.disabled=true);fx.yes();let m='';if(kid){const d=day();if(S.bk?.d!==d)S.bk={d,n:0};count(1,+first);if(first&&S.bk.n<10){S.bk.n++;S.drops++;m=' Con được một giọt nước.'}save()}f.className='fb y';f.innerHTML=`<p><b>Đúng rồi!</b>${m}</p><p>${rich(sent(p,v,t,'+'))}</p>`;z.querySelector('#qn').textContent='Câu tiếp theo'}}
const add=(d,s)=>{S.drops+=d;S.suns+=s;R.drops+=d;R.suns+=s};
function practice(){
 const t=R.t;if(t.story)return write();run('Luyện tập',choose(t.id,t.exam?1:S.num,R.old),30,72,res=>{const own=res.filter(r=>!r.extra),ok=own.filter(r=>r.ok).length;R.did=1;if(ok>=Math.ceil(own.length*.8)){const p=P(t.id);if(t.exam){p.prac++;if(p.prac>1){p.use=1;p.rv=4}}else if(!p.prac){p.prac=1;p.due=day()+1}}save();t.exam?oral():write()},!t.exam)}

/* Hỏi lần lượt. ok = đúng trong hai lần thử */
function run(step,qs,a,b,done,extra){
 const list=[...qs],res=[];let i=0,added=0;
 const nx=()=>{if(i>=list.length)return done(res);const q=list[i++];(q.k==='R'?askR:ask)(q,step,a+(b-a)*(i-1)/list.length,(tries,shown)=>{const ok=tries<=2&&!shown;count(1,+ok);res.push({q,ok,extra:q.extra});const r=S.q[q.id]??={r:0,w:0};if(ok){r.r++;r.w=Math.max(0,r.w-1);add(tries===1?2:1,tries>1?1:0)}else{r.w=2;if(extra&&added<2){const same=choose(q.t,30,[...list.map(x=>x.id)]).find(x=>x.k===q.k);if(same){added++;list.splice(i,0,{...same,extra:1})}}}save();nx()})};nx()}
const VN=/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const HEAD={C:'Chọn từ đúng',O:'Xếp thành câu: chạm vào từng từ theo thứ tự',F:'Bắt sâu: câu này có lỗi. Con sửa lại cho đúng.',S:'Mỗi ngày hay ngay bây giờ?',L:'Nhìn hình và viết câu "đang làm"'};
function ask(q,step,pct,done){
 const V=q.test;
 const t=T(q.t)||{h:'Con đọc to câu này lên. Chỗ nào nghe chưa ổn?',ok:'Con sửa đúng câu ba mẹ gửi rồi!',f:'',rule:''},ans=answers(q);let tries=0,over=false,built=[];
 const typed=q.k==='F'||q.k==='T'||q.k==='L';
 const tiles=q.k==='O'?mix(q.x[0].split(' ').map((w,i)=>({w,i}))):[];
 const body={C:()=>`<p class="big">${esc(q.x[0]).replace('___','<span id="gap">____</span>')}</p><div class="row" id="os">${mix([q.x[1],...q.x[2].split(',')]).map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`,
  S:()=>`<p class="big">${esc(q.x[0])}</p><div class="row" id="os"><button class="opt" data-o="day">Mỗi ngày</button><button class="opt" data-o="now">Ngay bây giờ</button></div>`,
  O:()=>`<p class="big" style="font-size:22px">${esc(q.x[1])}</p><div class="row tiles slot" id="sl" aria-label="Câu của con"></div><div class="row tiles" id="tl">${tiles.map((w,i)=>`<button data-i="${i}">${esc(w.w)}</button>`).join('')}</div>`,
  F:()=>`<p class="big">${esc(q.x[0])}</p>`,T:()=>`<p class="big">${esc(q.x[1])}</p>`,
  L:()=>`<div class="pic">${animal(3,...q.x[0].split(':'))}</div><p>Dùng: <b class="v">${esc(q.x[1])}</b></p>`}[q.k]();
 frame(step,pct,`<h3>${q.k==='T'?esc(q.x[0]):HEAD[q.k]}</h3>${body}${typed?`<label for="in">Câu của con<input id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${q.k==='F'?esc(q.x[0].replace(/\s*\([^)]*\)/,'')):''}"></label>`:''}<div class="fb" id="fb" aria-live="polite"></div><div class="row">${typed||q.k==='O'?'<button class="go" id="ck">Xong</button>':''}<button class="go" id="nx" hidden>Tiếp tục</button>${V?'<button id="fo">Con chưa biết</button>':t.f?`<button id="fo">Xem công thức</button><button data-bk="${LES[t.id]?.bk||''}">Mở sổ tay</button>`:''}</div>`,V&&home);
 const fb=$('#fb'),formula=()=>t.f?`<p class="fx" style="margin-top:10px">${rich(t.f,t.id)}</p>`:'';
 if(V)$('#fo').onclick=()=>done(0,'');else if($('#fo'))$('#fo').onclick=()=>{fb.className='fb';fb.innerHTML=formula()};
 const full=()=>q.k==='C'?q.x[0].replace('___',q.x[1]):q.k==='S'?q.x[0]:ans[0];
 const end=(shown,note='')=>{over=true;$('#nx').hidden=false;if($('#ck'))$('#ck').hidden=true;if($('#fo'))$('#fo').hidden=true;if($('#in'))$('#in').readOnly=true;const en=full();
  if(shown){fb.className='fb';fb.innerHTML=`<p>Câu này khó thật. Mình cùng xem đáp án nhé:</p><p class="big">${esc(en)}</p><p>${t.rule}</p>`}else{fx.yes();fb.className='fb y';fb.innerHTML=`<p><b>${tries>1?'Con tự sửa được rồi! Tặng con một tia nắng.':t.ok}</b></p>${q.k!=='S'?`<p>${esc(plain(en))} ${ear(plain(en))}</p>`:''}${ans.length>1&&typed?`<p><small>Cũng đúng: ${esc(ans.find(a=>norm(a)!==norm($('#in').value)))}</small></p>`:''}${note}`}
  $('#nx').onclick=()=>done(tries,shown);setTimeout(()=>$('#nx')?.focus(),50)};
 const miss=(v,wrong)=>{fx.again();const tag=wrong?diagnose(wrong,q.k==='C'?[q.x[0].replace('___',q.x[1])]:ans):'other';if(tries===1){const k=tag==='other'&&T(q.t)?'t:'+q.t:tag;S.err[k]=(S.err[k]||0)+1;if(wrong){S.wrong.unshift({w:wrong.slice(0,160),a:full().slice(0,160),t:Date.now(),g:tag});S.wrong=S.wrong.slice(0,40)}}
  if(tries>=3)return end(true);fb.className='fb';fb.innerHTML=`<p>${tries===1?'Gần đúng rồi. ':'Mình xem công thức nhé. '}${ERR[tag]?.[1]||t.h}</p>${tries>1?formula():''}`};
 const say=x=>{fx.again();fb.className='fb';fb.textContent=x;fb.scrollIntoView({block:'nearest'})};
 /* Câu chỉ cần một từ thì gõ cả cụm hoặc cả câu cũng được */
 const whole=v=>q.k==='T'&&/___|…/.test(q.x[1])&&ans.some(a=>(' '+norm(q.x[1].replace(/___|…/,a))).endsWith(' '+norm(v))&&(' '+norm(v)+' ').includes(' '+norm(a)+' '));
 const send=v=>{if(over)return;if(!v.trim()){say('Ô này còn trống. Con gõ câu trả lời vào rồi bấm Xong nhé.');$('#in').focus();return}if(VN.test(v)){say('Bàn phím đang bật tiếng Việt nên chữ bị thêm dấu. Con chuyển sang tiếng Anh (EN) rồi gõ lại nhé.');$('#in').focus();return}if(q.k==='F'&&norm(v)===norm(q.x[0])){fb.className='fb';fb.textContent='Câu vẫn y như cũ. Con tìm xem con sâu trốn ở chữ nào?';return}if(V)return done(right(v,ans)||whole(v),v);tries++;if(right(v,ans)||whole(v)){const sent=/ .*[.?!]$/.test(ans[0]);let n='';if(typed&&sent&&(!/^[A-Z]/.test(v.trim())||!/[.?!]$/.test(v.trim())))n='<p><small>Lần sau con nhớ viết hoa đầu câu và đặt dấu cuối câu nhé.</small></p>';end(false,n)}else miss(v,v)};
 if($('#os'))$('#os').onclick=e=>{const b=e.target.closest('[data-o]');if(!b||over)return;if(V)return done(b.dataset.o===ans[0],q.k==='C'?q.x[0].replace('___',b.dataset.o):b.textContent);tries++;if(b.dataset.o===ans[0]){b.classList.add('yes');if($('#gap')){$('#gap').textContent=ans[0];$('#gap').className='b'}end(false)}else{b.classList.add('no');b.disabled=true;if(tries>=2&&q.k==='C'){tries=3;miss(0,'')}else if(q.k==='S'){over=true;tries=1;S.err.other=(S.err.other||0)+1;end(true)}else miss(0,q.x[0].replace('___',b.dataset.o))}};
 if(q.k==='O'){const draw=()=>{$('#sl').innerHTML=built.map((i,k)=>`<button data-k="${k}">${esc(tiles[i].w)}</button>`).join('');app.querySelectorAll('#tl button').forEach((b,i)=>b.classList.toggle('used',built.includes(i)));0};draw();
  $('#tl').onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!over){built.push(+b.dataset.i);draw()}};$('#sl').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&!over){built.splice(+b.dataset.k,1);draw()}};
  $('#ck').onclick=()=>{const v=built.map(i=>tiles[i].w).join(' '),left=tiles.length-built.length;if(over)return;if(left)return say(built.length?`Còn ${left} từ ở hàng dưới. Con chạm nốt vào các từ đó nhé.`:'Con chạm vào từng từ ở dưới, theo đúng thứ tự của câu nhé.');if(V)return done(v===q.x[0],v);tries++;if(v===q.x[0])end(false);else{fx.again();if(tries>=3)return end(true);fb.className='fb';const sol=q.x[0].split(' '),n=sol.findIndex((w,i)=>w!==tiles[built[i]].w);fb.innerHTML=`<p>${n?`${n} từ đầu đúng rồi. Con xem lại từ chỗ đó nhé.`:'Từ có chữ viết hoa đứng đầu câu con nhé.'}</p>${tries>1?formula():''}`}}}
 else if($('#in')){$('#ck').onclick=()=>send($('#in').value);$('#in').onkeydown=e=>{if(e.key==='Enter'&&!over){e.preventDefault();send($('#in').value)}};keypad($('#in'));$('#in').focus()}
 }

/* Phím bấm trên màn hình, dùng khi bàn phím máy không gõ vào ô được */
let kbOpen=false;
function keypad(el,num){
 const box=document.createElement('div');let up=false;box.className='kbx';el.closest('label').after(box);
 el.setSelectionRange(el.value.length,el.value.length);
 const key=(k,l=k,c='',a='')=>`<button type="button" class="${c}" data-key="${esc(k)}" ${a}>${esc(l)}</button>`;
 const draw=()=>{const line=s=>`<div>${[...s].map(k=>key(up?k.toUpperCase():k)).join('')}</div>`;
  box.innerHTML=num?`<div class="kb num">${line('12345')}${line('67890')}<div>${key('del','Xóa')}</div></div>`:`<div><button type="button" data-key="open" aria-expanded="${kbOpen}">${kbOpen?'Ẩn bàn phím':'Bàn phím trên màn hình'}</button></div>${kbOpen?`<div class="kb">${line('1234567890')}${line('qwertyuiop')}${line('asdfghjkl')}<div>${key('up','Hoa','wide'+(up?' on':''),`aria-pressed="${up}"`)}${[...'zxcvbnm'].map(k=>key(up?k.toUpperCase():k)).join('')}${key('del','Xóa','wide')}</div><div>${key("'")}${key(',')}${key(' ','Dấu cách','space')}${key('.')}${key('?')}${key('!')}</div></div>`:''}`};
 draw();box.onpointerdown=e=>e.preventDefault();box.onmousedown=e=>e.preventDefault();
 box.onclick=e=>{const b=e.target.closest('[data-key]');if(!b)return;const k=b.dataset.key;
  if(k==='open'){kbOpen=!kbOpen;draw();box.querySelector('[data-key=open]').focus();return}
  if(k==='up'){up=!up;draw();return}
  if(el.readOnly)return;const s=el.selectionStart,z=el.selectionEnd;
  if(k==='del')el.setRangeText('',s===z?Math.max(0,s-1):s,z,'end');
  else{if(el.maxLength>0&&el.value.length-(z-s)>=el.maxLength)return;el.setRangeText(k,s,z,'end')}
  el.dispatchEvent(new Event('input',{bubbles:true}));if(up){up=false;draw()}}}

/* Góc viết */
const words=v=>(v.match(/[A-Za-z]+(['’][a-z]+)?/g)||[]).length;
const pics=st=>`<div class="tri">${st.map(([k,a],i)=>`<figure>${animal(3,k,a)}<figcaption>Tranh ${i+1}</figcaption></figure>`).join('')}</div>`;
function write(){
 const t=R.t,[vn,en,min,g]=t.w,st=t.story?t.stories[(get(t.id).si||0)%t.stories.length]:null;
 frame('Góc viết',76,`<h2>${vn}</h2>${st?pics(st)+`<p><small>${st.map(x=>ANI[x[0]].en).filter((x,i,a)=>a.indexOf(x)===i).map(x=>'a '+x).join(', ')}</small></p>`:''}<p>Con viết ít nhất ${min} câu.${t.exam?'':` Quên cách chia động từ thì <button data-bk="${LES[t.id]?.bk||''}" style="min-height:44px;font-size:16px;padding:4px 14px">mở sổ tay</button>`} Có thể bắt đầu bằng: <b>${esc(en)}</b></p><p class="fx">${rich(t.f,t.id)}</p><div class="row">${g.map(x=>`<span class="ov" style="background:#eef2ef;border-radius:12px;padding:6px 12px;font-size:16px">${esc(x)}</span>`).join('')}</div>
 <label for="tx">Bài của con<textarea id="tx" rows="5" maxlength="900" spellcheck="false" autocapitalize="off">${esc(S.draft?.id===t.id?S.draft.x:'')}</textarea></label>
 <div>${['Đầu câu viết hoa','Cuối câu có dấu','Câu nào cũng có động từ','Con đã đọc to lại một lần'].map((x,i)=>`<label class="ck" for="c${i}"><input type="checkbox" id="c${i}">${x}</label>`).join('')}</div>
 <div id="bugs" style="display:grid;gap:10px" aria-live="polite"></div><div class="row"><button class="go" id="ck">Kiểm tra bài</button><button id="sv" hidden>Cất vào nhật ký</button><button id="sk">Để lần sau viết</button></div>`);
 let checked=false,clean=false;const tx=$('#tx');keypad(tx);tx.oninput=()=>{S.draft={id:t.id,x:tx.value};ls.set('nhap:'+kid,S.draft)};
 const keep=()=>{const v=tx.value.trim();const r=checkText(v);const gram=r.out.filter(o=>o[2]);if(r.n>=min&&!gram.length&&new RegExp(t.use,'i').test(v.replace(/’/g,"'")))P(t.id).use=1;if(t.story){const p=P(t.id);p.si=(p.si||0)+1;p.prac=1;if(p.use)p.rv=4}saveDiary({id:'d'+Date.now().toString(36),t:Date.now(),p:t.id,q:vn,x:v,c:''});add(5,checked&&clean&&R.fixed?2:0);R.did=1;R.wrote=1;S.draft=null;ls.del('nhap:'+kid);save();oral()};
 $('#ck').onclick=()=>{const v=tx.value.trim(),b0=$('#bugs');if(!v||VN.test(v)){b0.innerHTML=`<p class="bug">${v?'Bàn phím đang bật tiếng Việt nên chữ bị thêm dấu. Con chuyển sang tiếng Anh (EN) rồi sửa lại nhé.':'Con viết vào ô ở trên trước nhé.'}</p>`;tx.focus();return}const boxes=[0,1,2,3].filter(i=>!$('#c'+i).checked).length,r=checkText(v),b=$('#bugs');
  if(r.n<min){b.innerHTML=`<p class="bug">Con có ${r.n} câu rồi. Viết thêm ${min-r.n} câu nữa nhé, thử trả lời một câu gợi ý ở trên.</p>`;return}
  if(st&&words(v)<20){b.innerHTML=`<p class="bug">Con viết được ${words(v)} từ. Đề thi cần từ 20 từ trở lên, con thêm chút nữa nhé.</p>`;return}
  if(!checked&&boxes){b.innerHTML='<p class="bug">Trước khi kiểm tra, con tự dò theo bốn ô ở trên rồi đánh dấu vào nhé.</p>';checked=true;return}
  checked=true;clean=!r.out.length;if(r.out.length){R.fixed=1;fx.again();for(const o of r.out)if(o[2]&&!R['e'+o[0]]){R['e'+o[0]]=1;S.err[o[2]]=(S.err[o[2]]||0)+1;S.wrong.unshift({w:o[0].slice(0,160),a:'',t:Date.now(),g:o[2]});S.wrong=S.wrong.slice(0,40)}b.innerHTML=r.out.slice(0,3).map(o=>`<div class="bug"><b>${esc(o[0])}</b><br>${esc(o[1])}</div>`).join('');$('#sv').hidden=false;$('#sv').textContent='Cất bài như vậy'}
  else{fx.yes();b.innerHTML='<p class="fb y"><b>Con viết đủ câu, và app không thấy lỗi nào trong các lỗi app biết tìm.</b> Con đưa ba mẹ đọc thêm nhé.</p>';$('#sv').hidden=false;$('#sv').className='go';$('#sv').textContent='Cất vào nhật ký';$('#ck').hidden=true;tx.addEventListener('input',()=>{$('#ck').hidden=false;$('#sv').hidden=true;$('#sv').className=''},{once:true})}};
 $('#sv').onclick=keep;$('#sk').onclick=oral}
function oral(){const s=pick(R.t.say);frame('Ba mẹ và con',94,`<h2>Con gọi ba mẹ lại đây nhé!</h2><p>Ba mẹ hỏi con câu này, con trả lời bằng miệng:</p><p class="big">${esc(s)}</p><p><small>Ba mẹ ơi: nếu con nói thiếu, ba mẹ chỉ cần đọc lại câu đúng một cách tự nhiên.</small></p><div class="row"><button class="go" id="a">Con nói rồi</button><button id="z">Hôm nay ba mẹ bận</button></div>`);$('#a').onclick=()=>{add(3,0);R.good.push('Con nói tiếng Anh với ba mẹ.');finish()};$('#z').onclick=()=>finish()}
function finish(early){
 const t=R.t,id=t.id,p=get(id);S.n++;log().n++;save();const st=stage(id),up=st>R.before,k=learned(id),nk=k>R.sk;
 const sk=[0,10,25,45].findIndex((n,i)=>i&&S.suns>=n&&S.suns-R.suns<n),me=S.pet?.tid===id;
 screen('end',`<section id="play"><div class="card end"><h1>${early?'Hôm nay vậy là được rồi':'Tưới cây thôi!'}</h1><div class="t" id="tr">${plant(R.before,plOf(id))}</div><p id="tt">Con có thêm <b>${R.drops}</b> giọt nước${R.suns?` và <b>${R.suns}</b> tia nắng`:''}.</p><button class="go" id="wa">Tưới cây</button><div id="more" hidden style="display:grid;gap:14px;justify-items:center"></div></div></section>`);
 $('#wa').onclick=()=>{fx.water();$('#wa').hidden=true;setTimeout(()=>{if(where!=='end')return;(up||nk)&&fx.win();$('#tr').className='t grow';$('#tr').innerHTML=plant(st,plOf(id));$('#tt').innerHTML=(up?`<b>${plName(id)} lớn lên: ${STG(st,id).toLowerCase()}!</b> `:'')+tip(id);
  const m=$('#more'),x=nk&&ANI[p.an].sk[k-1];m.hidden=false;m.innerHTML=`${x?`<h2>${R.sk?esc(p.nm)+' học được kỹ năng mới!':'Trứng nở rồi! '+esc(p.nm)+' ra đời.'}</h2><div class="t grow" style="width:min(300px,76vw)">${animal(anStage(id),p.an,x[0],me?S.skin:0)}</div><p class="big">${esc(p.nm)} <span class="b">can</span> <span class="v">${x[2]}</span>!</p>${ear(`${p.nm} can ${x[2]}!`)}`:''}${R.wrote?'<p>Bài viết của con đã nằm trong nhật ký.</p>':''}${R.good.map(g=>`<p>${esc(g)}</p>`).join('')}${sk>0?`<p><b>${esc(S.pet.name)} có màu mới.</b> Con đổi màu trong nhật ký nhé.</p>`:''}<button class="go" id="hm">Về vườn</button>`;$('#hm').onclick=home;$('#hm').focus()},900)}}

/* ---------- Bài đọc nhiều chỗ trống (dạng đề thi) ---------- */
function askR(q,step,pct,done){
 const x=q.x,V=q.test,t=T(q.t),n=x.gaps.length,bk=x.bank?mix(x.bank):[];let tries=0,first=null;
 const ctl=(i)=>{const g=x.gaps[i],o=g.b?bk:g.o?mix(g.o):null;return o?`<select id="g${i}" aria-label="Chỗ trống ${i+1}"><option value="">${i+1} …</option>${o.map(v=>`<option>${esc(v)}</option>`).join('')}</select>`:`<input id="g${i}" aria-label="Chỗ trống ${i+1}" placeholder="${i+1}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60">`};
 frame(step,pct,`<h2>${esc(V?t.name:x.title)}</h2>${x.bank?`<div class="words">${bk.map(w=>`<span>${esc(w)}</span>`).join('')}</div>`:''}<div class="read">${x.text.split('\n').map(l=>l?`<div>${esc(l).replace(/\[(\d+)\]/g,(_,d)=>ctl(d-1))}</div>`:'<br>').join('')}</div><div class="fb" id="fb" aria-live="polite"></div><div class="row"><button class="go" id="ck">Xong</button><button class="go" id="nx" hidden>Tiếp tục</button>${V?'':'<button id="fo">Xem mẹo</button>'}</div>`,V&&home);
 const fb=$('#fb'),say=(m,y)=>{fb.className='fb'+(y?' y':'');fb.innerHTML=m;fb.scrollIntoView({block:'nearest'})},el=i=>$('#g'+i),ans=i=>{const g=x.gaps[i];return g.b?[g.b]:g.o?[g.o[0]]:g.a},good=i=>x.gaps[i].a?right(el(i).value,ans(i)):el(i).value===ans(i)[0];
 if($('#fo'))$('#fo').onclick=()=>say(`<p>${t.rule}</p>`);
 $('#ck').onclick=()=>{const em=x.gaps.map((_,i)=>i).filter(i=>!el(i).value.trim());if(em.length&&!(V&&first==='skip')){if(V)first='skip';say(V?`Còn ${em.length} chỗ trống. Nếu con không biết thì bấm Xong lần nữa.`:`Còn ${em.length} chỗ trống: số ${em.map(i=>i+1).join(', ')}. Con điền nốt nhé, đoán cũng được.`);el(em[0]).focus();return}
  if(x.gaps.some((g,i)=>g.a&&VN.test(el(i).value)))return say('Bàn phím đang bật tiếng Việt nên chữ bị thêm dấu. Con chuyển sang tiếng Anh (EN) rồi sửa lại nhé.');
  const ok=x.gaps.map((_,i)=>good(i)),c=ok.filter(Boolean).length;
  if(V)return done(c,x.gaps.map((g,i)=>ok[i]?null:{w:`${i+1}. ${el(i).value||'(bỏ trống)'}`,a:ans(i)[0]}).filter(Boolean),n);
  tries++;ok.forEach((y,i)=>{el(i).className=y?'r':'x';if(y)el(i).disabled=true});
  if(c<n&&tries<2){fx.again();S.err['t:'+q.t]=(S.err['t:'+q.t]||0)+1;return say(`<p><b>Con đúng ${c} trên ${n}.</b> Con sửa các ô màu cam nhé. ${t.h}</p>`)}
  ok.forEach((y,i)=>{if(!y){el(i).insertAdjacentHTML('afterend',` <b class="v">${esc(ans(i)[0])}</b>`);el(i).disabled=true}});const y=c>=n*.8;y?fx.yes():0;add(Math.ceil(c/2),0);
  say(`<p><b>${y?t.ok:'Bài này khó.'} Con đúng ${c} trên ${n}.</b></p>${c<n?'<p>Đáp án đúng nằm cạnh các ô màu cam.</p>':''}`,y);$('#ck').hidden=true;if($('#fo'))$('#fo').hidden=true;$('#nx').hidden=false;$('#nx').onclick=()=>done(y?tries:3,!y);$('#nx').focus()}}

/* ---------- Bài test: đầu vào ('in') và cuối chặng (1 đến 5) ---------- */
const byId=(t,id)=>items(t).find(q=>q.id===id);
const testQ=(t,not=[])=>{const l=mix(items(t.id).filter(q=>'FTO'.includes(q.k)&&!not.includes(q.id)));return l.sort((a,b)=>(S.q[a.id]?.r||0)-(S.q[b.id]?.r||0))[0]};
function gateTest(c){
 music(false);const n=c===5?'44 câu trong 7 phần, khoảng 40 phút':'12 câu, khoảng 10 phút',go=S.ex?.k===c;
 page('gt',`<h1>${c===5?'Thi thử':'Bài thi '+CH[c].split(':')[0]}</h1><div style="width:140px;justify-self:center">${IC.gate}</div><p>${n}. Mỗi câu làm một lần, không có gợi ý. Con được nghỉ giữa chừng rồi làm tiếp.</p><p>Đúng từ 8 trên 10 phần là qua: ${c===5?'cả vườn Chặng 5 tiến hóa.':'các cây đã ra hoa của chặng này tiến hóa, và '+CH[c+1].split(':')[0]+' mở cửa.'} Nếu chưa qua, vườn vẫn y nguyên và con thi lại lúc nào cũng được.</p><div class="row"><button class="go" id="a">${go?'Làm tiếp':'Bắt đầu'}</button></div>`);
 $('#a').onclick=()=>test(c)}
function test(k){
 music(false);if(S.ex?.k!==k){let ids=[];if(k==='in')ids=inCh(1).map(t=>[t.id,testQ(t).id]);else if(k===5)ids=inCh(5).map(t=>[t.id,t.story?'w':items(t.id).find(q=>q.x.mock).id]);
   else{const ts=inCh(k);for(let i=0;ids.length<12;i++){const t=ts[i%ts.length],q=testQ(t,ids.map(x=>x[1]));if(q)ids.push([t.id,q.id])}ids=mix(ids)}
   S.ex={k,ids:ids.map(x=>x.join('~')),res:[],c:1,t0:Date.now()};save()}
 const E=S.ex,i=E.res.length,left=E.ids.length-i;
 if(!left){ /* bài đầu vào: đúng từ 6 trên 10 câu của chặng thì đi tiếp chặng sau */
  if(k==='in'&&E.c<4){const l=E.res.filter(r=>T(r.t).ch===E.c),ok=l.filter(r=>r.ok).length;if(ok>=l.length*.6){E.c++;E.ids.push(...inCh(E.c).map(t=>t.id+'~'+testQ(t).id));save();return test(k)}}
  return result()}
 const[tid,qid]=E.ids[i].split('~'),step=k===5?`Phần ${i+1} trên 7`:`Câu ${i+1}${k==='in'?'':' trên '+E.ids.length}`,pct=100*i/(k==='in'?31:E.ids.length);
 const put=(ok,n,bad)=>{count(n,ok);E.res.push({t:tid,ok,n,bad});save();test(k)};
 if(qid==='w')return testWrite(T(tid),step,pct,put);
 const q=byId(tid,qid);if(!q){E.ids.splice(i,1);save();return test(k)}
 if(q.k==='R')return askR({...q,test:1},step,pct,(c,bad,n)=>put(c,n,bad));
 ask({...q,test:1},step,pct,(ok,g)=>{const r=S.q[q.id]??={r:0,w:0};ok?r.r++:r.w=2;const full=q.k==='O'?q.x[0]:answers(q)[0];if(!ok&&g){const tag=diagnose(g,answers(q)),e=tag==='other'?'t:'+tid:tag;S.err[e]=(S.err[e]||0)+1;S.wrong.unshift({w:g.slice(0,160),a:full,t:Date.now(),g:tag});S.wrong=S.wrong.slice(0,40)}put(ok?1:0,1,ok?[]:[{w:g||'(con chưa biết)',a:full,q:q.k==='T'?q.x[0]+': '+q.x[1]:q.x[q.k==='O'?1:0]}])})}
function testWrite(t,step,pct,put){const st=t.stories[3];
 frame(step,pct,`<h2>${t.w[0]}</h2>${pics(st)}<label for="tx">Bài của con<textarea id="tx" rows="6" maxlength="900" spellcheck="false" autocapitalize="off"></textarea></label><p id="wc" aria-live="polite"></p><div class="row"><button class="go" id="ck">Nộp bài</button></div>`,home);
 const tx=$('#tx');keypad(tx);let warned=0;tx.oninput=()=>{$('#wc').textContent=words(tx.value)+' từ'};
 $('#ck').onclick=()=>{const v=tx.value.trim(),n=words(v);if(VN.test(v)){$('#wc').textContent='Bàn phím đang bật tiếng Việt. Con chuyển sang EN rồi sửa lại nhé.';return}if(n<20&&!warned){warned=1;$('#wc').textContent=`Mới có ${n} từ, đề cần từ 20 từ. Nếu muốn nộp luôn, con bấm Nộp bài lần nữa.`;return}if(v)saveDiary({id:'d'+Date.now().toString(36),t:Date.now(),p:t.id,q:'Thi thử: viết truyện theo tranh',x:v,c:''});const ok=n>=20&&checkText(v).n>=3;put(ok?1:0,1,ok?[]:[{w:n+' từ',a:'Từ 20 từ, ít nhất 3 câu'}])}}
function result(){
 const E=S.ex,k=E.k,ok=E.res.reduce((a,r)=>a+r.ok,0),n=E.res.reduce((a,r)=>a+r.n,0),before=k!=='in'&&passed(k),by={};E.res.forEach(r=>{const b=by[r.t]??=[0,0];b[0]+=r.ok;b[1]+=r.n});
 S.tests.unshift({k,ok,n,t:Date.now(),by:Object.entries(by).map(([t,b])=>({t,ok:b[0],n:b[1]}))});S.tests=S.tests.slice(0,30);S.ex=null;log().n++;S.drops+=k==='in'?10:20;
 let msg='',grown=[];const weak=Object.entries(by).filter(([,b])=>b[0]<b[1]*.8).map(([t])=>T(t));
 if(k==='in'){for(const[id,b]of Object.entries(by))if(b[0]===b[1]){const p=P(id);if(!p.prac){Object.assign(p,{open:1,done:1,prac:1,due:day()+1+grown.length%4});grown.push(id)}}
  for(let c=1;c<5;c++){const l=inCh(c).filter(t=>by[t.id]);if(l.length&&l.filter(t=>by[t.id][0]).length>=l.length*.7)S.opn=Math.max(S.opn||2,c+1);else break}
  const nx=next();msg=`<p>${weak.length?`Con vững ${E.res.length-weak.length} trong ${E.res.length} phần đã làm. ${nx.t?`Mình bắt đầu từ <b>${nx.t.name}</b> nhé.`:''}`:'Con vững hết các phần đã làm!'}</p>${grown.length?`<p><b>${grown.length} cây đã mọc sẵn thành cây con.</b> Con vào từng luống để chọn bạn thú.</p>`:''}`}
 else{const win=passed(k);if(!win)weak.forEach(t=>{const p=P(t.id);if(!t.exam&&p.rv<4)p.due=day()});msg=win?`<p><b>${before?'Con lại qua lần nữa!':k<5?'Con qua rồi! '+CH[k+1]+' đã mở cửa.':'Con qua bài thi thử rồi!'}</b> Các cây đã ra hoa của chặng này tiến hóa.</p>`:`<p>Con đúng ${ok} trên ${n}. Cần ${Math.ceil(n*.8)} để qua. Mình ôn lại ${weak.length>3?'mấy phần dưới đây':'<b>'+weak.map(t=>t.name).join('</b>, <b>')+'</b>'} rồi thi lại nhé.</p>`}
 save();const win=k==='in'||passed(k);win?fx.win():fx.water();
 const evo=k!=='in'&&passed(k)?inCh(k).filter(t=>stage(t.id)===6).slice(0,6):grown.slice(0,6).map(T);
 const rows=k==='in'?[1,2,3,4].map(c=>[CH[c],inCh(c).filter(t=>by[t.id]).map(t=>by[t.id])]).filter(x=>x[1].length).map(([a,l])=>[a,l.reduce((s,b)=>s+b[0],0),l.reduce((s,b)=>s+b[1],0)]):Object.entries(by).map(([t,b])=>[T(t).name,...b]);
 const bad=E.res.flatMap(r=>(r.bad||[]).map(b=>({...b,t:r.t})));
 page('result',`<h1>${k==='in'?'Kết quả bài khởi động':win?'Cả vườn chúc mừng con!':'Gần tới rồi!'}</h1>${evo.length?`<div class="pickg">${evo.map(t=>`<div class="grow">${plant(stage(t.id),plOf(t.id))}</div>`).join('')}</div>`:''}${msg}<div class="sec" style="gap:14px">${rows.map(([a,x,y])=>`<div class="tb"><b>${a}</b><span>${x} / ${y}</span><i><b style="width:${100*x/y}%"></b></i></div>`).join('')}</div>${bad.length?`<details class="sec"><summary>Xem lại ${bad.length} câu chưa đúng</summary>${bad.map(b=>`<p class="ov"><small>${T(b.t).name}${b.q?': '+esc(b.q):''}</small><br>Con làm: ${esc(b.w)}<br><b>Đúng: ${esc(b.a)}</b></p>`).join('')}</details>`:''}${k===5?'<p><small>Đây là đề tự soạn theo dạng bài Flyers, điểm chỉ để tham khảo. Câu tự điền có thể có cách viết khác cũng đúng, ba mẹ xem lại giúp con. Bài viết nằm trong nhật ký.</small></p>':''}<button class="go" id="hm">Về vườn</button>`);$('#hm').onclick=home}

/* ---------- Nhật ký ---------- */
const dt=t=>new Date(t).toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'numeric'});
const page=(w,h)=>{screen(w,`<section id="play"><div class="bar"><button id="bk">Về vườn</button></div><div class="card">${h}</div></section>`);$('#bk').onclick=home};
function diary(){music(false);page('diary',`<h1>Nhật ký khu vườn</h1>${S.pet?`<h3>Màu của ${esc(S.pet.name)}</h3><div class="row">`:'<div class="row">'}${!S.pet?'':SKINS.map((c,i)=>{if(i===4&&!S.mig)return'';const n=[0,10,25,45,0][i],ok=S.suns>=n||i===S.skin;return`<button data-c="${i}" ${ok?'':'disabled'} class="${S.skin===i?'opt yes':''}" style="width:130px;font-size:15px;${ok?'':'opacity:.55'}">${animal(3,S.pet.kind,'still',i)}${ok?(S.skin===i?'Đang chọn':'Chọn'):n+' tia nắng'}</button>`}).join('')}</div>
 ${D.length?D.map(e=>`<article class="sec"><small>${dt(e.t)} · ${T(e.p)?.name||''}</small><p><b>${esc(e.q)}</b></p><p class="ov" style="white-space:pre-wrap">${esc(e.x)}</p>${ear(e.x)}${e.c?`<p class="fb y"><small>Ba mẹ viết</small><br>${esc(e.c)}</p>`:''}</article>`).join(''):'<p class="sec">Chưa có bài nào. Viết xong một bài trong Góc viết, bài sẽ nằm ở đây để con đọc lại.</p>'}`);
 app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{S.skin=+b.dataset.c;save();diary()})}

/* ---------- Góc của ba mẹ ---------- */
function gate(){music(false);const a=12+Math.floor(Math.random()*8),b=6+Math.floor(Math.random()*3);page('gate',`<h2>Góc của ba mẹ</h2><label for="g">Ba mẹ tính giúp: ${a} × ${b} = ?<input id="g" inputmode="numeric" autocomplete="off"></label><div class="row"><button class="go" id="ok">Mở</button></div><p id="m" aria-live="polite"></p>`);const f=()=>+$('#g').value===a*b?mom():$('#m').textContent='Chưa đúng, ba mẹ thử lại nhé.';$('#ok').onclick=f;$('#g').onkeydown=e=>{if(e.key==='Enter')f()};keypad($('#g'),true);$('#g').focus()}
function mom(){
 const er=Object.entries(S.err).filter(([k])=>k!=='other'&&(ERR[k]||T(k.slice(2)))).sort((a,b)=>b[1]-a[1]).slice(0,3),mx=er[0]?.[1]||1;
 page('mom',`<h1>Góc của ba mẹ</h1><div class="fb y"><small>Việc nhỏ hôm nay, dưới 3 phút</small><p>${MOM[day()%MOM.length]}</p></div>
 <div class="sec"><h2>Ba lỗi con hay gặp nhất</h2>${er.length?`<div class="bars">${er.map(([k,n])=>`<div><span><b>${errOf(k)[0]}</b> <small>${errOf(k)[2]}</small></span><span>${n}</span><i style="width:${n/mx*100}%"></i></div>`).join('')}</div>`:'<p>Chưa có dữ liệu. Sau buổi đầu tiên, lỗi của con sẽ hiện ở đây.</p>'}
 ${S.wrong.length?`<details><summary>Những câu con viết hoặc chọn sai gần đây</summary>${S.wrong.slice(0,15).map(w=>`<p class="ov" style="margin-top:8px">${esc(w.w)}${w.a?`<br><small>Câu đúng: ${esc(w.a)}</small>`:''}</p>`).join('')}</details>`:''}</div>
 <div class="sec"><h2>Kết quả các bài test</h2>${S.tests.length?S.tests.slice(0,8).map(x=>`<div class="tb"><span><b>${x.k==='in'?'Bài khởi động':x.k===5?'Thi thử':'Bài thi '+CH[x.k].split(':')[0]}</b> <small>${dt(x.t)}</small></span><span>${x.ok} / ${x.n}</span><i><b style="width:${100*x.ok/x.n}%"></b></i></div>${x.by.some(b=>b.ok<b.n*.8)?`<p><small>Cần ôn: ${x.by.filter(b=>b.ok<b.n*.8&&T(b.t)).map(b=>T(b.t).name).join('; ')}</small></p>`:''}`).join(''):'<p>Con chưa làm bài test nào.</p>'}<div class="row"><button id="t0">${S.tests.some(x=>x.k==='in')?'Cho con làm lại bài khởi động':'Cho con làm bài khởi động'}</button></div><label class="ck" for="al"><input type="checkbox" id="al" ${S.all?'checked':''}>Mở tất cả các chặng, không cần qua bài thi</label></div>
 <div class="sec"><h2>Bài viết của con</h2>${D.length?D.slice(0,6).map(e=>`<div style="display:grid;gap:8px"><small>${dt(e.t)} · ${esc(e.q)}</small><p class="ov" style="white-space:pre-wrap">${esc(e.x)}</p><label for="k${e.id}">Lời của ba mẹ<input id="k${e.id}" data-d="${e.id}" maxlength="200" value="${esc(e.c)}" placeholder="Khen một điều cụ thể, chọn một lỗi để sửa"></label></div>`).join(''):'<p>Con chưa viết bài nào.</p>'}</div>
 <div class="sec"><h2>Lời nhắn trên chiếc lá</h2><label for="ms">Con sẽ thấy khi mở vườn<input id="ms" maxlength="140" value="${esc(S.msg)}"></label></div>
 <div class="sec"><h2>Bài cho hôm nay</h2><label for="td">Chủ điểm<select id="td"><option value="">Theo thứ tự lộ trình</option>${TOPICS.map(t=>`<option value="${t.id}" ${S.today===t.id?'selected':''}>${CH[t.ch].split(':')[0]}: ${t.name}</option>`).join('')}</select></label><label for="nu">Số câu luyện mỗi buổi<select id="nu">${[5,8,12].map(n=>`<option ${S.num===n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="ck" for="mu"><input type="checkbox" id="mu" ${S.music?'checked':''}>Nhạc nền ở vườn (tự tắt khi con học)</label><label class="ck" for="ef"><input type="checkbox" id="ef" ${S.fx?'checked':''}>Tiếng chim, lá, nước</label><small>Con đã học ${S.n} buổi.</small></div>
 <div class="sec"><h2>Thêm câu con hay sai</h2><p>Mỗi buổi, một câu của ba mẹ sẽ hiện ở phần ôn cho tới khi con sửa đúng hai lần.</p><label for="w1">Câu sai của con<input id="w1" maxlength="160" autocomplete="off"></label><label for="w2">Câu đúng (nhiều cách thì cách nhau bằng dấu ;)<input id="w2" maxlength="300" autocomplete="off"></label><div class="row"><button class="go" id="ad">Thêm câu</button><span id="am" aria-live="polite"></span></div>${S.mine.map((m,i)=>`<div class="row" style="flex-wrap:nowrap;justify-content:space-between"><span class="ov">${esc(m.w)}<br><small>${esc(m.a)}</small></span><button data-x="${i}">Xóa</button></div>`).join('')}</div>
 <div class="sec"><h2>Sao lưu tiến độ</h2><p>${store.cloud?'Tiến độ đang được lưu theo tài khoản đang đăng nhập.':'Hiện chỉ lưu trên trình duyệt này. Ba mẹ nên chép bản sao lưu.'}</p><textarea id="bu" rows="3" aria-label="Dữ liệu sao lưu"></textarea><div class="row"><button id="ex">Lấy bản sao lưu</button><button id="im">Nạp lại từ ô trên</button><span id="bm" aria-live="polite"></span></div></div>
 <div class="sec"><h2>Xóa vườn của bé</h2><p>Xóa hết tiến độ và bài viết, không lấy lại được. Nếu còn phân vân, ba mẹ lấy bản sao lưu trước.</p><label for="dn">Gõ đúng tên "${esc(S.name)}" để xóa<input id="dn" autocomplete="off"></label><div class="row"><button id="dl">Xóa vĩnh viễn</button><span id="dm" aria-live="polite"></span></div></div>`);
 const on=(id,f)=>$(id).onchange=e=>{f(e.target);save()};
 on('#ms',e=>S.msg=e.value.trim());on('#td',e=>S.today=e.value);on('#nu',e=>S.num=+e.value);on('#mu',e=>S.music=e.checked);on('#ef',e=>S.fx=e.checked);on('#al',e=>S.all=e.checked);$('#t0').onclick=()=>test('in');
 app.querySelectorAll('[data-d]').forEach(i=>i.onchange=()=>{const e=D.find(x=>x.id===i.dataset.d);if(e)saveDiary({...e,c:i.value.trim()})});
 $('#ad').onclick=()=>{const w=$('#w1').value.trim(),a=$('#w2').value.split(';').map(x=>x.trim()).filter(Boolean).join(';');if(!w||!a){$('#am').textContent='Ba mẹ điền cả hai ô nhé.';return}if(right(w,a.split(';'))){$('#am').textContent='Hai câu đang giống nhau.';return}S.mine.push({w,a});save();const y=scrollY;mom();scrollTo(0,y)};
 app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{S.mine.splice(+b.dataset.x,1);save();const y=scrollY;mom();scrollTo(0,y)});
 $('#ex').onclick=async()=>{$('#bu').value=JSON.stringify({S,D});$('#bu').select();try{await navigator.clipboard.writeText($('#bu').value);$('#bm').textContent='Đã chép.'}catch{$('#bm').textContent='Ba mẹ bấm Ctrl+C để chép.'}};
 $('#im').onclick=()=>{try{const o=readBackup($('#bu').value.trim());S={...o.S,made:S.made||Date.now()};save();o.D.forEach(saveDiary);home()}catch{$('#bm').textContent='Dữ liệu chưa đúng, chưa thay đổi gì.'}};
 $('#dl').onclick=async()=>{if($('#dn').value.trim()!==S.name){$('#dm').textContent='Tên chưa khớp.';return}$('#dl').disabled=true;const id=kid;try{await store.del(id);ls.del('nhap:'+id)}catch(e){fail(e);if($('#dm'))$('#dm').textContent=warn}}}

/* ---------- Khởi động ---------- */
(async()=>{
 if(window.claude?.use){window.claude.use('tts').then(x=>{tts=x}).catch(()=>{});const slow=setTimeout(()=>use(guest),12000);let d=null;try{d=await window.claude.use('db')}catch{}clearTimeout(slow);return use(d?claudeStore(d):guest)}
 if(typeof firebaseConfig!=='undefined'&&firebaseConfig.projectId)try{const m=await import('./cloud.js?v=12');cloud=await m.connect(firebaseConfig);cloud.onUser(u=>{const same=user?.uid===u?.uid;user=u;if(u){if(!same||!store?.cloud)use(cloud.store)}else if(store!==guest)loginPage()});return}catch(e){console.warn(e);cloud=null}
 loginPage()})();
}
