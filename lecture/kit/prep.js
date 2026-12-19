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
  32:'DESIGN.md와 현재 화면을 비교해서 실제로 효과가 있었던 규칙과 중복된 규칙을 나눠 줘. 원본을 덮어쓰지 말고 최종 문안을 먼저 보여 줘.',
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
 function unlock(panel,started){
  panel.querySelector('[data-action=close]').hidden=!started
  if(!$('prepNext'))return
  $('prepNext').hidden=!started
  $('prepStandby').hidden=started
  $('prepNext').textContent=$('prepMeter').value===4?'준비 완료 →':'준비 건너뛰고 강의 보기'
 }
 const entry='https://www.psy.ai.kr/lecture/'
 const joinHelp='연수 코드 <b>1219</b>를 입력하고 학교의 정식 명칭을 검색해 선택하세요. 이름을 적고 <b>등록 정보 확인</b>을 누른 뒤 학교와 교표를 확인하고 입장하세요.'
 const folderHelp='<p><b>폴더로 저장</b>　내 작업 폴더 만들기를 누르고 바탕화면을 선택하세요. 저장 위치를 고르면 개인 폴더가 자동으로 생깁니다. 선택이 막히면 ZIP으로 받으세요.</p>'+
  '<p><b>Windows에서 ZIP 풀기</b>　파일 탐색기 → 다운로드 → 받은 ZIP을 오른쪽 클릭 → 모두 압축 풀기 → 바탕화면을 대상으로 선택합니다.</p>'+
  '<p><b>Mac에서 ZIP 풀기</b>　Finder → 다운로드에서 ZIP을 두 번 클릭하고 풀린 폴더를 바탕화면으로 옮기세요. Safari가 이미 압축을 풀었다면 폴더만 옮기면 됩니다.</p>'
 const folderTree=()=>'<div class="tree19"><b>'+esc(admin?'1219(토)_서울특별시교육청디자인연수_대왕중_박승연':kitName())+'</b>'+
  kitFiles.map(([name])=>'<span>'+esc(name)+'</span>').join('')+'<span>학교_교표.png (선택)</span><span>AGENTS.md</span></div>'
 const tools=[
  {name:'Codex',hint:'강사 시연 따라가기',url:'https://chatgpt.com/download/',app:'ChatGPT',account:'ChatGPT',
   open:'Codex → 프로젝트 추가 → 로컬 폴더 열기'},
  {name:'Claude Code',hint:'파일 변경 내역 검토',url:'https://claude.com/download',app:'Claude',account:'Claude',
   open:'Code 탭 → 로컬 환경 → 폴더 선택'},
  {name:'Gemini',hint:'브라우저에서 테스트',url:'https://antigravity.google/download/',app:'Antigravity IDE',account:'Google',
   open:'Antigravity IDE → File → Open Folder → Agent에서 Gemini 선택'}
 ]
 const paths=[
  'M2 8Q12 0 22 8M5 12Q12 6 19 12M8 16Q12 12 16 16M12 20h.1',
  'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2',
  'M3 3h18v18H3zM7 8l4 4-4 4M13 16h4',
  'M2 5q0-1 2-1h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z',
  'M8 8h12v13H8zM4 16H3V3h12v1'
 ]
 const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
 const copyBtn=(value,label)=>'<button type="button" class="copy19" data-copy="'+value+'" aria-label="'+label+' 복사">'+icon(4)+'</button>'
 function guide(t,j){
  t.querySelector('.talkBody>h1').hidden=true
  t.querySelector('.talkBody>p').hidden=true
  show(j,admin||screenMode,true)
 }
 function show(el,teacher,inline=false){
  const live=!teacher&&!practice&&!trial&&!localReview
  const modal=!inline
  const key='agent19-'+(activeRoom?.run||'preview')
  let selected=Number(recall(key))||0
  if(!tools[selected])selected=0
  let values=new Set(teacher||!live?[]:me.prep19||[])
  let autoChosen=false,busy=false
  const root=document.createElement('div')
  root.className='prepBoard19'
  const find=s=>root.querySelector(s)
  const all=s=>[...root.querySelectorAll(s)]
  const head=i=>'<h3><span>0'+(i+1)+'</span>'+icon(i)+['와이파이 연결','연수자료 접속','AI 코딩 도구 선택','실습 폴더 준비'][i]+'</h3>'
  const tick=(i,label)=>'<label><input type="checkbox" data-check19="'+i+'"> '+label+'</label>'
  root.innerHTML=`
   <div class="prepTitle"><h2>연수 시작 전 준비하기</h2><span role="status"></span><progress max="4" value="0" ${modal?'id="prepMeter"':''}></progress></div>
   <div class="prepGrid">
    <section>${head(0)}
     <div class="wifi19">네트워크 이름 <b>Metakium_05_5G</b>${copyBtn('Metakium_05_5G','네트워크 이름')}
      비밀번호 <b>12345678</b>${copyBtn('12345678','비밀번호')}</div>
     <div class="stepLine"><details><summary>연결 방법</summary>컴퓨터의 Wi-Fi 메뉴에서 위 이름을 선택하고 비밀번호를 입력하세요. 다른 인터넷에 연결돼 있다면 그대로 진행하세요.</details>
     ${tick('wifi','인터넷 연결 확인')}</div>
    </section>
    <section>${head(1)}
     <div class="joinGrid"><div><a href="${entry}" target="_blank" rel="noopener">www.psy.ai.kr/lecture/</a>${copyBtn(entry,'연수 주소')}
      <div>연수 번호 <strong>1219</strong></div></div><img src="kit/entry19.svg" alt="연수실 입장 QR 코드"></div>
     <div class="stepLine"><details><summary>연수실 입장 방법</summary>${joinHelp}</details>
     ${tick('join','연수실 입장 확인')}</div>
    </section>
    <section>${head(2)}<div>셋 중 하나만 설치하세요.</div>
     ${tools.map((tool,i)=>`<div class="toolRow"><button data-tool="${i}">${tool.name}</button><span>${tool.hint}</span><a data-install="${i}" href="${tool.url}" target="_blank" rel="noopener noreferrer" aria-label="${tool.name} 설치">설치 ↗</a></div>`).join('')}
     <details class="installInfo"><summary></summary>
      <select aria-label="실습 운영체제"><option>Windows</option><option>Mac</option><option>기타</option></select>
      <p class="installText"></p>계정이나 요금제에 따라 사용 권한이 다릅니다. 배포용 <a href="https://github.com/login" target="_blank" rel="noopener">GitHub 로그인 ↗</a>도 확인하세요.
     </details>
     <div class="checks19">${tick(1,'설치 완료')}${tick(0,'로그인 완료')}</div>
    </section>
    <section>${head(3)}
     <div class="files19"></div>
     <div class="agentTabs">${tools.map((tool,i)=>'<button data-tool="'+i+'">'+tool.name+'</button>').join('')}</div>
     <div class="open19"></div>
     <details><summary>저장 · 압축 풀기 · 폴더 선택 방법</summary>${folderHelp}바탕화면에서 아래 파일이 바로 보이는 폴더를 선택하세요. 폴더가 겹쳐 있으면 안쪽을 여세요.${folderTree()}이 폴더에서 새 대화를 시작하세요. DESIGN.md도 여기에 저장합니다.</details>
     <div class="checks19">${tick(2,'자료 저장')}${tick(3,'폴더 연결')}</div>
    </section>
   </div>
   <div class="prepActions">
    ${live?'<button class="help19">도움 요청</button>':admin&&$('dBar')?'<button class="stats19">준비 현황 보기</button>':''}
    <span class="msg19" role="status"></span><button class="test19" aria-expanded="false">연결 테스트</button>
    ${modal&&!teacher?'<button class="solid" id="prepNext" data-action="home" hidden></button>':inline&&!screenMode?'<button class="solid" data-next>강사 소개 →</button>':''}
   </div>
   <section class="verify19" hidden><b></b><div></div>응답에 내 폴더 이름과 ‘AI·에듀테크 공교육 도입 및 활용 가이드라인’이 보이면 아래에 체크하세요. 파일을 못 찾으면 PDF가 들어 있는 폴더를 다시 여세요.${tick(4,'폴더 이름과 PDF 제목을 확인했습니다')}</section>
   ${modal&&!teacher?'<div id="prepStandby">강사가 시작할 때까지 기다려 주세요.<label><input type="checkbox" id="prepWait"> 시작할 때 자동 입장하기</label></div>':''}`
  el.replaceChildren(root)
  // Refresh the underlying scene after the same checklist was used in the dialog.
  if(modal&&$('desk19'))$('desk19').onclose=()=>{
   if(n===1&&$('job')?.querySelector('.prepBoard19'))guide($('talk'),$('job'))
  }
  const msg=text=>find('.msg19').textContent=text
  const os=find('select')
  os.value=/Windows/.test(navigator.userAgent)?'Windows':/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints<2?'Mac':'기타'
  function instructions(){
   const tool=tools[selected]
   const setup={Mac:'Mac용 설치 파일을 열고 응용 프로그램에 설치하세요.',Windows:'Windows용 설치 파일 또는 Microsoft Store에서 설치한 뒤 시작 메뉴에서 실행하세요.',기타:'Windows 또는 Mac 실습 컴퓨터에서 설치하세요.'}
   find('.installInfo summary').textContent=tool.app+' 설치 및 로그인'
   find('.installText').textContent=tool.name+' 옆의 설치 버튼을 누르세요. 다운로드할 앱은 '+tool.app+'입니다. '+setup[os.value]+' '+tool.account+' 계정으로 로그인하세요. 이미 설치했다면 앱을 열어 로그인 상태만 확인하세요.'
   find('.open19').textContent=tool.open
   find('.verify19>b').textContent=tool.name+'에서 연수 폴더를 연 뒤 아래 요청을 실행하세요.'
   all('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.tool)===selected))
  }
  os.onchange=instructions
  find('.verify19>div').append(promptBox(check))
  const wifi=find('[data-check19=wifi]'),join=find('[data-check19=join]')
  wifi.checked=recall(key+'wifi')==='yes'
  join.checked=live?recall(key+'join')!=='no':recall(key+'join')==='yes'
  const done=(...indices)=>indices.every(i=>values.has(i))
  function paint(){
   const progress=[wifi.checked,join.checked,done(0,1),done(2,3,4)]
   const total=progress.filter(Boolean).length
   find('progress').value=total
   find('.prepTitle span').textContent='준비 완료 '+total+' / 4'
   all('h3 span').forEach((s,i)=>s.textContent=progress[i]?'✓':'0'+(i+1))
   for(const b of all('[data-check19]')){
    const i=Number(b.dataset.check19)
    if(Number.isInteger(i))b.checked=values.has(i)
    b.disabled=busy||(i===3&&!done(0,1,2))||(i===4&&!done(0,1,2,3))
   }
   if(modal&&!teacher){
    if(!autoChosen)find('#prepWait').checked=total===4
    unlock($('desk19'),!$('desk19').querySelector('[data-action=close]').hidden)
   }
   if(find('[data-next]'))find('[data-next]').hidden=live&&!st.free
  }
  if(modal&&!teacher)find('#prepNext').onclick=e=>{e.currentTarget.dataset.action=st.free&&n===1?'go:0':'home'}
  if(find('#prepWait'))find('#prepWait').onchange=()=>{autoChosen=true}
  async function update(next,agent=selected){
   if(busy)return
   busy=true;paint()
   const ok=!live||await sync({prep19:[...next]})
   busy=false
   if(ok){
    values=next;selected=agent;remember(key,String(agent))
    if(live)me.prep19=[...next]
    instructions();msg('')
   }else msg('저장 실패 · 다시 시도해 주세요.')
   paint()
  }
  for(const b of all('[data-check19]'))b.onchange=()=>{
   const i=Number(b.dataset.check19)
   if(isNaN(i)){remember(key+b.dataset.check19,b.checked?'yes':'no');paint();return}
   const next=new Set(values)
   if(b.checked)next.add(i)
   else{next.delete(i);if(i<4){next.delete(3);next.delete(4)}}
   update(next)
  }
  for(const b of all('[data-tool],[data-install]'))b.onclick=e=>{
   if(busy){e.preventDefault();return}
   const i=Number(b.dataset.tool??b.dataset.install)
   // Switching agents preserves the downloaded materials, not login or verification.
   if(i!==selected)update(new Set(done(2)?[2]:[]),i)
   find('.installInfo').open=true
  }
  for(const b of all('[data-copy]'))b.onclick=async()=>{
   try{await navigator.clipboard.writeText(b.dataset.copy);msg('복사했습니다.')}
   catch{window.prompt('직접 복사하세요.',b.dataset.copy)}
  }
  if(find('.stats19'))find('.stats19').onclick=()=>studio19.open()
  if(find('[data-next]'))find('[data-next]').onclick=()=>go(0)
  if(live)find('.help19').onclick=async()=>{
   const step=[1,0,2,3,4].find(i=>!done(i))
   msg(await sync({help:'실습 준비 · '+tools[selected].name+' · '+(steps[step]||'연결 확인')})?'도움 요청 전송됨':'다시 요청해 주세요.')
  }
  find('.test19').onclick=e=>{
   const v=find('.verify19')
   v.hidden=!v.hidden;e.currentTarget.setAttribute('aria-expanded',!v.hidden)
   msg(!v.hidden&&!done(0,1,2,3)?'설치부터 폴더 연결까지 먼저 체크하세요.':'')
   if(!v.hidden)v.scrollIntoView({block:'nearest'})
  }
  kitPanel(find('.files19'),zip=>{if(!zip&&!busy)update(new Set([...values,2]))})
  find('.kitPanel p').textContent='가이드북 PDF · 교육청 로고 · AI 생성 마크'+(logo?' · 교표':'')
  find('.kitPanel small').textContent=hasPicker()?'저장 위치로 바탕화면을 선택하세요.':'ZIP을 바탕화면에 풀어 주세요.'
  if(inline)for(const node of all('.files19 [id]'))node.id+='Inline'
  instructions();paint()
 }
 return {guide,show,dashboard,waiting,unlock,example,promptBox}
})()
