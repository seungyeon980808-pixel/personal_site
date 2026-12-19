// This module mounts only inside a connected 1219 run.
const studio19=(()=>{
 let loaded=false, panel,view='',selected='',people=[],works=[],feedback=[],session={},base,settings,ready=false
 const mine=()=>works.find(x=>x.id===uid)
 const button=(cmd,label,main=false)=>'<button type="button" data-action="'+cmd+'"'+(main?' class="solid"':'')+'>'+label+'</button>'
 const link=(url,text)=>/^https?:\/\//i.test(url)?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+text+' ↗</a>':''
 const meter=(a,b)=>'<progress max="'+(b||1)+'" value="'+a+'"></progress>'
 const hint=t=>'<p class="dHint">'+esc(t)+'</p>'
 const rows=(a,fn)=>a.map(fn).join('')
 const read=(key,fallback)=>{try{return JSON.parse(recall(key))??fallback}catch{return fallback}}
 function open(key='home',id=''){
  if(key==='prep'||(!admin&&(!loaded||!session.started19))){
   panel.close()
   prep19.jump(0)
   return
  }
  view=key;selected=id
  if(!panel.open)panel.showModal()
  panel.scrollTop=0;draw()
 }
 function move(i){
  if(!$('board').hidden)return toast('결과 공유가 끝나면 이동할 수 있습니다.')
  panel.close();remember('resume',st.free?i:st.n);go(st.free?i:st.n)
 }
 function home(){
  const last=Number(recall('resume')||me.step||0)
  const next=st.free&&teachingOrder.includes(last)?last:st.n
  return '<small>나의 연수 · '+esc(me.school)+'</small><h2>'+esc(me.name)+' 선생님, 반갑습니다.</h2>'+
   '<div class="dHero"><div><small>'+(!st.free?'강사와 함께':displayNumber(next)+'번째 장면')+'</small><h3>'+esc(deck[next].title)+'</h3></div>'+button('go:'+next,!st.free?'강사 따라가기 →':last||me.done.length?'이어서 학습하기 →':'강의 시작하기 →',true)+'</div>'+
   '<div class="dRow"><strong>학습 진도</strong><span>'+me.done.length+' / 38 활동 완료</span></div>'+meter(me.done.length,38)+
   rows(chapters,([a,b,title])=>{const set=teachingOrder.slice(a,b),count=set.filter(i=>me.done.includes(i)).length
    return '<div class="dRow"><b>'+title+'</b><span>'+count+' / '+set.length+'</span>'+(st.free?button('go:'+(set.find(i=>!me.done.includes(i))??set[0]),count===set.length?'다시 보기':'열기'):'')+'</div>'})+
   '<div class="dActions">'+(st.free?button('prep','실습 준비'):'')+button('design','내 디자인')+button('vault','결과물 보관함')+button('gallery','작품 전시')+'</div>'
 }
 function dashboard(){
  let online=people.filter(x=>x.online),done=online.filter(x=>x.done.includes(n)),help=people.filter(x=>x.help)
  return '<small>강사 전용 · '+displayNumber(n)+' / 40</small><h2>'+esc(deck[n].title)+'</h2>'+
   '<div class="dRow"><strong>접속 '+online.length+'명</strong><b>완료 '+done.length+'명</b><span>진행 중 '+(online.length-done.length)+'명</span></div>'+meter(done.length,online.length)+
   prep19.dashboard(people,session.started19)+
   '<form id="time19" class="dActions"><label>실습 시간 <input name="minutes" type="number" min="1" max="120" value="5" required> 분</label><button class="solid">타이머 시작</button>'+button('stop','종료')+'</form>'+
   '<div class="dActions">'+button('follow','강사 따라가기')+button('free','자유 이동')+button('gallery','작품 전시 · '+works.length)+'</div>'+
   '<p class="focusStats"></p><h3>도움 요청 '+help.length+'</h3>'+rows(help,x=>'<div class="dRow"><b>'+esc(x.name)+'</b><span>'+esc(x.help)+'</span>'+button('solve:'+x.id,'해결 완료')+'</div>')+
   '<h3>참여자 '+people.length+'명</h3>'+rows(people,x=>'<div class="dRow"><b>'+esc(label(x))+'</b><span>'+(!x.online?'자리 비움':x.done.includes(n)?'완료':'진행 중')+' · 준비 '+(x.prep19||[]).length+'/5</span>'+link(x.replies[36]||'','개별 제출')+'</div>')
 }
 const photo=(src,alt)=>src?'<img src="'+esc(src)+'" alt="'+alt+'">':''
 function gallery(){
  return '<small>3차시 · '+(session.frozen?'제출 마감 · 읽기 전용':'서로의 사이트를 직접 써 보세요')+'</small><h2>작품 전시 <em>'+works.length+'</em></h2>'+
   '<div class="dActions">'+(admin?button('freeze',session.frozen?'수정 다시 허용':'제출 마감',true)+button('list','제출 명단 받기'):session.frozen?'':button('publish',mine()?'내 작품 수정':'작품 올리기',true))+button('home',admin?'진행 현황':'나의 연수')+'</div>'+
   (!works.length?hint('첫 작품을 기다리고 있습니다. 사이트 링크와 첫 화면을 올려 주세요.'):'')+
   '<div class="dGallery">'+rows(works,x=>'<button data-action="work:'+x.id+'">'+(photo(x.cover,'작품 화면')||'<strong>'+esc(x.title.slice(0,18))+'</strong>')+'<b>'+esc(x.title)+'</b><small>'+esc(x.name)+' · 의견 '+feedback.filter(f=>f.owner===x.id).length+'</small></button>')+'</div>'
 }
 function publish(){
  const x=mine()||{}
  return button('gallery','← 작품 전시')+'<h2>내 사이트 제출</h2>'+hint('이름과 작품은 이 회차 참가자에게 공개됩니다. 학생 개인정보가 나온 화면은 올리지 마세요.')+
   '<form id="post19"><label>작품명<input name="title" maxlength="70" required value="'+esc(x.title||'')+'"></label><label>배포 주소<input type="url" name="url" maxlength="500" required placeholder="https://" value="'+esc(x.url||me.replies[36]||'')+'"></label><label>첫 화면 캡처 · 선택<input type="file" name="image" accept="image/jpeg,image/png,image/webp"></label>'+
   '<label>확인해 볼 과제 또는 수정한 점<textarea name="note" maxlength="350">'+esc(x.note||recall(31)||'')+'</textarea></label>'+hint('수정해도 첫 제출 링크와 최초 캡처는 비교용으로 남습니다.')+'<button class="solid">게시하고 제출하기</button></form>'
 }
 function detail(){
  let x=works.find(x=>x.id===selected)
  if(!x)return gallery()
  return button('gallery','← 작품 전시')+'<h2>'+esc(x.title)+'</h2>'+hint(x.name+' 선생님 · '+x.note)+
   '<div class="dGallery">'+(x.before?'<div>'+photo(x.original,'첫 제출')+link(x.before,'첫 버전')+'</div>':'')+'<div>'+photo(x.cover,'최종 제출')+link(x.url,'사이트 방문')+'</div></div>'+
   '<h3>피드백과 작성자 의견</h3><div id="comments19">'+comments()+'</div>'+
   (session.frozen?hint('제출이 마감되어 읽기만 가능합니다.'):admin?'':'<form id="reply19"><textarea name="text" aria-label="의견" required maxlength="500" placeholder="'+(uid===selected?'반영한 내용이나 작성자의 의견을 남겨 주세요.':'어디에서 손이 멈췄나요?')+'"></textarea><label>화면 첨부 · 선택<input type="file" name="image" accept="image/png,image/jpeg,image/webp"></label><button class="solid">의견 등록</button></form>')
 }
 function comments(){
  return rows(feedback.filter(f=>f.owner===selected),f=>'<article><b>'+esc(f.name)+(selected===f.uid?' · 작성자':'')+'</b><p>'+esc(f.text)+'</p>'+photo(f.image,'피드백 첨부')+'</article>')||hint('아직 의견이 없습니다.')
 }
 function vault(){
  return button('home','← 나의 연수')+'<h2>결과물 보관함</h2><div class="dActions">'+button('design','DESIGN.md')+link(me.replies[36]||'','강사에게 제출한 링크')+(mine()?button('work:'+uid,'내 작품과 피드백'):button('prep','실습 준비')+button('gallery','작품 전시'))+
   '<a href="kit/" target="_blank" rel="opener">강의 자료와 원본 ↗</a><a href="workshop/sources.html" target="_blank" rel="noopener">참고 사이트 ↗</a></div><h3>복사한 요청문</h3>'+hint('요청문과 디자인 편집본은 이 브라우저에 저장됩니다.')+ (rows(read('copies',[]),(s,i)=>'<details><summary>'+esc(s.slice(0,48))+'</summary><p>'+esc(s)+'</p>'+button('copy:'+i,'복사')+'</details>')||hint('강의에서 요청문을 복사하면 여기에 모입니다.'))
 }
 function draw(){
  if(!panel?.open)return
  const closed=!admin&&(!loaded||!session.started19)
  panel.querySelector('[data-action=close]').hidden=closed

  panel.querySelector('.dBody').innerHTML=({home:admin?dashboard:home,gallery,publish,work:detail,vault})[view]()
  tick();focus19.totals()
 }
 function tick(){
  const secs=Math.max(0,Math.ceil(((session.until||0)-Date.now())/1000))
  for(const el of document.querySelectorAll('.clock19'))el.textContent=session.until?(secs?Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'):'실습 종료'):''
 }
 function control(data){return F.setDoc(settings,data,{merge:true})}
 async function action(cmd){
  const [key,id]=cmd.split(':')
  if(key==='start19'&&admin){
   const batch=F.writeBatch(db)
   batch.update(roomRef,{n:0,free:false,rev:F.increment(1)})
   batch.set(settings,{started19:true},{merge:true})
   await batch.commit()
   panel.close()
  }
  else if(key==='close'&&(admin||session.started19))panel.close()
  else if(key==='go')move(+id)
  else if(key==='design'){if(!labRef()?.cartData)return toast('디자인 실습을 불러오고 있습니다.');panel.close();exportDesign()}
  else if(key==='copy')copyCode(read('copies',[])[id])
  else if(key==='solve')await sync({resolve:id})
  else if(key==='free'||key==='follow'){panel.close();await sendStage(n,key==='free')}
  else if(key==='stop')await control({until:0})
  else if(key==='freeze'){
   if(confirm(session.frozen?'작품과 댓글 수정을 다시 열까요?':'작품과 의견을 마감하고 현재 내용을 제출본으로 보관할까요?'))await control({frozen:!session.frozen})
  }else if(key==='list')kitDownload('1219-제출.json',new Blob([JSON.stringify({privateLinks:people.filter(x=>x.replies[36]).map(x=>({name:label(x),url:x.replies[36]})),gallery:works.map(({name,title,url,before,note,id})=>({name,title,url,before,note,feedback:feedback.filter(f=>f.owner===id).map(f=>f.text)}))},null,2)],{type:'application/json'}))
  else open(key,id)
 }
 async function picture(file){
  if(!file?.size)return ''
  if(file.size>8000000||!/^image\/(png|jpeg|webp)$/.test(file.type))throw Error('PNG, JPEG, WebP 형식의 8MB 이하 이미지를 선택하세요.')
  const im=await createImageBitmap(file),c=document.createElement('canvas'),scale=Math.min(1,960/Math.max(im.width,im.height))
  c.width=Math.max(1,im.width*scale);c.height=Math.max(1,im.height*scale)
  const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);im.close()
  for(const q of [.85,.65,.42,.24]){const src=c.toDataURL('image/jpeg',q);if(src.length<=165000)return src}
  throw Error('첨부할 화면의 크기를 줄여 주세요.')
 }
 async function submit(form){
  const data=new FormData(form),field=k=>String(data.get(k)||'').trim()
  if(form.id==='time19')return control({until:Date.now()+60000*Number(field('minutes'))})
  const owner=selected,post=form.id==='post19',x=mine()
  if(!field(post?'title':'text'))throw Error('내용을 입력해 주세요.')
  const image=await picture(data.get('image'))
  const common={time:F.serverTimestamp(),name:me.name}
  if(post){
   const url=new URL(field('url')).href
   if(!/^https?:\/\//.test(url)||url.length>500)throw Error('웹사이트 주소를 확인하세요.')
   await F.setDoc(F.doc(base,'works',uid),{...common,url,title:field('title'),note:field('note'),cover:image||x?.cover||'',before:x?.before||x?.url||'',original:x?.original||x?.cover||''})
  }else await F.addDoc(F.collection(base,'feedback'),{...common,uid,owner,text:field('text'),image})
  if(form.isConnected)open('work',post?uid:owner)
 }
 function mount(){
  if(code!=='1219'||practice||trial||localReview)return
  window.studio19=studio19
  base=F.doc(roomRef,'runs',activeRoom.run);settings=F.doc(base,'desk','session')
  $('stage').insertAdjacentHTML('beforebegin','<div id="dBar">'+(screenMode?'':button('home',admin?'진행 현황':'나의 연수')+button('prep','실습 준비')+button('gallery','작품 전시'))+'<span id="dLocation"></span><b role="timer" class="clock19"></b></div>')
  panel=document.createElement('dialog');panel.id='desk19'
  panel.innerHTML='<header><b>UX/UI 디자인 연수</b><b class="clock19"></b>'+button('close','닫기 ×')+'</header><div class="dBody"></div>'
  document.body.append(panel)
  panel.oncancel=e=>{if(!admin&&!session.started19)e.preventDefault()}
  panel.onkeydown=e=>e.stopPropagation()
  const error=e=>{issue(e);toast('저장 상태와 연결을 확인해 주세요.')}
  panel.onclick=$('dBar').onclick=e=>{
   const b=e.target.closest('[data-action]')
   if(b)action(b.dataset.action).catch(error)
  }
  panel.onsubmit=async e=>{
   e.preventDefault();const form=e.target,b=form.querySelector('button');b.disabled=true
   try{await submit(form)}catch(err){alert(err.code?'저장할 수 없습니다. 마감 여부와 연결을 확인하세요.':err.message)}finally{b.disabled=false}
  }
  const interval=setInterval(tick,1000)
  off.push(()=>{clearInterval(interval);panel.remove();ready=false;loaded=false;session={}})
  off.push(F.onSnapshot(settings,s=>{
   const old=session.frozen,was=session.started19,initial=!loaded
   session=s.data()||{};loaded=true;tick();lockForm()
   if(!screenMode&&!admin){
    if(initial&&session.started19&&new URLSearchParams(location.search).has('gallery'))open('gallery')
    else if(!initial&&!was&&session.started19&&prep19.waiting())join()
   }
   prep19.refresh()
   if(admin&&view==='home')draw()
   if(old!==session.frozen&&['gallery','publish','work'].includes(view)){if(session.frozen&&view==='publish')view='gallery';draw()}
  },error))
  if(screenMode)return
  for(const key of ['works','feedback'])off.push(F.onSnapshot(F.collection(base,key),s=>{
   const list=s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>a.time?.toMillis()-b.time?.toMillis())
   if(key==='works')works=list.reverse();else feedback=list
   if(view==='work'&&panel.open&&$('comments19')&&key==='feedback')$('comments19').innerHTML=comments()
   else if(view==='gallery'||view==='work'&&key==='works')draw()
  },error))

 }
 function join(){
  if(!session.started19||admin||screenMode)return
  n=st.free?0:st.n
  scene()
 }
 function lockForm(){
  const f=$('private19')
  if(!f)return
  f.querySelector('input').disabled=f.querySelector('button').disabled=!!session.frozen
  f.querySelector('small').textContent=session.frozen?'제출 마감':me.replies[36]?'제출 완료':''
 }
 function sceneChanged(){
  lockForm()
  if(!$('dBar'))return
  $('dLocation').innerHTML=!admin&&!screenMode&&st.free&&n!==st.n?button('go:'+st.n,'강사 위치로 · '+displayNumber(st.n)):esc(chapters.find(([a,b])=>a<=teachingOrder.indexOf(n)&&teachingOrder.indexOf(n)<b)[2])
  if(!admin&&!screenMode&&ready&&!panel.open)remember('resume',n)
  ready=true
  if(view==='home')draw()
 }
 function record(text){
  if(!panel||admin||typeof text!=='string'||!text||text.length<12||/^https?:\/\/\S+$/.test(text))return
  remember('copies',JSON.stringify([text,...read('copies',[]).filter(x=>x!==text)].slice(0,30)))
 }
 function compare(j){
  const x=mine()
  const example=(after)=>'<div class="sample19 '+(after?'after19':'')+'">'+(after?'<b>학교 자료 검색</b><span>학운위 심의　　검색 →</span><small>가이드북 · 원문 열기 ↗</small>':'<small>자료 | 안내 | 원문 | 기타</small><b>업무 포털</b><small>전체 메뉴　검색　상세 보기</small>')+'</div>'
  const real=x?.original&&x.cover&&x.original!==x.cover
  j.insertAdjacentHTML('afterbegin','<div class="compare19"><div>'+(real?photo(x.original,'수정 전'):example(false))+'</div><div>'+(real?photo(x.cover,'수정 후'):example(true))+'</div></div><label class="split19">수정 전<input aria-label="전후 화면 비교" type="range" min="0" max="100" value="50">수정 후</label>'+hint(real?'내 작품의 첫 화면과 최종 화면입니다.':'검색 화면 예시입니다. 작품에 서로 다른 캡처 두 장을 차례로 게시하면 여기에 표시됩니다.'))
  j.querySelector('.split19 input').oninput=e=>j.querySelector('.compare19').style.setProperty('--split',e.target.value+'%')
 }
 function preview(box,md){
  const items=labRef().cartData().items
  const has=id=>items.some(([k])=>k===id)
  const values=read('style19',{color:'#252525',font:'고딕',radius:14,shadow:'약하게',speed:'부드럽게'})
  const fields=[['color','강조색',['#252525','#363636','#494949','#606060']],['font','글꼴',['고딕','명조']],['radius','모서리',[0,8,14,24]],['shadow','그림자',['없음','약하게','깊게']],['speed','동작',['즉시','부드럽게','천천히']]]
  $('resultMD').insertAdjacentHTML('beforebegin','<div class="visual19"><div class="demo19"><strong>학교 자료 검색</strong><form><input aria-label="미리보기 검색" value="심의"><button>검색</button></form><div class="result19"></div></div><div class="controls19">'+rows(fields,([k,t,options])=>'<label>'+t+'<select data-field="'+k+'">'+rows(options,(v,i)=>'<option value="'+v+'" '+(v==values[k]?'selected':'')+'>'+(k==='color'?['먹색','차콜','흑연','회색'][i]:v+(k==='radius'?'px':''))+'</option>')+'</select></label>')+'</div></div><small>체험에서 담은 규칙 '+items.length+'개 · 위 설정은 예시 화면과 지침에 함께 반영됩니다.</small>')
  const sample=box.querySelector('.demo19')
  const marker='\n\n## 화면 스타일 (1219)\n'
  function render(){
   const speed={'즉시':0,'부드럽게':220,'천천히':450}[values.speed]
   sample.style.cssText='--color:'+values.color+';--corner:'+Number(values.radius)+'px;--speed:'+speed+'ms;--font:'+(values.font==='명조'?'serif':'sans-serif')+';--depth:'+({'없음':0,'약하게':7,'깊게':18}[values.shadow])+'px'
   const input=sample.querySelector('input'),result=sample.querySelector('.result19')
   input.placeholder='예) 심의'
   input.setAttribute('type',has(23)?'search':'text')
   sample.querySelector('strong').textContent=has(0)?'가이드북에서 바로 찾기':'학교 자료 검색'
   sample.querySelector('form button').style.minHeight=has(15)?'46px':''
   result.style.fontWeight=has(1)?'750':'500'
   result.style.borderColor=has(3)?'#222':''
   const search=()=>{
    const word=has(13)?input.value.replace(/\s/g,''):input.value.trim()
    const match=word&&'학교운영위원회 심의'.replace(/ /g,has(13)?'':' ').includes(word)
    const title='학교운영위원회 심의'
    const source='<a href="'+guidePDF+'" target="_blank" rel="noopener" style="color:inherit">가이드북 원문 열기 ↗</a>'
    result.innerHTML=match?((has(26)||has(5))?'<details><summary>'+title+'</summary>'+source+'</details>':title+'<br>'+source):(has(11)?'검색어를 확인하세요. ‘심의’로 검색해 보세요.':'다른 검색어로 찾아보세요.')
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)result.animate([{opacity:.2,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:speed,easing:'ease-out'})
   }
   input.oninput=has(8)?search:null
   sample.querySelector('form').onsubmit=e=>{e.preventDefault();search()};search()
   return marker+fields.map(([k,t])=>'- '+t+' · '+values[k]+(k==='radius'?'px':k==='speed'?' ('+speed+'ms, ease-out)':'')).join('\n')+'\n'
  }
  const field=$('resultMD')
  box.querySelector('.controls19').onchange=e=>{
   values[e.target.dataset.field]=e.target.value;remember('style19',JSON.stringify(values))
   field.value=field.value.replace(/\n\n## 화면 스타일 \(1219\)\n(?:- .*\n){5}/,'')+render()
   field.dispatchEvent(new Event('input'))
  }
  return md+render()
 }
 return {mount,join,started:()=>!!session.started19,start:()=>action("start19"),lockForm,locked:()=>!!session.frozen,compare,preview,open,record,sceneChanged,roster(list){people=list;if(view==='home'&&panel?.open&&document.activeElement?.tagName!=='INPUT')draw()}}
})()
