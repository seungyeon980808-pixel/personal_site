// A short debrief is also the clue for the instructor’s concept quiz.
const principles=[
 '잠깐 본 뒤에도 도착일이 기억나면 가장 중요한 정보가 먼저 보인 겁니다. 5초는 실험 시간입니다.',
 '크기와 굵기에 차이를 주면 탑승에 필요한 정보부터 눈에 들어옵니다.',
 '조건을 먼저 정하면 비교할 대상이 줄어듭니다. 제외한 항목도 다시 볼 수 있어야 합니다.',
 '사진의 가장 밝은 부분에 흰 글자가 묻힐 때는 글자 뒤의 밝기부터 낮춥니다.',
 '가까이 있는 이름과 숫자를 한 쌍으로 읽습니다. 다른 쌍 사이에는 여백을 더 둡니다.',
 '앞에서 고른 답에 따라 필요한 질문을 그때 보여 줍니다.',
 '처음 온 사람도 다른 앱에서 배운 위치를 먼저 찾습니다.',
 '같은 행동을 같은 자리에 두면 매번 버튼을 찾아 읽을 필요가 줄어듭니다.',
 '게시가 끝나기 전이라도 클릭을 받았다는 신호가 있으면 같은 버튼을 덜 누르게 됩니다.',
 '기다리는 동안 어느 단계까지 왔는지 알면 계속 기다릴지 판단하기 쉽습니다.',
 '누를 수 있다는 사실은 마우스를 올리기 전에도 보여야 합니다. 모양과 문구가 첫 단서입니다.',
 '틀린 곳을 바로 찾아가게 하고, 무엇을 어떻게 바꿔야 하는지 그 칸 근처에 알려 줍니다.',
 '목록에 자료가 하나도 없을 때 첫 항목을 만드는 길을 보여 줍니다.',
 '사람마다 다르게 적는 전화번호의 공백과 붙임표는 프로그램에서 정리할 수 있습니다.',
 '지운 다음 되돌릴 기회를 주면 잘못 눌러도 작업을 회복할 수 있습니다.',
 '버튼 사이가 좁을수록 옆자리를 누르기 쉽습니다. 실제 손가락이 닿는 범위도 살펴봅니다.',
 '현재 값을 눌러 후보 목록을 펼치고 고른 값으로 접습니다.',
 '각 항목을 독립적으로 켜고 끕니다. 여러 개를 동시에 선택할 수 있습니다.',
 '한 묶음에서 하나를 고르면 직전에 고른 항목은 해제됩니다.',
 '두 상태 중 하나를 정하며, 바꾼 즉시 설정이 반영됩니다.',
 '연속된 범위에서 손잡이를 옮기며 결과를 바로 확인합니다.',
 '값을 입력해도 항목 이름을 남겨 두면 무엇을 입력했는지 다시 확인할 수 있습니다.',
 '달력에서 날짜와 요일을 함께 보고 기간의 시작과 끝을 고릅니다.',
 '일부만 입력해도 후보가 좁혀집니다. 같은 이름은 지역이나 코드로 구분합니다.',
 '같은 공간에서 한 분류의 콘텐츠만 보여 주며 선택된 분류를 계속 표시합니다.',
 '옆에 머무는 탐색 영역으로 작업 공간을 옮기거나 현재 위치를 확인합니다.',
 '제목을 누르면 바로 아래에서 자세한 내용이 열립니다. 다시 누르면 접힙니다.',
 '긴 목록을 여러 쪽으로 나누고, 현재 쪽과 이동할 수 있는 쪽을 보여 줍니다.',
 '현재 폴더까지 온 경로를 표시해 상위 폴더로 바로 돌아가게 합니다.',
 '같은 데이터의 표시 기준을 붙어 있는 선택지 중 하나로 바꿉니다.',
 '적용 중인 조건을 작은 버튼으로 표시하고 하나씩 뺄 수 있습니다.',
 '스크롤해도 제목이나 조작부가 위쪽에 남아 현재 위치를 알려 줍니다.',
 '작업 흐름을 끊지 않고 결과를 잠깐 띄웁니다. 꼭 읽을 내용은 다른 곳에도 남겨 둡니다.',
 '마우스를 올리거나 키보드로 초점을 옮겼을 때 해당 항목의 짧은 설명을 보여 줍니다.',
 '아이콘 옆의 작은 숫자나 점으로 아직 보지 않은 변화를 알립니다.',
 '완료량을 알면 채운 길이로 진도를 보여 줍니다. 모르는 동안에는 진행 중임만 알립니다.',
 '자료가 오기 전에 제목과 이미지가 놓일 모양을 먼저 보여 줍니다.',
 '완료 시점을 모르는 작업이 아직 진행 중임을 반복 움직임으로 알립니다.',
 '화면을 가로지르는 안내 영역에 여러 사람에게 필요한 소식을 둡니다.',
 '키보드로 이동할 때 지금 어느 요소가 입력을 받을지 테두리로 보여 줍니다.',
 '사진과 가격, 옵션, 구매 행동을 한 상품 단위로 묶습니다.',
 '중요한 결정을 내릴 동안 뒤쪽 조작을 잠시 막고, 닫으면 열었던 곳으로 돌아갑니다.',
 '아래에서 패널을 끌어올려 정보를 더 보고 내리면 지도에 집중할 수 있습니다.',
 '화면 가장자리에서 보조 영역을 열어 목록을 떠나지 않고 세부 내용을 봅니다.',
 '방금 누른 요소 옆에 작은 선택 영역을 열어 바로 작업합니다.',
 '같은 속성을 열에 맞춰 나란히 놓고 정렬해 여러 항목을 비교합니다.',
 '한 번에 일부만 보여 주고 옆으로 넘겨 다음 콘텐츠를 확인합니다.',
 '선택한 파일에 할 수 있는 작업을 바로 옆에 모읍니다. 우클릭 외에 보이는 진입점도 둡니다.',
 '같은 시간에도 ease-in은 천천히 출발하고 ease-out은 빠르게 출발해 감속합니다. ease-in-out은 양끝이 느립니다.',
 '어떤 변화가 시작해서 끝날 때까지 걸리는 시간입니다. 서버를 기다리는 시간과 구분합니다.',
 '목표 크기를 잠깐 넘었다가 돌아옵니다. 105%는 비교용 수치이며 크게 튈수록 좋은 것은 아닙니다.',
 '원래 자리로 당기는 힘과 흔들림을 줄이는 힘이 함께 작용합니다. 감쇠가 크면 덜 출렁입니다.',
 '가까운 그림자와 넓게 퍼지는 그림자를 함께 조절하면 바닥에서 떨어진 정도가 달라 보입니다.',
 '앞쪽 글자는 선명하게 두고 뒤의 세부 묘사만 흐립니다. 글자 대비도 함께 살펴봅니다.',
 '다음 화면이 들어온 방향과 돌아가는 방향이 이어지면 화면 사이의 관계를 이해하기 쉽습니다.',
 '시간차를 두고 나타나면 읽는 순서를 유도할 수 있습니다. 조작까지 기다리게 하지는 마세요.',
 '색상과 서체, 간격을 함께 제안받고 같은 내용으로 두 방향을 비교해 봅니다.',
 '페이지에서 가장 중요한 행동을 정한 뒤 그 행동이 눈에 띄도록 구성을 요청합니다.',
 '표지에서 열린 화면은 닫은 뒤에도 표지로 초점이 돌아오게 요청합니다.',
 '작은 화면에서 읽기와 조작을 방해하는 요소를 찾아 영향이 큰 순서대로 고칩니다.',
 '한 번에 한 가지씩 바꿔 보고, 작업을 더 잘 이해하는 데 도움이 되는 효과만 남깁니다.',
 '안쪽 모서리 곡률을 바깥 곡률에서 패딩만큼 빼고(동심원 곡률), 8px 단위 여백을 지키면 화면이 즉시 정돈됩니다.'
]
const enNames=[
 '5-Second Clarity','Visual Hierarchy',"Hick's Law",'Color Contrast',
 'Chunking & Proximity','Progressive Disclosure',"Jakob's Law",'Consistency',
 'Instant Feedback','System Status','Affordance & Signifier','Error Prevention',
 'Empty State','Forgiving Format','Undo',"Fitts's Law",
 'Dropdown','Checkbox','Radio Button','Toggle Switch','Slider','Text Input','Date Picker','Autocomplete',
 'Tabs','Sidebar','Accordion','Pagination','Breadcrumb','Segmented Control','Filter Chips','Sticky Header',
 'Toast','Tooltip','Badge','Progress Bar','Skeleton','Loading Spinner','Alert Banner','Focus Ring',
 'Card','Modal','Bottom Sheet','Drawer','Popover','Data Table','Carousel','Context Menu',
 'Easing Curve','Duration','Overshoot','Spring Physics','Shadow & Elevation','Backdrop Blur','View Transition','Stagger',
 'UI UX Pro Max','Frontend Design','Apple Design','Impeccable','Interactive Polish Lab','Border Radius & Spacing'
]
function explain(){
 const panel=el('div','debrief')
 panel.id='debrief'
 panel.innerHTML=`<b>${names[id]}${enNames[id]?` <small>${enNames[id]}</small>`:''}</b><p>${principles[id]}</p>`
 const btn=action('이름 가리기',()=>{
  const hide=lesson.classList.toggle('quizHide')
  panel.hidden=hide
  btn.setAttribute('aria-pressed',hide)
  btn.textContent=hide?'이름 보이기':'이름 가리기'
 },by('actions'))
 btn.setAttribute('aria-pressed','false')
 panel.hidden=false
 by('actions').firstChild.after(btn)
 extendLesson(panel)
 by('lesson').after(panel)
}
window.conceptQuiz=()=>{
 const start=bounds[group(id)],end=bounds[group(id)+1]
 if(id>=60)return null
 if(id>=56)return ['',principles[id]+' 이 실습에서 다룬 스킬은?',skills.map(row=>row[0])]
 const options=[id,...[1,3].map(k=>start+(id-start+k)%(end-start))].map(i=>names[i])
 const clue=principles[id].replaceAll(names[id],'이 요소')
 return ['',clue+' 어떤 개념일까요?',options.sort(()=>Math.random()-.5)]
}

