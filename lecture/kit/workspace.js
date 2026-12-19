// 1219 자료는 참가자의 브라우저에서만 조립한다.
const winter=()=>code==='1219'||(practice&&new URLSearchParams(location.search).get('edition')==='1219')
const kitName=()=>('1219(토)_서울특별시교육청디자인연수_'+(me&&!practice?label(me):'개인실습')).normalize().replace(/[\\/:*?"<>|]/g,'_').replace(/[. ]+$/,'')
const kitFiles=[['AI·에듀테크_가이드라인.pdf','design/assets/oneshot/guideline.pdf'],['서울특별시교육청_로고.png','/guide/assets/sen_symbol_ko01.png'],['서울특별시교육청_AI생성마크.svg','room/smoe-ai.svg']]
const hasPicker=()=>typeof window.showDirectoryPicker==='function'&&window.isSecureContext
let workDir=null
function kitDownload(name,blob){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function folderRecord(dir){
 const key=schoolKey('dir:'+kitName())
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('lecture-workspace',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('dirs')
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('dirs',dir?'readwrite':'readonly'),store=tx.objectStore('dirs')
   const operation=dir?store.put(dir,key):store.get(key)
   tx.oncomplete=()=>{db.close();resolve(operation.result)}
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
async function putFile(dir,name,blob){
 const handle=await dir.getFileHandle(name,{create:true})
 const writer=await handle.createWritable()
 try{await writer.write(blob);await writer.close()}catch(e){await writer.abort().catch(()=>{});throw e}
 if((await handle.getFile()).size!==blob.size)throw Error('size')
}
async function existingFile(dir,name){
 try{return await (await dir.getFileHandle(name)).getFile()}catch(e){if(e.name==='NotFoundError')return null;throw e}
}
async function kitData(progress){
 const files=[]
 for(const [name,url] of [...kitFiles,...(logo?[['학교_교표.png',logo]]:[])]){
  const r=await fetch(url)
  if(!r.ok)throw Error('asset')
  const blob=await r.blob()
  if(!blob.size||blob.type.includes('html'))throw Error('asset')
  files.push([name,blob]);progress(files.length*10)
 }
 if(winter())files.push(['AGENTS.md',new Blob(['# 연수 실습 폴더\n이 폴더 안에서만 작업하세요. 원본 PDF와 마크를 보존하세요. PDF에서 확인한 내용에만 쪽수를 표시하세요. DESIGN.md가 있으면 화면 수정 전에 읽으세요. 공개 배포나 파일 삭제 전에는 먼저 물어보세요.\n'],{type:'text/plain'})])
 return files
}
function kitPanel(el,ready){
 const name=kitName()
 el.innerHTML='<section class="kitPanel"><div><b>'+esc(name)+'</b><p>가이드북 PDF · 교육청 로고 · AI 생성 마크 · AGENTS.md'+(logo?' · 학교 교표':'')+'</p><small id="kitReport" role="status"></small></div><div class="kitButtons">'+kitButton+'<button id="kitZip" type="button">ZIP으로 받기</button></div></section>'
 const wrap=el.querySelector('.u004'),main=wrap.querySelector('button'),zip=el.querySelector('#kitZip'),status=el.querySelector('#kitReport')
 const direct=hasPicker()
 if(!direct){zip.hidden=true;main.setAttribute('aria-label','작업 폴더 ZIP 받기');main.querySelector('b').textContent='작업 폴더 ZIP 받기'}
 status.textContent=direct?'저장할 위치를 선택하세요. 바탕화면이 차단되면 다른 폴더를 선택하세요.':'ZIP을 바탕화면에 풀고 DESIGN.md는 이 폴더로 옮겨 주세요.'
 async function make(asZip){
  if(main.disabled)return
  main.disabled=zip.disabled=true
  const progress=value=>{main.style.setProperty('--p',value/100);main.querySelector('.u004-pct').textContent=value+'%'}
  wrap.dataset.state='run';progress(0)
  try{
   const parentDir=asZip?null:await window.showDirectoryPicker({mode:'readwrite',startIn:'desktop'})
   status.textContent='실습 자료를 준비하고 있습니다.'
   const files=await kitData(progress)
   if(asZip){
    if(!window.JSZip)await new Promise((ok,fail)=>{const s=document.createElement('script');s.src='kit/jszip.min.js';s.onload=ok;s.onerror=fail;document.head.append(s)})
    const archive=new JSZip(),folder=archive.folder(name)
    for(const [key,blob] of files)folder.file(key,blob)
    kitDownload(name+'.zip',await archive.generateAsync({type:'blob'}))
    status.textContent='ZIP을 바탕화면에 풀어 주세요. DESIGN.md는 압축을 푼 폴더에 저장하세요.'
   }else{
    const dir=parentDir.name===name?parentDir:await parentDir.getDirectoryHandle(name,{create:true})
    const present=[]
    for(const [key] of files)if(await existingFile(dir,key))present.push(key)
    if(present.length&&!confirm('이미 있는 자료를 교체할까요?\n'+present.join('\n')+'\nindex.html과 DESIGN.md는 유지합니다.'))throw new DOMException('cancel','AbortError')
    for(const [i,[key,blob]] of files.entries()){await putFile(dir,key,blob);progress(40+Math.round(60*(i+1)/files.length))}
    workDir=dir
    await folderRecord(dir).catch(()=>{})
    status.textContent=files.length+'개 파일 저장 완료 · 이 폴더에 DESIGN.md도 저장합니다.'
   }
   progress(100);wrap.dataset.state='fold'
   main.querySelector('.u004-ok span').textContent=asZip?'ZIP 다운로드':'폴더 준비 완료'
   setTimeout(()=>wrap.dataset.state='done',450)
   if(el.isConnected)ready(asZip)
  }catch(e){
   wrap.dataset.state='idle'
   status.textContent=e.name==='AbortError'?'저장을 취소했습니다.':'저장하지 못했습니다. 다른 위치를 선택하거나 ZIP으로 받아 주세요.'
  }finally{main.disabled=zip.disabled=false}
 }
 main.onclick=()=>make(!direct);zip.onclick=()=>make(true)
}
async function designDialog(){
 const md=labRef().cartData().md,box=$('box')

 const edited=!!recall('mdSaved')||recall('mdDraft')&&recall('mdDraft')!==recall('mdBase')
 box.innerHTML='<div class="between"><h3>DESIGN.md</h3><button id="closeDesign">닫기</button></div><textarea rows="14" id="resultMD" aria-label="디자인 지침"></textarea><p id="mdState" role="status"></p><div class="mdButtons"><button id="renewMD">선택 항목 다시 반영</button><button id="copyDesign">복사</button><button id="fileMD">파일 받기</button><button class="green" id="downloadMD">내 작업 폴더에 저장</button></div>'
 const base=studio19.preview(box,md),changed=recall('mdBase')!==base
 const field=$('resultMD'),state=$('mdState'),save=$('downloadMD')
 field.value=edited?(recall('mdDraft')||recall('mdSaved')):base
 function update(){remember('mdDraft',field.value)}
 if(!edited){remember('mdBase',base);update()}
 field.oninput=update
 $('closeDesign').onclick=()=>box.close()
 $('renewMD').onclick=()=>{if(field.value!==base&&!confirm('현재 편집본을 최신 선택 항목으로 바꿀까요?'))return;field.value=md+(field.value.includes('\n\n## 화면 스타일 (1219)\n')?field.value.slice(field.value.lastIndexOf('\n\n## 화면 스타일 (1219)\n')):base.slice(md.length));remember('mdBase',field.value);update();state.textContent='현재 선택 항목을 반영했습니다.'}
 $('copyDesign').onclick=()=>copyCode(field.value)
 const blob=()=>new Blob([field.value],{type:'text/markdown;charset=utf-8'})
 function saved(status){
  remember('mdSaved',field.value);remember('mdStatus',status)
  if(n===21&&$('job')?.querySelector('.manifest'))flow19.saved($('job'))
 }
 $('fileMD').onclick=()=>{kitDownload('DESIGN.md',blob());saved('다운로드 요청');state.textContent='다운로드 후 작업 폴더에 넣어 주세요.'}
 box.showModal()
 save.disabled=true
 if(hasPicker()&&!workDir)workDir=await folderRecord().catch(()=>null)
 if(!save.isConnected)return
 save.disabled=false;save.hidden=!hasPicker()
 state.textContent=(changed&&edited?'선택 내용이 바뀌었습니다. 편집본을 유지 중입니다. ':'')+(hasPicker()?workDir?.name||'압축을 푼 작업 폴더를 선택해 주세요.':'파일을 받은 후 작업 폴더에 넣어 주세요.')
 save.onclick=async()=>{
  save.disabled=true
  try{
   const dir=workDir||await window.showDirectoryPicker({mode:'readwrite',startIn:'desktop'})
   if(dir.name!==kitName()&&!confirm(dir.name+' 폴더에 DESIGN.md를 저장할까요?'))return
   if(await dir.requestPermission({mode:'readwrite'})!=='granted')throw Error('permission')
   const old=await existingFile(dir,'DESIGN.md')
   if(old&&!confirm('기존 DESIGN.md를 현재 내용으로 업데이트할까요?'))return
   await putFile(dir,'DESIGN.md',blob());saved('저장 완료')
   workDir=dir;await folderRecord(dir).catch(()=>{})
   state.textContent='저장 완료 · '+dir.name+'/DESIGN.md'
  }catch(e){workDir=null;state.textContent=e.name==='AbortError'?'저장을 취소했습니다.':'폴더를 다시 선택하거나 파일 받기를 이용하세요.'}
  finally{save.disabled=false}
 }
}

const kitButton=`<!-- Lucian UX/UI Prompt #004 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#004 --><div class="ux u004" data-state="idle">
  <button class="u004-btn" type="button" aria-label="내 작업 폴더 만들기">
    <span class="u004-track" aria-hidden="true"><span class="u004-bar"></span></span>
    <span class="u004-idle" aria-hidden="true">
      <span class="u004-arw"><svg viewBox="0 0 24 24"><g class="u004-a"><path d="M12 4.5v11M7 11l5 5 5-5"/></g><path d="M5 19.5h14"/></svg></span>
      <b>내 작업 폴더 만들기</b><small></small>
    </span>
    <span class="u004-run" aria-hidden="true"><b class="u004-pct">0%</b><small class="u004-eta">자료 준비 중</small></span>
    <span class="u004-ok" aria-hidden="true"><i><svg viewBox="0 0 16 16"><path d="M3.5 8.4l3 3 6-6.4"/></svg></i><span>다운로드 폴더에 저장됨</span></span>
  </button>
  <span class="u004-live" aria-live="polite"></span>
</div>`
