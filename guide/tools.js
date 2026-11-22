/* 도구함: 도입 판정기 · AI 오류 찾기 · 해도 될까? · 내 DESIGN.md로 바꾸기 */
(function(){
const T=document.getElementById('tools'); if(!T) return;
const q=s=>T.querySelector(s), qa=s=>[...T.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const pg=n=>`<button type="button" class="pg" data-open="${n}">p.${n}</button>`;
T.addEventListener('click',e=>{ const b=e.target.closest('[data-open]'); if(b&&window.openReader){ e.preventDefault(); window.openReader(+b.dataset.open); } });

const TOOLS=[
 ['judge','01 · 결정','도입 판정기','예/아니오 네 번이면 심의·동의 판정'],
 ['ox','02 · 연습','해도 될까?','상황 카드를 밀어서 판단'],
 ['err','03 · 연습','AI 오류 찾기','AI가 쓴 안내문의 틀린 곳 찾기'],
 ['dmd','04 · 연수','내 DESIGN.md로 바꾸기','색·글꼴을 바꾸면 자료가 함께 바뀜'],
];
q('#ttabs').innerHTML=TOOLS.map((t,i)=>`<button class="ttab" role="tab" type="button" data-t="${t[0]}" aria-selected="${i===0}"><small>${t[1]}</small><b>${t[2]}</b><span>${t[3]}</span></button>`).join('');
function show(id){ qa('.ttab').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===id)); qa('.tpane').forEach(p=>p.classList.toggle('on',p.dataset.t===id)); if(id==='dmd') setTimeout(fitArts,30); }
q('#ttabs').addEventListener('click',e=>{ const b=e.target.closest('.ttab'); if(!b) return; show(b.dataset.t); });

/* 01 판정기 */
const JQ=[['학생의 개인정보를 수집·이용·제공하나요?','이름, 계정, 학습 기록, 사진 등이 서비스에 저장되면 「예」'],['교과 성취기준과 관련된 학습 콘텐츠를 담고, 교육과정 운영 지원이 목적인가요?','문제 은행, 학습 콘텐츠 플랫폼 등'],['쓰는 학생 중 만 14세 미만이 있나요?','중1 전원, 중2 일부, 초등학생'],['학생이 직접 쓰나요?','「아니오」 = 교사가 화면으로 시연만 함']];
let ja=[];
function drawJ(){ const k=ja.length; q('#jprog').innerHTML=JQ.map((_,i)=>`<i class="${i<k?'on':''}"></i>`).join('');
  if(k<JQ.length){ q('#jq').textContent=`${k+1}. ${JQ[k][0]}`; q('#jh').textContent=JQ[k][1]; q('#jyn').style.display='flex'; }
  else { q('#jq').textContent='판정이 끝났습니다.'; q('#jh').textContent='오른쪽 결과의 쪽 번호를 누르면 원문이 열립니다.'; q('#jyn').style.display='none'; }
  const [a1,a2,a3,a4]=ja, R=[];
  if(k>=2){ if(a1||a2) R.push(['must','!','학운위 심의가 필요한 학습지원 소프트웨어입니다.','개인정보 처리 또는 성취기준 관련 콘텐츠 중 하나라도 해당하면 심의 대상입니다.',28]); else R.push(['good','✓','학운위 심의 대상은 아닙니다.','심의 단계를 거치지 않고 바로 도입 확정 단계로 갑니다.',26]); }
  if(k>=1&&a1) R.push(['must','!','보호자(또는 학생) 개인정보 사전 동의를 받아야 합니다.','심의 여부와 상관없이, 개인정보를 처리하면 동의는 별도로 필요합니다.',29]);
  if(k>=3&&a1&&a3) R.push(['must','!','만 14세 미만은 법정대리인 동의 절차를 확인하세요.','필수 기준 ④: 아동의 개인정보 보호를 위한 절차가 마련되어 있는가?',28]);
  if(k>=4&&a3&&a4) R.push(['must','!','범용 생성형 AI라면 직접 사용은 원칙적으로 제한됩니다.','교육용 AI를 쓰거나, 교사 시연 중심으로 시작하세요.',33]);
  if(k>=4&&!a4) R.push(['good','✓','교사 시연 중심이면 시작하기 좋습니다.','다만 시연 중에도 학생 이름·학번·사진은 입력하지 않습니다.',72]);
  if(k>=4){ R.push(['info','i','도입 전 타당성 사전 진단을 권장합니다.','교육적 활용을 위한 도입 타당성 사전 진단 (교육청 권장).',27]); R.push(['info','i','AI 활용 범위와 기준을 학생에게 먼저 안내하세요.','교사 핵심 가이드 7: 명확한 기준 안내.',72]); }
  q('#jres').innerHTML=R.length?R.map((r,i)=>`<div class="r ${r[0]}" style="animation-delay:${i*70}ms"><span class="ic">${r[1]}</span><div><b>${r[2]}</b><span>${r[3]} ${pg(r[4])}</span></div></div>`).join(''):`<div class="r info"><span class="ic">?</span><div><b>질문에 답하면 여기에 결과가 쌓입니다.</b><span>판정은 가이드라인 문장을 근거로 합니다. 최종 판단은 학교 절차를 따르세요.</span></div></div>`; }
q('#jyn').addEventListener('click',e=>{ const b=e.target.closest('button'); if(b){ ja.push(b.dataset.a==='1'); drawJ(); } });
q('#jback').onclick=()=>{ ja.pop(); drawJ(); }; q('#jrst').onclick=()=>{ ja=[]; drawJ(); };
q('#jcopy').onclick=e=>{ const t='[도입 판정 결과]\n'+qa('#jres .r').map(r=>'- '+r.querySelector('b').textContent+' ('+(r.querySelector('.pg')?.textContent||'')+')').join('\n'); navigator.clipboard?.writeText(t).then(()=>{ e.target.textContent='복사했습니다'; setTimeout(()=>e.target.textContent='결과 복사',1400); }); };

/* 02 해도 될까 */
const OX=[
 ['중학교 1학년 수업','범용 생성형 AI에 학생이 각자 가입해 쓰게 했다.',false,'대부분의 범용 AI는 만 13~14세 이상이 대상이라, 만 14세 미만 학생의 직접 사용은 원칙적으로 제한됩니다.',33],
 ['생활기록부 작성','문장을 다듬으려고 학생 이름과 행동 특성을 넣어 AI에 물었다.',false,'성적 산출이나 생활기록부 작성을 위해 학생의 이름, 학번, 민감한 행동 특성 등을 생성형 AI에 입력하지 않습니다.',74],
 ['도구 도입','학운위 심의 대상이 아니라서 보호자 동의 없이 학생 계정을 만들었다.',false,'심의 절차와 개인정보 동의 절차는 별개입니다. 개인정보를 수집·이용한다면 반드시 동의를 받아야 합니다.',29],
 ['과제','AI 사용을 허락하고, 쓴 AI 종류와 도움받은 범위를 적어 내게 했다.',true,'과제 제출 시 사용한 생성형 AI의 종류와 도움받은 범위를 명확히 기록하도록 안내합니다.',74],
 ['중학교 수업','AI의 답을 원문과 비교해 틀린 곳을 찾는 활동을 했다.',true,'중학교 2단계: 교사가 설계한 수업 안에서 「AI 오류 찾기」 등 비판적 검증 활동.',33],
 ['행정 업무','학생 정보를 지우고(익명화) 업무 자료 초안을 AI로 만들었다.',true,'모든 데이터는 식별할 수 없도록 익명화해 처리하는 것이 원칙이고, 결과는 공신력 있는 자료와 대조합니다.',75],
];
let oi=0, os=0; const deck=q('#deck'), fb=q('#oxfb');
const card=(i,back)=>`<div class="cardx ${back?'back':''}"><span class="stamp o">된다</span><span class="stamp x">안 된다</span><div><div class="sit">${String(i+1).padStart(2,'0')} · ${OX[i][0]}</div><div class="tx">${OX[i][1]}</div></div><div class="hint"><span>← 안 된다</span><span>된다 →</span></div></div>`;
function deal(){ if(oi>=OX.length){ deck.innerHTML=`<div class="end"><div class="big">${os} / ${OX.length}</div><p>${os===OX.length?'완벽합니다.':os>=4?'거의 다 맞혔습니다.':'근거 쪽을 펼쳐 보면 금방 익숙해집니다.'}</p><button type="button" id="oxagain">다시 하기</button></div>`; q('#oxagain').onclick=()=>{ oi=0; os=0; q('#oxsc').textContent='0 / 6'; fb.textContent='카드를 밀어 보세요.'; deal(); }; return; }
  deck.innerHTML=(oi+1<OX.length?card(oi+1,true):'')+card(oi,false); bind(deck.lastElementChild); }
function answer(yes){ if(oi>=OX.length) return; const c=OX[oi], ok=yes===c[2]; if(ok) os++; q('#oxsc').textContent=`${os} / ${OX.length}`;
  fb.innerHTML=`<b class="${ok?'ok':'no'}">${ok?'맞았습니다':'아쉬워요'}</b> · 정답은 「${c[2]?'된다':'안 된다'}」<br>${c[3]} ${pg(c[4])}`;
  const el=deck.lastElementChild; el.style.transform=`translateX(${yes?140:-140}%) rotate(${yes?24:-24}deg)`; el.style.opacity=0; const nx=deck.firstElementChild; if(nx!==el) nx.classList.remove('back'); oi++; setTimeout(deal,420); }
function bind(el){ let sx=null,dx=0; const so=el.querySelector('.stamp.o'), sxx=el.querySelector('.stamp.x');
  el.addEventListener('pointerdown',e=>{ sx=e.clientX; el.classList.add('dragging'); el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove',e=>{ if(sx===null) return; dx=e.clientX-sx; el.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`; so.style.opacity=Math.max(0,dx/120); sxx.style.opacity=Math.max(0,-dx/120); });
  el.addEventListener('pointerup',()=>{ el.classList.remove('dragging'); if(Math.abs(dx)>110) answer(dx>0); else { el.style.transform=''; so.style.opacity=0; sxx.style.opacity=0; } sx=null; dx=0; }); }
q('#oxo').onclick=()=>answer(true); q('#oxx').onclick=()=>answer(false);

/* 03 오류 찾기 */
const LET=[[0,'안녕하십니까. 우리 학교는 2학기부터 수업에서 생성형 AI를 단계적으로 활용합니다.'],
 [1,'1학년 학생들도 범용 생성형 AI에 각자 가입해 자유롭게 사용할 수 있습니다.','대부분의 범용 AI는 만 13~14세 이상이 대상이라, 만 14세 미만(중1)의 직접 사용은 원칙적으로 제한됩니다.',33],
 [0,'수업 중 AI의 답은 교과서와 원문으로 다시 확인하는 활동을 함께 합니다.'],
 [1,'더 정확한 피드백을 위해 학생의 이름과 학번을 AI에 입력해 맞춤형 평가를 제공합니다.','학생의 이름, 학번, 성적, 행동 특성 등 개인 식별 정보는 생성형 AI에 입력하지 않습니다.',72],
 [0,'AI 활용 범위와 기준은 수업 전에 학생들에게 미리 안내합니다.'],
 [1,'이 도구는 학교운영위원회 심의 대상이 아니므로 별도의 개인정보 동의 절차는 필요하지 않습니다.','심의 절차와 개인정보 동의 절차는 별개입니다. 개인정보를 처리하면 반드시 동의를 받아야 합니다.',29],
 [0,'가정에서도 자녀와 함께 AI 사용 규칙을 정해 주시기 바랍니다.']];
let ef=0, em=0;
function drawL(){ ef=0; em=0; q('#esc').textContent='0 / 3'; q('#elog').innerHTML=''; q('#elead').textContent='문장을 눌러 보세요. 틀린 곳을 찾으면 근거 쪽이 나옵니다.';
  q('#letter').innerHTML=`<h3>우리 학교 AI 수업 안내</h3><div class="from">○○중학교장 · 초안<span class="aitag">AI가 쓴 초안</span></div>`+LET.map((l,i)=>`<span class="s" data-i="${i}">${l[1]}</span> `).join(''); }
q('#letter').addEventListener('click',e=>{ const s=e.target.closest('.s'); if(!s||s.classList.contains('found')||s.classList.contains('ok')) return; const l=LET[+s.dataset.i];
  if(l[0]){ s.classList.add('found'); ef++; q('#elog').insertAdjacentHTML('afterbegin',`<div><b class="no">찾았습니다</b> · ${l[2]} ${pg(l[3])}</div>`); }
  else { s.classList.add('ok'); em++; q('#elog').insertAdjacentHTML('afterbegin',`<div><b class="ok">괜찮은 문장</b> · 가이드와 맞습니다.</div>`); }
  q('#esc').textContent=`${ef} / 3`; if(ef===3) q('#elead').textContent=em?`모두 찾았습니다. 헛짚은 문장 ${em}개.`:'한 번도 헛짚지 않고 모두 찾았습니다.'; });
q('#erst').onclick=drawL;

/* 04 DESIGN.md 바꾸기 */
const SW=[['#1f5fbf','교육청 파랑'],['#f5a833','표지 주황'],['#2f9e8f','청록'],['#7c5cbf','보라'],['#15803d','초록'],['#d9480f','다홍']];
const st={acc:'#1f5fbf',accN:'교육청 파랑',hf:'"Gmarket Sans",sans-serif',bf:'"Pretendard Variable",Pretendard,sans-serif',rad:16,bg:'light'};
q('#sw').innerHTML=SW.map(([c,n],i)=>`<button type="button" title="${n}" data-c="${c}" data-n="${n}" class="${i?'':'on'}" style="background:${c}"></button>`).join('');
let artCSS='';
fetch('art.css').then(r=>r.text()).then(t=>{ artCSS=t; applyD(); });
function applyD(){ const pv=q('#prev'); pv.style.setProperty('--acc',st.acc); pv.style.setProperty('--hf',st.hf); pv.style.setProperty('--bf',st.bf); pv.style.setProperty('--rad',st.rad+'px');
  const dark=st.bg==='dark'; pv.style.setProperty('--pbg',dark?'#121214':'#f5f5f7'); pv.style.setProperty('--pink',dark?'#f2f2f4':'#0b0b0c'); pv.style.setProperty('--pcard',dark?'#1c1c20':'#fff');
  let s=document.getElementById('art-dmd'); if(!s){ s=document.createElement('style'); s.id='art-dmd'; document.head.appendChild(s); }
  s.textContent=artCSS.replace(/:root\{[^}]*\}/,'').split('}').map(r=>r.trim()?(r.includes('{')&&!r.trim().startsWith('@')?'#tools .prev '+r.trim():r):'').join('}').replace(/#1f5fbf/gi,st.acc)+`#tools .prev .art{font-family:${st.bf}!important}#tools .prev .art h1{font-family:${st.hf}!important}`+(dark?'#tools .prev .art{background:#18181b!important;color:#f2f2f4!important}#tools .prev .art .ai em{border-color:#f2f2f4;color:#f2f2f4}#tools .prev .art .mark{background:#fff;padding:10px 14px;border-radius:10px}#tools .prev .a-msg .chips div{border-color:#f2f2f4}':'');
  const fn=x=>x.split(',')[0].replace(/"/g,'');
  q('#mdout').innerHTML=esc(`# DESIGN.md — 내 학교 AI 가이드\n\n## 글씨체 (2개)\n- 제목: ${fn(st.hf)}\n- 본문: ${fn(st.bf)}\n\n## 색 (3개)\n- 글     ${dark?'#F2F2F4':'#0B0B0C'}\n- 바탕   ${dark?'#121214':'#F5F5F7'}\n- 강조   ${st.acc.toUpperCase()}  (${st.accN}, 한 화면에 한 곳만)\n\n## 효과 (2개)\n- 모서리 ${st.rad}px\n- 1px 회색 선`).replace(/(#[0-9A-F]{6})/g,'<span class="c">$1</span>'); }
function fitArts(){ qa('#prev .screen[data-art]').forEach(el=>{ const a=(typeof ART!=='undefined')&&ART[el.dataset.art]; if(!a) return; const stg=el.querySelector('.stage'); if(!stg.innerHTML){ stg.innerHTML=a.html(); stg.style.width=a.w+'px'; stg.style.height=a.h+'px'; } stg.style.transform=`scale(${el.clientWidth/a.w})`; }); }
addEventListener('resize',fitArts);
q('#sw').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; qa('#sw button').forEach(x=>x.classList.toggle('on',x===b)); st.acc=b.dataset.c; st.accN=b.dataset.n; applyD(); });
q('#hf').onchange=e=>{ st.hf=e.target.value; applyD(); }; q('#bf').onchange=e=>{ st.bf=e.target.value; applyD(); };
q('#rad').oninput=e=>{ st.rad=+e.target.value; q('#radv').textContent=st.rad; applyD(); };
q('#bgm').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; qa('#bgm button').forEach(x=>x.classList.toggle('on',x===b)); st.bg=b.dataset.v; applyD(); });

drawJ(); deal(); drawL();
const h=(location.hash.match(/^#tools-(\w+)/)||[])[1]; if(h) show(h);
})();
