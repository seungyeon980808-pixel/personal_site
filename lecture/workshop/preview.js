// The preview owns its palette. The surrounding classroom keeps the user's theme.
const paletteNames={iris:'라벤더',pine:'포레스트',sky:'블루',coral:'살구',night:'미드나이트'}
let palette='',trip=0
const trips=[
 ['과학관 견학','3학년','시립과학관','로봇 전시와 천체 투영관 관람','물, 도시락, 필기구','운동장','10월 28일'],
 ['숲 체험','4학년','학교 옆 생태공원','숲 해설사와 나뭇잎 관찰','운동화, 모자, 물','학교 정문','10월 25일'],
 ['진로 체험','2학년','청소년수련관','방송국 견학과 라디오 녹음','이어폰, 필기구','중앙 현관','10월 29일']
]
function notice(g,date,which=trip){
 const [title,grade,place,plan,kit,meet,day]=trips[which]
 const deadline=`<strong>10월 ${date}일 오후 4시</strong>`
 return `<section class="letter ${g?'clear':''}">
 ${schoolPhoto(which)}<div class="letterhead">한빛초등학교<span>가정통신문</span></div>
 <h2>${grade} ${title} 안내</h2>
 ${g?`<div class="due">신청 마감 ${deadline}</div>
 <dl>${[['일시',day+' 오전 8시 40분'],['집합',meet],['장소',place],['활동',plan],['준비물',kit]].map(([key,val])=>`<dt>${key}</dt><dd>${val}</dd>`).join('')}</dl>
 <b>학교 앱에서 참가 신청서를 제출해 주세요.</b>`:
 `<p>학부모님 안녕하십니까? ${grade} 학생들과 함께 ${place}에서 ${plan} 활동을 진행합니다.</p>
 <p>${day} 오전 8시 40분까지 ${meet}에 모입니다. 참가를 희망하시면 ${deadline}까지 학교 앱에서 참가 신청서를 제출해 주세요.</p>
 <p>개인 준비물은 ${kit}입니다. 자세한 사항은 담임교사에게 문의해 주세요.</p>`}</section>`
}
function quizStart(result){
 rule='신청 마감일을 제목 바로 아래에 두고 일정과 준비물을 항목별로 나눠 줘.'
 lesson.innerHTML=`<div><h1>신청 마감일이 먼저 보이는 쪽은?</h1>
 <p>${result?'두 안내문에서 마감일이 어디에 있었는지 비교해 보세요.':'같은 가정통신문입니다. 문장으로 읽을 때와 항목별로 볼 때를 비교해 보세요.'}</p></div>
 <div class="letters">${[0,1].map(i=>`<div><b>${i?'적용 후':'적용 전'}${result?'　'+result.score[i]:''}</b>${notice(i,result?result.dates[i]:8,result?(trip+i)%3:trip)}</div>`).join('')}</div>
 <div class="row quizBar"><span>${result?'':'실전에서는 날짜가 달라집니다.'}</span><button class="primary" onclick="quiz()">${result?'다시 도전':'5초 체험 시작'} →</button></div>`
}
const screens=[
 '학교급별 학생 안내|AI 가이드북 · 원문 자료','과학실 안전 점검|3교시 · 산과 염기 실험','급식실 분산 입장|오늘 점심 · 2학년 3반','학급 알림 설정|보호자 앱 · 출결 관리',
 '점심시간 안내판|급식실 앞 전자 게시판','점심방송 원고|방송부 · 12시 20분 생방송','반납일 변경|어린 왕자 · 대출 중','교내 시설 안내|본관 · 층별 안내',
 '내일 준비물|수학과 · 도형 수업','담임 수첩|2학년 3반 · 오늘의 업무','체험학습 자주 묻는 질문|과학관 견학 · 10월 28일','이번 달 추천 도서|도서관 · 사서 선생님 추천',
 '교직원 공유 자료|문서함 · 교무부','우리 반 시간표|1학년 2반 · 1교시','수업 공개 주간|화요일 · 3교시','방송반 출석부|동아리 활동 · 28명',
 '탐구 활동 기록|2학년 과학 · 열의 이동','회의 자료|교무회의 · 안건 용어','받은 알림|학부모 앱 · 알림함','가정통신문 발송|4학년 전체 · 120가정',
 '우리 반 새 소식|3학년 1반 · 학급 게시판','시간표 업데이트|교무실 · 변경 사항 확인','운동회 안내|학부모 앱 · 학교 소식','관찰 기록 검토|과학 탐구 · 07번',
 '방과후 수강 신청|1학기 · 추가 모집','도서관 세미나실|수요일 15:30 – 16:20 · 예약 완료','학교 소식|금요일 14:00 · 작은 음악회','나의 도서관|이번 달 · 대출 2권',
 '특별실 예약|이번 주 · 실시간 시간표','학급별 독서 현황|도서관 · 11월 통계','계절별 학교 행사|학생회 · 학사 일정','교무회의 문서함|공유 폴더 · 교무부'
]
function setupPreview(){
 const i=id-16
 const shot=[null,11,10,5,null,1,6,11,3,7,8,null,3,null,9,null,trip===0?0:11,5,4,null,4,2,6,null,null,11,0,9,null,null,5,null,5,null,null,null,11,null,7,null,8,6,8,6,null,null,null,null]
 if(workshopMedia.photos&&shot[id]!=null){
  for(const d of lesson.querySelectorAll('.sampleDesk'))d.insertAdjacentHTML('afterbegin',schoolPhoto(shot[id]))
 }
 if(i>=0&&i<32){
   const [name,info]=(i?screens[i]:[screens[0],'학부모 상담 주간|2학년 3반 · 방문 상담','방과후 수강 신청|1학기 · 추가 모집'][trip]).split('|')
   const desk=q('.sampleDesk')
   desk.classList.add('appDesk','component'+i)
   desk.insertAdjacentHTML('afterbegin',`<div class="appTitle"><small>${info}</small><h2>${name}</h2></div>`)
 }
 const tools=document.createElement('div')
 lesson.dataset.scene=id
 tools.className='previewTools'
 const choices=id===0||id===60?trips.map(t=>t[0]):id===16?['학교급별 안내','상담 시간 예약','방과후 교실']:id===48?['급식 알림','도서 반납','학급 공지']:id===50?['발표자 추첨','청소 구역','모둠 발표']:null
 if(choices){
   const pick=document.createElement('select')
   pick.setAttribute('aria-label','시연 상황')
   choices.forEach((v,j)=>pick.add(new Option(v,j)))
   pick.value=trip
   pick.onchange=()=>{trip=+pick.value;go(id,true,true);q('.previewTools select').focus({preventScroll:true})}
   tools.append(pick)
 }
 const theme=document.createElement('select')
 theme.setAttribute('aria-label','예시 화면 테마')
 Object.entries(paletteNames).forEach(([k,t])=>theme.add(new Option(t,k)))
 theme.value=palette||(['sky','pine','night','coral','sky'][id%5])
 const apply=()=>{lesson.dataset.skin=work.dataset.skin=theme.value}
 theme.onchange=()=>{palette=theme.value;apply()}
 apply()
 tools.append(theme)
 lesson.firstElementChild.append(tools)
}

