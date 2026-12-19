function revealItem(panel,item){
 if(!item)return
 const box=panel.getBoundingClientRect(),row=item.getBoundingClientRect()
 if(row.top<box.top)panel.scrollTop+=row.top-box.top
 else if(row.bottom>box.bottom)panel.scrollTop+=row.bottom-box.bottom
}
function subStepsOf(i){
 if(!course?.design)return null
 if(winter()&&flow19.has(i)&&i!==6)return null
 if(typeof multiSlides!=='undefined'&&multiSlides[i])return multiSlides[i].slice(0,winter()&&i===6?4:undefined).map((label,idx)=>({label,idx,raw:idx}))
 if(typeof practiceSets!=='undefined'&&practiceSets[i]){
  const set=practiceSets[i]
  const hasOv=typeof partOverviews!=='undefined'&&!!partOverviews[i]
  const items=set.map((k,idx)=>{
   const refBtn=document.querySelector('#refs [data-example="'+k+'"]')
   const label=refBtn?refBtn.textContent.replace(/^\d+\s*/,''):({61:'곡률과 간격'})[k]||(idx+1)+'단계'
   return {label,idx,raw:idx,id:k}
  })
  return items
 }
 return null
}
function menu(){
 const sections=course.design?chapters:[[0,stages.length,'연수 순서']]
 const curPos=course.design?teachingOrder.indexOf(n):n
 function group([a,b,title]){
  const content=(course.design?teachingOrder:stages.map((_,i)=>i)).slice(a,b).map((i,j)=>{
   if(winter()&&i===1)return prep19.labels.map((name,k)=>`<button class="nav" data-prep-page="${k}" onclick="prep19.jump(${k})"><span class=num>0${k+1}</span><span class=lab>${name}</span></button>`).join('')
   const t=stages[i]
   const label=course.design&&({7:'디자인과 사람',8:'첫 시안과 문제 발견',9:'직접 써 보는 UX',13:'UI와 움직임',17:'내 사이트에 적용',18:'사용자와 기준',22:'화면 수정과 배포',28:'사용성 점검',32:'정리와 공유'})[i]
   const subs=subStepsOf(i)
   const curRaw=part.scene===i?part.index:(typeof partOverviews!=='undefined'&&partOverviews[i]?-1:0)
   const activeIdx=subs&&i===n?subs.findIndex(s=>s.raw===curRaw):-1
   const badge=subs?`<span class="stepCount" data-scene-count="${i}">${i===n&&activeIdx>=0?(activeIdx+1)+'/'+subs.length:subs.length}</span>`:''
   const locked=!admin&&!st.free
   const subHtml=subs&&i===n?`<div class="subSteps" data-scene-subs="${i}">${subs.map((s,idx)=>`<button class="subStep ${idx===activeIdx?'subOn':''}" ${locked&&idx!==activeIdx?'disabled':''} data-sub-raw="${s.raw}" onclick="jumpSubStep(${i},${s.raw})"><span class="subDot"></span><span>${esc(s.label)}</span></button>`).join('')}</div>`:''
   return `${label?'<div class="unitName">'+label+'</div>':''}<button class="nav ${i===n?'on':''}" ${locked&&i!==n?'disabled':''} onclick="${i===n&&typeof partOverviews!=='undefined'&&partOverviews[i]?'renderPartOverview('+i+')':'go('+i+')'}" aria-current="${i===n?'step':'false'}"><span class=num>${String(winter()?displayNumber(i):a+j+1).padStart(2,'0')}</span><span class=lab>${esc(t)}</span>${badge}<span class=tick data-index="${i}"></span></button>${subHtml}`
  }).join('')
  return `<details ${a<=curPos&&curPos<b?'open':''}><summary>${title}<small>${b-a+(winter()&&a===0?2:0)}</small></summary>${content}</details>`
 }
 $('nav').innerHTML=sections.map(g=>group(g)).join('')
 // The lab iframe also rebuilds the menu after the first render.
 if(winter())flow19.nav()
 if(winter()&&n===1)prep19.refresh()
 if(localReview)showNotes()
 revealItem($('nav'),$('nav').querySelector('.subOn')||$('nav').querySelector('.on'))
}
function jumpSubStep(sceneId,raw){
 if(typeof multiSlides!=='undefined'&&multiSlides[sceneId])return renderSceneSlide(sceneId,raw)
 if(raw===-1&&typeof renderPartOverview==='function')return renderPartOverview(sceneId)
 if(typeof practiceSets!=='undefined'&&practiceSets[sceneId]?.[raw]!=null)return selectExercise(practiceSets[sceneId][raw])
}
function syncSubNav(){
 const subs=$('nav')?.querySelector('[data-scene-subs="'+n+'"]')
 const count=$('nav')?.querySelector('[data-scene-count="'+n+'"]')
 const list=subStepsOf(n)
 if(!list)return
 const curRaw=part.scene===n?part.index:(typeof partOverviews!=='undefined'&&partOverviews[n]?-1:0)
 const pos=list.findIndex(s=>s.raw===curRaw)
 if(count)count.textContent=pos>=0?(pos+1)+'/'+list.length:String(list.length)
 if(subs){
  subs.querySelectorAll('.subStep').forEach(b=>{
   const on=Number(b.dataset.subRaw)===curRaw
   b.classList.toggle('subOn',on)
   if(on)revealItem($('nav'),b)
  })
 }
}
function searchMenu(v){
 const norm=s=>s.toLowerCase().replaceAll(' ','')
 const term=norm(v)
 for(const b of $('nav').querySelectorAll('button')){
  let path=b.textContent
  for(let p=b.parentElement;p!==$('nav');p=p.parentElement)path+=p.firstElementChild.textContent
  b.hidden=!norm(path).includes(term)
 }
 for(const d of $('nav').querySelectorAll('details')){
  d.hidden=!d.querySelector('button:not([hidden])')
  d.open=term?!d.hidden:!!d.querySelector('.on')
 }
 $('noResult').hidden=!$('nav').querySelector('button:not([hidden])')
}
const noteKey=i=>'lecture:review:'+code+':'+i
function showNotes(){
 $('noteName').textContent=(course.design?displayNumber(n):n+1)+' · '+stages[n]
 $('noteText').value=localStorage[noteKey(n)]||''
 markNotes()
}
function markNotes(){
 document.querySelectorAll('#nav .tick').forEach(el=>el.closest('button').classList.toggle('noted',!!localStorage[noteKey(el.dataset.index)]))
 $('noteCount').textContent='모든 코멘트 복사 ('+stages.filter((_,i)=>localStorage[noteKey(i)]).length+')'
}
function saveNote(){
 const value=$('noteText').value
 if(value.trim())localStorage[noteKey(n)]=value
 else localStorage.removeItem(noteKey(n))
 markNotes()
}
function copyNotes(){
 const text=(course.design?teachingOrder:stages.map((_,i)=>i)).map((i,j)=>localStorage[noteKey(i)]?`${j+1}. ${stages[i]}\n${localStorage[noteKey(i)]}`:'').filter(Boolean).join('\n\n')
 if(!text)return toast('작성한 코멘트가 없습니다.')
 copyCode(text)
}
function preparation(){
 const labels=['가이드북 PDF를 준비했어요','AI 도구에 로그인했어요','GitHub에 가입하거나 로그인했어요','실습 폴더를 만들었어요']
 const links=['',resource('ChatGPT','https://chatgpt.com/')+resource('Claude','https://claude.ai/'),resource('GitHub','https://github.com/'),'']
 return `<section class="reading prep"><div class=sp-k>시작하기</div><h2>실습할 준비를 해 볼까요?</h2><p>왼쪽 ⅓에 연수실을 두고 오른쪽에 실습 창을 여세요.</p>
 ${labels.map((t,i)=>`<div class=prepRow><label><input type=checkbox ${admin||screenMode?'disabled':''} onchange="sendSetup()">${t}</label>${links[i]}</div>`).join('')}
 <p role=status id=prepStatus></p></section>`
}
let savingSetup=false
function showSetup(){
 if(!$('prepStatus')||savingSetup)return
 if(admin||screenMode){$('prepStatus').textContent='수강생이 체크하면 강사 명단에 준비 상황이 표시됩니다.';return}
 const values=me?.setup||[]
 document.querySelectorAll('.prep input, .prepCards input').forEach((el,i)=>el.checked=values.includes(i))
 $('prepStatus').textContent=me?.setup?`✓ ${values.length} / 4 · ${trial?'테스트 강사 화면에 반영됨':'강사에게 전달됨'}`:'체크하면 준비 상황이 강사에게 전달됩니다.'
}
async function sendSetup(){
 const inputs=[...document.querySelectorAll('.prep input, .prepCards input')]
 const setup=inputs.flatMap((el,i)=>el.checked?[i]:[])
 savingSetup=true
 inputs.forEach(el=>el.disabled=true)
 $('prepStatus').textContent='전달 중…'
 const sent=await sync({setup,n})
 savingSetup=false
 inputs.forEach(el=>el.disabled=false)
 showSetup()
 if(!sent&&$('prepStatus'))$('prepStatus').textContent='전달하지 못했습니다. 다시 선택해 주세요.'
}
