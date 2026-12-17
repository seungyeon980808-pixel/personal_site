const instructions=[
 '배송지를 바꾸고 시작하세요. 화면이 사라지면 도착일을 맞혀 보세요.',
 '두 탑승권에서 게이트를 찾고 더 잘 읽히는 쪽의 좌석표를 뜯어 보세요.',
 '차이만 보기를 켠 다음 저장 공간이 100GB 이상인 요금제만 남겨 보세요.',
 '공연 시간이 또렷해질 때까지 글자 뒤 배경을 조절해 보세요.',
 '검토 대기 건수를 찾아 누르세요. 숫자와 제목 사이에 주목하세요.',
 '기술 지원과 제휴를 번갈아 눌러 보세요. 어떤 질문이 사라지나요?',
 '각 화면에서 돋보기를 눌러 검색하세요. 첫 클릭이 어디였는지 비교합니다.',
 '호텔과 공항에서 로그인한 두 기기를 찾아 로그아웃하세요.',
 '양쪽에서 게시하기를 눌러 보세요. 몇 번씩 눌렀나요?',
 '두 화면을 동시에 실행하고 지금 무슨 일을 하는지 설명해 보세요.',
 '눌러 보고 싶은 문구를 고르세요. 마우스를 올리거나 Tab으로 이동해 보세요.',
 '빈 상태로 가입하기를 누른 뒤 오류 목록에서 한 칸을 골라 고쳐 보세요.',
 '처음 들어온 작업실입니다. 첫 문서를 만들어 보세요.',
 '예시 번호 010-1234-5678을 붙여 넣고 숫자만 넣었을 때와 비교하세요.',
 '메일 두 건을 왼쪽으로 밀거나 삭제 버튼을 누른 뒤 한 번에 되돌려 보세요.',
 'B열 3번과 4번을 골라 보세요. 버튼 크기를 바꾸고 다시 시도하세요.',
 '표시 언어를 바꾸고 목록을 다시 열어 보세요. 지금 선택된 값은 어디에 보이나요?',
 '두 가지 일을 끝낸 뒤 하나만 취소하세요. 완료된 일은 몇 개인가요?',
 '개인과 팀을 연달아 눌러 보세요. 먼저 고른 요금제는 어떻게 되나요?',
 '손잡이를 끌거나 눌러 보세요. 저장 버튼 없이 바로 바뀌는 것은 무엇인가요?',
 '눈금자를 좌우로 밀어 사진의 밝기를 맞춰 보세요. 0으로 돌아가 비교하세요.',
 '업무용 이메일에 abc를 입력하고 다른 곳을 누르세요. 라벨과 안내 문구를 확인하세요.',
 '체크인 날짜를 누르고 이틀 뒤를 눌러 숙박 기간을 선택하세요.',
 '‘도’를 입력하고 나리타와 하네다를 구별해 고르세요. Tab으로도 완성할 수 있어요.',
 '음악과 팟캐스트를 오가며 선택 표시와 목록의 변화를 보세요.',
 '왼쪽 메뉴의 가장자리를 끌어 폭을 바꾸고 다른 작업으로 이동하세요.',
 '구독 해지 방법을 찾아 읽고 같은 제목을 한 번 더 눌러 보세요.',
 '5페이지로 건너뛴 뒤 이전 화살표로 한 장 돌아가 보세요.',
 '‘프로젝트’로 돌아간 뒤 다른 폴더를 열어 경로를 확인하세요.',
 '일별과 월별로 바꾸며 숫자와 그래프가 함께 변하는지 확인하세요.',
 '블루와 무료 배송을 선택하고 하나만 해제하세요. 어떤 상품이 남나요?',
 '받은편지함 안을 아래로 내렸다가 올리세요. 제목이 어디에 남나요?',
 '알림 세 개를 연달아 띄우고 알림 위에 마우스를 올려 보세요.',
 '막대를 눌러 지연된 날짜를 찾으세요. 방향키로도 이동할 수 있어요.',
 '새 알림 하나를 읽고 모두 읽음을 눌러 벨 위 숫자를 확인하세요.',
 '배포를 다시 시작하세요. 막대가 왕복하다가 채워지기 시작하는 순간을 찾아보세요.',
 '새로고침으로 게시물을 다시 불러오세요. 제목과 사진의 위치를 미리 짐작해 보세요.',
 '동기화를 취소하고 다시 실행하세요. 완료되면 어떤 모양으로 바뀌나요?',
 '다음 공지로 이동하고 배너를 닫으세요. 종 버튼으로 다시 열어 보세요.',
 '표시를 선택한 뒤 Tab과 Shift+Tab으로 도구를 한 칸씩 움직여 보세요.',
 '보틀 색상을 블루로 바꾸고 장바구니에 담으세요. 어디로 날아가나요?',
 '삭제를 눌러 프로젝트 이름을 확인하세요. Tab으로 이동하고 Esc로 취소해 보세요.',
 '카페 목록을 위로 끌어 올렸다가 절반만 내리세요. 지도와 목록을 함께 보세요.',
 '첫 고객을 열고 옆 패널의 화살표로 다음 고객에게 이동해 보세요.',
 '이모지를 고르고 같은 반응을 다시 눌러 취소하세요.',
 '금액 열을 누르고 일시정지하세요. 가장 큰 주문은 얼마인가요?',
 '옆으로 끌어 사진을 넘기고 손을 떼세요. 방향키로도 한 장씩 이동합니다.',
 '파일을 우클릭하거나 길게 누르세요. ⋯ 버튼으로 같은 메뉴를 열어 보세요.',
 '같은 거리를 0.5초 동안 이동합니다. 어느 쪽이 먼저 반응하는 것처럼 보이나요?',
 '모의 결제 버튼을 누르세요. 완료 표시 속도만 바꿔 다시 결제해 보세요.',
 '같은 티켓을 동시에 발급합니다. 한 번 더 커졌다가 멈추는 쪽을 찾아보세요.',
 '블록을 당겼다 놓으세요. 강성은 그대로 두고 감쇠만 높이면 어떻게 될까요?',
 '높이 조절 손잡이를 옮겨 카드 가장자리와 멀리 번지는 그림자를 비교하세요.',
 '재생을 누른 뒤 배경 흐림을 바꿔 보세요. 곡 제목과 앨범 중 무엇이 먼저 보이나요?',
 '알림을 열고 왼쪽 가장자리를 절반만 끌어 보세요. 손을 떼면 어디로 갈까요?',
 '등장 간격을 바꿔 다시 재생하세요. 어떤 순서로 시선이 이동했나요?',
 '같은 원고에 두 가지 색과 활자 체계를 입혀 보고 내 사이트의 방향을 정하세요.',
 '같은 글과 표지를 사용합니다. 구성을 바꾸고 원문을 찾기 쉬운 쪽을 고르세요.',
 '표지를 열고 닫으며 출발점과 초점을 확인하세요. 동작 줄이기도 비교할 수 있어요.',
 '작은 화면에서 읽기를 방해하는 점을 찾고 한 가지씩 고쳐 보세요.',
 '버튼 하나로 양쪽 티켓을 동시에 열어 차이를 비교하세요.',
 '모서리 곡률과 안쪽 여백(패딩)을 조절해 동심원 곡률과 8px 간격의 차이를 비교하세요.'
]
function el(tag,cls='',text=''){
 const node=document.createElement(tag)
 node.className=cls;node.textContent=text
 return node
}
function action(label,run,where=by('tools')){
 const b=el('button','',label)
 b.onclick=run;where.append(b);return b
}
function choices(labels,initial,run,where=by('tools')){
 if(typeof initial==="function"){run=initial;initial=0}
 const group=el('div','picks');where.append(group)
 const buttons=labels.map((label,i)=>action(label,()=>pick(i),group))
 function pick(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));run(i)}
 pick(initial)
 return pick
}
function rememberRule(text){
 const custom=self!==top&&parent.currentPrompt?.(id)
 rule=custom&&!text.startsWith(custom)?custom+'\n'+text:text
 updateBtn()
}
function mount(code,where,ready,caption){
 const f=el('iframe','liveDemo')
 f.title=caption||names[id]+' 체험'
 f.style.colorScheme=document.documentElement.dataset.theme||'dark'
 f.onload=()=>{
  if(!f.isConnected)return
  const doc=f.contentDocument
  doc.addEventListener("keydown",lessonArrows)
  doc.documentElement.dataset.theme=document.documentElement.dataset.theme
  ready?.(doc,f)
  requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.add('ready')))
 }
 f.src='examples/'+code+'.html#'+document.documentElement.dataset.theme
 where.append(f)
 return f
}
function inject(doc,css){
 const style=doc.createElement('style');style.textContent=css;doc.head.append(style);return style
}
function pair(labels){
 const stage=by('canvas')
 stage.classList.add('dual')
 return labels.map(label=>{
  const box=el('section','pane')
  box.append(el('strong','cap',label))
  const surface=el('div','surface')
  box.append(surface);stage.append(box);return surface
 })
}
let currentSet
function renderAgain(){go(id,true,currentSet)}
function renderExercise(n,set){
 currentSet=set
 const tag=by('tag')
 by('sequence')?.remove()
 if(set?.length>1){
  const seq=el('div','sequence')
  seq.id='sequence';tag.after(seq)
  const pos=set.indexOf(n)
  action('‹',()=>parent.selectExercise(set[pos-1]),seq).disabled=set[0]===n
  const counter=el('span','seqPos',(pos+1)+' / '+set.length)
  seq.append(counter)
  action('›',()=>parent.selectExercise(set[pos+1]),seq).disabled=set.at(-1)===n
  seq.firstChild.setAttribute('aria-label','이전 체험');seq.lastChild.setAttribute('aria-label','다음 체험')
  tag.textContent=groups[group(n)]
 }
 lesson.dataset.scene=n
 const item=lessons[n]
 const title=item?.[1]||'어느 쪽이 더 편안한가요?'
 rule=item?.[3]||''
 const h=el('div','intro')
 const head=el('h1','termTitle')
 head.innerHTML=`<span class="koTerm">${names[n]}</span>${typeof enNames!=='undefined'&&enNames[n]?`<span class="enTerm">${enNames[n]}</span>`:''}`
 const sub=el('p','exPrompt',instructions[n]||title)
 h.append(head,sub)
 const canvas=el('div','canvas');canvas.id='canvas' 
 const tools=el('div','toolsRow');tools.id='tools'
 lesson.append(h,canvas,tools)
 if(n===60)mixEffects()
 else if(n===61)radiusSpacingDemo()
 else if(n>=56)skillDemo(n-56)
 else if(n>=48)motionDemo(n)
 else if(!activity(n))mount(item[2],canvas)
 if(!tools.children.length)tools.hidden=true
}

