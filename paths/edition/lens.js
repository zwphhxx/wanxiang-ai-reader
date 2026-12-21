(() => {
 const photos = Array.from(document.querySelectorAll('.photoRow figure'))
 const draw = document.querySelector('.windowDraw')
 if(draw){
   const line = draw.querySelector('output'), tray = document.querySelector('.photoRow')
   draw.prepend(tray)
   let n=0
   draw.querySelector('button').onclick=()=>{
     const x=Math.random(),i=x<.6?0:x<.9?1:2
     photos.forEach((p,j)=>p.classList.toggle('picked',i===j))
     line.textContent='第 '+(++n)+' 次　'+photos[i].querySelector('figcaption').textContent
   }
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const watch=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return
   target.querySelectorAll('strong').forEach((part,i)=>{
     const chars=[...part.textContent]
     part.replaceChildren(...chars.map((ch,j)=>{
       const t=document.createElement('span')
       t.textContent=ch
       t.animate([{opacity:0},{opacity:1}],{duration:220,delay:i*950+j*115,fill:'backwards'})
       return t
     }))
   })
   watch.unobserve(target)
 }))
 document.querySelectorAll('.unfold').forEach(t=>watch.observe(t))
})()
