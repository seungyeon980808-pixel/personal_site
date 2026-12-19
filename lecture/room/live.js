// Separate Auth sessions keep the teacher and the learner independent on one computer.
const sdk='https://www.gstatic.com/firebasejs/12.14.0/'
const meta=catalog.design
const publicLink=new URL('./',location.href).href
let refreshList=()=>{},auth,db,A,F,roomRef,peopleRef,myRef,activeRoom,off=[],heartbeat,onlineTick
const issue=e=>console.warn('연수실',e.code||e.message)
function card(body){
 if($('box').open)$('box').close()
 document.body.className=''
 $('app').className=''
 $('app').innerHTML='<div class=gate><section class=gateBox>'+body+'<p role=status id=status></p></section></div>'
}
function authGate(msg=''){
 card(`<h1>강사 로그인</h1><p>등록된 강사 계정으로 로그인해 주세요.</p>
 <button class="green full space" id=google>Google로 로그인</button>`)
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
function waitingRoom(title){
 card('<h1>'+esc(title)+'</h1><progress aria-label="연결 중"></progress>')
 const here=$('status')
 setTimeout(()=>{
  if(here.isConnected)here.innerHTML='연결이 지연되고 있습니다. <button onclick="location.reload()">다시 연결</button>'
 },8500)
}
async function teacherStart(){
 if(!auth.currentUser)return authGate()
 waitingRoom('강사 계정 확인 중')
 try{await F.getDocFromServer(F.doc(db,'trainingRooms','access'))}
 catch(e){
  issue(e)
  if(e.code==='permission-denied')await A.signOut(auth)
  return authGate(e.code==='permission-denied'?'강사 권한이 없는 계정입니다.':'강사 권한을 확인할 수 없습니다. 다시 시도해 주세요.')
 }
 if(pathCode&&/^\d{4}$/.test(pathCode)){
  code=pathCode;designNumber=code
  const current=await loadRoom(code)
  if(current){
   if(hostView)return reviewDesk()
   return connect()
  }
 }
 if(!new URLSearchParams(location.search).has('course'))return chooseMode()
 return manageCourseRoom()
}
async function manageCourseRoom(key=new URLSearchParams(location.search).get('course')||'design'){
 if(!Object.hasOwn(catalog,key))return chooseMode()
 if(!['1216','1219'].includes(designNumber))designNumber='1219'
 waitingRoom(catalog[key].title)
 const selected=catalog[key]
 const get=async(collection,id)=>(await F.getDocFromServer(F.doc(db,collection,id))).data()
 const assigned=get('trainingCourses',key)
 const [assignment,room]=await Promise.all([assigned,key==='design'?get('trainingRooms',designNumber):assigned.then(x=>x?.code?get('trainingRooms',x.code):null)])
 if(!/^\d{4}$/.test(assignment?.code||'')){
  card('<h1>연결된 연수가 없습니다</h1><button onclick="chooseMode()">모드 선택</button>')
  return
 }
 const number=key==='design'?designNumber:assignment.code
 const active=isLive(room)&&(room.course||'design')===key?room:null
 card(`<div class="assigned"><button class="gh" onclick="courseList(false)">← 내 연수</button>
 <div class="courseOwner">내 연수 · 박승연 강사</div>
 <div class="courseNumber"><span>연수 번호</span><strong>${number}</strong></div>
 <h1>${esc(selected.title)}</h1>
 <p class="courseMeta">${esc(selected.org)} · ${selected.sessions}차시</p>
 <div class="courseState">${active?(number==='1219'&&active.free?'자유 입장 · ':'진행 중 · ')+ (selected.design?displayNumber(active.n,number==='1219'):active.n+1)+'장 · '+esc(selected.topics[active.n]):'시작 전 · 새 회차는 빈 명단으로 시작합니다.'}</div>
 <button id="openCourse" class="green full">${active?'강의 이어가기':'연수 시작'}</button>
 <button id="shareCourse" class="full space">수강생 초대 링크 복사</button>
 <button class="btn gh full space" onclick="logout()">로그아웃</button></div>`)
 $('shareCourse').onclick=()=>copyCode(publicLink)
 $('openCourse').onclick=async e=>{
  const button=e.currentTarget
  button.disabled=true
  try{
   const ref=F.doc(db,'trainingRooms',number)
   const run=crypto.randomUUID()
   const edits=key==='design'?readDraft():{}
   await F.runTransaction(db,async tx=>{
    const existing=(await tx.get(ref)).data()
    if(isLive(existing)){if((existing.course||'design')!==key)throw Error('conflict');return}
    if(active)throw Error('expired')
    tx.set(ref,{...(key==='design'?{}:{course:key}),open:true,n:number==='1219'&&key==='design'?1:0,free:false,rev:1,started:F.serverTimestamp(),run})
    if(Object.keys(edits).length)tx.set(F.doc(ref,'runs',run,'interaction','live'),{material:publicEdits(edits),version:crypto.randomUUID()})
   })
   location.replace('?teacher&room='+number)
  }catch(err){
   if(err.message==='expired')return location.replace('?teacher')
   issue(err);$('status').textContent='연수실을 열지 못했습니다.';button.disabled=false
  }
 }
}
async function currentRooms(exclude=''){
 const recent=F.query(F.collection(db,'trainingRooms'),F.where('open','==',true))
 const rooms=(await F.getDocsFromServer(recent)).docs.filter(d=>d.id!==exclude&&isLive(d.data())&&/^\d{4}$/.test(d.id))
 const result=await Promise.all(rooms.map(async d=>{
  const value=d.data()
  const members=F.collection(d.ref,'runs',value.run,'participants')
  const count=(await F.getCountFromServer(members)).data().count
  return {course:value.course||'design',code:d.id,count,n:value.n,started:value.started.toMillis()}
 }))
 return result.sort((a,b)=>b.count-a.count||b.started-a.started)
}
function roomLink(r){
 return `<a class="roomChoice" target="_top" href="?teacher&room=${r.code}"><span><b>${r.code}</b> · 등록 ${r.count}명<small>${catalog[r.course]?.design?displayNumber(r.n,r.code==='1219'):r.n+1}장 · ${esc(catalog[r.course]?.topics[r.n]||'')}</small></span><span>입장 →</span></a>`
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
function isLive(data){return data?.open===true}
async function loadRoom(val){
 roomRef=F.doc(db,'trainingRooms',val)
 const value=(await F.getDocFromServer(roomRef)).data()
 if(!isLive(value))return false
 activeRoom=value
 peopleRef=F.collection(roomRef,'runs',value.run,'participants')
 myRef=F.doc(peopleRef,auth.currentUser.uid)
 const key=value.course||'design'
 if(!Object.hasOwn(catalog,key))return false
 setCourse(catalog[key])
 if(admin&&key==="design")applyNotes(readDraft())
 return true
}
async function guestSession(){
 if(!auth.currentUser)await A.signInAnonymously(auth)
 uid=auth.currentUser.uid
}
async function register(withLogo){
 $('join').disabled=true
 try{
  if(code==='1219'&&$('keep19')?.checked){
   const key='personal19-'+Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([school.name,draft.name]))))).join('-')
   const {initializeApp,getApps}=await import(sdk+'firebase-app.js')
   const inst=getApps().find(a=>a.name===key)||initializeApp(CONFIG,key)
   auth=A.getAuth(inst);db=F.getFirestore(inst)
   await A.setPersistence(auth,A.browserLocalPersistence);await auth.authStateReady()
   await guestSession()
   if(!await loadRoom(code))throw Error('closed')
   sessionStorage.setItem('personal19',key)
  }
  const old=await F.getDocFromServer(myRef)
  const data={name:draft.name,school:school.name,present:true,seen:F.serverTimestamp()}
  if(old.exists())await F.updateDoc(myRef,data)
  else await F.setDoc(myRef,{...data,done:[],help:'',step:0,replies:{}})
  logo=withLogo?marks[idx]||'':''
  if(winter()&&logo)try{localStorage.setItem(markKey(),logo)}catch{}
  sessionStorage.setItem('trainingRoom',code)
  history.replaceState(null,'','?resume')
  sessionStorage.setItem('trainingLogo',logo)
  connect()
 }catch(e){issue(e);toast('등록하지 못했습니다. 연수 코드와 연결을 확인해 주세요.');$('join').disabled=false}
}
function stopLive(){
 for(const fn of off)fn()
 off=[];clearInterval(heartbeat);clearInterval(onlineTick)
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
  if(first){
   if(!trial&&!localReview)sessionStorage.setItem('lectureAccess',JSON.stringify({room:code,teacher:admin||screenMode}))
   shell()
  }
  if(first||force){
   if($('box').open&&$('box').querySelector('.dict'))$('box').close()
   if(code==='1219'&&!admin&&!screenMode&&(first||n===1)){
    // Keep unfinished preparation on screen until the participant joins.
    n=!first&&studio19.started()&&prep19.waiting()&&!st.free?st.n:1
   }else if(first||admin||screenMode||!st.free)n=st.n
   scene()
   if(admin){renderList();publishTrial();drawTrial()}
  }else if(!admin&&!screenMode)student()
 }
 const failure=e=>{issue(e);ended()}
 off.push(F.onSnapshot(roomRef,snap=>{
  const next=snap.data()
  if(!next?.open||next.run!==activeRoom.run)return ended()
  if(st?.rev===next.rev)return
  st=next;if(!focus19.holdRoom(next))render(true)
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
 if(trial){updateTrial(data);return true}
 if(localReview){
  if(data.resolve)parent.simulatedPerson.help=''
  if('n' in data){st={...st,...data,rev:st.rev+1};n=st.n;scene()}
  publishTrial();refreshList();return true
 }
 if(!st)return
 try{
  if(admin){
   if(data.resolve)await F.updateDoc(F.doc(peopleRef,data.resolve),{help:''})
   else if('n'in data)await F.updateDoc(roomRef,{n:data.n,free:data.free,rev:F.increment(1)})

  }else{
   const patch={seen:F.serverTimestamp(),step:n}
   if('answer'in data)patch['replies.'+n]=data.answer
   if('setup'in data)patch.setup=data.setup
   if(code==='1219'&&'prep19'in data)patch.prep19=data.prep19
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
 sessionStorage.removeItem("lectureAccess");await A.signOut(auth);location.replace('./')
}
async function endRoom(){
 if(winter()){
  if(!confirm('실시간 진행을 마치고 자유 복습으로 전환할까요? 코드로 계속 입장할 수 있습니다.'))return
  if(await sync({n:0,free:true}))location.replace('?teacher')
  return
 }
 if(!confirm('모든 수강생의 연수 참여를 종료할까요? 제출 기록은 저장됩니다.'))return
 try{await F.updateDoc(roomRef,{open:false})}catch(e){issue(e);toast('종료하지 못했습니다.')}
}
async function logout(){
 stopLive();sessionStorage.removeItem("lectureAccess");await A.signOut(auth);top.location.replace('?teacher')
}
async function startLive(){
 if(trial){uid='trial';setCourse(meta);updateTrial();return}
 const [app,authSDK,store]=await Promise.all(['app','auth','firestore'].map(m=>import(sdk+'firebase-'+m+'.js')))
 A=authSDK;F=store
 const teacher=admin||screenMode
 const personal=!teacher&&new URLSearchParams(location.search).has('resume')&&sessionStorage.trainingRoom==='1219'&&sessionStorage.personal19
 if(!teacher&&!personal)sessionStorage.removeItem('personal19')
 const instance=app.initializeApp(CONFIG,teacher?'trainingTeacher':personal||'trainingGuest')
 auth=A.getAuth(instance)
 await A.setPersistence(auth,personal?A.browserLocalPersistence:A.browserSessionPersistence)
 await auth.authStateReady()
 db=F.getFirestore(instance)
 if(teacher)return teacherStart()
 const resume=new URLSearchParams(location.search).has('resume')
 if(auth.currentUser&&resume&&sessionStorage.trainingRoom){
  code=sessionStorage.trainingRoom;uid=auth.currentUser.uid;logo=sessionStorage.trainingLogo||''
  try{if(await loadRoom(code)&&(await F.getDocFromServer(myRef)).exists())return connect()}catch(e){issue(e)}
 }
 if(!document.getElementById('code'))entry()
}