const moreExamples={
 25:['040','접히는 메뉴','맨 위 화살표로 메뉴를 접고 펼치세요. 아이콘만으로 어느 메뉴인지 알 수 있나요?'],
 30:['024','가격 범위','양쪽 손잡이로 원하는 가격대를 고르세요. 결과가 몇 개 남았나요?'],
 46:['057','후기 넘기기','얼굴을 누르거나 후기를 옆으로 넘겨 보세요. 커서를 올리면 자동 재생이 멈춥니다.'],
 48:['116','곡선 직접 그리기','두 점을 끌어서 속도를 바꾸세요. 조절한 곡선을 그대로 장바구니에 담을 수 있어요.'],
 50:['475','펼쳐지는 버튼','새로 만들기를 눌러 보세요. 버튼이 메뉴로 바뀌는 순간의 탄성을 살펴보세요.'],
 58:['061','사진으로 비교','사진을 크게 열고 방향키로 옆 사진을 보세요. Esc로 닫으면 어디로 돌아가나요?']
}
function extendLesson(panel){
 if(!moreExamples[id])return
 const [code,title,hint]=moreExamples[id]
 const btn=action(title+' →',()=>{
  const canvas=by('canvas'),intro=lesson.querySelector('.intro p')
  intro.textContent=hint;canvas.replaceChildren();canvas.classList.remove('dual')
  const tools=by('tools')
  tools.replaceChildren();tools.hidden=false
  action('← 첫 예시로',renderAgain)
  panel.hidden=true
  const toggle=by('actions').querySelector('[aria-controls=debrief]')
  if(toggle||!document.documentElement.hasAttribute('data-winter-lab')){toggle.setAttribute('aria-expanded','false');toggle.textContent='개념 보기'}
  btn.remove()
  const prompts={
   25:'화살표로 사이드바를 펼치거나 아이콘만 남길 수 있게 하고 현재 메뉴는 강조해 줘.',
   30:'두 손잡이로 가격 범위를 고르면 해당 구간과 남은 상품 수를 보여 줘.',
   46:'후기를 옆으로 넘기고, 커서나 키보드 초점이 들어오면 자동 넘김을 멈춰 줘.',
   50:'새로 만들기 버튼이 메뉴로 펼쳐질 때 모서리와 크기에 가벼운 탄성을 넣어 줘.',
   58:'apple-design으로 사진을 열고 닫는 흐름을 점검해 줘. 키보드로 옆 사진을 보고 닫을 때 처음 사진으로 초점을 되돌려 줘.\nhttps://github.com/emilkowalski/skills'
  }
  if(prompts[id])rememberRule(prompts[id])
  mount(code,canvas,d=>{
   if(code==='116'){
    const target=d.querySelector('.u116-code')
    const read=()=>{if(canvas.isConnected)rememberRule('사진이 들어올 때 500ms 동안 '+target.textContent+' 속도 곡선을 사용해 줘.')}
    new MutationObserver(read).observe(target,{childList:true,subtree:true})
    read()
   }
  },title)
 },panel)
}
