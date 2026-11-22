const LOGOS = (h, gap) => `<div class="mark" style="gap:${gap||22}px"><img src="assets/sen_symbol_ko01.png" alt="서울특별시교육청" style="height:${h}px"><img src="assets/daewang_logo.png" alt="대왕중학교" style="height:${Math.round(h*1.0)}px"></div>`;
const AI = (txt) => `<div class="ai"><em>AI 활용 제작</em><span>${txt||'원문 대조·교사 검토'}</span></div>`;

const GUIDE7 = [
  ['최종 결정은 교사가', '생성형 AI를 사용하더라도 최종 결정권은 항상 교사에게 있어요.'],
  ['교육적 타당성 먼저', '기술의 편리함보다 교육적 타당성을 우선시해요.'],
  ['한계를 알고 전문성 키우기', '생성형 AI의 한계를 인식하고 전문성을 강화해요.'],
  ['불평등이 생기지 않게', '생성형 AI 활용이 교육적 불평등을 심화시키지 않도록 주의해요.'],
  ['학생 개인정보 넣지 않기', '민감한 학생 개인정보를 생성형 AI에 입력하지 않아요.'],
  ['미리 준비하기', '생성형 AI를 안전하게 사용하도록 미리 준비해요.'],
  ['명확한 기준 안내', '명확한 기준 안내로 정직한 학습 문화를 만들어요.'],
];
const RISK7 = [
  ['허위 정보', '공식 자료·원문으로 교차 검증하고, 중요한 내용은 교사가 최종 확인합니다.'],
  ['과의존', '사용 구간을 초안·검증 단계로 제한하고, 학생 말로 재구성하게 합니다.'],
  ['부적절 콘텐츠', '교육용 AI를 우선 쓰고 필터링을 미리 점검합니다. 노출되면 즉시 중단→보고→기록→후속지도.'],
  ['개인정보 유출', '수업 전에 입력 금지를 안내하고, 계정은 공유하지 않습니다.'],
  ['저작권·출처', 'AI 활용 범위와 출처를 표기하고, 그대로 복사하지 않습니다.'],
  ['정서적 의존', '정서적 고민은 교사·보호자·전문 기관으로 이어 줍니다.'],
  ['편향·차별', '‘반례·대안·한계’ 질문으로 여러 각도에서 검토합니다.'],
];
const VALUES5 = [
  ['주도성','최종 판단과 의사결정의 주체는 인간'],
  ['합목적성','기술 도입 자체를 목적으로 삼지 않음'],
  ['포용성','모든 학생의 참여 기회 보장'],
  ['안전성','오류·개인정보 침해·정서적 의존으로부터 보호'],
  ['투명성','AI 활용 여부와 데이터 사용 범위를 명확히'],
];
const SAVER = [
  ['생성형 AI를 사용하더라도<br><b>최종 결정권은 항상 교사에게</b> 있어요.', 'p.72 교사 핵심 가이드 1'],
  ['기술의 화려함보다<br><b>교육적 타당성과 학습 효과</b>를 우선하여.', 'p.17 교사 실천 원칙'],
  ['민감한 학생 개인정보를<br><b>생성형 AI에 입력하지 않아요.</b>', 'p.72 교사 핵심 가이드 5'],
  ['생성형 AI의 답변을<br><b>정답으로 수용하지 않도록.</b>', 'p.73 중학교 수업'],
  ['모든 학생이 소외되지 않고<br><b>직관적으로 사용할 수 있게.</b>', 'p.75 보편적 설계 적용'],
];

