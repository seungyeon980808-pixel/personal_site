const editingPreview=self!==top&&window.name==='material-preview'&&parent.document.getElementById('editFrame')===window.frameElement
const practice=(self===top||editingPreview)&&new URLSearchParams(location.search).has('practice')&&!['teacher','screen'].some(k=>new URLSearchParams(location.search).has(k))
const labRef=()=>$('labFrame')?.contentWindow
const guidePDF='/lecture/design/assets/oneshot/guideline.pdf'
const orgMark='<span class="orgMark"><img alt="서울특별시교육청" src="/guide/assets/sen_symbol_ko01.png"><img alt="" src="/guide/assets/sen_symbol_ko01.png"></span>'
const aiCredit=()=>'<small class="aiCredit">AI를 활용해 제작한 연수 자료입니다. '+aiMark+'</small>'
const creditLine=()=>`<div class="creditLine">${orgMark}<img alt="대왕중학교" src="/guide/assets/daewang_logo.png"><div>서울특별시교육청 제2호 교사개발자<br><b>박승연</b></div></div>`
const schoolKey=k=>(editingPreview?'editor:':'')+'school:'+code+':'+(uid||'presenter')+':'+k
function remember(k,v){try{localStorage.setItem(schoolKey(k),v)}catch{toast('저장 공간을 확인해 주세요.')}}
function recall(k){try{return localStorage.getItem(schoolKey(k))||''}catch{return ''}}
function runPractice(){
 setCourse(meta);code='practice';uid='practice';me={name:'실습',school:'개인 실습',done:JSON.parse(recall('done')||'[]'),replies:{}}
 st={n:0,free:true};n=Math.max(0,Math.min(37,(Number(new URLSearchParams(location.search).get('scene'))||1)-1|0));
 if(winter()&&!new URLSearchParams(location.search).has('scene'))n=1
 shell();scene()
}
function setupSchool(){
 // Preserve scene IDs in saved replies, instructor controls and the editor.
 if(winter()){
  teachingOrder.splice(0,2,1,0)
  flow19.init()
  for(const i of [1,17,21,32]){
   const [title,heading,lead,note]=lesson19(i)
   Object.assign(deck[i],{title,heading,lead,note,question:heading})
   stages[i]=title
  }
  userScale=Number(localStorage.getItem('training.1219.scale'))||1
  pptScale=Number(localStorage.getItem('training.1219.pptScale'))||1.3
 }
 $('app').classList.add('schoolRoom')
 $('steps').querySelector('.srow').innerHTML=orgMark+'<small>주관</small><span class="sp"></span>'+$('bSide').outerHTML
 $('steps').querySelector('.lookup').hidden=true
 const meBtn=$('steps').querySelector('.me')
 if(admin){meBtn.querySelector('.av').outerHTML='<span class="dwIcon"><img src="/guide/assets/daewang_logo.png" alt="대왕중학교"></span>';meBtn.querySelector('.who').innerHTML='<span>박승연 선생님<small>대왕중학교</small></span>'}
 $('steps').querySelector('.lookup').insertAdjacentHTML('afterend','<div class="navCaption">연수 목차</div>')
 $('nav').insertAdjacentHTML('afterend','<div id="refs"></div>')
 const h=document.querySelector('.head')
 h.querySelector('.aiMark').outerHTML='<img class="symbolOnly" src="/guide/assets/sen_symbol_mark.png" alt="서울특별시교육청">'
 h.querySelector('.mobileLeft').innerHTML=icon('side')
 h.querySelector('.course').insertAdjacentHTML('beforeend','<small>　「하루만에 끝내는 UX/UI 기초」</small>')
 $('bPane').insertAdjacentHTML('beforebegin','<div class="zoomGroup" role="group" aria-label="글자 크기"><button type="button" class="btn" onclick="stepScale(-1)" title="글자 작게">A−</button><button type="button" class="btn zoomVal" id="zoomVal" onclick="resetScale()" title="기본 크기로">100%</button><button type="button" class="btn" onclick="stepScale(1)" title="글자 크게">A+</button></div><button type="button" class="btn pptBtn" id="pptBtn" onclick="togglePPT()" title="화면을 꽉 채우는 발표 모드 (Esc로 종료)">PPT 모드</button>')
 $('stage').innerHTML=`<div id="schoolCard"><div id="talk"></div><iframe hidden title="디자인 실습" id="labFrame"></iframe></div><div class="pptDock" id="pptDock" hidden><button type="button" onclick="stepScale(-1)" title="작게">A−</button><button type="button" class="pptZoomVal" id="pptZoomVal" onclick="resetScale()">130%</button><button type="button" onclick="stepScale(1)" title="크게">A+</button><button type="button" onclick="advanceStage(-1)" aria-label="이전">←</button><button type="button" onclick="advanceStage(1)" aria-label="다음">→</button><button type="button" class="pptExit" onclick="togglePPT(false)">PPT 종료 (Esc)</button></div>`
 applyScale()
 const frame=$('labFrame')
 frame.onload=()=>{
 const lab=labRef()
 if(!lab.cartData)return
 lab.applyEdits(currentMaterial)
 syncWorkshop()
 buildReferences(lab.directory())
 menu()
 if(typeof deck[n].action==='number'&&!(typeof partOverviews!=='undefined'&&partOverviews[n]&&part.scene===n&&part.index===-1))openLab(currentExercise(),true)
 refreshBasket()
 }
 frame.src='workshop/index.html?owner='+encodeURIComponent(schoolKey('cart'))+(winter()?'&v=121905':'')
 $('pollTab').textContent='미션'
 $('roomTabs').querySelector('.closePane').innerHTML=icon('side')
 $('roomTabs').querySelector('.closePane').setAttribute('aria-label','오른쪽 패널 닫기')
 if(!admin&&!screenMode){
 $('peopleTab').textContent='내 활동'
 $('roomTabs').insertAdjacentHTML('afterbegin','<button id="basketTab" onclick="showBasket()">내 디자인</button>')
 $('side').insertAdjacentHTML('beforeend','<div id="basket"></div>')
 showBasket()
 }
 if(practice)$('pollTab').hidden=true
}
function syncWorkshop(){
 const lab=labRef()
 if(!lab?.cartData)return
 lab.syncNotes(recall(3),recall(19),recall('oneshotFeel'),recall(18))
 Object.assign(lab.document.documentElement.dataset,{theme:document.documentElement.dataset.theme,palette:document.documentElement.dataset.palette})
 applyScale()
}
function showBasket(){
 roomTab(false)
 $('participation').hidden=true;$('peopleTab').setAttribute('aria-pressed',false)
 $('basket').hidden=false;$('basketTab').setAttribute('aria-pressed',true)
 refreshBasket()
}
function refreshBasket(){
 const lab=labRef()
 if(!$('basket')||!lab?.cartData)return
 const {items}=lab.cartData()
 if($('talk').querySelector('.manifest'))renderManifest(items)
 $('basket').innerHTML=`<details><summary>처음 발견한 문제</summary><p>${esc(recall(3)||'첫 시안을 보고 기록하세요.')}</p></details><strong>디자인 장바구니　${items.length}</strong><div class="basketList">${items.map(([i,t])=>`<div><button onclick="openLab(${i})">${esc(t)}</button><button aria-label="${esc(t)} 빼기" onclick="labRef().removeItem(${i})">×</button></div>`).join('')||'<p>체험에서 담은 항목이 여기에 모입니다.</p>'}</div><button class="green" onclick="exportDesign()">${winter()?"내 DESIGN.md 열기":"DESIGN.md 만들기"}</button>`
}
window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===labRef()&&e.data==='school-basket')refreshBasket()})
function exportDesign(){
 syncWorkshop()
 if(!labRef()?.cartData)return toast('실습실을 여는 중입니다.')
 if(winter())return designDialog()
 $('box').innerHTML='<div class="between"><h3>DESIGN.md</h3><button onclick="$(\'box\').close()">닫기</button></div><textarea id="resultMD" rows="14" aria-label="디자인 지침"></textarea><div class="between"><small>편집한 내용은 이번 파일에 반영됩니다.</small><button id="downloadMD" class="green">파일 받기</button></div>'
 $('resultMD').value=labRef().cartData().md
 $('downloadMD').onclick=()=>{let a=document.createElement('a');a.download='DESIGN.md';a.href=URL.createObjectURL(new Blob([$('resultMD').value],{type:'text/markdown;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
 $('box').showModal()
}
function buildReferences(groups){
 const refs=$('refs')
 refs.innerHTML='<div class="navCaption">디자인 참고서</div>'
 for(const [name,count,start,labels] of groups){
   const row=document.createElement('div')
   row.innerHTML=`<button aria-expanded="false" aria-controls="ref${start}">${name}<small>${count}</small></button>
     <div id="ref${start}" hidden>${labels.map((t,i)=>{const id=Array.isArray(t)?t[0]:start+i,text=Array.isArray(t)?t[1]:t;return `<button data-example="${id}"><small>${String(i+1).padStart(2,'0')}</small>${esc(text)}</button>`}).join('')}</div>`
   refs.append(row)
 }
 const srcBtn=document.createElement('button')
 srcBtn.className='refSourceBtn'
 srcBtn.innerHTML='참고한 디자인 사이트<small>5+</small>'
 srcBtn.onclick=()=>showSources()
 refs.append(srcBtn)
 refs.onclick=e=>{
   const b=e.target.closest('button')
   if(!b||b.classList.contains('navCaption')||b.classList.contains('refSourceBtn'))return
   if(b.dataset.example!==undefined){openLab(Number(b.dataset.example));return}
   const expand=b.getAttribute('aria-expanded')!=='true'
   for(const head of refs.querySelectorAll('[aria-controls]')){
     const active=expand&&head===b
     head.setAttribute('aria-expanded',active)
     head.nextElementSibling.hidden=!active
   }
   refs.scrollTop=expand?b.parentElement.offsetTop:0
 }
}
function markReference(i){
 for(const b of $('refs').querySelectorAll('[data-example]')){
   if(Number(b.dataset.example)===i)b.setAttribute('aria-current','true')
   else b.removeAttribute('aria-current')
 }
}
let part={scene:-1,index:0},sharedPart=null,firstExercise=true
function currentExercise(){
 const set=practiceSets[n]
 if(!set)return deck[n].action
 if(part.scene!==n){
  const query=practice&&firstExercise?Number(new URLSearchParams(location.search).get('step'))-1:-1
  firstExercise=false
  part={scene:n,index:set[query]!==undefined?query:0}
 }
 if(!admin&&!practice&&(!st.free||screenMode)&&sharedPart?.scene===n&&sharedPart.rev===st.rev&&set[sharedPart.index]!=null)part.index=sharedPart.index
 return set[part.index]??set[0]
}
function followExercise(next){
 sharedPart=next
 if(winter()&&screenMode&&n===1&&next?.scene===1&&next.rev===st?.rev){
  $('job')?.querySelector('.prepBoard19')?.turn(next.index)
  return
 }
 if(focus19.holdCursor(next))return
 if(typeof multiSlides!=='undefined'&&multiSlides[n]&&next?.scene===n&&!admin&&st&&(!st.free||screenMode)&&next.rev===st.rev){
  renderSceneSlide(n,next.index,next.tab||0)
  return
 }
 if(!next||admin||!st||(st.free&&!screenMode)||next.scene!==n||next.rev!==st.rev||!practiceSets[n])return
 if(next.index===-1&&typeof partOverviews!=='undefined'&&partOverviews[n]){renderPartOverview(n);return}
 if($('layout')&&$('labFrame'))openLab(currentExercise(),true)
}
function selectExercise(i){
 const set=practiceSets[n]
 if(!set?.includes(i)||!$('board').hidden||(!admin&&(!st.free||screenMode)))return
 part={scene:n,index:set.indexOf(i)}
 openLab(i,true)
 if(admin&&window.broadcastExercise)window.broadcastExercise({...part,rev:st.rev})
}
function advanceStage(direction){
 if(focus19.locked())return
 if(course.design&&$('backLesson')&&$('board').hidden){
  const target=labRef().activeId()+direction
  if(target>=0&&target<60){
   openLab(target)
   const b=$('refs').querySelector('[data-example="'+target+'"]')
   if(b?.parentElement.hidden)b.parentElement.previousElementSibling.click()
   revealItem($('refs'),b)
  }
  return
 }
 if(winter()&&n===1&&$('board').hidden&&$('job')?.querySelector('.prepBoard19')?.advance(direction))return
 if(course.design&&typeof multiSlides!=='undefined'&&multiSlides[n]&&(admin||st.free)&&$('board').hidden){
  const tabs=[...($('talk')?.querySelectorAll('.focusTabs button')||[])]
  if(tabs.length){
   const cur=tabs.findIndex(b=>b.getAttribute('aria-selected')==='true')
   if(cur+direction>=0&&cur+direction<tabs.length){tabs[cur+direction].click();return}
  }
  const nextIdx=part.index+direction
  if(nextIdx>=0&&nextIdx<multiSlides[n].length)return renderSceneSlide(n,nextIdx)
 }
 if(course.design&&practiceSets[n]&&!$('backLesson')&&$('board').hidden){
  const set=practiceSets[n]
  const hasOv=typeof partOverviews!=='undefined'&&!!partOverviews[n]
  if(hasOv&&part.scene===n&&part.index===-1){
   if(direction>0)return selectExercise(set[0])
  }else{
   const at=set.indexOf(currentExercise())
   if(set[at+direction]!=null)return selectExercise(set[at+direction])
   if(direction<0&&at===0&&hasOv&&(admin||st.free))return renderPartOverview(n)
  }
 }
 const target=course.design?teachingOrder[teachingOrder.indexOf(n)+direction]:n+direction
 if(target==null)return
 if(winter()&&target===1&&direction<0)return prep19.jump(2)
 if(course.design&&typeof multiSlides!=='undefined'&&multiSlides[target])part={scene:target,index:direction<0?multiSlides[target].length-1:0}
 if(course.design&&practiceSets[target]&&(admin||st.free)&&$('board').hidden){
  const hasOv=typeof partOverviews!=='undefined'&&!!partOverviews[target]
  part={scene:target,index:direction<0?practiceSets[target].length-1:(hasOv?-1:0)}
 }
 go(target)
}
function openLab(i,basic=false){
 if(i==null||!labRef()?.cartData)return
 $('layout').className=''
 $('talk').hidden=true;$('labFrame').hidden=false
 markReference(i)
 labRef().showExample(i,basic?practiceSets[n]:null,basic&&!admin&&(!st.free||screenMode))
 if(admin&&basic)$('cue').textContent=deck[n].customNote||labRef().currentTip()||deck[n].note
 if(basic&&typeof syncSubNav==='function')syncSubNav()
 $('backLesson')?.remove()
 if(!basic&&!winter())$('schoolCard').insertAdjacentHTML('afterbegin','<button id="backLesson" onclick="teach()">← 강의로 돌아가기</button>')
 focus19.enter(i,basic)
 reflectPanels()
}
function teach(){
 focus19.exit()
 const {title,heading,lead,action}=deck[n]
 if(part.scene!==n)part.scene=-1
 $('backLesson')?.remove()
 $('labFrame').hidden=true;$('talk').hidden=false
 labRef()?.pauseExamples?.()
 markReference(null)
 const t=$('talk')
 t.scrollTop=0;t.className='scene'+n;delete t.dataset.accent
 if(typeof action==='number'){
  const hasStepQuery=practice&&firstExercise&&new URLSearchParams(location.search).has('step')
  const hasOv=typeof partOverviews!=='undefined'&&!!partOverviews[n]
  if(hasOv&&!hasStepQuery&&(part.scene!==n||part.index===-1)){
   firstExercise=false
   if(!admin&&!practice&&(!st.free||screenMode)&&sharedPart?.scene===n&&sharedPart.rev===st.rev&&sharedPart.index>=0){
    t.innerHTML='';openLab(currentExercise(),true);return
   }
   renderPartOverview(n)
   return
  }
  t.innerHTML='';openLab(currentExercise(),true)
  if(admin&&practiceSets[n])window.broadcastExercise?.({...part,rev:st.rev})
  return
 }
 if(winter()&&flow19.render(t))return
 const pos=teachingOrder.indexOf(n)
 const chapterName=(chapters.find(([a,b])=>a<=pos&&b>pos)||chapters[0])[2]
 const crumb=title&&title!==heading?`${chapterName}<span class="crumbSep">/</span>${esc(title)}`:chapterName
 t.innerHTML=`<div class="talkTop"><b>${crumb}</b>${aiCredit()}</div><div class="talkBody"><h1>${esc(heading)}</h1><p>${esc(lead)}</p><div id="job"></div></div>`
 const j=$('job')

 if(n===1&&winter()){
  prep19.guide(t,j);return
 }else if(n===1){
  const items=[
   ['AI 도구 로그인','ChatGPT, Claude, Gemini 중 평소 쓰는 AI에 로그인합니다.',[['ChatGPT','https://chatgpt.com/'],['Claude','https://claude.ai/']]],
   ['가이드북 원문 PDF 준비','서울특별시교육청 84쪽 가이드라인 PDF를 내려받아 둡니다.',[['가이드북 PDF',guidePDF]]],
   ['작업 폴더 만들기','바탕화면에 오늘 실습할 빈 폴더를 하나 만듭니다.',[]],
   ['배포 계정 확인','완성한 사이트를 링크로 공유할 GitHub 등에 로그인합니다.',[['GitHub','https://github.com/']]]
  ]
  if(winter()){
   items[1]=['가이드북과 마크 확인','작업 폴더 안의 PDF와 마크를 확인하세요.',[]]
   items[2]=['작업 폴더 준비','AI 코딩 도구에서 내 폴더를 여세요.',[]]
   t.querySelector('.talkBody>p').textContent='AI 도구와 GitHub에 로그인하고 실습 자료를 한 번에 받으세요.'
  }
  const disabled=admin||screenMode
  const savedSetup=practice?JSON.parse(recall('prepSetup')||'[]'):(me?.setup||[])
  j.innerHTML=`<div class="prepProgress"><span id="prepCount">0 / 4 준비 완료</span><i class="prepTrack"><b id="prepFill"></b></i></div><div class="prepCards">${items.map(([t,d,links],idx)=>`<div class="prepCard"><label class="prepCheck"><input type="checkbox" data-prep="${idx}" ${savedSetup.includes(idx)?'checked':''} ${disabled?'disabled':''}><span class="prepBox" aria-hidden="true">✓</span><span class="prepText"><b>${t}</b><small>${d}</small></span></label>${links.length?`<div class="prepLinks">${links.map(([ln,lu])=>`<a href="${lu}" target="_blank" rel="noopener">${ln} ↗</a>`).join('')}</div>`:''}</div>`).join('')}</div>${practice?'':'<p role="status" id="prepStatus" class="prepLiveNote"></p>'}`
  const boxes=j.querySelectorAll('[data-prep]')
  const updatePrep=(save=false)=>{
   const picked=[...boxes].flatMap((b,idx)=>b.checked?[idx]:[])
   $('prepCount').textContent=picked.length+' / '+boxes.length+' 준비 완료'
   $('prepFill').style.width=(picked.length/boxes.length*100)+'%'
   boxes.forEach(b=>b.closest('.prepCard').classList.toggle('done',b.checked))
   if(!save)return
   if(practice)remember('prepSetup',JSON.stringify(picked))
   else if(typeof sendSetup==='function')sendSetup()
  }
  boxes.forEach(b=>b.onchange=()=>updatePrep(true))
  if(winter()){
   if(disabled)j.insertAdjacentHTML('afterbegin','<p>수강생 화면에서 내 작업 폴더 만들기를 누르고 저장 위치를 선택하세요.</p>')
   else{
    const panel=document.createElement('div');j.prepend(panel)
    kitPanel(panel,()=>{boxes[2].checked=true;updatePrep(true)})
   }
  }
  updatePrep(false)
  if(!practice)showSetup()
 }
 const cueScript=winter()&&[17,21,32].includes(n)?null:slideScripts?.['s'+n]
 if(typeof updateCue==='function')updateCue(title,cueScript||deck[n].customNote||deck[n].note)
 if(typeof action==='string')j.innerHTML=`<blockquote id="req">${esc(action)}</blockquote><button class="green" onclick="copy('req')">요청문 복사</button>`
 if(n===23)j.insertAdjacentHTML('beforeend',resource('가이드북 원문 PDF',guidePDF))
 if(n===3){
  j.insertAdjacentHTML('beforeend',`<textarea id="journal" rows="3" aria-label="나의 기록" placeholder="예) 첫 화면에서 어떤 단어로 검색해야 할지 모르겠다."></textarea><small>이 브라우저에 자동 저장</small>`)
  const field=$('journal');field.value=recall(3)
  field.oninput=()=>{remember(3,field.value);syncWorkshop();refreshBasket()}
 }
 if(n===19){
  const palettes=[
   ['서울교육 네이비',['#0f172a','#1e3a8a','#f8fafc','#38bdf8']],
   ['모노크롬 스튜디오',['#111318','#27272a','#f4f4f5','#ffffff']],
   ['페이퍼 & 잉크',['#faf8f5','#1c1917','#e7e5e4','#b45309']],
   ['세이지 보타니컬',['#0f2922','#10b981','#ecfdf5','#34d399']],
   ['웜 샌드',['#292524','#d97706','#fffbeb','#f59e0b']],
   ['슬레이트 & 코발트',['#0d1117','#161b22','#eef2ff','#6366f1']]
  ]
  const inspireSites=[
   ['토스 toss.im','https://toss.im','여백과 쉬운 문구로 금융을 단순하게 만든 서비스'],
   ['애플 apple.com/kr','https://apple.com/kr','큰 타이포그래피와 제품 중심의 깔끔한 시선 흐름'],
   ['리니어 linear.app','https://linear.app','정교한 다크 모드와 밀도 높은 도구형 인터페이스'],
   ['노션 notion.so','https://notion.so','문서와 정보를 가볍게 다루는 미니멀 워크스페이스'],
   ['스트라이프 stripe.com','https://stripe.com','명확한 시각 위계와 세련된 컬러·모션 디테일']
  ]
  const savedRaw=recall('ref20')
  let state20={s1:'',s2:'',pals:[]}
  try{if(savedRaw)state20=JSON.parse(savedRaw)}catch{}
  j.innerHTML=`<div class="refStudio">
   <section class="rsBlock">
    <div class="rsTitle"><b>① 예쁘다고 생각하는 웹사이트 2개</b><small>눌러서 채우거나 직접 입력</small></div>
    <div class="refInputs"><input id="refSite1" placeholder="참고 사이트 1 (예: https://toss.im)" value="${esc(state20.s1||'')}"><input id="refSite2" placeholder="참고 사이트 2 (예: https://apple.com/kr)" value="${esc(state20.s2||'')}"></div>
    <div class="refMiniChips">${inspireSites.map(([name,url,desc])=>`<div class="rmChip"><button type="button" class="rmPick" data-pick="${esc(url)}">+ ${esc(name)}</button><a href="${url}" target="_blank" rel="noopener" title="${esc(desc)}">↗</a></div>`).join('')}</div>
   </section>
   <section class="rsBlock">
    <div class="rsTitle"><b>② 마음에 드는 색 조합 2가지</b><small id="palCount">${state20.pals.length} / 2 선택</small></div>
    <div class="palGrid">${palettes.map(([name,cols],idx)=>`<button type="button" class="palCard" data-pal="${idx}" aria-pressed="${state20.pals.includes(name)}"><span class="swatches">${cols.map(c=>`<i style="background:${c}"></i>`).join('')}</span><b>${name}</b></button>`).join('')}</div>
   </section>
  </div>`
  const i1=$('refSite1'),i2=$('refSite2'),cnt=$('palCount')
  const save20=()=>{
   state20.s1=i1.value.trim();state20.s2=i2.value.trim()
   remember('ref20',JSON.stringify(state20))
   const summary=[
    state20.s1?`참고 사이트 1: ${state20.s1}`:'',
    state20.s2?`참고 사이트 2: ${state20.s2}`:'',
    state20.pals.length?`선호 색 조합: ${state20.pals.join(', ')}`:''
   ].filter(Boolean).join('\n')
   remember(19,summary);syncWorkshop();refreshBasket()
   cnt.textContent=state20.pals.length+' / 2 선택'
  }
  i1.oninput=save20;i2.oninput=save20
  j.querySelectorAll('.rmPick').forEach(b=>b.onclick=()=>{
   if(!i1.value.trim())i1.value=b.dataset.pick
   else if(!i2.value.trim())i2.value=b.dataset.pick
   else i2.value=b.dataset.pick
   save20()
  })
  j.querySelectorAll('.palCard').forEach(b=>b.onclick=()=>{
   const name=palettes[Number(b.dataset.pal)][0]
   if(state20.pals.includes(name))state20.pals=state20.pals.filter(x=>x!==name)
   else{if(state20.pals.length>=2)state20.pals.shift();state20.pals.push(name)}
   j.querySelectorAll('.palCard').forEach((el,k)=>el.setAttribute('aria-pressed',state20.pals.includes(palettes[k][0])))
   save20()
  })
 }
 if(n===18){
  const roles=['신규 담임교사','교과 전담교사','정보·에듀테크 담당','학부모']
  const kws=['학운위 심의','개인정보 동의서','가정 활용 기준','계정 생성 연령']
  j.innerHTML=`<div class="personaBox">
   <div class="quickChips"><small>① 가장 먼저 열어 볼 사람 고르기</small><div>${roles.map(r=>`<button type="button" class="chipBtn" data-add="${r} · ">${r}</button>`).join('')}</div></div>
   <div class="quickChips"><small>② 그분이 5초 안에 검색할 키워드</small><div>${kws.map(k=>`<button type="button" class="chipBtn" data-add="${k}">${k}</button>`).join('')}</div></div>
   <textarea id="journal" rows="3" aria-label="핵심 사용자와 검색어" placeholder="예) 신규 담임교사 · 내일 수업에 쓸 앱의 학운위 심의 여부 확인"></textarea>
   <small>이 브라우저에 자동 저장</small>
  </div>`
  const field=$('journal');field.value=recall(18)
  field.oninput=()=>{remember(18,field.value);syncWorkshop();refreshBasket()}
  j.querySelectorAll('.chipBtn').forEach(b=>b.onclick=()=>{
   const v=b.dataset.add
   field.value=(field.value.trim()?field.value.trim()+(v.endsWith('· ')?'\n':', '):'')+v
   field.dispatchEvent(new Event('input'));field.focus()
  })
 }
 if(n===24){
  j.insertAdjacentHTML('afterbegin',`<div class="checkGrid2">
   <div><b>① 없는 단어 검색해 보기</b><span>내 사이트 검색창에 ‘급식’처럼 문서에 없는 단어를 입력해 보세요.</span></div>
   <div><b>② 빈 화면 대신 다음 행동</b><span>텅 빈 화면 대신 안내 문구와 추천 검색어 3개가 뜨면 통과입니다.</span></div>
  </div>`)
 }
 if(n===25){
  const mob=['가로 스크롤이 생기지 않는다','검색창과 버튼 높이가 44px 이상이다','제목과 본문이 잘리지 않고 읽힌다']
  j.insertAdjacentHTML('afterbegin',`<div class="mobChecks">${mob.map((t,k)=>`<label class="mobChip"><input type="checkbox" ${recall('mob'+k)==='true'?'checked':''} onchange="remember('mob${k}',this.checked)"><span>${t}</span></label>`).join('')}</div>`)
 }
 if(n===26){
  const saved=(recall(26)||'').split('\n---\n')
  j.innerHTML=`<div class="promptBuilder">
   <div class="pbRow"><label for="pb2Where">어느 화면에서</label><input id="pb2Where" placeholder="예) 모바일 첫 화면 검색 결과에서"></div>
   <div class="pbRow"><label for="pb2What">무엇을 했을 때 막혔나요?</label><input id="pb2What" placeholder="예) ‘동의서’를 검색하고 결과 카드를 눌렀을 때 원문 PDF로 안 넘어가"></div>
   <div class="pbRow"><label for="pb2How">어떻게 바뀌어야 하나요?</label><input id="pb2How" placeholder="예) 카드를 누르면 해당 쪽수 PDF가 새 창으로 바로 열리게 해 줘"></div>
  </div>
  <div class="pbOut"><small>완성된 AI 수정 요청문</small><blockquote id="pb2Text"></blockquote><button type="button" class="green" onclick="copy('pb2Text')">요청문 복사</button></div>`
  const w=$('pb2Where'),m=$('pb2What'),h=$('pb2How'),out=$('pb2Text')
  w.value=saved[0]||'';m.value=saved[1]||'';h.value=saved[2]||''
  const build=()=>{
   out.textContent=`${w.value.trim()||'검색 결과 화면에서'} ${m.value.trim()||'원하는 동작이 바로 이어지지 않아'}. ${h.value.trim()||'원문 쪽수로 바로 이동하게 고쳐 줘.'} 다른 화면과 기존 기능은 그대로 유지해 줘.`
   remember(26,[w.value,m.value,h.value].join('\n---\n'));syncWorkshop()
  }
  w.oninput=build;m.oninput=build;h.oninput=build;build()
 }
 if(n===33){
  const docs=[
   ['과학 실험 안내서','내 실험 안내서와 DESIGN.md를 읽고 실험 준비물·안전 수칙·순서를 찾기 쉬운 웹페이지를 만들어 줘. 기존 원문과 출처를 보존해 줘.'],
   ['독서 활동지','내 독서 활동지와 DESIGN.md를 읽고 학생들이 단계별로 질문에 답하며 읽을 수 있는 웹페이지를 만들어 줘. 원문과 출처를 보존해 줘.'],
   ['현장체험학습 안내','내 현장체험학습 안내문과 DESIGN.md를 읽고 학부모가 준비물·시간표·집결 장소를 5초 안에 찾는 웹페이지를 만들어 줘.'],
   ['동아리 모집 안내','내 동아리 소개 자료와 DESIGN.md를 읽고 활동 내용·일정·신청 방법을 한눈에 보는 웹페이지를 만들어 줘.']
  ]
  j.insertAdjacentHTML('afterbegin',`<div class="quickChips"><small>적용할 학교 자료 고르기 (눌러서 요청문 전환)</small><div>${docs.map(([t],k)=>`<button type="button" class="chipBtn" data-doc="${k}">${t}</button>`).join('')}</div></div>`)
  j.querySelectorAll('[data-doc]').forEach(b=>b.onclick=()=>{const req=$('req');if(req)req.textContent=docs[Number(b.dataset.doc)][1]})
 }
 if(!winter()&&[17,21,32].includes(n))j.innerHTML='<button class="green" onclick="exportDesign()">DESIGN.md 만들기</button>'
 if(winter()&&n===21){
  j.innerHTML='<button class="green" onclick="exportDesign()">'+(recall('mdDraft')?'내 DESIGN.md 이어서 편집':'DESIGN.md 확인하고 저장')+'</button>'
 }
 if(winter()&&n===32){
  const stop=recall(29).split('\n---\n')[1]
  j.innerHTML=`<div class="baGrid">
   <div class="baCol muted"><small>관찰 중 멈춘 곳</small><strong>${esc(stop||recall(3)||'검색을 시작할 때 어디서 망설였나요?')}</strong></div>
   <div class="baCol"><small>수정 후 달라진 행동</small><strong>${esc(recall(31)||'같은 과제를 다시 했을 때 무엇이 달라졌나요?')}</strong></div>
  </div>`
  if(recall('mdDraft'))j.insertAdjacentHTML('beforeend','<details><summary>26번에서 작성한 기준 보기</summary><blockquote style="white-space:pre-wrap">'+esc(recall('mdDraft'))+'</blockquote></details>')
 }
 if(n===27)j.innerHTML='<ol class="deploySteps"><li><b>파일 모으기</b><span>작업 폴더에 index.html과 사용한 자료 파일을 모읍니다.</span></li><li><b>GitHub Pages 설정</b><span>공개 저장소에 올리고 Settings → Pages에서 배포 브랜치를 지정합니다.</span></li><li><b>외부 기기 확인</b><span>생성된 주소를 휴대폰에서 직접 열어 봅니다.</span></li></ol>'+resource('GitHub Pages 안내','https://docs.github.com/ko/pages')
 if(n===28){
  j.innerHTML=`<div class="missionCard">
   <div class="mcHead"><small>상대에게 건넬 과제</small><button type="button" onclick="copy('pairTask')">과제 복사</button></div>
   <strong id="pairTask">이 사이트에서 학운위 심의 관련 원문을 찾아 주세요.</strong>
   <div class="mcRules"><span>말로 안내하지 않기</span><span>3초 이상 멈추는 자리 기억하기</span></div>
  </div>`
 }
 if(n===29){
  let left=30,clock=null
  const saved=(recall(29)||'').split('\n---\n')
  j.innerHTML=`<div class="timerCard">
   <div class="timerTop"><output id="obsTime">30초</output><div class="timerBtns"><button type="button" id="obsStart" class="green">30초 시작</button><button type="button" id="obsReset">초기화</button></div></div>
   <div class="prepTrack"><b id="obsBar" style="width:100%"></b></div>
  </div>
  <div class="obsSplit">
   <div><label for="obsFirst">처음 누른 곳</label><textarea id="obsFirst" rows="3" placeholder="예) 상단 메뉴 대신 가운데 검색창을 바로 누름"></textarea></div>
   <div><label for="obsStop">손이 멈춘 곳 (3초 이상)</label><textarea id="obsStop" rows="3" placeholder="예) 검색 결과가 나왔는데 원문 PDF로 가는 버튼을 못 찾음"></textarea></div>
  </div><small>이 브라우저에 자동 저장</small>`
  const f1=$('obsFirst'),f2=$('obsStop'),tm=$('obsTime'),bar=$('obsBar'),goBtn=$('obsStart'),rstBtn=$('obsReset')
  f1.value=saved[0]||'';f2.value=saved[1]||''
  const saveObs=()=>{remember(29,f1.value+'\n---\n'+f2.value);syncWorkshop()}
  f1.oninput=saveObs;f2.oninput=saveObs
  const paint=()=>{tm.textContent=left+'초';bar.style.width=(left/30*100)+'%'}
  goBtn.onclick=()=>{
   if(clock){clearInterval(clock);clock=null;goBtn.textContent='이어서 시작';return}
   if(left<=0)left=30
   goBtn.textContent='일시정지'
   clock=setInterval(()=>{if(!goBtn.isConnected){clearInterval(clock);return}if(--left<=0){clearInterval(clock);clock=null;left=0;paint();goBtn.textContent='다시 시작'}else paint()},1000)
  }
  rstBtn.onclick=()=>{clearInterval(clock);clock=null;left=30;paint();goBtn.textContent='30초 시작'}
 }
 if(n===30){
  const saved=(recall(30)||'').split('\n---\n')
  j.innerHTML=`<div class="promptBuilder">
   <div class="pbRow"><label for="pbWhere">어느 화면에서</label><input id="pbWhere" placeholder="예) 검색 결과 카드에서"></div>
   <div class="pbRow"><label for="pbWhat">무엇이 막혔나요?</label><input id="pbWhat" placeholder="예) 원문 PDF로 가는 버튼이 눈에 안 띄어"></div>
   <div class="pbRow"><label for="pbHow">어떻게 바꿀까요?</label><input id="pbHow" placeholder="예) 카드 오른쪽 아래에 ‘원문 28쪽 열기 ↗’ 버튼을 뚜렷하게 넣어 줘"></div>
  </div>
  <div class="pbOut"><small>완성된 AI 수정 요청문</small><blockquote id="pbText"></blockquote><button type="button" class="green" onclick="copy('pbText')">요청문 복사</button></div>`
  const w=$('pbWhere'),m=$('pbWhat'),h=$('pbHow'),out=$('pbText')
  w.value=saved[0]||'';m.value=saved[1]||(winter()?recall(29).split('\n---\n')[1]||'':'');h.value=saved[2]||(winter()?studio19.myReply():'')
  const build=()=>{
   const s=`${w.value.trim()||'첫 화면에서'} ${m.value.trim()||'사용자가 멈춘 부분이 있어'}. ${h.value.trim()||'핵심 버튼이 바로 보이게 고쳐 줘.'} 다른 화면과 기능은 절대 건드리지 마.`
   out.textContent=s
   remember(30,[w.value,m.value,h.value].join('\n---\n'));syncWorkshop()
  }
  w.oninput=build;m.oninput=build;h.oninput=build;build()
 }
 if(n===31){
  j.innerHTML=`<div class="baGrid">
   <div class="baCol muted"><small>수정 전 · 처음 발견한 문제</small><strong>${esc(recall(3)||'1차시에서 기록한 첫인상이 여기 표시됩니다.')}</strong><button type="button" onclick="starter()">첫 시안 다시 열기</button></div>
   <div class="baCol"><small>수정 후 · 달라진 행동</small><textarea id="journal" rows="4" aria-label="수정 후 달라진 점" placeholder="예) 검색창이 바로 보여서 10초 안에 학운위 심의 원문을 열 수 있게 됐다."></textarea><small>이 브라우저에 자동 저장</small></div>
  </div>`
  const field=$('journal');field.value=recall(31)
  field.oninput=()=>{remember(31,field.value);syncWorkshop();refreshBasket()}
 }
 if(n===34){
  const starters=['수업에 쓸 에듀테크 앱 심의 절차, 여기서 5초 만에 찾아보세요.','84쪽 AI 가이드라인 PDF 대신, 궁금한 키워드로 바로 검색하는 사이트입니다.']
  j.innerHTML=`<div class="msgGrid">
   <div class="msgEdit">
    <div class="quickChips"><small>시작 문장 예시</small><div>${starters.map(s=>`<button type="button" class="chipBtn">${s}</button>`).join('')}</div></div>
    <textarea id="journal" rows="4" aria-label="교무실 안내 글" placeholder="동료 선생님께 건넬 한 줄을 적어 보세요."></textarea>
    <div class="msgActs"><button type="button" class="green" onclick="copy('msgPreview')">안내 글 복사</button><small>자동 저장</small></div>
   </div>
   <div class="msgPhone">
    <div class="mpHead"><b>교무실 메신저 미리보기</b><span>오전 11:30</span></div>
    <div class="mpBubble"><p id="msgPreview"></p><div class="mpLink"><b>우리 학교 AI 가이드북 검색</b><span>https://…/index.html ↗</span></div></div>
   </div>
  </div>`
  const field=$('journal'),prev=$('msgPreview')
  field.value=recall(34)||''
  const sync=()=>{prev.textContent=field.value.trim()||'여기에 작성한 한 줄이 교무실 메신저 말풍선으로 표시됩니다.';remember(34,field.value);syncWorkshop()}
  field.oninput=sync
  j.querySelectorAll('.chipBtn').forEach(b=>b.onclick=()=>{field.value=b.textContent;sync()})
  sync()
 }
 if(n===35){
  const checks=[
   ['개인정보·비밀번호 없음','학생 이름, 비밀번호, 개인 메모가 포함되지 않았습니다.'],
   ['공개 권한 확인','직접 만들었거나 배포 권한이 있는 자료만 넣었습니다.'],
   ['검색 → 원문 이동 확인','첫 화면에서 검색하고 실제 PDF 쪽수까지 열어 봤습니다.'],
   ['모바일 화면 확인','휴대폰에서도 검색창과 버튼을 불편 없이 누를 수 있습니다.']
  ]
  j.innerHTML=`<div class="prepProgress"><span id="chkCount">0 / 4 확인 완료</span><i class="prepTrack"><b id="chkFill"></b></i></div><div class="prepCards">${checks.map(([t,d],idx)=>`<div class="prepCard"><label class="prepCheck"><input type="checkbox" data-chk="${idx}" ${recall('check'+idx)==='true'?'checked':''}><span class="prepBox" aria-hidden="true">✓</span><span class="prepText"><b>${t}</b><small>${d}</small></span></label></div>`).join('')}</div>`
  const boxes=j.querySelectorAll('[data-chk]')
  const syncChk=()=>{
   const done=[...boxes].filter(b=>b.checked).length
   $('chkCount').textContent=done+' / '+boxes.length+' 확인 완료'
   $('chkFill').style.width=(done/boxes.length*100)+'%'
   boxes.forEach(b=>{b.closest('.prepCard').classList.toggle('done',b.checked);remember('check'+b.dataset.chk,b.checked)})
  }
  boxes.forEach(b=>b.onchange=syncChk);syncChk()
 }
 if(n===36&&!screenMode&&!$('dBar')){
  const roomId=winter()?"1219":(code&&/^\d{4}$/.test(code))?code:'1216'
  const shareUrl='share.html'
  const learner=!practice&&!admin&&!trial
  const defaultName=(!practice&&!admin&&me?.name)?label(me):(recall('shareName')||localStorage.getItem('lecture.share.name')||'')
  j.innerHTML=`<div class="submitPractice">
   <div class="spHero">
    <b>배포한 웹사이트 주소</b>
    <a class="osPrimary" href="${shareUrl}" target="_blank" rel="opener">공유실 보기 ↗</a>
   </div>
   <form class="spForm" id="directShareForm">
    <input id="dsUrl" type="text" inputmode="url" autocapitalize="none" spellcheck="false" required aria-label="배포한 웹사이트 주소" placeholder="https://username.github.io/guidebook/" value="${esc(recall(36)||me?.replies?.[36]||'')}">
    <div class="spRow2">
     <input id="dsName" maxlength="30" aria-label="공유실 표시 이름" placeholder="공유실 표시 이름" value="${esc(defaultName.slice(0,30))}">
     <input id="dsIntro" maxlength="140" aria-label="작품 소개" placeholder="작품 소개 한 줄 (선택)" value="${esc(recall(34))}">
    </div>
    <small>공유실에 올리면 이름과 주소, 소개가 공개됩니다.</small>
    <div class="spActions">
     ${learner?'<button type="submit" id="dsPrivate">강사에게만 제출</button>':''}
     <button type="submit" class="green" id="dsSubmit">공유실에 올리기</button>
    </div>
    <small id="dsStatus" role="status">${learner&&me?.replies?.[36]?'강사에게 제출한 주소 · '+esc(me.replies[36]):''}</small>
   </form>
  </div>`
  const form=$('directShareForm'),fName=$('dsName'),fUrl=$('dsUrl'),fIntro=$('dsIntro'),btn=$('dsSubmit'),stat=$('dsStatus')
  fUrl.oninput=()=>remember(36,fUrl.value)
  form.onsubmit=async e=>{
   e.preventDefault()
   let raw=fUrl.value.trim()
   if(raw&&!/^https?:\/\//i.test(raw))raw='https://'+raw
   let validUrl=''
   try{const u=new URL(raw);if(['http:','https:'].includes(u.protocol)&&u.hostname.includes('.'))validUrl=u.href}catch{}
   const who=fName.value.trim().slice(0,30)
   const intro=fIntro.value.trim().slice(0,140)
   const privateOnly=e.submitter?.id==='dsPrivate'
   const privateBtn=form.querySelector('#dsPrivate')
   if(btn.disabled)return
   if(!privateOnly&&!who)return toast('공유실 표시 이름을 입력해 주세요.')
   if(!validUrl)return toast('올바른 웹사이트 주소를 입력해 주세요.')
   if(learner&&validUrl.length>180)return stat.textContent='주소가 너무 깁니다. 180자 이내의 배포 주소를 입력해 주세요.'
   if(!privateOnly&&validUrl.length+(intro?intro.length+1:0)>500)return stat.textContent='주소와 소개를 합쳐 500자 이내로 입력해 주세요.'
   btn.disabled=true
   if(privateBtn)privateBtn.disabled=true
   stat.textContent='제출 중…'
   try{
    if(privateOnly){
     const ok=await sync({answer:validUrl,n:36})
     stat.textContent=ok?'✓ 강사에게 제출했습니다. '+validUrl:'제출하지 못했습니다. 다시 시도해 주세요.'
     if(ok)remember(36,validUrl)
     return
    }
    const [appMod,authMod,fsMod]=await Promise.all(['app','auth','firestore'].map(m=>import(sdk+'firebase-'+m+'.js')))
    const existing=appMod.getApps().find(x=>x.name==='lectureShareDirect')
    const sApp=existing||appMod.initializeApp(CONFIG,'lectureShareDirect')
    const sAuth=authMod.getAuth(sApp),sDb=fsMod.getFirestore(sApp)
    if(!sAuth.currentUser)await authMod.signInAnonymously(sAuth)
    const suid=sAuth.currentUser.uid
    const newRef=fsMod.doc(fsMod.collection(sDb,'comments'))
    const batch=fsMod.writeBatch(sDb)
    batch.set(newRef,{project:'lecture-'+roomId,name:who,text:(validUrl+(intro?'\n'+intro:'')).slice(0,500),createdAt:fsMod.serverTimestamp(),authorId:suid})
    batch.set(fsMod.doc(sDb,'comment-cooldowns',suid),{commentId:newRef.id,lastCreatedAt:fsMod.serverTimestamp()})
    await batch.commit()
    try{
     localStorage.setItem('lecture.share.name',who)
     const owned=JSON.parse(localStorage.getItem('lecture.share.owned')||'[]')
     if(!owned.includes(newRef.id)){owned.push(newRef.id);localStorage.setItem('lecture.share.owned',JSON.stringify(owned))}
    }catch{}
    remember('shareName',who);remember(36,validUrl)
    const sent=!learner||(n===36&&await sync({answer:validUrl,n:36}))
    stat.innerHTML=`✓ <b>공유실에 등록되었습니다!</b> <a href="${shareUrl}" target="_blank" rel="opener">내 작품과 피드백 보러 가기 ↗</a>`
    if(!sent)stat.append(' 강사에게는 전송되지 않았습니다. 강사에게만 제출을 눌러 주세요.')
   }catch(err){
    console.warn('direct share error:',err)
    stat.textContent=err?.code==='permission-denied'?'등록이 거부되었습니다. 연속 등록 시 1분 뒤 다시 시도해 주세요.':'올리지 못했습니다. 네트워크를 확인해 주세요.'
   }finally{btn.disabled=false;if(privateBtn)privateBtn.disabled=false}
  }
 }
 if(n===37){
  const items=labRef()?.cartData?.().items||[]
  const shareUrl='share.html'
  j.innerHTML=`<div class="finishSummary">
   <div><small>처음 발견한 불편</small><b>${esc(recall(3)||'아직 기록 전')}</b></div>
   <div><small>담은 디자인 규칙</small><b>${items.length}개 항목</b></div>
   <div><small>달라진 행동</small><b>${esc(recall(31)||'전후 비교에서 기록해 보세요')}</b></div>
  </div>
  <div class="finishActs"><button class="green" onclick="exportDesign()">내 DESIGN.md 받기</button><a class="osOpen" href="${shareUrl}" target="_blank" rel="opener">완성작 공유실 보기 ↗</a><button onclick="showSources()">참고한 디자인 사이트</button></div>`
 }
 if(winter()&&n===37)j.querySelector('[onclick="exportDesign()"]')?.remove()
 enrichScene(n,j)
 if($('dBar'))studio19.lockForm()
 if($('dBar')&&!screenMode){
  if(n===36){
   j.innerHTML=`<div class="dHero"><div><small>이 회차 참가자에게 공개</small><h3>작품과 피드백을 한곳에</h3></div><button class="green" onclick="studio19.open('gallery')">작품 전시 열기</button></div>`
   if(!admin)j.insertAdjacentHTML('beforeend','<form id="private19"><label>강사에게만 제출<input type="url" maxlength="180" required placeholder="https://" value="'+esc(me.replies[36]||'')+'"></label><button class="green">링크 제출</button><small></small></form>')
   if($('private19'))$('private19').onsubmit=async e=>{
    e.preventDefault();if(studio19.locked())return toast('제출이 마감되었습니다.');const f=e.target,url=f.querySelector('input').value.trim()
    if(!/^https?:\/\//i.test(url))return toast('http 또는 https 주소를 입력해 주세요.')
    if(await sync({answer:url,n:36}))f.querySelector('small').textContent='제출 완료'
   }
  }
  if(n===28||n===37){
   j.querySelector('a[href="share.html"]')?.remove()
   const b=document.createElement('button');b.className='green';b.textContent='작품 전시와 피드백 →';b.onclick=()=>studio19.open('gallery');j.append(b)
  }
  if(n===31)studio19.compare(j)
 }
 if(winter()){prep19.example(j,n);flow19.decorate(j)}
}
function attendance(j){
 if(n===5){
 j.innerHTML=`<div class="oneshotTry">
  <div class="osCard">
   <div><small>강사가 원샷으로 뽑아 본 첫 페이지</small><b>대왕중학교 AI 활용 안내 센터 (원샷 초안)</b></div>
   <div class="osBtns"><a class="osOpen" href="design/examples/ex0.html" target="_blank" rel="noopener">원샷 페이지 들어가 보기 ↗</a><button type="button" id="osPeek">여기서 미리보기</button></div>
  </div>
  <div class="osFeel"><label for="oneshotFeel">직접 들어가 보니 어떤 느낌이 드셨나요?</label><textarea id="oneshotFeel" rows="2" placeholder="예) 파란 배너가 너무 크고, 어디부터 눌러야 할지 헷갈린다.">${esc(recall('oneshotFeel'))}</textarea></div>
 </div>
 <div class="waitSection"><small>이름 모르는 선생님이 보낸 이런 페이지라면 얼마나 기다려 주실까요?</small><div class="waitPicks">${missionFor(0)[2].map(x=>`<button type="button">${x}</button>`).join('')}</div><div class="waitReveal" aria-live="polite"></div></div>`
 const feel=$('oneshotFeel')
 feel.oninput=()=>remember('oneshotFeel',feel.value)
 $('osPeek').onclick=()=>{
  const box=$('box')
  box.innerHTML='<div class="between"><h3>원샷 제작 페이지 미리보기</h3><div style="display:flex;gap:8px"><a class="line" href="design/examples/ex0.html" target="_blank" rel="noopener">새 창 ↗</a><button onclick="$(\'box\').close()">닫기</button></div></div><iframe id="exampleSite" title="원샷 페이지" src="design/examples/ex0.html"></iframe>'
  box.showModal()
 }
 const out=j.querySelector('.waitReveal')
 j.querySelectorAll('.waitPicks button').forEach(b=>b.onclick=()=>{
  j.querySelectorAll('.waitPicks button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  out.innerHTML=`<p class="waitPickNote">내 선택 · <b>${esc(b.textContent)}</b> — 처음 쓰는 사람에게는 닫기 버튼이 가장 가깝습니다.</p>
  <div class="compareTable">
   <div><span>부활세제 · 여명 808</span><small>입소문과 효능에 대한 믿음</small></div>
   <div><span>정부24</span><small>대안의 불편함</small></div>
   <div><span>나이스 · K-에듀파인</span><small>업무상 강제성</small></div>
   <div><span>Final Cut Pro</span><small>브랜드에 대한 신뢰</small></div>
   <div class="emphasis"><span>이름 모르는 교사가 만든 프로그램</span><b>없습니다</b></div>
  </div>
  <p class="takeaway">강제성도, 권위도, 브랜드도 없습니다. 그래서 <b>처음부터 잘 만들어야 합니다.</b></p>`
 });return
 }
 rollCall(j)
}
function sourceRace(j){
 j.innerHTML=`<div id="raceColumns"><section><div class="raceHead"><b>PDF에서 찾기</b><output class="raceTimer">0.0초</output></div><button type="button" class="raceAction">원문 PDF 열기 ↗</button><div class="sourceView"></div></section><section><div class="raceHead"><b>사이트에서 찾기</b><output class="raceTimer">0.0초</output></div><input type="search" placeholder="예) 학운위 심의" aria-label="원문 검색"><div class="sourceView"></div></section></div><div class="raceSummary" aria-live="polite"></div>`
 const norm=s=>s.replace(/\s/g,'').replaceAll('학교운영위원회','학운위')
 const times=[null,null],summary=j.querySelector('.raceSummary')
 function updateSummary(){
  if(times[0]!=null&&times[1]!=null){
   const diff=Math.abs(times[0]-times[1]).toFixed(1)
   summary.innerHTML=`<span>PDF <b>${times[0].toFixed(1)}초</b></span><span class="raceVs">vs</span><span>사이트 <b>${times[1].toFixed(1)}초</b></span><small>원문을 바로 열어 앞뒤 문장까지 확인하는 속도의 차이 (${diff}초)</small>`
  }
 }
 j.querySelectorAll('section').forEach((s,i)=>{
 const pane=s.querySelector('.sourceView'),timerOut=s.querySelector('.raceTimer')
 let start,tick
 const found=document.createElement('button')
 found.type='button';found.className='raceDone green';found.textContent='원문 확인 완료';found.hidden=true;found.disabled=true;s.append(found)
 function startClock(){
  if(start!=null)return
  start=performance.now()
  clearInterval(tick)
  tick=setInterval(()=>{if(!timerOut.isConnected)return clearInterval(tick);timerOut.textContent=((performance.now()-start)/1000).toFixed(1)+'초'},100)
 }
 function begin(){found.textContent='원문 확인 완료';startClock();found.hidden=false;found.disabled=false}
 found.onclick=()=>{
  clearInterval(tick)
  const sec=(performance.now()-start)/1000
  times[i]=sec
  timerOut.textContent=sec.toFixed(1)+'초'
  timerOut.classList.add('done')
  found.textContent='✓ '+sec.toFixed(1)+'초 기록됨';found.disabled=true;start=null
  updateSummary()
 }
 if(!i){
  pane.innerHTML='<div class="raceBook"><img alt="가이드북 표지" src="design/assets/guide/p/01.jpg"><div><strong>AI·에듀테크 공교육 도입 및 활용 가이드라인</strong><p>84쪽 · 서울특별시교육청</p><p>PDF를 열고 ⌘F 또는 Ctrl+F로 ‘심의’를 찾아보세요.</p></div></div>'
  s.querySelector('.raceAction').onclick=()=>{begin();window.open(guidePDF,'_blank','noopener')}
  return
 }
 const input=s.querySelector('input')
 const suggest=()=>{
  pane.innerHTML='<p class="suggestLabel">추천 검색어</p><div class="suggestChips"></div>'
  const wrap=pane.lastChild
  for(const term of ['학운위 심의','개인정보','동의서']){
   const b=document.createElement('button')
   b.type='button';b.className='chipBtn';b.textContent=term
   b.onclick=()=>{input.value=term;input.oninput()}
   wrap.append(b)
  }
 }
 suggest()
 input.onfocus=startClock
 input.oninput=()=>{
 startClock();found.disabled=true
 const words=input.value.trim().split(/\s+/).filter(Boolean).map(norm)
 pane.replaceChildren();if(!words.length)return suggest()
 pages.forEach((rows,k)=>{
 const raw=rows.map(r=>r[0]).join(' '),txt=norm(raw)
 if(!words.every(w=>txt.includes(w)))return
 const b=document.createElement('button')
 b.type='button';b.className='hitRow'
 b.innerHTML=`<span>${k+1}쪽</span>${esc((rows.find(r=>words.some(w=>norm(r[0]).includes(w)))?.[0]||raw).slice(0,68))}`
 b.onclick=()=>{begin();pane.innerHTML=`<div class="pageBar"><button type="button" class="hitBack">← 검색 결과</button><a href="${guidePDF}#page=${k+1}" target="_blank" rel="noopener">PDF ${k+1}쪽 ↗</a></div><img alt="가이드북 ${k+1}쪽" src="design/assets/guide/p/${String(k+1).padStart(2,'0')}.jpg">`;pane.scrollTop=0;pane.querySelector('.hitBack').onclick=input.oninput}
 pane.append(b)
 })
 if(!pane.childElementCount)pane.innerHTML='<p class="emptyHit">결과가 없습니다. 한 단어씩 찾아보세요.</p>'
 }
 })
}

// A local, editable baseline for participants without an AI session.
function starter(){
 const source=`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>우리 학교 AI 가이드북</title>
<style>body{font:16px/1.65 system-ui,sans-serif;color:#1e2a40;margin:6% auto;padding:0 5%;max-width:840px}a{color:#285591}h1{font-size:28px}input{font:inherit;padding:9px;width:95%;max-width:420px}li{margin:14px 0}</style>
<h1>우리 학교 AI 가이드북</h1>
<p>서울특별시교육청 「AI·에듀테크 공교육 도입 및 활용 가이드라인」 v1.0</p>
<p><a href="guideline.pdf">전체 원문 보기</a></p>
<label>자료 검색　<input type="search" placeholder="예) 학운위 심의"></label><p id="stat" role="status"></p><ol></ol>
<script>
const index=${JSON.stringify(pages.map(rows=>rows.map(row=>row[0]))).replaceAll('<','\\u003c')}
const input=document.querySelector('input'),list=document.querySelector('ol')
function norm(s){return s.replace(/학교운영위원회/g,'학운위').replace(/\\s/g,'')}
function search(){
 list.replaceChildren()
 const terms=input.value.trim().split(/\\s+/).filter(Boolean).map(norm)
 index.forEach((rows,i)=>{
 if(!rows.length||!terms.every(t=>norm(rows.join(' ')).includes(t)))return
 const item=document.createElement('li'),link=document.createElement('a')
 link.href='guideline.pdf#page='+(i+1);link.textContent=(i+1)+'쪽 · '+(rows.find(x=>terms.some(t=>norm(x).includes(t)))||rows.find(x=>x.length>6)||rows[0])
 item.append(link);list.append(item)
 })
 document.getElementById('stat').textContent=list.childElementCount?list.childElementCount+'쪽을 찾았습니다.':'다른 검색어로 찾아보세요.'
}
input.oninput=search;search()
</script></html>`
 const box=$('box')
 box.innerHTML='<div class="between"><h3>가이드북 첫 시안</h3><button onclick="$(\'box\').close()">닫기</button></div><p>두 파일을 같은 폴더에 보관하세요. 실습용 검색 색인과 원문을 공개하기 전에는 사용 권한을 확인하세요.</p><iframe id="exampleSite" title="기본 검색 사이트" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe><div class="between"><button id="initialFile">index.html 받기</button><a href="'+guidePDF+'" download="guideline.pdf">guideline.pdf 받기</a></div>'
 $('exampleSite').srcdoc=source.replaceAll('guideline.pdf',new URL(guidePDF,location.href).href).replace('<a href','<a target="_blank" rel="noopener" href').replace('item.append(link)','link.target="_blank";link.rel="noopener";item.append(link)')
 $('initialFile').onclick=()=>{const a=document.createElement('a');a.download='index.html';a.href=URL.createObjectURL(new Blob([source],{type:'text/html;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
 box.showModal()
}

const scaleSteps=[0.9,1,1.12,1.25,1.4,1.55]
let userScale=Number(localStorage.getItem('training.scale'))||1
let pptScale=Number(localStorage.getItem('training.pptScale'))||1.3
function activeScale(){return document.body.classList.contains('pptMode')?pptScale:userScale}
function applyScale(){
 const z=activeScale()
 const pct=Math.round(z*100)+'%'
 if(winter()){
  const card=$('schoolCard')
  if(card)card.style.setProperty('--lecture-size',String(z))
  const root=labRef()?.document?.documentElement
  if(root){
   root.style.setProperty('--focus-scale',String(z))
   root.style.zoom='1'
   root.ownerDocument.body.style.height='100dvh'
  }
  if($('zoomVal'))$('zoomVal').textContent=Math.round(userScale*100)+'%'
  if($('pptZoomVal'))$('pptZoomVal').textContent=Math.round(pptScale*100)+'%'
  return
 }
 if($('schoolCard'))$('schoolCard').style.setProperty('--slide-zoom',String(z))
 if($('zoomVal'))$('zoomVal').textContent=Math.round(userScale*100)+'%'
 if($('pptZoomVal'))$('pptZoomVal').textContent=Math.round(pptScale*100)+'%'
 const labDoc=labRef()?.document?.documentElement
 if(labDoc)labDoc.style.zoom=String(z)
}
function stepScale(delta){
 const isPpt=document.body.classList.contains('pptMode')
 const cur=isPpt?pptScale:userScale
 let idx=scaleSteps.findIndex(v=>Math.abs(v-cur)<0.03)
 if(idx<0)idx=scaleSteps.reduce((best,v,i)=>Math.abs(v-cur)<Math.abs(scaleSteps[best]-cur)?i:best,1)
 const next=scaleSteps[Math.max(0,Math.min(scaleSteps.length-1,idx+delta))]
 if(isPpt){pptScale=next;try{localStorage.setItem(winter()?'training.1219.pptScale':'training.pptScale',String(next))}catch{}}
 else{userScale=next;try{localStorage.setItem(winter()?'training.1219.scale':'training.scale',String(next))}catch{}}
 applyScale()
}
function resetScale(){
 if(document.body.classList.contains('pptMode')){pptScale=1.3;try{localStorage.setItem(winter()?'training.1219.pptScale':'training.pptScale','1.3')}catch{}}
 else{userScale=1;try{localStorage.setItem(winter()?'training.1219.scale':'training.scale','1')}catch{}}
 applyScale()
}
function togglePPT(force){
 const on=force===undefined?!document.body.classList.contains('pptMode'):!!force
 document.body.classList.toggle('pptMode',on)
 if($('pptDock'))$('pptDock').hidden=!on
 if($('pptBtn'))$('pptBtn').setAttribute('aria-pressed',on)
 applyScale()
 try{
  if(on&&!document.fullscreenElement&&!document.webkitFullscreenElement){
   (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen)?.call(document.documentElement)?.catch?.(()=>{})
  }else if(!on&&(document.fullscreenElement||document.webkitFullscreenElement)){
   (document.exitFullscreen||document.webkitExitFullscreen)?.call(document)?.catch?.(()=>{})
  }
 }catch{}
}
window.addEventListener('keydown',e=>{
 if(!focus19.blockKey(e)&&e.key==='Escape'&&document.body.classList.contains('pptMode')&&!$('box')?.open){e.preventDefault();togglePPT(false)}
},true)
const syncFsExit=()=>{if(!document.fullscreenElement&&!document.webkitFullscreenElement&&document.body.classList.contains('pptMode'))togglePPT(false)}
document.addEventListener('fullscreenchange',syncFsExit)
document.addEventListener('webkitfullscreenchange',syncFsExit)
function showSources(){
 const box=$('box')
 box.innerHTML='<div class="between"><b>연수 자료</b><button onclick="this.closest(\'dialog\').close()">닫기</button></div><iframe class="sourcePage" title="참고한 사이트" src="workshop/sources.html"></iframe>'
 box.showModal()
}
function grading(job){
 const answers=['흡수한 열이 온도를 높이는 대신 얼음을 물로 바꾸는 데 쓰이기 때문이다.','온도가 일정한 이유는 온도가 변하지 않기 때문이다.']
 const photo=workshopMedia.exam
 job.innerHTML=`<div class="papers">${answers.map((t,i)=>`<button type="button" aria-pressed="false">${photo?`<img src="${photo}" style="object-position:${i?'right':'left'}" alt="${i?'정갈한':'휘갈겨 쓴'} 과학 서술형 답안">`:`<span>${t}</span>`}<strong>${i?'B':'A'} 먼저 채점하기</strong></button>`).join('')}</div><div role="status" id="verdict"></div>`
 job.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  job.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  $('verdict').innerHTML=`<div class="verdictHead"><b>먼저 읽은 답은 ${i?'B':'A'} · 이유를 정확히 쓴 답은 A입니다.</b><small>먼저 읽고 싶은 답과 점수를 주고 싶은 답이 같았나요?</small></div>
  <div class="verdictAnswers"><div><span>A</span><p>${answers[0]}</p></div><div><span>B</span><p>${answers[1]}</p></div></div>
  <div class="trustPillars">
   <div><b>적정기술</b><p>아무리 좋은 기능도 교실 기기와 사용하는 사람의 상황에 맞지 않으면 외면받습니다.</p></div>
   <div><b>상향 평준화 · AI Slop</b><p>누구나 3분 만에 만드는 시대에는 허술하고 뻔한 첫 화면만으로 신뢰를 잃습니다.</p></div>
   <div><b>디자인의 역할</b><p>내가 만든 좋은 내용을 사람들이 실제로 끝까지 사용하게 만드는 일입니다.</p></div>
  </div>`
  revealItem($('talk'),$('verdict'))
 })
}


function rollCall(j){
 const names=['김하늘','이서준','박지우']
 const modes=[
  ['예쁜데 불편함','UI ◎ · UX △','매번 확인 팝업이 떠서 3명에 6번 눌러야 합니다.'],
  ['투박한데 편함','UI △ · UX ◎','옛날 버튼이지만 1번 클릭으로 바로 끝납니다.'],
  ['예쁘고 편함','UI ◎ · UX ◎','보기에도 깔끔하고 원클릭으로 즉시 끝납니다.']
 ]
 j.innerHTML=`<div class="rollBar"><div class="rollSeg" role="tablist" aria-label="체험 모드">${modes.map(([t,sub],idx)=>`<button type="button" role="tab" aria-selected="${idx===0}" data-mode="${idx}"><b>${t}</b><small>${sub}</small></button>`).join('')}</div><span class="rollLive" aria-live="off">0회 클릭 · 0.0초</span><button type="button" class="rollReset">다시 하기</button></div>
 <p class="rollModeHint"></p>
 <section class="roll"><div class="rollHead"><strong>2학년 3반 · 아침 출석</strong><output></output></div>
 ${names.map((name,k)=>`<div class="pupil"><span>0${k+1}</span><b>${name}</b><button type="button" aria-label="${name} 출석">출석</button></div>`).join('')}
 <div class="confirmPop" hidden><div class="confirmBox"><strong id="popName"></strong><p>정말 출석 처리하시겠습니까? 처리 후에는 되돌리기 어렵습니다.</p><div class="confirmActs"><button type="button" class="popYes">확인</button><button type="button" class="popNo">취소</button></div></div></div>
 </section>
 <div class="rollResult" aria-live="polite"></div>`
 const tabs=[...j.querySelectorAll('.rollSeg button')],panel=j.querySelector('.roll'),result=j.querySelector('.rollResult'),live=j.querySelector('.rollLive'),hint=j.querySelector('.rollModeHint')
 const buttons=[...panel.querySelectorAll('.pupil button')],count=panel.querySelector('output'),pop=panel.querySelector('.confirmPop'),popName=panel.querySelector('#popName')
 let mode=0,step=0,clicks=0,start=null,pending=-1
 const records=new Map()
 function markDone(k){
  const btn=buttons[k]
  btn.disabled=true;btn.classList.add('done');btn.textContent='✓ 출석'
  count.textContent=++step+' / 3명'
  if(step<3){buttons[step].disabled=false;return}
  const sec=((performance.now()-start)/1000).toFixed(1)
  live.textContent=clicks+'회 클릭 · '+sec+'초'
  records.set(modes[mode][0]+' ('+modes[mode][1]+')',{clicks,sec})
  const maxC=Math.max(6,...[...records.values()].map(v=>v.clicks))
  const rows=[...records].map(([label,v])=>`<div class="recRow"><span>${label}</span><i class="recBar"><b style="width:${Math.round(v.clicks/maxC*100)}%"></b></i><strong>${v.clicks}회 · ${v.sec}초</strong></div>`).join('')
  const concept=records.size===1?'<p class="rollHint">위에서 <b>투박한데 편함</b>이나 <b>예쁘고 편함</b> 탭으로 바꿔 같은 출석을 다시 해 보세요.</p>':
   `<div class="uiuxGrid"><div><b>UI · User Interface</b><p>버튼의 모양, 색상, 크기처럼 눈에 보이고 손으로 만지는 <b>화면의 생김새</b></p></div><div><b>UX · User Experience</b><p>불필요한 확인 창 없이 <b>원하는 일을 얼마나 빠르고 편하게 마쳤는가</b></p></div></div>
   <p class="takeaway">보기엔 화려해도 불필요한 단계가 많으면 UX가 나쁘고, 투박해도 빠르면 UX는 좋습니다. 목표는 <b>보기에도 좋고, 먹기에도 좋게</b>입니다.</p>`
  result.innerHTML=rows+concept
 }
 function reset(nextMode=mode){
  mode=nextMode;step=0;clicks=0;start=null;pending=-1
  pop.hidden=true
  tabs.forEach((b,idx)=>b.setAttribute('aria-selected',idx===mode))
  panel.classList.toggle('basic',mode===1)
  panel.classList.toggle('fancy',mode===0)
  hint.textContent=modes[mode][2]
  count.textContent='0 / 3명'
  live.textContent='0회 클릭 · 0.0초'
  buttons.forEach((btn,k)=>{btn.disabled=k!==0;btn.textContent='출석';btn.classList.remove('done')})
  if(!records.size)result.innerHTML='<p class="rollHint">01번부터 순서대로 출석을 확인해 보세요. 클릭 횟수와 시간을 비교합니다.</p>'
 }
 buttons.forEach((btn,k)=>btn.onclick=()=>{
  if(k!==step)return
  if(start==null)start=performance.now()
  clicks++
  live.textContent=clicks+'회 클릭 · '+((performance.now()-start)/1000).toFixed(1)+'초'
  if(mode===0){
   pending=k
   popName.textContent=names[k]+' 학생 출석 확인'
   pop.hidden=false
   return
  }
  markDone(k)
 })
 pop.querySelector('.popYes').onclick=()=>{
  if(pending<0)return
  clicks++
  live.textContent=clicks+'회 클릭 · '+((performance.now()-start)/1000).toFixed(1)+'초'
  const k=pending;pending=-1;pop.hidden=true
  markDone(k)
 }
 pop.querySelector('.popNo').onclick=()=>{pending=-1;pop.hidden=true}
 tabs.forEach((b,idx)=>b.onclick=()=>reset(idx))
 j.querySelector('.rollReset').onclick=()=>reset(mode)
 reset(0)
}
