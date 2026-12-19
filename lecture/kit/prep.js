// Loaded by the shared shell. Only room 1219 mounts the preparation view.
const prep19=(()=>{
 const steps=['계정 로그인','Codex 설치','작업 폴더 받기','Codex에 폴더 연결','파일 읽기 테스트']
 const check='현재 프로젝트 폴더 이름과 바로 아래 파일 이름을 나열해 줘. 가이드라인 PDF 첫 쪽의 제목과 각 이미지 파일의 형식을 확인하고, 읽지 못한 파일이 있으면 알려 줘. 파일을 생성하거나 수정하지 마.'
 const examples={
  1:check,
  17:'지금 만든 사이트를 살펴보고 첫 화면에서 가장 중요한 행동, 시선을 끄는 요소, 사용자가 망설일 지점을 각각 한 줄로 정리해 줘. 아직 수정하지 마.',
  18:'처음 이 사이트를 여는 교사가 수업에 쓸 AI 도구의 심의 기준을 찾아야 해. 첫 화면에서 원문 확인까지 어떤 순서로 행동할지 세 단계로 설명해 줘.',
  19:'참고 화면에서 검색창이 먼저 보이는 이유를 크기, 위치, 여백으로 나눠 분석하고 내 검색 사이트에 적용할 방법 하나를 제안해 줘. 참고 화면이 없으면 먼저 요청해 줘.',
  21:'이 폴더의 DESIGN.md를 읽고 현재 index.html에서 기준과 다른 부분을 세 가지 이내로 찾아 줘. 파일이 없으면 알려 주고 아직 수정하지 마.',
  26:'검색어를 잘못 입력했더니 화면이 비어 있어. 입력한 검색어를 유지하고, 결과가 없다는 안내와 다시 검색할 수 있는 버튼을 보여 줘. 다른 기능은 유지해 줘.',
  27:'index.html과 PDF, 이미지의 상대 경로를 점검하고 GitHub Pages에 올릴 파일과 제외할 파일을 구분해 줘. 공개하거나 업로드하지 말고 내가 직접 할 순서만 알려 줘.',
  30:'동료가 검색 결과에서 원문을 여는 방법을 찾지 못했어. 해당 쪽으로 가는 버튼에 쪽수와 원문 보기라는 이름을 표시해 줘. 다른 부분은 그대로 두고 동작을 확인해 줘.',
  31:'수정 전후의 검색 결과를 비교해 원문 버튼이 어떻게 달라졌는지 설명해 줘. 이전 버전이 없으면 추측하지 말고 필요한 자료를 알려 줘.',
  32:'DESIGN.md와 현재 화면을 비교해서 실제로 효과가 있었던 규칙과 중복된 규칙을 나눠 줘. 원본을 덮어쓰지 말고 최종 문안을 먼저 보여 줘.',
  34:'동료 교사에게 보낼 검색 사이트 소개 글을 세 문장으로 써 줘. 검색 예시, 원문 확인 방법, 사이트 주소를 포함하고 주소를 모르면 빈칸으로 둬.',
  35:'배포 전 개인정보와 비밀 키 노출 가능성, 깨진 링크, PDF 쪽 이동, 모바일 가로 넘침을 점검해 줘. 실제 확인한 결과와 추가 확인이 필요한 내용을 구분해 줘. 배포는 하지 마.'
 }
 function promptBox(text){
  const box=document.createElement('section')
  box.className='prompt19'
  box.innerHTML='<strong>Codex 예시 프롬프트</strong><p></p><button type="button">프롬프트 복사</button>'
  box.querySelector('p').textContent=text
  const b=box.querySelector('button')
  b.onclick=async()=>{
   try{await navigator.clipboard.writeText(text);studio19.record(text);b.textContent='복사했습니다'}
   catch{window.prompt('복사해서 Codex에 붙여 넣으세요.',text)}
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
   req.insertAdjacentHTML('beforebegin','<strong>Codex 예시 프롬프트</strong>')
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
 function unlock(panel,started){
  panel.querySelector('[data-action=close]').hidden=!started
  if(!$('prepNext'))return
  $('prepNext').hidden=!started
  $('prepStandby').hidden=started
  $('prepNext').textContent=$('prepMeter').value===5?'준비 완료 · 강의 시작하기':'준비 건너뛰고 강의 보기'
 }
 const entry='https://www.psy.ai.kr/lecture/'
 const joinHelp='연수 코드 <b>1219</b>를 입력하고 학교의 정식 명칭을 검색해 선택하세요. 이름을 적고 <b>등록 정보 확인</b>을 누른 뒤 학교와 교표를 확인하고 입장하세요.'
 const folderHelp='<p><b>폴더로 저장</b>　내 작업 폴더 만들기를 누르고 바탕화면을 선택하세요. 저장 위치를 고르면 개인 폴더가 자동으로 생깁니다. 선택이 막히면 ZIP으로 받으세요.</p>'+
  '<p><b>Windows에서 ZIP 풀기</b>　파일 탐색기 → 다운로드 → 받은 ZIP을 오른쪽 클릭 → 모두 압축 풀기 → 바탕화면을 대상으로 선택합니다.</p>'+
  '<p><b>Mac에서 ZIP 풀기</b>　Finder → 다운로드에서 ZIP을 두 번 클릭하고 풀린 폴더를 바탕화면으로 옮기세요. Safari가 이미 압축을 풀었다면 폴더만 옮기면 됩니다.</p>'
 const folderTree=()=>'<div class="tree19"><b>'+esc(admin?'1219(토)_서울특별시교육청디자인연수_대왕중_박승연':kitName())+'</b>'+
  kitFiles.map(([name])=>'<span>'+esc(name)+'</span>').join('')+'<span>학교_교표.png (선택)</span><span>AGENTS.md</span></div>'
 const connectHelp=()=>'<ol><li>컴퓨터에서 Codex를 열고 프로젝트에 로컬 폴더를 추가하세요. 폴더 선택 창에서 <b>바탕화면</b>으로 이동합니다.</li>'+
  '<li>아래처럼 PDF와 AGENTS.md가 바로 보이는 폴더를 열고 <b>폴더 선택</b> 또는 <b>열기</b>를 누르세요. 같은 이름의 폴더가 두 겹이면 안쪽을 고릅니다.</li></ol>'+
  folderTree()+'<p>프로젝트 이름이 내 폴더 이름과 같으면 그 안에서 새 대화를 시작하세요. 나중에 만드는 DESIGN.md도 PDF 옆에 저장합니다.</p>'
 const verifyHelp='Codex 응답에서 폴더 이름과 PDF 제목 <b>AI·에듀테크 공교육 도입 및 활용 가이드라인</b>을 확인하세요. 파일을 못 찾으면 PDF가 들어 있는 폴더를 다시 선택하세요.'
 function guide(t,j){
  t.querySelector('h1').textContent='Codex에 연수 폴더 연결하기'
  t.querySelector('.talkBody>p').innerHTML='<a href="'+entry+'" target="_blank" rel="noopener">www.psy.ai.kr/lecture/ ↗</a> <span style="white-space:nowrap">연수 코드 <b>1219</b></span>'
  const rows=[
   ['연수실 입장','학교와 이름으로 등록하면 실습 준비실이 열립니다.',joinHelp],
   ['Codex 설치','컴퓨터에 앱을 설치하고 ChatGPT 계정으로 로그인하세요.','<a href="https://chatgpt.com/download/" target="_blank" rel="noopener">공식 앱 다운로드 ↗</a><p>Windows는 시작 메뉴, Mac은 응용 프로그램에서 앱을 실행하고 Codex를 여세요. 이미 설치했다면 로그인만 확인하세요.</p>'],
   ['자료 받기','실습 준비 → 03 작업 폴더 받기 → 바탕화면에 저장합니다. ZIP은 압축을 풀어 주세요.',folderHelp],
   ['폴더 연결','Codex에서 프로젝트를 추가하고 PDF와 AGENTS.md가 있는 폴더를 선택하세요.',connectHelp()]
  ]
  const list=document.createElement('div')
  list.className='guide19'
  list.innerHTML=rows.map(([name,hint,body],i)=>'<details><summary><b>0'+(i+1)+'　'+name+'</b><span>'+hint+'</span></summary><div>'+body+'</div></details>').join('')
  j.append(list)
  if($('dBar')&&!screenMode){
   j.insertAdjacentHTML('beforeend','<button class="green" id="guideOpen19">실습 준비 열기</button>')
   $('guideOpen19').onclick=()=>studio19.open('prep')
   if(admin)j.insertAdjacentHTML('beforeend','<button onclick="studio19.open()">준비 현황 보기</button>')
  }
  j.insertAdjacentHTML('beforeend','<p class="verify19"><b>05　연결 확인</b>　아래 문장을 Codex에 붙여 넣고 실행하세요. '+verifyHelp+'</p>')
 }
 function show(el,teacher){
  let autoChosen=false
  const values=new Set(teacher?[]:me.prep19||[])
  const ua=navigator.userAgent
  const os=/Windows/.test(ua)?'Windows':/Macintosh/.test(ua)&&navigator.maxTouchPoints<2?'Mac':'기타'
  const link=(url,label)=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>'
  const contents=[
   'Codex에서 사용할 ChatGPT 계정으로 로그인하세요. 배포에 사용할 GitHub 계정도 확인하세요.<div class="dActions">'+link('https://chatgpt.com/','ChatGPT')+link('https://github.com/login','GitHub')+'</div>',
   '<label>실습 컴퓨터 <select id="os19"><option>Windows</option><option>Mac</option><option>기타</option></select></label><p id="install19"></p>'+link('https://chatgpt.com/download/','공식 앱 다운로드'),
   '<div id="files19"></div>'+folderHelp,
   connectHelp(),
   '아래 요청을 Codex 대화창에 붙여 넣고 실행하세요.<div id="verify19"></div>'+verifyHelp
  ]
  el.innerHTML='<small>1219　/　실습 준비실</small><h2>'+esc(teacher?'강사용 실습 안내':me.name+' 선생님, 반갑습니다.')+'</h2>'+
   '<details class="join19"><summary>www.psy.ai.kr/lecture/ · <span style="white-space:nowrap">입장 코드 1219</span></summary>'+joinHelp+' '+link(entry,'연수실 열기')+'</details>'+
   '<div class="dRow"><b>Codex 실습 준비</b><span id="prepNum"></span></div><progress id="prepMeter" max="5"></progress>'+
   '<p class="dHint">'+(teacher?'수강생에게 보이는 순서입니다.':'완료한 단계는 직접 확인해 주세요. 체크한 내용은 강사에게 공유됩니다.')+'</p>'+
   steps.map((s,i)=>'<details class="step19"><summary><span></span>'+s+'</summary><div>'+contents[i]+'</div>'+
    (teacher?'':'<div class="dActions"><label><input type="checkbox" data-check19="'+i+'"> 확인 완료</label><button type="button" data-help19="'+i+'">도움 요청</button></div>')+'</details>').join('')+
   (teacher?'<button data-action="home">준비 현황 보기</button>':'<p id="prepMsg" role="status"></p><div id="prepStandby">강사가 강의를 시작하면 입장할 수 있습니다.<label><input type="checkbox" id="prepWait"> 시작할 때 자동 입장하기 (준비 건너뛰기 가능)</label></div><button class="solid" id="prepNext" data-action="home" hidden></button>')
  const select=$('os19')
  select.value=os
  select.onchange=()=>$('install19').textContent=({Windows:'Windows용 앱을 설치하고 시작 메뉴에서 실행하세요.',Mac:'Mac용 앱을 설치하고 응용 프로그램에서 실행하세요.',기타:'실습은 Windows 또는 Mac 컴퓨터에서 진행하세요. 설치가 어렵다면 강사에게 도움을 요청하세요.'})[select.value]+' ChatGPT 계정으로 로그인한 후 Codex를 여세요. 이미 Codex가 열리면 다시 설치할 필요가 없습니다.'
  select.onchange()
  $('verify19').append(promptBox(check))
  const items=[...el.querySelectorAll('.step19')]
  function paint(){
   $('prepNum').textContent=values.size+' / 5 완료'
   $('prepMeter').value=values.size
   items.forEach((row,i)=>{
    row.querySelector('summary span').textContent=values.has(i)?'✓':'0'+(i+1)
    const b=row.querySelector('[data-check19]')
    if(b)b.checked=values.has(i)
   })
   if(!teacher){
    if(!autoChosen)$('prepWait').checked=values.size===5
    unlock($('desk19'),!$('desk19').querySelector('[data-action=close]').hidden)
   }
  }
  if(!teacher)$('prepWait').onchange=()=>{autoChosen=true}
  const next=()=>items.find((_,i)=>!values.has(i))
  if(next())next().open=true
  paint()
  kitPanel($('files19'),zip=>{if(!zip&&!teacher&&!values.has(2))items[2].querySelector('input').click()})
  for(const [i,row] of items.entries()){
   if(teacher)continue
   row.querySelector('input').onchange=async e=>{
    const checked=e.target.checked
    el.querySelectorAll('[data-check19]').forEach(b=>b.disabled=true)
    const updated=new Set(values)
    if(checked)updated.add(i);else updated.delete(i)
    const ok=await sync({prep19:[...updated]})
    if(!row.isConnected)return
    if(ok){
     if(checked)values.add(i);else values.delete(i)
     if(checked){row.open=false;if(next())next().open=true}
    }
    paint()
    $('prepMsg').textContent=ok?'준비 상태를 저장했습니다.':'저장 실패 · 다시 확인해 주세요.'
    el.querySelectorAll('[data-check19]').forEach(b=>b.disabled=false)
   }
   row.querySelector('button[data-help19]').onclick=async e=>{
    const b=e.currentTarget
    b.textContent=await sync({help:'실습 준비 · '+steps[i]})?'도움 요청 전송됨':'다시 요청'
   }
  }
 }
 return {guide,show,dashboard,waiting,unlock,example,promptBox}
})()
