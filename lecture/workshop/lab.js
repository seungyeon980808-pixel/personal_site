const by=id=>document.getElementById(id), q=s=>document.querySelector(s), lesson=by('lesson'),work=by('work')
const pad=n=>String(n).padStart(2,'0'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
const groups=['UX 설계 원칙','UI 요소','디자인 기법','AI 스킬']
const skills=[
['UI UX Pro Max','참고 화면의 색과 글꼴, 간격을 살펴보고 우리 학교 자료에 어울리는 기준을 제안해 줘.','nextlevelbuilder/ui-ux-pro-max-skill'],
['Frontend Design','가이드북 원문을 바로 찾을 수 있는 학교 웹사이트를 만들어 줘. 첫 화면에 검색창과 대상별 바로가기를 배치해 줘.','anthropics/skills/tree/main/skills/frontend-design'],
['Apple Design','팝업이 어디에서 열렸는지 알 수 있게 해 줘. 배경은 부드럽게 흐리고, 닫으면 원래 버튼으로 초점을 돌려줘. 동작 줄이기도 지원해 줘.','emilkowalski/skills'],
['Impeccable','학교 안내 화면에서 내용이 중복되거나 다음 행동이 불분명한 곳을 찾아줘. 변경 전에 이유와 수정안을 알려줘.','pbakaus/impeccable']]
const names=[...lessons.map(row=>row[0]),'카드 효과 비교','곡률과 간격']
const bounds=[0,16,48,56,60],group=i=>+i>=60?2:bounds.findIndex(n=>i<n)-1,featured=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,17,18,19,16,20,23,26,32,41,42,48,49,50,51,52,53,60,58]
const basketKey='sy-school-v2:'+(new URLSearchParams(location.search).get('owner')||'personal')
let state={},available=true
try{state=JSON.parse(localStorage.getItem(basketKey)||'{}')}catch{available=false}
state.entries??={};state.notes??={};state.settings??={}
let id=0,timer,notifyTimer,mode='bad',rule='',stage=0
function persist(){try{localStorage.setItem(basketKey,JSON.stringify(state))}catch{available=false}by('status').textContent=available?'이 기기에 저장됨':'저장 불가 · 파일로 받기'}
function toast(t){by('notice').textContent=t;clearTimeout(notifyTimer);notifyTimer=setTimeout(()=>by('notice').textContent='',2200)}
function drawer(s){for(let n of ['left','right'])by(n).classList.toggle('show',n===s)}
for(const key of ['project','problems','reference']){
 const el=by(key);el.value=state[key]??(key==='project'?'우리 학교 가이드북':'')
 state[key]=el.value;el.oninput=()=>{state[key]=el.value;persist()}
}
function nav(){
 const open=[...document.querySelectorAll('nav details')].map(e=>e.open)
 const button=(i,n,title)=>`<button data-go="${i}" class="${i===id?'active':''}"><small>${pad(n)}</small>${title}<span class="sp"></span>${state.entries[i]?'✓':''}</button>`
 q('nav').innerHTML='<button onclick="go(0)">순서대로 체험하기</button><small>디자인 참고서 · 60</small>'+groups.map((g,k)=>`<details ${open[k]||(!featured.includes(id)&&group(id)===k)?'open':''}><summary>${g}<small>${bounds[k+1]-bounds[k]}</small></summary>${names.slice(bounds[k],bounds[k+1]).map((t,i)=>button(i+bounds[k],i+1,t)).join('')}</details>`).join('')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.go!=null)go(+b.dataset.go,!!b.closest("details"))
 if(b.dataset.delete!=null){delete state.entries[b.dataset.delete];state.order=state.order.filter(n=>n!=b.dataset.delete);persist();records();updateBtn()}
})
function add(){
 if(!state.order.includes(id))state.order.push(id);state.entries[id]={rule,title:names[id],note:state.notes[id]||''};persist();records();updateBtn();toast('장바구니에 담았습니다')}
