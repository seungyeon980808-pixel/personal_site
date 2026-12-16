// Separate Auth sessions keep the teacher and the learner independent on one computer.
const sdk='https://www.gstatic.com/firebasejs/12.14.0/'
const meta={title:'예쁜 것보다 불편하지 않은 것',org:'서울특별시교육청',design:true,topics:deck.map(x=>x.title)}
const publicLink=new URL('./',location.href).href
let refreshList=()=>{},auth,db,A,F,roomRef,peopleRef,myRef,activeRoom,off=[],heartbeat,expiry,onlineTick
const issue=e=>console.warn('연수실',e.code||e.message)
function card(body){
 if($('box').open)$('box').close()
 document.body.className=''
 $('app').className=''
 $('app').innerHTML='<div class=gate><section class=gateBox><div class=keyIcon>'+emblem+modeSelect()+'</div>'+body+'<p role=status id=status></p></section></div>'
}
function authGate(msg=''){
 card(`<h1>강사 로그인</h1><p>등록된 강사 계정으로 로그인해 주세요.</p>
 <button class="green full space" id=google>Google로 로그인</button><a class="full space" href="./">수강생 입장</a>`)
 $('status').textContent=msg
 $('google').onclick=async()=>{
  $('google').disabled=true
  try{
   const provider=new A.GoogleAuthProvider()
   provider.setCustomParameters({prompt:'select_account'})
   await A.signInWithPopup(auth,provider)
   await teacherStart()
  }catch(e){issue(e);authGate(e.code==='auth/popup-closed-by-user'?'로그인을 취소했습니다.':'로그인할 수 없습니다. 팝업 허용과 네트워크를 확인해 주세요.')}
 }
}
async function teacherStart(){
 if(!auth.currentUser)return authGate()
 try{await F.getDocFromServer(F.doc(db,'trainingRooms','access'))}
 catch(e){
  issue(e)
  if(e.code==='permission-denied')await A.signOut(auth)
  return authGate(e.code==='permission-denied'?'강사 권한이 없는 계정입니다.':'강사 권한을 확인할 수 없습니다. 다시 시도해 주세요.')
 }
 if(pathCode&&/^\d{4}$/.test(pathCode)){
  code=pathCode
  const current=await loadRoom(code)
  if(current){
   if(hostView)return reviewDesk()
   return connect()
  }
 }
 card('<h1>담당 연수 확인 중</h1>')
 const assignment=(await F.getDocFromServer(F.doc(db,'trainingCourses','design'))).data()
 if(!/^\d{4}$/.test(assignment?.code||'')){
  card('<h1>연결된 연수가 없습니다</h1><button class="full space" onclick="logout()">로그아웃</button>')
  return
 }
 const number=assignment.code
 const rooms=await currentRooms()
 const active=rooms.find(r=>r.code===number)
 const others=rooms.filter(r=>r.code!==number)
 card(`<div class="assigned">
 <div class="courseOwner">내 연수 · 박승연 강사</div>
 <div class="courseNumber"><span>연수 번호</span><strong>${number}</strong></div>
 <h1>${esc(meta.title)}</h1>
 <p class="courseMeta">${esc(meta.org)} · 3차시</p>
 <div class="courseState">${active?'진행 중 · 등록 '+active.count+'명<br>'+ (active.n+1)+'장 · '+esc(meta.topics[active.n]):'시작 전 · 새 회차는 빈 명단으로 시작합니다.'}</div>
 <button id="openCourse" class="green full">${active?'강의 이어가기':'연수 시작'}</button>
 <button id="shareCourse" class="full space">수강생 초대 링크 복사</button>
 <small class="courseExpiry">${active?'서울 시간 '+new Date(active.started+14400000).toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit'})+'까지 참여 가능':'시작 후 4시간 동안 참여할 수 있습니다.'}</small>
 ${others.length?'<details class="newRoom"><summary>다른 진행 중인 방 ('+others.length+')</summary><div class="roomPicker">'+others.map(roomLink).join('')+'</div></details>':''}
 <button class="btn gh full space" onclick="logout()">로그아웃</button></div>`)
 $('shareCourse').onclick=()=>copyCode(publicLink+'?join='+number)
 $('openCourse').onclick=async e=>{
  const button=e.currentTarget
  button.disabled=true
  try{
   const ref=F.doc(db,'trainingRooms',number)
   await F.runTransaction(db,async tx=>{
    const existing=(await tx.get(ref)).data()
    if(isLive(existing))return
    if(active)throw Error('expired')
    tx.set(ref,{open:true,n:0,free:false,rev:1,started:F.serverTimestamp(),run:crypto.randomUUID()})
   })
   location.replace('?teacher&room='+number)
  }catch(err){
   if(err.message==='expired')return location.replace('?teacher')
   issue(err);$('status').textContent='연수실을 열지 못했습니다.';button.disabled=false
  }
 }
}
async function currentRooms(exclude=''){
 const recent=F.query(F.collection(db,'trainingRooms'),F.where('started','>',F.Timestamp.fromMillis(Date.now()-14400000)))
 const rooms=(await F.getDocsFromServer(recent)).docs.filter(d=>d.id!==exclude&&isLive(d.data())&&/^\d{4}$/.test(d.id))
 const result=await Promise.all(rooms.map(async d=>{
  const value=d.data()
  const members=F.collection(d.ref,'runs',value.run,'participants')
  const count=(await F.getCountFromServer(members)).data().count
  return {code:d.id,count,n:value.n,started:value.started.toMillis()}
 }))
 return result.sort((a,b)=>b.count-a.count||b.started-a.started)
}
function roomLink(r){
 return `<a class="roomChoice" target="_top" href="?teacher&room=${r.code}"><span><b>${r.code}</b> · 등록 ${r.count}명<small>${r.n+1}장 · ${esc(meta.topics[r.n])}</small></span><span>입장 →</span></a>`
}
async function otherRooms(target){
 try{
  const matches=(await currentRooms(code)).filter(r=>r.count)
  if(!target.isConnected)return
  const key=JSON.stringify(matches)
  if(target.dataset.rooms===key)return
  target.dataset.rooms=key
  target.innerHTML=matches.length?'<p>다른 방에 등록된 수강생이 있습니다.</p>'+matches.map(roomLink).join(''):''
 }catch(e){issue(e)}
}
function isLive(data){return data?.open&&data.started?.toMillis()+14400000>Date.now()}
async function loadRoom(val){
 roomRef=F.doc(db,'trainingRooms',val)
 const value=(await F.getDocFromServer(roomRef)).data()
 if(!isLive(value))return false
 activeRoom=value
 peopleRef=F.collection(roomRef,'runs',value.run,'participants')
 myRef=F.doc(peopleRef,auth.currentUser.uid)
 setCourse(meta)
 return true
}
async function guestSession(){
 if(!auth.currentUser)await A.signInAnonymously(auth)
 uid=auth.currentUser.uid
}
async function register(withLogo){
 $('join').disabled=true
 try{
  const old=await F.getDocFromServer(myRef)
  const data={name:draft.name,school:school.name,present:true,seen:F.serverTimestamp()}
  if(old.exists())await F.updateDoc(myRef,data)
  else await F.setDoc(myRef,{...data,done:[],help:'',step:0,replies:{}})
  logo=withLogo?marks[idx]||'':''
  sessionStorage.setItem('trainingRoom',code)
  history.replaceState(null,'','?join='+code)
  sessionStorage.setItem('trainingLogo',logo)
  connect()
 }catch(e){issue(e);toast('등록하지 못했습니다. 연수 코드와 연결을 확인해 주세요.');$('join').disabled=false}
}
function stopLive(){
 for(const fn of off)fn()
 off=[];clearTimeout(expiry);clearInterval(heartbeat);clearInterval(onlineTick)
}
function ended(){
 stopLive()
 if(embedded){parent.location.replace('?teacher');return}
 card('<h1>연수가 종료되었습니다</h1><a class="btn full space" href="'+(admin||screenMode?'?teacher':'./')+'">돌아가기</a>')
}
function connect(){
 stopLive()
 let users=[]
 const renderList=()=>{if($('layout'))roster(users.map(u=>({...u,online:u.present&&Date.now()-u.seen<100000})))}
 refreshList=renderList
 function render(force){
  if(!st||(!admin&&!screenMode&&!me))return
  const first=!$('layout')
  if(first)shell()
  if(first||force){
   if($('box').open&&$('box').querySelector('.dict'))$('box').close()
   if(first||admin||screenMode||!st.free)n=st.n
   scene()
   if(admin){renderList();publishTrial();drawTrial()}
  }else if(!admin&&!screenMode)student()
 }
 const failure=e=>{issue(e);ended()}
 expiry=setTimeout(ended,Math.max(0,activeRoom.started.toMillis()+14400000-Date.now()))
 off.push(F.onSnapshot(roomRef,snap=>{
  const next=snap.data()
  if(!next?.open||next.run!==activeRoom.run)return ended()
  if(st?.rev===next.rev)return
  st=next;render(true)
 },failure))
 if(admin){
  off.push(F.onSnapshot(peopleRef,snap=>{
   users=snap.docs.map(d=>({...d.data(),id:d.id,seen:d.data().seen?.toMillis()||0}))
   renderList()
  },failure))
  let checks=0
  onlineTick=setInterval(()=>{
   renderList()
   if(++checks%2===0&&!users.length&&$('otherRooms')&&!document.hidden)otherRooms($('otherRooms'))
  },15000)
 }else if(!screenMode){
  off.push(F.onSnapshot(myRef,snap=>{
   if(!snap.exists())return ended()
   const {seen,present,...value}=snap.data()
   if(JSON.stringify(value)!==JSON.stringify(me)){me=value;render(false)}
  },failure))
  heartbeat=setInterval(()=>F.updateDoc(myRef,{seen:F.serverTimestamp(),present:true}).catch(issue),45000)
 }
}
async function sync(data={}){
 if(trial)return updateTrial(data)
 if(!st)return
 try{
  if(admin){
   if(data.resolve)await F.updateDoc(F.doc(peopleRef,data.resolve),{help:''})
   else if('n'in data)await F.updateDoc(roomRef,{n:data.n,free:data.free,rev:F.increment(1)})

  }else{
   const patch={seen:F.serverTimestamp(),step:n}
   if('answer'in data)patch['replies.'+n]=data.answer
   if('done'in data)patch.done=data.done
   if('help'in data)patch.help=data.help
   await F.updateDoc(myRef,patch)
  }
  return true
 }catch(e){issue(e);toast('반영되지 않았습니다. 현재 장면과 연결을 확인해 주세요.');return false}
}
async function leave(){
 stopLive()
 try{await F.updateDoc(myRef,{present:false,seen:F.serverTimestamp()})}catch(e){issue(e)}
 sessionStorage.removeItem('trainingRoom');sessionStorage.removeItem('trainingLogo')
 await A.signOut(auth);location.replace('./')
}
async function endRoom(){
 if(!confirm('모든 수강생의 연수 참여를 종료할까요? 제출 기록은 저장됩니다.'))return
 try{await F.updateDoc(roomRef,{open:false})}catch(e){issue(e);toast('종료하지 못했습니다.')}
}
async function logout(){
 stopLive();await A.signOut(auth);top.location.replace('?teacher')
}
async function startLive(){
 if(trial){uid='trial';setCourse(meta);updateTrial();return}
 const [app,authSDK,store]=await Promise.all(['app','auth','firestore'].map(m=>import(sdk+'firebase-'+m+'.js')))
 A=authSDK;F=store
 const teacher=admin||screenMode
 const instance=app.initializeApp(CONFIG,teacher?'trainingTeacher':'trainingGuest')
 auth=A.getAuth(instance)
 await A.setPersistence(auth,A.browserSessionPersistence)
 await auth.authStateReady()
 db=F.getFirestore(instance)
 if(teacher)return teacherStart()
 const invite=new URLSearchParams(location.search).get('join')
 if(auth.currentUser&&sessionStorage.trainingRoom&&invite===sessionStorage.trainingRoom){
  code=sessionStorage.trainingRoom;uid=auth.currentUser.uid;logo=sessionStorage.trainingLogo||''
  try{if(await loadRoom(code)&&(await F.getDocFromServer(myRef)).exists())return connect()}catch(e){issue(e)}
 }
 entry()
 if(invite&&/^\d{4}$/.test(invite)){
  $('code').value=invite
  await enterRoom()
 }
}
const CONFIG = {
  apiKey: "AIzaSyAbHRNi10RttJNoLJCuxZQHucwp5Vttn90",
  authDomain: "edunote-96bd7.firebaseapp.com",
  projectId: "edunote-96bd7",
  storageBucket: "edunote-96bd7.firebasestorage.app",
  messagingSenderId: "769455023609",
  appId: "1:769455023609:web:3cdaa733ef3bf47aaa0928",
  measurementId: "G-X5PJX6XHYP",
};
