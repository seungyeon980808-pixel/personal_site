// Keep each example's CSS and key bindings local to its own stage.
(()=>{
 const root=document.querySelector('.ux')
 if(!root)return
 const style=document.createElement('style')
 style.textContent='html{background:transparent;scrollbar-width:thin}body{min-height:var(--h,100dvh);grid-template-columns:minmax(0,1fr);box-sizing:border-box;padding:9px}body>.ux{font-family:Pretendard, sans-serif}::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-thumb{background:#80889944;border-radius:4px}'
 document.head.append(style)
 function fit(){
  if(!innerWidth||!innerHeight)return
  const b=document.body
  b.style.zoom=1
  const z=Math.min(1,(innerWidth-18)/root.offsetWidth,Math.max(.68,(innerHeight-18)/root.offsetHeight))
  b.style.zoom=Math.max(.38,z)
  b.style.setProperty('--h',Math.floor(innerHeight/Math.max(.38,z))+'px')
 }
 window.addEventListener('resize',fit)
 document.fonts.ready.then(fit)
 fit()
})()
