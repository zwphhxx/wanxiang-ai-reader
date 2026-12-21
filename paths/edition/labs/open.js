(()=>{
const all=(s,root=document)=>[...root.querySelectorAll(s)]
const motion=matchMedia('(prefers-reduced-motion:reduce)')
const sync=v=>{
 if(document.hidden||!v.inView||v.stopped){v.pause();return}
 v.play().catch(()=>{if(v.inView&&v.paused){v.stopped=true;v.toggle.textContent='播放'}})
}
const observer=new IntersectionObserver(entries=>entries.forEach(({target:v,isIntersecting,intersectionRatio})=>{
 v.inView=isIntersecting&&intersectionRatio>=.18
 if(v.inView&&!v.getAttribute('src'))v.src=v.dataset.clip
 sync(v)
}),{threshold:[0,.18]})
const clips=all('video[data-clip]')
clips.forEach(v=>{
 v.muted=true
 const b=v.parentElement.querySelector('button')
 v.toggle=b;v.stopped=motion.matches
 b.textContent=v.stopped?'播放':'暂停'
 b.onclick=()=>{v.stopped=!v.stopped;b.textContent=v.stopped?'播放':'暂停';sync(v)}
 observer.observe(v)
})
document.addEventListener('visibilitychange',()=>clips.forEach(sync))
all('.fieldwork .sound button').forEach(b=>{
 const a=b.nextElementSibling
 const clear=()=>b.setAttribute('aria-pressed','false')
 b.onclick=()=>{
  all('.fieldwork .sound audio').forEach(el=>el.pause())
  a.currentTime=0
  a.play().catch(()=>{a.controls=true})
 }
 a.onplaying=()=>b.setAttribute('aria-pressed','true');a.onpause=clear;a.onended=clear
})
function choices(root,action){
 const bs=all('[data-option]',root)
 function use(i){bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));action(i,bs[i].dataset.option)}
 bs.forEach((b,i)=>b.onclick=()=>use(i));use(0)
}
all('.fieldwork .record').forEach(box=>choices(box,(i,str)=>{
 const values=JSON.parse(str)
 all('[data-value]',box).forEach((cell,j)=>cell.textContent=values[j])
}))
all('.inkStudy').forEach(box=>{
 const {a,b,pixels,ids}=window.inkModel, canvas=box.querySelector('canvas'),ctx=canvas.getContext('2d')
 const select=box.querySelector('select')
 function calc(mode){
  const digit=+select.value
  const v=pixels[digit].map((_,j)=>mode==='erase'&&Math.floor(j/8)===1?0:pixels[digit][mode==='flip'?j^7:j])
  const dot=(v,m)=>m[0].map((_,j)=>v.reduce((t,val,k)=>t+val*m[k][j],0))
  const raw=dot(v.map(x=>x/16),a),h=raw.map(x=>Math.max(0,x)),z=dot(h,b)
  const weights=z.map(x=>Math.exp(x-Math.max(...z))),sum=weights.reduce((a,b)=>a+b,0)
  const top=z.indexOf(Math.max(...z))
  v.forEach((x,j)=>{ctx.fillStyle='hsl(0 0% '+(100*x/16)+'%)';ctx.fillRect(j%8,Math.floor(j/8),1,1)})
  const pct=n=>(100*weights[n]/sum).toFixed(1)+'%'
  canvas.setAttribute('aria-label','手写数字 '+digit+'，样本 '+ids[digit])
  box.querySelector('output').textContent='预测为 '+top+'（'+pct(top)+'）'
  box.querySelector('.inkNote').textContent=(top!==digit?'原标签 '+digit+' 的概率为 '+pct(digit)+'。':'')+'32 个隐藏单元中，有 '+h.filter(x=>x>0).length+' 个输出大于零。'
 }
 let mode='original'
 choices(box,(_,m)=>{mode=m;calc(mode)})
 select.onchange=()=>calc(mode)
})
all('.lottery').forEach(box=>{
 const out=box.querySelector('output'),stats=box.querySelector('.drawstats')
 let n=0,counts=[0,0,0],p
 function draw(){
  const u=Math.random(),k=u<p[0]?0:u<p[0]+p[1]?1:2
  counts[k]++;n++
  out.textContent='春天到了，窗外的'+['花开了。','树又绿了。','猫在晒太阳。'][k]
  stats.textContent='共抽 '+n+' 次　花 '+counts[0]+'　树 '+counts[1]+'　猫 '+counts[2]
 }
 choices(box,(_,val)=>{
  const w=[.6,.3,.1].map(x=>Math.pow(x,1/Number(val)))
  p=w.map(x=>x/w.reduce((a,b)=>a+b))
  counts=[0,0,0];n=0
  box.querySelector('.chance').textContent=['花','树','猫'].map((s,j)=>s+' '+(100*p[j]).toFixed(1)+'%').join('　')
  out.textContent='春天到了，窗外的……';stats.textContent='每次都从同一个开头抽取。'
 })
 box.querySelector('.once').onclick=draw
 box.querySelector('.many').onclick=()=>{for(let i=0;i<100;i++)draw()}
})
})()
;document.querySelectorAll('.presets button').forEach(b=>b.onclick=()=>{
 const field=document.getElementById('words')
 field.value=b.textContent
 field.dispatchEvent(new Event('input'))
})
