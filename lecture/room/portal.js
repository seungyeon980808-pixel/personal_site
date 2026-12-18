const aiMark='<img class="aiMark" src="/lecture/room/smoe-ai.svg" alt="서울특별시교육청 AI 생성" width="104" height="35">'
// Public descriptions only. The matching trainingCourses document holds the private room number.
const catalog={design:{title:'예쁜 것보다 불편하지 않은 것',org:'서울특별시교육청',design:true,topics:deck.map(x=>x.title),sessions:3}}
function coursePicker(id,selected=''){
 return `<select id="${id}" aria-label="연수 선택"><option value="">연수를 선택하세요</option>${Object.entries(catalog).map(([key,c])=>`<option value="${key}" ${key===selected?'selected':''}>${esc(c.title)}</option>`).join('')}</select>`
}
function entry(){
 document.title='게으른교사의 연수실';code='';draft={};course=null
 document.body.className='';$('app').className=''
 $('app').innerHTML=`<div class="schoolGate"><form id="entryCode" onsubmit="enterRoom(event)">
 <h1>게으른교사의 연수실</h1><label for="code">코드 네 자리를 입력하면 연수 정보가 열립니다.</label>
 <div class="codeLine"><input id="code" aria-label="연수 코드" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" required autocomplete="off"></div>
 <button hidden id="unlock">확인</button><div role="status" id="status"></div><a class="kitHubLink" href="kit/">연수 자료 모음 ↗</a></form></div>`
 $('code').oninput=e=>{
  const el=e.target
  el.value=el.value.replace(/[^0-9]/g,'')
  if(el.value.length===4){$('status').textContent='코드를 확인하고 있습니다.';el.select();enterRoom()}
  else $('status').textContent=''
 }
 $('code').focus({preventScroll:true})
}
