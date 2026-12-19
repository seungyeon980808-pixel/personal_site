// Loaded by the shared shell. Only room 1219 mounts the preparation view.
const prep19=(()=>{
 const steps=['계정 로그인','AI 도구 설치','작업 폴더 받기','실습 폴더 연결','파일 읽기 테스트']
 const check='현재 프로젝트 폴더 이름과 바로 아래 파일 이름을 나열해 줘. 가이드라인 PDF 첫 쪽의 제목과 각 이미지 파일의 형식을 확인하고, 읽지 못한 파일이 있으면 알려 줘. 파일을 생성하거나 수정하지 마.'
 const examples={
  17:'지금 만든 사이트를 살펴보고 첫 화면에서 가장 중요한 행동, 시선을 끄는 요소, 사용자가 망설일 지점을 각각 한 줄로 정리해 줘. 아직 수정하지 마.',
  18:'처음 이 사이트를 여는 교사가 수업에 쓸 AI 도구의 심의 기준을 찾아야 해. 첫 화면에서 원문 확인까지 어떤 순서로 행동할지 세 단계로 설명해 줘.',
  19:'참고 화면에서 검색창이 먼저 보이는 이유를 크기, 위치, 여백으로 나눠 분석하고 내 검색 사이트에 적용할 방법 하나를 제안해 줘. 참고 화면이 없으면 먼저 요청해 줘.',
  21:'이 폴더의 DESIGN.md를 읽고 현재 index.html에서 기준과 다른 부분을 세 가지 이내로 찾아 줘. 파일이 없으면 알려 주고 아직 수정하지 마.',
  26:'검색어를 잘못 입력했더니 화면이 비어 있어. 입력한 검색어를 유지하고, 결과가 없다는 안내와 다시 검색할 수 있는 버튼을 보여 줘. 다른 기능은 유지해 줘.',
  27:'index.html과 PDF, 이미지의 상대 경로를 점검하고 GitHub Pages에 올릴 파일과 제외할 파일을 구분해 줘. 공개하거나 업로드하지 말고 내가 직접 할 순서만 알려 줘.',
  30:'동료가 검색 결과에서 원문을 여는 방법을 찾지 못했어. 해당 쪽으로 가는 버튼에 쪽수와 원문 보기라는 이름을 표시해 줘. 다른 부분은 그대로 두고 동작을 확인해 줘.',
  31:'수정 전후의 검색 결과를 비교해 원문 버튼이 어떻게 달라졌는지 설명해 줘. 이전 버전이 없으면 추측하지 말고 필요한 자료를 알려 줘.',
  32:'기존 DESIGN.md에서 첫 화면에 적용된 규칙 한 가지를 찾아 줘. 바뀐 화면에서 그 효과를 어떻게 확인할지 짧은 테스트 과제로 제안해 줘. 파일은 수정하지 마.',
  34:'동료 교사에게 보낼 검색 사이트 소개 글을 세 문장으로 써 줘. 검색 예시, 원문 확인 방법, 사이트 주소를 포함하고 주소를 모르면 빈칸으로 둬.',
  35:'배포 전 개인정보와 비밀 키 노출 가능성, 깨진 링크, PDF 쪽 이동, 모바일 가로 넘침을 점검해 줘. 실제 확인한 결과와 추가 확인이 필요한 내용을 구분해 줘. 배포는 하지 마.'
 }
 function promptBox(text){
  const box=document.createElement('section')
  box.className='prompt19'
  box.innerHTML='<strong>AI 예시 프롬프트</strong><p></p><button type="button">프롬프트 복사</button>'
  box.querySelector('p').textContent=text
  const b=box.querySelector('button')
  b.onclick=async()=>{
   try{await navigator.clipboard.writeText(text);studio19.record(text);b.textContent='복사했습니다'}
   catch{window.prompt('복사해서 선택한 도구에 붙여 넣으세요.',text)}
  }
  return box
 }
 function example(j,i){
  if(examples[i]){
   const box=promptBox(examples[i])
   if(i===26||i===30)j.prepend(box)
   else j.append(box)
  }
  const req=j.querySelector('#req')
  if(req&&i!==2){
   req.insertAdjacentHTML('beforebegin','<strong>AI 예시 프롬프트</strong>')
   const b=j.querySelector('[onclick="copy(\'req\')"]')
   if(b)b.textContent='프롬프트 복사'
  }
 }
 function dashboard(list,started){
  const count=i=>list.filter(x=>i<0?x.prep19?.length===5:x.prep19?.includes(i)).length
  return '<section id="prepStats"><h3>실습 준비 완료　'+count(-1)+' / '+list.length+'명</h3>'+
   steps.map((s,i)=>'<div class="dRow">'+s+'<span>'+count(i)+' / '+list.length+'명</span></div>').join('')+
   (started?'<p>강의 공개 중</p>':'<p>준비 완료 또는 건너뛰기를 선택한 분은 첫 장면으로 이동합니다. 준비 중인 분은 계속 작업할 수 있습니다.</p><button class="solid" data-action="start19">강의 일괄 시작</button>')+'</section>'
 }
 function waiting(){return !!$('prepWait')?.checked}
 const labels=['연수실 접속','AI 도구 준비','실습 폴더 준비']
 let pending=0
 const current=()=>$('job')?.querySelector('.prepBoard19')
 const position=()=>Number(current()?.dataset.page||0)
 function refresh(){current()?.refresh?.()}
 function jump(index){
  if(!$('board').hidden||screenMode)return
  $('layout').className='';reflectPanels()
  if(n===1&&current())return current().turn(index)
  pending=index
  if(admin)go(1)
  else{n=1;scene()}
 }
 const entry='https://www.psy.ai.kr/lecture/'
 const joinHelp='연수 코드 <b>1219</b>를 입력하고 학교의 정식 명칭을 검색해 선택하세요. 이름을 적고 <b>등록 정보 확인</b>을 누른 뒤 학교와 교표를 확인하고 입장하세요.'
 const folderHelp='<p><b>폴더로 저장</b>　내 작업 폴더 만들기를 누르고 바탕화면을 선택하세요. 저장 위치를 고르면 개인 폴더가 자동으로 생깁니다. 선택이 막히면 ZIP으로 받으세요.</p>'+
  '<p><b>Windows에서 ZIP 풀기</b>　파일 탐색기 → 다운로드 → 받은 ZIP을 오른쪽 클릭 → 모두 압축 풀기 → 바탕화면을 대상으로 선택합니다.</p>'+
  '<p><b>Mac에서 ZIP 풀기</b>　Finder → 다운로드에서 ZIP을 두 번 클릭하고 풀린 폴더를 바탕화면으로 옮기세요. Safari가 이미 압축을 풀었다면 폴더만 옮기면 됩니다.</p>'
 const folderTree=()=>'<div class="tree19"><b>'+esc(admin?'1219(토)_서울특별시교육청디자인연수_대왕중_박승연':kitName())+'</b>'+
  kitFiles.map(([name])=>'<span>'+esc(name)+'</span>').join('')+'<span>학교_교표.png (선택)</span><span>AGENTS.md</span></div>'
 const tools=[
  {name:'Codex',label:'ChatGPT',hint:'실습 폴더에 바로 저장하려면 ChatGPT 앱을 설치하고 Codex를 여세요.',url:'https://chatgpt.com/download/',app:'ChatGPT',account:'ChatGPT',
   open:'프로젝트 추가 → 로컬 폴더 열기'},
  {name:'Claude Code',label:'Claude',hint:'Claude 앱에서 Code 탭을 여세요. 사용 가능한 요금제가 필요합니다.',url:'https://claude.com/download',app:'Claude',account:'Claude',
   open:'Code 탭 → 로컬 환경 → 폴더 선택'},
  {name:'Gemini',label:'Gemini',hint:'Antigravity에서 Gemini를 선택하세요.',url:'https://antigravity.google/download/',app:'Antigravity IDE',account:'Google',
   open:'Antigravity IDE → File → Open Folder → Agent에서 Gemini 선택'}
 ]
 const copyBtn=(value,label)=>`<button type="button" class="copy19" data-copy="${value}" aria-label="${label} 복사" title="${label} 복사"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 16V5q0-2 2-2h10"/></svg></button>`
 function guide(t,j){
  t.querySelector('.talkBody>h1').hidden=true
  t.querySelector('.talkBody>p').hidden=true
  show(j,admin||screenMode)
 }
 function show(el,teacher){
  const live=!teacher&&!practice&&!trial&&!localReview

  const key='agent19-'+(activeRoom?.run||'preview')
  let selected=Number(recall(key))||0
  if(!tools[selected])selected=0
  let values=new Set(teacher||!live?[]:me.prep19||[])
  let autoChosen=false,busy=false
  const root=document.createElement('div')
  root.className='prepBoard19'
  const find=s=>root.querySelector(s)
  const all=s=>[...root.querySelectorAll(s)]
  let page=0
  const tick=(i,label)=>'<label><input type="checkbox" data-check19="'+i+'"> '+label+'</label>'
  root.innerHTML=`
   <div class="top19"><span>시작하기　/　실습 준비</span><span class="position19" aria-live="polite"></span></div>
   <section class="page19">
    <h2>와이파이와 연수실 접속</h2>
    <div class="prepGrid">
     <section><h3>와이파이 연결</h3>
      <dl><dt>네트워크 이름</dt><dd>Metakium_05_5G${copyBtn('Metakium_05_5G','네트워크 이름')}</dd>
      <dt>비밀번호</dt><dd>12345678${copyBtn('12345678','비밀번호')}</dd></dl>
     </section>
     <section><h3>연수자료 접속</h3>
      <div class="joinGrid"><dl><dt>사이트 주소</dt><dd><a href="${entry}" target="_blank" rel="noopener">www.psy.ai.kr/lecture/</a>${copyBtn(entry,'연수 주소')}</dd>
      <dt>연수 번호</dt><dd>1 2 1 9</dd></dl><img src="kit/entry19.svg" alt="연수실 입장 QR 코드"></div>
     </section>
    </div>
    <details class="access19"><summary>접속 방법</summary>Wi-Fi 메뉴에서 위 네트워크를 선택하고 비밀번호를 입력하세요. ${joinHelp}</details>
   </section>
   <section class="page19" hidden>
    <h2>평소 어떤 AI를 쓰시나요?</h2>
    <div class="agentTabs">${tools.map((tool,i)=>`<button data-tool="${i}">${tool.label}</button>`).join('')}</div>
    <div class="why19" aria-live="polite">
     <strong>“이 PDF로 검색 사이트를 만들어 줘.”</strong>
     <div><b>일반 채팅</b><span>코드를 받아 내가 파일로 저장해요.</span></div>
     <div><b class="agentName"></b><span>연결한 폴더에서 PDF를 읽고 index.html을 직접 만들어요.</span></div>
    </div>
    <div class="installInfo">
     <select aria-label="실습 운영체제"><option>Windows</option><option>Mac</option><option>기타</option></select>
     <a class="install19" target="_blank" rel="noopener noreferrer"></a>
    </div>
    <div class="agentHint"></div>
    <div class="checks19">${tick(1,'설치하고 로그인했어요')}</div>
    <details><summary>설치와 로그인 방법</summary><div class="installText"></div>이미 설치했다면 로그인만 확인하세요. 계정과 요금제에 따라 이용 권한이 다릅니다. 사이트를 배포할 때는 <a href="https://github.com/login" target="_blank" rel="noopener">GitHub 계정 ↗</a>도 필요합니다.</details>
   </section>
   <section class="page19" hidden>
    <h2>실습 폴더 준비</h2>
    <div class="tasks19">
     <details open><summary>01　자료 받기</summary>
      <div class="files19"></div>
      <details><summary>저장 및 압축 풀기 방법</summary>${folderHelp}</details>
      ${tick(2,'바탕화면에 폴더를 준비했어요')}
     </details>
     <details><summary>02　폴더 열기</summary>
      <div class="open19"></div>
      <details><summary>어떤 폴더를 열까요?</summary>PDF가 바로 보이는 폴더를 선택하세요. DESIGN.md도 여기에 저장합니다.${folderTree()}</details>
      <div class="missing19">이전 페이지에서 설치와 로그인을 확인해 주세요.</div>
      ${tick(3,'실습 폴더를 열었어요')}
     </details>
     <details><summary class="test19">03　연결 확인</summary>
      <section class="verify19"><b></b><div></div>${tick(4,'응답에서 내 폴더 이름과 가이드라인 PDF 제목을 확인했어요')}</section>
     </details>
    </div>
   </section>
   <div class="prepActions">
    <button class="back19" hidden>← 이전</button>
    <span class="msg19" role="status"></span>
    ${live?'<button class="help19">도움 요청</button>':admin&&$('dBar')?'<button class="stats19">준비 현황 보기</button>':''}
    <button class="forward19">다음 →</button>
    <div class="finish19" hidden>
     ${!screenMode?'<button class="solid" data-next>강사 소개 →</button>':''}
    </div>
   </div>
   ${live?'<div class="waiting19" hidden><label><input type="checkbox" id="prepWait"> 강사가 시작할 때 자동 입장</label></div>':''}`
  el.replaceChildren(root)
  const tasks=all('.tasks19>details')
  function unfold(i){
   tasks.forEach((task,k)=>task.open=k===i)
  }
  tasks.forEach((task,i)=>task.ontoggle=()=>{if(task.open)unfold(i)})
  unfold(!values.has(2)?0:!values.has(3)?1:2)
  const msg=text=>find('.msg19').textContent=text
  const os=find('select')
  os.value=/Windows/.test(navigator.userAgent)?'Windows':/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints<2?'Mac':'기타'
  function instructions(){
   const tool=tools[selected]
   const setup={Mac:'Mac용 설치 파일을 열고 응용 프로그램에 설치하세요.',Windows:'Windows용 설치 파일 또는 Microsoft Store에서 설치한 뒤 시작 메뉴에서 실행하세요.',기타:'Windows 또는 Mac 실습 컴퓨터에서 설치하세요.'}
   find('.agentName').textContent=tool.name+' · 코딩 에이전트'
   find('.agentHint').textContent=tool.hint
   find('.install19').textContent=tool.app+' 다운로드 ↗'
   find('.install19').href=tool.url
   find('.installText').textContent=setup[os.value]+' '+tool.account+' 계정으로 로그인하세요.'
   find('.open19').textContent=tool.name+'　/　'+tool.open
   find('.verify19>b').textContent=tool.name+'에서 연수 폴더를 연 뒤 아래 요청을 실행하세요.'
   all('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.tool)===selected))
  }
  os.onchange=instructions
  find('.verify19>div').append(promptBox(check))
  function turn(index){
   if(!Number.isInteger(index)||index<0||index>2||busy)return false
   page=index;root.dataset.page=String(page)
   all('.page19').forEach((node,i)=>node.hidden=i!==page)
   find('.position19').textContent=(page+1)+' / 3'
   find('.back19').hidden=page===0
   find('.forward19').hidden=page===2
   find('.finish19').hidden=page!==2
   if(admin){
    updateCue('실습 준비 '+(page+1)+' / 3',['접속 주소와 연수 번호를 화면에 띄워 주세요.','강사 시연은 Codex로 진행합니다. 각자 쓰는 도구 한 개만 설치합니다.','폴더 이름과 PDF 제목을 확인한 뒤 준비 현황에서 강의를 시작하세요.'][page])
    window.broadcastExercise?.({scene:1,index:page,rev:st.rev})
   }
   refresh()
   root.closest('dialog,#talk').scrollTop=0
   msg('')
   return true
  }
  root.advance=direction=>{
   if(busy||turn(page+direction))return true
   if(direction>0&&page===2&&!screenMode&&!find('[data-next]').hidden)find('[data-next]').click()
   return true
  }
  root.turn=turn
  find('.back19').onclick=()=>turn(page-1)
  find('.forward19').onclick=()=>turn(page+1)
  root.addEventListener('keydown',e=>{
   if(e.target.closest('select,input,textarea')||e.altKey||e.ctrlKey||e.metaKey)return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();e.stopPropagation()
    if(!e.repeat)root.advance(e.key==='ArrowRight'?1:-1)
   }
  })
  const done=(...indices)=>indices.every(i=>values.has(i))
  function paint(){
   const complete=done(0,1,2,3,4)
   all('[data-tool],.forward19,.back19,.finish19 button').forEach(b=>b.disabled=busy)

   find('.open19').title=done(0,1)?'':'이전 단계에서 설치와 로그인을 확인해 주세요.'
   find('.missing19').hidden=done(0,1)
   for(const b of all('[data-check19]')){
    const i=Number(b.dataset.check19)
    if(Number.isInteger(i))b.checked=i===1?done(0,1):values.has(i)
    b.disabled=busy||(i===3&&!done(0,1,2))||(i===4&&!done(0,1,2,3))
   }
   if(live&&!autoChosen)find('#prepWait').checked=complete
   refresh()
  }
  root.refresh=()=>{
   for(const b of document.querySelectorAll('#nav [data-prep-page]')){
    const on=Number(b.dataset.prepPage)===page
    b.classList.toggle('on',on);b.setAttribute('aria-current',on?'step':'false')
   }
   const foot=$('foot')
   if(foot?.querySelector('b')){
    foot.querySelector('b').textContent=(page+1)+' / 45'
    foot.querySelector('button').disabled=page===0
   }
   const active=$('nav')?.querySelector('[data-prep-page].on')
   if(active)revealItem($('nav'),active)
   const waiting=live&&(!studio19.started()||!st.free&&st.n===1)
   if(live)find('.waiting19').hidden=page!==2||!waiting
   const next=find('[data-next]')
   if(next){
    next.hidden=waiting
    next.textContent=live&&!st.free?'강사 위치로 →':admin&&$('dBar')&&!studio19.started()?'강의 시작 →':'강사 소개 →'
   }
  }
  if(find('#prepWait'))find('#prepWait').onchange=()=>{autoChosen=true}
  async function update(next,agent=selected){
   if(busy)return
   busy=true;paint()
   const ok=!live||await sync({prep19:[...next]})
   busy=false
   if(ok){
    const opened=[2,3].find(i=>!values.has(i)&&next.has(i))
    if(opened)unfold(opened-1)
    if(selected!==agent)unfold(next.has(2)?1:0)
    values=next;selected=agent;remember(key,String(agent))
    if(live)me.prep19=[...next]
    instructions();msg('')
   }else msg('저장 실패 · 다시 시도해 주세요.')
   paint()
  }
  for(const b of all('[data-check19]'))b.onchange=()=>{
   const i=Number(b.dataset.check19)
   const next=new Set(values)
   if(i===1){if(b.checked)next.add(0);else next.delete(0)}
   if(b.checked)next.add(i)
   else{next.delete(i);if(i<4){next.delete(3);next.delete(4)}}
   update(next)
  }
  for(const b of all('[data-tool]'))b.onclick=e=>{
   if(busy){e.preventDefault();return}
   const i=Number(b.dataset.tool)
   // Switching agents preserves the downloaded materials, not login or verification.
   if(i!==selected)update(new Set(done(2)?[2]:[]),i)

  }
  for(const b of all('[data-copy]'))b.onclick=async()=>{
   try{await navigator.clipboard.writeText(b.dataset.copy);msg('복사했습니다.')}
   catch{window.prompt('직접 복사하세요.',b.dataset.copy)}
  }
  if(find('.stats19'))find('.stats19').onclick=()=>studio19.open()
  if(find('[data-next]'))find('[data-next]').onclick=()=>{
   if(busy)return
   if(admin&&$('dBar')&&!studio19.started())studio19.start().catch(()=>toast('강의 시작에 실패했습니다. 다시 시도하세요.'))
   else if(live)studio19.join()
   else go(0)
  }
  if(live)find('.help19').onclick=async()=>{
   const step=(page===1?[1,0]:[2,3,4]).find(i=>!done(i))
   msg(await sync({help:page===0?'실습 준비 · 와이파이와 접속':('실습 준비 · '+tools[selected].name+' · '+(steps[step]||'연결 확인'))})?'도움 요청 전송됨':'다시 요청해 주세요.')
  }
  kitPanel(find('.files19'),zip=>{if(!zip&&!busy)update(new Set([...values,2]))})
  find('.kitPanel p').textContent='가이드북 PDF · 교육청 로고 · AI 생성 마크'+(logo?' · 교표':'')
  find('.kitPanel small').textContent=hasPicker()?'저장 위치로 바탕화면을 선택하세요.':'ZIP을 바탕화면에 풀어 주세요.'
  for(const node of all('.files19 [id]'))node.id+='Inline'
  instructions();paint()
  turn(screenMode&&sharedPart?.scene===1&&sharedPart.rev===st.rev?sharedPart.index:pending)
  pending=0
 }
 return {guide,labels,position,refresh,jump,dashboard,waiting,example,promptBox}
})()