/* ───────── 결과물 6종 (원본 크기) ───────── */
const ART = {
  desk:{w:1920,h:1080, html:()=>`<div class="art a-desk">
    <div class="iconzone"><span>바탕화면 아이콘 자리</span></div>
    <div class="col">
      <div class="lbl">AI·에듀테크 가이드라인 · 교사 핵심 가이드 <span class="pg">p.72</span></div>
      <h1>AI를 수업에 쓰기 전, 일곱 가지</h1>
      <ol>${GUIDE7.map((g,i)=>`<li><b>${i+1}</b><div><strong>${g[0]}</strong><span>${g[1]}</span></div></li>`).join('')}</ol>
    </div>
    ${AI('원문 p.72 대조·교사 검토')}${LOGOS(46)}
  </div>`},
  board:{w:1920,h:1080, html:()=>`<div class="art a-board">
    <div class="lbl">오늘 수업의 AI 사용 단계 <span class="pg">중학교 단계적 도입 p.33</span></div>
    <h1>오늘은 <u style="text-decoration:none;border-bottom:6px solid #1f5fbf">2단계</u>, AI의 오류를 찾습니다.</h1>
    <div class="steps">
      <div class="st"><i>1단계</i><b>선생님이 쓰는 걸 보며<br>한계 발견하기</b><span>선생님이 AI를 쓰는 과정을 함께 보며 AI의 한계를 찾아요.</span></div>
      <div class="st now"><i>2단계 · 오늘</i><b>AI 오류 찾기</b><span>선생님이 설계한 활동에서 AI의 답을 원문과 비교해 틀린 곳을 찾아요.</span></div>
      <div class="st"><i>3단계</i><b>선생님 지도 아래<br>보조 도구로 쓰기</b><span>선생님의 지도 아래 AI를 보조 도구로 써 봐요.</span></div>
    </div>
    <div class="warn">이름·학번·사진은 <u>AI에 넣지 않아요.</u></div>
    ${AI('원문 p.33·72 대조')}${LOGOS(48)}
  </div>`},
  saver:{w:1920,h:1200, html:()=>`<div class="art a-saver">
    <div class="dots">${SAVER.map((_,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div>
    <div class="q">${SAVER[0][0]}</div>
    <div class="src">${SAVER[0][1]} · 「AI·에듀테크 공교육 도입 및 활용 가이드라인 v1.0」</div>
    ${AI('원문 대조')}${LOGOS(44)}
  </div>`},
  poster:{w:1240,h:1754, html:()=>`<div class="art a-poster">
    <div class="head">
      <div class="lbl">교무실 게시판 · 생성형 AI 위험과 대응 <span class="pg">p.31</span></div>
      <h1>생성형 AI,<br>이 일곱 가지를 조심하세요.</h1>
      <div class="sub">수업 중 문제가 생기면 <b>중단 → 보고 → 기록 → 후속 지도</b> 순서로.</div>
    </div>
    <table>${RISK7.map((r,i)=>`<tr><td class="n">${i+1}</td><td class="r">${r[0]}</td><td class="d">${r[1]}</td></tr>`).join('')}</table>
    <div class="foot">자세한 대응 방안은 가이드라인 본책 31쪽 표를 확인하세요.</div>
    ${AI('원문 p.31 대조')}
    ${LOGOS(50,14)}
  </div>`},
  msg:{w:1080,h:1080, html:()=>`<div class="art a-msg">
    <div class="lbl">교사 핵심 가이드 5 <span class="pg">p.72</span></div>
    <h1>학생 정보는<br>AI에 넣지 않습니다.</h1>
    <div class="chips"><div>이름</div><div>학번</div><div>성적</div><div>행동<br>특성</div><div>사진</div></div>
    <div class="body">입력한 내용은 저장·학습에 쓰일 수 있습니다. <span class="pg">p.72</span><br>성적 산출·생활기록부 작성도 같고, 업무 데이터는 <b>익명화가 원칙</b>입니다. <span class="pg">p.74·75</span></div>
    ${AI('원문 대조')}${LOGOS(40,16)}
  </div>`},
  banner:{w:1600,h:400, html:()=>`<div class="art a-banner">
    <div class="l"><div class="lbl">AI·에듀테크 5대 핵심 가치 <span class="pg">p.15</span></div><h1>우리 학교는 이 다섯 가지로<br>AI를 씁니다.</h1></div>
    <div class="vals">${VALUES5.map(v=>`<div><b>${v[0]}</b><span>${v[1]}</span></div>`).join('')}</div>
    ${AI('원문 p.15 대조')}${LOGOS(34,16)}
  </div>`},
};