function markdown(){
 let s='# '+(state.project.trim()||'디자인 가이드')+'\n'
 if(state.persona)s+='\n## 핵심 사용자와 첫 검색어\n'+state.persona+'\n'
 if(state.oneshot)s+='\n## 원샷 시안에서 느낀 점\n'+state.oneshot+'\n'
 if(state.problems)s+='\n## 처음 발견한 문제\n'+state.problems+'\n'
 if(state.reference)s+='\n## 참고할 디자인\n'+state.reference+'\n'
 groups.forEach((g,k)=>{
 let keys=state.order.filter(i=>group(i)===k)
 if(k===2&&keys.length)s+='\n동작 줄이기 설정을 존중한다. 같은 효과의 값이 다르면 개별 요소에 지정한 설정을 우선한다.\n'
 if(keys.length)s+='\n## '+(k===3?'활용할 도구 및 요청문':g)+'\n'
 for(let i of keys){let v=state.entries[i];s+='\n### '+(v.title||names[i])+'\n'+v.rule+'\n'+(v.note?'\n내 요청 — '+v.note+'\n':'')}
 })
 return s+'\n## 검수\n가이드북 검색 결과는 쪽수와 원문 링크를 제공한다. 실제 학생 정보는 쓰지 않는다. 키보드와 휴대폰으로 점검한다.\n'
}
function preview(){by('md').value=markdown();by('doc').showModal()}
function saveFile(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([by('doc').open?by('md').value:markdown()],{type:'text/markdown;charset=utf-8'}));a.download='DESIGN.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
by('copy').onclick=async()=>{try{await navigator.clipboard.writeText(by('md').value);by('copy').textContent='복사됨';setTimeout(()=>by('copy').textContent='복사',1500)}catch{by('md').select();by('copy').textContent='직접 복사'}}
function startTask(){
 by('inlineTask').hidden=false
 if(by('debrief')&&!by('debrief').hidden){
  if(document.documentElement.hasAttribute('data-winter-lab'))by('debrief').hidden=true
  else by('actions').querySelector('[aria-controls=debrief]').click()
 }
 lesson.hidden=by('actions').hidden=true
 work.scrollTop=0
}
function finishTask(){
 if(by('inlineTask').hidden)return
 clearTimeout(timer)
 by('inlineTask').hidden=true
 if(document.documentElement.hasAttribute('data-winter-lab')&&by('debrief'))by('debrief').hidden=false
 else if(by('debrief')&&!by('debrief').hidden)by('actions').querySelector('[aria-controls=debrief]').click()
 lesson.hidden=by('actions').hidden=false
 work.replaceChildren()
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!by('doc').open)finishTask()})
function writeRequest(){
 startTask()
 work.innerHTML=`<div class="center" style="text-align:left"><h2>${names[id]} · 내 사이트에 쓴다면?</h2><textarea id="answer" rows="4" aria-label="내 요청문" placeholder="어디에, 어떻게 적용할지 적어 보세요."></textarea><details><summary>예시 요청문</summary><p id="sample"></p></details><div class="row"><button class="primary" id="submit">장바구니에 담기</button></div></div>`
 by('sample').textContent=rule;by('answer').value=(document.documentElement.hasAttribute('data-winter-lab')?parent.exerciseDraft19(id):'')||state.notes[id]||'';by('answer').focus()
 by('submit').onclick=()=>{state.notes[id]=by('answer').value.trim();add();finishTask()}
}
function go(n,all=false,set=null){
 clearTimeout(timer);
 if(n<0||n>=names.length)return;finishTask()
 by('actions').hidden=false;drawer('');id=n;history.replaceState(null,'','#'+(n+1))
 const k=group(n),ix=all?-1:featured.indexOf(n),seq=ix<0?names.map((_,i)=>i):featured,j=seq.indexOf(n)
 by('pos').textContent=(ix<0?'전체 ':'추천 ')+pad(j+1)+' / '+seq.length
 for(let [key,d] of [['prev',-1],['next',1]]){by(key).disabled=seq[j+d]==null;by(key).onclick=()=>go(seq[j+d],all)}
 by('tag').textContent=n===60?'종합 실습':groups[k]+'　/　'+pad(n===61?9:(n-bounds[k]+1))+'　'+names[n]
 by('actions').innerHTML='<button onclick="writeRequest()">내 요청문 덧붙이기</button><span class="sp"></span><button class="primary" id="add"  onclick="add()"></button>'
 by('debrief')?.remove()
 rule='';lesson.innerHTML='';lesson.scrollTop=0
 renderExercise(n,set);explain()
 updateBtn();records()
}
function bootLab(){
 state.order??=Object.keys(state.entries).map(Number)
 function paint(){
 const i=state.theme||0
 Object.assign(document.documentElement.dataset,{theme:i===1?'light':'dark',palette:i===2?'gray':'classic'})
 const label=['다크 네이비','화이트','그래파이트']
 by('theme').title=label[i]+' · '+label[(i+1)%3]+'로 전환'
 by('theme').setAttribute('aria-label',by('theme').title)
 const n=state.teacher||'박승연'
 by('avatar').textContent=n.slice(0,1)
 by('teacher').textContent=n+' 선생님'
 persist()
 }
 paint()
 new MutationObserver(()=>{document.querySelectorAll('.liveDemo').forEach(f=>{if(f.contentDocument)f.contentDocument.documentElement.dataset.theme=document.documentElement.dataset.theme})}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
 by('theme').onclick=()=>{state.theme=((state.theme||0)+1)%3;paint()}
 by('who').onclick=()=>{by('profile').hidden=false;by('who').hidden=true;by('nick').value=state.teacher||'박승연';by('nick').select()}
 by('profile').onsubmit=e=>{e.preventDefault();state.teacher=by('nick').value.trim().replace(/\s*선생님$/,'');by('who').hidden=false;by('profile').hidden=true;paint()}
 const fs=by('fs'),d=document,root=d.documentElement
 const full=()=>d.fullscreenElement||d.webkitFullscreenElement
 const update=()=>{fs.title=full()?'전체 화면 종료':'전체 화면';fs.setAttribute('aria-label',fs.title);fs.setAttribute('aria-pressed',!!full())}
 d.addEventListener('fullscreenchange',update);d.addEventListener('webkitfullscreenchange',update)
 fs.onclick=async()=>{try{
 if(full())await (d.exitFullscreen||d.webkitExitFullscreen).call(d)
 else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)
 }catch{toast('이 브라우저의 전체 화면 메뉴를 사용해 주세요.')}}
}
function updateBtn(){
 const b=by('add');if(!b)return
 const item=state.entries[id]
 b.textContent=!item?'장바구니에 담기':item.rule===rule?'✓ 담았습니다':'변경한 설정 담기'
 b.disabled=!!item&&item.rule===rule
}
function records(){
 if(self!==top) setTimeout(()=>parent.postMessage("school-basket",location.origin),0)
 nav()
 state.order=state.order.filter(i=>state.entries[i])
 const list=by('items')
 list.innerHTML='<b>담은 항목　'+state.order.length+'</b>'
 if(!state.order.length)list.innerHTML+='<p class="note">마음에 드는 효과를 담으면 여기에 모입니다.</p>'
 for(const i of state.order){
 const v=state.entries[i],row=document.createElement('details')
 row.innerHTML=`<summary></summary><p></p><textarea rows="2" aria-label="${names[i]} 요청문" placeholder="내 요청을 덧붙이세요"></textarea><div class="row"><button data-go="${i}">보기</button><button class="clip">복사</button><button data-delete="${i}" aria-label="${names[i]} 삭제">빼기</button></div>`
 row.querySelector('summary').textContent=v.title||names[i]
 const area=row.querySelector('textarea')
 row.querySelector('p').textContent=v.rule;area.value=v.note||''
 area.oninput=()=>{state.notes[i]=v.note=area.value;persist()}
 row.querySelector('.clip').onclick=async e=>{const b=e.currentTarget;const text=v.rule+(v.note?'\n'+v.note:'')
 try{await navigator.clipboard.writeText(text);parent.studio19?.record(text);b.textContent='복사됨';setTimeout(()=>b.textContent='복사',1300)}
 catch{const field=document.createElement('textarea');field.readOnly=true;field.value=text;row.append(field);field.select();field.onblur=()=>field.remove()}}
 list.append(row)
 }
}
function loadHash(){const n=Number(location.hash.slice(1));go(Number.isInteger(n)&&n>0&&n<=names.length?n-1:0)}
window.addEventListener('hashchange',loadHash)
document.addEventListener('keydown',e=>{if(e.key==='Escape')drawer('')})
bootLab();if(self===top)loadHash()