function exampleFrame(item){
 const f=document.createElement('iframe')
 f.title=item[2]; f.loading='lazy'; f.className='liveDemo'
 f.src='examples/'+item[1]+'.html#'+document.documentElement.dataset.theme
 return f
}
function examplePage(item){
 const [n,code,title,tip,request]=item
 rule='내 사이트에 '+title+' 효과를 구현해 줘. '+request+' 내 콘텐츠와 색상에 맞추고 키보드와 동작 줄이기도 지원해 줘.'
 lesson.innerHTML=`<div><h1>${title}</h1><p>${tip}</p></div>
 <div class="exampleStage"></div><div class="row"><button id="original">기본 예시</button>
 <button id="swap">밝기 전환</button><span class="sp"></span><button id="promptCopy">AI 요청문 복사</button></div>`
 const f=exampleFrame(item)
 q('.exampleStage').append(f)
 by('original').textContent=n>60?'효과 둘러보기':'강의 예시'
 by('original').onclick=()=>n>60?gallery():go(n,true,true)
 const all=document.createElement('button')
 all.textContent='둘러보기'
 if(n<=60){all.onclick=gallery;q('.exampleStage').nextElementSibling.prepend(all)}
 by('swap').onclick=()=>toggleExample(f)
 by('promptCopy').onclick=()=>copyExample(rule)
}
function toggleExample(f){
 const r=f.contentDocument.documentElement
 r.dataset.theme=r.dataset.theme==='dark'?'light':'dark'
 f.style.background=r.dataset.theme==='dark'?'#151517':'#f2f3f5'
}
async function copyExample(text){
 try{await navigator.clipboard.writeText(text);toast('요청문을 복사했습니다.')}
 catch{const area=document.createElement('textarea');area.value=text;lesson.append(area);area.select()}
}
function chooseDemo(n,basic=false){
 if(self===top)go(n,true,basic)
 else parent.openLab(n,basic)
}
function gallery(){
 drawer('')
 clearTimeout(timer);finishTask()
 by('actions').hidden=true
 by('tag').textContent='효과 둘러보기　/　'+components.length+'개'
 lesson.removeAttribute('data-scene')
 lesson.innerHTML=`<div><h1>디자인 참고서</h1></div>
 <input type="search" id="findExample" placeholder="예) 글씨가 안 읽혀요, 눌러도 반응이 없어요" aria-label="용어나 불편한 점 찾기">
 <div class="galleryGrid"></div>`
 const grid=q('.galleryGrid'),input=by('findExample')
 const keywords=[[/안 읽|글씨|가독|흐려|대비/,[3,1]],[/복잡|답답|너무 많|정리/,[2,4,5,26]],[/기다|반응|안 돼|눌러|클릭|로딩/,[8,9,10,32,37]],[/찾기|검색|어디/,[0,23,28]],[/움직|애니|튀|효과/,[48,49,50,51,54,55]],[/그림자|블러|집중/,[52,53]],[/빛|음성|오브/,[61]]]
 function list(){
  const v=input.value.toLowerCase().trim()
  grid.replaceChildren()
  if(!v){
   let page=0
   function batch(){
   grid.querySelector('.more')?.remove()
   for(const item of components.slice(page,page+6)){
     const card=document.createElement('section')
     const frame=exampleFrame(item)
     card.append(frame)
     const open=document.createElement('button')
     open.textContent=item[2]+'　›'
     open.onclick=()=>chooseDemo(item[0])
     const ops=document.createElement('div')
     ops.className='row'
     const copy=document.createElement('button')
     copy.textContent='요청문 복사';copy.onclick=()=>copyExample('내 사이트에 '+item[2]+' 효과를 구현해 줘. '+item[4])
     ops.append(open,copy);card.append(ops);grid.append(card)
   }
   page+=6
   if(page<components.length){
    const more=document.createElement('button');more.className='more';more.textContent='더 보기　'+page+' / '+components.length;more.onclick=batch;grid.append(more)
   }
   }
   batch();return
  }
  const ids=new Set(keywords.filter(([re])=>re.test(v)).flatMap(x=>x[1]))
  const results=new Map()
  for(const [i,,title] of components){
   if(title.toLowerCase().includes(v))results.set(i,{title,basic:false})
  }
  names.forEach((name,i)=>{
   if((name+' '+groups[group(i)]).toLowerCase().includes(v))ids.add(i)
  })
  for(const i of ids)if(!results.has(i))results.set(i,{title:names[i],basic:i<=60})
  for(const [i,{title,basic}] of results){
   const b=document.createElement('button')
   b.textContent=title
   b.onclick=()=>chooseDemo(i,basic)
   grid.append(b)
  }
  if(!results.size)grid.textContent='일치하는 항목이 없습니다. ‘버튼’이나 ‘글씨’로 찾아보세요.'
 }
 input.oninput=list;list();lesson.scrollTop=0
 const end=document.createElement('button')
 end.textContent='참고한 사이트';end.onclick=()=>{if(self!==top)parent.showSources();else window.open('sources.html','_blank','noopener')}
 lesson.append(end)
}
new MutationObserver(()=>{
 for(const f of document.querySelectorAll('.liveDemo')){
  if(f.contentDocument?.documentElement)f.contentDocument.documentElement.dataset.theme=document.documentElement.dataset.theme
  f.style.background=''
 }
}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})

