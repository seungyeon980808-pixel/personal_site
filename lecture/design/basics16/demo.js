/* 디자인 기본 16가지 — 개별 체험 HTML 공통 컨트롤러 */
window.initBasicDemo = function(cfg){
  document.title = `${cfg.no}. ${cfg.name} — 디자인 기본 16가지`;
  const prevNo = cfg.no > 1 ? String(cfg.no - 1).padStart(2, '0') + '.html' : '';
  const nextNo = cfg.no < 16 ? String(cfg.no + 1).padStart(2, '0') + '.html' : '';
  const inFrame = window.self !== window.top;

  document.body.innerHTML = `
    <header class="d-top">
      ${inFrame ? '' : '<a class="d-back" href="index.html">← 16가지 지도</a>'}
      <span class="d-part">${cfg.part} · ${cfg.key}</span>
      <span class="d-title">${String(cfg.no).padStart(2,'0')}. ${cfg.name}</span>
      <div class="d-seg" role="group" aria-label="체험 모드">
        <button data-mode="bad" aria-pressed="true">안 지켰을 때</button>
        <button data-mode="good" aria-pressed="false">지켰을 때</button>
      </div>
    </header>
    <main class="d-wrap">
      <section class="d-stage-box">
        <div class="d-browser-bar">
          <div class="d-dots"><i></i><i></i><i></i></div>
          <div class="d-url">school.sen.go.kr/ai-guide</div>
          <span class="d-mode-tag bad" id="modeTag">원칙 미적용</span>
        </div>
        <div class="d-canvas" id="canvas"></div>
      </section>
      <aside class="d-side">
        <div class="d-card">
          <small>${cfg.en}</small>
          <h2>왜 답답할까요?</h2>
          <p>${cfg.pain}</p>
        </div>
        <div class="d-card">
          <small>해결 기준</small>
          <p style="color:#f7f8f8">${cfg.fix}</p>
        </div>
        <div class="d-card">
          <small>AI에게 바로 시키는 한 줄</small>
          <div class="d-prompt" id="promptTxt">${cfg.ai}</div>
          <button class="d-copy" id="copyBtn">요청문 복사</button>
        </div>
        <div class="d-nav">
          <a href="${prevNo || '#'}" class="${prevNo ? '' : 'off'}">← 이전 원칙</a>
          <a href="${nextNo || '#'}" class="${nextNo ? '' : 'off'}">다음 원칙 →</a>
        </div>
      </aside>
    </main>
  `;

  const canvas = document.getElementById('canvas');
  const tag = document.getElementById('modeTag');
  const segs = [...document.querySelectorAll('.d-seg button')];
  let cleanup = null;

  function render(mode){
    if(cleanup){ try{ cleanup(); }catch(e){} cleanup = null; }
    canvas.innerHTML = '';
    segs.forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
    tag.className = 'd-mode-tag ' + mode;
    tag.textContent = mode === 'bad' ? '원칙 미적용' : '원칙 적용됨';
    const r = cfg.mount(canvas, mode);
    if(typeof r === 'function') cleanup = r;
  }

  segs.forEach(b => b.onclick = () => render(b.dataset.mode));
  document.getElementById('copyBtn').onclick = async (e) => {
    const btn = e.currentTarget;
    try { await navigator.clipboard.writeText(cfg.ai); } catch(_) {}
    btn.textContent = '복사됨 ✓';
    setTimeout(() => btn.textContent = '요청문 복사', 1400);
  };
  render('bad');
};
