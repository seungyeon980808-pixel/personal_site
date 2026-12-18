// NEIS has a public sample endpoint. Keep manually entered schools usable offline.
async function findSchools(name){
 const exact={name,address:'서울특별시 강남구',id:'7091425',url:'https://daewang.sen.ms.kr/'}
 const local=name==='대왕중학교'||name==='대왕중'?[{...exact,name:'대왕중학교'}]:[]
 try{
  const res=await fetch('https://open.neis.go.kr/hub/schoolInfo?Type=json&SCHUL_NM='+encodeURIComponent(name),{signal:AbortSignal.timeout(3500)})
  const results=(await res.json()).schoolInfo?.[1]?.row||[]
  if(!results.length)return local
  return results.map(r=>({name:r.SCHUL_NM,address:r.ORG_RDNMA,id:r.SD_SCHUL_CODE,url:(r.HMPG_ADRES||'').trim().replace(/^(?:https?:\/\/)?/i,'https://')}))
 }catch{return local}
}
function attachSchools(){
 const input=$('school'),panel=document.createElement('div')
 input.after(panel);panel.className='schoolChoices'
 let timer,seq=0
 input.oninput=()=>{
  const value=input.value.trim().normalize(),token=++seq
  clearTimeout(timer);panel.replaceChildren();school=null
  if(value.length<2)return
  timer=setTimeout(async()=>{
   const found=await findSchools(value)
   if(token!==seq)return
   for(const result of found){
    const button=document.createElement('button')
    button.type='button';button.textContent=result.name+' · '+result.address
    button.onclick=()=>{school=result;input.value=result.name;panel.replaceChildren();$('who').focus()}
    panel.append(button)
   }
  },320)
 }
}
async function chooseSchool(){
 const button=$('find')
 button.disabled=true;button.textContent='학교 확인 중…'
 if(school?.name!==draft.school){
  const found=await findSchools(draft.school)
  if(!button.isConnected)return
  const exact=found.filter(r=>r.name===draft.school||r.name==='서울'+draft.school)
  const choices=exact.length?exact:found
  if(choices.length>1){
   $('form').innerHTML='<h2>학교를 선택하세요</h2>'+choices.map((s,i)=>'<button class="full space" data-school="'+i+'">'+esc(s.name)+' · '+esc(s.address)+'</button>').join('')+'<button class="full space" onclick="edit()">다시 입력</button>'
   $('form').querySelectorAll('[data-school]').forEach(b=>b.onclick=()=>confirmChoice(choices[b.dataset.school]))
   return
  }
  school=exact[0]||{name:draft.school}
 }
 await confirmChoice(school)
}
const markKey=()=> 'lecture.mark.'+(school.id||school.name)
async function confirmChoice(selected){
 school=selected;draft.school=school.name;marks=[];idx=0
 try{
  const saved=localStorage.getItem(markKey())
  if(saved?.startsWith('data:image/png;base64,'))marks.push(saved)
 }catch{}
 if(!marks.length&&school.id==='7091425'){
  try{const im=new Image();im.src='/guide/assets/daewang_logo.png';await im.decode()
   const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);marks.push(c.toDataURL())}catch{}
 }
 confirmSchool()
 if(marks.length||!/^https:\/\/[a-z0-9.-]+\.(?:ms|es|hs|sc|go)\.kr(?:\/|$)/i.test(school.url||''))return
 const target=$('join')
 try{
  const res=await fetch(school.url,{signal:AbortSignal.timeout(2400),credentials:'omit',referrerPolicy:'no-referrer'})
  const doc=new DOMParser().parseFromString(await res.text(),'text/html')
  for(const img of [...doc.images].filter(a=>/교표|학교로고|logo/i.test(a.alt+' '+a.getAttribute('src'))).slice(0,3)){
   const u=new URL(img.getAttribute('src'),res.url)
   if(u.origin!==new URL(school.url).origin)continue
   const im=new Image();im.crossOrigin='anonymous';im.src=u.href;await im.decode().catch(()=>{})
   if(!target.isConnected||target.disabled||$('box').open)return
   if(im.width<30||im.height<24)continue
   const c=document.createElement('canvas');c.width=Math.min(im.width,480);c.height=Math.min(480,Math.round(im.height*c.width/im.width));c.getContext('2d').drawImage(im,0,0,c.width,c.height)
   marks.push(c.toDataURL());confirmSchool();return
  }
 }catch{} // Cross-origin access is optional. The registration form remains available.
}
