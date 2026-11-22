/* 나의 생성형 AI 사용 지침 — 본 페이지 check 칸 (build/make_guide_std.py로 만듦, 직접 고치지 말 것) */
(function(){
const host=document.getElementById('stdhost'); if(!host) return;
const root=host.attachShadow({mode:'open'});
root.innerHTML='<style>'+"*{box-sizing:border-box;margin:0;padding:0}\n\n:host{display:block;color:var(--ink);font-family:var(--f);word-break:keep-all;-webkit-font-smoothing:antialiased;line-height:1.55;text-align:left;\n  --bg:#f2f2f4; --raised:#fff; --ink:#0b0b0c; --dim:#4a4a50; --faint:#8e8e94; --mute:#b4b4ba; --line:#e4e4e8; --soft:#ececf0;\n  --c:#1f4fa3; --cs:#eef2f9; --hd:#e9edf3;\n  --f:\"Pretendard Variable\",Pretendard,\"Apple SD Gothic Neo\",\"Malgun Gothic\",system-ui,sans-serif; --serif:\"Noto Serif KR\",serif;\n  --ease:cubic-bezier(.22,1,.36,1);\n}\nbutton,input,textarea{font:inherit;color:inherit}\na{color:inherit}\n\n.seg{display:inline-flex;background:var(--soft);border-radius:12px;padding:3px}\n.seg button{border:0;background:none;padding:7px 13px;border-radius:9px;font-size:13.5px;font-weight:650;color:var(--dim);cursor:pointer}\n.seg button[aria-pressed=\"true\"]{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.08)}\n.btn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#fff;padding:8px 14px;border-radius:12px;font-size:13.5px;font-weight:650;cursor:pointer;white-space:nowrap;transition:transform .2s var(--ease),box-shadow .2s var(--ease)}\n.btn:hover{transform:translateY(-1px);box-shadow:0 4px 14px rgba(0,0,0,.06)}\n.btn.main{background:var(--ink);border-color:var(--ink);color:#fff}\n.chk{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;color:var(--dim);cursor:pointer;user-select:none;white-space:nowrap}\n.chk input{width:16px;height:16px;accent-color:var(--ink)}\n\n.sg{display:grid;grid-template-columns:minmax(340px,480px) minmax(0,1fr);gap:clamp(18px,3vw,36px);align-items:start}\n\n.ask{position:sticky;top:96px}\n.qc{background:#fff;border-radius:28px;padding:30px 30px 24px;box-shadow:0 1px 0 rgba(0,0,0,.03),0 30px 60px -40px rgba(0,0,0,.35);display:flex;flex-direction:column;min-height:440px}\n.qc.anim{animation:cardIn .5s var(--ease)}\n@keyframes cardIn{from{opacity:0;transform:translateY(14px) scale(.985)}}\n.qc .meta{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:var(--faint);gap:10px}\n.dots{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}\n.dots i{width:6px;height:6px;border-radius:50%;background:var(--line);transition:all .3s var(--ease)}\n.dots i.d{background:var(--ink)}\n.dots i.n{width:18px;border-radius:3px;background:var(--ink)}\n.qc .qn{margin-top:22px;font-family:var(--serif);font-size:15px;color:var(--faint)}\n.qc h3{font-size:24px;line-height:1.38;letter-spacing:-.035em;margin-top:4px;font-weight:750}\n.qc .h{font-size:14px;color:var(--faint);margin-top:6px}\n.choice{display:grid;gap:10px;margin-top:22px}\n.choice button{display:flex;align-items:center;gap:14px;border:1px solid var(--line);border-radius:18px;padding:15px 18px;font-size:16px;font-weight:650;background:#fff;text-align:left;cursor:pointer;transition:border-color .2s,box-shadow .2s,transform .2s var(--ease)}\n.choice button:hover{border-color:#c9c9d0;transform:translateY(-1px)}\n.choice button small{display:block;font-size:13px;color:var(--faint);font-weight:400;margin-top:1px}\n.choice button .k{width:34px;height:34px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;font-size:14px;font-weight:800;color:var(--dim);flex:none}\n.choice button[aria-pressed=\"true\"]{border-color:var(--ink);box-shadow:0 0 0 1px var(--ink)}\n.choice button[aria-pressed=\"true\"] .k{background:var(--ink);border-color:var(--ink);color:#fff}\n.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}\n.chips button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 15px;font-size:14.5px;color:var(--dim);cursor:pointer}\n.chips button[aria-pressed=\"true\"]{border-color:var(--ink);color:var(--ink);font-weight:700;box-shadow:0 0 0 1px var(--ink)}\n.fields{margin-top:20px;display:grid;gap:18px}\n.fields label{display:block;font-size:13px;color:var(--faint);margin-bottom:4px}\n.fields input{width:100%;border:0;border-bottom:1.5px solid var(--line);padding:6px 0 8px;font-size:18px;font-weight:650;letter-spacing:-.02em;background:none;outline:none;transition:border-color .2s}\n.fields input:focus{border-bottom-color:var(--ink)}\n.fields input::placeholder{color:var(--mute);font-weight:500}\n.fields textarea{width:100%;border:1px solid var(--line);border-radius:16px;padding:12px 14px;font-size:15px;line-height:1.6;min-height:84px;resize:vertical;outline:none}\n.fields textarea:focus{border-color:var(--ink)}\n.fields .row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}\n.thumbs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}\n.thumbs button{border:1px solid var(--line);border-radius:18px;padding:10px;background:#fff;text-align:left;font-weight:700;font-size:15px;cursor:pointer}\n.thumbs button[aria-pressed=\"true\"]{border-color:var(--ink);box-shadow:0 0 0 1px var(--ink)}\n.thumbs small{display:block;font-size:12.5px;color:var(--faint);font-weight:400}\n.mini{height:96px;border-radius:10px;background:#f6f6f8;margin-bottom:8px;padding:10px;display:grid;gap:5px;align-content:start}\n.mini i{display:block;height:5px;border-radius:2px;background:#d5d7dd}\n.mini .tb{display:grid;grid-template-columns:1fr 2fr .6fr;gap:2px}.mini .tb i{height:8px;border-radius:0}.mini .tb i.h{background:#c3cbd8}.mini .tb i.b{background:var(--c)}\n.mini .cir{display:flex;gap:5px;justify-content:center;margin:4px 0}.mini .cir i{width:15px;height:15px;border-radius:50%}.mini .cir i.b{background:var(--c)}\n.mini .ox{display:grid;grid-template-columns:1fr 1fr;gap:5px}.mini .ox i{height:24px;border-radius:4px;background:#e3e6ec}\n.opt-line{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:16px;padding:12px 14px;border:1px solid var(--line);border-radius:14px;font-size:14px;cursor:pointer}\n.opt-line small{display:block;color:var(--faint);font-size:12.5px}\n.qc .nav{margin-top:auto;padding-top:20px;display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--faint);gap:10px}\n.qc .nav button{border:0;background:none;font-weight:700;color:var(--ink);cursor:pointer;padding:6px 2px}\n.qc .nav button.prev{color:var(--faint);font-weight:600}\n.qc .nav button.go{background:var(--ink);color:#fff;border-radius:12px;padding:10px 16px}\n.qc .nav button:disabled{opacity:.3;cursor:default}\n.qc .ref b{color:var(--c);font-weight:600}\n.qc .peek{margin-top:16px;padding-top:14px;border-top:1px solid var(--line);font-size:13.5px;color:var(--dim)}\n.qc .peek b{color:var(--ink)}\n.trail{margin-top:14px;display:flex;flex-wrap:wrap;gap:6px}\n.trail button{border:0;background:#fff;border-radius:999px;padding:5px 11px;font-size:12.5px;color:var(--dim);cursor:pointer;box-shadow:0 0 0 1px var(--line)}\n.trail button b{color:var(--ink)}\n.trail button.now{box-shadow:0 0 0 1.5px var(--ink);color:var(--ink)}\n\n.pv,.ask{min-width:0}\n.pv-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}\n.pv-head .note{font-size:12.5px;color:var(--faint)}\n.stage{background:#e4e4e9;border-radius:22px;padding:20px;display:grid;gap:20px;justify-items:center;overflow:hidden}\n.pbox{position:relative}\n.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);background:var(--ink);color:#fff;padding:10px 16px;border-radius:12px;font-size:14px;opacity:0;pointer-events:none;transition:all .3s var(--ease);z-index:50}\n.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}\n\n/* ══ A4 ══ */\n.sheet{width:210mm;height:297mm;background:#fff;color:#151515;position:relative;overflow:hidden;transform-origin:top left;box-shadow:0 14px 44px rgba(0,0,0,.14);padding:13mm 16mm 0;--k:1}\n.body{font-size:calc(8.8pt * var(--k));line-height:1.5}\n.p{font-size:.78em;color:var(--c);font-weight:600;white-space:nowrap;margin-left:.3em}\n.ph{color:#b0b2b8}\n.src{position:absolute;left:16mm;right:16mm;bottom:24mm;display:grid;grid-template-columns:16mm 1fr auto;gap:3.6mm;align-items:center}\n.src .qr img,.src .qr canvas{width:16mm!important;height:16mm!important;display:block}\n.src b{font-size:7.8pt;display:block}\n.src p{font-size:7pt;color:#555;line-height:1.45}\n.sign{font-size:8.4pt;color:#333;text-align:right;white-space:nowrap}\n.sign span{display:inline-block;border-bottom:.2mm solid #111;min-width:22mm;text-align:center;margin:0 1mm}\n.foot{position:absolute;left:16mm;right:16mm;bottom:8mm;border-top:.2mm solid #111;padding-top:2.2mm;display:grid;grid-template-columns:1fr auto;gap:6mm;align-items:end}\n.foot .ai{display:flex;gap:2.4mm;align-items:flex-start}\n.foot .badge{flex-shrink:0;border:.25mm solid #111;font-weight:800;font-size:7.2pt;padding:.4mm 1.8mm}\n.foot .ai p{font-size:6.8pt;color:#555;line-height:1.45}\n.foot .maker{display:flex;align-items:center;gap:3.6mm}\n.foot .logos{display:flex;align-items:center;gap:3.2mm}\n.foot .logos .sen{height:5.6mm}.foot .logos .dw{height:5.2mm}\n.foot .who{border-left:.2mm solid #c8c8ce;padding-left:3.6mm;line-height:1.3}\n.foot .who small{display:block;font-size:6.4pt;color:#777}\n.foot .who b{display:block;font-size:8.8pt;letter-spacing:.04em}\n\n/* 공문서형 */\n.doc .dh{display:flex;justify-content:space-between;font-size:7.4pt;color:#555;border-bottom:.2mm solid #111;padding-bottom:1.4mm;gap:4mm}\n.doc .tbox{margin:1.3em 0 1em;border:.5mm solid #111;padding:.9em 0 .8em;text-align:center;position:relative}\n.doc .tbox::after{content:\"\";position:absolute;inset:.8mm;border:.15mm solid #111;pointer-events:none}\n.doc .tbox h1{font-family:var(--serif);font-size:2.16em;font-weight:700;letter-spacing:.02em;line-height:1.25}\n.doc .tbox p{font-size:.95em;color:#333;margin-top:.15em}\n.doc h2{font-size:1.15em;font-weight:800;margin:1.15em 0 .5em;display:flex;align-items:baseline;gap:.6em}\n.doc h2 small{font-weight:500;font-size:.72em;color:#777;margin-left:auto;white-space:nowrap}\ntable.t{width:100%;border-collapse:collapse;border-top:.45mm solid #111;border-bottom:.3mm solid #111;font-size:.95em}\ntable.t th{background:var(--hd);font-weight:700;font-size:.93em;padding:.4em .6em;border-bottom:.2mm solid #111;border-left:.15mm solid #bfc3ca;text-align:center}\ntable.t td{padding:.42em .65em;border-top:.15mm solid #d2d5db;border-left:.15mm solid #d2d5db;vertical-align:middle;line-height:1.42}\ntable.t tr>*:first-child{border-left:0}\ntable.t td.c{text-align:center}\ntable.t td.k{background:#f6f7f9;font-weight:700;text-align:center;width:22mm;font-size:.95em;white-space:nowrap}\ntable.t tr.on td.g{font-weight:700}\ntable.t tr.on .mk{color:var(--c)}\ntable.t tr.off td{color:#a9abb1}\ntable.t tr.off .p{color:#b5b8c0}\ntable.t .why{display:block;font-size:.84em;color:var(--c);font-weight:600}\ntable.t tr.off .why{color:#a9abb1;font-weight:400}\n.mk{font-size:1.1em;line-height:1}\n.stages{display:grid;grid-template-columns:1fr 1fr 1fr;margin-top:.2em}\n.stg{position:relative;border:.3mm solid #111;padding:.6em 1em .7em 1.6em;min-height:5.6em}\n.stg+.stg{border-left:0}\n.stg::after{content:\"\";position:absolute;right:-2.9mm;top:50%;width:5mm;height:5mm;background:#fff;border-top:.3mm solid #111;border-right:.3mm solid #111;transform:translateY(-50%) rotate(45deg);z-index:1}\n.stg.hd::after{background:var(--cs)}\n.stg:last-child::after{display:none}\n.stg h4{font-size:1.02em;font-weight:800;display:flex;gap:.45em;align-items:baseline}\n.stg h4 em{font-style:normal;font-size:.8em;color:#777;font-weight:500}\n.stg h4 .n{display:inline-grid;place-items:center;width:1.45em;height:1.45em;border-radius:50%;background:var(--c);color:#fff;font-size:.75em;flex:none;transform:translateY(-.08em)}\n.stg ul{list-style:none;margin-top:.3em;font-size:.92em}\n.stg li{padding-left:.85em;text-indent:-.85em}\n.stg li::before{content:\"- \"}\n.stg.hd{background:var(--cs)}\n\n/* 도식형 */\n.dia .top2{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:.5mm solid #111;padding-bottom:.7em;gap:6mm}\n.dia .top2 .k{font-size:.82em;letter-spacing:.28em;color:#777}\n.dia .top2 h1{font-family:var(--serif);font-size:2.4em;font-weight:700;line-height:1.2;margin-top:.2em}\n.dia .top2 .r{text-align:right;font-size:.92em;color:#444;line-height:1.5;max-width:72mm}\n.dia .top2 .r b{display:block;font-size:1.14em;color:#111}\n.dia h2{font-size:1.12em;font-weight:800;margin:1.15em 0 .55em;display:flex;align-items:baseline;gap:.6em}\n.dia h2 .no{font-family:var(--serif);color:var(--c)}\n.dia h2 small{margin-left:auto;font-weight:500;font-size:.72em;color:#777;white-space:nowrap}\nsvg.map{width:100%;height:auto;display:block}\n.vals{display:grid;grid-template-columns:repeat(5,1fr);gap:.6em;text-align:center}\n.vals .ring{width:5.8em;height:5.8em;border-radius:50%;margin:0 auto;display:grid;place-items:center;border:.35mm solid #111;font-weight:800;font-size:.98em}\n.vals .on .ring{background:var(--c);border-color:var(--c);color:#fff}\n.vals .half .ring{background:linear-gradient(90deg,var(--c) 50%,#fff 50%);border-color:var(--c)}\n.vals .half .ring span{background:#fff;padding:0 .3em;border-radius:.2em}\n.vals .off .ring{border-style:dashed;border-color:#c4c6cc;color:#b0b2b8}\n.vals p{font-size:.84em;color:#444;margin-top:.35em;line-height:1.35}\n.vals .off p{color:#aaa}\n.vals .dt{margin-top:.2em;font-size:.78em;color:var(--c);font-weight:700}\n.vals .off .dt{color:#b5b8c0}\n.oxg{display:grid;grid-template-columns:1fr 1fr;border-top:.45mm solid #111;border-bottom:.3mm solid #111}\n.oxg>div{padding:.6em 1em}\n.oxg>div+div{border-left:.2mm solid #111}\n.oxg h4{font-size:1.02em;font-weight:800;display:flex;align-items:center;gap:.55em;margin-bottom:.3em}\n.oxg h4 b{display:inline-grid;place-items:center;width:1.6em;height:1.6em;border-radius:50%;font-size:.9em;color:#fff}\n.oxg .o h4 b{background:var(--c)}.oxg .x h4 b{background:#111}\n.oxg li{list-style:none;font-size:.94em;padding:.22em 0;border-top:.15mm dotted #c9ccd2}\n.oxg li:first-child{border-top:0}\n.ckg{display:grid;grid-template-columns:1fr 1fr;gap:.35em 2em;font-size:.94em}\n.ckg div{display:flex;gap:.6em}\n.ckg i{flex:none;width:1.05em;height:1.05em;border:.25mm solid #333;margin-top:.22em}\n.rules{display:grid;grid-template-columns:repeat(3,1fr);border:.3mm solid #111}\n.rules>div{padding:.65em .9em;text-align:center}\n.rules>div+div{border-left:.2mm solid #111}\n.rules small{display:block;font-size:.8em;color:#777;font-weight:700;letter-spacing:.1em}\n.rules b{display:block;font-size:1.2em;margin-top:.15em;font-family:var(--serif);font-weight:700}\n\n/* 흐름도 붙임 */\n.tl{list-style:none;margin-top:1.2em;position:relative}\n.tl::before{content:\"\";position:absolute;left:1.05em;top:1em;bottom:2em;width:.25mm;background:#111}\n.tl li{display:grid;grid-template-columns:2.8em 1fr 1.1fr;gap:0 1.2em;padding:0 0 1.05em;position:relative}\n.tl .dot{width:2.1em;height:2.1em;border-radius:50%;background:#fff;border:.3mm solid #111;display:grid;place-items:center;font-size:.8em;font-weight:700;position:relative;z-index:1}\n.tl li.y .dot{background:var(--c);border-color:var(--c);color:#fff}\n.tl li.end .dot{background:#111;border-color:#111;color:#fff}\n.tl .q small{display:block;font-size:.8em;color:#888}\n.tl .q b{font-size:1.08em}\n.tl .q .a{display:block;margin-top:.1em;color:var(--c);font-weight:700}\n.tl li.n .q .a{color:#555}\n.tl .o{font-size:.96em;padding-top:.15em}\n.tl .o .got::before{content:\"→ \";color:var(--c);font-weight:700}\n.tl li.n .o .got{color:#888}\n.tl .o .alt{color:#ababb1;margin-top:.25em;font-size:.9em}\n.tl .o .alt::before{content:\"⋯ \"}\n.fl-note{font-size:.88em;color:#777}\n\n@media (max-width:1040px){.sg{grid-template-columns:minmax(0,1fr)}.ask{position:static}}\n@media (max-width:640px){.qc{padding:24px 20px 20px;min-height:0}.qc h3{font-size:21px}.fields .row3{grid-template-columns:1fr}.stage{padding:10px;border-radius:16px}}\n@media print{\n  \n  .ask,.pv-head,.pv-note,.toast{display:none!important}\n  .sg{display:block}\n  .stage{padding:0;background:none;border-radius:0;display:block}\n  .pbox{width:auto!important;height:auto!important;break-after:page}\n  .pbox:last-child{break-after:auto}\n  .sheet{transform:none!important;box-shadow:none}\n  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}\n}\n\n.pv-head .grp{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.pv-head .sp{flex:1}\n.pv-note{font-size:12.5px;color:var(--faint);margin-top:10px;text-align:center}\n"+'</style>'+"\n<div class=\"sg\">\n  <section class=\"ask\" aria-label=\"질문\"><div id=\"card\"></div><div class=\"trail\" id=\"trail\" aria-label=\"지나온 질문\"></div></section>\n  <section class=\"pv\" aria-label=\"미리보기\">\n    <div class=\"pv-head\">\n      <div class=\"seg\" role=\"group\" aria-label=\"양식\"><button type=\"button\" data-style=\"doc\" aria-pressed=\"true\">공문서형</button><button type=\"button\" data-style=\"dia\" aria-pressed=\"false\">도식형</button></div>\n      <label class=\"chk\"><input type=\"checkbox\" id=\"flowOn\">흐름도 붙임</label>\n      <span class=\"sp\"></span>\n      <div class=\"grp\"><button class=\"btn\" type=\"button\" id=\"copyTxt\">글로 복사</button><button class=\"btn\" type=\"button\" id=\"copyAi\">AI에 줄 지침 복사</button><button class=\"btn\" type=\"button\" id=\"reset\">처음부터</button><button class=\"btn main\" type=\"button\" id=\"print\">인쇄 · PDF</button></div>\n    </div>\n    <div class=\"stage\" id=\"stage\"></div>\n    <p class=\"pv-note\">인쇄 창에서 「PDF로 저장」을 고르면 파일로 받습니다. 답한 내용은 이 브라우저에만 남습니다.</p>\n  </section>\n</div>\n<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n";
(function(){const ms=document.createElement('style');ms.textContent='@media (max-width:640px){.pv-head{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center}.pv-head .sp{display:none}.pv-head .grp{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:8px}.pv-head .grp .btn{justify-content:center;padding:9px 8px;font-size:13px}.pv-head .grp .btn.main{padding:9px 8px}.pv-note{font-size:11.5px}.qc{border-radius:22px}.qc .qn{margin-top:14px}.choice{margin-top:16px;gap:8px}.choice button{padding:12px 14px;font-size:15px;border-radius:15px}.choice button small{font-size:12px}.trail button{font-size:12px}}';root.appendChild(ms);})();
function printStd(){ document.body.classList.add('pstd'); render(); window.print(); }
addEventListener('afterprint',()=>document.body.classList.remove('pstd'));
function start(){
/* ─────────────────────────────────────────────
   근거: 서울특별시교육청 「AI·에듀테크 공교육 도입 및 활용 가이드라인 v1.0」
   공식 게시: 창의미래교육과 부서업무방 (2025. 12. 20.)
   쪽수는 본책 쪽수(원문 대조 2026. 11. 22.)
   ───────────────────────────────────────────── */
const SRC_URL='https://buseo.sen.go.kr/buseo/bu10/user/bbs/BD_selectBbs.do?q_bbsSn=1240&q_bbsDocNo=20251220202229742';
const SRC_NAME='서울특별시교육청 「AI·에듀테크 공교육 도입 및 활용 가이드라인 v1.0」';
const LV={ele:'초등학교',mid:'중학교',high:'고등학교'};
const LVS={ele:'초등학생',mid:'중학생',high:'고등학생'};
const VALUES=['주도성','합목적성','포용성','안전성','투명성'];
const VDESC={주도성:'최종 판단은 사람',합목적성:'교육에 도움 될 때만',포용성:'모두가 함께',안전성:'나와 남을 지킴',투명성:'쓴 것을 밝힘'};
const on=o=>({st:'on',...o}), base=o=>({st:'base',...o}), off=o=>({st:'off',...o});
const A=(S,id)=>S.a[id];

/* ══════════ 대상별 내용 ══════════ */
const AUD={
teacher:{
  label:'교사', k:'교', sub:'수업·평가·업무·도구 만들기 — 교사 핵심 가이드 7 (p.72)',
  title:'나의 생성형 AI 사용 지침', kicker:'MY GENERATIVE AI GUIDELINE',
  gTitle:()=>'교사 핵심 가이드', gPg:()=>'p.72', stgPg:'p.38',
  stgNames:[['활용 전','준비'],['활용 중','검증'],['활용 후','성찰']],
  text:{t:'무엇을 만들거나 어디에 쓰나요?',h:'지침서 맨 위에 그대로 들어갑니다.',
    f:[['name','이름','예) 달 모양 관찰 도우미'],['desc','한두 줄 설명','예) 학생이 관찰한 달 모양을 올리면 AI가 다음 관찰 때 볼 점을 질문으로 돌려주는 수업용 웹앱','ta'],['users','쓰는 사람','예) 중학교 3학년 학생']]},
  who:{f:[['school','학교','예) ○○중학교'],['wname','이름','예) 홍길동']]},
  sign:['작성자'],
  qs:[
    {id:'t_make',t:'수업 도구나 자료를 직접 만드나요?',h:'바이브코딩으로 만드는 웹앱, 학습지, 수업 자료 등',ref:'p.75',y:'원칙 2·4 진하게 — 충분히 시험, 누구나 쓰는 화면',n:'원칙 2는 늘 지킴으로'},
    {id:'t_stu',t:'학생이 AI나 만든 도구를 직접 쓰나요?',h:'학생 화면에 AI의 답이 바로 보이는 경우',ref:'p.33·72',y:'원칙 3·6 진하게 — 검증의 대상, 안전한 사용 준비',n:'원칙 6은 해당 없음으로'},
    {id:'t_age',t:'만 14세 미만 학생이 있나요?',h:'대부분의 범용 AI는 만 13~14세 이상이 대상입니다.',ref:'p.33·35',show:S=>A(S,'t_stu')==='o'&&S.lv!=='high',sub:'t_stu',y:'원칙 6에 연령·약관 확인을 더함',n:'연령 확인 문장은 빠짐'},
    {id:'t_info',t:'학생 개인정보가 AI나 도구에 들어가나요?',h:'이름, 학번, 성적, 행동 특성, 사진 같은 정보입니다.',ref:'p.72',y:'원칙 5 진하게 — 넣지 않거나 익명화',n:'원칙 5는 「해당 없음」으로 흐리게'},
    {id:'t_kinds',type:'multi',t:'어떤 정보가 들어가나요?',h:'여러 개 고를 수 있습니다.',ref:'p.72·75',show:S=>A(S,'t_info')==='o',sub:'t_info',
      opts:['이름','학번','성적','행동 특성','사진','전화번호·주소']},
    {id:'t_eval',t:'결과가 과제·평가·생활기록부에 쓰이나요?',h:'학생 결과물을 평가하거나 기록에 반영하는 경우',ref:'p.74',y:'원칙 7 진하게 — 허용 범위를 미리 알림',n:'허용 범위 안내는 빠짐'},
    {id:'t_pub',t:'만든 것을 공개하거나 다른 사람과 나누나요?',h:'누리집에 올리기, 동료 교사와 나누기, 학부모에게 보내기',ref:'p.17',y:'원칙 7에 AI 활용 표시를 더함',n:'AI 활용 표시는 기본으로만'},
    {id:'t_admin',t:'행정 문서나 안내문에도 쓰나요?',h:'가정통신문, 공문 초안, 업무 정리 등',ref:'p.75',y:'원칙 1에 사실 대조를 더함',n:'원칙 1은 늘 지킴으로'}
  ],
  derive(S){
    const lv=S.lv, mk=A(S,'t_make')==='o', st=A(S,'t_stu')==='o', age=st&&(A(S,'t_age')==='o'||(lv==='ele'&&A(S,'t_age')!=='x')),
      info=A(S,'t_info')==='o', kinds=(A(S,'t_kinds')||[]), ev=A(S,'t_eval')==='o', pub=A(S,'t_pub')==='o', adm=A(S,'t_admin')==='o';
    const kd=kinds.length?kinds.join('·'):'이름·학번·성적 등';
    return [
      {v:['주도성'],n:'1. 최종 결정권은 교사에게',m:'최종 결정은 교사',
        ...(adm?on({why:'행정 문서에도 쓰기 때문에',t:'AI의 결과는 참고 자료로만 쓰고, 공신력 있는 자료와 대조해 사실을 확인한 뒤 직접 고쳐 쓴다.',pg:'p.72·75',
          o:[['행정 문서는 공신력 있는 자료와 대조한다','p.75']],x:[['교사의 판단과 책임을 AI에 맡기지 않는다','p.75']],ck:[['공신력 있는 자료와 대조해 사실을 확인했다','p.75']],stg:[[2,'사실 대조·직접 고쳐 쓰기','p.75']]})
          :base({t:'AI가 제안하는 내용은 참고 자료로만 쓰고, 직접 검토·검증한 뒤 활용한다.',pg:'p.72',x:[['AI의 제안을 검토 없이 그대로 쓰지 않는다','p.72']]}))},
      {v:['합목적성'],n:'2. 편리함보다 교육적 타당성',m:'쓰기 전 여러 번 시험',
        ...(mk?on({why:'도구를 직접 만들기 때문에',t:'도입 전 결과물의 타당성과 편향성을 충분히 테스트한다.',pg:'p.75',
          o:[['도입 전에 여러 번 시험해 본다','p.75']],ck:[['도구의 답을 여러 번 시험해 편향을 봤다','p.75']],stg:[[0,'여러 번 시험해 편향 점검','p.75']]})
          :base({t:'기술의 편리함보다 교육적 타당성과 학습 효과를 먼저 따져 도구를 고른다.',pg:'p.72'}))},
      {v:['주도성'],n:'3. AI의 한계 인식·전문성',m:'AI 답은 검증의 대상',
        ...(st?on({why:'학생이 AI의 답을 직접 받기 때문에',
          t:{ele:'놀이·관찰·비교로 학생이 AI의 원리와 한계를 직접 발견하게 한다.',mid:'학생이 AI의 답을 정답이 아닌 ‘검증의 대상’으로 보게 한다.',high:'AI 결과의 오류 가능성을 짚고, 학생이 교차 검증하게 한다.'}[lv],
          pg:{ele:'p.73',mid:'p.33',high:'p.17'}[lv],
          o:[['AI의 답을 학생과 함께 따져 본다','p.33']],x:[['AI의 답을 정답처럼 보여 주지 않는다','p.33']],ck:[['학생이 AI 오류를 찾아보는 활동을 넣었다','p.35']],stg:[[1,'AI 오류 찾기 활동','p.35']]})
          :base({t:'생성형 AI의 특성·한계·윤리 쟁점을 먼저 이해한다.',pg:'p.72'}))},
      {v:['포용성'],n:'4. 교육적 불평등 방지',m:'누구나 쓰는 화면',
        ...((mk||st)?on({why:mk?'학생이 쓸 도구를 만들기 때문에':'학생이 함께 쓰기 때문에',
          t:mk?'모든 학생이 직관적으로 쓸 수 있는 화면과 안내를 만든다.':'기기·역량 차이가 학습 격차로 이어지지 않게 대안을 함께 준비한다.',pg:mk?'p.75':'p.72',
          o:[[mk?'누구나 쓸 수 있는 화면과 안내를 만든다':'기기가 없는 학생을 위한 대안을 준비한다',mk?'p.75':'p.72']]})
          :off({why:'학생이 직접 쓰지 않는 작업',pg:'p.72',q:['t_make','t_stu'],bt:'기기·역량 차이가 학습 격차로 이어지지 않게 한다.'}))},
      {v:['안전성'],n:'5. 학생 개인정보 입력 금지',m:'개인정보 익명화',
        ...(info?on({why:'학생 정보가 들어가기 때문에',t:`${kd}은(는) 넣지 않고, 꼭 필요하면 알아볼 수 없게 익명화한 뒤 쓴다.`,pg:'p.72·75',
          x:[[`${kd}을(를) 그대로 넣지 않는다`,'p.72']],ck:[['개인 식별 정보를 지우거나 익명화했다','p.75']],stg:[[0,'개인정보 익명화','p.75']]})
          :off({why:'학생 정보를 다루지 않는 작업',pg:'p.72',q:['t_info'],bt:'학생의 이름·학번·성적 등 개인 식별 정보는 넣지 않는다.'}))},
      {v:['안전성'],n:'6. 안전한 사용 미리 준비',m:'연령·약관부터 확인',
        ...(st?on({why:age?'만 14세 미만 학생이 쓰기 때문에':'학생이 직접 쓰기 때문에',
          t:age?'만 14세 미만 학생의 직접 사용 제한을 알고, 연령·약관을 확인해 교육용 AI를 먼저 고른다.':'안전한 경로로 접속하게 하고, 유해 정보 차단을 미리 확인한다.',pg:age?'p.33·35':'p.72',
          o:[['접속 경로와 유해 정보 차단을 미리 확인한다','p.72']],x:age?[['만 14세 미만에게 범용 AI를 바로 쓰게 하지 않는다','p.33']]:[],
          ck:age?[['학생 연령과 서비스 약관을 확인했다','p.35']]:[['유해 정보 차단을 미리 확인했다','p.72']],stg:[[0,age?'연령·약관 확인':'접속 경로 점검',age?'p.35':'p.72'],[1,'실시간 순회 지도','p.33']]})
          :off({why:'학생이 직접 쓰지 않는 작업',pg:'p.72',q:['t_stu'],bt:'학생이 쓸 때는 안전한 경로와 유해 정보 차단을 미리 확인한다.'}))},
      {v:['투명성'],n:'7. 명확한 기준 안내',m:ev?'범위 안내 · AI 표시':'AI 활용 표시',
        ...((ev||pub)?on({why:ev&&pub?'평가에 쓰이고, 공개하기 때문에':ev?'과제·평가에 쓰이기 때문에':'공개하거나 나누기 때문에',
          t:[ev&&'활용 범위와 기준을 학생에게 미리 안내한다.',pub&&'결과물에 생성형 AI를 활용했다는 사실과 오류 가능성을 밝힌다.'].filter(Boolean).join(' '),pg:ev&&pub?'p.72·17':ev?'p.72·74':'p.17',
          o:[ev&&['활용 범위를 미리 알린다','p.72'],pub&&['결과물에 AI 활용을 표시한다','p.17']].filter(Boolean),ck:[ev&&['AI 활용 범위를 학생에게 미리 알렸다','p.72'],pub&&['결과물에 「생성형 AI 활용」을 표시했다','p.17']].filter(Boolean),stg:[ev&&[0,'활용 범위·기준 안내','p.72'],pub&&[2,'AI 활용 표시하고 공개','p.17']].filter(Boolean)})
          :base({t:'AI 결과물의 오류 가능성을 분명히 짚어 준다.',pg:'p.17'}))}
    ];
  },
  stgDefault:[['수업 목표와 맞는지 검토','p.17'],['결과를 직접 검토·검증','p.72'],['실제 학습 성장 점검','p.17']]
},

student:{
  label:'학생', k:'학', sub:'과제·탐구·시험 — 학교급별 학생 핵심 가이드 (p.62~71)',
  title:'나의 생성형 AI 사용 약속', kicker:'MY GENERATIVE AI PROMISE',
  gTitle:S=>`${LVS[S.lv]} 핵심 가이드`, gPg:S=>({ele:'p.63',mid:'p.66',high:'p.69'}[S.lv]), stgPg:'p.40·47·54',
  stgNames:[['생각하고 준비하기',''],['확인하고 검증하기',''],['기록하고 책임지기','']],
  text:{t:'AI를 어디에 쓰나요?',h:'약속서 맨 위에 그대로 들어갑니다.',
    f:[['name','어디에','예) 과학 탐구 보고서'],['desc','무엇을 하나요?','예) 우리 동네에서 관찰한 달 모양을 기록하고 까닭을 조사한다','ta']]},
  who:{f:[['school','학년·반','예) 3학년 2반'],['wname','이름','예) 홍길동']]},
  sign:['학생','보호자'],
  qs:[
    {id:'s_ok',t:'선생님이 AI를 써도 된다고 하신 활동인가요?',h:'허용 범위는 선생님께 미리 안내받습니다.',ref:'p.47',y:'원칙 1 — 허락된 범위에서 쓰기',n:'원칙 1 — 먼저 선생님께 여쭤보기'},
    {id:'s_eval',t:'과제나 평가로 제출하나요?',h:'보고서, 발표 자료, 수행평가 등',ref:'p.66',y:'원칙 6 진하게 — 도움받은 부분 밝히기',n:'원칙 6은 늘 지킴으로'},
    {id:'s_fact',t:'사실이나 자료, 수치를 찾는 데 쓰나요?',h:'AI는 그럴듯한 거짓말(환각)을 할 수 있어요.',ref:'p.66',y:'원칙 3 진하게 — 교과서·공식 자료로 다시 확인',n:'원칙 3은 늘 지킴으로'},
    {id:'s_idea',t:'아이디어를 넓히거나 질문을 주고받는 데 쓰나요?',h:'토론 상대처럼 쓰는 경우',ref:'p.66',y:'원칙 4 진하게 — 좋은 질문 이어 가기',n:'원칙 4는 늘 지킴으로'},
    {id:'s_info',t:'내 이름이나 사진, 친구 정보가 들어갈 수 있나요?',h:'이름, 주소, 학교, 전화번호, 얼굴 사진 등',ref:'p.47',y:'원칙 5 진하게 — 넣지 않기',n:'원칙 5는 늘 지킴으로'},
    {id:'s_feel',t:'고민이나 기분을 AI와 이야기한 적이 있나요?',h:'솔직하게 답해도 괜찮아요.',ref:'p.66',y:'원칙 5에 사람과 마음 나누기를 더함',n:'—'}
  ],
  derive(S){
    const lv=S.lv, ok=A(S,'s_ok'), ev=A(S,'s_eval')==='o', fa=A(S,'s_fact')==='o', id=A(S,'s_idea')==='o', inf=A(S,'s_info')==='o', fe=A(S,'s_feel')==='o';
    const P={ele:'p.63',mid:'p.66',high:'p.69'}[lv];
    const N={
      ele:['1. ‘왜’ 쓰는지 말하기','2. 내 생각을 먼저','3. AI가 틀릴 수 있음을 알기','4. 내 생각을 더 크게','5. 나의 정보와 비밀 지키기','6. 도움받았으면 정직하게'],
      mid:['1. 활용 이유와 범위 설명','2. 먼저 정리하고 질문 설계','3. 오류·편향을 찾아 비교','4. 좋은 질문으로 생각 확장','5. 개인정보·정서적 거리','6. AI 활용 부분을 구분해 밝힘'],
      high:['1. 목적과 범위를 스스로 정하기','2. 먼저 시도하고 나만의 통찰','3. 한계를 분석하고 교차 검증','4. 사고의 범위와 깊이 확장','5. 데이터 보안과 정서적 자립','6. 활용 사실 공개·학술적 정직']}[lv];
    return [
      {v:['합목적성'],n:N[0],m:ok==='x'?'먼저 선생님께 여쭤보기':'허락된 범위에서',
        ...(ok==='x'?on({why:'아직 허락받지 않은 활동이라서',t:'쓰기 전에 선생님께 AI를 써도 되는지, 어디까지 되는지 먼저 여쭤본다.',pg:'p.47',o:[['허용 범위를 선생님께 먼저 여쭤본다','p.47']],x:[['허락 없이 AI를 쓰지 않는다','p.48']],stg:[[0,'허용 범위 먼저 묻기','p.47']]})
          :on({why:ok==='o'?'선생님이 허락하신 활동이라서':'활동을 시작하기 전에',t:{ele:'이 활동에 AI가 정말 도움이 될지 먼저 생각하고 쓴다.',mid:'숙제를 빨리 끝내려고가 아니라, 궁금한 것을 탐구하려고 쓴다.',high:'어떤 목적으로 어디까지 쓸지 스스로 정하고, 결과에 책임진다.'}[lv],pg:P,
            ck:[['선생님이 허락하신 범위 안에서 썼다','p.48']],stg:[[0,'왜 쓰는지 스스로 묻기',P]]}))},
      {v:['주도성'],n:N[1],m:'내 생각을 먼저',...base({t:{ele:'AI에게 묻기 전에 내가 아는 것과 내 생각을 공책에 먼저 적는다.',mid:'AI를 쓰기 전에 내 생각과 모르는 것을 먼저 적고, 질문을 설계한다.',high:'묻기 전에 나의 가설과 논리 구조를 먼저 세우고, 결과물에 나만의 해석을 더한다.'}[lv],pg:P,
        o:[['AI를 쓰기 전에 내 생각을 먼저 적는다',P]],ck:[['AI를 쓰기 전에 내 생각을 먼저 적었다',P]],stg:[[0,'내 생각 먼저 적기',P]]})},
      {v:['주도성'],n:N[2],m:'다시 확인하기',
        ...(fa?on({why:'사실·자료를 찾는 데 쓰기 때문에',t:{ele:'AI가 알려 준 내용은 책을 찾아보거나 선생님께 여쭤 한 번 더 확인한다.',mid:'AI의 답을 교과서나 공식 자료로 한 번 더 확인한다.',high:'수치·인물·사건을 교과서, 원본, 공신력 있는 기관 자료로 교차 검증한다.'}[lv],pg:P,
          o:[['AI의 답을 교과서·공식 자료로 다시 확인한다',P]],x:[['AI의 답을 그대로 믿지 않는다',P]],ck:[['AI의 답을 교과서나 공식 자료로 확인했다',P]],stg:[[1,'공식 자료로 다시 확인',P]]})
          :base({t:'AI는 그럴듯한 거짓말(환각)을 할 수 있음을 기억한다.',pg:P}))},
      {v:['주도성'],n:N[3],m:'좋은 질문 이어 가기',
        ...(id?on({why:'생각을 넓히는 데 쓰기 때문에',t:{ele:'AI의 결과를 그대로 쓰지 않고, 내 경험과 생각을 더해 나만의 결과물을 만든다.',mid:'“왜 그럴까?”, “다른 방법은 없을까?”처럼 이어서 묻는다.',high:'“내 생각에 반론을 제시해 줘”처럼 심화 질문으로 생각의 범위를 넓힌다.'}[lv],pg:P,
          o:[['“왜 그럴까?”처럼 이어서 묻는다',P]],stg:[[1,'다른 관점 묻기',P]]})
          :base({t:'정답만 달라고 하지 않고 내 생각을 키우는 데 쓴다.',pg:P}))},
      {v:['안전성'],n:N[4],m:'나와 친구 정보 지키기',
        ...((inf||fe)?on({why:inf&&fe?'정보가 들어갈 수 있고, 고민도 나누어 봤기 때문에':inf?'내 정보나 친구 정보가 들어갈 수 있어서':'고민을 AI와 나누어 봤기 때문에',
          t:[inf&&'나와 친구의 이름, 연락처, 주소, 얼굴 사진은 넣지 않는다.',fe&&'속상하거나 힘든 일은 AI보다 가족, 선생님, 친구와 나눈다.'].filter(Boolean).join(' '),pg:inf?'p.47·'+P.slice(2):P,
          x:[inf&&['나와 친구의 이름·사진을 넣지 않는다','p.47'],fe&&['힘든 마음을 AI에게만 털어놓지 않는다',P]].filter(Boolean),ck:[inf&&['개인정보를 넣지 않았다','p.47']].filter(Boolean),stg:[[2,'로그아웃·계정 지키기','p.48']]})
          :base({t:'내 정보와 비밀은 AI에게 말하지 않는다.',pg:P}))},
      {v:['투명성'],n:N[5],m:'도움받은 부분 밝히기',
        ...(ev?on({why:'과제·평가로 제출하기 때문에',t:{ele:'어느 부분이 AI의 것이고 어느 부분이 나의 것인지 정직하게 밝힌다.',mid:'쓴 AI와 도움받은 부분을 밝힌다. AI의 답을 내가 쓴 것처럼 내면 표절이다.',high:'어떤 단계에서 어떤 AI를 썼는지, 프롬프트까지 기록해 밝힌다.'}[lv],pg:P,
          o:[['도움받은 부분을 결과물에 밝힌다',P]],x:[['AI의 답을 내가 쓴 것처럼 내지 않는다',P]],ck:[['AI의 도움을 받은 부분을 결과물에 밝혔다',P]],stg:[[2,'도움받은 부분 표시',P]]})
          :base({t:'AI의 도움을 받았다면 숨기지 않는다.',pg:P}))}
    ];
  },
  stgDefault:[['내 생각 먼저 적기','p.47'],['결과를 그대로 믿지 않기','p.47'],['배운 점 돌아보기','p.48']]
},

parent:{
  label:'학부모', k:'부', sub:'가정에서의 규칙과 대화 — 학부모 핵심 가이드 (p.76~80)',
  title:'우리 집 생성형 AI 사용 약속', kicker:'OUR FAMILY AI PROMISE',
  gTitle:()=>'학부모 핵심 가이드', gPg:()=>'p.76', stgPg:'p.76·77',
  stgNames:[['쓰기 전','함께 정하기'],['쓰는 동안','지켜보기'],['쓰고 나서','이야기 나누기']],
  text:{t:'자녀는 AI를 어디에 쓰나요?',h:'우리 집 규칙도 함께 적어 주세요(p.76 「언제, 어디서, 얼마나」).',
    f:[['name','어디에','예) 숙제와 탐구 과제'],['when','언제','예) 스스로 먼저 해 본 뒤','r'],['place','어디서','예) 거실 컴퓨터에서','r'],['much','얼마나','예) 하루 30분까지','r']]},
  who:{f:[['school','자녀','예) 2학년 ○○○'],['wname','보호자','예) 보호자 이름']]},
  sign:['자녀','보호자'],
  qs:[
    {id:'p_hw',t:'자녀가 숙제나 공부에 AI를 쓰나요?',h:'',ref:'p.76',y:'원칙 1·2 진하게 — 먼저 스스로, 과정 칭찬',n:'원칙 1·2는 늘 지킴으로'},
    {id:'p_gen',t:'자녀가 챗봇 같은 범용 AI를 직접 쓰나요?',h:'서비스마다 만 13세 또는 만 14세 이상으로 연령 제한이 다릅니다.',ref:'p.77',y:'원칙 4 진하게 — 연령 제한·개인정보 방침 확인',n:'연령 확인 문장은 빠짐'},
    {id:'p_age',t:'자녀가 만 14세 미만인가요?',h:'만 14세 미만은 보호자 동의가 필수입니다.',ref:'p.77',show:S=>A(S,'p_gen')==='o'&&S.lv!=='high',sub:'p_gen',y:'원칙 4에 보호자 동의를 더함',n:'—'},
    {id:'p_alone',t:'혼자 방에서 오래 쓰는 편인가요?',h:'',ref:'p.76·77',y:'원칙 4에 사용 규칙을 더함',n:'—'},
    {id:'p_feel',t:'자녀가 고민이나 기분을 AI와 이야기하나요?',h:'',ref:'p.76',y:'원칙 4에 대화 시간을 더함',n:'—'},
    {id:'p_school',t:'학교의 AI 활용 기준을 알고 있나요?',h:'학교에서 보낸 안내문이나 선생님 안내',ref:'p.76',y:'원칙 5 — 가정에서도 같은 기준으로',n:'원칙 5 — 학교 기준부터 확인'}
  ],
  derive(S){
    const hw=A(S,'p_hw')==='o', gen=A(S,'p_gen')==='o', age=gen&&(A(S,'p_age')==='o'||(S.lv==='ele'&&A(S,'p_age')!=='x')), al=A(S,'p_alone')==='o', fe=A(S,'p_feel')==='o', sc=A(S,'p_school');
    return [
      {v:['주도성'],n:'1. 스스로 생각하는 힘',m:'먼저 스스로 해 보기',
        ...(hw?on({why:'숙제·공부에 쓰기 때문에',t:'AI 없이 먼저 스스로 시도하게 격려하고, 답을 그대로 베끼지 않게 한다.',pg:'p.76·77',o:[['먼저 스스로 해 보게 격려한다','p.76']],x:[['숙제를 대신 해 주는 도구로 쓰게 두지 않는다','p.18']],stg:[[0,'먼저 스스로 해 보기','p.77']]})
          :base({t:'AI는 학습을 돕는 도구이지, 학습 자체를 대신하지 않음을 알려 준다.',pg:'p.76'}))},
      {v:['합목적성'],n:'2. 학습의 본질과 성장',m:'과정을 칭찬하기',
        ...(hw?on({why:'숙제·공부에 쓰기 때문에',t:'AI의 정답보다 아이가 고민한 과정을 칭찬하고, 도움받은 사실을 솔직히 말하는 분위기를 만든다.',pg:'p.76',o:[['AI의 정답보다 고민한 과정을 칭찬한다','p.76']],stg:[[2,'무엇을 배웠는지 이야기 나누기','p.18']]})
          :base({t:'AI를 배움을 넓히는 도구로 쓰는지 관심을 갖는다.',pg:'p.76'}))},
      {v:['포용성'],n:'3. 편견 없는 시각과 격차 예방',m:'학습 과정 살피기',...base({t:'디지털 도구가 배움의 소외로 이어지지 않도록 학습 과정을 살피고, 다른 사람을 존중하게 지도한다.',pg:'p.76'})},
      {v:['안전성'],n:'4. 안심하고 소통하는 환경',m:age?'연령 제한·보호자 동의':'함께 정한 규칙',
        ...((gen||al||fe)?on({why:[gen&&'범용 AI를 직접 써서',al&&'혼자 오래 쓰는 편이라',fe&&'고민을 AI와 나누어서'].filter(Boolean).join(', '),
          t:[gen&&'쓰는 서비스의 연령 제한과 개인정보 처리 방침을 함께 확인한다.',age&&'만 14세 미만은 보호자 동의가 필수다.',al&&'언제·어디서·얼마나 쓸지 규칙을 함께 만든다.',fe&&'힘든 마음은 가족·친구·선생님과 나누도록 대화 시간을 만든다.'].filter(Boolean).join(' '),
          pg:age?'p.76·77':'p.76',
          o:[gen&&['쓰는 서비스의 연령 제한을 함께 본다','p.76'],al&&['쓰는 시간과 장소를 함께 정한다','p.76'],fe&&['대화 시간을 따로 낸다','p.76']].filter(Boolean),
          x:[age&&['보호자 동의 없이 가입하게 두지 않는다','p.77'],al&&['혼자 방에서 무제한 쓰게 두지 않는다','p.77']].filter(Boolean),
          ck:[gen&&['자녀가 쓰는 AI의 연령 제한을 확인했다','p.77'],al&&['우리 집 사용 규칙을 함께 정했다','p.76']].filter(Boolean),stg:[gen&&[0,'연령 제한·약관 확인','p.77'],[1,'거실처럼 보이는 곳에서','p.77']].filter(Boolean)})
          :base({t:'자녀가 쓰는 AI 서비스의 연령 제한과 개인정보 처리 방침을 함께 확인한다.',pg:'p.76'}))},
      {v:['투명성'],n:'5. 학교 교육 신뢰·정직한 학습',m:sc==='x'?'학교 기준 확인':'학교 기준을 가정에서도',
        ...(sc==='x'?on({why:'학교 기준을 아직 모르기 때문에',t:'학교의 AI 활용 방침부터 확인하고, 그 기준을 가정에서도 지키게 돕는다.',pg:'p.76',o:[['학교의 AI 활용 방침부터 확인한다','p.76']],x:[['학교 기준과 다르게 허락하지 않는다','p.76']],ck:[['학교에서 안내한 AI 기준을 확인했다','p.76']],stg:[[0,'학교 기준 확인','p.76']]})
          :on({why:sc==='o'?'학교 기준을 알고 있기 때문에':'학교와 함께 가기 위해',t:'학교의 AI 활용 방침을 이해하고 가정에서 일관성 있게 지원한다.',pg:'p.76',x:[['학교 기준과 다르게 허락하지 않는다','p.76']],stg:[[2,'학교 기준대로 했는지 돌아보기','p.76']]}))}
    ];
  },
  stgDefault:[['규칙 함께 정하기','p.76'],['쓰는 모습 지켜보기','p.77'],['과정을 칭찬하기','p.76']]
}};

/* ══════════ 상태 ══════════ */
const KEY='psy-guide-aipledge-v3';
let S=fresh(), cur=0, STYLE='doc', FLOW=false;
function fresh(){return {aud:null,lv:null,t:{},a:{}};}
try{const s=JSON.parse(localStorage.getItem(KEY)||'null'); if(s&&s.S){S={...fresh(),...s.S};cur=s.cur||0;STYLE=s.STYLE||'doc';FLOW=!!s.FLOW;}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify({S,cur,STYLE,FLOW}))}catch(e){}}

const $=s=>root.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P=pg=>pg?`<span class="p">${pg}</span>`:'';
const aud=()=>AUD[S.aud||'teacher'];
const lvv=()=>S.lv||'mid';

/* ══════════ 카드 순서 ══════════ */
function steps(){
  const st=[{id:'_aud'},{id:'_lv'},{id:'_text'}];
  if(S.aud) aud().qs.forEach(q=>{ if(!q.show||q.show({...S,lv:lvv()})) st.push(q); });
  st.push({id:'_end'});
  return st;
}
function answered(q){
  if(q.id==='_aud') return !!S.aud; if(q.id==='_lv') return !!S.lv;
  if(q.id==='_text') return !!(S.t.name||'').trim();
  if(q.id==='_end') return false;
  const v=S.a[q.id]; return q.type==='multi'?Array.isArray(v):!!v;
}
const num=(st,q)=>{ if(q.sub){ return String(st.findIndex(s=>s.id===q.sub)+1).padStart(2,'0')+' — 1'; } return String(st.indexOf(q)+1).padStart(2,'0'); };

/* ══════════ 카드 그리기 ══════════ */
function renderCard(anim=true){
  const st=steps(); if(cur>=st.length) cur=st.length-1; if(cur<0) cur=0; const q=st[cur], n=String(cur+1).padStart(2,'0');
  const dots=st.map((s,i)=>`<i class="${i===cur?'n':answered(s)?'d':''}"></i>`).join('');
  let body='', nav='';
  const prevB=`<button class="prev" type="button" data-nav="-1" ${cur?'':'disabled'}>← 이전</button>`;
  if(q.id==='_aud'){
    body=`<div class="qn">${n}</div><h3>누가 쓰는 지침인가요?</h3><p class="h">고른 대상에 맞는 가이드라인 원칙과 질문으로 바뀝니다.</p>
    <div class="choice">${Object.entries(AUD).map(([k,a])=>`<button type="button" data-aud="${k}" aria-pressed="${S.aud===k}"><span class="k">${a.k}</span><span>${a.label}<small>${a.sub}</small></span></button>`).join('')}</div>`;
    nav=`<span class="ref">고르면 바로 다음으로 넘어갑니다</span>`;
  }else if(q.id==='_lv'){
    body=`<div class="qn">${n}</div><h3>${S.aud==='parent'?'자녀는 어느 학교에 다니나요?':S.aud==='student'?'어느 학교에 다니나요?':'어느 학교급인가요?'}</h3><p class="h">학교급마다 가이드라인의 실천 방법이 다릅니다.</p>
    <div class="choice">${Object.entries(LV).map(([k,l],i)=>`<button type="button" data-lv="${k}" aria-pressed="${S.lv===k}"><span class="k">${'초중고'[i]}</span><span>${l}</span></button>`).join('')}</div>`;
    nav=prevB;
  }else if(q.id==='_text'){
    const T=aud().text, rs=T.f.filter(f=>f[3]==='r');
    body=`<div class="qn">${n} · 주관식</div><h3>${T.t}</h3><p class="h">${T.h}</p><div class="fields">`+
      T.f.filter(f=>f[3]!=='r').map(([id,l,ph,t])=>`<div><label for="f-${id}">${l}</label>${t==='ta'?`<textarea id="f-${id}" data-t="${id}" placeholder="${esc(ph)}" maxlength="120">${esc(S.t[id])}</textarea>`:`<input id="f-${id}" data-t="${id}" placeholder="${esc(ph)}" value="${esc(S.t[id])}" maxlength="40">`}</div>`).join('')+
      (rs.length?`<div class="row3">${rs.map(([id,l,ph])=>`<div><label for="f-${id}">${l}</label><input id="f-${id}" data-t="${id}" placeholder="${esc(ph.replace('예) ',''))}" value="${esc(S.t[id])}" maxlength="20" style="font-size:15px"></div>`).join('')}</div>`:'')+`</div>`;
    nav=`${prevB}<button class="go" type="button" data-nav="1">다음 →</button>`;
  }else if(q.id==='_end'){
    const W=aud().who;
    body=`<div class="qn">${n} · 마지막</div><h3>어떤 모양으로 뽑을까요?</h3><p class="h">내용은 같고 모양만 바뀝니다. 뽑은 뒤에도 위에서 바꿀 수 있습니다.</p>
    <div class="thumbs">
      <button type="button" data-style="doc" aria-pressed="${STYLE==='doc'}"><div class="mini"><i style="width:60%;margin:0 auto;height:9px;background:#111"></i><div class="tb"><i class="h"></i><i class="h"></i><i class="h"></i><i></i><i></i><i class="b"></i><i></i><i></i><i class="b"></i></div><div class="tb" style="grid-template-columns:1fr 1fr 1fr"><i></i><i></i><i></i></div></div>공문서형<small>표로 정리 · 결재 문서처럼</small></button>
      <button type="button" data-style="dia" aria-pressed="${STYLE==='dia'}"><div class="mini"><i style="width:50%;height:9px;background:#111"></i><div class="cir"><i class="b"></i><i class="b"></i><i style="background:#d5d7dd"></i><i class="b"></i><i class="b"></i></div><div class="ox"><i></i><i></i></div></div>도식형<small>그림으로 한눈에 · 게시용</small></button>
    </div>
    <label class="opt-line"><span>흐름도 붙임<small>내가 지나온 질문과 답을 두 번째 장으로</small></span><input type="checkbox" data-flow ${FLOW?'checked':''} style="width:20px;height:20px;accent-color:#0b0b0c"></label>
    <div class="fields" style="margin-top:14px"><div class="row3" style="grid-template-columns:1fr 1fr">${W.f.map(([id,l,ph])=>`<div><label for="f-${id}">${l}</label><input id="f-${id}" data-t="${id}" placeholder="${esc(ph.replace('예) ',''))}" value="${esc(S.t[id])}" maxlength="20" style="font-size:15px"></div>`).join('')}</div></div>`;
    nav=`${prevB}<button class="go" type="button" id="doPrint">인쇄 · PDF로 저장</button>`;
  }else if(q.type==='multi'){
    const v=S.a[q.id]||[];
    body=`<div class="qn">${num(st,q)} · 여러 개 고르기</div><h3>${q.t}</h3><p class="h">${q.h}</p>
    <div class="chips">${q.opts.map(o=>`<button type="button" data-multi="${q.id}" data-v="${o}" aria-pressed="${v.includes(o)}">${o}</button>`).join('')}</div>`+peek(q);
    nav=`${prevB}<span class="ref">근거 <b>${q.ref}</b></span><button class="go" type="button" data-nav="1">다음 →</button>`;
  }else{
    const v=S.a[q.id];
    body=`<div class="qn">${num(st,q)}</div><h3>${q.t}</h3>${q.h?`<p class="h">${q.h}</p>`:''}
    <div class="choice">
      <button type="button" data-ox="${q.id}" data-v="o" aria-pressed="${v==='o'}"><span class="k">O</span><span>그렇다<small>${esc(q.y)}</small></span></button>
      <button type="button" data-ox="${q.id}" data-v="x" aria-pressed="${v==='x'}"><span class="k">X</span><span>아니다<small>${esc(q.n==='—'?'해당 문장이 빠집니다':q.n)}</small></span></button>
    </div>`;
    nav=`${prevB}<span class="ref">근거 <b>가이드라인 ${q.ref}</b></span>${v?`<button type="button" data-nav="1">다음 →</button>`:'<span></span>'}`;
  }
  $('#card').innerHTML=`<div class="qc${anim?' anim':''}"><div class="meta"><span>${S.aud?aud().label+'용 · ':''}AI 사용 지침 만들기</span><span class="dots">${dots}</span></div>${body}<div class="nav">${nav}</div></div>`;
  renderTrail(st);
}
function peek(q){ if(q.id!=='t_kinds') return ''; const k=(S.a.t_kinds||[]).join('·')||'이름·학번·성적 등';
  return `<div class="peek"><b>지침서에 이렇게 들어갑니다</b><br>${esc(k)}은(는) 넣지 않고, 꼭 필요하면 알아볼 수 없게 익명화한 뒤 쓴다. <span style="color:var(--c);font-weight:600;font-size:12px">p.72·75</span></div>`;}
function renderTrail(st){
  $('#trail').innerHTML=st.map((s,i)=>{ if(!answered(s)) return '';
    const lab=s.id==='_aud'?AUD[S.aud]?.label:s.id==='_lv'?LV[S.lv]:s.id==='_text'?(S.t.name||'주관식'):s.id==='_end'?'모양':s.type==='multi'?((S.a[s.id]||[]).join('·')||'고르기'):(S.a[s.id]?S.a[s.id].toUpperCase():'?');
    const no=s.id.startsWith('_')?'':(s.sub?num(st,s).replace(' — ','-'):String(st.indexOf(s)+1))+'. ';
    return `<button type="button" data-go="${i}" class="${i===cur?'now':''}">${no.replace(/^0/,'')}<b>${esc(lab||'…')}</b></button>`;}).join('');
}

function go(i){ const st=steps(); cur=Math.max(0,Math.min(st.length-1,i)); save(); renderCard(); }
root.addEventListener('click',e=>{
  const t=e.target.closest('button'); if(!t) return;
  if(t.dataset.aud){ if(S.aud!==t.dataset.aud){ S.aud=t.dataset.aud; S.a={}; } update(); renderCard(false); setTimeout(()=>go(1),180); return; }
  if(t.dataset.lv){ S.lv=t.dataset.lv; update(); renderCard(false); setTimeout(()=>go(2),180); return; }
  if(t.dataset.ox){ S.a[t.dataset.ox]=t.dataset.v; update(); renderCard(false); const idx=steps().findIndex(s=>s.id===t.dataset.ox); setTimeout(()=>go(idx+1),220); return; }
  if(t.dataset.multi){ const a=S.a[t.dataset.multi]||[]; const i=a.indexOf(t.dataset.v); i>=0?a.splice(i,1):a.push(t.dataset.v); S.a[t.dataset.multi]=a; update(); renderCard(false); return; }
  if(t.dataset.nav){ const q=steps()[cur]; if(q.type==='multi'&&!S.a[q.id]) S.a[q.id]=[]; update(); go(cur+(+t.dataset.nav)); return; }
  if(t.dataset.go){ go(+t.dataset.go); return; }
  if(t.dataset.style){ setStyle(t.dataset.style); return; }
  if(t.id==='doPrint'||t.id==='print'){ printStd(); return; }
});
root.addEventListener('change',e=>{ if(e.target.matches('[data-flow],#flowOn')){ FLOW=e.target.checked; $('#flowOn').checked=FLOW; const c=root.querySelector('[data-flow]'); if(c) c.checked=FLOW; save(); render(); } });
root.addEventListener('input',e=>{ const el=e.target; if(el.dataset&&el.dataset.t){ S.t[el.dataset.t]=el.value; save(); render(); renderTrail(steps()); } });
root.addEventListener('keydown',e=>{
  if(e.target.matches('input,textarea')){ if(e.key==='Enter'&&e.target.tagName==='INPUT'){ e.preventDefault(); go(cur+1); } return; }
  const q=steps()[cur];
  if(!q.id.startsWith('_')&&q.type!=='multi'&&/^[oOxX12]$/.test(e.key)){ const v=/^[oO1]$/.test(e.key)?'o':'x'; root.querySelector(`[data-ox="${q.id}"][data-v="${v}"]`)?.click(); }
  else if(e.key==='ArrowLeft') go(cur-1); else if(e.key==='ArrowRight'&&answered(q)) go(cur+1);
});
function setStyle(s){ STYLE=s; root.querySelectorAll('[data-style]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.style===s)); save(); render(); }

/* ══════════ 지침서 만들기 ══════════ */
function data(){
  const a=aud(), Sx={...S,lv:lvv()}, rows=a.derive(Sx).map(r=>r.st==='off'&&r.q&&r.q.some(id=>!S.a[id])?{...r,st:'base',t:r.bt,why:''}:r);
  const pick=(k,max)=>{ const r=[]; ['on','base'].forEach(s=>rows.filter(x=>x.st===s).forEach(x=>(x[k]||[]).forEach(i=>{ if(!r.some(y=>y[0]===i[0])) r.push(i); }))); return r.slice(0,max); };
  const stg=[[],[],[]]; rows.filter(x=>x.st!=='off').forEach(x=>(x.stg||[]).forEach(([i,t,p])=>{ if(stg[i].length<3&&!stg[i].some(s=>s[0]===t)) stg[i].push([t,p]); }));
  stg.forEach((s,i)=>{ if(!s.length) s.push(a.stgDefault[i]); });
  const vals=VALUES.map(v=>{ const rs=rows.filter(r=>r.v[0]===v); const ons=rs.filter(r=>r.st==='on').length, offs=rs.filter(r=>r.st==='off').length;
    return {v,st:!rs.length?'off':ons&&offs?'half':ons?'on':offs===rs.length?'off':'base',gs:rs.map(r=>r.n.split('.')[0]),
      note:!rs.length?'해당 원칙 없음':ons&&offs?'원칙 '+rs.filter(r=>r.st==='off').map(r=>r.n.split('.')[0]).join('·')+'은 해당 없음':''}; });
  const onRows=rows.filter(r=>r.st==='on');
  return {a,rows,ox:{o:pick('o',4),x:pick('x',4)},ck:pick('ck',4),stg,vals,map:(onRows.length?onRows:rows.filter(r=>r.st==='base')).slice(0,6),
    name:(S.t.name||'').trim(),desc:(S.t.desc||'').trim(),users:(S.t.users||'').trim(),
    who:[S.t.school,S.t.wname].map(x=>(x||'').trim()).filter(Boolean).join(' '),wname:(S.t.wname||'').trim(),
    rules:[['언제',S.t.when],['어디서',S.t.place],['얼마나',S.t.much]]};
}
function today(){const d=new Date();return `${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`;}
const ph=(v,p)=>v?esc(v):`<span class="ph">${p}</span>`;
function srcBlock(D){ const sg=D.a.sign.map(s=>`${s}<span>${s==='작성자'?esc(D.wname):''}</span>`).join(' ')+(D.a.sign.length===1?'(서명)':'');
  return `<div class="src"><div class="qr"></div><div><b>출처 — ${SRC_NAME}</b><p>쪽수는 본책 쪽수입니다. QR을 찍으면 교육청 공식 게시글(원문 PDF·e-book)로 연결됩니다.</p></div><div class="sign">${sg}</div></div>`; }
function footer(){
  return `<div class="foot"><div class="ai"><span class="badge">생성형 AI 활용</span><p>양식과 문장 정리에 생성형 AI(Claude)를 활용했습니다.<br>모든 인용은 가이드라인 원문과 대조했습니다.</p></div>
  <div class="maker"><div class="logos"><img class="sen" src="assets/sen_symbol_ko01.png" alt="서울특별시교육청"><img class="dw" src="assets/daewang_logo.png" alt="대왕중학교"></div><div class="who"><small>서울특별시교육청 제2호 교사개발자</small><b>박승연</b></div></div></div>`;
}
const MARK={on:'●',base:'◎',off:'–'};
function docSheet(D){
  const a=D.a, S2={...S,lv:lvv()}, isP=S.aud==='parent', isS=S.aud==='student';
  const info=isP?`
    <tr><td class="k">가 족</td><td>${ph(D.who,'자녀 · 보호자')}</td><td class="k">학 교 급</td><td>${LV[lvv()]}</td></tr>
    <tr><td class="k">쓰 는 곳</td><td colspan="3"><b>${ph(D.name,'어디에 쓰나요')}</b></td></tr>
    <tr><td class="k">우리 집 규칙</td><td colspan="3">${D.rules.map(([k,v])=>`${k} <b>${ph((v||'').trim(),'—')}</b>`).join(' · ')}<span class="p">p.76</span></td></tr>`
    :isS?`
    <tr><td class="k">이 름</td><td>${ph(D.who,'학년·반 · 이름')}</td><td class="k">학 교 급</td><td>${LV[lvv()]}</td></tr>
    <tr><td class="k">쓰 는 곳</td><td colspan="3"><b>${ph(D.name,'어디에 쓰나요')}</b>${D.desc?' — '+esc(D.desc):''}</td></tr>`
    :`
    <tr><td class="k">작 성 자</td><td>${ph(D.who,'학교 · 이름')}</td><td class="k">학 교 급</td><td>${LV[lvv()]}</td></tr>
    <tr><td class="k">대상 작업</td><td colspan="3"><b>${ph(D.name,'작업 이름')}</b>${D.desc?' — '+esc(D.desc):''}</td></tr>
    <tr><td class="k">사 용 자</td><td colspan="3">${ph(D.users,'쓰는 사람')}</td></tr>`;
  return `<article class="sheet doc"><div class="body">
    <div class="dh"><span>${SRC_NAME} 기반</span><span>${today()}</span></div>
    <div class="tbox"><h1>${a.title}</h1>${D.name?`<p>— ${esc(D.name)} —</p>`:''}</div>
    <h2>1. 개요</h2><table class="t">${info}</table>
    <h2>2. ${isP?'우리 집이 지킬 원칙':isS?'내가 지킬 원칙':'핵심 가이드 적용 판단'} <small>${a.gTitle(S2)} ${a.gPg(S2)} · ● 해당 ◎ 늘 지킴 – 해당 없음</small></h2>
    <table class="t"><tr><th style="width:15mm">핵심 가치</th><th style="width:42mm">${a.gTitle(S2)}</th><th style="width:9mm">적용</th><th>${isP?'우리 집 실천':isS?'나의 약속':'나의 실천'}</th><th style="width:13mm">근거</th></tr>
    ${D.rows.map(r=>`<tr class="${r.st}"><td class="c">${r.v[0]}</td><td class="g">${r.n}</td><td class="c mk">${MARK[r.st]}</td><td>${r.st!=='base'&&r.why?`<span class="why">${esc(r.why)}${r.st==='off'?'':' →'}</span>`:''}${r.st==='off'?'':esc(r.t)}</td><td class="c">${P(r.pg)}</td></tr>`).join('')}</table>
    <h2>3. ${isS?'이렇게 해요':'단계별 실천'} <small>${a.stgPg}</small></h2>
    <div class="stages">${D.stg.map((s,i)=>`<div class="stg${i===1?' hd':''}"><h4><span class="n">${i+1}</span>${a.stgNames[i][0]}${a.stgNames[i][1]?` <em>${a.stgNames[i][1]}</em>`:''}</h4><ul>${s.map(([t,p])=>`<li>${esc(t)}${P(p)}</li>`).join('')}</ul></div>`).join('')}</div>
    ${D.ck.length?`<h2>4. 점검표</h2><table class="t"><tr><th style="width:9mm">번호</th><th>${isP?'함께 확인할 것':'점검 내용'}</th><th style="width:14mm">근거</th><th style="width:12mm">확인</th></tr>
    ${D.ck.map(([t,p],i)=>`<tr><td class="c">${i+1}</td><td>${esc(t)}</td><td class="c">${P(p)}</td><td class="c">□</td></tr>`).join('')}</table>`:''}
  </div>${srcBlock(D)}${footer()}</article>`;
}
function splitName(nm){
  if(nm.length<=7) return [nm];
  const sp=[...nm].map((c,i)=>c===' '?i:-1).filter(i=>i>0);
  if(sp.length){ const mid=nm.length/2, i=sp.reduce((a,b)=>Math.abs(b-mid)<Math.abs(a-mid)?b:a); const r=[nm.slice(0,i),nm.slice(i+1)]; if(Math.max(...r.map(s=>s.length))<=10) return r; }
  const l=Math.ceil(nm.length/2); return nm.length>20?[nm.slice(0,10),nm.slice(10,19)+'…']:[nm.slice(0,l),nm.slice(l)];
}
function mapSVG(D){
  const items=D.map, L=items.filter((_,i)=>i%2===0), R=items.filter((_,i)=>i%2===1), H=Math.max(L.length,R.length,1)*62+20;
  const ys=n=>Array.from({length:n},(_,i)=>H/2+(i-(n-1)/2)*62);
  const nm=D.name||(S.aud==='parent'?'우리 집':'나의 작업'); const lines=splitName(nm);
  const node=(r,y,side)=>{ const x=side<0?160:440, an=side<0?'end':'start';
    return `<path d="M${side<0?232:368} ${H/2} C${side<0?196:404} ${H/2} ${side<0?196:404} ${y} ${side<0?166:434} ${y}" stroke="${r.st==='on'?'#1f4fa3':'#b9bcc4'}" stroke-width="1.4" fill="none"/>
    <text x="${x}" y="${y-2}" text-anchor="${an}" font-size="12.5" font-weight="700" fill="#111">${esc(r.m)}</text><text x="${x}" y="${y+14}" text-anchor="${an}" font-size="10.5" fill="#1f4fa3">${r.v[0]} · ${r.pg}</text>`; };
  return `<svg class="map" viewBox="0 0 600 ${H}" font-family="Pretendard Variable,Pretendard,sans-serif">
    ${L.map((r,i)=>node(r,ys(L.length)[i],-1)).join('')}${R.map((r,i)=>node(r,ys(R.length)[i],1)).join('')}
    <rect x="232" y="${H/2-36}" width="136" height="72" rx="10" fill="#1f4fa3"/>
    ${lines.map((l,i)=>`<text x="300" y="${H/2+5+(i-(lines.length-1)/2)*19}" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">${esc(l)}</text>`).join('')}
  </svg>`;
}
function diaSheet(D){
  const a=D.a, isP=S.aud==='parent';
  const r=S.aud==='teacher'?`<b>${ph(D.name,'작업 이름')}</b>${D.users?esc(D.users)+'<br>':''}${esc(D.who)}`:S.aud==='student'?`<b>${ph(D.name,'어디에 쓰나요')}</b>${LV[lvv()]}${D.who?' · '+esc(D.who):''}`:`<b>${ph(D.name,'어디에 쓰나요')}</b>${LV[lvv()]} 자녀와 함께`;
  const t=a.title.replace(/ (사용 (지침|약속))$/,'<br>$1');
  return `<article class="sheet dia"><div class="body">
    <div class="top2"><div><div class="k">${a.kicker}</div><h1>${t}</h1></div><div class="r">${r}</div></div>
    ${isP?`<h2><span class="no">00</span>우리 집 규칙 <small>“언제, 어디서, 얼마나” 함께 정하기 p.76</small></h2><div class="rules">${D.rules.map(([k,v])=>`<div><small>${k}</small><b>${ph((v||'').trim(),'함께 정해요')}</b></div>`).join('')}</div>`:''}
    <h2><span class="no">01</span>${isP?'우리 집 약속 한눈에':'내 작업 한눈에'} <small>답에 따라 연결된 원칙</small></h2>${mapSVG(D)}
    <h2><span class="no">02</span>다섯 가지 핵심 가치 <small>p.15 · 칠한 만큼 이번에 해당</small></h2>
    <div class="vals">${D.vals.map(v=>`<div class="${v.st}"><div class="ring">${v.st==='half'?`<span>${v.v}</span>`:v.v}</div><p>${v.note||VDESC[v.v]}</p>${v.gs.length?`<div class="dt">원칙 ${v.gs.join('·')}</div>`:''}</div>`).join('')}</div>
    <h2><span class="no">03</span>이렇게 ${isP?'합니다':'씁니다'} · 하지 않습니다</h2>
    <div class="oxg"><div class="o"><h4><b>O</b>이렇게 ${isP?'합니다':'씁니다'}</h4><ul>${D.ox.o.map(([t,p])=>`<li>${esc(t)}${P(p)}</li>`).join('')||'<li class="ph">질문에 답하면 채워집니다</li>'}</ul></div>
      <div class="x"><h4><b>X</b>하지 않습니다</h4><ul>${D.ox.x.map(([t,p])=>`<li>${esc(t)}${P(p)}</li>`).join('')||'<li class="ph">질문에 답하면 채워집니다</li>'}</ul></div></div>
    <h2><span class="no">04</span>${a.stgNames.map(s=>s[0]).join(' → ')} <small>${a.stgPg}</small></h2>
    <div class="stages">${D.stg.map((s,i)=>`<div class="stg${i===1?' hd':''}"><h4><span class="n">${i+1}</span>${a.stgNames[i][1]||a.stgNames[i][0]}</h4><ul>${s.map(([t])=>`<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>
    ${D.ck.length?`<h2><span class="no">05</span>${isP?'함께 확인해요':'확인했어요'}</h2><div class="ckg">${D.ck.map(([t,p])=>`<div><i></i><span>${esc(t)}${P(p)}</span></div>`).join('')}</div>`:''}
  </div>${srcBlock(D)}${footer()}</article>`;
}
function flowSheet(D){
  const a=D.a, st=steps().filter(s=>!s.id.startsWith('_')), S2={...S,lv:lvv()};
  let k=0;
  const items=st.map(q=>{
    if(q.type==='multi'){ const v=S.a[q.id]||[]; return `<li class="y"><span class="dot">↳</span><div class="q"><small>갈래 · 여러 개 고르기</small><b>${esc(q.t)}</b><span class="a">${esc(v.join('·')||'고르지 않음')}</span></div><div class="o"><p class="got">고른 정보는 넣지 않거나 익명화 ${P(q.ref)}</p></div></li>`; }
    const v=S.a[q.id]; if(!q.sub) k++; const alt=v&&(v==='o'?q.n:q.y);
    return `<li class="${v==='o'?'y':'n'}"><span class="dot">${q.sub?'↳':k}</span><div class="q"><small>${q.sub?'갈래':'질문 '+k}</small><b>${esc(q.t)}</b><span class="a">${v?v.toUpperCase():'답하지 않음'}</span></div>
      <div class="o"><p class="got">${esc(v==='x'?(q.n==='—'?'해당 문장이 빠짐':q.n):v==='o'?q.y:'답하면 채워집니다')} ${v?P(q.ref):''}</p>${alt&&alt!=='—'?`<p class="alt">${v==='o'?'X':'O'}였다면 ${esc(alt)}</p>`:''}</div></li>`;}).join('');
  const c={on:0,base:0,off:0}; D.rows.forEach(r=>c[r.st]++);
  return `<article class="sheet doc"><div class="body">
    <div class="dh"><span>${a.title} · 붙임</span><span>${esc(D.name)}</span></div>
    <div class="tbox"><h1>내가 지나온 길</h1><p>답한 순서대로 — 고른 길은 진하게, 고르지 않은 길은 회색으로</p></div>
    <ol class="tl">
      <li class="y"><span class="dot">·</span><div class="q"><small>처음</small><b>${a.label} · ${LV[lvv()]}</b><span class="a">${ph(D.name,'작업 이름')}</span></div><div class="o"><p class="got">${a.gTitle(S2)}(${a.gPg(S2)})를 기준으로</p></div></li>
      ${items}
      <li class="end"><span class="dot">끝</span><div class="q"><b>지침서 완성</b></div><div class="o" style="color:#555">원칙 ${D.rows.length}가지 중 해당 ${c.on} · 늘 지킴 ${c.base} · 해당 없음 ${c.off}</div></li>
    </ol>
    <p class="fl-note">질문과 갈래는 가이드라인의 도입 전 성찰 질문(p.35), 핵심 가이드(p.63·66·69·72·76), 학교급별 활용(p.40~60)을 바탕으로 만들었습니다.</p>
  </div>${srcBlock(D)}${footer()}</article>`;
}

function render(){
  const D=data(); let h=(STYLE==='doc'?docSheet(D):diaSheet(D)); if(FLOW) h+=flowSheet(D);
  $('#stage').innerHTML=h.replace(/<article/g,'<div class="pbox"><article').replace(/<\/article>/g,'</article></div>');
  root.querySelectorAll('.sheet .qr').forEach(el=>{ if(window.QRCode) new QRCode(el,{text:SRC_URL,width:240,height:240,colorDark:'#111111',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M}); });
  root.querySelectorAll('.sheet').forEach(fit); scale();
}
function fit(sh){
  sh.style.transform='none';
  const body=sh.querySelector('.body'), src=sh.querySelector('.src'); let k=1.24; sh.style.setProperty('--k',k);
  const over=()=>body.getBoundingClientRect().bottom>src.getBoundingClientRect().top-10;
  let g=0; while(over()&&k>.7&&g++<40){k-=.02;sh.style.setProperty('--k',k.toFixed(2));}
}
function scale(){ const st=$('#stage'); const w=st.clientWidth-(innerWidth<640?20:40);
  root.querySelectorAll('.pbox').forEach(b=>{ const sh=b.firstElementChild; const s=Math.min(1,w/sh.offsetWidth); sh.style.transform=`scale(${s})`; b.style.width=sh.offsetWidth*s+'px'; b.style.height=sh.offsetHeight*s+'px'; }); }
addEventListener('resize',scale);
addEventListener('beforeprint',()=>root.querySelectorAll('.sheet').forEach(s=>{s.style.transform='none'}));
addEventListener('afterprint',scale);
function update(){ save(); render(); }

/* ══════════ 글로 내보내기 ══════════ */
function txt(){
  const D=data(), a=D.a, S2={...S,lv:lvv()};
  const on_=D.rows.filter(r=>r.st==='on'), base_=D.rows.filter(r=>r.st==='base'), off_=D.rows.filter(r=>r.st==='off');
  return [`# ${a.title}${D.name?' — '+D.name:''}`,`${LV[lvv()]} · ${a.label}${D.who?' · '+D.who:''} · ${today()}`,D.desc?'\n'+D.desc:'',
    `\n## 해당하는 원칙 (${a.gTitle(S2)} ${a.gPg(S2)})`,...on_.map(r=>`- ${r.n} — ${r.why?r.why+': ':''}${r.t} (${r.pg})`),
    base_.length?'\n## 늘 지키는 원칙':'',...base_.map(r=>`- ${r.n} — ${r.t} (${r.pg})`),
    off_.length?'\n## 이번엔 해당 없음':'',...off_.map(r=>`- ${r.n} (${r.why})`),
    '\n## 이렇게 합니다',...D.ox.o.map(([t,p])=>`- ${t} (${p})`),'\n## 하지 않습니다',...D.ox.x.map(([t,p])=>`- ${t} (${p})`),
    `\n출처: ${SRC_NAME}`,SRC_URL].filter(x=>x!=='').join('\n');
}
function aiTxt(){
  return `아래는 나의 생성형 AI 사용 지침입니다. 이 대화에서 계속 지켜 주세요.
(근거: ${SRC_NAME})

${txt()}

[요청]
1. 내가 위 「하지 않습니다」에 어긋나는 일을 하려고 하면, 답하기 전에 먼저 알려 주세요.
2. ${S.aud==='teacher'?'학생 이름·학번·성적 같은 개인 식별 정보':'이름·주소·사진 같은 개인정보'}가 보이면 지우거나 익명화하자고 먼저 말해 주세요.
3. 사실·수치는 확인이 필요한 부분을 표시하고, 공식 자료로 다시 확인하라고 알려 주세요.
4. 결과물 끝에는 「생성형 AI 활용」이라고 붙여 주세요.`;
}
function copy(t,msg){ (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(msg)).catch(()=>{ const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');toast(msg);}catch(e){} ta.remove(); }); }
function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('on'); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('on'),1800); }
$('#copyTxt').onclick=()=>copy(txt(),'지침을 글로 복사했습니다');
$('#copyAi').onclick=()=>copy(aiTxt(),'AI에 붙여 넣을 지침을 복사했습니다');
$('#reset').onclick=()=>{ if(!confirm('답한 내용을 모두 지우고 처음부터 할까요?')) return; S=fresh(); cur=0; save(); renderCard(); render(); };
root.querySelectorAll('.pv-head [data-style]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.style===STYLE));
$('#flowOn').checked=FLOW;
renderCard(false); render();
if(document.fonts) document.fonts.ready.then(()=>render());

}
if(window.QRCode) start(); else addEventListener('load',start);
})();
