const $=id=>document.getElementById(id),admin=new URLSearchParams(location.search).has('teacher'),screenMode=new URLSearchParams(location.search).has('screen'),drive='https://drive.google.com/drive/folders/1T8B1Eshlepq4bcJ2uPAl0n9eY1ONV9HZ'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let stages=[]
let uid,logo='',me,st,n=0,timer,notice,last='',filter='',draft={},marks=[],idx=0,rows=[],school,loadId=0
function toast(t){$('toast').textContent=t;clearTimeout(notice);notice=setTimeout(()=>$('toast').textContent='',2600)}
const kitHub='kit/'
const pathCode=new URLSearchParams(location.search).get('room')
let code=pathCode||'',course
const emblem='<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 27h24M7 27V6a2 2 0 012-2h14a2 2 0 012 2v21"/><path d="M10 27V9l11-3v21" fill="#7eb1ff" fill-opacity=".14"/><path d="M17 18v1"/></svg>'
const modes={white:'화이트',navy:'다크 네이비',graphite:'그래파이트'}
function setMode(key){
 const root=document.documentElement
 if(!Object.hasOwn(modes,key))key='navy'
 root.dataset.theme=key==='white'?'light':'dark'
 root.dataset.palette=key==='graphite'?'graphite':'classic'
 root.dataset.mode=key;skin();syncWorkshop()
 try{localStorage.setItem('training.theme',key)}catch{}
}
function modeSelect(){
 return '<select class="modeSelect" title="화면 모드" aria-label="화면 모드" onchange="setMode(this.value)">'+Object.entries(modes).map(([key,name])=>'<option value="'+key+'" '+(key===document.documentElement.dataset.mode?'selected':'')+'>'+name+'</option>').join('')+'</select>'
}
function title(t){document.title=t? t+' · 연수실':'연수실'}
function header(end){return `<header><div class=row>${aiMark}<strong class=wide>${esc(course.title)}</strong></div><div class=row>${modeSelect()}${end}</div></header>`}
async function enterRoom(e){
 e?.preventDefault()
 const val=$('code').value.trim()
 if(!/^\d{4}$/.test(val))return $('status').textContent='숫자 네 자리를 입력하세요.'
 if(val==='0000'){location.assign('?teacher');return}
 if($('unlock').disabled)return
 $('unlock').disabled=true
 try{
 if(!db)await liveReady
 await guestSession()
 if(!await loadRoom(val))throw Error()
 const picked=$('coursePick')?.value
 if(picked&&catalog[picked]!==course){
  $('status').textContent='선택한 연수와 코드가 다릅니다. 연수 선택을 확인해 주세요.'
  return
 }
 code=val
 $('app').innerHTML=('<div class="changeRoom"><button onclick="entry()">← 다른 코드 입력</button></div>')+`<div class=entry><div class=join>${poster()}<section class=form id=form></section></div></div>`
 edit()
 }catch(e){issue(e);$('status').textContent='코드가 다르거나 열리지 않은 연수입니다. 강사에게 확인해 주세요.'}
 finally{if($('unlock'))$('unlock').disabled=false}
}
function setCourse(r){course=r;stages=r.topics.map(x=>x.split("|")[0].trim());title(r.title)}
function description(i){return course.topics[i].split('|').slice(1).join('|').trim()}
function customPoster(){return `<article class="poster plain"><div><small>${esc(course.org||'연수실')}</small><h1>${esc(course.title)}</h1><p>${esc(description(0)||stages[0])}</p></div><div class=credit><small>전체 ${stages.length}단계</small></div></article>`}
async function copyCode(v){studio19.record(v);try{await navigator.clipboard.writeText(v);toast('복사했습니다.')}catch{prompt('직접 복사해 주세요.',v)}}
const hostView=admin&&pathCode&&window===top&&new URLSearchParams(location.search).has('test')
const embedded=parent!==window&&window.name.startsWith('room-preview-')&&parent.document.getElementById('reviewDesk')!==null
const trial=embedded&&!admin
const localReview=['localhost','127.0.0.1'].includes(location.hostname)&&
 (hostView?new URLSearchParams(location.search).has('preview'):embedded&&parent.localPreview===true)
