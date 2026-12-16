const $=id=>document.getElementById(id),admin=new URLSearchParams(location.search).has('teacher'),screenMode=new URLSearchParams(location.search).has('screen'),drive='https://drive.google.com/drive/folders/1T8B1Eshlepq4bcJ2uPAl0n9eY1ONV9HZ'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let stages=[]
let uid,logo='',me,st,n=0,timer,notice,last='',filter='',draft={},marks=[],idx=0,rows=[],school,loadId=0
function toast(t){$('toast').textContent=t;clearTimeout(notice);notice=setTimeout(()=>$('toast').textContent='',2600)}
const pathCode=new URLSearchParams(location.search).get('room')
let code=pathCode||'',course
const emblem='<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 27h24M7 27V6a2 2 0 012-2h14a2 2 0 012 2v21"/><path d="M10 27V9l11-3v21" fill="#7eb1ff" fill-opacity=".14"/><path d="M17 18v1"/></svg>'
const modes={white:'화이트',navy:'다크 네이비',graphite:'그래파이트'}
function setMode(key){
 const root=document.documentElement
 if(!Object.hasOwn(modes,key))key='navy'
 root.dataset.theme=key==='white'?'light':'dark'
 root.dataset.palette=key==='graphite'?'graphite':'classic'
 root.dataset.mode=key;skin()
 try{localStorage.setItem('training.theme',key)}catch{}
}
function modeSelect(){
 return '<select class="modeSelect" title="화면 모드" aria-label="화면 모드" onchange="setMode(this.value)">'+Object.entries(modes).map(([key,name])=>'<option value="'+key+'" '+(key===document.documentElement.dataset.mode?'selected':'')+'>'+name+'</option>').join('')+'</select>'
}
function title(t){document.title=t? t+' · 연수실':'연수실'}
function header(end){return `<header><div class=row>${course.design?'<img src=room/logo.png alt="서울특별시교육청">':`<b class=org>${esc(course.org||'연수실')}</b>`}<strong class=wide>${esc(course.title)}</strong></div><div class=row>${modeSelect()}${end}</div></header>`}
function entry(){
 title('');code='';draft={};course=null;document.body.className='';$('app').className=''
 $('app').innerHTML=`<div class=gate><form class=gateBox onsubmit="enterRoom(event)"><div class=keyIcon>${emblem}${modeSelect()}</div><h1>연수실 입장</h1><label for=code>안내받은 연수 코드 네 자리를 입력하세요.</label><input id=code autocomplete=off inputmode=numeric aria-label="연수 코드" maxlength=4 required autofocus><button class="green full" id=unlock>입장하기 <svg width=17 height=17 viewBox="0 0 18 18" fill=none stroke=currentColor stroke-width="1.5"><path d="M2 9h13m-5-5 5 5-5 5"/></svg></button><p role=status id=status></p><a class="btn gh teacherEntry" href="?teacher">강사 로그인</a></form></div>`
 $('code').focus()
}
async function enterRoom(e){
 e?.preventDefault()
 const val=$('code').value.trim()
 if(!/^\d{4}$/.test(val))return $('status').textContent='숫자 네 자리를 입력하세요.'
 $('unlock').disabled=true
 try{
 await guestSession()
 if(!await loadRoom(val))throw Error()
 code=val
 $('app').innerHTML=header('<button class=line onclick="location.replace(\'./\')">코드 변경</button>')+`<div class=entry><div class=join>${poster()}<section class=form id=form></section></div></div>`
 edit()
 }catch(e){issue(e);$('status').textContent='코드가 다르거나 열리지 않은 연수입니다. 강사에게 확인해 주세요.'}
 finally{if($('unlock'))$('unlock').disabled=false}
}
function setCourse(r){course=r;stages=r.topics.map(x=>x.split("|")[0].trim());title(r.title)}
function description(i){return course.topics[i].split('|').slice(1).join('|').trim()}
function customPoster(){return `<article class="poster plain"><div><small>${esc(course.org||'연수실')}</small><h1>${esc(course.title)}</h1><p>${esc(description(0)||stages[0])}</p></div><div class=credit><small>전체 ${stages.length}단계</small></div></article>`}
async function copyCode(v){try{await navigator.clipboard.writeText(v);toast('복사했습니다.')}catch{prompt('직접 복사해 주세요.',v)}}
const hostView=admin&&pathCode&&window===top&&new URLSearchParams(location.search).has('test')
const embedded=parent!==window&&window.name.startsWith('room-preview-')&&parent.document.getElementById('reviewDesk')!==null
const trial=embedded&&!admin
const trialPerson={id:'trial',school:'연수실',name:'테스트',online:true,done:[],help:'',replies:{}}
let viewIndex=0
const trialDraft={}
function reviewDesk(){
 $('app').innerHTML=`<div id="reviewDesk"><div class="viewSlot"><iframe name="room-preview-teacher" id="instructor" title="강사 화면" src="?teacher&room=${encodeURIComponent(pathCode)}"></iframe></div><div class="viewSlot" hidden><iframe name="room-preview-student" id="learner" title="수강생 화면"></iframe></div></div><button type="button" id="viewSwitch"></button>`
 const flip=$('viewSwitch')
 function change(index){
  viewIndex=index
  if(index&&!$('learner').hasAttribute('src'))$('learner').src='?room='+encodeURIComponent(pathCode)
  const next=['나란히 보기','수강생 화면','강사 화면'][index]
  flip.innerHTML=iconPair+'테스트 · '+['강사','나란히','수강생'][index]
  flip.title='누르면 '+next+' · 끌어서 위치 이동'
  flip.setAttribute('aria-label',flip.textContent+' → '+next)
  $('reviewDesk').dataset.split=String(index===1)
  $('instructor').parentNode.hidden=index===2
  $('learner').parentNode.hidden=index===0
  resizeViews()
  $('instructor').contentWindow.drawTrial?.()
 }
 const iconPair='<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="16" height="14" rx="3"/><path d="M10 3v14"/></svg>'
 let drag=null, moved=false, position
 const key='training.reviewButton'
 try{const saved=JSON.parse(localStorage.getItem(key))
  if(Number.isFinite(saved?.x)&&Number.isFinite(saved?.y))position=saved
 }catch{}
 function place(){
  if(!position)return
  const clamp=v=>Math.min(1,Math.max(0,v))
  const x=8+clamp(position.x)*Math.max(0,innerWidth-flip.offsetWidth-16)
  const y=8+clamp(position.y)*Math.max(0,innerHeight-flip.offsetHeight-16)
  Object.assign(flip.style,{left:x+'px',top:y+'px',bottom:'auto',transform:'none'})
 }
 flip.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  const r=flip.getBoundingClientRect()
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top}
  moved=false
  flip.setPointerCapture(e.pointerId)
 }
 flip.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!moved&&Math.hypot(dx,dy)<5)return
  moved=true
  position={x:(drag.left+dx-8)/Math.max(1,innerWidth-flip.offsetWidth-16),
            y:(drag.top+dy-8)/Math.max(1,innerHeight-flip.offsetHeight-16)}
  place()
 }
 flip.onlostpointercapture=e=>{
  if(drag?.id!==e.pointerId)return
  drag=null
  if(moved)try{localStorage.setItem(key,JSON.stringify(position))}catch{}
 }
 flip.onclick=e=>{if(!moved||e.detail===0)change((viewIndex+1)%3)}
 window.addEventListener('resize',place)
 window.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return
  const frame=viewIndex===2?$('learner'):$('instructor')
  frame.contentDocument.body.dispatchEvent(new KeyboardEvent('keydown',{key:e.key,bubbles:true}))
 })
 window.addEventListener('resize',resizeViews)
 change(location.hash==='#compare'?1:0)
 place()
}
function resizeViews(){
 for(const frame of document.querySelectorAll('.viewSlot iframe')){
  const slot=frame.parentElement
  if(slot.hidden)continue
  const z=viewIndex===1?Math.min(1,slot.clientWidth/1080):1
  frame.style.cssText='width:'+Math.ceil(slot.clientWidth/z)+'px;height:'+Math.ceil(slot.clientHeight/z)+'px;transform:scale('+z+')'
 }
}
function updateTrial(data={}){
 if(!trial||!course||!parent.trialSnapshot)return
 const person=parent.trialSnapshot.person,stage=parent.trialSnapshot.stage
 if('help' in data)person.help=data.help
 if(stage.free||stage.n===data.n){
  if('done' in data)person.done=data.done
  if('answer' in data)person.replies[n]=data.answer
 }
 const change=!st||st.rev!==stage.rev,changed=JSON.stringify(me)!==JSON.stringify(person)
 st=structuredClone(stage);me=structuredClone(person)
 if(!$('layout'))shell()
 if(change){
  if(!st.free||!$('stage').innerHTML)n=st.n
  scene()
 }else if(changed)student()
 parent.document.getElementById('instructor').contentWindow.drawTrial?.()
}
function publishTrial(){
 if(!admin||!embedded)return
 parent.trialSnapshot={stage:st,person:parent.simulatedPerson}
 parent.document.getElementById('learner').contentWindow.updateTrial?.()
}
function drawTrial(){
 if(!embedded||!admin||!$('trialRow'))return
 const u=parent.simulatedPerson
 $('trialRow').hidden=!parent.document.getElementById('reviewDesk').matches('[data-split=true]')
 const msg=u.replies[n]
 const html=`<div class=between><b>테스트 수강생</b><small>${u.done.includes(n)?'✓ 완료':'진행 중'}</small></div>${msg?'<p>응답 · '+esc(msg)+'</p>':''}${u.help?'<p class=warn>도움 · '+esc(u.help)+'</p><button onclick="resolveTrial()">해결 완료</button>':''}`
 if($('trialRow').innerHTML!==html)$('trialRow').innerHTML=html
}
function resolveTrial(){parent.simulatedPerson.help='';publishTrial();drawTrial()}
function optionsMenu(){
 $('box').innerHTML=`<div class=between><h3>연수실 설정</h3><button onclick="$('box').close()">닫기</button></div><div class="prefs"><label>화면 모드 ${modeSelect()}</label>
 ${course.design?resource('구글 드라이브 자료',drive):''}
 ${admin?`<a href="?teacher" target=_top>내 연수</a><button onclick="copyCode('${code}')">연수 코드 ${code} 복사</button>${resource('발표 화면','?screen&room='+code)}<button onclick="copyCode(publicLink+'?join='+code)">수강생 링크 복사</button><a target=_top href="?teacher&room=${code}&test#compare">비교 테스트</a><button onclick="endRoom()">연수 종료</button><button onclick="logout()">로그아웃</button>`:trial?'':'<button onclick="$(\'box\').close();leave()">나가기</button>'}</div>`
 $('box').showModal()
}
window.simulatedPerson=trialPerson

