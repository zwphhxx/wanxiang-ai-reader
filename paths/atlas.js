(()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'), visible=new Set(), stopped=new Set()
 const clips=[...document.querySelectorAll('img[data-loop]')]
 function sync(){
   clips.forEach(img=>{
     const active=visible.has(img)&&!stopped.has(img)&&!document.hidden&&!reduced.matches
     const next=active?img.dataset.loop:img.dataset.poster
     if(img.getAttribute('src')!==next)img.src=next
   })
 }
 const obs=new IntersectionObserver(es=>{
   es.forEach(e=>e.isIntersecting?visible.add(e.target):visible.delete(e.target))
   sync()
 })
 for(const img of clips){
   img.dataset.poster=img.getAttribute('src')
   const button=document.createElement('button')
   button.type='button'
   button.className='motionChoice'
   button.textContent='看静帧'
   button.onclick=()=>{
     if(stopped.has(img))stopped.delete(img)
     else stopped.add(img)
     button.textContent=stopped.has(img)?'播放动画':'看静帧'
     sync()
   }
   img.closest('figure').querySelector('figcaption').prepend(button)
   obs.observe(img)
 }
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
})()
document.querySelectorAll('.experiment').forEach(box=>{
 box.addEventListener('click',event=>{
  const b=event.target.closest('[data-observe]')
  if(!b)return
  box.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(b===el)))
  box.querySelector('output').textContent=b.dataset.observe
 })
})
if(!document.querySelector('#zoom')){
 const modal=document.createElement('dialog')
 modal.className='spotlight'
 modal.innerHTML='<form method="dialog"><button>关闭</button></form><div></div>'
 document.body.append(modal)
 for(const img of document.querySelectorAll('.evidence img')){
  img.tabIndex=0;img.setAttribute('role','button')
  img.setAttribute('aria-label','放大查看，'+img.alt)
  img.onclick=()=>{
   const full=new Image();full.src=img.currentSrc||img.src;full.alt=img.alt
   modal.querySelector('div').replaceChildren(full)
   modal.showModal()
  }
  img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();img.click()}}
 }
}
