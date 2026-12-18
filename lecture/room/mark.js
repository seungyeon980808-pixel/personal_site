function suggest(im){
 const w=im.width,h=im.height,all=[0,0,w,h]
 if(w/h>2.6)return all
 if(w/h>1.05||w*h>3500000)return all
 const c=document.createElement('canvas');c.width=w;c.height=h
 const ctx=c.getContext('2d');ctx.drawImage(im,0,0)
 const data=ctx.getImageData(0,0,w,h).data,mask=new Uint8Array(w*h)
 for(let j=0;j<mask.length;j++){
 const i=4*j,r=data[i],g=data[i+1],b=data[i+2]
 mask[j]=data[i+3]>150&&Math.max(r,g,b)-Math.min(r,g,b)>52&&Math.min(r,g,b)<105?1:0}
 let score=0,best=all
 for(let j=0;j<mask.length;j++){
 if(!mask[j])continue
 let stack=[j],l=w,t=h,r=0,b=0,count=0;mask[j]=0
 while(stack.length){let k=stack.pop(),x=k%w,y=Math.floor(k/w);count++;l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y)
 for(let a of [k-1,k+1,k-w,k+w])if(mask[a]){stack.push(a);mask[a]=0}}
 let ratio=(r-l)/(b-t)
 if(ratio>.63&&ratio<2.25&&t<h*.5&&r-l>w*.07&&r-l<w*.6&&count>score){score=count;best=[Math.max(0,l-3),Math.max(0,t-4),Math.min(w-l,r-l+7),Math.min(h-t,b-t+9)]}
 }return best
}
async function crop(f){
 let im=new Image();im.src=f.data;await im.decode()
 let checked={'f01227d66a08':[0,0,62,42],'228485e33881':[719,392,163,149],'0fdc97ad0cad':[399,174,160,84],'e05e60ea21d9':[107,259,99,104]}[f.signature]
 const [x,y,w,h]=checked||suggest(im),c=document.createElement('canvas')
 c.width=Math.max(1,Math.round(w*Math.min(1,320/Math.max(w,h))));c.height=Math.max(1,Math.round(h*c.width/w))
 c.getContext('2d').drawImage(im,x,y,w,h,0,0,c.width,c.height)
 return c.toDataURL()
}

function replaceMark(){
 const box=$('box')
 let home=''
 try{
  const url=new URL(school.url)
  if(url.protocol==='https:') home=url.origin
 }catch{}
 box.innerHTML=`<div class=between><h3>교표 직접 넣기</h3><button onclick="this.closest('dialog').close()">취소</button></div>
 ${home?`<a class="line full space" target="_blank" rel="noopener noreferrer" href="${esc(home)}">학교 홈페이지 열기 ↗</a>`:'<p class=space>학교 홈페이지에서 교표를 찾아주세요.</p>'}
 <p class=space>교표를 캡처한 뒤 이 창에 붙여넣거나 사진을 선택하세요.</p>
 <small>Windows는 Win + Shift + S, Mac은 ⌃ + ⇧ + ⌘ + 4로 캡처합니다.</small>
 <input type=file id=pickFile class=space accept="image/png,image/jpeg,image/webp" aria-label="캡처 이미지 선택">
 <p id=hint role=status class=space></p>
 <canvas id=selectArea hidden></canvas>
 <div class="between space" id=tools hidden><button class=line id=resetArea>전체 선택</button><button class=green id=applyMark>교표 적용</button></div>`
 box.showModal()
 const canvas=$('selectArea'),ctx=canvas.getContext('2d'),hint=$('hint'),tools=$('tools')
 let source,start,rect,version=0
 function draw(){
  const [x,y,w,h]=rect
  ctx.drawImage(source,0,0)
  ctx.fillStyle='#08121eb0';ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.clearRect(x,y,w,h)
  ctx.drawImage(source,x,y,w,h,x,y,w,h)
  ctx.strokeStyle='#1683ff';ctx.lineWidth=2*canvas.width/canvas.clientWidth
  ctx.strokeRect(x,y,w,h)
  $('applyMark').disabled=w<4||h<4
 }
 function reset(){rect=[0,0,canvas.width,canvas.height];start=null;draw()}
 async function read(file){
  if(!file)return
  const token=++version
  tools.hidden=canvas.hidden=true
  hint.textContent='이미지를 읽고 있어요.'
  try{
   if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>20000000)throw Error()
   const bitmap=await createImageBitmap(file)
   if(token!==version||!canvas.isConnected||!box.open){bitmap.close();return}
   source?.close();source=bitmap
   canvas.width=bitmap.width;canvas.height=bitmap.height
   canvas.hidden=tools.hidden=false
   hint.textContent='교표 부분을 드래그하세요. 이미 잘랐다면 바로 적용하세요.'
   reset()
  }catch{hint.textContent='20MB 이하의 PNG, JPG, WebP 사진을 선택하세요.'}
 }
 box.ondragover=e=>e.preventDefault()
 box.ondrop=e=>{e.preventDefault();if(e.dataTransfer.files[0])read(e.dataTransfer.files[0])}
 $('pickFile').onchange=e=>read(e.target.files[0])
 box.onpaste=e=>{const file=e.clipboardData.files[0];if(file){e.preventDefault();read(file)}}
 box.onclose=()=>{version++;source?.close();box.ondragover=box.ondrop=box.onpaste=box.onclose=null;box.innerHTML=''}
 const point=e=>{
  const r=canvas.getBoundingClientRect()
  return [[e.clientX-r.left,r.width,canvas.width],[e.clientY-r.top,r.height,canvas.height]].map(([v,size,max])=>Math.round(Math.max(0,Math.min(1,v/size))*max))
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=point(e)}
 canvas.onpointermove=e=>{
  if(!start)return
  const [x,y]=point(e),[a,b]=start
  rect=[Math.min(a,x),Math.min(b,y),Math.abs(x-a),Math.abs(y-b)]
  draw()
 }
 canvas.onlostpointercapture=()=>{start=null}
 $('resetArea').onclick=reset
 $('applyMark').onclick=()=>{
  const [x,y,w,h]=rect,out=document.createElement('canvas'),k=Math.min(1,320/Math.max(w,h))
  out.width=Math.max(1,Math.round(w*k));out.height=Math.max(1,Math.round(h*k))
  out.getContext('2d').drawImage(source,x,y,w,h,0,0,out.width,out.height)
  marks.unshift(out.toDataURL());idx=0;box.close();confirmSchool()
 }
}
