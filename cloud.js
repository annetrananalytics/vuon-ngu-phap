/* Đăng nhập Google và lưu dữ liệu trên Firebase.
   Mỗi tài khoản Google là một khu vườn: users/{uid}, bài viết ở users/{uid}/diary */
const V='https://www.gstatic.com/firebasejs/13.5.1/';
export async function connect(cfg){
 const[A,U,F]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-auth.js'),import(V+'firebase-firestore.js')]);
 const app=A.initializeApp(cfg),auth=U.initializeAuth(app,{persistence:[U.browserLocalPersistence,U.browserSessionPersistence,U.inMemoryPersistence],popupRedirectResolver:U.browserPopupRedirectResolver});auth.languageCode='vi';
 const db=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})});
 const me=()=>F.doc(db,'users',auth.currentUser.uid),dia=()=>F.collection(db,'users',auth.currentUser.uid,'diary');
 return{
  onUser:cb=>U.onAuthStateChanged(auth,cb),
  login:()=>{const p=new U.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return U.signInWithPopup(auth,p)},
  /* Chờ gửi hết tiến độ rồi mới thoát, sau đó xóa bản lưu tạm trên máy */
  async logout(){await Promise.race([F.waitForPendingWrites(db),new Promise((_,no)=>setTimeout(()=>no(new Error('offline')),6000))]);await U.signOut(auth);try{await F.terminate(db);await F.clearIndexedDbPersistence(db)}catch{}},
  store:{cloud:true,
   watch:(cb,err)=>F.onSnapshot(me(),s=>cb(s.exists()?[{...s.data(),id:'vuon'}]:[],s.metadata.fromCache),err),
   /* Kèm email để người quản trị biết vườn nào của tài khoản nào */
   put:(id,s)=>F.setDoc(me(),{...s,mail:auth.currentUser.email||''}),
   diary:(id,cb,err)=>F.onSnapshot(dia(),s=>cb(s.docs.map(d=>d.data())),err),
   putD:(id,e)=>F.setDoc(F.doc(dia(),e.id),e),
   async del(id){const s=await F.getDocs(dia());await Promise.all(s.docs.map(d=>F.deleteDoc(d.ref)));await F.deleteDoc(me())}}}}