window.localPreview=localReview
const trialPerson={id:'trial',school:'연수실',name:'테스트',online:true,done:[],help:'',replies:{}}
let viewIndex=0
const trialDraft={}
function reviewDesk(){
 $('app').innerHTML=`<div id="reviewDesk"><div class="viewSlot"><iframe name="room-preview-teacher" id="instructor" title="강사 화면" src="?teacher&room=${encodeURIComponent(pathCode)}"></iframe></div><div class="viewSlot" hidden><iframe name="room-preview-student" id="learner" title="수강생 화면"></iframe></div></div><button type="button" id="viewSwitch"></button>`
 const flip=$('viewSwitch')
 function change(index){
  viewIndex=index
  if(index&&!$('learner').hasAttribute('src'))$('learner').src='?room='+encodeURIComponent(pathCode)
  const next=index===2?'강사 화면으로':'수강생 화면으로'
  flip.innerHTML=iconPair+next
  flip.title='테스트 · '+next+' 전환 · 끌어서 위치 이동'
  flip.setAttribute('aria-label',next+' 전환')
  $('instructor').parentNode.hidden=index===2
  $('learner').parentNode.hidden=index===0
  const active=$(index===2?'learner':'instructor').contentWindow
  if(active.document.getElementById('layout'))active.reflectPanels()
  if(localReview&&active.document.getElementById('noteText'))active.showNotes()
  resizeViews()
  $('instructor').contentWindow.drawTrial?.()
 }
 const iconPair='<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6h14l-4-4M17 14H3l4 4"/></svg>'
 let drag=null, moved=false, position
 const key='training.reviewButton.v2'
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
 flip.onclick=e=>{if(!moved||e.detail===0)change(viewIndex===2?0:2)}
 window.addEventListener('resize',place)
 window.addEventListener('keydown',e=>{
  if(e.repeat||e.defaultPrevented||!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return
  const frame=viewIndex===2?$('learner'):$('instructor')
  frame.contentDocument.body.dispatchEvent(new KeyboardEvent('keydown',{key:e.key,bubbles:true}))
 })
 window.addEventListener('resize',resizeViews)
 change(0)
 place()
}
function resizeViews(){
 for(const frame of document.querySelectorAll('.viewSlot iframe')){
  const slot=frame.parentElement
  if(slot.hidden)continue
  frame.style.cssText='width:100%;height:100%'
 }
}
function updateTrial(data={}){
 if(!trial||!course||!parent.trialSnapshot)return
 const person=parent.trialSnapshot.person,stage=parent.trialSnapshot.stage
 if('help' in data)person.help=data.help
 if(stage.free||stage.n===data.n){
  if('setup' in data)person.setup=data.setup
  if('done' in data)person.done=data.done
  if('answer' in data)person.replies[n]=data.answer
 }
 const change=!st||st.rev!==stage.rev,changed=JSON.stringify(me)!==JSON.stringify(person)
 st=structuredClone(stage);me=structuredClone(person)
 if(!$('layout'))shell()
 if(change){
  if(!st.free||!$('stage').dataset.current)n=st.n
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
 if(localReview){refreshList();return}
 $('trialRow').hidden=!parent.document.getElementById('learner').hasAttribute('src')
 const msg=u.replies[n]
 const html=`<div class=between><b>테스트 수강생</b><small>${u.done.includes(n)?'✓ 완료':'진행 중'}</small></div>${msg?'<p>응답 · '+esc(msg)+'</p>':''}${u.help?'<p class=warn>도움 · '+esc(u.help)+'</p><button onclick="resolveTrial()">해결 완료</button>':''}`
 if($('trialRow').innerHTML!==html)$('trialRow').innerHTML=html
}
function resolveTrial(){parent.simulatedPerson.help='';publishTrial();drawTrial()}
function startPreview(){
 setCourse(meta)
 if(hostView){title('개발 미리보기');return reviewDesk()}
 if(trial){uid='trial';updateTrial();return}
 st={n:0,free:false,rev:0}
 refreshList=()=>roster([parent.simulatedPerson])
 shell();scene();publishTrial();refreshList()
}
function optionsMenu(){
 $('box').innerHTML=`<div class=between><h3>연수실 설정</h3><button onclick="$('box').close()">닫기</button></div><div class="prefs"><label>화면 모드 ${modeSelect()}</label>
 ${course.design?winter()?resource('1219 연수 자료',kitHub):resource('구글 드라이브 자료',drive):''}<button onclick="$('box').close();document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()">전체 화면 전환</button>
 ${practice?"":localReview?"":admin?`<a href="?teacher" target=_top>내 연수</a><button onclick="copyCode('${code}')">연수 코드 ${code} 복사</button>${resource('발표 화면','?screen&room='+code)}<button onclick="copyCode(publicLink)">수강생 링크 복사</button><a target=_top href="?teacher&room=${code}&test">화면 전환 테스트</a><button onclick="endRoom()">${winter()?"복습 모드로 전환":"연수 종료"}</button><button onclick="logout()">로그아웃</button>`:trial?'':'<button onclick="$(\'box\').close();leave()">나가기</button>'}</div>`
 $('box').showModal()
}
window.simulatedPerson=trialPerson

function poster(){return course.design?`<article class="schoolPoster"><p>「하루만에 끝내는 UX/UI 기초」</p><h1>예쁜 것보다<br>불편하지 않은 것</h1><p>대왕중학교 교사 박승연</p></article>`:customPoster()}
function edit(){
 $('form').innerHTML=`<h2>참여자 등록</h2><p class=sub>학교와 이름을 입력하세요. 교표는 직접 추가할 수 있습니다.</p><form onsubmit="lookup(event)"><label for=school>학교 이름</label><input id=school placeholder="학교의 정식 명칭" required maxlength=40 value="${esc(draft.school||'')}"><label for=who>이름</label><input id=who placeholder="이름 입력" required maxlength=20 value="${esc(draft.name||'')}"><button class="full green" id=find>등록 정보 확인　→</button></form><p class=sub id=status role=status>테스트에는 가명을 사용하세요. 학교·이름·진도·응답·도움 요청은 Firebase에 저장되고 강사가 확인합니다.</p>`
 if(winter())attachSchools()
}
async function lookup(e){
 e.preventDefault();draft={code,name:$('who').value.trim().normalize(),school:$('school').value.trim().normalize()}
 if(![draft.school,draft.name].every(t=>/^[가-힣a-zA-Z0-9 .·()-]{1,40}$/.test(t))){$('status').textContent='학교명과 이름을 확인해 주세요.';return}
 if(winter())return chooseSchool()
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
 ${winter()?'<label><input type="checkbox" id="keep19"> 개인 기기에서 내 진도 기억하기</label>':""}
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
 if(cls==='steps')requestAnimationFrame(()=>revealItem($('nav'),$('nav').querySelector('.on')))
}
function reflectPanels(){
 if(!$('layout')||screenMode)return
 if(innerWidth<=980)$('app').classList.remove('side-off')
 if(innerWidth>980)$('layout').className=''
 const left=innerWidth<=980?$('layout').className==='steps':!$('app').classList.contains('side-off')
 const right=innerWidth<=740?$('layout').className==='right':!$('work').classList.contains('panel-off')
 if(embedded&&!window.frameElement.parentElement.hidden)parent.document.getElementById('reviewDesk').dataset.folded=String(!left)
 $('bSide').title=left?'단계 접기':'단계 펼치기'
 $('bSide').setAttribute('aria-expanded',left)
 $('bPane').title=right?'오른쪽 패널 접기':'오른쪽 패널 펼치기'
 $('bPane').setAttribute('aria-expanded',right)
 if(course?.design){
 $('paneLabel').innerHTML=icon('side')
 $('bPane').setAttribute('aria-label','오른쪽 패널 열기')
 $('side').inert=!right;return
 }
 $('paneLabel').textContent=(!$('board').hidden?'결과':$('pollTab').dataset.live?'설문 진행 중':admin?'참여자 · 설문':'활동 · 설문')+(right?' 접기':' 열기')
 $('side').inert=!right
}
window.addEventListener('resize',reflectPanels)
function shell(){
 document.documentElement.toggleAttribute('data-winter',winter())
 document.body.className=screenMode?'screen':''
 $('app').className=embedded?'app reviewing':'app'
 $('app').innerHTML=`<aside id=steps class="side rel">
 <div class=srow>${aiMark}<span class=sp></span><button class=ib id=bSide onclick="panel('steps')" aria-label="목차 접기">${icon('side')}</button></div>
 <div class=lookup><input type=search id=finder placeholder="장면 찾기" aria-label="장면 찾기" oninput="searchMenu(this.value)"><small hidden id=noResult>일치하는 장면이 없습니다.</small></div><div class=cvs id=nav></div>

 <button class="me me2 rel ibProfile" title="연수실 설정" onclick="optionsMenu()">${!admin&&logo?`<img class=av src="${logo}" alt="학교 마크">`:'<span class=av>'+(admin?'박':esc(me?.name[0]||''))+'</span>'}<span class=who><span>${admin?'박승연 선생님':esc(me?.name||'')+' 선생님'}<small>${admin?'연수 운영':esc(me?.school||'')}</small></span></span><span class=sp></span>${icon("gear")}</button></aside>
 <div class=main id=layout><div class=work id=work><div class=chat>
 <div class=head>${aiMark}<button class="btn mobileLeft" onclick="panel('steps')" title="연수 단계">목차</button>
 <span class=roleName>${(admin?'강사':'수강생')+' · '+(localReview?'개발':esc(code))}</span><b class=course>${esc(course.title)}</b><div id=bar></div>
 <button class=btn id=bPane onclick="panel('right')" aria-controls="side"><span id=paneLabel>활동</span></button></div>
 <section id=board hidden></section><div class=stage id=stage></div></div>
 <aside class=panel id=side>
 <div id=roomTabs><button id=peopleTab onclick="roomTab(false)" aria-pressed="true">${admin?'참여자':'내 활동'}</button><button id=pollTab onclick="roomTab(true)" aria-pressed="false">설문 · 의견</button>${localReview?'<button id=notesTab onclick="roomTab(false,true)" aria-pressed=false>코멘트</button>':''}<button class="ib closePane" onclick="panel('right')" title="패널 닫기">${icon('x')}</button></div>
 ${admin&&course.design?'<details class="cue presenterNote" open><summary><span>강사 대본</span><small id="cueStep"></small></summary><div id="cue"></div></details>':''}
 ${localReview?`<section hidden id=notes><h3 id=noteName></h3><textarea id=noteText aria-label="장면 코멘트" rows=7 oninput="saveNote()" placeholder="이 장면에서 바꿀 내용을 적어 주세요."></textarea><small>이 브라우저에 자동 저장됩니다.</small><button onclick="$('noteText').value='';saveNote()">지우기</button><button id=noteCount onclick="copyNotes()"></button></section>`:''}
 <div id=participation></div><section id=polls hidden></section></aside></div></div>
 ${screenMode?modeSelect():""}`

 if(admin)$('participation').innerHTML=`<div class=stats><div class=between><h2>접속 현황</h2>${localReview?'':'<a href="?teacher" class="btn gh" target=_top>내 연수</a>'}</div><div id=total></div><input class=space type=search placeholder="학교 또는 이름 검색" aria-label="참여자 검색" oninput="filter=this.value;last='';refreshList()"></div><div id=trialRow hidden></div><div id=roster class=roster></div><div class=answers id=answers></div><button class=smallBtn onclick="panel('right')">강의로 돌아가기</button>`
 if(course.design)setupSchool()
 reflectPanels()
 if(!practice)startPolls()
 if(code==='1219'){studio19.mount();focus19.listen()}
}
const guide='/lecture/design/'
const resource=(text,url)=>`<a class=line href="${url}" rel="${url===kitHub?"opener":"noopener"}" target=_blank>${text} ↗</a>`
const chapters=[[0,2,'시작하기'],[2,18,'1차시 · 보는 눈'],[18,28,'2차시 · 고치는 손'],[28,38,'3차시 · 검토와 배포']]
const chapter=i=>chapters.find(([a,b])=>a<=i&&i<b)
function lesson(){
 if(!course.design)return n===0?customPoster():`<section class=sheet><b class=mark>${esc(course.title)}</b><h2>${esc(stages[n])}</h2><p>${esc(description(n)||'강사의 안내에 따라 참여하고, 마치면 완료를 눌러 주세요.')}</p></section>`
 if(!n)return poster()
 if(n===1)return preparation()
 return '<article class=reading>'+deck[n].body+'</article>'
}
function mountActivity(){
 if(!course.design)return
 showSetup()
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
.wrap,.wrap div[style*="grid-template-columns"]:not(#pages):not(.card),.app:not(:has(.termPicker)),.d-wrap{grid-template-columns:minmax(0,1fr)!important}
.wrap,.app,.d-wrap,.d-top{padding:12px!important;gap:12px!important}
.wrap [style*="display:flex"]:not(.tmr){flex-wrap:wrap}
.wrap .phone-box{max-width:100%}
.app:not(:has(.termPicker)){height:auto!important;overflow:auto!important}
html:has(.stage-pane),body:has(.stage-pane){overflow:auto!important;height:auto!important}
.nav-grid{overflow:auto}
.stage-pane{min-height:0}
.d-top{position:static}
}
.d-nav,.d-part,.d-dots,.d-url{display:none}
.d-top{padding:7px 14px;justify-content:space-between;align-items:center}
.d-top .d-seg{width:auto;display:flex;margin-left:auto}
.d-top .d-seg button{padding:8px 14px;min-height:36px}
.d-wrap{padding:10px 14px!important;gap:12px;align-items:stretch}
.d-stage-box{min-height:230px;position:relative;min-width:0}
.d-browser-bar{position:absolute;right:4px;top:4px;padding:4px;background:none;border:0;z-index:1;pointer-events:none}
.d-side{gap:10px;min-width:0}
.d-card{border:0;border-radius:0;padding:4px;background:none}
.d-card p{color:var(--ink)!important;font-size:14px}
.d-card h2{font-size:15px}
.d-card small{font-size:13px}
.d-card .d-copy{min-height:40px}
.d-prompt{font-size:14px;line-height:1.45}
.d-canvas{padding:36px 12px 12px}
@media(min-width:680px){
 .d-wrap{height:calc(100dvh - 60px);grid-template-columns:minmax(0,1fr) minmax(232px,30%)!important}
 .d-side{overflow:auto}.d-stage-box{min-height:0}
}
@media(max-width:679px){.d-wrap{grid-template-columns:1fr!important}.d-top .d-seg{margin:0}}
@media(max-width:590px){.app:has(.termPicker){grid-template-columns:1fr!important}.stage-pane{min-height:460px}}

`
}
document.addEventListener('keydown',e=>{
 if(!$('finder')||$('box').open||screenMode||focus19.locked())return
 if(e.key==='Escape'&&$('layout').className){$('layout').className='';reflectPanels()}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault()
  if(innerWidth<=980)$('layout').className='steps'
  $('app').classList.remove('side-off');reflectPanels();$('finder').select()
 }
})
function toolsForScene(){
 const key='memo:'+code+':'+uid+':'+n
 return `<div class=kit><details class=refs><summary>실습 자료</summary><div class=links>${resource('가이드라인 PDF','/lecture/design/assets/oneshot/guideline.pdf')}<button onclick="library(0)">UX 설계 원칙</button><button onclick="library(16)">UI 요소</button>${resource('완성작','/lecture/design/examples/ex4.html')}</div>
 </details><details><summary>내 메모 · 이 장면</summary><textarea aria-label="개인 메모" placeholder="이 탭에만 보관됩니다." oninput="sessionStorage['${key}']=this.value">${esc(sessionStorage[key]||'')}</textarea><button onclick="copyMemo()">메모 복사</button></details></div>`
}
async function copyMemo(){try{await navigator.clipboard.writeText(document.querySelector('.kit textarea').value);toast('메모를 복사했습니다.')}catch{toast('메모를 직접 선택해 복사해 주세요.')}}
async function copy(k){studio19.record($(k).innerText);try{await navigator.clipboard.writeText($(k).innerText);toast('복사했습니다.')}catch{toast('문장을 선택해 직접 복사해 주세요.')}}
function scene(){
 $('finder').value='';$('noResult').hidden=true;menu()
 if(innerWidth<=980)$('layout').className=''
 reflectPanels()
 const mode=course.design&&practiceSets[n]?(st.free?'free':'follow'):''
 const current=code+'-'+n+(mode?'-'+mode:'')+(winter()&&flow19.has(n)?'-'+st.rev:'')
 if($('stage').dataset.current!==current){
  $('stage').dataset.current=current
  if(course.design)teach();else $('stage').innerHTML=lesson()
  $('stage').scrollTop=0
 }
 if(admin&&course.design&&!$('cue')?.dataset.slideCue)$('cue').textContent=deck[n].customNote||(typeof deck[n].action==='number'&&labRef()?.currentTip?.())||deck[n].note
 $('bar').innerHTML=`<div id=foot></div>${admin?`<div class=pace role=group aria-label="수강생 이동 방식"><button aria-pressed="${!st.free}" title="모든 수강생을 현재 장면으로 모읍니다" onclick="if(st.free)sendStage(n,false)">강사 따라가기</button><button aria-pressed="${st.free}" title="수강생이 각자 장면을 선택합니다" onclick="if(!st.free)sendStage(n,true)">자유 이동</button></div>`:`<b>${st.free?'자유 이동 중':'강사 따라가는 중'}</b>`}`
 const pos=course.design?teachingOrder.indexOf(n):n
 $('foot').innerHTML=admin||st.free?`<button class=line onclick="advanceStage(-1)" ${pos>0?'':'disabled'}>← 이전</button><b>${winter()?displayNumber(n):pos+1} / ${stages.length+(winter()?7:0)}</b><button class=green onclick="advanceStage(1)" ${pos<stages.length-1||winter()&&n===37&&part.index===0?'':'disabled'}>다음 →</button>`:`진도 ${me?.done.length||0} / ${stages.length}`
 if(!admin&&!screenMode)student()
 studio19.sceneChanged()
 if(winter()&&n===1)prep19.refresh()
}
function go(i){
 if(code==='1219'&&$('dBar')&&i!==1&&!studio19.started()&&$('board').hidden){
  if(!admin&&!screenMode)return toast('강사가 시작하면 강의로 이동합니다.')
  if(admin&&n===1&&i===0)return studio19.start().catch(()=>toast('강의 시작에 실패했습니다.'))
 }
 if(!$('board').hidden)return toast('결과 공유를 종료한 뒤 이동할 수 있습니다.');if(!admin&&!st.free&&i===n){$('layout').className='';reflectPanels();return}if(i<0||i>=stages.length)return;$('layout').className='';reflectPanels();if(admin)sendStage(i,st.free);else if(st.free){n=i;scene()}}
async function sendStage(i,free){await sync({n:i,free})}
function student(){
 showSetup()
 document.querySelectorAll('.tick').forEach(el=>el.textContent=me.done.includes(+el.dataset.index)?'✓':'')
 const opened=document.querySelector('.kit details:last-child')?.open
 if(!st.free)$('foot').textContent='진도 '+me.done.length+' / '+stages.length
 const done=me.done.includes(n)
 const qText=course.design&&n===36?'배포한 사이트 전체 주소를 입력해 주세요.':(course.design&&deck[n].question?.endsWith('?')?deck[n].question:'이 장면에서 떠오른 생각이나 적용할 점을 남겨 보세요.')
 $('participation').innerHTML=`<div class="pad stuClean">
  <section class="stuProgCard">
   <div class="stuProgRow"><div><small>내 진도</small><b>${me.done.length} / ${stages.length}</b></div><button class="stuDoneBtn ${done?'on':''}" aria-pressed="${done}" onclick="complete()">${done?'✓ 완료됨':'단계 완료'}</button></div>
   <progress class="full stuBar" max=${stages.length} value=${me.done.length}></progress>
  </section>
  <section class="stuReplyCard">
   <div class="stuReplyHead"><h3>${practice?'이 장면 메모':(course.design&&n===36?'최종 링크 제출':'강사에게 보내기')}</h3><small id="memoState">${practice?(recall('answer'+n)?'✓ 저장됨':'입력하면 자동 저장'):(me.replies[n]?'✓ 전송됨':'')}</small></div>
   <p>${esc(qText)}</p>
   <textarea rows=4 id=answer placeholder="${practice?'메모를 적으면 이 장면에 자동 보관됩니다.':'강사에게만 보입니다.'}" maxlength=180 oninput="${practice?'remember(\'answer\'+n,this.value);if($(\'memoState\'))$(\'memoState\').textContent=this.value.trim()?\'✓ 자동 저장됨\':\'입력하면 자동 저장\'':'(trial?trialDraft:sessionStorage)[\'reply\'+uid+activeRoom?.run+code+\'-\'+n]=this.value'}">${esc((trial?trialDraft:sessionStorage)['reply'+uid+activeRoom?.run+code+'-'+n]??me.replies[n]??'')}</textarea>
   <div class="stuReplyFoot">${practice?'<button class="stuSendBtn" onclick="copyCode($(\'answer\').value)">메모 복사</button>':'<button class="stuSendBtn" onclick="answer()">'+(me.replies[n]?'응답 수정':'보내기')+'</button>'}</div>
  </section>
  ${course.design?`<section class="stuQuick"><a class="stuLink" href="${guidePDF}" target="_blank" rel="noopener"><span>가이드라인 원문 PDF</span><i>↗</i></a><a class="stuLink" href="${winter()?kitHub:drive}" target="_blank" rel="${winter()?"opener":"noopener"}"><span>${winter()?"1219 연수 자료":"연수 자료 폴더 (Drive)"}</span><i>↗</i></a></section>`:''}
 </div><div class=bottom><div class=support><button class="full line" onclick="ask()">${me.help?'도움 요청 확인':'도움 요청 · 문제 신고'}</button></div><button class="smallBtn full" onclick="panel('right')">강의로 돌아가기</button></div>`
 if(winter()&&n===36&&!practice)$('participation').querySelector('.stuReplyCard').hidden=true
 if(practice){
  $('answer').value=recall('answer'+n)
  $('participation').querySelectorAll('button').forEach(b=>{if(b.getAttribute('onclick')?.includes('ask('))b.hidden=true})
 }
}
async function complete(){if(practice){me.done=me.done.includes(n)?me.done.filter(x=>x!==n):me.done.concat(n);remember("done",JSON.stringify(me.done));student();return}await sync({done:me.done.includes(n)?me.done.filter(x=>x!==n):[...me.done,n],n})}
async function answer(){let answer=$('answer').value.trim();if(!answer)return toast('내용을 입력해 주세요.')
 if(studio19.locked()&&n===36)return toast('제출이 마감되었습니다.')
 if(practice){remember('answer'+n,answer);toast('이 브라우저에 저장했습니다.');return}
 if(course.design&&n===36){try{const link=new URL(answer);if(!['https:','http:'].includes(link.protocol))throw Error()}catch{return toast('공유 링크 전체를 입력해 주세요.')}}
 if(answer&&await sync({answer,n})){toast('응답을 보냈습니다.')}}
function ask(){if(practice)return;$('box').innerHTML=`<div class=between><h3>도움 요청</h3><button onclick="$('box').close()">닫기 ×</button></div><textarea id=msg rows=3 placeholder="어디에서 막히셨나요?" maxlength=140>${esc(me.help)}</textarea><button class=green onclick="requestHelp(false)">${me.help?'수정':'보내기'}</button>${me.help?'<button onclick="requestHelp(true)">요청 취소</button>':''}`;$('box').showModal()}
async function requestHelp(cancel){if(practice)return;$('box').close();await sync({help:cancel?'':$('msg').value.trim()||'직접 봐 주세요.'})}
function roster(users){
 if(code==="1219"){studio19.roster(users);focus19.totals(users)}
 const roomHint=$('otherRooms')?.innerHTML
 let sig=n+filter+JSON.stringify(users.map(({seen,...u})=>u));if(sig===last)return;last=sig
 users=users.map(u=>({...u,answer:u.replies?.[n]}));let helped=users.filter(u=>u.help),answers=users.filter(u=>u.answer)
 $('total').innerHTML=`<div class=row><i class="dot on"></i><b>${users.filter(u=>u.online).length}</b>접속<small>등록 ${users.length}명</small></div>`
 let seen={};const ord=new Map();for(const u of [...users].reverse()){const key=u.key||label(u);seen[key]=(seen[key]||0)+1;ord.set(u,seen[key])}
 $('roster').innerHTML=users.filter(u=>(u.key||label(u)).includes(filter.trim())).map(u=>{
 let name=u.key||label(u)
 return `<div class=person><i class="dot ${u.online?'on':''}" aria-label="${u.online?'접속':'자리 비움'}"></i><strong>${esc(name)}${ord.get(u)>1?' ('+ord.get(u)+')':''}</strong><small class="${u.help?'warn':''}">${u.example?'예시':!u.online?'자리 비움':u.help?'도움 요청':code==='1219'&&!trial?'준비 '+(u.prep19?.length||0)+' / 5':n===1&&course.design?'준비 '+(u.setup?.length||0)+' / 4'+(u.done.includes(n)?' · <span>✓ 완료</span>':''):u.done.includes(n)?'✓ 완료':u.done.length+' / '+stages.length}</small></div>`
 }).join('')||(users.length?'<p class="sub space">일치하는 참여자가 없습니다.</p>':`<div id=emptyRoom><p>${esc(code)}번 방에 등록된 수강생이 없습니다. 수강생 화면의 코드와 비교해 주세요.</p><div id=otherRooms></div></div>`)
 if(!users.length){
  if(roomHint) $('otherRooms').innerHTML=roomHint
  else otherRooms($('otherRooms'))
 }
 $('answers').innerHTML=`<div class=between><b>도움 요청 ${helped.length}</b><b>응답 ${answers.length}</b></div>`+[...helped.map(u=>`<div class=msg><b>${esc(label(u))}</b><p>${esc(u.help)}</p><button class=line onclick="sync({resolve:'${u.id}'})">해결 완료</button></div>`),...answers.map(u=>`<div class=msg><b>${esc(label(u))}</b><p>${course.design&&n===36&&/^https?:\/\//i.test(u.answer)?resource('제출작 보기',esc(u.answer)):esc(u.answer)}</p></div>`)].join('')
}
document.addEventListener('keydown',e=>{if(focus19.blockKey(e)||e.repeat||e.defaultPrevented||e.isComposing||e.target.closest?.('[contenteditable=true],[role=slider],[role=tab],[role=radio]')||!$('board')?.hidden)return;if((admin||st?.free&&!screenMode||code==="1219"&&n===1&&!screenMode)&&st&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!$('box').open&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();advanceStage(e.key==='ArrowRight'?1:-1)}})
function dress(){
 document.querySelectorAll('button:not(.btn,.nav,.subStep,.ib,.send,.pill,.ibProfile,#viewSwitch,#talk button),a:not(.btn,.nav,.ib,#talk a)').forEach(el=>{
 el.classList.add('btn')
 if(el.matches('.green,.soft'))el.classList.add('pri')
 })

}
new MutationObserver(dress).observe(document.body,{childList:true,subtree:true});
if(!practice&&!localReview&&!trial){
 if(!admin&&!screenMode&&!new URLSearchParams(location.search).has('resume'))entry()
 else waitingRoom('연수실에 연결하고 있습니다')
}
const liveReady=(practice?(editingPreview?Promise.resolve().then(runPractice):requireLecture(new URLSearchParams(location.search).get('edition')).then(ok=>{if(ok)runPractice()})):localReview?Promise.resolve().then(startPreview):startLive()).catch(e=>{issue(e);card('<h1>연결을 확인해 주세요</h1><button class=btn onclick="location.reload()">다시 연결</button>')})

function dictionary(){
 const groups=['열자마자 · 오시선명','찾을 때 · 묶펼익통','누를 때 · 즉대신안','막힐 때 · 출유취엄']
 const words='5초 이해|시선 집중|선택 축소|명도 대비|정보 묶음|단계 펼침|익숙 배치|화면 통일|즉시 반응|대기 안내|클릭 신호|쉬운 안내|다음 출구|유연 입력|실행 취소|엄지 배치'.split('|')
 $('box').innerHTML=`<div class=between><h3>디자인 기본 16가지</h3><button onclick="this.closest('dialog').close()">닫기</button></div><p class=sub>핵심 노하우 ①　불편에 이름 붙이기</p>`+groups.map((g,i)=>`<h4 class=mark>${g}</h4><div class=dict>${words.slice(i*4,i*4+4).map((w,j)=>resource(w,guide+'basics16/'+String(4*i+j+1).padStart(2,'0')+'.html')).join('')}</div>`).join('')
 $('box').showModal()
}