function poster(){if(!course.design)return customPoster();return `<article class=poster><div><small>서울특별시교육청　교원 디자인 연수</small><h1>예쁜 것보다<br><em>불편하지</em> 않은 것</h1><p>84쪽 가이드라인을 한눈에 읽히는<br>우리 학교 안내 페이지로.</p></div><div class=credit><b>박승연</b><small>대왕중학교 · 3차시</small>${$('layout')?resource('완성작 보기',guide+'examples/ex4.html'):''}</div><svg viewBox="0 0 320 265" fill="none" aria-hidden="true"><g transform="rotate(-12 175 140)"><g stroke="#85b4fa" stroke-width="1.2"><rect x="80" y="32" width="162" height="190" stroke-dasharray="5 5"/><path d="M80 32L242 222M242 32L80 222" opacity=".35"/><g fill="#11181e"><rect x="76" y="28" width="8" height="8"/><rect x="238" y="28" width="8" height="8"/><rect x="76" y="218" width="8" height="8"/><rect x="238" y="218" width="8" height="8"/></g></g><path d="M111 55L219 151L165 152L189 207L163 218L140 164L107 197Z" stroke="#e1efff" stroke-width="4" fill="#73adff" stroke-linejoin="round"/><path d="M94 54L64 40M111 35L105 10M92 76L65 84" stroke="#73adff" stroke-linecap="round" stroke-width="4"/></g></svg></article>`}
function edit(){
 $('form').innerHTML=`<h2>참여자 등록</h2><p class=sub>학교와 이름을 입력하세요. 교표는 직접 추가할 수 있습니다.</p><form onsubmit="lookup(event)"><label for=school>학교 이름</label><input id=school placeholder="학교의 정식 명칭" required maxlength=40 value="${esc(draft.school||'')}"><label for=who>이름</label><input id=who placeholder="이름 입력" required maxlength=20 value="${esc(draft.name||'')}"><button class="full green" id=find>등록 정보 확인　→</button></form><p class=sub id=status role=status>테스트에는 가명을 사용하세요. 학교·이름·진도·응답·도움 요청은 Firebase에 저장되고 강사가 확인합니다.</p>`
}
async function lookup(e){
 e.preventDefault();draft={code,name:$('who').value.trim().normalize(),school:$('school').value.trim().normalize()}
 if(![draft.school,draft.name].every(t=>/^[가-힣a-zA-Z0-9 .·()-]{1,40}$/.test(t))){$('status').textContent='학교명과 이름을 확인해 주세요.';return}
 rows=[];pick(-1)
}
async function pick(i){
 school=rows[i]||{name:draft.school};marks=[];idx=0
 const seen=new Set()
 for(const f of school.files||[]){
  if(seen.has(f.signature||f.data))continue
  seen.add(f.signature||f.data)
  try{marks.push(await crop(f))}catch{}
 }
 confirmSchool()
}
function confirmSchool(){
 $('form').innerHTML=`<h2>우리 학교가 맞나요?</h2><p class=sub>${esc(draft.name)} 선생님 · 연수 코드 ${code}</p><div class=confirm>${marks[idx]?`<img class=badge src="${marks[idx]}" alt="교표 후보">`:'<p>학교 이름만 표시합니다.</p>'}<h3>${esc(school.name)}</h3><small>${esc(school.address||'교표 미확인')}</small><br>${marks.length>1?`<button class=mark onclick="idx=(idx+1)%marks.length;confirmSchool()">다른 후보 보기　${idx+1}/${marks.length}</button>`:''}</div>
 <button class="line full correct" onclick="replaceMark()">교표 직접 넣기</button>
 <p class=sub>확인하면 강사 명단에 <b>${esc(label({...draft,school:school.name}))}</b>으로 표시됩니다.</p>
 <button class="full green" id=join onclick="join(true)">맞아요, 등록할게요</button><div class=between><button onclick="edit()">다시 입력</button>${marks.length?'<button onclick="join(false)">교표 없이 등록</button>':''}</div>`
}
function label(u){return u.school.replace(/초등학교$/,'초').replace(/중학교$/,'중').replace(/고등학교$/,'고')+'_'+u.name}
const join=register
function icon(name){return '<svg class="i" aria-hidden="true"><use href="#i-'+name+'"/></svg>'}
function panel(cls){
 const layout=$('layout'),left=cls==='steps'
 if(innerWidth<=740||left&&innerWidth<=980)layout.className=layout.className===cls?'':cls
 else if(left)$('app').classList.toggle('side-off')
 else $('work').classList.toggle('panel-off')
 reflectPanels()
 if(cls==='steps')requestAnimationFrame(()=>$('nav').querySelector('.on')?.scrollIntoView({block:'nearest'}))
}
function reflectPanels(){
 if(!$('layout')||screenMode)return
 if(innerWidth<=980)$('app').classList.remove('side-off')
 if(innerWidth>980)$('layout').className=''
 const left=innerWidth<=980?$('layout').className==='steps':!$('app').classList.contains('side-off')
 const right=innerWidth<=740?$('layout').className==='right':!$('work').classList.contains('panel-off')
 $('bSide').title=left?'단계 접기':'단계 펼치기'
 $('bSide').setAttribute('aria-expanded',left)
 $('bPane').title=right?'오른쪽 패널 접기':'오른쪽 패널 펼치기'
 $('bPane').setAttribute('aria-expanded',right)
 $('paneLabel').textContent=(!$('board').hidden?'결과':$('pollTab').dataset.live?'설문 진행 중':admin?'참여자 · 설문':'활동 · 설문')+(right?' 접기':' 열기')
 $('side').inert=!right
}
window.addEventListener('resize',reflectPanels)
function shell(){
 document.body.className=screenMode?'screen':''
 $('app').className='app'
 $('app').innerHTML=`<aside id=steps class="side rel">
 <div class=srow><span class=mark>연수실</span><span class=sp></span><button class=ib id=bSide onclick="panel('steps')" aria-label="목차 접기">${icon('side')}</button></div>
 <div class=lookup><input type=search id=finder placeholder="장면 찾기" aria-label="장면 찾기" oninput="searchMenu(this.value)"><small hidden id=noResult>일치하는 장면이 없습니다.</small></div><div class=cvs id=nav></div>
 <button class="me me2 rel ibProfile" title="연수실 설정" onclick="optionsMenu()">${!admin&&logo?`<img class=av src="${logo}" alt="학교 마크">`:'<span class=av>'+(admin?'박':esc(me?.name[0]||''))+'</span>'}<span class=who><span>${admin?'박승연 강사':esc(me?.name||'')+' 선생님'}<small>${admin?'연수 운영':esc(me?.school||'')}</small></span></span><span class=sp></span>${icon("gear")}</button></aside>
 <div class=main id=layout><div class=work id=work><div class=chat>
 <div class=head><button class="btn mobileLeft" onclick="panel('steps')" title="연수 단계">목차</button>
 <span class=roleName>${(admin?'강사':'수강생')+' · '+esc(code)}</span><b class=course>${esc(course.title)}</b><span class=sp></span>
 <button class=btn id=bPane onclick="panel('right')" aria-controls="side"><span id=paneLabel>활동</span></button></div>
 <section id=board hidden></section><div class=stage id=stage></div><div id=bar></div></div>
 <aside class=panel id=side>
 <div id=roomTabs><button id=peopleTab onclick="roomTab(false)" aria-pressed="true">${admin?'참여자':'내 활동'}</button><button id=pollTab onclick="roomTab(true)" aria-pressed="false">설문 · 의견</button><button class="ib closePane" onclick="panel('right')" title="패널 닫기">${icon('x')}</button></div>
 <div id=participation></div><section id=polls hidden></section></aside></div></div>
 ${screenMode?modeSelect():""}<footer class="foot foot3"><span class=fl id=stepLabel></span><span class=cr>${embedded?"":esc(course.org||'')}</span><span class=fr id=mode></span></footer>`

 if(admin)$('participation').innerHTML=`<div class=stats><div class=between><h2>접속 현황</h2><a href="?teacher" class="btn gh" target=_top>내 연수</a></div><div id=total></div><input class=space type=search placeholder="학교 또는 이름 검색" aria-label="참여자 검색" oninput="filter=this.value;last='';refreshList()"></div>${course.design?'<details class=cue open><summary>강사 진행 메모</summary><p id=cue></p></details>':''}<div id=trialRow hidden></div><div id=roster class=roster></div><div class=answers id=answers></div><button class=smallBtn onclick="panel('right')">강의로 돌아가기</button>`
 reflectPanels()
 startPolls()
}
const guide='/lecture/design/'
const resource=(text,url)=>`<a class=line href="${url}" rel=noopener target=_blank>${text} ↗</a>`
const chapters=[[0,2,'시작하기'],[2,18,'1차시 · 보는 눈'],[18,28,'2차시 · 고치는 손'],[28,38,'3차시 · 남기는 규칙']]
const chapter=i=>chapters.find(([a,b])=>a<=i&&i<b)
const setup=`<section class="reading prep"><div class=sp-k>시작하기</div><h2>실습할 준비를 해 볼까요?</h2><p>연수실은 왼쪽 ⅓에 두고 오른쪽에 실습 창을 여세요.</p>
${['브라우저 창 두 개를 나란히 배치했어요.','AI 도구 하나에 로그인했어요.','GitHub에 가입하거나 로그인했어요.','필요한 프로그램을 설치하고 실행했어요.'].map((v,i)=>`<label><input type=checkbox onchange="(trial?trialDraft:sessionStorage)['setup'+${i}]=this.checked">${v}</label>${i===1?resource('ChatGPT','https://chatgpt.com/')+resource('Claude','https://claude.ai/'):i===2?resource('GitHub','https://github.com/'):''}`).join('')}</section>`
function lesson(){
 if(!course.design)return n===0?customPoster():`<section class=sheet><b class=mark>${esc(course.title)}</b><h2>${esc(stages[n])}</h2><p>${esc(description(n)||'강사의 안내에 따라 참여하고, 마치면 완료를 눌러 주세요.')}</p></section>`
 if(!n)return poster()
 if(n===1)return setup
 return '<article class=reading>'+deck[n].body+'</article>'
}
function mountActivity(){
 if(!course.design)return
 document.querySelectorAll('.prep input').forEach((el,i)=>el.checked=(trial?trialDraft:sessionStorage)['setup'+i]==='true')
 const frame=document.querySelector('#stage iframe')
 if(!frame)return
 frame.id='activity'
 const open=document.querySelector('.emb-link')||document.createElement('a')
 open.target='_blank';open.rel='noopener';open.className='emb-link';open.textContent='새 창 ↗'
 const tabs=document.querySelector('.emb-tabs')
 if(tabs)tabs.after(open)
 function show(src){
  frame.src=open.href=src
  document.querySelectorAll('.emb-tabs button').forEach(el=>{
   el.className='pill'+(el.dataset.src===src?' on':'')
   el.setAttribute('aria-pressed',el.dataset.src===src)
  })
 }
 if(tabs)tabs.onclick=e=>{if(e.target.dataset.src)show(e.target.dataset.src)}
 frame.onload=()=>{
  const doc=frame.contentDocument
  if(!doc)return
  const basics=frame.dataset.src.endsWith('basics16/index.html')
  if(basics){
   const head=open.closest('.emb-head')
   const demo=!!doc.querySelector('.d-top')
   head.classList.toggle('demoOpen',demo)
   head.querySelector('.backList')?.remove()
   open.href=doc.URL
   if(demo){
    const back=document.createElement('button')
    back.className='btn backList';back.textContent='← 원칙 16가지 목록'
    back.onclick=()=>show(frame.dataset.src)
    head.prepend(back)
    frame.title=doc.title
   }else{
    doc.defaultView.openModal=url=>show(new URL(url,doc.URL).href)
    frame.title='디자인 기본 16가지 지도'
   }
   $('stage').scrollTop=0
  }
  if(doc.querySelector('.d-seg')){
   doc.querySelector('[data-mode=bad]').textContent='개선 전'
   doc.querySelector('[data-mode=good]').textContent='개선 후'
  }
  const style=doc.createElement('style')
  style.id='skin';doc.head.append(style);skin()
  doc.querySelectorAll('a[href*="index.html#"]').forEach(a=>a.hidden=true)
 }
 show(frame.dataset.src)
}
function skin(){
 const style=$('activity')?.contentDocument?.getElementById('skin')
 if(!style)return
 const c=getComputedStyle(document.documentElement)
 style.textContent=':root{--font:Pretendard,"Apple SD Gothic Neo",sans-serif;'+Object.entries({bg:'raise',panel:'bar',panel2:'app',ink:'ink',sub:'ink-2',muted:'ink-3',line:'line',line2:'line-strong',acc:'selected-icon'}).map(([k,v])=>'--'+k+':'+c.getPropertyValue('--ds-'+v)).join(';')+'}body{font-family:var(--font)}'+`@font-face{font-family:Pretendard;src:url('/lecture/room/pretendard/PretendardVariable.woff2');font-weight:100 900;font-display:swap}
html,body{font-family:Pretendard,sans-serif;overflow-wrap:anywhere}
.d-top{padding:9px 14px}.d-seg button{transition:none;min-height:32px}
.t-btn:not(.on),.st-head h2,.pc-chunk,.pc-tags span,.d-back,.d-tabs button:not(.on),.st-hint{color:var(--ink)}
.playground{--ink:#f7f8f8;--sub:#acb5c4;color:var(--ink)}
.d-top,.d-seg,.inp{background:var(--panel);color:var(--ink)}
.d-seg button[aria-pressed=true],.seg button[aria-pressed=true],.btn.pri,.d-copy{background:var(--ink)!important;color:var(--bg)!important;border-color:var(--ink)}
.btn:not(.pri),.chk label,pre,.card,.d-title,.d-back:hover,.d-nav a:hover,.wrap [style*="color:#e5e7eb"]{color:var(--ink)!important}
.wrap [style*="color:#74b89c"],.wrap [style*="color:#a5b4fc"]{color:var(--acc)!important}
.wrap .btn{white-space:nowrap}
.wrap iframe:not(.phone-box iframe){max-width:100%}
.wrap>*,.wrap div:not(.phone-box),.app>*,.d-wrap>*{min-width:0}
.wrap,.app{overflow-wrap:anywhere}

.tmr b[style*="247"],.tmr b[style*="#f7f8f8"],[data-clk]{color:var(--ink)!important}
@media(min-width:881px){
#app.wrap:has(.phone-box)>div[style*="1.08fr"]{grid-template-columns:minmax(0,1fr) 512px!important}
}
@media(max-width:880px){
.wrap:has(.phone-box),.wrap:has(.phone-box)>div[style*="grid-template-columns"]{grid-template-columns:minmax(0,1fr)!important}
}
@media(max-width:720px){
.wrap,.wrap div[style*="grid-template-columns"]:not(#pages):not(.card),.app,.d-wrap{grid-template-columns:minmax(0,1fr)!important}
.wrap,.app,.d-wrap,.d-top{padding:12px!important;gap:12px!important}
.wrap [style*="display:flex"]:not(.tmr){flex-wrap:wrap}
.wrap .phone-box{max-width:100%}
.app{height:auto!important;overflow:auto!important}
html:has(.stage-pane),body:has(.stage-pane){overflow:auto!important;height:auto!important}
.nav-grid{max-height:185px;overflow:auto}
.stage-pane{min-height:465px}
.d-top{position:static}
}
`
}
document.addEventListener('keydown',e=>{
 if(!$('finder')||$('box').open||screenMode)return
 if(e.key==='Escape'&&$('layout').className){$('layout').className='';reflectPanels()}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault()
  if(innerWidth<=980)$('layout').className='steps'
  $('app').classList.remove('side-off');reflectPanels();$('finder').select()
 }
})
function menu(){
 const sections=course.design?chapters:[[0,stages.length,'연수 순서']]
 const nav=$('nav')
 nav.innerHTML=sections.map(([a,b,title])=>`<details ${a<=n&&n<b?'open':''}><summary>${title}<small>${b-a}</small></summary>${stages.slice(a,b).map((t,j)=>{
 const i=a+j
 return `<button class="nav ${i===n?'on':''}" ${!admin&&!st.free&&i!==n?'disabled':''} onclick="go(${i})" aria-current="${i===n?'step':'false'}"><span class=num>${String(i+1).padStart(2,'0')}</span><span class=lab>${esc(t)}</span><span class=tick data-index="${i}"></span></button>`
 }).join('')}</details>`).join('')
 nav.querySelector('.on')?.scrollIntoView({block:'nearest'})
}
function searchMenu(v){
 const term=v.trim().toLowerCase().replaceAll(' ','')
 for(const d of document.querySelectorAll('#nav details')){
 const group=d.querySelector('summary').textContent.replaceAll(' ','')
 for(const b of d.querySelectorAll('button'))b.hidden=!(group+b.textContent).toLowerCase().replaceAll(' ','').includes(term)
 d.hidden=!d.querySelector('button:not([hidden])')
 d.open=term?!d.hidden:!!d.querySelector('.on')
 }
 $('noResult').hidden=!!document.querySelector('#nav details:not([hidden])')
}
function toolsForScene(){
 const key='memo:'+code+':'+uid+':'+n
 return `<div class=kit><details class=refs><summary>실습 자료</summary><div class=links>${resource('가이드라인 PDF','/lecture/design/assets/oneshot/guideline.pdf')}<button onclick="dictionary()">16가지 사전</button>${resource('UI 용어','/lecture/room/activities/glossary.html')}${resource('완성작','/lecture/design/examples/ex4.html')}</div>
 </details><details><summary>내 메모 · 이 장면</summary><textarea aria-label="개인 메모" placeholder="이 탭에만 보관됩니다." oninput="sessionStorage['${key}']=this.value">${esc(sessionStorage[key]||'')}</textarea><button onclick="copyMemo()">메모 복사</button></details></div>`
}
async function copyMemo(){try{await navigator.clipboard.writeText(document.querySelector('.kit textarea').value);toast('메모를 복사했습니다.')}catch{toast('메모를 직접 선택해 복사해 주세요.')}}
async function copy(k){try{await navigator.clipboard.writeText($(k).innerText);toast('복사했습니다.')}catch{toast('문장을 선택해 직접 복사해 주세요.')}}
function scene(){
 $('finder').value='';$('noResult').hidden=true;menu()
 if(innerWidth<=980)$('layout').className=''
 reflectPanels()
 const current=code+'-'+n
 if($('stage').dataset.current!==current){
  $('stage').dataset.current=current
  $('stage').innerHTML=lesson()
  mountActivity()
  $('stage').scrollTop=0
 }
 if(admin&&course.design)$('cue').textContent=deck[n].note
 $('stepLabel').textContent=stages[n]
 $('mode').textContent=st.free?'수강생이 각자 앞뒤로 이동할 수 있습니다':'모두 강사와 같은 장면을 봅니다'
 $('bar').innerHTML=`<div id=foot></div>${admin?`<div class=pace role=group aria-label="수강생 이동 방식"><button aria-pressed="${!st.free}" title="모든 수강생을 현재 장면으로 모읍니다" onclick="if(st.free)sendStage(n,false)">강사 따라가기</button><button aria-pressed="${st.free}" title="수강생이 각자 장면을 선택합니다" onclick="if(!st.free)sendStage(n,true)">자유 이동</button></div>`:`<b>${st.free?'자유 이동 중':'강사 따라가는 중'}</b>`}`
 $('foot').innerHTML=admin||st.free?`<button class=line onclick="go(n-1)" ${n?'':'disabled'}>← 이전</button><b>${n+1} / ${stages.length}</b><button class=green onclick="go(n+1)" ${n<stages.length-1?'':'disabled'}>다음 →</button>`:`진도 ${me?.done.length||0} / ${stages.length}`
 if(!admin&&!screenMode)student()
}
function go(i){if(!$('board').hidden)return toast('결과 공유를 종료한 뒤 이동할 수 있습니다.');if(!admin&&!st.free&&i===n){$('layout').className='';reflectPanels();return}if(i<0||i>=stages.length)return;$('layout').className='';reflectPanels();if(admin)sendStage(i,st.free);else if(st.free){n=i;scene()}}
async function sendStage(i,free){await sync({n:i,free})}
function student(){
 document.querySelectorAll('.tick').forEach(el=>el.textContent=me.done.includes(+el.dataset.index)?'✓':'')
 const opened=document.querySelector('.kit details:last-child')?.open
 if(!st.free)$('foot').textContent='진도 '+me.done.length+' / '+stages.length
 const done=me.done.includes(n)
 $('participation').innerHTML=`<div class=pad><div class=between><h3>내 진도</h3><b class=mark>${me.done.length} / ${stages.length}</b></div><section class=task><progress class=full style="accent-color:#73adff" max=${stages.length} value=${me.done.length}></progress><p class=space>${esc(stages[n])}</p><button class="full space ${done?'pill on':'green'}" aria-pressed="${done}"  onclick="complete()">${done?'✓ 완료 취소':'완료했어요'}</button></section><section class=reply><h3>${course.design&&n===36?'링크 제출':'한 줄 응답'}</h3><p>${course.design?deck[n].question:'이번 단계에서 무엇을 배웠나요?'}</p><textarea rows=3 id=answer placeholder="강사에게만 보여요." maxlength=180 oninput="(trial?trialDraft:sessionStorage)['reply'+uid+activeRoom?.run+code+'-'+n]=this.value">${esc((trial?trialDraft:sessionStorage)['reply'+uid+activeRoom?.run+code+'-'+n]??me.replies[n]??'')}</textarea><button class=send onclick="answer()" title="${me.replies[n]?'응답 수정':'응답 보내기'}">${icon('up')}</button></section>${course.design?toolsForScene():''}</div><div class=bottom><div class=support><button class="full line" onclick="ask()">${me.help?'도움 요청 확인':'도움 요청 · 문제 신고'}</button></div><button class="smallBtn full" onclick="panel('right')">강의로 돌아가기</button></div>`
 if(opened&&course.design)document.querySelector('.kit details:last-child').open=true
}
async function complete(){await sync({done:me.done.includes(n)?me.done.filter(x=>x!==n):[...me.done,n],n})}
async function answer(){let answer=$('answer').value.trim();if(!answer)return toast('내용을 입력해 주세요.')
 if(course.design&&n===36){try{const link=new URL(answer);if(!['https:','http:'].includes(link.protocol))throw Error()}catch{return toast('공유 링크 전체를 입력해 주세요.')}}
 if(answer&&await sync({answer,n})){toast('응답을 보냈습니다.')}}
