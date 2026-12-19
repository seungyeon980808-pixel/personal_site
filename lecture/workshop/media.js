const workshopMedia = { exam: "workshop/art/exam.png", photos: '' }
function schoolPhoto(index) {
 if (!workshopMedia.photos || index==null) return ''
 const x=(index%3)*50,y=Math.floor(index/3)*100/3
 return `<span class="photoWindow" aria-hidden="true"><span style="background-image:url('${workshopMedia.photos}');background-position:${x}% ${y}%"></span></span>`
}

const multiSlides={
 0:['연수 소개','강사 약력','만들고 나누는 도구들'],
 2:['프롬프트 만들기','만들어지는 동안 잡담 타임'],
 4:['부활세제 · 여명 808','정부24','나이스','K-에듀파인','Final Cut Pro'],
 5:['원샷 시안 체험','얼마나 기다려 주실까요?'],
 6:['예쁜데, 못 쓰겠다.','실생활 UI·UX 사례','UI × UX 2×2','교사가 신경 쓸 4가지'],
 7:['본질만 좋으면 될까?','바이브코딩과 AI Slop','서술형 답안지','면접장의 단정한 용모'],
 8:['PDF vs 사이트 비교','파일만 뿌리면 생기는 일']
}
const partOverviews={
 9:{accent:'cobalt',mark:'01',eyebrow:'UX 설계 원칙 · 파트 1 / 4',title:'열자마자 5초 안에 이해하게',desc:'사용자가 화면을 열자마자 5초 안에 핵심을 파악하고, 시선이 자연스럽게 흐르도록 돕는 4가지 원칙입니다.',items:[
  ['01','5초 안에 찾기','5-Second Clarity','가장 중요한 정보가 첫눈에 들어오는가'],
  ['02','시각적 위계','Visual Hierarchy','크기·굵기 차이로 읽는 순서를 정했는가'],
  ['03','선택지 줄이기',"Hick's Law",'선택지가 너무 많아 망설이게 하지 않는가'],
  ['04','명도 대비','Color Contrast','밝은 교실·프로젝터에서도 글자가 읽히는가']
 ]},
 10:{accent:'emerald',mark:'02',eyebrow:'UX 설계 원칙 · 파트 2 / 4',title:'헤매지 않고 원하는 길 찾기',desc:'관련 있는 정보끼리 묶고 익숙한 자리에 두면, 설명서 없이도 다음 행동을 바로 예측할 수 있습니다.',items:[
  ['05','정보 묶음','Chunking','관련 항목은 가깝게, 다른 항목은 떨어뜨렸는가'],
  ['06','단계적 공개','Progressive Disclosure','당장 필요한 선택만 먼저 보여 주는가'],
  ['07','익숙한 배치',"Jakob's Law",'검색창·메뉴가 늘 보던 자리에 있는가'],
  ['08','일관성','Consistency','같은 기능의 버튼 이름과 위치가 통일됐는가']
 ]},
 11:{accent:'sunset',mark:'03',eyebrow:'UX 설계 원칙 · 파트 3 / 4',title:'누를 때 불안하지 않게 반응하기',desc:'버튼을 눌렀을 때 반응이 없거나 무슨 일이 벌어지는지 모르면, 사용자는 같은 버튼을 여러 번 누르다 닫아 버립니다.',items:[
  ['09','즉각적인 반응','Instant Feedback','누르는 순간 처리 중임을 바로 알리는가'],
  ['10','대기 안내','System Status','기다리는 동안 지금 무슨 단계인지 보이는가'],
  ['11','클릭 단서','Affordance','누를 수 있는 요소가 눈으로 구분되는가'],
  ['12','쉬운 오류 안내','Error Prevention','어디가 왜 틀렸는지 그 자리에서 알려 주는가']
 ]},
 12:{accent:'rose',mark:'04',eyebrow:'UX 설계 원칙 · 파트 4 / 4',title:'실수해도 끝까지 해내게 돕기',desc:'빈 화면, 오타, 실수 삭제, 좁은 모바일 화면에서도 막히지 않고 목적을 끝까지 마칠 수 있게 설계합니다.',items:[
  ['13','다음 행동','Empty State','비어 있을 때 첫 행동을 안내하는가'],
  ['14','유연한 입력','Forgiving Format','하이픈·공백이 달라도 알아서 정리하는가'],
  ['15','실행 취소','Undo','실수로 지워도 바로 되돌릴 수 있는가'],
  ['16','조작 편의성',"Fitts's Law",'모바일 한 손으로도 빗나가지 않고 누르는가']
 ]},
 13:{accent:'indigo',mark:'UI',eyebrow:'UI 요소 · 핵심 10가지',title:'정확한 이름을 알면 AI 지시가 짧아집니다',desc:'“그 위에 뜨는 네모” 대신 정확한 UI 이름을 부르면 AI가 한 번에 알아듣습니다. 32개 중 가장 자주 쓰는 10가지를 먼저 만져 봅니다.',items:[
  ['선택 · 입력','체크박스 · 라디오 · 토글 · 드롭다운 · 슬라이더','Checkbox · Radio · Toggle · Dropdown · Slider','복수 선택, 단일 선택, 즉시 전환, 목록 펼침, 범위 조절'],
  ['탐색 · 정리','검색창 · 아코디언','Autocomplete · Accordion','자동완성 검색과 접고 펼치는 상세 정보'],
  ['알림 · 레이어','토스트 · 모달 · 바텀 시트','Toast · Modal · Bottom Sheet','흐름을 안 끊는 알림, 중요 확인창, 모바일 하단 패널']
 ]},
 14:{accent:'mint',mark:'TIME',eyebrow:'디자인 기법 · 파트 1 / 2',title:'같은 0.5초도 움직임에 따라 느낌이 다릅니다',desc:'속도 곡선과 지속 시간은 장식이 아니라, 화면이 반응하고 있다는 신뢰와 리듬을 만드는 물리 언어입니다.',items:[
  ['01','속도 곡선','Easing Curve','팝업 열기 시 Linear · Ease-out · Ease-in 체감 비교'],
  ['02','지속 시간','Duration','100ms · 300ms · 1000ms 결제 완료 3열 동시 비교']
 ]},
 15:{accent:'coral',mark:'CRAFT',eyebrow:'디자인 기법 · 파트 2 / 2',title:'탄성·깊이·곡률과 간격이 상용 앱의 완성도를 만듭니다',desc:'오버슈트·스프링·그림자·블러·곡률과 여백을 적정량만 쓰면 평면 웹페이지가 단정한 상용 도구로 바뀝니다.',items:[
  ['03','오버슈트','Overshoot','85% → 105% → 100% 자연스럽게 안착하는 탄력'],
  ['04','스프링','Spring Physics','실제 알림 카드가 탄성 있게 착지하는 물리 감각'],
  ['05','그림자와 깊이','Shadow & Elevation','바닥에 붙은 패널 vs 다층 그림자로 떠 있는 패널'],
  ['06','배경 블러','Backdrop Blur','뒤쪽 배경만 흐려 시선을 앞쪽 카드에 고정'],
  ['07','곡률과 간격','Border Radius & Spacing','동심원 곡률(바깥−패딩)과 8px 여백 체계']
 ]},
 20:{accent:'gold',mark:'AI',eyebrow:'AI 디자인 스킬 · 실전 조합',title:'전문가의 안목과 검진 도구를 내 AI에 빌려 쓰기',desc:'무난한 AI 기본값(Slop)을 벗어나려면 ① 안목 심기(Taste·Pro Max) → ② 모션·디테일(Emil Kowalski·Impeccable) → ③ 레퍼런스 구현(Frontend·Figma MCP) → ④ 화면 직접 검진(Playwright) 조합이 가장 강력합니다.',items:[
  ['01 · 모션·디테일','Apple Design (Emil Kowalski)','열림·닫힘 초점 복원','호버·전환·초점 복원에 사람 손길이 느껴지는 디테일'],
  ['02 · 안목 심기','UI UX Pro Max · Taste','색·폰트·간격 기준','AI가 고른 티 나는 보라색 기본값을 거르고 톤 확립'],
  ['03 · 레퍼런스','Frontend Design · Figma MCP','오리지널 첫 화면','막연한 상상 대신 핵심 행동·레퍼런스 중심으로 배치'],
  ['04 · 화면 검진','Impeccable · Playwright','공개 전 품질 점검','실제 화면을 열어 가독성·여백·모바일 결함을 직접 수정']
 ]}
}
function updateCue(stepLabel,text){
 const el=$('cue'),stEl=$('cueStep')
 if(!el)return
 if(stEl)stEl.textContent=stepLabel||''
 el.dataset.slideCue=text?'1':''
 el.textContent=text||deck?.[n]?.customNote||deck?.[n]?.note||''
}
const slideScripts={
 '0:0':'안녕하세요, 대왕중학교 교사 박승연입니다. 오늘은 화려하게 꾸미는 법이 아니라, 동료 선생님이 설명 없이도 바로 쓸 수 있는 웹사이트를 만드는 눈과 손을 함께 길러 보겠습니다.',
 '0:1':'2022년 충북에서 교직을 시작해 현재 서울 대왕중학교에서 근무하며, 학교 현장에 필요한 도구를 직접 개발하고 있습니다.',
 '0:2':'지금 보시는 화면들이 제가 학교 현장의 불편을 해결하려고 직접 만들어 운영 중인 프로그램들입니다. 개인 페이지, 수업용 도구, 평가문항·공문서·교재 조판 프로그램까지 — 오늘 연수에서 다루는 디자인 기준이 그대로 들어가 있습니다.',
 '2:0':'학교 마크, 교육청 마크, 가이드북 PDF가 담긴 폴더 링크만 넣고 복사해서 AI에 바로 던져 주세요. 지금은 일부러 디자인 지시를 전혀 넣지 않습니다.',
 '2:1':'AI가 첫 시안을 만드는 동안 2~3분 정도 시간이 걸립니다. 옆 선생님과 화면 속 질문 중 하나를 골라 편하게 이야기를 나눠 보세요.',
 '7:0':'많은 선생님들이 처음엔 이렇게 생각하십니다. “내용만 좋으면 되지, 디자인은 나중에 꾸미는 것 아닌가요?”\n예전엔 맞는 말이었습니다. 하지만 바이브코딩으로 누구나 3분 만에 비슷한 웹사이트를 만드는 지금, 어설픈 첫인상은 내용을 열어 보기도 전에 본질을 가려 버립니다.',
 '7:1':'왼쪽이 AI에게 대충 시켰을 때 나오는 전형적인 AI Slop입니다. 보라색 그라데이션, 이모지, 뻔한 홍보 문구.\n오른쪽은 장식을 걷어내고 선생님이 당장 할 행동인 ‘검색’ 하나만 꺼내 놓은 화면입니다. 같은 내용인데 신뢰도가 완전히 다르죠.',
 '7:2':'두 답안지 중 어느 쪽부터 채점하고 싶으신가요? B는 예쁘게 썼지만 질문을 그대로 베꼈고, A는 악필이지만 핵심을 정확히 썼습니다.\n우리도 무의식중에 글씨(겉모습)로 먼저 판단합니다. 내용이 좋아도 첫인상 때문에 읽히지 않을 수 있습니다.',
 '7:3':'선생님들이 만드는 도구는 거대하고 복잡하지 않습니다. 이미 학교 현장의 뾰족한 문제를 누구보다 잘 알고 계시기 때문입니다.\n면접장에 갈 때 용모를 단정하게 갖추듯, 딱 봤을 때 그럴싸하고 단정한 첫인상은 선생님들의 치열한 교육적 고민을 세상에 드러내 줄 장치입니다.',
 '4:0':'이 세제와 음료, 패키지만 보면 ‘디자이너가 싸움에서 진 것 같다’는 말이 나옵니다. 그런데도 사람들이 계속 사죠.\n왜일까요? “이건 진짜 좋다”는 입소문과 확실한 믿음이 이미 쌓여 있기 때문입니다.',
 '4:1':'정부24가 불편해도 끝까지 쓰는 이유는 간단합니다. 권위가 있고, 여기에 들어가야지만 해결할 수 있는 일이 있으니까요. 포기하면 주민센터에 가야 합니다.',
 '4:2':'나이스도 마찬가지입니다. 버튼을 못 찾으면 옆자리 선생님께 물어봐서라도 씁니다. 오늘 출결은 오늘 마감해야 하니까요.',
 '4:3':'에듀파인도 안 보면 지원청에서 전화가 옵니다. 업무상 강제성이 있기 때문에 불편해도 참습니다.',
 '4:4':'파이널 컷 프로처럼 어려워 보이는 전문 프로그램은 왜 참고 배울까요? 프로그램을 잘못 만든 게 아니라, “내가 모르니까 공부해야지”라는 생각이 들게 하는 브랜드 신뢰의 근거가 있기 때문입니다.',
 '5:0':'제가 AI에게 한 번에 시켜서 뽑아 본 대왕중 AI 안내 센터 초안입니다. 새 창으로 열어 직접 눌러 보신 뒤, 처음 들었던 솔직한 느낌을 오른쪽에 한 줄만 적어 보세요.',
 '5:1':'방금 보신 화면처럼 이름 모르는 선생님이 보낸 링크라면, 처음 들어온 동료 선생님은 몇 초나 기다려 주실까요? 아래에서 골라 보시고, 왜 우리가 디자인을 신경 써야 하는지 마지막 줄을 확인해 보세요.',
 '6:0:0':'그렇다면 반대로, ‘예쁘기만 하고’ 사용성을 놓치면 어떻게 될까요?\n세계 최고의 디자인 회사 애플도 옆면에 구멍을 뚫기 싫다는 이유로 바닥에 충전 포트를 넣어, 충전 중엔 마우스를 쓰지도 못하게 만들었습니다.',
 '6:0:1':'또 하나 중요한 기준은 적정기술입니다. 전기가 없는 집에는 세련된 LED 면조명보다 물과 락스 몇 방울을 탄 페트병 전구가 최고의 디자인입니다.\n우리 교실 PC와 바쁜 선생님 손에 맞는 설계가 진짜 좋은 디자인입니다.',
 '6:1':'UI는 보이는 모양, UX는 일을 끝내며 겪는 전체 경험입니다.\n우리가 갈 자리는 오른쪽 위, 보기에도 단정하고 쓰기에도 편한 도구입니다.',
 '6:2:0':'이제 먼저 웹사이트를 하나 만들어 본 뒤, 반드시 알아야 할 4가지 기준을 배웁니다. 첫째, UX 설계 원칙 16가지는 ‘사람이 왜 불편해하는가’를 심리학 흐름으로 봅니다.',
 '6:2:1':'둘째, UI 요소 32가지. “그 위에 뜨는 네모” 대신 모달·토스트처럼 정확한 이름을 알면 AI 지시가 한 문장으로 짧아집니다.',
 '6:2:2':'셋째, 디자인 기법 8가지. 속도 곡선·오버슈트·그림자·블러를 적정량만 써도 상용 앱의 손맛이 납니다.',
 '6:2:3':'넷째, AI 스킬 4가지. 검증된 전문가의 디자인 기준 링크를 AI에게 그대로 빌려 쓰는 법을 익힙니다.',
 '8:0':'같은 질문 “우리 반 앱도 학운위 심의를 받아야 하나요?”를 왼쪽 PDF와 오른쪽 웹사이트에서 직접 찾아 시간을 비교해 보세요.',
 '8:1':'방금 해 보셨듯 84쪽 PDF에서 원하는 한 줄을 찾는 건 너무 번거롭습니다. 그래서 교무실에 파일만 툭 보내면 “다운로드 기한이 지났어요” 쪽지가 오고, 결국 부재중 전화 3통이 와 있습니다. 이제 이걸 해결할 웹사이트를 직접 만들어 보겠습니다.',
 's17':'참고서 60개를 전부 담을 필요는 없습니다. 1차시에 적어 둔 첫 불편을 해결할 3~5개 규칙만 남기고 과한 장식은 과감히 빼 보겠습니다.',
 's18':'내일 아침 수업에 앱을 써야 하는 동료 담임 선생님 한 분을 떠올려 보세요. 그분이 5초 안에 칠 검색어가 곧 우리 사이트의 첫 화면이 됩니다.',
 's19':'마음에 드는 사이트를 통째로 베끼기보다 “검색창 위치”, “여백 크기”처럼 가져올 원칙 한 가지만 정확히 짚어 적어 둡니다.',
 's21':'방금 고른 디자인 기준을 DESIGN.md 한 파일로 내려받아, 첫 시안·PDF와 같은 폴더에 넣어 둡니다. 이제 AI가 내 기준을 읽고 작업합니다.',
 's22':'수정할 때 가장 중요한 세 가지 원칙입니다. ① 시안을 먼저 비교하고 ② 한 번에 하나만 고치며 ③ 이전 판을 꼭 남겨 둡니다.',
 's23':'AI가 그럴듯한 가짜 답을 지어내지 못하게, 반드시 실제 PDF 쪽수와 원문 일부를 함께 보여 주고 바로 열리도록 연결합니다.',
 's24':'없는 단어(예: 급식)를 검색했을 때 화면이 텅 비어 있으면 사용자는 고장 난 줄 압니다. 추천 검색어 3개로 다음 행동을 안내해 주세요.',
 's25':'교무실 PC뿐 아니라 선생님들이 휴대폰으로 링크를 열었을 때도 가로 스크롤 없이 한 손으로 누를 수 있는지 375px 폭에서 확인합니다.',
 's26':'AI에게 막연하게 “이상해, 고쳐 줘”라고 하면 엉뚱한 곳까지 망가집니다. 어느 화면에서·무엇이·어떻게 바뀌어야 하는지 조립해서 건네세요.',
 's27':'내 컴퓨터에서만 열리는 파일은 공유할 수 없습니다. 공개할 파일만 모아 GitHub Pages에 올리고 내 휴대폰에서 직접 열어 봅니다.',
 's28':'이제 옆자리 선생님께 링크와 과제 한 줄만 건네고 마우스를 넘겨주세요. 어디를 누르라고 말로 도와주는 순간 개선 기회를 놓칩니다.',
 's29':'타이머 30초를 누르고 말없이 지켜보며 ‘처음 누른 곳’과 ‘3초 이상 손이 멈춘 곳’ 딱 두 가지만 기록합니다.',
 's30':'방금 관찰에서 상대의 손이 가장 오래 멈춘 단 한 곳만 골라 AI 수정 요청문을 조립해 고쳐 봅니다.',
 's31':'1차시에 만들었던 첫 시안을 다시 열어 지금 버전과 나란히 비교해 보세요. ‘예뻐졌다’ 대신 ‘5초 안에 검색이 된다’로 변화를 적어 봅니다.',
 's32':'실제로 안 쓴 효과는 장바구니에서 빼고, 다음 프로젝트에도 그대로 재사용할 나만의 최종 DESIGN.md를 챙겨 가세요.',
 's33':'오늘 만든 DESIGN.md는 가이드북뿐 아니라 실험 안내서, 독서 활동지, 가정통신문에도 그대로 적용할 수 있습니다.',
 's34':'교무실 메신저에 링크만 던지면 아무도 안 누릅니다. 누구에게 어떤 5초의 도움을 주는지 한 줄 소개를 써서 미리보기로 확인해 보세요.',
 's35':'교무실에 공유하기 전 마지막 안전 점검입니다. 개인정보·저작권·원문 연결·모바일 4가지를 모두 체크합니다.',
 's36':'완성한 배포 링크를 제출해 주세요. 공유에 동의해 주신 선생님들의 작품을 함께 보며 서로 배운 점을 나누겠습니다.',
 's37':'오늘 연수의 핵심 질문 하나만 기억해 주세요. “처음 들어온 선생님이 설명 없이 바로 할 수 있는 일은 무엇인가요?”'
}
const referenceSites=[
 ['Lucian UX/UI Prompt','https://lucianlabs.dev/uxui-prompt/','가장 추천 · 직접 조작해 보는 480+ UI 요소와 AI 프롬프트','핵심'],
 ['Apple 디자인 리소스','https://developer.apple.com/kr/design/resources/','여백·타이포그래피·모션·접근성의 공식 설계 기준','기준'],
 ['ObsidianUI','https://www.obsidianui.dev/','다크 모드·마이크로 인터랙션·고급 컴포넌트 레퍼런스','모션'],
 ['Design in Words','https://tuilders.com/apps/designinwords','불편한 느낌을 정확한 디자인 용어로 찾아주는 사전','용어'],
 ['Libraries.dev','https://libraries.dev/','검증된 오픈소스 UI 컴포넌트 라이브러리 디렉터리','탐색']
]
function renderSceneSlide(i,idx,tabIdx=0){
 if(winter()&&flow19.switchPage(i,idx))return
 const j=$('job'),locked=!admin&&(!st.free||screenMode)
 if(i===4)return showCase(idx)
 part={scene:i,index:idx,tab:tabIdx||0}
 const slideHead={
  0:[['',''],['강사 박승연','학교 현장의 문제를 직접 코드와 디자인으로 푸는 교사 개발자'],['직접 만들고 나누는 도구들','카드를 누르면 실제 운영 중인 사이트가 새 창으로 열립니다.']],
  2:[['먼저 날것 그대로 만들어 봅니다','폴더 준비물 · 가이드북 PDF · DESIGN.md 양식 · 학교 마크 · 교육청 AI 생성 마크'],['AI가 만드는 동안, 잠깐 쉬어가기','첫 시안이 완성되기까지 2~3분 — 옆 선생님과 가볍게 이야기를 나눠 보세요.']],
  5:[['',''],['이름 모르는 선생님이 보낸 링크라면\n얼마나 기다려 주실까요?','']],
  6:[['',''],['그런데 디자인‘만’ 신경 쓰면?','예쁨에만 집중한 경우와 환경에 맞춘 설계를 비교해 보세요.'],['UI와 UX, 우리가 갈 자리','UI는 보이는 모양, UX는 일을 끝내는 경험입니다.'],['최소한의 디자인 기준 4가지','']],
  7:[['',''],['바이브코딩 시대, 넘쳐나는 비슷한 화면','AI 기본 결과물과 정돈된 화면의 첫인상 차이'],['어느 답안부터 채점하시겠어요?','얼음이 녹을 때 온도가 일정한 이유 (4점)'],['면접장에 단정한 차림으로 가는 이유','']],
  8:[['우리 반 앱도 학운위 심의를 받아야 하나요?','같은 질문으로 두 방식을 비교하세요. 찾은 쪽을 열어 앞뒤 문장까지 확인하세요.'],['파일만 보내면 생기는 일','84쪽 PDF를 메신저로 뿌리면, 안 읽히고 기한이 지나 결국 전화가 옵니다.']]
 }
 if(slideHead[i]?.[idx]){
  const [h,p]=slideHead[i][idx]
  const h1=$('talk').querySelector('.talkBody h1'),lead=$('talk').querySelector('.talkBody>p')
  if(h1)h1.textContent=h
  if(lead)lead.textContent=p
 }
 if(i===0){
  if(idx===0){
   j.innerHTML=`<div class="coverKeynote stagger">
    <div class="ckEyebrow">서울특별시교육청 직무연수 · 하루만에 끝내는 UX/UI 기초</div>
    <strong class="ckTitle"><span class="ckDim">예쁜 것보다</span><br>불편하지 않은 것</strong>
    <p class="ckSub">84쪽 가이드라인 PDF를 동료 선생님이 <b>5초 만에 찾는 웹사이트</b>로</p>
    <div class="ckFoot">
     <div class="ckLogos">${orgMark}<img class="ckDw" alt="대왕중학교" src="/guide/assets/daewang_logo.png"></div>
     <div class="ckWho">서울특별시교육청 제2호 교사개발자 · <b>박승연</b></div>
    </div>
   </div>`
  }else if(idx===1){
   j.innerHTML=`<ul class="bioList bioWide stagger">
    <li><span>2022–2023</span><b>충청북도교육청 교사</b></li>
    <li><span>2024–현재</span><b>서울특별시교육청 교사 (대왕중학교)</b></li>
    <li><span>2026. 8.</span><b>서울특별시교육청 제 2호 교사 개발자 선정</b></li>
    <li><span>2026. 9.</span><b>2026 에듀테크 코리아 페어 서울특별시교육청 교원연수 강사</b></li>
    <li class="bioNow"><span>2026. 12.</span><b>서울특별시교육청 바이브코딩 AI 디자인 콘텐츠 제작 연수 강사</b><em>오늘</em></li>
   </ul>`
  }else{
   const topWorks=[
    ['평가문항 제작 · 5E','5e.ai.kr/page','https://5e.ai.kr/page','og-5e-page.png'],
    ['공문서 제작 · 5E_공문서','paper.5e.ai.kr','https://paper.5e.ai.kr/','og-paper.png']
   ]
   const subWorks=[
    ['교재 조판 · 5E_print','5e.ai.kr/print','https://5e.ai.kr/print','og-5e-print.png'],
    ['수업용 자료실','psy.ai.kr/class','https://psy.ai.kr/class','og-class.jpg'],
    ['게으른 교사의 작업실','psy.ai.kr','https://psy.ai.kr/','og-psy.jpg']
   ]
   const card=([title,host,url,img])=>`<a class="thumbCard" href="${url}" target="_blank" rel="noopener"><div class="thumbImg"><img src="workshop/art/${img}" alt="${esc(title)} 썸네일"></div><div class="thumbMeta"><b>${esc(title)}</b><span>${esc(host)} ↗</span></div></a>`
   j.innerHTML=`<div class="thumbBento stagger"><div class="thumbRow2">${topWorks.map(card).join('')}</div><div class="thumbRow3">${subWorks.map(card).join('')}</div></div>`
  }
  updateCue(`${idx+1}/3 · ${multiSlides[0][idx]}`,slideScripts[`0:${idx}`])
 }else if(i===2){
  if(idx===0){
   j.innerHTML=`<div class="rawSimple">
    <div class="rawInputRow">
     <input id="folderUrl" aria-label="자료 폴더 링크 또는 경로" placeholder="예) https://drive.google.com/drive/folders/… 또는 바탕화면/1217_디자인연수" value="${esc(recall('folderLink'))}">
     <button type="button" class="rawSampleBtn" id="rawSample">예시 채우기</button>
    </div>
    <div class="rawPrompt" id="req"></div>
    <div class="rawFoot">
     <button type="button" class="green" id="copyRaw">프롬프트 복사</button>
     <div class="rawLinks"><a href="${winter()?kitHub:drive}" target="_blank" rel="${winter()?"opener":"noopener"}">연수 자료 폴더 ↗</a><a href="${guidePDF}" target="_blank" rel="noopener">가이드북 PDF ↗</a><button type="button" class="rawGhost" onclick="starter()">오프라인 시안 열기</button></div>
    </div>
   </div>`
   const inp=$('folderUrl'),req=$('req')
   let plainPrompt=''
   const build=()=>{
    const link=inp.value.trim()
    remember('folderLink',link)
    const body=winter()?'이 폴더 안의 가이드라인 PDF 원문을 검색하고 실제 쪽으로 이동하는 웹사이트를 index.html로 만들어 줘. 교육청 로고와 AI 생성 마크, 학교 교표가 있으면 함께 사용해 줘. 원본 파일은 보존해 줘.':'이 폴더 안의 가이드북 PDF, DESIGN.md 양식, 학교 마크, 서울특별시교육청 AI 생성 마크를 활용해 우리 학교 선생님들이 원문을 쉽게 찾을 수 있는 웹사이트를 만들어 줘. 링크를 공유했을 때 대표 이미지가 보이도록 썸네일 이미지(og.png 또는 SVG)와 og:image·og:title 메타 태그도 함께 만들어 넣고, 브라우저에서 바로 열 수 있는 index.html 파일로 구성해 줘.'
    plainPrompt=(link?`[자료 폴더] ${link}\n`:'')+body
    req.innerHTML=`<div class="rawLine ${link?'filled':''}">[자료 폴더] ${esc(link||'여기에 위에서 입력한 폴더 링크가 자동으로 들어갑니다')}</div><p>${esc(body)}</p>`
   }
   if(winter()){
    j.querySelector('.rawInputRow').hidden=true
    inp.value=kitName()
    $('talk').querySelector('.talkBody>p').textContent='선택한 AI 도구에서 실습 폴더를 열고 아래 예시 프롬프트를 붙여 넣으세요.'
   }
   inp.oninput=build;build()
   $('rawSample').onclick=()=>{inp.value='https://drive.google.com/drive/folders/1217_디자인연수';build();inp.focus()}
   $('copyRaw').onclick=async()=>{
    try{await navigator.clipboard.writeText(plainPrompt);studio19.record(plainPrompt);toast('프롬프트를 복사했습니다.')}
    catch{copy('req')}
   }
  }else{
   const topics=[
    ['01 · 공감 토크','지금까지 써 본 학교·행정 사이트 중 가장 답답했던 경험은?','비밀번호 규칙, 팝업 지옥, 어디 있는지 모르는 버튼… 한 가지씩만 꼽아 볼까요?'],
    ['02 · 상상 토크','오늘 연수가 끝나고 우리 학교·우리 반에 꼭 만들어 보고 싶은 도구가 있다면?','거창하지 않아도 좋습니다. 내가 매일 5분씩 아끼고 싶은 업무 하나를 떠올려 보세요.'],
    ['03 · 경험 토크','AI로 만든 결과물을 동료 선생님께 처음 보여줬을 때 반응은 어땠나요?','“오 신기하다” 하고 끝났나요, 아니면 실제로 다음 날에도 쓰시던가요?']
   ]
   let left=180,clock=null
   j.innerHTML=`<div class="breakLounge">
    <div class="blTop">
     <div class="blStatus"><i class="blPulse"></i><span>AI가 첫 시안을 생성하는 중…</span></div>
     <div class="blTimer"><output id="blTime">03:00</output><button type="button" id="blStart" class="green">3분 시작</button><button type="button" id="blReset">초기화</button></div>
    </div>
    <div class="focusTabs" role="tablist">${topics.map(([t],k)=>`<button type="button" role="tab" aria-selected="${k===0}">${t}</button>`).join('')}</div>
    <div class="blCard"></div>
   </div>`
   const card=j.querySelector('.blCard'),tm=$('blTime'),goBtn=$('blStart'),rstBtn=$('blReset')
   const showTopic=k=>{
    part.tab=k
    j.querySelectorAll('.focusTabs button').forEach((b,m)=>b.setAttribute('aria-selected',m===k))
    const [,q,sub]=topics[k]
    card.innerHTML=`<strong>“${q}”</strong><p>${sub}</p>`
    if(admin)window.broadcastExercise?.({...part,rev:st.rev})
   }
   j.querySelectorAll('.focusTabs button').forEach((b,k)=>b.onclick=()=>showTopic(k))
   showTopic(Math.min(topics.length-1,Math.max(0,tabIdx||0)))
   const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')
   goBtn.onclick=()=>{
    if(clock){clearInterval(clock);clock=null;goBtn.textContent='이어서';return}
    if(left<=0)left=180
    goBtn.textContent='일시정지'
    clock=setInterval(()=>{if(!goBtn.isConnected){clearInterval(clock);return}if(--left<=0){clearInterval(clock);clock=null;left=0;tm.textContent='00:00';goBtn.textContent='다시 시작'}else tm.textContent=fmt(left)},1000)
   }
   rstBtn.onclick=()=>{clearInterval(clock);clock=null;left=180;tm.textContent='03:00';goBtn.textContent='3분 시작'}
  }
  updateCue(`${idx+1}/2 · ${multiSlides[2][idx]}`,winter()&&idx===0?'연결한 실습 폴더에서 첫 시안을 만듭니다. 디자인 기준은 체험한 뒤 정합니다.':slideScripts[`2:${idx}`])
 }else if(i===5){
  if(idx===0){
   j.innerHTML=`<div class="s5Split stagger">
    <div class="s5Left">
     <small class="s5Kicker">STEP 1 · 직접 써 보기</small>
     <h2>AI에게 한 번에 시켜서<br>뽑아 본 첫 페이지입니다</h2>
     <p>새 창에서 직접 눌러 보신 뒤,<br>처음 들었던 솔직한 느낌을 한 줄만 적어 보세요.</p>
     <a class="osPrimary" href="design/examples/ex0.html?v=12171420" target="_blank" rel="noopener">대왕중 AI 안내 센터 열어 보기 ↗</a>
    </div>
    <div class="s5Right">
     <label for="oneshotFeel">직접 들어가 보니 어떤 느낌이 드셨나요?</label>
     <textarea id="oneshotFeel" rows="6" placeholder="예) 파란 배너가 너무 크고, 어디부터 눌러야 할지 헷갈린다.&#10;검색은 되는데 디자인이 왠지 신뢰가 안 간다…">${esc(recall('oneshotFeel'))}</textarea>
     <small class="s5Saved">입력하면 DESIGN.md에 자동 반영됩니다</small>
    </div>
   </div>`
   const feel=$('oneshotFeel')
   feel.oninput=()=>{remember('oneshotFeel',feel.value);syncWorkshop();refreshBasket()}
  }else{
   const savedWait=recall('waitPick')
   j.innerHTML=`<div class="w5Wrap stagger">
    <div class="waitPicks">${missionFor(0)[2].map(x=>`<button type="button" aria-pressed="${savedWait===x}">${x}</button>`).join('')}</div>
    <div class="w5Table" aria-live="polite">
     <div class="w5Row"><b>부활세제 · 여명 808</b><span>입소문과 효능에 대한 믿음</span></div>
     <div class="w5Row"><b>정부24 · 나이스 · 에듀파인</b><span>권위와 업무상 강제성</span></div>
     <div class="w5Row"><b>Final Cut Pro</b><span>브랜드에 대한 신뢰</span></div>
     <div class="w5Row hero"><b>이름 모르는 교사가 만든 프로그램</b><strong>없습니다</strong></div>
    </div>
    <p class="w5Note" id="w5Note">${savedWait?`내 선택 · <b>${esc(savedWait)}</b> — 강제성도, 권위도, 브랜드도 없습니다. 그래서 처음부터 잘 만들어야 합니다.`:'위에서 하나를 골라 보세요. 강제성도, 권위도, 브랜드도 없기에 처음부터 잘 만들어야 합니다.'}</p>
   </div>`
   j.querySelectorAll('.waitPicks button').forEach(b=>b.onclick=()=>{
    j.querySelectorAll('.waitPicks button').forEach(el=>el.setAttribute('aria-pressed',el===b))
    remember('waitPick',b.textContent)
    $('w5Note').innerHTML=`내 선택 · <b>${esc(b.textContent)}</b> — 강제성도, 권위도, 브랜드도 없습니다. 그래서 처음부터 잘 만들어야 합니다.`
   })
  }
  updateCue(`${idx+1}/2 · ${multiSlides[5][idx]}`,slideScripts[`5:${idx}`])
 }else if(i===7){
  if(idx===0){
   j.innerHTML=`<div class="appleKeynote akBlue">
    <small>질문 하나</small>
    <strong>본질만 좋으면<br>될까?</strong>
   </div>`
  }else if(idx===1){
   j.innerHTML=`<div class="slopPair">
    <div class="slopBad">
     <div class="slopTag">어설픈 AI 기본 결과물 (AI Slop)</div>
     <div class="slopHero"><span>🚀 차세대 혁신 플랫폼 ✨</span><strong>AI·에듀테크 가이드라인 허브 🔥</strong><p>미래 교육을 선도하는 최고의 스마트 솔루션을 지금 경험하세요!</p></div>
     <div class="slopStats"><div><b>84+</b><small>방대한 페이지</small></div><div><b>100%</b><small>스마트 활용</small></div><div><b>24/7</b><small>언제나 접근</small></div></div>
     <div class="slopBtns"><span>✨ 자세히 알아보기</span><span>🎯 지금 시작하기</span></div>
    </div>
    <div class="slopGood">
     <div class="slopTag good">사람을 먼저 생각한 정돈된 화면</div>
     <div class="appPreview">
      <div class="appBar"><b>우리 학교 AI 가이드북</b><span>서울특별시교육청 v1.0</span></div>
      <div class="appSearch"><span>⌕</span><b>학운위 심의</b><small>3건</small></div>
      <div class="appHit">
       <div class="hitMeta"><b>28쪽</b><span>도입편 · 학교운영위원회 심의</span></div>
       <p>“에듀테크를 수업에 도입할 때는 학교운영위원회의 심의를 거쳐야 합니다.”</p>
       <div class="hitFoot"><span>원문 28쪽 바로 열기 ↗</span></div>
      </div>
     </div>
    </div>
   </div>`
  }else if(idx===2)grading(j)
  else{
   j.innerHTML=`<div class="keynotePhoto stagger">
    <figure class="kpShot"><img src="workshop/art/port-5e-page.png" alt="교사가 만든 평가문항 제작 프로그램 5E"><figcaption>실제 교사 제작 도구 · 5e.ai.kr/page</figcaption></figure>
    <div class="kpCopy">
     <div class="kcBox muted"><small>선생님이 이미 가진 것</small><strong>학교 현장의 뾰족한 문제와<br>치열한 교육적 고민</strong></div>
     <div class="kcBox hero"><small>오늘 더할 장치</small><strong>단정한 첫인상</strong><p>면접장의 용모처럼 본질을 제대로 드러내는 그릇</p></div>
    </div>
   </div>`
  }
  updateCue(`${idx+1}/${multiSlides[i].length} · ${multiSlides[i][idx]}`,slideScripts[`7:${idx}`])
 }else if(i===6){
  if(idx===0){
   j.innerHTML=`<div class="appleKeynote akRose">
    <small>반대로 생각해 볼까요</small>
    <strong>예쁜데,<br>못 쓰겠다.</strong>
   </div>`
   updateCue('1/4 · 예쁜데, 못 쓰겠다.','우리가 만든 프로그램은 브랜드 신뢰가 없어서 디자인을 신경 써야 합니다.\n그런데… 반대로 ‘예쁨’에만 집착하면 어떤 일이 벌어질까요? (잠깐 시선을 모은 뒤 다음 장으로 넘겨 애플 사례를 보여 주세요.)')
  }else if(idx===1){
   const cases=[
    ['예쁜데 최악의 UX','UI ◎ · UX ✕','아무리 예뻐도 **쓰기 불편하면 실패한 디자인**입니다.',
     [['magic-mouse.png','매직 마우스 · 충전 중 사용 불가'],['apple-pencil.jpg','애플 펜슬 1세대 · 부러질 듯한 충전 방식']]],
    ['상황에 맞는 설계 · 적정기술','화려함보다 환경과 사용자','**교실 환경과 선생님 손에 딱 맞는 설계**가 좋은 디자인입니다.',
     [['liter-light.jpg','페트병 전구 (Liter of Light) · 전기 없이 낮을 밝힘'],['led-light.jpg','세련된 LED 면조명 · 전기가 없으면 무용지물']]]
   ]
   j.innerHTML=`<div class="focusTabs" role="tablist">${cases.map(([t],k)=>`<button type="button" role="tab" aria-selected="${k===0}" data-case="${k}">${t}</button>`).join('')}</div><div class="focusPanel"></div>`
   const panel=j.querySelector('.focusPanel')
   const show=k=>{
    part.tab=k
    j.querySelectorAll('.focusTabs button').forEach((b,m)=>b.setAttribute('aria-selected',m===k))
    const [title,badge,desc,imgs]=cases[k]
    panel.innerHTML=`<div class="caseFeature">
     <div class="photoPair">${imgs.map(([file,cap])=>`<figure><div class="photoBox"><img src="workshop/art/${file}" alt="${esc(cap)}"></div><figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div>
     <div class="caseCopy"><small>${badge}</small><p>${desc.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</p></div>
    </div>`
    updateCue(`2/4 · ${title}`,slideScripts[`6:0:${k}`])
    if(admin)window.broadcastExercise?.({...part,rev:st.rev})
   }
   j.querySelectorAll('.focusTabs button').forEach((b,k)=>b.onclick=()=>show(k))
   show(Math.min(cases.length-1,Math.max(0,tabIdx||0)))
  }else if(idx===2){
   j.innerHTML=`<div class="matrixWrap">
    <div class="mxY" aria-hidden="true"><span>보기 좋음 (UI) ↑</span></div>
    <div class="matrix22 stagger">
     <div class="mxCell muted"><b>UI ◎ · UX ✕</b><strong>예쁜데 불편함</strong><p>매직 마우스 · 애플 펜슬 1세대</p></div>
     <div class="mxCell hero"><b>우리의 목표 · UI ◎ · UX ◎</b><strong>보기에도 좋고, 먹기에도 좋게</strong><p>단정한 첫인상으로 신뢰를 얻고, 설명 없이도 바로 끝나는 도구</p></div>
     <div class="mxCell dim"><b>UI △ · UX ✕</b><strong>투박하고 불편함</strong><p>의무가 없으면 5초 안에 닫히는 화면</p></div>
     <div class="mxCell muted"><b>UI △ · UX ◎</b><strong>투박하지만 편함</strong><p>부활세제 · 여명 808 · 나이스</p></div>
    </div>
    <div class="mxX" aria-hidden="true"><span>쓰기 편함 (UX) →</span></div>
   </div>`
   updateCue('3/4 · UI × UX 2×2',slideScripts['6:1'])
  }else{
   const areas=[
    ['01','UX 원칙 16',[
     ['01','5초 안에 찾기','열자마자 핵심 행동 하나가 첫눈에 들어오게'],
     ['02','시각적 위계','크기와 굵기 차이로 읽는 순서를 정하기'],
     ['03','정보 묶음','관련 항목은 가깝게, 다른 항목은 떨어뜨리기'],
     ['04','즉각적 반응','누르는 순간 처리 중인지 바로 알려 주기']
    ],'“처음에 뭔가 답답해”','“첫 화면 5초 안에 검색창이 보이게 하고, 관련 정보끼리 묶어 줘.”'],
    ['02','UI 요소 32',[
     ['선택','체크박스 · 토글','복수 선택과 즉시 전환에 맞는 정확한 부품'],
     ['탐색','자동완성 검색','입력하자마자 후보가 뜨는 빠른 검색창'],
     ['정리','아코디언','필요한 상세 내용만 눌러서 펼치기'],
     ['알림','토스트 · 모달','흐름을 안 끊는 알림과 중요한 확인창']
    ],'“그 위에 뜨는 네모 좀…”','“삭제 확인은 모달로, 저장 완료 알림은 토스트로 띄워 줘.”'],
    ['03','디자인 기법 8',[
     ['속도','속도 곡선 · 시간','300ms ease-out으로 자연스럽게 도착하기'],
     ['탄성','오버슈트 · 스프링','딱딱한 직선 대신 손맛 있는 물리 반응'],
     ['깊이','그림자 · 배경 블러','앞쪽 카드에 시선을 고정하는 공간감'],
     ['정돈','곡률과 간격','동심원 곡률과 8px 배수 여백 체계']
    ],'“좀 고급스럽게 움직이게”','“배경 블러 12px을 주고, 300ms ease-out으로 열어 줘.”'],
    ['04','AI 스킬 4',[
     ['안목','UI UX Pro Max','색·글꼴·명도 대비 디자인 토큰 자동 설계'],
     ['구조','Frontend Design','뻔한 AI 슬롭을 벗어난 핵심 행동 중심 배치'],
     ['감각','Apple Design','열림·닫힘 모션과 키보드 초점 복원 디테일'],
     ['검진','Impeccable','가독성·모바일·중복 결함을 찾아 자동 수선']
    ],'“전체적으로 깔끔하게 해 줘”','“Impeccable 기준으로 모바일 가독성과 중복 요소부터 진단해 줘.”']
   ]
   j.innerHTML=`<div class="focusTabs p4Tabs" role="tablist">${areas.map(([num,lab],k)=>`<button type="button" role="tab" aria-selected="${k===0}"><b>${num}</b> ${lab}</button>`).join('')}</div><div class="focusPanel"></div>`
   const panel=j.querySelector('.focusPanel')
   const show=k=>{
    part.tab=k
    j.querySelectorAll('.focusTabs button').forEach((b,m)=>b.setAttribute('aria-selected',m===k))
    const [num,lab,cards,bad,good]=areas[k]
    panel.innerHTML=`<div class="p4Stage">
     <div class="p4Cards">${cards.map(([tag,t,d])=>`<div class="p4Card"><i>${tag}</i><strong>${t}</strong><p>${d}</p></div>`).join('')}</div>
     <div class="p4Foot"><span class="p4Bad">모를 때 · ${bad}</span><span class="p4Ar" aria-hidden="true">→</span><span class="p4Good">알 때 · ${good}</span></div>
    </div>`
    updateCue(`4/4 · ${num} ${lab}`,slideScripts[`6:2:${k}`])
    if(admin)window.broadcastExercise?.({...part,rev:st.rev})
   }
   j.querySelectorAll('.focusTabs button').forEach((b,k)=>b.onclick=()=>show(k))
   show(Math.min(areas.length-1,Math.max(0,tabIdx||0)))
  }
 }else if(i===8){
  if(idx===0){
   sourceRace(j)
  }else{
   j.innerHTML=`<div class="officePain stagger">
    <figure class="painCard">
     <div class="painImg"><img src="workshop/art/coolmsg.png" alt="쿨메신저 다운로드 기한 만료 메시지"></div>
     <figcaption><b>메신저 파일 첨부</b><span>“다운로드 기한이 지나서요! 다시 보내주실 수 있을까요?”</span></figcaption>
    </figure>
    <figure class="painCard">
     <div class="painImg phoneWrap">
      <img src="workshop/art/office-phone.jpg" alt="교무실 LG U+ 내선 전화기">
      <div class="lcdOverlay" aria-label="부재중 전화 3통">
       <span>부재중 전화</span>
       <b>3통</b>
       <small>교무실 · 304 · 212</small>
      </div>
     </div>
     <figcaption><b>결국 내선 전화</b><span>84쪽 PDF에서 원하는 한 줄을 못 찾아 전화로 묻게 됩니다.</span></figcaption>
    </figure>
   </div>`
  }
  updateCue(`${idx+1}/2 · ${multiSlides[8][idx]}`,slideScripts[`8:${idx}`])
 }
 const list=multiSlides[i]
 const bar=document.createElement('div')
 bar.className='caseMove'
 bar.innerHTML=`<button type="button" aria-label="이전 단계">←</button><div class="caseDots">${list.map((t,k)=>`<button type="button" class="caseDot" aria-label="${esc(t)}" data-idx="${k}" aria-current="${k===idx?'true':'false'}" ${locked?'disabled':''}></button>`).join('')}</div><span>${idx+1} / ${list.length} · ${esc(list[idx])}</span><button type="button" aria-label="다음 단계">→</button>`
 bar.firstChild.disabled=locked||idx===0
 bar.lastChild.disabled=locked||idx===list.length-1
 const stepSlide=delta=>{
  const tabs=[...j.querySelectorAll('.focusTabs button')]
  if(tabs.length){
   const cur=tabs.findIndex(b=>b.getAttribute('aria-selected')==='true')
   if(cur+delta>=0&&cur+delta<tabs.length){tabs[cur+delta].click();return}
  }
  const next=idx+delta
  if(next>=0&&next<list.length)renderSceneSlide(i,next)
 }
 bar.firstChild.onclick=()=>stepSlide(-1)
 bar.lastChild.onclick=()=>stepSlide(1)
 const syncArrows=()=>{
  const tabs=[...j.querySelectorAll('.focusTabs button')]
  const cur=tabs.length?tabs.findIndex(b=>b.getAttribute('aria-selected')==='true'):-1
  bar.firstChild.disabled=locked||(idx===0&&(cur<=0))
  bar.lastChild.disabled=locked||(idx===list.length-1&&(cur<0||cur===tabs.length-1))
 }
 j.querySelectorAll('.focusTabs button').forEach(b=>b.addEventListener('click',syncArrows))
 syncArrows()
 bar.querySelector('.caseDots').onclick=e=>{const d=e.target.closest('.caseDot');if(d&&!locked)renderSceneSlide(i,Number(d.dataset.idx))}
 j.append(bar)
 if(typeof syncSubNav==='function')syncSubNav()
 if(admin)window.broadcastExercise?.({...part,rev:st.rev})
}
function renderPartOverview(sceneId){
 focus19.exit()
 const info=partOverviews[sceneId]
 if(!info)return false
 part={scene:sceneId,index:-1}
 $('backLesson')?.remove()
 $('labFrame').hidden=true;$('talk').hidden=false
 labRef()?.pauseExamples?.()
 markReference(null)
 const t=$('talk')
 t.scrollTop=0;t.className='scene'+sceneId+' overviewScene'
 t.dataset.accent=info.accent||'cobalt'
 const pos=teachingOrder.indexOf(sceneId)
 const label=(chapters.find(([a,b])=>a<=pos&&b>pos)||chapters[0])[2]
 const set=practiceSets[sceneId]||[]
 const isGrouped=sceneId===13
 t.innerHTML=`<div class="ovAurora" aria-hidden="true"></div><div class="ovWatermark" aria-hidden="true">${esc(info.mark||'')}</div><div class="talkTop"><b>${label}<span class="crumbSep">/</span>${esc(info.eyebrow)}</b>${aiCredit()}</div>
 <div class="talkBody">
  <span class="ovPill">${esc(info.eyebrow)}</span>
  <h1>${esc(info.title)}</h1>
  <p>${esc(info.desc)}</p>
  <div id="job">
   <div class="ovList stagger">${info.items.map(([num,ko,en,sub],idx)=>`<button type="button" class="ovRow" data-start="${isGrouped?(idx===0?0:idx===1?5:7):idx}"><small class="ovNum">${esc(num)}</small><div class="ovMain"><strong>${esc(ko)}</strong><span class="ovEn">${esc(en)}</span><p>${esc(sub)}</p></div><i class="ovGo" aria-hidden="true">→</i></button>`).join('')}</div>
   <div class="ovFoot"><button type="button" class="ovStart">체험 시작하기 →</button></div>
  </div>
 </div>`
 updateCue(info.eyebrow,info.desc)
 t.querySelector('.ovStart').onclick=()=>{if(set[0]!=null)selectExercise(set[0])}
 t.querySelectorAll('.ovRow').forEach(b=>b.onclick=()=>{const k=set[Number(b.dataset.start)];if(k!=null)selectExercise(k)})
 if(typeof syncSubNav==='function')syncSubNav()
 if(admin)window.broadcastExercise?.({...part,rev:st.rev})
 return true
}
function enrichScene(i,job){
 const insert=html=>job.insertAdjacentHTML('afterbegin',html)
 if(multiSlides[i]&&!(winter()&&[21,29,37].includes(i))){
  if(part.scene!==i)part={scene:i,index:0,tab:0}
  if(!admin&&(!st.free||screenMode)&&sharedPart?.scene===i&&sharedPart.rev===st.rev){part.index=sharedPart.index;part.tab=sharedPart.tab||0}
  renderSceneSlide(i,Math.max(0,Math.min(multiSlides[i].length-1,part.index)),part.tab||0)
  return
 }
 if(i===3){
  const chips=['어딘가 촌스럽다','글씨가 많아 읽기 싫다','어디서 검색할지 모르겠다','버튼이 너무 많다','AI가 만든 티가 난다']
  insert(`<div class="quickChips"><small>자주 나오는 첫인상 (눌러서 추가)</small><div>${chips.map(c=>`<button type="button" class="chipBtn">${c}</button>`).join('')}</div></div>`)
  job.querySelectorAll('.quickChips .chipBtn').forEach(b=>b.onclick=()=>{
   const f=$('journal');if(!f)return
   f.value=(f.value.trim()?f.value.trim()+', ':'')+b.textContent
   f.dispatchEvent(new Event('input'))
  })
 }
 if(i===22){
  insert(`<div class="fixRules"><div><b>① 시안 먼저</b><span>바로 고치지 말고 전후를 나란히 먼저 확인</span></div><div><b>② 한 번에 하나</b><span>“다른 곳은 건드리지 마”를 꼭 덧붙이기</span></div><div><b>③ 판을 남긴다</b><span>망가지면 이전 버전으로 즉시 복귀</span></div></div><div class="focusPair"><div><small>수정 전</small><strong>교사용 가이드북</strong><span>자료 소개　목차　검색　도움말</span></div><div><small>수정 후</small><strong>무엇을 찾으세요?</strong><span>⌕　학운위 심의</span></div></div>`)
 }
 if(i===23){
  insert(`<a class="pdfSample" href="${guidePDF}#page=10" target="_blank" rel="noopener"><img src="design/assets/guide/p/10.jpg" alt="가이드북 10쪽"><span>학운위 심의<br><strong>“학교운영위원회의 심의를 거쳐야 합니다.”</strong><br>10쪽에서 앞뒤 문장 확인하기 ↗</span></a>`)
 }
 if([17,21,32].includes(i)&&!(winter()&&i===32)){
  const items=labRef()?.cartData?.().items||[]
  insert('<div class="manifest"></div>')
  renderManifest(items)
 }
}
function renderManifest(items){
 const box=document.querySelector('#talk .manifest')
 if(!box)return
 const ux=items.filter(([id])=>id<16).length
 const ui=items.filter(([id])=>id>=16&&id<48).length
 const fx=items.filter(([id])=>id>=48).length
 const tags=items.length?`<div class="mfTags">${items.map(([,title])=>'<span>✓ '+esc(title)+'</span>').join('')}</div>`:'<p class="mfEmpty">왼쪽 디자인 참고서에서 필요한 항목을 담아 보세요.</p>'
 if(n===17){
  box.innerHTML=`<div class="mfStats"><div><small>UX 원칙</small><b>${ux}개</b></div><div><small>UI 요소</small><b>${ui}개</b></div><div><small>기법·스킬</small><b>${fx}개</b></div></div>${tags}`
 }else if(n===21){
  box.innerHTML=`<div class="mfFolder"><div class="mfTree"><small>작업 폴더 구성</small><ul><li><b>index.html</b><span>1차시 첫 시안</span></li><li><b>${winter()?kitFiles[0][0]:'guideline.pdf'}</b><span>84쪽 가이드라인 원문</span></li><li class="hi"><b>DESIGN.md</b><span>내 디자인 규칙 ${items.length}개</span></li></ul></div><div class="mfPreview"><small>DESIGN.md에 담길 핵심</small><p>${esc(recall(3)||'처음 발견한 불편 기록이 여기에 포함됩니다.')}</p>${tags}</div></div>`
 }else{
  box.innerHTML=`<div class="mfFinal"><div><small>1차시 처음 발견한 불편</small><b>${esc(recall(3)||'기록 없음')}</b></div><div><small>최종 확정 규칙</small><b>${items.length}개 항목</b></div></div>${tags}`
 }
}

const caseSlides=[
 ['부활세제 · 여명 808',['buhwal.jpg','dawn808.png'],'패키지는 투박해도 왜 계속 살까요?','“이건 진짜 좋다”는 사람들의 말과 확실한 믿음이 있으니까요.','입소문과 믿음'],
 ['정부24','gov24.png','등본 한 장 떼려면','여기에 들어가야지만 해결할 수 있는 일이 있으니까요. 포기하면 주민센터에 가야 하거든요.','권위와 필수성'],
 ['나이스','neis.png','출결을 마감하려면','버튼을 못 찾으면 옆자리 선생님께 물어봅니다. 오늘 출결은 오늘 마쳐야 하니까요.','업무상 강제성'],
 ['K-에듀파인','edu.png','공문 마감일이 지나면','지원청에서 전화가 오거든요. “선생님, 혹시 공문 보셨어요?”','업무상 강제성'],
 ['Final Cut Pro','finalcut.png','버튼을 못 찾으면','프로그램을 잘못 만든 게 아니라, “내가 모르니까 공부해야지” 생각하게 하는 근거가 있으니까요.','신뢰의 근거']
]
function showCase(index){
 if(!caseSlides[index])return
 const j=$('job'),locked=!admin&&(!st.free||screenMode)
 if(!$('caseFrameBox')){
  j.innerHTML='<figure class="caseSlide"><div class="caseFrame" id="caseFrameBox"></div><figcaption aria-live="polite"></figcaption></figure><div class="caseMove"><button type="button" aria-label="이전 사례">←</button><div class="caseDots"></div><span></span><button type="button" aria-label="다음 사례">→</button></div>'
  const bar=j.lastChild
  bar.firstChild.onclick=()=>showCase(part.index-1)
  bar.lastChild.onclick=()=>showCase(part.index+1)
  bar.querySelector('.caseDots').innerHTML=caseSlides.map(([t],k)=>`<button type="button" class="caseDot" aria-label="${t} 보기" data-idx="${k}"></button>`).join('')
  bar.querySelector('.caseDots').onclick=e=>{const d=e.target.closest('.caseDot');if(d&&!locked)showCase(Number(d.dataset.idx))}
 }
 part={scene:4,index}
 const [title,file,question,answer,reason]=caseSlides[index]
 const frame=$('caseFrameBox'),bar=j.lastChild,cap=frame.nextElementSibling
 if(Array.isArray(file)){
  frame.classList.add('isPair')
  frame.innerHTML=file.map(f=>`<img src="workshop/art/${f}" alt="${esc(title)} 사례">`).join('')
 }else{
  frame.classList.remove('isPair')
  frame.innerHTML=`<img id="caseImage" src="workshop/art/${file}" alt="${esc(title)} 화면">`
 }
 cap.innerHTML=`<small class="caseTag">${reason}</small><strong>${title}</strong><b>${question}</b><p>${answer}</p>`
 cap.classList.remove('caseIn');void cap.offsetWidth;cap.classList.add('caseIn')
 updateCue(`${index+1}/${caseSlides.length} · ${title}`,slideScripts[`4:${index}`])
 bar.querySelector('span').textContent=(index+1)+' / '+caseSlides.length
 bar.querySelectorAll('.caseDot').forEach((d,k)=>{d.setAttribute('aria-current',k===index?'true':'false');d.disabled=locked})
 bar.firstChild.disabled=locked||index===0
 bar.lastChild.disabled=locked||index===caseSlides.length-1
 if(typeof syncSubNav==='function')syncSubNav()
 if(admin)window.broadcastExercise?.({...part,rev:st.rev})
}
