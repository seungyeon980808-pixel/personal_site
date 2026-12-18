function travel(stage){
 const view=el('div','reel')
 view.tabIndex=0;view.setAttribute('aria-label','여행 일러스트 · 좌우 방향키로 이동')
 const label=el('output','feedback')
 const names=['새벽의 호수','귤밭의 저녁','협재 바다','성산 일출봉','동백 숲길']
 const slides=names.map((name,i)=>{
  const item=el('div','slide frame'+i)
  item.innerHTML='<i></i><small>JEJU　 /　0'+(i+1)+'</small><b>'+name+'</b>'
  view.append(item);return item
 })
 stage.append(view)
 let index=0,drag
 function track(){
  const x=view.scrollLeft,w=slides[1].offsetLeft-slides[0].offsetLeft
  index=Math.min(4,Math.max(0,Math.round(x/w)))
  label.textContent=(index+1)+' / 5　'+names[index]
  if(!reduced.matches)slides.forEach((s,i)=>s.firstChild.style.transform='translateX('+Math.max(-44,Math.min(44,(x-i*w)*.22))+'px)')
 }
 function jump(i){view.scrollTo({left:Math.max(0,Math.min(4,i))*(slides[1].offsetLeft-slides[0].offsetLeft),behavior:reduced.matches?'instant':'smooth'})}
 view.onscroll=track;track()
 view.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();jump(index+(e.key==='ArrowLeft'?-1:1))}}
 view.onpointerdown=e=>{if(e.pointerType!=='mouse')return;view.setPointerCapture(e.pointerId);drag=[e.clientX,view.scrollLeft];view.style.scrollSnapType='none'}
 view.onpointermove=e=>{if(drag)view.scrollLeft=drag[1]+drag[0]-e.clientX}
 view.onpointerup=view.onpointercancel=e=>{if(!drag)return;track();drag=null;view.style.scrollSnapType='';jump(index)}
 action('← 이전',()=>jump(index-1));by('tools').append(label);action('다음 →',()=>jump(index+1))
}
function ticket(){
 const t=el('div','ticket')
 t.innerHTML='<div class="ticketFace"><small>SEOUL　/　LIVE　　26</small><b>After<br>Glow</b><span>JUN 21　·　19:30</span></div><div class="stub"><div><small>FLOOR</small><b>A 12</b></div><i></i></div>'
 return t
}
function motionDemo(n){
 const stage=by('canvas'), code=lessons[n]?.[2],tools=by('tools')
 if(n===54){mount(code,stage);return}
 if(n===48){
  const panels=pair(['A　·　일정한 속도 (linear)','B　·　ease-out'])
  const curves=['ease-out','ease-in','ease-in-out']
  let slow=false,choice=0
  const triggers=[]
  panels.forEach((p,i)=>{
   const box=el('div','popStage')
   box.innerHTML='<div class="popBg"><small>우리 학교 AI 가이드북</small><b>학운위 심의 안내</b></div>'
   const openBtn=action(i?'B 팝업 열기':'A 팝업 열기',()=>openOne(i),box)
   openBtn.className='popTrigger'
   const pop=el('div','popModal')
   pop.hidden=true
   pop.innerHTML='<small>28쪽 원문 요약</small><strong>학교운영위원회 심의 대상</strong><p>외부 에듀테크를 수업에 도입할 때는 심의를 거쳐야 합니다.</p>'
   const closeBtn=action('닫기',()=>{pop.hidden=true},pop)
   closeBtn.className='popClose'
   box.append(pop);p.append(box)
   triggers.push({pop,i})
  })
  function openOne(i){
   const {pop}=triggers[i]
   pop.hidden=false
   pop.getAnimations().forEach(a=>a.cancel())
   if(reduced.matches)return
   const ms=(slow?3:1)*460
   pop.animate([{opacity:0,transform:'translateY(42px) scale(.9)'},{opacity:1,transform:'none'}],{duration:ms,easing:i?curves[choice]:'linear'})
  }
  const openBoth=()=>{openOne(0);openOne(1)}
  choices(['빠르게 출발 (ease-out)','천천히 출발 (ease-in)','양끝 부드럽게 (ease-in-out)'],0,j=>{
   choice=j
   panels[1].previousSibling.textContent='B　·　'+curves[j]
   rememberRule('팝업과 카드는 460ms 동안 '+curves[j]+' 곡선으로 자연스럽게 열어 줘.')
   openBoth()
  })
  const sim=action('▶ 양쪽 동시에 열기',openBoth)
  sim.className='demoPrimary'
  if(!reduced.matches)action('느리게 (3배)',e=>{slow=!slow;e.currentTarget.setAttribute('aria-pressed',slow);openBoth()})
  return
 }
 if(n===49){
  const grid=el('div','durGrid')
  const specs=[
   [100,'100ms','너무 급함','순간적으로 깜빡여 변화를 놓치기 쉽습니다.'],
   [300,'300ms','자연스러움 · 추천','눌렀다는 확신과 리듬이 가장 편안합니다.'],
   [1000,'1000ms','답답하고 느림','기다림이 길어 앱이 버벅이는 느낌을 줍니다.']
  ]
  const runners=[]
  specs.forEach(([ms,tag,verdict,desc],idx)=>{
   const col=el('div','durCol'+(idx===1?' best':''))
   col.innerHTML=`<div class="durHead"><b>${tag}</b><span>${verdict}</span></div>
    <div class="durCard"><div class="durAmt"><span>Daily 보틀 500</span><b>₩32,000</b></div>
    <div class="durDone" hidden><i class="durCheck">✓</i><strong>결제 완료</strong><small>${ms}ms 전환</small></div></div>
    <p class="durDesc">${desc}</p>`
   const done=col.querySelector('.durDone')
   const payBtn=action('결제하기',()=>run(),col.querySelector('.durCard'))
   payBtn.className='durBtn'
   function run(){
    done.hidden=false
    done.getAnimations().forEach(a=>a.cancel())
    if(!reduced.matches)done.animate([{opacity:0,transform:'translateY(16px) scale(.94)'},{opacity:1,transform:'none'}],{duration:ms,easing:'cubic-bezier(.22,1,.36,1)'})
    grid.querySelectorAll('.durCol').forEach((c,k)=>c.classList.toggle('picked',k===idx))
    rememberRule('완료 알림과 상태 전환 지속 시간은 '+ms+'ms('+verdict+')로 맞춰 줘.')
   }
   runners.push(run)
   grid.append(col)
  })
  stage.append(grid)
  const allBtn=action('▶ 3가지 동시에 결제 비교',()=>runners.forEach(fn=>fn()))
  allBtn.className='demoPrimary'
  rememberRule('완료 알림과 상태 전환 지속 시간은 300ms(자연스러움)로 맞춰 줘.')
  return
 }
 if(n===51){
  const presets=[
   ['통통 · 경쾌한 탄성',360,12,'강성 360 · 감쇠 12 — 알림이 통통 튀며 주목을 끕니다.'],
   ['부드럽게 · 추천',240,22,'강성 240 · 감쇠 22 — 흔들림 없이 자연스럽게 안착합니다.'],
   ['단단하게 · 즉시 멈춤',320,38,'강성 320 · 감쇠 38 — 튀지 않고 묵직하게 멈춥니다.']
  ]
  let cur=1,raf=0,y=0,v=0,dragging=false,startY=0
  const wrap=el('div','springStage')
  wrap.innerHTML='<div class="spHint">알림 카드를 아래로 당겼다 놓거나, 위 버튼을 눌러 보세요</div>'
  const card=el('div','spCard')
  card.innerHTML='<span class="spDot"></span><div><b>새 공문 도착 · 학운위 심의 안내</b><small>지금 막 도착 · 클릭해서 원문 확인</small></div><span class="spBadge">NEW</span>'
  const note=el('div','spNote')
  wrap.append(card,note);stage.append(wrap)
  function animateToZero(){
   cancelAnimationFrame(raf)
   const [,k,d]=presets[cur]
   const step=()=>{
    const dt=1/60,a=-k*y-d*v
    v+=a*dt;y+=v*dt
    card.style.transform=`translateY(${y.toFixed(1)}px) scale(${(1+Math.min(.06,Math.abs(v)/4200)).toFixed(3)})`
    if(Math.abs(y)>.25||Math.abs(v)>.25)raf=requestAnimationFrame(step)
    else{y=0;v=0;card.style.transform='none'}
   }
   if(reduced.matches){y=0;v=0;card.style.transform='none';return}
   raf=requestAnimationFrame(step)
  }
  const drop=()=>{y=-96;v=140;animateToZero()}
  card.onpointerdown=e=>{dragging=true;startY=e.clientY-y;cancelAnimationFrame(raf);card.setPointerCapture(e.pointerId)}
  card.onpointermove=e=>{if(!dragging)return;y=Math.max(-90,Math.min(110,e.clientY-startY));card.style.transform=`translateY(${y.toFixed(1)}px)`}
  card.onpointerup=card.onpointercancel=()=>{if(!dragging)return;dragging=false;v=0;animateToZero()}
  choices(presets.map(p=>p[0]),1,i=>{
   cur=i
   note.textContent=presets[i][3]
   rememberRule('알림 카드가 등장할 때 스프링 물리(강성 '+presets[i][1]+', 감쇠 '+presets[i][2]+' — '+presets[i][0]+')를 적용해 줘.')
   drop()
  })
  const btn=action('▶ 알림 다시 띄우기',drop)
  btn.className='demoPrimary'
  return
 }
 if(n===52){
  const wrap=el('div','shadowDual')
  const makePanel=(title,badge)=>`<div class="shPanel">
   <div class="shTop"><b>${title}</b><span>${badge}</span></div>
   <div class="shBody"><strong>학운위 심의 체크리스트</strong><p>외부 에듀테크 도입 전 필수 확인 항목 3가지</p></div>
   <div class="shFoot"><span>28쪽 원문</span><b>열기 ↗</b></div>
  </div>`
  wrap.innerHTML=`<div class="shCol"><small>A · 그림자 없음 (바닥에 붙은 평면)</small>${makePanel('평면 카드','0px')}</div>
   <div class="shCol"><small>B · 다층 그림자 적용 (떠 있는 패널)</small>${makePanel('떠 있는 카드','12px')}</div>`
  stage.append(wrap)
  const rightPanel=wrap.querySelectorAll('.shPanel')[1]
  const rightBadge=rightPanel.querySelector('.shTop span')
  const apply=px=>{
   const y1=Math.max(1,Math.round(px*.25)),b1=Math.max(2,Math.round(px*.45))
   const y2=Math.round(px*1.1),b2=Math.round(px*2.4)
   const shadow=px===0?'none':`0 ${y1}px ${b1}px rgba(15,23,42,.10), 0 ${y2}px ${b2}px -4px rgba(15,23,42,.18)`
   rightPanel.style.boxShadow=shadow
   rightPanel.style.transform=`translateY(${-Math.round(px*.22)}px)`
   rightBadge.textContent=px+'px'
   rememberRule('떠 있는 패널에는 가까운 그림자와 넓게 퍼지는 그림자를 겹쳐 적용해 줘. box-shadow: '+shadow)
  }
  const slider=el('input')
  slider.type='range';slider.min=0;slider.max=28;slider.value=12;slider.setAttribute('aria-label','그림자 높이')
  const pick=choices(['낮음 4px','보통 12px · 추천','높음 24px'],1,i=>{const v=[4,12,24][i];slider.value=v;apply(v)})
  slider.oninput=()=>apply(Number(slider.value))
  tools.append(slider)
  return
 }
 if(n===50){
  const panels=pair(['A　·　100%','B　·　105%'])
  const cards=panels.map(p=>{const c=ticket();p.append(c);return c})
  let slow=false,choice=0
  const peaks=[1.05,1.1,1.2]
  function play(){
   const ms=(slow?3:1)*420
   cards.forEach((c,i)=>{
    c.getAnimations().forEach(a=>a.cancel())
    let peak=i?peaks[choice]:1
    if(reduced.matches)return
    const frames=[{transform:'scale(.85)',opacity:.25,easing:'ease-out'},{transform:'scale('+peak+')',opacity:1,offset:.66,easing:'ease-in-out'},{transform:'scale(1)'}]
    c.animate(frames,{duration:ms,easing:'linear'})
   })
  }
  choices(['105%','110%','120%'],0,j=>{
   choice=j
   panels[1].previousSibling.textContent='B　·　'+Math.round(peaks[j]*100)+'%'
   rememberRule('공연 티켓만 85%에서 '+Math.round(peaks[j]*100)+'%까지 확대했다가 100%로 안착시켜 줘. 전체 시간은 420ms로 해 줘.')
   play()
  })
  if(reduced.matches)tools.append(el('small','','동작 줄이기 설정이 켜져 있습니다.'))
  else{
   action('느리게',e=>{slow=!slow;e.currentTarget.setAttribute('aria-pressed',slow);play()})
   action('↻ 다시 재생',play)
  }
  let alternate=rule
  function choose(i){
   panels.forEach((p,j)=>p.previousSibling.setAttribute('aria-pressed',i===j))
   rememberRule(i?alternate:'티켓을 85%에서 100%까지만 키우고 그 자리에서 멈춰 줘.')
  }
  panels.forEach((p,i)=>{
   const label=p.previousSibling
   const b=action(label.textContent,()=>choose(i),p.parentNode)
   b.className='cap';label.replaceWith(b)
   p.onclick=()=>{choose(i);play()}
  })
  tools.querySelector('.picks').addEventListener('click',()=>{alternate=rule;choose(1)})
  choose(1)
  return
 }
 mount(code,stage,d=>{
  if(n===49){
   const r=d.querySelector('.u081')
   const sheet=inject(d,'')
   choices(['100ms','300ms','1000ms'],1,i=>{
    const ms=[100,300,1000][i]
    r.dataset.duration=ms
    sheet.textContent='@media(prefers-reduced-motion:no-preference){.u081 .u081-ck path,.u081 .u081-rec{transition-duration:'+ms+'ms!important}}'
    rememberRule('결제 완료 체크와 영수증이 나타나는 시간은 '+ms+'ms로 맞추고 대기 시간과 구분해 줘.')
    if(r.classList.contains('is-rec'))r.querySelector('.u081-rec button').click()
   })
  }else if(n===53){
   const art=d.querySelector('.u474-art svg').cloneNode(true)
   for(const node of art.querySelectorAll('[id]')){
    const key=node.id
    for(const a of art.querySelectorAll('*'))for(const attr of a.getAttributeNames()){
     const value=a.getAttribute(attr)
     if(value.includes('#'+key+')'))a.setAttribute(attr,value.replace('#'+key+')','#bg-'+key+')'))
    }
    node.id='bg-'+key
   }
   art.classList.add('coverArt');d.querySelector('.u474').prepend(art)
   const sheet=inject(d,'')
   choices(['흐림 없음','12px','24px'],1,i=>{
    const v=i*12
    sheet.textContent='.coverArt{position:absolute;width:100%;height:100%;inset:0;z-index:-2;border-radius:26px;overflow:hidden}.u474-gl{display:none}.u474 .u474-c{backdrop-filter:blur('+v+'px);-webkit-backdrop-filter:blur('+v+'px)}'
    rememberRule('플레이어 뒤 배경에만 '+v+'px 흐림을 적용하고 글자와 버튼은 선명하게 유지해 줘.')
   })
  }else if(n===55){
   const sheet=inject(d,'')
   choices(['동시에','60ms 간격','140ms 간격'],1,i=>{
    const time=[0,60,140][i]
    sheet.textContent=['.u216-nav','.u216-bd','.u216-w>span','.u216-p','.u216-ct','.u216-sc'].map((sel,j)=>'.u216 '+sel+'{transition-delay:'+time*j+'ms!important}').join('')
    d.querySelector('.u216-re').click()
    rememberRule('첫 화면의 제목, 설명, 버튼을 '+(time?time+'ms 간격으로 차례로':'동시에')+' 보여 줘.')
   })
  }
  tools.hidden=false
 })
}
function mixEffects(){
 const flags=['버튼 반응','호버','부드러운 전환','오버슈트','배경 블러','그림자','화면 전환','순차 등장']
 const settings=state.settings[60]?.length===8?state.settings[60]:flags.map(()=>true)
 const sides=pair(['A　·　효과 없음','B　·　내 설정'])
 let openers=[],closers=[]
 function build(){
  openers=[];closers=[]
  sides.forEach((s,i)=>{
   const [press,hover,ease,over,blur,shadow,move,delay]=i?settings:[]
   s.innerHTML='<div class="venue"><small>SEOUL　 /　 LIVE</small><b>AfterGlow</b>한강 야외 무대<br>6월 21일 오후 7시 30분</div>'
   const card=ticket()
   let layer=null
   const hide=()=>{if(layer){layer.remove();layer=null}}
   const show=()=>{
    hide()
    layer=el('div','ticketLayer')
    if(blur)layer.style.backdropFilter=layer.style.webkitBackdropFilter='blur(12px)'
    card.style.boxShadow=shadow?'0 12px 32px #130a2990':'none'
    layer.append(card);s.append(layer)
    const close=action('닫기',()=>{hide();open.focus()},layer)
    ;[open,close].forEach(b=>{b.classList.toggle('press',!!press);b.classList.toggle('shine',!!hover)})
    if(!reduced.matches){
     if(over||move||ease)card.animate([{opacity:.3,transform:move?'translateY(65px)':'scale(.9)'},{opacity:1,transform:over?'scale(1.07)':'none',offset:.78},{transform:'none'}],{duration:430,easing:ease?'ease-out':'linear'})
     if(delay)close.animate({opacity:[0,1]},{delay:320,fill:'backwards',duration:200})
    }
   }
   const open=action('티켓 열기',show,s.firstChild)
   openers.push(show);closers.push(hide)
  })
  state.settings[60]=settings;persist()
  rememberRule('티켓 화면에 '+flags.map((l,i)=>l+' '+(settings[i]?'켜기':'끄기')).join(', ')+'. 개별 설정을 우선해 줘.')
 }
 const demoBtn=action('▶ 양쪽 동시에 티켓 열기',()=>{
  const anyOpen=sides.some(s=>s.querySelector('.ticketLayer'))
  if(anyOpen){closers.forEach(fn=>fn());demoBtn.textContent='▶ 양쪽 동시에 티켓 열기'}
  else{openers.forEach(fn=>fn());demoBtn.textContent='× 양쪽 동시에 닫기'}
 })
 demoBtn.className='demoPrimary'
 flags.forEach((t,i)=>{
  const label=el('label'),check=el('input')
  check.type='checkbox';check.checked=settings[i]
  check.onchange=()=>{settings[i]=check.checked;build();openers.forEach(fn=>fn());demoBtn.textContent='× 양쪽 동시에 닫기'}
  label.append(check,t);by('tools').append(label)
 })
 build()
}
function radiusSpacingDemo(){
 const stage=by('canvas'),tools=by('tools')
 const wrap=el('div','rsGrid')
 wrap.innerHTML=`<div class="rsCol bad"><small>A · 불균형한 곡률 · 좁은 간격</small>
  <div class="rsOuter"><div class="rsInner"><b>학운위 심의 안내</b><span>곡률이 어긋나고 글자가 답답합니다.</span><button type="button">원문 열기</button></div></div>
 </div>
 <div class="rsCol good"><small>B · 동심원 곡률 · 8px 간격 체계</small>
  <div class="rsOuter" id="rsOuter"><div class="rsInner" id="rsInner"><b>학운위 심의 안내</b><span id="rsMeta">바깥 20px · 패딩 12px → 안쪽 8px</span><button type="button" id="rsBtn">원문 열기</button></div></div>
 </div>`
 stage.append(wrap)
 const outer=wrap.querySelector('#rsOuter'),inner=wrap.querySelector('#rsInner'),meta=wrap.querySelector('#rsMeta'),btn=wrap.querySelector('#rsBtn')
 let rOut=20,pad=12
 const sync=()=>{
  const rIn=Math.max(4,rOut-pad)
  outer.style.borderRadius=rOut+'px'
  outer.style.padding=pad+'px'
  inner.style.borderRadius=rIn+'px'
  inner.style.padding=Math.max(12,pad+4)+'px'
  inner.style.gap=Math.max(8,Math.round(pad*.75))+'px'
  btn.style.borderRadius=Math.max(6,rIn-2)+'px'
  meta.textContent=`바깥 ${rOut}px − 패딩 ${pad}px = 안쪽 ${rIn}px`
  rememberRule(`바깥 카드 곡률은 ${rOut}px, 패딩은 ${pad}px, 안쪽 요소 곡률은 동심원 공식에 맞춰 ${rIn}px로 통일하고 8px 배수 간격을 지켜 줘.`)
 }
 const rRange=el('input');rRange.type='range';rRange.min=4;rRange.max=32;rRange.value=20;rRange.setAttribute('aria-label','바깥 곡률')
 const pRange=el('input');pRange.type='range';pRange.min=6;pRange.max=24;pRange.value=12;pRange.setAttribute('aria-label','안쪽 여백')
 rRange.oninput=()=>{rOut=+rRange.value;sync()}
 pRange.oninput=()=>{pad=+pRange.value;sync()}
 choices(['각진 도구 (8px)','모던 앱 (20px · 추천)','둥근 카드 (28px)'],1,i=>{
  const [r,p]=[[8,8],[20,12],[28,16]][i]
  rOut=r;pad=p;rRange.value=r;pRange.value=p;sync()
 })
 const rl=el('label','','곡률');rl.append(rRange)
 const pl=el('label','','여백');pl.append(pRange)
 tools.append(rl,pl)
}
function skillDemo(k){
 const scene=by('canvas'),tool=by('tools')
 const [name,prompt,repo]=skills[k]
 const url='https://github.com/'+repo
 const specs=[
  {
   when:'색상·글꼴·명도 대비 기준을 처음 잡을 때',
   offLabel:'스킬 끄기 · AI 기본값',
   onLabel:'UI UX Pro Max 켜기',
   render:(on)=>on
    ? `<div class="skLive on promax">
       <div class="skTokBar"><span class="sw"><i style="background:#0f172a"></i><i style="background:#f8fafc"></i><i style="background:#0284c7"></i></span><b>명도 대비 12.6:1 · 8px 간격 체계 · Pretendard</b></div>
       <div class="skApp clean">
        <div class="skAppTop"><strong>대왕중 AI 가이드북</strong><span>서울특별시교육청 v1.0</span></div>
        <div class="skAppSearch">⌕ 학운위 심의 검색…</div>
        <div class="skAppRow"><b>28쪽 · 학운위 심의 대상</b><span>외부 에듀테크 도입 시 심의 필요 여부 확인 ↗</span></div>
       </div>
      </div>`
    : `<div class="skLive off promax">
       <div class="skTokBar warn"><span>⚠ 보라 그라데이션 · 이모지 남발 · 낮은 대비</span></div>
       <div class="skApp slop">
        <div class="skSlopHero">✨ 🚀 차세대 스마트 AI 가이드북 허브 🔥</div>
        <div class="skSlopSub">미래 교육을 선도하는 최고의 솔루션을 지금 경험하세요!!</div>
        <div class="skSlopBtns"><span>✨ 자세히 보기</span><span>🎯 시작하기</span></div>
       </div>
      </div>`
  },
  {
   when:'뻔한 홍보형 첫 화면을 작업 중심 구조로 바꿀 때',
   offLabel:'스킬 끄기 · 홍보 페이지형',
   onLabel:'Frontend Design 켜기',
   render:(on)=>on
    ? `<div class="skLive on frontend">
       <div class="skTokBar"><b>핵심 행동(검색) 1초 노출 · 불필요한 소개 섹션 제거</b></div>
       <div class="skApp feGood">
        <div class="feBar"><b>무엇을 찾으시나요?</b><span>84쪽 가이드라인</span></div>
        <div class="feInput">⌕ 학운위 심의, 동의서, 연령 제한…</div>
        <div class="feChips"><span>학운위 심의</span><span>개인정보 동의</span><span>가정 활용</span></div>
        <div class="feHit"><b>28쪽</b><p>에듀테크 수업 도입 시 학교운영위원회 심의 기준</p><i>열기 ↗</i></div>
       </div>
      </div>`
    : `<div class="skLive off frontend">
       <div class="skTokBar warn"><span>⚠ 검색창은 스크롤 아래 · 쓸모없는 숫자 카드가 첫 화면 차지</span></div>
       <div class="skApp feBad">
        <strong>AI·에듀테크 가이드라인 소개</strong>
        <p>서울특별시교육청에서 발간한 공교육 도입 안내서입니다.</p>
        <div class="feStats"><div><b>84+</b><small>방대한 분량</small></div><div><b>100%</b><small>스마트 활용</small></div><div><b>24/7</b><small>언제나 열람</small></div></div>
       </div>
      </div>`
  },
  {
   when:'팝업 열림·닫힘 모션과 키보드 초점 복원을 다듬을 때',
   offLabel:'스킬 끄기 · 뚝 끊기는 팝업',
   onLabel:'Apple Design 켜기',
   render:(on)=>`<div class="skLive ${on?'on':'off'} apple">
     <div class="skTokBar ${on?'':'warn'}"><b>${on?'배경 블러 + 320ms 탄성 열림 + 닫을 때 원래 버튼으로 초점 복원':'전환 효과 없음 · 배경 구분 없음 · 닫으면 초점 사라짐'}</b></div>
     <div class="skApp apBox">
      <div class="apBg">
       <div class="skAppTop"><strong>대왕중 AI 가이드북</strong><span>28쪽</span></div>
       <p>아래 버튼을 직접 눌러 팝업 열림과 닫힘 감각을 비교해 보세요.</p>
       <button type="button" class="apTrig">28쪽 원문 미리보기</button>
      </div>
      <div class="apLayer ${on?'smooth':''}" hidden>
       <div class="apSheet">
        <small>가이드라인 28쪽</small>
        <strong>학교운영위원회 심의 대상</strong>
        <p>학생 개인정보를 수집하거나 교육과정 성취기준과 관련된 에듀테크는 심의 대상입니다.</p>
        <button type="button" class="apClose">닫기</button>
       </div>
      </div>
     </div>
    </div>`
  },
  {
   when:'만든 화면을 공개하기 전에 숨은 결함을 검진·수선할 때',
   offLabel:'검진 전 · 결함 4건 발견',
   onLabel:'Impeccable 자동 수선 완료',
   render:(on)=>on
    ? `<div class="skLive on audit">
       <div class="skTokBar ok"><b>✓ 4건 모두 수선 완료 — 대비 7.4:1 · 버튼 44px · 단일 카드 · 핵심 1줄</b></div>
       <div class="skApp auGood">
        <div class="auHead"><strong>학운위 심의 확인</strong><span>28쪽 원문</span></div>
        <p>외부 에듀테크 도입 전, 개인정보 수집 여부와 심의 기준을 바로 확인합니다.</p>
        <div class="auGoodBtn">원문 28쪽 바로 열기 ↗</div>
       </div>
      </div>`
    : `<div class="skLive off audit">
       <div class="skTokBar warn"><span>⚠ 공개 전 검진에서 4가지 결함이 발견됐습니다</span></div>
       <div class="skApp auBad">
        <div class="auPinRow"><span>① 대비 부족</span><span>② 22px 작은 버튼</span><span>③ 중첩 박스</span><span>④ 중복 문구</span></div>
        <div class="auNest">
         <div class="auNestIn">
          <b class="auLow">학운위 심의 안내 (글자가 흐려서 안 읽힘)</b>
          <p class="auLow">학운위 심의 안내입니다. 아래 버튼을 눌러 심의 안내를 확인하세요.</p>
          <span class="auTiny">열기</span>
         </div>
        </div>
       </div>
      </div>`
  }
 ]
 const sp=specs[k]
 let isOn=k!==3
 const wrap=el('div','skStudio')
 wrap.innerHTML=`<div class="skHeader">
   <span class="skWhen">언제 쓰나요?</span><b>${sp.when}</b>
  </div>
  <div class="skToggle" role="tablist">
   <button type="button" role="tab" data-on="0">${sp.offLabel}</button>
   <button type="button" role="tab" data-on="1">${sp.onLabel}</button>
  </div>
  <div class="skStage"></div>
  <div class="skRepoBar"><span>스킬 원본</span><a href="${url}" target="_blank" rel="noopener">${repo} ↗</a></div>`
 scene.append(wrap)
 const stageBox=wrap.querySelector('.skStage')
 const tabs=[...wrap.querySelectorAll('.skToggle button')]
 const paint=()=>{
  tabs.forEach(b=>b.setAttribute('aria-selected',String((b.dataset.on==='1')===isOn)))
  stageBox.innerHTML=sp.render(isOn)
  if(k===2){
   const trig=stageBox.querySelector('.apTrig'),layer=stageBox.querySelector('.apLayer'),sheet=stageBox.querySelector('.apSheet'),close=stageBox.querySelector('.apClose')
   trig.onclick=()=>{
    layer.hidden=false
    if(isOn&&!reduced.matches){
     sheet.animate([{opacity:0,transform:'scale(.88) translateY(14px)'},{opacity:1,transform:'scale(1.03)',offset:.7},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)'})
    }
    close.focus()
   }
   close.onclick=()=>{layer.hidden=true;if(isOn)trig.focus()}
  }
 }
 tabs.forEach(b=>b.onclick=()=>{isOn=b.dataset.on==='1';paint()})
 paint()
 rememberRule(`${prompt}\n참고 스킬: ${url}`)
 const copyBtn=action('스킬 주소 + AI 요청문 복사',async()=>{
  try{await navigator.clipboard.writeText(rule);parent.studio19?.record(rule);toast('요청문과 스킬 주소를 복사했습니다.')}
  catch{toast('복사에 실패했습니다.')}
 })
 copyBtn.className='demoPrimary'
 const linkA=el('a','skExtBtn','GitHub 스킬 열기 ↗')
 linkA.href=url;linkA.target='_blank';linkA.rel='noopener'
 tool.append(linkA)
}