function ask(){$('box').innerHTML=`<div class=between><h3>도움 요청</h3><button onclick="$('box').close()">닫기 ×</button></div><textarea id=msg rows=3 placeholder="어디에서 막히셨나요?" maxlength=140>${esc(me.help)}</textarea><button class=green onclick="requestHelp(false)">${me.help?'수정':'보내기'}</button>${me.help?'<button onclick="requestHelp(true)">요청 취소</button>':''}`;$('box').showModal()}
async function requestHelp(cancel){$('box').close();await sync({help:cancel?'':$('msg').value.trim()||'직접 봐 주세요.'})}
function roster(users){
 const roomHint=$('otherRooms')?.innerHTML
 let sig=n+filter+JSON.stringify(users.map(({seen,...u})=>u));if(sig===last)return;last=sig
 users=users.map(u=>({...u,answer:u.replies?.[n]}));let helped=users.filter(u=>u.help),answers=users.filter(u=>u.answer)
 $('total').innerHTML=`<div class=row><i class="dot on"></i><b>${users.filter(u=>u.online).length}</b>접속<small>등록 ${users.length}명</small></div>`
 let seen={};const ord=new Map();for(const u of [...users].reverse()){const key=u.key||label(u);seen[key]=(seen[key]||0)+1;ord.set(u,seen[key])}
 $('roster').innerHTML=users.filter(u=>(u.key||label(u)).includes(filter.trim())).map(u=>{
 let name=u.key||label(u)
 return `<div class=person><i class="dot ${u.online?'on':''}" aria-label="${u.online?'접속':'자리 비움'}"></i><strong>${esc(name)}${ord.get(u)>1?' ('+ord.get(u)+')':''}</strong><small class="${u.help?'warn':''}">${u.example?'예시':!u.online?'자리 비움':u.help?'도움 요청':u.done.includes(n)?'✓ 완료':u.done.length+' / '+stages.length}</small></div>`
 }).join('')||(users.length?'<p class="sub space">일치하는 참여자가 없습니다.</p>':`<div id=emptyRoom><p>${esc(code)}번 방에 등록된 수강생이 없습니다. 수강생 화면의 코드와 비교해 주세요.</p><div id=otherRooms></div></div>`)
 if(!users.length){
  if(roomHint) $('otherRooms').innerHTML=roomHint
  else otherRooms($('otherRooms'))
 }
 $('answers').innerHTML=`<div class=between><b>도움 요청 ${helped.length}</b><b>응답 ${answers.length}</b></div>`+[...helped.map(u=>`<div class=msg><b>${esc(label(u))}</b><p>${esc(u.help)}</p><button class=line onclick="sync({resolve:'${u.id}'})">해결 완료</button></div>`),...answers.map(u=>`<div class=msg><b>${esc(label(u))}</b><p>${course.design&&n===36&&/^https?:\/\//i.test(u.answer)?resource('제출작 보기',esc(u.answer)):esc(u.answer)}</p></div>`)].join('')
}
document.addEventListener('keydown',e=>{if(!$('board')?.hidden)return;if((admin||st?.free&&!screenMode)&&st&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!$('box').open&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)&&['ArrowLeft','ArrowRight'].includes(e.key))go(n+(e.key==='ArrowRight'?1:-1))})
function dress(){
 document.querySelectorAll('button:not(.btn,.nav,.ib,.send,.pill,.ibProfile,#viewSwitch),a:not(.btn,.nav,.ib)').forEach(el=>{
 el.classList.add('btn')
 if(el.matches('.green,.soft'))el.classList.add('pri')
 })

}
new MutationObserver(dress).observe(document.body,{childList:true,subtree:true})
startLive().catch(e=>{issue(e);card('<h1>연결을 확인해 주세요</h1><button class=btn onclick="location.reload()">다시 연결</button>')})

function dictionary(){
 const groups=['열자마자 · 오시선명','찾을 때 · 묶펼익통','누를 때 · 즉대신안','막힐 때 · 출유취엄']
 const words='5초 이해|시선 집중|선택 축소|명도 대비|정보 묶음|단계 펼침|익숙 배치|화면 통일|즉시 반응|대기 안내|클릭 신호|쉬운 안내|다음 출구|유연 입력|실행 취소|엄지 배치'.split('|')
 $('box').innerHTML=`<div class=between><h3>디자인 기본 16가지</h3><button onclick="this.closest('dialog').close()">닫기</button></div><p class=sub>핵심 노하우 ①　불편에 이름 붙이기</p>`+groups.map((g,i)=>`<h4 class=mark>${g}</h4><div class=dict>${words.slice(i*4,i*4+4).map((w,j)=>resource(w,guide+'basics16/'+String(4*i+j+1).padStart(2,'0')+'.html')).join('')}</div>`).join('')
 $('box').showModal()
}