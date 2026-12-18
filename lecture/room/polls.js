function roomTab(poll,notes=false){
 if($('basket')){$('basket').hidden=true;$('basketTab').setAttribute('aria-pressed',false)}
 if($('notes')){
  $('notes').hidden=!notes
  $('notesTab').setAttribute('aria-pressed',notes)
  if(notes)showNotes()
 }
 $('participation').hidden=poll||notes
 $('polls').hidden=!poll
 $('peopleTab').setAttribute('aria-pressed',!poll&&!notes)
 $('pollTab').setAttribute('aria-pressed',poll)
}
function pollResults(p,result){
 const {total,counts,texts}=result
 return `<small>${total}명 응답${p.kind==='multiple'?' · 복수 선택':''}</small>
 <h2>${esc(p.question)}</h2>`+(p.kind==='text'?
 `<div class=wall>${texts.map(t=>`<blockquote>${esc(t)}</blockquote>`).join('')}</div>`:
 p.options.map((o,i)=>{
  const pct=total?Math.round(100*counts[i]/total):0
  return `<div class=result><span>${esc(o)}</span><b>${counts[i]}명 · ${pct}%</b><progress max=100 value="${pct}"></progress></div>`
 }).join(''))
}
function startPolls(){
 const pane=$('polls'), board=$('board')
 if(trial&&!localReview){pane.textContent='설문은 실제 연수실에서 진행할 수 있습니다.';return}
 const ref=localReview?null:F.doc(roomRef,'runs',activeRoom.run,'interaction','live')
 let poll,stopVotes,summary,submitted,ready=false
 const votes=()=>F.collection(ref,'rounds',poll.id,'votes')
 const failed=()=>toast('설문을 동기화하지 못했습니다. 연결을 확인하고 새로고침해 주세요.')
 off.push(()=>stopVotes?.())
 function editor(previous){
  pane.innerHTML=`<h3>새 설문</h3><button id=sample>예시 불러오기 · AI 서비스</button>
  <form id=compose><label>질문<textarea name=q maxlength=120 rows=2 required placeholder="어떤 의견이 궁금하세요?"></textarea></label>
  <label>응답 방식<select name=kind><option value=single>하나 선택</option><option value=multiple>여러 개 선택</option><option value=text>한 줄 의견</option></select></label>
  <label id=choices>보기 · 한 줄에 하나씩 (2~10개)<textarea name=items rows=6 placeholder="보기 1&#10;보기 2"></textarea></label>
  <p>시작하면 수강생에게 질문이 표시됩니다. 결과는 마감 후 공개할 수 있습니다.</p>
  <button class=green>설문 시작</button></form>`+(poll?'<button id=cancelPoll>이전 결과로 돌아가기</button>':'')
  const form=$('compose')
  function fill(p){
   form.q.value=p.question;form.kind.value=p.kind;form.items.value=p.options.join('\n');form.kind.onchange()
  }
  form.kind.onchange=()=>$('choices').hidden=form.kind.value==='text'
  $('sample').onclick=()=>fill({question:'평소 어떤 AI 서비스를 사용하시나요?',kind:'multiple',options:['ChatGPT','Gemini','Claude','Copilot','기타','사용하지 않음']})
  if(course.design){
 $('sample').remove()
 pane.querySelector('h3').textContent='미션 만들기'
 form.insertAdjacentHTML('beforebegin','<div class="missionTypes">'+missionTemplates.map(([title],i)=>'<button data-template="'+i+'">'+title+'</button>').join('')+'</div>')
 pane.querySelectorAll('[data-template]').forEach(b=>b.onclick=()=>{
 const [,question,options]=missionFor(+b.dataset.template)
 fill({question,kind:options.length?'single':'text',options})
 })
 form.querySelector('button').textContent='미션 시작'
 }
 if(previous)fill(previous)
  if(poll)$('cancelPoll').onclick=render
  form.onsubmit=e=>{
   e.preventDefault()
   const question=form.q.value.trim(),kind=form.kind.value
   const options=kind==='text'?[]:form.items.value.split('\n').map(x=>x.trim()).filter(Boolean)
   if(!question)return toast('질문을 입력해 주세요.')
   if(kind!=='text'&&(options.length<2||options.length>10||new Set(options).size!==options.length||options.some(x=>x.length>60)))return toast('서로 다른 보기를 2~10개 입력해 주세요. 보기당 최대 60자입니다.')
   change({id:crypto.randomUUID(),question,kind,options,phase:'open',results:null})
  }
 }
 async function change(next){
  if(localReview){
   if(next.id!==poll?.id)parent.previewVote=null
   parent.previewPoll=next
   parent.dispatchEvent(new parent.Event('preview-poll'))
   return
  }
  const current=poll
  try{
   await F.runTransaction(db,async tx=>{
    const prior=(await tx.get(ref)).data()
    if(prior?.id!==current?.id||prior?.phase!==current?.phase)throw Error('stale')
    tx.set(ref,next,{merge:true})
   })
  }catch{failed()}
 }
 function render(){
  if(!poll){
   if(admin)editor()
   else pane.textContent='강사가 설문을 시작하면 여기에 질문이 표시됩니다.'
   return
  }
  const {phase,kind,question,options}=poll
  if(phase==='shared'){
   pane.innerHTML='<h3>결과 공유 중</h3><p>모두의 강의 화면에 결과가 표시됩니다.</p>'+(admin?'<button class=green id=hidePoll>공유 종료 · 강의로 복귀</button>':'<button id=viewBoard>결과 크게 보기</button>')
   if(admin)$('hidePoll').onclick=()=>change({...poll,phase:'closed',results:null})
   else $('viewBoard').onclick=()=>panel('right')
   return
  }
  const title=`<small>${phase==='open'?'응답 받는 중':'설문 마감'}</small><h3>${esc(question)}</h3>`
  if(!admin){
   if(phase==='open'&&!ready){pane.innerHTML=title;return}
   if(phase==='closed'){pane.innerHTML=title+'<p>강사가 결과를 공유하면 강의 화면에 표시됩니다.</p>';return}
   const input=kind==='text'?`<textarea maxlength=160 required rows=4 placeholder="개인정보 없이 160자 이내">${esc(submitted||'')}</textarea>`:
    options.map((o,i)=>`<label class=choice><input type="${kind==='single'?'radio':'checkbox'}" name=vote value="${i}" ${submitted?.includes(o)?'checked':''}>${esc(o)}</label>`).join('')
   pane.innerHTML=title+`<p>${kind==='text'?'한 줄 의견':kind==='multiple'?'여러 개 선택 가능':'한 개 선택'} · ${kind==='text'?'작성한 글이 이름 없이 화면에 공개될 수 있습니다.':'집계 결과만 공유됩니다.'}</p>
   <form id=respond>${input}<button class=green>${submitted?'응답 수정':'응답 제출'}</button></form>
   <p role=status>${submitted?'✓ 제출 완료 · 마감 전까지 수정할 수 있어요.':''}</p>`
   $('respond').onsubmit=async e=>{
    e.preventDefault()
    const form=e.target
    const value=kind==='text'?form.querySelector('textarea').value.trim():[...form.querySelectorAll(':checked')].map(x=>options[x.value])
    if(!value.length)return toast('응답을 입력하거나 보기를 선택해 주세요.')
    if(localReview){
     parent.previewVote=value
     parent.dispatchEvent(new parent.Event('preview-vote'))
     submitted=value;render();return
    }
    try{await F.setDoc(F.doc(votes(),uid),{value})}catch{toast('제출하지 못했습니다. 설문 마감 여부를 확인해 주세요.')}
   }
   return
  }
  if(!ready){pane.innerHTML=title+'<p>응답 확인 중…</p>';return}
  if(phase==='open'){
   pane.innerHTML=`<p>${summary.total}명 응답 · 강사만 확인 중</p><button class=green id=finishPoll>마감하고 결과 검토</button>`+pollResults(poll,summary)
   $('finishPoll').onclick=()=>change({...poll,phase:'closed'})
  }else{
   pane.innerHTML=`<small>마감 · 강사만 보는 결과</small>`+(kind==='text'?`<h3>${esc(question)}</h3><p>공개할 의견만 선택하세요. 개인정보가 있는 글은 제외하세요.</p>`+summary.texts.map((t,i)=>`<label class=choice><input type=checkbox value="${i}">${esc(t)}</label>`).join(''):pollResults(poll,summary))+
    `<button class=green id=publish ${summary.total?'':'disabled'}>전체 화면에 결과 공유</button><button id=newPoll>새 설문 만들기</button><button id=repeatPoll>같은 문항 다시 사용</button>`
   $('publish').onclick=()=>{
    const texts=[...pane.querySelectorAll(':checked')].map(el=>summary.texts[el.value])
    if(kind==='text'&&!texts.length)return toast('공개할 의견을 선택해 주세요.')
    change({...poll,phase:'shared',results:{...summary,texts}})
   }
   $('newPoll').onclick=()=>editor()
   $('repeatPoll').onclick=()=>editor(poll)
  }
 }
 function showPoll(next){
  if(poll?.id===next?.id&&poll?.phase===next?.phase&&pane.dataset.loaded)return
  pane.dataset.loaded='yes'
  stopVotes?.()
  const wasShared=poll?.phase==='shared'
  poll=next
  const shared=poll?.phase==='shared'
  board.hidden=!shared
  board.innerHTML=shared?pollResults(poll,poll.results):''
  if(screenMode)return
  $('pollTab').dataset.live=poll?.phase==='open'?'yes':''
  if(!admin&&poll?.phase==='open'){
    roomTab(true)
    if(innerWidth<=740)$('layout').className='right'
    else $('work').classList.remove('panel-off')
  }
  if(shared){
   $('layout').className='';roomTab(true)
   board.scrollTop=0
   if(admin){
    const exit=document.createElement('button')
    exit.className='green exitBoard';exit.textContent='공유 종료 · 강의로 복귀'
    exit.onclick=()=>change({...poll,phase:'closed',results:null})
    board.prepend(exit)
   }
  }else if(wasShared&&!admin){roomTab(false);$('layout').className=''}
  reflectPanels()
  ready=false;submitted=null
  if(!poll||shared){render();return}
  if(poll.phase==='open'){
   roomTab(true)
   if($('side').inert)panel('right')
  }
  const round=poll
  render()
  if(admin){
   const summarize=values=>{
    if(round!==poll)return
    summary={total:values.length,texts:poll.kind==='text'?values:[],counts:poll.options.map(o=>values.filter(v=>v.includes(o)).length)}
    ready=true;render()
   }
   if(localReview){
    const refresh=()=>summarize(parent.previewVote?[parent.previewVote]:[])
    parent.addEventListener('preview-vote',refresh)
    stopVotes=()=>parent.removeEventListener('preview-vote',refresh)
    refresh();return
   }
   const collect=s=>summarize(s.docs.map(d=>d.data().value))
   if(poll.phase==='closed')F.getDocsFromServer(votes()).then(collect).catch(failed)
   else stopVotes=F.onSnapshot(votes(),collect,failed)
  }else if(poll.phase==='open'){
   if(localReview){ready=true;submitted=parent.previewVote;render();return}
   stopVotes=F.onSnapshot(F.doc(votes(),uid),{includeMetadataChanges:true},s=>{
    if(s.metadata.hasPendingWrites||round!==poll||(ready&&s.data()?.value===undefined))return
    ready=true;submitted=s.data()?.value;render()
   },failed)
  }
 }
 if(course.design){
  if(admin)window.broadcastExercise=cursor=>{
   if(localReview){parent.exerciseCursor=cursor;parent.dispatchEvent(new parent.Event('preview-step'));return}
   F.setDoc(ref,{cursor},{merge:true}).catch(failed)
  }
  if(localReview&&!admin){
   const follow=()=>followExercise(parent.exerciseCursor)
   parent.addEventListener('preview-step',follow)
   follow()
   off.push(()=>parent.removeEventListener('preview-step',follow))
  }
 }
 if(localReview){
  parent.addEventListener('preview-poll',()=>showPoll(parent.previewPoll))
  showPoll(parent.previewPoll)
 }else off.push(F.onSnapshot(ref,{includeMetadataChanges:true},snap=>{
  if(snap.metadata.hasPendingWrites)return
  const {cursor,material,version,...payload}=snap.data()||{}
  if(course.design&&version&&version!==materialVersion){
   materialVersion=version
   applyMaterial(material||{})
   if($('layout')&&!focus19.locked()){menu();teach()}
  }
  if(course.design&&cursor&&(cursor.rev!==sharedPart?.rev||cursor.scene!==sharedPart?.scene||cursor.index!==sharedPart?.index||cursor.tab!==sharedPart?.tab))followExercise(cursor)
  showPoll(payload.id?payload:undefined)
 },failed))
}
