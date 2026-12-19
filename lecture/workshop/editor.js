let designNumber=pathCodeForEdition()
function pathCodeForEdition(){return new URLSearchParams(location.search).get('room')==='1216'?'1216':'1219'}
let currentMaterial={},materialVersion=''
window.currentPrompt=i=>currentMaterial['e'+i]?.prompt
const draftKey=()=> 'lecture.design.edits.v1.'+auth.currentUser.uid+(designNumber==='1219'?'.1219':'')
function readDraft(){return JSON.parse(localStorage.getItem(draftKey())||'{}')}
function publicEdits(data){
 const output={}
 for(const [key,row] of Object.entries(data)){
  const value={}
  for(const field of ['title','heading','lead','prompt'])if(row[field])value[field]=row[field]
  if(Object.keys(value).length)output[key]=value
 }
 return output
}
function applyNotes(data){
 deck.forEach((d,i)=>{d.customNote=data['s'+i]?.note;d.note=d.customNote||schoolPlan[i][3]})
}
function applyMaterial(data){
 currentMaterial=data
 schoolPlan.forEach((original,i)=>{
  const [title,heading,lead,,action]=winter()?lesson19(i):original
  const row=data['s'+i]||{},d=deck[i]
  d.title=row.title||title;d.heading=row.heading||heading;d.lead=row.lead||lead
  if(typeof action==='string')d.action=row.prompt||action
  if(i!==36)d.question=d.heading||d.title+'에서 내 사이트에 적용할 점은 무엇인가요?'
  stages[i]=d.title
 })
 labRef()?.applyEdits?.(data)
}
function chooseMode(){
 card('<h1>어떻게 시작할까요?</h1><p>게으른교사의 연수실</p><div class="modeCards"><button id="teachNow"><b>강사 모드</b><small>연수를 열고 미션과 응답을 관리합니다.</small></button><button id="editNow"><b>강의안 수정 모드</b><small>장면과 체험 문구를 미리 보며 고칩니다.</small></button></div><button class="gh full" onclick="logout()">로그아웃</button>')
 $('teachNow').onclick=()=>courseList(false)
 $('editNow').onclick=()=>courseList(true)
}
function courseList(editing){
 card(`<button class="gh" onclick="chooseMode()">← 모드 선택</button>
 <h1>내 연수</h1><p>${editing?'수정할 강의안을 선택하세요.':'진행할 연수를 선택하세요.'}</p>
 <div class="modeCards">${['1219','1216'].map(number=>`<button data-course="design" data-edition="${number}"><b>${number} · ${esc(catalog.design.title)}</b><small>${esc(catalog.design.org)} · 3차시</small></button>`).join('')}</div>`)
 for(const btn of document.querySelectorAll('[data-course]'))btn.onclick=async()=>{
  try{
   designNumber=btn.dataset.edition
   if(editing){waitingRoom('강의안 불러오는 중');await openEditor()}
   else await manageCourseRoom(btn.dataset.course)
  }catch(e){issue(e);courseList(editing);$('status').textContent='연수를 열 수 없습니다. 계정 권한과 연결을 확인해 주세요.'}
 }
}
async function openEditor(){
 const assignment=await F.getDocFromServer(F.doc(db,'trainingCourses','design'))
 if(!assignment.exists())throw Error('no course')
 const data=readDraft()
 $('app').innerHTML=`<div id="editDesk">
 <div class="editBar"><button id="exitEdit">← 모드 선택</button><strong>${designNumber} 강의안 수정</strong><small id="saved" role="status">이 브라우저에 자동 저장</small><button class="green" id="applyLive">진행 중인 연수에 반영</button></div>
 <section id="fields"><label>편집할 장면<select id="pickScene"></select></label>
 <div id="copyFields"></div><button id="resetScene">이 장면 원래대로</button>
 <p>저장한 수정본은 이 브라우저에서 새 연수를 시작할 때 적용됩니다. 강사용 메모는 수강생에게 공유되지 않습니다.</p></section>
 <iframe title="수강생 화면 미리보기" id="editFrame" name="material-preview" src="?practice&editPreview&edition=${designNumber}"></iframe></div>`
 const frame=$('editFrame'),pick=$('pickScene')
 let items={},savingFailed=false
 $('exitEdit').onclick=()=>{if(!savingFailed||confirm('저장되지 않은 내용이 있습니다. 나갈까요?'))chooseMode()}
 $('applyLive').onclick=async e=>{
  if(savingFailed||!confirm('현재 연수의 강의안을 이 수정본으로 교체할까요? 수강생의 현재 화면이 다시 열립니다.'))return
  const b=e.currentTarget;b.disabled=true
  try{
   const ref=F.doc(db,'trainingRooms',designNumber)
   const version=crypto.randomUUID(),material=publicEdits(data)
   await F.runTransaction(db,async tx=>{
    const room=(await tx.get(ref)).data()
    if(!isLive(room)||(room.course||'design')!=='design')throw Error('inactive')
    const live=F.doc(ref,'runs',room.run,'interaction','live')
    const previous=(await tx.get(live)).data()||{}
    tx.set(live,{...previous,material,version})
   })
   $('saved').textContent=designNumber+' 연수에 반영했습니다.'
  }catch(err){$('saved').textContent=err.message==='inactive'?designNumber+' 연수가 열려 있지 않습니다.':'반영 실패 · 연결과 권한을 확인하세요.'}
  finally{b.disabled=false}
 }
 function save(){
  try{localStorage.setItem(draftKey(),JSON.stringify(data));savingFailed=false;$('saved').textContent='이 브라우저에 저장됨'}
  catch{savingFailed=true;$('saved').textContent='저장 실패 · 브라우저 저장 공간을 확인하세요.'}
  show()
 }
 function show(){
  const item=items[pick.value],w=frame.contentWindow
  w.applyMaterial(publicEdits(data))
  w.previewLesson(item.scene,item.exercise)
 }
 function fields(){
  const key=pick.value,base=items[key].base,box=$('copyFields')
  box.replaceChildren()
  for(const [field,label] of Object.entries({title:'목차 이름',heading:'화면 제목',lead:'설명과 실습 안내',prompt:'AI 요청문',note:'강사용 메모'})){
   if(base[field]==null)continue
   const wrap=document.createElement('label'),input=document.createElement('textarea')
   wrap.textContent=label;input.rows=field==='title'?1:field==='heading'?2:3
   input.value=data[key]?.[field]??base[field];input.maxLength=field==='title'?55:field==='heading'?160:900
   input.oninput=()=>{
    const row=data[key]??={}
    if(!input.value.trim()||input.value===base[field])delete row[field]
    else row[field]=input.value
    if(!Object.keys(row).length)delete data[key]
    if(field==='title')pick.selectedOptions[0].textContent=items[key].prefix+(row.title||base.title)
    save()
   }
   input.onblur=()=>{if(!input.value.trim())input.value=base[field]}
   wrap.append(input);box.append(wrap)
  }
  show()
 }
 $('resetScene').onclick=()=>{
  if(!pick.value||!confirm('선택한 장면의 수정 내용을 원래대로 돌릴까요?'))return
  delete data[pick.value];const item=items[pick.value]
  if(item.base.title)pick.selectedOptions[0].textContent=item.prefix+item.base.title
  save();fields()
 }
 frame.onload=()=>{
  const w=frame.contentWindow
  const init=()=>{
   if(!frame.isConnected)return
   const lab=w.document.getElementById('labFrame')?.contentWindow
   if(!lab?.editableLessons)return setTimeout(init,120)
   const examples=lab.editableLessons(),used=new Set()
   function addExercise(i,scene){
    const {title,...base}=examples[i]
    items['e'+i]={scene,exercise:i,base}
    pick.add(new Option('　↳ '+title,'e'+i));used.add(i)
   }
   const order=designNumber==='1219'?[1,0,...teachingOrder.slice(2)]:teachingOrder
   order.forEach(scene=>{
    const [title,heading,lead,note,action]=designNumber==='1219'?lesson19(scene):schoolPlan[scene]
    const prefix=String(displayNumber(scene,designNumber==='1219')).padStart(2,'0')+'　',key='s'+scene
    const base=typeof action==='number'?{title,note}:{title,heading,lead,note}
    if(typeof action==='string')base.prompt=action
    items[key]={scene,base,prefix}
    pick.add(new Option(prefix+(data[key]?.title||title),key))
    for(const i of practiceSets[scene]||[])addExercise(i,scene)
   })
   pick.add(new Option('── 참고서 추가 항목 ──',''));pick.lastChild.disabled=true
   examples.forEach((_,i)=>{if(!used.has(i))addExercise(i,13)})
   pick.onchange=fields;fields()
  }
  init()
 }
}
if(editingPreview)window.previewLesson=(scene,exercise)=>{
 $('app').classList.add('side-off');$('work').classList.add('panel-off')
 n=scene;part={scene,index:0};menu()
 $('foot').textContent=(displayNumber(scene))+' / '+(stages.length+(winter()?2:0))
 if(exercise!=null){openLab(exercise,false);$('backLesson')?.remove()}
 else teach()
}
