/* 글꼴 시안: ?font=a~k 로 페이지 전체 글꼴 바꿔 보기 */
window.FONTSETS = {
  a:{n:'지금 그대로', d:'노토 세리프 KR + 프리텐다드', tone:'차분 · 문서', css:['https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@200;300;500;600&display=swap'], h:'"Noto Serif KR",serif', b:'"Pretendard Variable",Pretendard,sans-serif'},
  b:{n:'프리텐다드 하나로', d:'프리텐다드 300 / 800', tone:'애플식 · 깔끔', css:[], h:'"Pretendard Variable",Pretendard,sans-serif', b:'"Pretendard Variable",Pretendard,sans-serif'},
  c:{n:'원티드 산스', d:'Wanted Sans 가변', tone:'단단함 · 서비스', css:['https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css'], h:'"Wanted Sans Variable",sans-serif', b:'"Wanted Sans Variable",sans-serif'},
  d:{n:'수트', d:'SUIT 가변', tone:'둥글 · 친근', css:['https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css'], h:'"SUIT Variable",sans-serif', b:'"SUIT Variable",sans-serif'},
  e:{n:'페이퍼로지', d:'Paperlogy 제목 + 프리텐다드', tone:'발표 자료 · 요즘', css:['https://cdn.jsdelivr.net/gh/fonts-archive/Paperlogy/Paperlogy.css'], h:'"Paperlogy",sans-serif', b:'"Pretendard Variable",Pretendard,sans-serif'},
  f:{n:'마루부리', d:'마루부리 제목 + 프리텐다드', tone:'정갈한 명조', css:['https://hangeul.pstatic.net/hangeul_static/css/maru-buri.css'], h:'"MaruBuri",serif', b:'"Pretendard Variable",Pretendard,sans-serif'},
  g:{n:'리디바탕', d:'리디바탕 제목 + 프리텐다드', tone:'책 · 읽을거리', css:['https://cdn.jsdelivr.net/gh/fonts-archive/RIDIBatang/RIDIBatang.css'], h:'"RIDI Batang",serif', b:'"Pretendard Variable",Pretendard,sans-serif'},
  h:{n:'함렛', d:'Hahmlet + IBM Plex Sans KR', tone:'모던 명조 · 잡지', css:['https://fonts.googleapis.com/css2?family=Hahmlet:wght@200;300;600;700&family=IBM+Plex+Sans+KR:wght@400;500;600;700&display=swap'], h:'"Hahmlet",serif', b:'"IBM Plex Sans KR",sans-serif'},
  i:{n:'지마켓 산스', d:'Gmarket Sans 제목 + 프리텐다드', tone:'경쾌 · 홍보물', css:['https://cdn.jsdelivr.net/gh/fonts-archive/GmarketSans/GmarketSans.css'], h:'"Gmarket Sans",sans-serif', b:'"Pretendard Variable",Pretendard,sans-serif'},
  j:{n:'검은고딕', d:'Black Han Sans 제목 + 프리텐다드', tone:'포스터 · 강렬', css:['https://fonts.googleapis.com/css2?family=Black+Han+Sans&display=swap'], h:'"Black Han Sans",sans-serif', b:'"Pretendard Variable",Pretendard,sans-serif'},
  k:{n:'주아 + 고운돋움', d:'Jua 제목 + Gowun Dodum', tone:'놀이 · 게임', css:['https://fonts.googleapis.com/css2?family=Jua&family=Gowun+Dodum&display=swap'], h:'"Jua",sans-serif', b:'"Gowun Dodum",sans-serif'},
};
(function(){
  var k=new URLSearchParams(location.search).get('font'); var f=window.FONTSETS[k]; if(!f||k==='a') return;
  f.css.forEach(function(u){ var l=document.createElement('link'); l.rel='stylesheet'; l.href=u; document.head.appendChild(l); });
  var st=document.createElement('style');
  st.textContent=':root{--serif:'+f.h+' !important;--f:'+f.b+' !important}'+(k==='b'||k==='c'||k==='d'?'.hero h1,.why h2,.block h2{font-weight:300}.hero h1 b,.why h2 b,.block h2 b{font-weight:800}':'');
  document.head.appendChild(st);
  document.addEventListener('DOMContentLoaded',function(){ var t=document.createElement('a'); t.href='_mock/fonts.html'; t.textContent='글꼴 시안 '+k.toUpperCase()+' · '+f.n+' — 다른 글꼴 보기';
    t.style.cssText='position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:90;background:#0b0b0c;color:#fff;font:600 13px/1 system-ui;padding:11px 16px;border-radius:12px;text-decoration:none;box-shadow:0 10px 30px -10px rgba(0,0,0,.5)';
    document.body.appendChild(t); });
})();
