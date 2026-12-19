// 1219 only. Keep the original iframe mounted so a pending teacher move cannot reset a demo.
const focus19=(()=>{
 let active=null, waiting=false, stats=new Map(), path=null, online=[]
 const enabled=()=>winter()&&!screenMode
 const student=()=>!admin&&!practice&&!screenMode&&!localReview&&!trial
 function listen(){
  if(code!=='1219'||screenMode||trial||localReview)return
  path=F.collection(roomRef,'runs',activeRoom.run,'exerciseStatus')
  if(admin)off.push(F.onSnapshot(path,s=>{
   stats=new Map(s.docs.map(d=>[d.id,d.data()]))
   totals()
  },issue))
  off.push(()=>{path=null;stats.clear()})
 }
 function report(status,id=active?.id){
  if(!path||!student()||id==null)return
  F.setDoc(F.doc(path,uid),{exercise:id,status,scene:n}).catch(issue)
 }
 function totals(list){
  if(list)online=list.filter(u=>u.online)
  const exercise=active?.id
  const rows=online.map(x=>stats.get(x.id)).filter(x=>x&&(exercise!=null?x.exercise===exercise:x.scene===n))
  const label=(exercise!=null?labRef()?.currentTitle():'현재 장면')+' · 체험 중 '+rows.filter(r=>r.status==='active').length+'명 · 완료 '+rows.filter(r=>r.status==='done').length+'명'
  for(const el of document.querySelectorAll('.focusStats'))el.textContent=label
 }
 function enter(id,basic){
  if(!enabled())return
  const lab=labRef(),root=lab.document.documentElement
  if(!root.hasAttribute('data-winter-lab')){
   root.setAttribute('data-winter-lab','')
   const link=lab.document.createElement('link')
   link.rel='stylesheet';link.href='../kit/lab19.css?v=1'
   lab.document.head.append(link)
   lab.document.addEventListener('input',e=>{
    if(e.target.id==='answer'&&active)remember('exerciseDraft'+active.id,e.target.value)
   })
  }
  active={id,basic}
  document.body.classList.add('focus19')
  if(!$('focusBar')){
   $('schoolCard').insertAdjacentHTML('afterbegin','<div id="focusBar"><button id="exitFocus">← 강의로 돌아가기</button><span id="focusPlace"></span><span class="clock19"></span><div id="focusTools"></div></div><div id="focusNotice" role="status" hidden></div>')
   $('schoolCard').insertAdjacentHTML('beforeend','<div id="focusFoot"><button id="retryFocus">다시 체험</button><button id="showPrompt19">예시 프롬프트</button><span id="focusStatus" role="status"></span><button id="finishFocus">체험 완료</button></div>')
   $('exitFocus').onclick=back
   $('showPrompt19').onclick=()=>{
    const dialog=document.createElement('dialog')
    dialog.id='labPrompt19'
    const text=lab.codexPrompt19?.()||lab.currentTip()
    dialog.append(prep19.promptBox(text||lab.currentTitle()+' 원칙에 맞게 내 첫 화면에서 고칠 부분 하나를 제안해 줘.'))
    dialog.insertAdjacentHTML('beforeend','<button type="button">닫기</button>')
    dialog.lastElementChild.onclick=()=>dialog.close()
    dialog.onclose=()=>dialog.remove()
    document.body.append(dialog);dialog.showModal()
   }
   $('retryFocus').onclick=()=>{if(active){active.done=false;$('finishFocus').onclick=finish;$('finishFocus').textContent='체험 완료';lab.showExample(active.id,active.basic?practiceSets[n]:null,false);report('active');$('focusStatus').textContent=''}}
   $('finishFocus').onclick=finish
   const tools=$('focusTools')
   if(admin&&$('dBar')){
    tools.innerHTML='<span class="focusStats"></span><button id="focusHost">진행 현황</button>'
    $('focusHost').onclick=()=>studio19.open()
   }else if(student()){
    tools.innerHTML='<button id="focusHelp">도움 요청</button>'
    $('focusHelp').onclick=ask
   }
  }
  if(document.body.classList.contains('pptMode')&&!$('leavePpt19')){
   $('focusTools').insertAdjacentHTML('beforeend','<button id="leavePpt19">PPT 종료</button>')
   $('leavePpt19').onclick=()=>{togglePPT(false);$('leavePpt19').remove()}
  }
  const set=basic?practiceSets[n]:null
  $('focusPlace').textContent=set?deck[n].title+'　'+(set.indexOf(id)+1)+' / '+set.length:lab.currentTitle()
  $('finishFocus').onclick=finish
  $('finishFocus').textContent='체험 완료'
  $('focusStatus').textContent=''
  $('exitFocus').hidden=false
  report('active');totals()
  if(waiting)notify()
 }
 function exit(){
  if(!active)return
  if(!active.done)report('away')
  active=null;waiting=false
  document.body.classList.remove('focus19')
  for(const k of ['focusBar','focusNotice','focusFoot'])$(k)?.remove()
 }
 function notify(){
  if(!active)return
  waiting=true
  const el=$('focusNotice')
  el.hidden=false
  if(active.done){
   $('finishFocus').textContent='강사 따라가기'
   $('finishFocus').onclick=join
  }
  el.innerHTML='<span>강사가 이동했습니다. 현재 체험을 계속할 수 있습니다.</span><button>계속 체험</button><button>강사 따라가기</button>'
  el.querySelector('button').onclick=()=>{el.hidden=true;$('exitFocus').textContent='강사 따라가기 →'}
  el.lastElementChild.onclick=join
 }
 function holdRoom(next){
  if(!active)return false
  if(admin&&next.n===n){
   if(active.basic&&practiceSets[n])window.broadcastExercise?.({...part,rev:next.rev})
   return true
  }
  if(!student())return false
  if(!next.free)notify()
  else{waiting=false;$('focusNotice').hidden=true;$('exitFocus').textContent='← 강의로 돌아가기'}
  return true
 }
 function holdCursor(next){
  if(!next||!active||!student()||st.free||next.rev!==st.rev||next.scene!==st.n)return false
  if(!active.basic||n!==next.scene||practiceSets[n]?.[next.index]!==active.id)notify()
  return true
 }
 function join(){
  exit()
  n=st.n
  part=sharedPart?.scene===n&&sharedPart.rev===st.rev?{...sharedPart}:{scene:-1,index:0}
  $('stage').dataset.current=''
  scene()
 }
 function back(){
  if(waiting)return join()
  const basic=active.basic
  exit()
  if(basic&&partOverviews[n]&&(!student()||st.free)){
   renderPartOverview(n)
   return
  }
  if(basic){
   const j=$('talk');$('labFrame').hidden=true;j.hidden=false
   labRef().pauseExamples()
   j.className='scene'+n
   j.innerHTML='<div class="talkBody"><h1>'+esc(deck[n].title)+'</h1><div id="job"><button class="green">다시 열기</button></div></div>'
   j.querySelector('button').onclick=()=>teach()
   return
  }
  teach()
 }
 function finish(){
  if(!active)return
  if(!active.done){
   active.done=true;report('done')
   const set=active.basic?practiceSets[n]:null
   const more=set&&set.indexOf(active.id)<set.length-1
   $('focusStatus').textContent='체험 완료'
   if(waiting){
    $('finishFocus').textContent='강사 따라가기'
    $('finishFocus').onclick=join
   }else if(!active.basic||(student()&&!st.free)||teachingOrder.at(-1)===n){
    $('finishFocus').textContent='강의로 돌아가기';$('finishFocus').onclick=back
   }else{
    $('finishFocus').textContent=more?'다음 체험 →':'다음 장면 →'
    $('finishFocus').onclick=()=>{
     if(waiting)return join()
     exit();advanceStage(1)
    }
   }
  }
 }
 return {listen,enter,exit,totals,holdRoom,holdCursor,notify,
  locked:()=>!!active,
  blockKey:e=>enabled()&&(active||document.querySelector('dialog[open]')||e.target.closest?.('input,select,textarea,[contenteditable],[role=slider],[role=tab],[role=radio],video,audio,[role=listbox],[role=spinbutton]')),
  draft:id=>enabled()?recall('exerciseDraft'+id):''
 }
})()
window.exerciseDraft19=id=>focus19.draft(id)