if(self!==top){
 document.body.classList.add('embeddedLab')
 const originalLessons=lessons.map(row=>row.slice()),originalTips=instructions.slice()
 window.editableLessons=()=>originalLessons.map(([title,heading,,prompt],i)=>({title,heading,prompt,lead:originalTips[i]}))
 window.applyEdits=data=>originalLessons.forEach((row,i)=>{
  const changes=data['e'+i]||{}
  lessons[i][1]=changes.heading||row[1]
  lessons[i][3]=changes.prompt||row[3]
  instructions[i]=changes.lead||originalTips[i]
 })
 window.pauseExamples=()=>{clearTimeout(timer);lesson.querySelectorAll('.liveDemo').forEach(f=>f.remove())}
 window.directory=()=>groups.map((name,k)=>{
  const list=names.slice(bounds[k],bounds[k+1]).map((t,i)=>[bounds[k]+i,t])
  if(k===2)list.push([61,names[61]])
  return [name,list.length,bounds[k],list]
 })
 window.showExample=(i,set,locked)=>{
  go(i,true,set)
  if(locked&&by('sequence')){
   const pos=by('sequence').querySelector('.seqPos')
   by('sequence').textContent=pos?pos.textContent:''
  }
 }
 window.activeId=()=>id
 window.currentTitle=()=>names[id]
 window.currentTip=()=>instructions[id]||''
 window.codexPrompt19=()=>rule
 window.cartData=()=>({items:state.order.map(i=>[i,state.entries[i]?.title||names[i]]),md:markdown()})
 window.removeItem=i=>{delete state.entries[i];persist();records();updateBtn()}
 window.syncNotes=(a,b,c,d)=>{state.problems=by('problems').value=a||'';state.reference=by('reference').value=b||'';if(c!==undefined)state.oneshot=c||'';if(d!==undefined)state.persona=d||'';persist()}
}

function lessonArrows(e){
 if(document.documentElement.hasAttribute('data-winter-lab'))return
 if(parent===window||e.repeat||e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
 if(e.target.closest?.('input,select,textarea,[contenteditable=true],[role=slider],[role=tab],[role=radio]')||document.querySelector('dialog[open]')||!by('inlineTask').hidden)return
 if(!parent.document.getElementById('labFrame'))return
 e.preventDefault()
 parent.document.body.dispatchEvent(new KeyboardEvent('keydown',{key:e.key,bubbles:true,cancelable:true}))
}
document.addEventListener('keydown',lessonArrows)
