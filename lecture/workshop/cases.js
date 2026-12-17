const uxNames='5초 안에 찾기|시각적 위계|선택지 줄이기|명도 대비|정보 묶음|단계적 공개|익숙한 배치|일관성|즉각적인 반응|대기 안내|클릭 단서|쉬운 오류 안내|다음 행동|유연한 입력|실행 취소|조작 편의성'.split('|')
const uiNames='드롭다운|체크박스|라디오 버튼|토글|슬라이더|입력창|날짜 선택기|검색창|탭|사이드바|아코디언|페이지 이동|경로 탐색|세그먼트 컨트롤|필터 칩|고정 헤더|토스트|툴팁|배지|진행 막대|스켈레톤|로딩 스피너|알림 배너|포커스 링|카드|모달|바텀 시트|드로어|팝오버|테이블|캐러셀|컨텍스트 메뉴'.split('|')
const scenarios=[
[],
['상담 신청은 언제까지인가요?','마감일을 제목 바로 아래에 굵게 쓰고 행사일은 본문에 둬.'],
['방과후 수업을 취소해 보세요.','자주 찾는 업무 세 가지를 먼저 보여주고 나머지는 전체 메뉴로 묶어 줘.'],
['프로젝터 화면이 밝아져도 준비물이 보이나요?','밝은 바탕에는 진한 글자를 써서 본문 명도 대비를 4.5:1 이상 확보해 줘.'],
['보건실에서 받은 투약 의뢰서를 찾아보세요.','학교 서식을 업무별로 묶고 각 묶음에 제목을 달아 줘.'],
['수학여행에 참여하지 않는 학생으로 회신해 보세요.','참여를 선택한 사람에게만 식사와 차량 질문을 보여 줘.'],
['도서관에서 과학 도서를 검색해 보세요.','검색창 옆에 검색 버튼을 붙이고 Enter로도 검색할 수 있게 해 줘.'],
['국어·수학·과학 기록을 차례로 저장해 보세요.','과목이 달라져도 저장 버튼의 위치와 이름을 유지해 줘.'],
['한 번만 눌러 연수 신청을 마쳐 보세요.','누르는 즉시 접수를 표시하고 처리 중에는 중복 클릭을 막아 줘.'],
['사진 40장을 올리는 동안 무슨 일이 일어나나요?','파일을 올리는 동안 처리한 개수와 전체 개수를 알려 줘.'],
['동아리 신청서를 열어 보세요.','제목은 본문으로 두고 실제로 열리는 신청서에만 버튼 모양을 줘.'],
['빠진 항목을 고쳐 신청서를 보내세요.','누락된 입력란 옆에 해결 방법을 쓰고 나머지 입력은 유지해 줘.'],
['검색 결과가 없을 때 계획서를 찾아보세요.','결과가 없으면 다른 검색어나 전체 목록으로 이동할 길을 보여 줘.'],
['가상 번호 010 1234 5678을 띄어 쓰거나 붙여 입력해 보세요.','전화번호는 공백과 붙임표를 허용하고 숫자만 추려 검사해 줘.'],
['실수로 지운 독서 기록을 복구해 보세요.','삭제 직후 실행 취소를 제공하고 원래 위치에 항목을 복구해 줘.'],
['출석부에서 3번, 1번, 4번 순서로 선택해 보세요.','작은 화면에서 자주 누르는 항목은 넉넉한 터치 영역과 간격을 확보해 줘.']]
const btn=t=>`<button type="button">${t}</button>`
function schoolUX(){
 const [ask,prompt]=scenarios[id];rule=prompt
 lesson.innerHTML=`<div><h1>${ask}</h1><p>${names[id]}</p></div>
 <div class="compare uxPair">${['적용 전','적용 후'].map((label,i)=>`<section><button data-m="${i?'good':'bad'}" title="이쪽만 다시 시작">${label}　↻</button><div class="demo school"><div class="sampleDesk"></div></div></section>`).join('')}</div>
 <details><summary>고칠 곳 확인하기</summary><p>${rule}</p></details>`
 function paint(g){
 const section=lesson.querySelectorAll('.uxPair > section')[Number(g)],d=section.querySelector('.sampleDesk')
 section.firstChild.onclick=()=>paint(g)
 d.className='sampleDesk '+(g?'better':'rough')
 d.innerHTML='<div class="taskArea"></div><div class="out" role="status"></div>'
 const a=d.firstChild,out=d.lastChild,start=performance.now(),find=s=>a.querySelector(s)
 let count=0
 const done=(s='찾았습니다')=>out.textContent=s+'　·　'+((performance.now()-start)/1000).toFixed(1)+'초　·　'+count+'회 클릭'
 a.onclick=()=>count++
 function menu(items,target){a.innerHTML=items.map(btn).join('');a.addEventListener('click',e=>{if(e.target.tagName==='BUTTON')e.target.textContent===target?done():out.textContent='다른 항목입니다.'})}
 switch(id){
 case 1:a.innerHTML='<h2>학부모 상담 주간</h2>'+(g?'<h2>신청 마감　4월 9일</h2>':'')+'상담 기간은 4월 15일부터 19일까지입니다. 담임 교사와 일정을 조율해 주세요.'+(g?'':' 4월 9일까지 신청해 주세요.')+'<br>'+['4월 15일','4월 9일','4월 19일'].map(btn).join('');a.addEventListener('click',e=>{if(e.target.tagName==='BUTTON')e.target.textContent==='4월 9일'?done():out.textContent='상담 날짜와 신청 날짜를 구분해 보세요.'});break
 case 2:{const list='수강 내역,출석,FAQ,사진,비용,정산,신청,교재,강사,공지,학생,교실,신청 취소,증명서,준비물,변경,안전,귀가,시간표,환불'.split(',')
 menu(g?['신청','수강 내역','신청 취소','전체 메뉴']:list,'신청 취소')
 if(g)find('button:last-child').onclick=()=>menu(list,'신청 취소');break}
 case 3:a.innerHTML='<div style="background:white;color:'+(g?'#233248':'#cbd3e1')+';padding:24px;border-radius:8px"><h2 style="color:inherit">실험 준비물</h2>보안경, 장갑, 긴소매 옷</div><label>빛 반사　<input type="range" max="95" value="30"></label>';find('input').oninput=e=>a.firstChild.style.filter='contrast('+(100-e.target.value)+'%) brightness('+(100+Number(e.target.value))+'%)';find('input').dispatchEvent(new Event('input'));break
 case 4:menu(['결석계','급식 신청','안전 교육','투약 의뢰서','전학','알레르기','조퇴','체험학습'],'투약 의뢰서');if(g)a.innerHTML='<b>출결</b><br>'+['결석계','조퇴','체험학습'].map(btn).join('')+'<br><b>건강</b><br>'+['투약 의뢰서','알레르기','급식 신청'].map(btn).join('')+'<br><b>학사</b><br>'+['전학','안전 교육'].map(btn).join('');break
 case 5:a.innerHTML='<h2>수학여행 참가 조사</h2>'+btn('참여')+btn('불참')+'<section><label>식사 <select><option>일반식</option><option>채식</option></select></label>　<label>차량 <select><option>1호차</option><option>2호차</option></select></label></section>';find('section').hidden=g;a.addEventListener('click',e=>{if(e.target.tagName==='BUTTON'){find('section').hidden=g&&e.target.textContent==='불참';done(e.target.textContent+' 선택')}});break
 case 6:a.innerHTML='<h2>학교 도서관</h2><input placeholder="책 제목" value="과학">'+(g?'':'<p>인기 도서　｜　신간　｜　대출 현황</p>')+btn('검색');find('button').onclick=()=>done('과학의 역사 · 대출 가능');if(g)find('input').onkeydown=e=>{if(e.key==='Enter')find('button').click()};break
 case 7:{let step=0;function next(){a.innerHTML='<h2>'+['국어','수학','과학'][step]+' 평가 기록</h2><div style="text-align:'+(g?'right':['left','right','center'][step])+'">'+btn('저장')+'</div>';find('button').onclick=()=>{if(++step===3){a.textContent='세 과목 저장 완료';queueMicrotask(()=>done('완료'))}else next()}}next();break}
 case 8:case 9:{let amount=0,press=0;a.innerHTML=btn(id===8?'연수 신청':'사진 40장 올리기');find('button').onclick=e=>{press++;if(press>1)return;if(g)e.target.disabled=true;const task=setInterval(()=>{if(!a.isConnected)return clearInterval(task);amount++;if(g)out.textContent=id===8?'접수 중…':amount+' / 40장';if(amount===40){clearInterval(task);e.target.disabled=true;done('완료')}} ,id===8?45:90)};break}
 case 10:a.innerHTML='<div class="'+(g?'':'decoy')+'">동아리 모집 안내</div><button class="'+(g?'':'flat')+'">신청서 열기</button>';find('button').onclick=()=>{a.innerHTML='<h2>신청서</h2><label>희망 동아리 <input placeholder="방송부"></label>';queueMicrotask(()=>done('열었습니다'))};break
 case 11:a.innerHTML='<input aria-label="학년" placeholder="학년" value="2학년"><input aria-label="반" placeholder="반">'+btn('제출');find('button').onclick=()=>{const missing=[...a.querySelectorAll('input')].find(x=>!x.value.trim());if(!missing)return done('제출 완료');out.textContent=g?missing.placeholder+'을 입력해 주세요.':'ERR_INVALID_PARAM';if(g)missing.focus()};break
 case 12:a.innerHTML='<input value="현장학습" aria-label="검색어">'+btn('검색')+'<div></div>';find('button').onclick=()=>{const box=find('div');box.innerHTML='결과 없음'+(g?btn('전체 목록 보기'):'');if(g)box.querySelector('button').onclick=()=>{box.textContent='현장체험학습 계획서.pdf';done()}};break
 case 13:a.innerHTML='<input placeholder="가상 번호" type="tel">'+btn('확인');find('button').onclick=()=>{let s=find('input').value;if(g)s=s.replace(/[ -]/g,'');out.textContent=/^010[0-9]{8}$/.test(s)?'입력 확인':'010으로 시작하는 숫자 11자리를 입력하세요.'};break
 case 14:a.innerHTML='독서 기록 · 어린 왕자　'+btn('삭제');find('button').onclick=()=>{a.innerHTML='삭제했습니다. '+(g?btn('실행 취소'):'');if(g)find('button').onclick=()=>paint(g)};break
 case 15:{let i=0;menu(['1','2','3','4'],'');a.querySelectorAll('button').forEach(b=>{b.style.cssText=g?'padding:18px;margin:8px':'min-height:20px;padding:1px 4px;margin:1px';b.onclick=e=>{e.stopPropagation();count++;if(+b.textContent===[3,1,4][i])i++;if(i===3)done('출석 확인');else out.textContent='다음은 '+[3,1,4][i]+'번'}})}
 }
 }
 paint(false);paint(true)
}
function schoolUI(){
 const i=id-16
 const info=[
 ['학교급을 골라 해당 원문을 여세요.','학교급 드롭다운에서 선택하면 해당 학교급의 자료를 표시해 줘.'],
 ['실험 준비물을 챙겨 보세요.','여러 준비물을 체크박스로 선택하고 남은 개수를 표시해 줘.'],
 ['급식 시간을 하나만 선택하세요.','한 사람당 한 시간대만 라디오 버튼으로 선택하게 해 줘.'],
 ['결석 알림을 켜고 끄세요.','알림 스위치는 저장 버튼 없이 바로 적용해 줘.'],
 ['교실 맨 뒤에서도 글이 보일까요?','화면의 글자 크기를 슬라이더로 조절하게 해 줘.'],
 ['방송 안내를 30자 안에 써 보세요.','글자 수를 입력과 동시에 보여 줘.'],
 ['도서 반납일을 정해 보세요.','날짜 선택기로 반납일을 고르고 요일도 표시해 줘.'],
 ['교실이나 시설 이름으로 위치를 찾으세요.','시설명을 입력하는 동안 일치하는 위치만 보여 줘.'],
 ['학년별 준비물을 확인하세요.','학년별 안내를 탭으로 나눠 줘.'],
 ['담임 업무를 왼쪽에서 선택하세요.','왼쪽 업무 목록은 유지하고 오른쪽 내용만 바꿔 줘.'],
 ['체험학습 관련 질문을 열어 보세요.','질문을 누르면 해당 답만 펼쳐 줘.'],
 ['다음 쪽의 추천 도서를 찾아보세요.','목록을 두 항목씩 나누고 처음과 끝에서 이동을 제한해 줘.'],
 ['상위 폴더로 이동하세요.','현재 폴더 경로를 표시하고 상위 이름을 누르면 이동해 줘.'],
 ['시간표를 일간과 주간으로 바꿔 보세요.','같은 시간표의 표시 단위를 세그먼트 컨트롤로 바꿔 줘.'],
 ['공개수업을 교과별로 좁혀 보세요.','교과 필터를 누르면 해당 수업만 남겨 줘.'],
 ['아래로 스크롤하며 열 제목을 확인하세요.','긴 명단의 열 제목을 스크롤 영역 위에 고정해 줘.'],
 ['수업 일지를 저장하세요.','일지 저장 후 작업을 가리지 않는 짧은 알림을 보여 줘.'],
 ['용어에 마우스를 올리거나 키보드로 이동하세요.','낯선 용어에 포커스나 호버로 짧은 도움말을 보여 줘.'],
 ['읽지 않은 공지를 열어 보세요.','공지 옆에 읽지 않은 개수를 표시하고 읽으면 줄여 줘.'],
 ['가정통신문을 발송해 보세요.','처리한 가정통신문 비율을 진행 막대로 보여 줘.'],
 ['학급 게시판을 불러오세요.','자료가 오는 동안 실제 제목과 본문 자리에 뼈대를 표시해 줘.'],
 ['시간표를 동기화하세요.','완료 시점을 모르는 동기화에는 회전 표시와 안내를 함께 줘.'],
 ['운동회 장소 변경을 확인하세요.','중요한 변경 안내를 페이지 위쪽에 두고 닫을 수 있게 해 줘.'],
 ['Tab 키로 버튼 사이를 이동하세요.','키보드로 이동할 때 현재 요소에 테두리를 표시해 줘.'],
 ['방과후 강좌를 골라 정원을 확인하세요.','강좌별 시간과 정원을 한 카드로 묶어 줘.'],
 ['예약 취소를 눌러 확인창을 여세요.','취소 전에 확인창을 열고 닫으면 원래 버튼으로 포커스를 돌려 줘.'],
 ['학교 소식 공유 메뉴를 열어 보세요.','공유 옵션은 화면 아래에서 올라오게 해 줘.'],
 ['도서 대출 이력을 확인하세요.','현재 도서 화면 옆에서 대출 이력 서랍을 열어 줘.'],
 ['과학실 예약 시간을 확인하세요.','누른 장소 옆에 이용 가능한 시간만 띄워 줘.'],
 ['대출 권수 제목을 눌러 순서를 바꾸세요.','표의 숫자 열을 오름차순과 내림차순으로 정렬해 줘.'],
 ['지난 행사와 다음 행사를 넘겨 보세요.','행사 카드를 한 장씩 넘기고 현재 순서를 표시해 줘.'],
 ['회의록을 오른쪽 클릭하거나 길게 누르세요.','파일 옆에서 그 파일에만 해당하는 작업 메뉴를 열어 줘.']]
 if(!i&&trip)info[i]=trip===1?['상담 날짜를 바꿔 남은 시간을 확인하세요.','날짜를 선택할 때 예약 가능한 상담 시간만 보여 줘.']:['강좌를 선택해 남은 자리를 확인하세요.','강좌를 바꾸면 장소와 잔여 좌석을 바로 보여 줘.']
 const [tip,prompt]=info[i];rule=prompt
 lesson.innerHTML=`<div><h1>${uiNames[i]}</h1><p>${tip}</p></div><div class="demo school"><div class="sampleDesk"><div></div><div role="status" class="out"></div></div></div><details><summary>요청문 예시</summary><p>${prompt}</p></details>`
 const desk=q('.sampleDesk'),d=desk.firstChild,o=d.nextElementSibling
 const set=t=>o.textContent=t,buttons=(items,action)=>{d.innerHTML=items.map(btn).join('');d.querySelectorAll('button').forEach((e,j)=>e.onclick=()=>{d.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===e));action(j,e)})}
 const field=(html,f)=>{d.innerHTML=html;const a=d.querySelector('input,select');a.oninput=()=>f(a.value);a.onchange=a.oninput;a.oninput()}
 const list=['과학실 3층','도서관 2층','체육관 1층','음악실 4층','보건실 1층']
 switch(i){
 case 0:if(trip){
 const rows=trip===1?['화요일|15:00 · 15:30','수요일|예약 마감','목요일|14:30 · 16:00']:['로봇 제작|과학실 · 3자리','웹툰 그리기|미술실 · 대기 신청','밴드 합주|음악실 · 1자리']
 field('<label>'+(trip===1?'상담일':'강좌')+'　<select>'+rows.map(r=>'<option>'+r.split('|')[0]+'</option>').join('')+'</select></label>',v=>set(rows.find(r=>r.startsWith(v)).split('|')[1]));break
 }
 field('<label>학교급　<select><option>초등학교</option><option>중학교</option><option>고등학교</option></select></label>',v=>{const n={초등학교:40,중학교:47,고등학교:54}[v];o.innerHTML=`<a href="../design/assets/guide/p/${n}.jpg" target="_blank" rel="noopener">${v} 학생 안내　원문 ${n}쪽 ↗</a>`});break
 case 1:case 2:{let multi=i===1;d.innerHTML=(multi?['장갑','보안경','실험복']:['12:10','12:30','12:50']).map(t=>`<label><input type="${multi?'checkbox':'radio'}" name="choice" value="${t}"> ${t}　</label>`).join('');d.onchange=()=>set(multi?'남은 준비물 '+(3-d.querySelectorAll(':checked').length)+'개':d.querySelector(':checked').value+' 선택');break}
 case 3:{let v=false;d.innerHTML='<button role="switch" aria-checked="false">결석 알림　○ 꺼짐</button>';d.firstChild.onclick=e=>{v=!v;e.target.setAttribute('aria-checked',v);e.target.textContent='결석 알림　'+(v?'● 켜짐':'○ 꺼짐')};break}
 case 4:field('<input aria-label="글자 크기" type="range" min="12" max="42">',v=>{set('급식 시간　12:30');o.style.fontSize=v+'px'});break
 case 5:field('<input placeholder="방송 문구" maxlength="30">',v=>set(v.length+' / 30자'));break
 case 6:field('<input aria-label="반납일" type="date">',v=>set(v?new Date(v+'T12:00').toLocaleDateString('ko-KR',{dateStyle:'full'}):'반납일 미정'));break
 case 7:field('<input type="search" placeholder="예) 과학실">',v=>set(list.filter(x=>x.includes(v)).join('　')||'검색 결과 없음'));break
 case 8:case 9:case 13:case 14:case 23:case 24:{
 const [items,values]=({8:[['1학년','2학년','3학년'],['색연필','자와 각도기','수학 노트']],9:[['출결','상담','알림장'],['출석 27명','오후 3시 예약','내일 체육복']],13:[['하루','한 주'],['월요일　국어 · 체육 · 과학','월 국어　화 과학　수 수학　목 영어　금 미술']],14:[['전체','과학','국어'],['현미경 관찰 · 시 쓰기','현미경 관찰','시 쓰기']],23:[['이전','저장','다음'],['이전 기록','저장 완료','다음 기록']],24:[['로봇반 · 화요일','합창단 · 목요일'],['정원 16명 · 3명 가능','정원 24명 · 대기 접수']]})[i]
 buttons(items,j=>set(values[j]));d.firstChild.click();desk.classList.add('type'+i);break}
 case 10:d.innerHTML=['어디서 모이나요?|운동장 조회대 앞입니다.','비가 오면요?|체육관에서 만납니다.','점심은요?|도시락을 준비하세요.'].map(s=>s.split('|')).map(([a,b])=>`<details name="faqs"><summary>${a}</summary>${b}</details>`).join('');break
 case 11:case 30:{let j=0;const slides=i===11?['어린 왕자 · 모모','마당을 나온 암탉 · 소나기','아몬드 · 완득이']:['봄　과학의 날','여름　작은 음악회','가을　독서 축제'];buttons(['← 이전','다음 →'],k=>draw(j+(k?1:-1)));function draw(n){j=i===11?Math.max(0,Math.min(n,2)):(n+3)%3;set(slides[j]+'　'+(j+1)+' / 3');if(i===11){d.firstChild.disabled=!j;d.lastChild.disabled=j===2}else if(!reduced.matches)o.animate([{opacity:0,transform:'translateX(28px)'},{opacity:1,transform:'none'}],300)}draw(0);break}
 case 12:{let path=['공유 폴더','교무부','학사 일정'];const draw=j=>{buttons(path.slice(0,j+1),draw);if(j<2){o.innerHTML=btn('↳ '+path[j+1]);o.firstChild.onclick=()=>draw(j+1)}else set('학사일정.pdf')};draw(2);break}
 case 15:d.className='scrollbox';d.innerHTML='<b>번호　　　동아리　　　출결</b>'+Array.from({length:28},(_,j)=>`<p>${pad(j+1)}　　　　 방송반　　　출석</p>`).join('');break
 case 16:buttons(['수업 일지 저장'],()=>{clearTimeout(timer);set('저장했습니다.');o.classList.add('decoy');timer=setTimeout(()=>{set('');o.classList.remove('decoy')},2000)});break
 case 17:d.innerHTML=btn('학운위');d.firstChild.onfocus=d.firstChild.onmouseenter=()=>set('학교운영위원회의 줄임말입니다.');d.firstChild.onblur=d.firstChild.onmouseleave=()=>set('');break
 case 18:{let j=3;d.innerHTML='<button>새 공지 <b class="badge">3</b></button>';d.firstChild.onclick=()=>{if(j)set(['겨울방학 안내','교복 신청','학부모 상담'][--j]);d.querySelector('b').textContent=j||'모두 읽음'};break}
 case 19:case 20:case 21:buttons([['가정통신문 발송','학급 게시판 열기','시간표 동기화'][i-19]],(_,e)=>{e.disabled=true;o.innerHTML=['<progress max="100" value="0"></progress>','<div class="bone"></div><div class="bone"></div>','<i class="spin"></i> 동기화 중'][i-19];let j=0;timer=setInterval(()=>{j+=4;if(i===19)o.firstChild.value=j;if(j>=100){clearInterval(timer);e.disabled=false;set(['120건 발송 완료','내일 준비물 · 리코더','내일 2교시 · 미술'][i-19])}},80)});break
 case 22:d.innerHTML='<div class="decoy">운동회 장소가 체육관으로 바뀌었습니다.'+btn('닫기')+'</div><p>가을 운동회　오전 9시</p>';d.querySelector('button').onclick=()=>{d.firstChild.hidden=true;o.innerHTML=btn('다시 보기');o.firstChild.onclick=()=>{d.firstChild.hidden=false;set('')}};break
 case 25:case 26:case 27:case 28:case 31:{
 const label=['예약 취소','소식 공유','대출 이력','과학실','','','회의록.pdf　⋯'][i-25],items=[['예약 유지','취소 확정'],['링크 공유','인쇄'],['어린 왕자 · 반납','모모 · 대출 중'],['화 3교시','금 4교시'],[],[],['이름 변경','복제']][i-25]
 d.innerHTML=btn(label);const b=d.firstChild
 const open=()=>{if(desk.querySelector('dialog'))return
 const dlg=document.createElement('dialog');dlg.className='drawerUI ui'+i;dlg.innerHTML='<b>'+label+'</b><div>'+items.map(btn).join('')+'</div>'+btn('닫기')
 desk.append(dlg);dlg.onclose=()=>{dlg.remove();b.focus()};dlg.onclick=e=>{if(e.target.tagName==='BUTTON'){if(e.target!==dlg.lastChild)set('선택 · '+e.target.textContent);dlg.close()}}
 dlg.showModal()
 if(i===28||i===31){let r=b.getBoundingClientRect();dlg.style.cssText='margin:0;top:'+Math.min(r.bottom,innerHeight-dlg.offsetHeight-8)+'px;left:'+Math.max(4,Math.min(r.left,innerWidth-dlg.offsetWidth-8))+'px'}
 if(!reduced.matches)dlg.animate([{transform:i===27?'translateX(100%)':i===26?'translateY(100%)':'scale(.94)',opacity:0},{transform:'none',opacity:1}],240)}
 b.onclick=open;if(i===31){b.oncontextmenu=e=>{e.preventDefault();open()};b.onpointerdown=()=>timer=setTimeout(open,550);b.onpointercancel=b.onpointerup=()=>clearTimeout(timer)}break}
 case 29:{let desc=false;d.innerHTML='<table><thead><tr><th>학급</th><th>'+btn('대출 권수 ↕')+'</th></tr></thead><tbody></tbody></table>';d.querySelector('button').onclick=()=>{desc=!desc;d.querySelector('tbody').innerHTML=[32,16,57].map((v,j)=>[j+1,v]).sort((a,b)=>(a[1]-b[1])*(desc?-1:1)).map(([j,v])=>`<tr><td>${j}반</td><td>${v}권</td></tr>`).join('')};d.querySelector('button').click()}
 }
}
