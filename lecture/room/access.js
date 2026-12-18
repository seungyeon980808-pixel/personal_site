const CONFIG = {
  apiKey: "AIzaSyAbHRNi10RttJNoLJCuxZQHucwp5Vttn90",
  authDomain: "edunote-96bd7.firebaseapp.com",
  projectId: "edunote-96bd7",
  storageBucket: "edunote-96bd7.firebasestorage.app",
  messagingSenderId: "769455023609",
  appId: "1:769455023609:web:3cdaa733ef3bf47aaa0928",
  measurementId: "G-X5PJX6XHYP",
};

// The tab remembers where to check, never whether to grant access.
async function verifyLecture(expected){
 try{
  const {room,teacher}=JSON.parse(sessionStorage.getItem('lectureAccess')||'{}')
  if(!/^\d{4}$/.test(room)||expected&&room!==expected)return false
  const [app,A,F]=await Promise.all(['app','auth','firestore'].map(m=>import('https://www.gstatic.com/firebasejs/12.14.0/firebase-'+m+'.js')))
  const personal=!teacher&&room==='1219'&&sessionStorage.personal19
  const instance=app.initializeApp(CONFIG,teacher?'trainingTeacher':personal||'trainingGuest')
  const auth=A.getAuth(instance)
  await A.setPersistence(auth,personal?A.browserLocalPersistence:A.browserSessionPersistence)
  await auth.authStateReady()
  if(!auth.currentUser)return false
  const db=F.getFirestore(instance)
  const read=(...path)=>F.getDocFromServer(F.doc(db,'trainingRooms',...path))
  const active=(await read(room)).data()
  if(!active?.open)return false
  if(teacher){await read('access');return true}
  return (await read(room,'runs',active.run,'participants',auth.currentUser.uid)).exists()
 }catch{return false}
}
function requireLecture(expected){
 const root=document.documentElement
 root.style.display='none'
 return verifyLecture(expected).then(ok=>{
  if(!ok){location.replace('/lecture/');return false}
  root.style.removeProperty('display')
  return true
 })
}