/* ───────── 자료 모음 설명 ───────── */
const ITEMS = [
  {id:'desk', frame:'monitor', cls:'w8', where:'그룹웨어 공동 바탕화면', title:'교사 핵심 가이드 7, 바탕화면으로',
    how:['「그림으로 받기」로 1920×1080 그림을 받습니다.','정보부에서 그룹웨어 공동 바탕화면(또는 교무실 PC 바탕화면)으로 지정합니다.','왼쪽은 아이콘 자리로 비워 두었습니다.'],
    ch:'정보부 담당자 공동 바탕화면 배포, 교무실 PC', why:'매일 켜는 화면이라 따로 찾아 읽지 않아도 됩니다.', src:'p.72'},
  {id:'saver', frame:'laptop', cls:'w4', where:'교무실 PC 화면보호기', title:'한 번에 한 문장, 다섯 문장',
    how:['「전체 화면으로 띄우기」를 누르면 문장이 8초마다 바뀝니다.','쉬는 시간 교무실 공용 모니터·복도 TV에 띄워 둡니다.','화면보호기로 쓰려면 그림으로 받아 사진 화면보호기 폴더에 넣습니다.'],
    ch:'교무실 공용 모니터, 복도 안내 TV', why:'지나가며 3초 안에 읽히도록 한 화면에 한 문장만 둡니다.', src:'p.17·72·73·75'},
  {id:'board', frame:'eboard', cls:'w12', where:'전자칠판 수업 시작 화면', title:'오늘 수업은 몇 단계인가요',
    how:['AI를 쓰는 수업 첫 5분에 전자칠판에서 「전체 화면」으로 띄웁니다.','오늘 단계(1·2·3)를 학생과 함께 확인합니다.','단계는 가이드의 중학교 단계적 도입을 따릅니다.'],
    ch:'교실 전자칠판(웹 브라우저), 학급 알림장 링크', why:'학생이 오늘 AI를 어디까지 쓰는지 수업 전에 같이 압니다.', src:'p.33·72'},
  {id:'poster', frame:'board', cls:'w4', where:'교무실 게시판 A4', title:'생성형 AI 위험 일곱 가지와 대응',
    how:['「그림으로 받기」로 받아 A4로 인쇄합니다.','교무실·학년실 게시판, 컴퓨터실 입구에 붙입니다.','문제 상황 대응 순서(중단→보고→기록→후속 지도)를 함께 봅니다.'],
    ch:'교무실·학년실 게시판, 컴퓨터실', why:'문제가 생긴 순간 가까이에서 볼 수 있어야 합니다.', src:'p.31'},
  {id:'msg', frame:'phone', cls:'w8', where:'교내 메신저 공지', title:'학생 정보는 AI에 넣지 않습니다',
    how:['그림을 받아 교내 메신저(쿨메신저 등) 전체 쪽지에 붙입니다.','학기 초, 생활기록부 작성 시기 전에 한 번 더 보냅니다.','정사각형이라 메신저 미리보기에서 잘리지 않습니다.'],
    ch:'교내 메신저 전체 쪽지, 교직원 단체방', why:'가장 자주 묻는 「넣어도 되나요?」에 한 장으로 답합니다.', src:'p.72·74·75'},
  {id:'banner', frame:'browser', cls:'w12', where:'학교 홈페이지 배너', title:'우리 학교의 5대 핵심 가치',
    how:['그림을 받아 학교 홈페이지 알림 배너(1600×400)로 올립니다.','배너를 누르면 이 페이지나 가이드 원문으로 이어지게 연결합니다.','학부모 총회 화면 첫 장으로도 씁니다.'],
    ch:'학교 홈페이지, 학부모 총회 발표 화면', why:'학교 밖에서도 우리 학교가 어떤 기준으로 AI를 쓰는지 보입니다.', src:'p.15'},
];

function frameHTML(it){
  const scr = `<div class="screen" data-art="${it.id}"><div class="stage"></div></div>`;
  switch(it.frame){
    case 'monitor': return `<div class="monitor"><div class="bezel">${scr}</div><div class="neck"></div><div class="foot"></div></div>`;
    case 'laptop': return `<div class="laptop"><div class="lid">${scr}</div><div class="base"></div></div>`;
    case 'eboard': return `<div class="eboard"><div class="wall"><div class="bezel">${scr}</div><div class="tray"></div></div></div>`;
    case 'board': return `<div class="board"><div class="sheet"><span class="pin"></span>${scr}</div></div>`;
    case 'phone': return `<div class="phonewrap"><div class="phone"><div class="in"><div class="bar">교직원 공지</div><div class="chat"><span class="who">정보부 · 오전 8:20</span><div class="bubble">${scr}<p>선생님들, 생활기록부 작성 전에 한 번 확인해 주세요.</p></div></div></div></div></div>`;
    case 'browser': return `<div class="browser"><div class="chrome"><i></i><i></i><i></i><span>daewang.sen.ms.kr</span></div><div class="page"><div class="fake"><div style="width:18%"></div><div style="width:9%"></div><div style="width:9%"></div><div style="width:9%"></div></div>${scr}<div class="rows"><div></div><div></div><div></div></div></div></div>`;
  }
}

