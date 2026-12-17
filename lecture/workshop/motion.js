const controls=[
 [['재생 시간',200,1800,900,50,'ms']],
 [['재생 시간',0,1500,300,50,'ms']],
 [['시작 크기',60,98,85,1,'%'],['최대 크기',100,120,105,1,'%'],['재생 시간',150,1000,350,10,'ms']],
 [['강성',80,450,240,10,''],['감쇠',8,48,22,1,''],['질량',.5,2,1,.1,'']],
 [['아래 거리',0,36,12,1,'px'],['흐림',0,80,32,1,'px'],['불투명도',0,80,30,1,'%']],
 [['흐림',0,24,10,1,'px'],['어둡기',0,85,35,1,'%']],
 [['전환 시간',100,800,280,10,'ms']],
 [['시차',0,300,90,10,'ms'],['등장 시간',100,700,250,10,'ms']]
]
function experiment(){
 const k=id-48,C=controls[k],choices=k===0?['linear','ease-in','ease-out','ease-in-out']:k===6?['부드럽게','아래에서','확대']:[],init=()=>C.map(t=>t[3]).concat(choices.length?k===0?2:0:0)
 let vals=state.settings[id]||init()
 const titles=['같은 시간인데 왜 다르게 보일까요?','얼마나 빨리 열리면 편할까요?','어느 쪽이 더 자연스럽게 멈추나요?','한 번에 멈출까요, 더 튕길까요?','그림자로 창을 띄워 보세요.','창 뒤의 글자가 눈에 들어오나요?','어떻게 나타나면 자연스러울까요?','한꺼번에 볼까요, 차례로 볼까요?']
 const help=['카드가 들어오는 속도를 비교하세요. 마음에 드는 카드를 누르면 다시 재생됩니다.','시간만 바꿔 같은 팝업을 다시 열어 보세요.','오른쪽 추첨표만 살짝 커졌다가 제자리로 돌아옵니다.','감쇠를 키우면 흔들림이 줄어듭니다.','배경과 창 사이의 깊이를 조절합니다.','강조할 정보만 눈에 들어오도록 배경을 조절합니다.','같은 내용에 다른 전환을 적용해 보세요.','목록의 첫 항목과 마지막 항목이 나타나는 시간을 비교하세요.']
 lesson.innerHTML=`<div><h1>${titles[k]}</h1><p>${help[k]}</p></div><div class="demo"></div><div class="row">${(k===0?[]:choices).map((x,j)=>`<button data-c="${j}">${x}</button>`).join('')}<span class="sp"></span><button id="reset">초기화</button><button class="choice" id="replay">다시 재생 ↻</button></div><div class="controls">${C.map(([t,min,max,v,step],j)=>`<label class="slider">${t}<input type="range" min="${min}" max="${max}" step="${step}"><output></output></label>`).join('')}</div>${reduced.matches?'<small>기기의 동작 줄이기 설정을 적용했습니다.</small>':''}`
 const root=q('.demo'),inputs=[...lesson.querySelectorAll('input')]
 let ticket=Math.floor(Math.random()*[28,4,6][trip])
 if(k===2){
   const draw=document.createElement('button')
   draw.textContent='새로 추첨'
   draw.onclick=()=>{ticket=(ticket+1+Math.floor(Math.random()*([28,4,6][trip]-1)))%[28,4,6][trip];run()}
   by('replay').before(draw)
 }
 function run(){
 state.settings[id]=vals;persist()
 let [a,b,c]=vals,ix=vals[C.length],effect=choices[ix]
 inputs.forEach((el,j)=>{el.value=vals[j];el.nextElementSibling.textContent=vals[j]+C[j][5]})
 lesson.querySelectorAll('[data-c]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.c===ix))
 rule=[`강조 요소가 나타날 때 ${a}ms 동안 ${effect} 속도 곡선을 사용한다.`,`저장 확인창은 ${a}ms 동안 나타나게 한다.`,`추첨 결과 카드는 ${a}%에서 ${b}%까지 확대${b>100?'한 뒤 100%로 안착':''}한다. 총 ${c}ms.`,`자리 이동에 강성 ${a}, 감쇠 ${b}, 질량 ${c}인 스프링을 적용한다.`,`안내창 그림자에 box-shadow: 0 ${a}px ${b}px rgb(0 0 0 / ${c}%)를 쓴다.`,`모달 뒤에 ${a}px 블러와 ${b}% 검정 오버레이를 적용한다.`,`전환은 ‘${effect}’ 방식으로 ${a}ms 동안 진행한다.`,`목록은 항목마다 ${a}ms 간격으로 ${b}ms 동안 등장시킨다.`][k]
 const play=(el,frames,duration,easing='ease-out',delay=0)=>{if(!reduced.matches)el.animate(frames,{duration,easing,delay,fill:'both'})}
 updateBtn()
 if(k===0){
 root.className='demo curveGrid'
 root.innerHTML=choices.map((x,j)=>`<button class="curve" aria-pressed="${ix===j}" data-curve="${j}"><b>${x}</b><small>${['일정하게','천천히 출발','천천히 정지','양쪽 끝을 부드럽게'][j]}</small><div class="slot"><div class="sample">${schoolPhoto([4,9,11][trip])}<small>${['오늘의 급식 · 12:30','내일 반납 · 도서관','담임 선생님 · 방금'][trip]}</small><strong>${['닭갈비 덮밥 · 미역국','모모 외 2권','내일 체육복 챙기기'][trip]}</strong></div></div></button>`).join('')
 root.querySelectorAll('.curve').forEach((el,j)=>{
 el.onclick=()=>{vals[1]=j;run();root.querySelectorAll('.curve')[j].focus({preventScroll:true})}
 play(el.querySelector('.sample'),[{transform:'translateX(-105%)'},{transform:'none'}],a,choices[j],130)
 });return}
 root.className='demo school'
 const labels=['','수행평가 기록',['오늘의 발표자','오늘의 청소 구역','첫 발표 모둠'][trip],'2학년 3반 자리 바꾸기','수요일 시간표','가정통신문','학교 행사 앨범','아침 출석부']
 const set=(s)=>root.innerHTML=`<div class="sampleDesk"><small>${labels[k]}</small>${s}</div>`
 const get=s=>root.querySelector(s)
 if(k===1){
 set('<h2>과학 · 탐구 보고서</h2><p>28명 중 28명 입력</p><button>기록 저장</button><div class="out"></div>')
 const save=()=>{get('.out').textContent='저장했습니다';play(get('.out'),[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],a)}
 get('button').onclick=save;save()
 }
 if(k===2){
 const value=[pad(ticket+1),['창가','복도','칠판','현관'][ticket],pad(ticket+1)][trip]
 const unit=['번','','모둠'][trip]
 root.className='demo drawing'
 root.innerHTML=[100,b].map((peak,index)=>`<div class="drawCol">
 <div class="ticket"><div class="stub"><b>2학년 3반</b><span>${labels[2]}</span></div>
 <div class="winner">${value}<small>${unit}</small></div></div>
 <span>${index?'내 설정':'기본'}　<b>${peak}%</b></span></div>`).join('')
 root.querySelectorAll('.ticket').forEach((el,index)=>{
   const scale=v=>'scale('+v/100+')'
   play(el,[{transform:scale(a),opacity:.3,easing:'cubic-bezier(.2,.75,.3,1)'},
     ...(index&&b>100?[{transform:scale(b),offset:.65,opacity:1,easing:'ease-in-out'}]:[]),
     {transform:scale(100),opacity:1}],c,'linear')
 })
 lesson.querySelector('h1+p').textContent=b===100?'두 추첨표 모두 원래 크기에서 멈춥니다. 최대 크기를 올려 보세요.':'오른쪽 추첨표는 '+b+'%까지 커졌다가 100%로 돌아옵니다.'
 }
 if(k===3){
 set('<div class="seats">'+Array.from({length:8},(_,j)=>'<button>'+ (j+1)+'번</button>').join('')+'</div><p>바꿀 두 자리를 차례로 누르세요.</p>')
 let first
 function swapSeat(x,y){
 const dx=x.offsetLeft-y.offsetLeft,dy=x.offsetTop-y.offsetTop
 ;[x.textContent,y.textContent]=[y.textContent,x.textContent]
 let z=1,v=0,frames=[]
 for(let j=0;j<600;j++){v+=(-a*z-b*v)/c*.008;z+=v*.008;frames.push(z);if(Math.abs(z)+Math.abs(v)<.003)break}
 frames.push(0)
 ;[x,y].forEach((e,i)=>play(e,frames.map(t=>({transform:'translate('+dx*t*(i?1:-1)+'px,'+dy*t*(i?1:-1)+'px)'})),frames.length*8,'linear'))
 }
 const all=root.querySelectorAll('button')
 all.forEach(e=>e.onclick=()=>{if(!first){first=e;e.setAttribute('aria-pressed',true)}else{first.removeAttribute('aria-pressed');if(e!==first)swapSeat(first,e);first=null}})
 swapSeat(all[0],all[6])
 }
 if(k===4||k===5){
 const items=k===4?['1교시 국어','2교시 체육','3교시 과학','4교시 미술']:['과학관 견학 안내','신청 기간 · 5월 6일~9일','출발 · 8시 30분','준비물 · 물, 도시락']
 set(items.map(t=>'<button class="strip">'+t+'</button>').join(''))
 const open=j=>{
 const layer=document.createElement('div');layer.className='veil';layer.style.background=k===4?'transparent':'rgb(0 0 0 / '+b+'%)'
 layer.style.backdropFilter=k===5?'blur('+a+'px)':'none'
 layer.innerHTML='<div class="pop"><h2>'+(k===4?items[j]:'견학 신청')+'</h2><p>'+(k===4?['도서관 · 독서 기록장','운동장 · 운동화','과학실 · 실험복','미술실 · 스케치북'][j]:'신청서를 제출할까요?')+'</p><button>닫기</button></div>'
 root.append(layer);if(k===4)get('.pop').style.boxShadow='0 '+a+'px '+b+'px rgb(0 0 0 / '+c+'%)'
 layer.querySelector('button').onclick=()=>layer.remove()
 }
 root.querySelectorAll('.strip').forEach((e,j)=>e.onclick=()=>open(j));open(2)
 }
 if(k===6){
 set('<div class="event"></div><button>다음 행사 →</button>')
 let j=0
 const flip=()=>{const el=get('.event');el.innerHTML=schoolPhoto([7,8,5][j%3])+['<strong>05 / 08</strong> 운동장 · 체육대회','<strong>07 / 14</strong> 강당 · 합창제','<strong>10 / 22</strong> 과학실 · 발명전'][j++%3];el.style.background=['#284567','#166659','#7c4936'][j%3];play(el,[{opacity:0,transform:['none','translateY(50px)','scale(.7)'][ix]},{opacity:1,transform:'none'}],a)}
 get('button').onclick=flip;flip()
 }
 if(k===7){
 set(['김하늘','박지우','이서윤','최유진','한지민'].map((t,j)=>`<button class="strip">0${j+1}　${t}　　　<span>출석</span></button>`).join(''))
 root.querySelectorAll('button').forEach((e,j)=>{play(e,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],b,'ease-out',j*a);e.onclick=()=>{const t=e.querySelector('span');t.textContent=t.textContent==='출석'?'결석':'출석'}})
 }
 }
 inputs.forEach((el,j)=>el.oninput=()=>{vals[j]=+el.value;run()})
 lesson.querySelectorAll('[data-c]').forEach(el=>el.onclick=()=>{vals[C.length]=+el.dataset.c;run()})
 by('reset').onclick=()=>{vals=init();run()};by('replay').onclick=run;run()
}
function mixLesson(){
 const labels=['버튼 반응','호버','속도 곡선','오버슈트','배경 블러','그림자','화면 전환','순차 등장']
 let on=state.settings[60]?.length===8?state.settings[60]:labels.map(()=>true)
 lesson.innerHTML=`<div><h1>어느 쪽이 더 읽기 편한가요?</h1><p>두 화면에서 같은 안내를 열어 보세요. 아래에서 오른쪽 효과를 조절할 수 있습니다.</p></div><div class="compare">${['효과 없음','내 설정'].map(t=>'<section><b>'+t+'</b><div class="demo school"></div></section>').join('')}</div><div class="checks">${labels.map((x,i)=>`<label><input type="checkbox" ${on[i]?'checked':''}>${x}</label>`).join('')}<button id="again">다시 재생</button></div>`
 const [title,,,,kit,meet]=trips[trip]
 const data=['오전 8시 40분까지 '+meet+'에서 만나요.','준비물 · '+kit, '10월 8일 오후 4시까지 신청하세요.']
 function draw(){
 lesson.querySelectorAll('.demo').forEach((root,i)=>{
 const [press,hover,ease,over,blur,shadow,move,delay]=i?on:[]
 root.className='demo school '+(hover?'lift ':'')+(press?'hit':'')
 const list=()=>{root.innerHTML='<div class="sampleDesk">'+schoolPhoto(trip)+'<h2>'+title+'</h2>'+['모이는 곳','준비물','신청 기한'].map(t=>'<button class="strip">'+t+'　›</button>').join('')+'</div>'
 root.querySelectorAll('button').forEach((el,j)=>{
 if(delay&&!reduced.matches)el.animate([{opacity:0},{opacity:1}],{delay:110*j,duration:200,fill:'backwards'})
 el.onclick=()=>open(j)})}
 function open(j){
 const d=document.createElement('div');d.className='veil';d.style.background='#0002';d.style.backdropFilter=blur?'blur(7px)':'none'
 d.innerHTML='<div class="pop"><small>'+title+'</small><h2>'+data[j]+'</h2><button>닫기</button></div>';root.append(d)
 let card=d.firstChild;card.style.boxShadow=shadow?'0 18px 36px #0007':'none'
 if(i&&!reduced.matches)card.animate([{opacity:ease||move?0:1,transform:(move?'translateY(55px) ':'')+(over?'scale(.85)':'scale(1)')},...(over?[{transform:'scale(1.05)',offset:.7}]:[]),{opacity:1,transform:'none'}],{duration:move||over||ease?450:0,easing:ease?'ease-in-out':'linear'})
 d.querySelector('button').onclick=list
 }
 list();open(2)
 })
 state.settings[60]=on;persist();rule='안내 카드에 적용할 동작 — '+labels.map((l,i)=>l+' '+(on[i]?'켜기':'끄기')).join(', ')+'. 켠 효과는 개별 설정을 우선한다.';updateBtn()
 }
 lesson.querySelectorAll('input').forEach((e,i)=>e.onchange=()=>{on[i]=e.checked;draw()});by('again').onclick=draw;draw()
}
