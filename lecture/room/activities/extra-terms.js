// Each example runs inside the current playground and is discarded on selection.
function extraTerms(){
 const terms=[
 ['체크박스','Checkbox','여러 항목을 동시에 선택합니다.','필요한 자료를 체크박스로 여러 개 선택하게 해 줘.',
 '<label><input type=checkbox> 활동지</label><label><input type=checkbox> 예시 답안</label>',root=>root.onchange=()=>root.lastElementChild.textContent=root.querySelectorAll(':checked').length+'개 선택'],
 ['라디오 버튼','Radio button','한 번에 하나의 답만 유지합니다.','참여 방식은 라디오 버튼으로 하나만 선택하게 해 줘.',
 '<label><input type=radio name=place checked> 대면</label><label><input type=radio name=place> 온라인</label>'],
 ['슬라이더','Slider','손잡이를 움직여 값을 조절합니다.','미리보기 글자 크기를 슬라이더로 조절하게 해 줘.',
 '<b>학교 안내문</b><input aria-label="글자 크기" type=range min=14 max=34 value=18>',root=>root.oninput=e=>root.firstChild.style.fontSize=e.target.value+'px'],
 ['스테퍼','Stepper','버튼으로 수량을 한 단계씩 바꿉니다.','인쇄 부수에 한 부씩 조절하는 스테퍼를 추가해 줘.',
 '<div><button>−</button> <b>1부</b> <button>＋</button></div>',root=>{let i=1;root.onclick=e=>{if(e.target.matches('button'))root.querySelector('b').textContent=(i=Math.max(1,i+(e.target.textContent==='−'?-1:1)))+'부'}}],
 ['자동 완성','Autocomplete','입력한 글자와 맞는 후보를 제시합니다.','자료 검색에 자동 완성 후보를 보여 줘.',
 '<input placeholder="동의 또는 안내 입력"><div></div>',root=>{const input=root.firstChild;input.oninput=()=>{const items=root.children[1];items.replaceChildren();for(const t of ['학부모 동의서','사진 동의서','실습 안내'])if(input.value&&t.includes(input.value)){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{input.value=t;items.replaceChildren()};items.append(b)}}}],
 ['입력 검증','Validation','잘못된 값을 입력한 자리에서 수정 방법을 알려 줍니다.','코드 칸에 숫자 네 자리가 맞는지 바로 표시해 줘.',
 '<input placeholder="연수 코드 입력" maxlength=6>',root=>root.oninput=e=>root.lastElementChild.textContent=/^\d{4}$/.test(e.target.value)?'✓ 올바른 형식입니다':'숫자 네 자리를 입력하세요.'],
 ['탐색 경로','Breadcrumb','상위 위치를 눌러 바로 돌아갑니다.','현재 자료 위에 상위 폴더까지 탐색 경로를 표시해 줘.',
 '<div><button>자료실</button> / <button>연수</button> / 안내</div>',root=>root.onclick=e=>{if(e.target.matches('button'))root.lastElementChild.textContent=e.target.textContent==='자료실'?'자료실 › 연수 · 수업 · 평가':'연수 › 안내 · 활동지'}],
 ['페이지 이동','Pagination','긴 목록을 몇 개씩 나누어 봅니다.','목록을 두 개씩 나누고 페이지 번호를 붙여 줘.',
 '<div><button>1</button><button>2</button><button>3</button></div>',root=>{root.onclick=e=>{if(e.target.matches('button'))root.lastElementChild.textContent=['01 안내문 · 02 동의서','03 체크리스트 · 04 예시','05 질문지 · 06 결과'][+e.target.textContent-1]};root.querySelector('button').click()}],
 ['탭','Tabs','주제별로 한 화면에서 내용을 바꿉니다.','준비물과 일정을 두 탭으로 분리해 줘.',
 '<div><button>준비물</button><button>일정</button></div>',root=>{root.onclick=e=>{if(e.target.matches('button')){for(const b of root.querySelectorAll('button'))b.setAttribute('aria-pressed',b===e.target);root.lastElementChild.textContent=e.target.textContent==='준비물'?'노트북과 충전기':'오후 2시 · 실습 시작'}};root.querySelector('button').click()}],
 ['사이드바','Sidebar','옆쪽의 메뉴를 열거나 접어 본문 폭을 바꿉니다.','목차 사이드바를 접을 수 있게 해 줘.',
 '<button>목차 접기</button><div style="display:flex;gap:16px"><span>목차 │</span><b>강의 본문</b></div>',root=>root.firstChild.onclick=()=>{const s=root.querySelector('span');s.hidden=!s.hidden;root.firstChild.textContent=s.hidden?'목차 열기':'목차 접기'}],
 ['캐러셀','Carousel','같은 자리에서 다음 자료를 넘겨 봅니다.','수업 예시를 한 장씩 넘기는 캐러셀로 보여 줘.',
 '<b>1 / 3　첫 화면</b><button>다음 예시 →</button>',root=>{let i=0;root.querySelector('button').onclick=()=>root.firstChild.textContent=['1 / 3　첫 화면','2 / 3　신청 화면','3 / 3　확인 화면'][i=(i+1)%3]}],
 ['검색 필터','Search filter','검색어를 포함한 항목만 남깁니다.','검색어를 입력하면 자료 목록을 즉시 걸러 줘.',
 '<input placeholder="학부모 입력"><span>학부모 안내장</span><span>학생 활동지</span><span>학부모 동의서</span>',root=>root.oninput=e=>root.querySelectorAll('span').forEach(s=>s.hidden=!s.textContent.includes(e.target.value))],
 ['실행 취소','Undo','직전 작업의 결과를 되돌립니다.','항목을 지운 직후 실행 취소 버튼을 보여 줘.',
 '<span>안내장 초안</span><button>목록에서 지우기</button>',root=>root.querySelector('button').onclick=e=>{const s=root.firstChild;s.hidden=!s.hidden;e.target.textContent=s.hidden?'실행 취소':'목록에서 지우기'}],
 ['빈 상태','Empty state','목록이 비었을 때 다음 행동을 안내합니다.','자료가 없으면 첫 자료를 추가하는 버튼을 보여 줘.',
 '<span>아직 자료가 없습니다.</span><button>첫 자료 추가</button>',root=>root.querySelector('button').onclick=e=>{root.firstChild.textContent='01　새 활동지';e.target.remove()}],
 ['로딩 표시','Spinner','처리 중임을 알려 반복 클릭을 줄입니다.','저장하는 동안 로딩 표시를 띄우고 중복 클릭을 막아 줘.',
 '<button>저장 체험</button>',root=>root.firstChild.onclick=e=>{const b=e.target;b.disabled=true;b.innerHTML='<i></i> 저장 중';setTimeout(()=>{b.disabled=false;b.textContent='✓ 저장 완료'},1400)}],
 ['복사 버튼','Copy button','문장을 클립보드에 담고 성공 여부를 알립니다.','복사 성공과 실패를 버튼 옆에 표시해 줘.',
 '<span>학교 안내문을 요약해 줘.</span><button>예시 복사</button>',root=>root.querySelector('button').onclick=async()=>{try{await navigator.clipboard.writeText(root.firstChild.textContent);root.lastElementChild.textContent='✓ 복사했어요'}catch{root.lastElementChild.textContent='문장을 직접 선택해 주세요.'}}]
 ]
 return terms.map(([ko,en,desc,prompt,html,init],i)=>({ko,en,desc,prompt,n:String(17+i),render(el){
  el.innerHTML='<div class=mini>'+html+'<output aria-live=polite></output></div>';init?.(el.firstChild)
 }}))
}
