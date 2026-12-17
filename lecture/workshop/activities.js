function activity(n){
 const stage=by('canvas'),tools=by('tools'),code=lessons[n][2]
 const status=el('output','feedback')
 function edit(labels,styles){
  let sheet
  mount(code,stage,d=>{
   sheet=inject(d,styles[0])
   choices(labels,i=>sheet.textContent=styles[i])
   tools.hidden=false
  })
 }
 switch(n){
 case 0:{
  const start=action('5초 시작',()=>{
   start.disabled=true
   showcase.inert=true
   const answer=showcase.contentDocument.querySelector('.u265-op[aria-selected="true"]')?.textContent.includes('제주')?'모레':'내일'
   const bar=el('div','countdown');stage.append(bar)
   if(!reduced.matches)bar.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],5000)
   let left=5
   function tick(){
    if(!stage.isConnected)return
    start.textContent=left+'초'
    if(left--){timer=setTimeout(tick,1000);return}
    bar.remove();showcase.hidden=true
    const quiz=el('div','question')
    quiz.append(el('h2','','언제 도착하나요?'))
    const options=el('div','picks')
    for(const day of ['오늘','내일','모레'])action(day,()=>{
     status.textContent=(day===answer?'맞혔어요. ':'다시 살펴보세요. ')+'도착 예정일은 '+answer+'입니다.'
     quiz.remove();showcase.inert=showcase.hidden=false;start.disabled=false;start.textContent='다시 시작'
    },options)
    quiz.append(options);stage.append(quiz);options.firstChild.focus()
   }
   status.textContent='';tick()
  })
  start.disabled=true;tools.append(status)
  const showcase=mount(code,stage,d=>{start.disabled=false})
  break
 }
 case 1:
  pair(['A','B']).forEach((slot,i)=>mount(code,slot,d=>{
   inject(d,i?'.u461-fd>div:last-child b{font-size:25px;line-height:1}.u461-fd>div:nth-child(2) b{font-size:18px}.u461-fd>div:first-child b{font-weight:400}':'.u461-fd b{font-weight:450;font-size:11px}.u461-fd{padding-bottom:11px}')
   d.querySelector('.u461-stub').addEventListener('click',()=>status.textContent=(i?'B':'A')+' 선택　·　게이트 12, 탑승 09:40')
  },'탑승권 '+(i?'B':'A')))
  tools.append(status);status.textContent='좌석표 오른쪽을 누르거나 당겨 보세요.'
  break
 case 2:
  edit(['전체 요금제','100GB 이상'],['','.u217-r .u217-c1{display:none}.u217 .u217-r{grid-template-columns:1fr 66px 66px}'])
  break
 case 3:{
  const poster=el('div','poster')
  poster.innerHTML='<div class="posterArt"></div><small>LIVE IN SEOUL　 /　 06. 21</small><b>Afterglow</b><div>한강 야외 무대　·　오후 7시 30분</div>'
  stage.append(poster)
  const slider=el('input');slider.type='range';slider.max=90;slider.value=0;slider.setAttribute('aria-label','글자 뒤 어둡기')
  slider.oninput=()=>{poster.style.setProperty('--dim',slider.value/100);status.textContent='어둡기 '+slider.value+'%'}
  slider.oninput();tools.append(slider,status)
  let check
  action('단색 대비 확인',e=>{
   if(!check)check=mount('124',stage)
   poster.hidden=!poster.hidden;check.hidden=!poster.hidden;slider.hidden=status.hidden=poster.hidden
   e.currentTarget.textContent=poster.hidden?'포스터로 돌아가기':'단색 대비 확인'
  })
  break
 }
 case 4:{
  const panel=el('div','mini metrics')
  panel.innerHTML='<small>STUDIO　 /　 WEEK 24</small><h2>이번 주 디자인 작업</h2><div class="chart">'+[26,44,31,61,86,56,73,69,85,92,70,100].map(v=>'<i style="height:'+v+'%"></i>').join('')+'</div><div class="figs"></div>'
  const nums=panel.lastChild
  ;['새 요청','진행 중','검토 대기','완료'].forEach((s,i)=>{
   nums.append(el('span','',s));action([18,12,7,36][i],()=>status.textContent=i===2?'맞아요. 검토 대기는 7건입니다.':'선택한 수치는 '+s+' 건수입니다.',nums)
  })
  stage.append(panel);choices(['같은 간격','관련 항목끼리'],i=>{nums.classList.toggle('grouped',!!i);status.textContent=''})
  tools.append(status);break
 }
 case 6:{
  const misses=[0,0]
  pair(['A','B']).forEach((slot,i)=>mount('027',slot,d=>{
   inject(d,'.u027::before{content:"";position:absolute;inset:78px 0 5px;border-radius:20px;background:radial-gradient(circle at 67% 64%,#ffd493 0 10%,transparent 10.5%),linear-gradient(165deg,transparent 60%,#3c365c 60.2% 76%,#20203f 76.3%),linear-gradient(140deg,#575bca,#ff9875)}'+(i?'':'.u027:not(:has([aria-expanded=true])) .u027-field{right:270px;top:288px;background:#17172c;border-radius:30px}'))
   d.addEventListener('click',e=>{
    const hit=!!e.target.closest('.u027-go')
    if(!hit&&!d.querySelector('.u027-go[aria-expanded=true]'))misses[i]++
    slot.previousSibling.textContent=(i?'B':'A')+(hit?' · 검색 열림':'')+'　빗나감 '+misses[i]+'회'
   },true)
  },'검색 '+(i?'B':'A')))
  break
 }
 case 7:{
  const render=i=>{
   const panel=el('div','mini devices')
   panel.innerHTML='<small>ACCOUNT　/　보안</small><h2>로그인한 기기</h2>'
   ;['집 · MacBook','호텔 · iPad','사무실 · Windows','공항 · Chrome'].forEach((t,k)=>{
    const row=el('div','device')
    row.append(el('span','',t))
    const leave=action('로그아웃',()=>{row.remove();status.textContent=[1,3].includes(k)?t+' 종료':'다른 기기입니다. 초기화하고 다시 시도하세요.'},row)
    if(!i&&k%3===1)row.prepend(leave)
    panel.append(row)
   })
   stage.replaceChildren(panel);status.textContent=''
  }
  let mode
  choices(['위치 제각각','위치 통일'],i=>render(mode=i));action('초기화',()=>render(mode));tools.append(status);break
 }
 case 8:{
  pair(['A','B']).forEach((slot,i)=>{
   let count=0,waiting=false
   mount(code,slot,d=>{
    inject(d,`.u438{align-content:end;padding:0 0 22px;background:var(--ux-surface);border-radius:23px;box-shadow:0 13px 30px #0002}.u438:before{content:'Jeju　 /　Blue hour';font:italic 24px Georgia;display:flex;align-items:end;color:white;padding:16px;position:absolute;inset:12px 12px 99px;border-radius:14px;background:linear-gradient(transparent 40%,#14174066),center/cover url(land1.svg)}`)
    const button=d.querySelector('.u438-b')
    button.addEventListener('click',e=>{
     slot.previousSibling.textContent=(i?'B':'A')+'　·　'+(++count)+'회 누름'
     if(i)return
     e.stopImmediatePropagation()
     if(waiting)return
     waiting=true
     d.defaultView.setTimeout(()=>{button.querySelector('span').textContent='게시 완료';waiting=false},reduced.matches?400:1350)
    },true)
   },'게시 버튼 '+(i?'B':'A'))
  })
  action('다시 비교',()=>renderAgain());break
 }
 case 9:{
  const [a,b]=pair(['A · 진행 단계 없음','B · 단계별 대기 안내'])
  const play=()=>{
   a.replaceChildren();b.replaceChildren()
   mount(code,a,d=>{
    inject(d,`.u454:not(.is-done) .u454-l,.u454:not(.is-done) .u454-tr,.u454:not(.is-done) .u454-el{opacity:0}
     .u454:not(.is-done) .u454-c::after{content:'처리 중입니다…';position:absolute;inset:28px 0 48px;display:grid;place-items:center;font-size:13.5px;color:var(--ux-ink-3);pointer-events:none}
     .u454:not(.is-done) .u454-c::before{content:'';position:absolute;left:50%;top:44px;width:24px;height:24px;margin-left:-12px;border-radius:50%;border:2px solid var(--ux-line-2);border-top-color:var(--ux-accent);animation:u454-spin .85s linear infinite}
     .u454-re{display:none!important}`)
   },'대기 안내 없음')
   mount(code,b,d=>{
    inject(d,'.u454-re{display:none!important}')
   },'단계별 대기 안내')
  }
  action('↻ 함께 다시 실행',play);play();break
 }
 case 19:{
  mount(code,stage,d=>{
   const sw=d.querySelector('.u013-sw')
   const sky=el('div','sky')
   stage.prepend(sky)
   const paint=()=>sky.classList.toggle('night',sw.getAttribute('aria-checked')==='true')
   new MutationObserver(paint).observe(sw,{attributes:true,attributeFilter:['aria-checked']})
   paint()
  })
  break
 }
 case 10:{
  const [a,b]=pair(['A','B'])
  for(const slot of [a,b]){
   const product=el('div','product')
   product.innerHTML='<div><b>POSTER　 /　02</b><span>Bloom</span></div><strong>아트 프린트　·　₩18,000</strong>'
   slot.append(product)
  }
  action('관심 목록에 담기',e=>e.currentTarget.textContent='담았어요',a.firstChild)
  mount('hover',b.firstChild);break
 }
 case 15:{
  let errors=0,version=0
  const show=i=>{
   version=i;stage.replaceChildren();errors=0;status.textContent='B3 · B4 선택'
   mount('106',stage,d=>{
    inject(d,i?'.u106 .seats{gap:9px}.u106 .seat{min-height:42px}':'.u106 .seats{width:178px;margin:auto;gap:2px}.u106 .seat{min-height:21px;font-size:10px}')
    d.querySelector('.seats').addEventListener('click',e=>{
     const s=e.target.closest('.seat')
     if(!s||!['B3','B4'].includes(s.dataset.seat))errors++
     const ok=d.querySelectorAll('.seat[aria-pressed=true]').length===2&&['B3','B4'].every(k=>d.querySelector('[data-seat="'+k+'"]').getAttribute('aria-pressed')==='true')
     status.textContent=(ok?'선택 완료　':'')+'빗나감 '+errors+'회'
    })
   })
  }
  choices(['좁게','넓게'],show);action('다시',()=>show(version));tools.append(status);break
 }
 case 25:dashboard(stage);break
 case 33:mount('status',stage);break
 case 39:
  mount(code,stage,d=>{
   const style=inject(d,'')
   choices(['약한 표시','선명한 표시'],i=>{
    style.textContent='.u076 button:focus-visible{outline:'+(i?'3px solid #1e9dff':'1px solid #8887')+'!important;outline-offset:3px}'
   })
   action('도구로 이동',()=>d.querySelector('button').focus())
   tools.hidden=false
  })
  break
 case 46:travel(stage);break
 default:return false
 }
 return true
}
function dashboard(stage){
 const box=el('div','desk')
 box.innerHTML='<nav><b>◆　Forma</b></nav><div role="separator" tabindex="0" aria-label="사이드바 너비" aria-orientation="vertical"></div><section><small>WORKSPACE　/　MAY</small><h2></h2><div></div></section>'
 const [side,handle,body]=box.children
 const pages=[['작업','포스터 시안','브랜드 색상','메인 이미지'],['일정','10:00　디자인 리뷰','14:00　인터뷰','16:00　촬영'],['파일','Archive.zip','Palette.fig','Cover.png']]
 pages.forEach(([title,...items],i)=>action(title,e=>{
  for(const b of side.querySelectorAll('button'))b.setAttribute('aria-pressed',e.currentTarget===b)
  body.children[1].textContent=title;body.lastChild.replaceChildren(...items.map(t=>el('div','deskItem',t)))
 },side))
 side.querySelector('button').click()
 const size=w=>{const v=Math.min(box.clientWidth*.55,Math.max(78,w));box.style.setProperty('--side',v+'px');handle.setAttribute('aria-valuenow',Math.round(v))}
 handle.onpointerdown=e=>handle.setPointerCapture(e.pointerId)
 handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId))size(e.clientX-box.getBoundingClientRect().left)}
 handle.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();size(side.offsetWidth+(e.key==='ArrowLeft'?-15:15))}}
 stage.append(box)
}
