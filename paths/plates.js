(()=>{
const teal='#096961',red='#aa4524',ink='#233734',grey='#c7d0c6',gold='#985e0d',cols=[teal,red,gold,ink]
const T=(x,y,s,c=ink,z=14,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" fill="'+c+'" font-size="'+z+'">'+String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</text>'
const L=(x,y,u,v,c=grey,w=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'
const R=(x,y,w,h,c,r=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const C=(x,y,r,c=red)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const plot=(fn,n=100,c=teal)=>each(n,i=>L(...fn(i/n),...fn((i+1)/n),c,2))
function bars(labels,vals,max,suffix='',digits=2){
 const h=126/vals.length
 return each(vals.length,i=>{const y=48+i*h+h/2
 return T(12,y+5,labels[i],ink,14,'start')+R(110,y-6,134,12,'#dbe1d8')+R(110,y-6,134*Math.abs(vals[i])/max,12,cols[i%4])+T(324,y+5,+vals[i].toFixed(digits)+suffix,cols[i%4],14,'end')})
}
function scene(kind,i){
const [a,b]=[teal,red]
const grid=(w,h,x,y,u,f)=>each(w*h,j=>R(x+j%w*u,y+Math.floor(j/w)*u,u-1,u-1,f(j%w,Math.floor(j/w),j),1))
const digit=(v,x,y,w=14)=>grid(8,8,x,y,w,(_x,_y,j)=>'rgba(14,60,61,'+(.04+v[j]*.06)+')')
const chips=(arr,y,k)=>each(arr.length,j=>{let w=312/arr.length,x=12+j*w;return R(x,y,w-4,34,j===k?b:'#d6e7dd',4)+T(x+w/2-2,y+23,arr[j],j===k?'white':ink,16)})
const edge=(x,y,r)=>C(x,y,r,ink)+C(x,y,r-2,'#f1f1e9')
const pathBorder=()=>L(120,42,142,70,ink,2)+L(142,70,81,84,ink,2)+L(81,84,161,104,ink,2)+L(161,104,207,174,ink,2)
let u=window.observations.digits,s='',f=''
switch(kind){
case 'tokens':s=chips(['人','工','智','能'],51,-1)+T(168,116,'↓',a,21)+chips(['人工','智能'],135,i);f=['人工　47243','智能　60319'][i];break
case 'chatgpt':case 'sampling':{
 const choices=kind==='chatgpt'?['了','一','些']:['花','树','猫']
 s=T(68,110,kind==='chatgpt'?'等它凉':'窗外的',ink,20)+each(3,j=>L(108,103,208,54+j*53,i===j?b:grey,i===j?4:2)+T(241,60+j*53,choices[j],i===j?b:ink,19))
 f=kind==='chatgpt'?['等它凉了再喝','等它凉一点儿','等它凉些再端过来'][i]:['窗外的花开了','窗外的树长出了新芽','窗外的猫又来晒太阳了'][i];break}
case 'transformer':s=chips(['阿姨','送修','电脑'],48,i===0?0:2)+chips(['她','取回','它'],139,i===0?0:2)+L(i?270:62,83,i?270:62,137,a,3);f=i?'“它”指向电脑':'“她”指向阿姨';break
case 'hallucination':s=T(168,68,'相机　人　星期三',ink,20)+each(3,j=>T(87+j*81,120,j<2?'✓':'?',j<2?a:b,29))+T(168,161,i?'日历和时间戳都不在画面里':'照片能证明哪几件事？',i?b:ink,16);f='可辨认物体与拍摄时间要分别核实';break
case 'scale':{
 let v=[500,100,0][i]
 s=each(2,j=>{let x=18+160*j;return R(x,101,140,62,ink,7)+R(x+18,115,104,32,'#d6eadb')+T(x+70,137,(j?v*1.02:v+10)+' g',ink,19)+(v?R(x+43,91-v/12,54,10+v/12,j?a:b):'')+T(x+70,45,j?'乙秤':'甲秤')})
 f=v?'砝码 '+v+' 克':'空托盘';break}
case 'gradient':case 'valley':{
 let pts=kind==='gradient'?[0,.26,.39,.455,.49]:[.08,.17,.24,.61,.74]
 const P=t=>[19+t*298,kind==='gradient'?161-410*(t-.5)**2:100-46*Math.cos(4*Math.PI*t)+30*t]
 s=plot(P)+each(i+1,j=>C(...P(pts[j]),j===i?7:3,j===i?b:gold));f=kind==='gradient'?'离最低处越近，坡度越小':i<3?'从左侧起步':'从右侧重新出发';break}
case 'backprop':case 'fork':{
 let dir=kind==='backprop'
 s=C(79,105,34,'#e2d9c4')+T(79,110,dir?'红斑':'上圈',ink,18)+each(2,j=>L(114,105,215,65+j*80,i===j||i===2?cols[j]:grey,4)+T(262,71+j*80,dir?['成熟','碰伤'][j]:['8','9'][j],cols[j],19))
 f=dir?['调弱红色，成熟度少扣 3 分','碰伤判断多扣 1 分','合起来少扣 2 分'][i]:['这条路影响 8','另一条路影响 9','一个信号沿两条路径传递'][i];break}
case 'overfit':case 'fruit':case 'clustering':{
 const points=[[40,105],[78,147],[82,116],[129,130],[157,158],[204,72],[257,59],[273,104],[184,95],[235,127]]
 s=points.map(([x,y],j)=>C(x,y,6,cols[j<5?0:1])).join('')
 if(kind==='clustering')s+=each(2,j=>edge((j?260:58)+(j?-25.4:39.2)*i,j?90.2:133.2,12))
 else {s+=L(120+i*40,42,207+i*40,174,ink,2);if(kind==='overfit')s=points.map(([x,y],j)=>C(x,y,6,cols[j<5?0:1])).join('')+C(113,86,6,b)+(i?pathBorder():L(120,42,207,174,ink,2))}
 f=kind==='clustering'?(i?'再取各组平均位置':'圈出两个起点'):kind==='fruit'?'颜色和硬度各占一个方向':'孤立的橙点会影响边界';break}
case 'edge':case 'convolution':case 'segmentation':case 'diffusion':case 'guidance':{
 const noise=(x,y)=>Math.abs(Math.sin(x*23+y*91)*987)%1
 s=grid(24,12,24,39,12,(x,y)=>{
 let r=Math.hypot(x-11.5,y-5.5),v=r<5?.85:.13
 if(kind==='edge')v=i?(x===12?.98:.09):(x<12?.2:.8)
 if(kind==='segmentation')v=i?(v+x*.02>.7?1:0):Math.min(1,v*.74+x*.016)
 if(kind==='diffusion'||kind==='guidance'){let m=(kind==='guidance'?3-i:i)/3;v=v*(1-m)+noise(x,y)*m}
 return 'rgba(17,63,63,'+v+')'})
 if(kind==='convolution')s+='<rect x="'+(48+i*48)+'" y="74" width="36" height="36" fill="none" stroke="#eb7029" stroke-width="3"/>'
 f={edge:['一边亮，一边暗','只留下变化的地方'][i],segmentation:['圆形物体，背景逐渐变暗','逐格判断，分开物体和背景'][i],convolution:'橙框一次覆盖九个位置',diffusion:'噪声比例逐步增加',guidance:'从噪点到轮廓的示意'}[kind];break}
case 'earth':case 'mars':case 'shortest':case 'reward':{
 const map=kind==='earth'
 const path=(arr,c,w)=>each(arr.length-1,j=>L(...arr[j],...arr[j+1],c,w))
 const p=[[38,142],[105,62],[180,92],[243,45],[306,75]]
 if(map)s=path(p,a,6)+'<g transform="rotate('+[21,10,0][i]+' 38 142)">'+path(p,b,3)+'</g>'+C(38,142,7)+C(243,45,6)
 else if(kind==='shortest')s=L(47,130,282,130,i?grey:b,3)+L(47,130,165,57,i?a:grey,3)+L(165,57,282,130,i?a:grey,3)+T(100,76,'9')+T(226,76,'2')+T(165,153,'14')+[[47,130],[165,57],[282,130]].map(([x,y],j)=>C(x,y,15,ink)+T(x,y+5,[1,3,6][j],'white')).join('')
 else s=R(108,83,104,61,'#d4c8b5',12)+T(160,118,kind==='mars'?'岩石':'障碍')+path(i?[[36,144],[80,59],[248,59],[300,123]]:[[36,144],[88,115],[98,115]],i?a:b,4)+C(36,144,6)+C(300,123,7,a)
 f=map?['固定河口，仍能旋转','第二个地标还没对齐','两处同时重合'][i]:kind==='shortest'?(i?'经过 3 号点，合计 11':'直接过去用时 14'):(i?'绕开障碍到达终点':'沿直线走会受阻');break}
case 'story':case 'mail':s=each(2,j=>digit(u[(kind==='story'?[0,8]:[4,5])[j]][0],32+j*148,40,15)+T(92+j*148,180,i?'标注 '+u[(kind==='story'?[0,8]:[4,5])[j]][1]:'？',a));f='';break
case 'voice':s=L(15,103,321,103)+plot(t=>[16+t*304,103-42*Math.sin(2*Math.PI*t*(i+2))],160);f='相同时间里振动 '+(i+2)+' 次';break
case 'field-wild':case 'precision':{
 let n=kind==='precision'? (i?50:1):25
 s=grid(20,5,19,67,15,(x,y,j)=>j<n?a:'#d8d6c8')
 f=kind==='precision'?(i?'正常信九千封，误报占一半':'正常信一百封，误报约占 1%'):'每百组里约 25 组有动物';break}
case 'field-kepler':s=C(168,104,70,'#d18d37')+C(168,104,58,'#e4ab4a')+C(168,104,46,'#f4be66')+C(48+60*i,103,12,ink);f=i>0&&i<4?'小圆盘挡住一部分星光':'恒星完全露出';break
case 'field-go':s=each(7,j=>L(95+j*24,35,95+j*24,179,ink)+L(95,35+j*24,239,35+j*24,ink))+C(143,107,11,ink)+C(191,107,11,ink)+C(167,107,8,b)+(i?C(167,83,11,ink):'');f=i?'上方也出现黑子':'看红点左右的两颗黑子';break
}
return [s,f]
}

function draw(el,i){
 const d=JSON.parse(el.dataset.draw),[type,title,...args]=d
 let s='',foot='',heading=title
 const row=args[i%args.length]
 if(type==='trace'){
 const [xl,yl,x0,x1,lines]=args,lo=Math.min(...lines.flat()),hi=Math.max(...lines.flat()),pad=(hi-lo)*.08||1
 const X=j=>48+269*j/120,Y=y=>161-96*(y-lo+pad)/(hi-lo+2*pad)
 const fmt=x=>String(+x.toFixed(3))
 s=T(16,51,yl,ink,14,'start')+L(48,61,48,161)+L(48,161,317,161)
 if(lo<0&&hi>0)s+=L(48,Y(0),317,Y(0),grey)
 for(const val of hi===lo?[lo]:[lo,hi])s+=T(43,Y(val)+4,fmt(val),ink,12,'end')+L(48,Y(val),317,Y(val),'#d7dcd4')
 s+=each(3,j=>T(X(60*j),177,fmt(x0+(x1-x0)*j/2),ink,12))
 s+=lines.map((v,j)=>'<polyline points="'+v.map((y,k)=>X(k)+','+Y(y)).join(' ')+'" stroke="'+cols[j]+'" stroke-width="2.6" stroke-linejoin="round" fill="none"/>'+C(48,Y(v[0]),3,cols[j])+C(317,Y(v[120]),3,cols[j])).join('')
 foot=xl
 }else if(type==='scene'){[s,foot]=scene(args[0],i)}else if(type==='bars'){
  heading=row[0];s=bars(title.split('/'),row[1],row[2],row[3]||'',4);foot=row[4]||''
 }else if(type==='flow'){
 const [a,b,c,note]=row
 s=each(3,j=>R(45,40+48*j,246,34,i%3===j?cols[j]:'#dde5db',6)+T(168,63+48*j,[a,b,c][j],i%3===j?'white':ink,16)+(j<2?T(168,86+48*j,'↓',teal):''));foot=note
 }else if(type==='tokens'){
 const parts=['我','爱','北京','天','安','门'],ids=[7522,6414,19340,867,7837,10759]
 s=T(168,60,'我爱北京天安门',ink,22)
 s+=each(6,j=>{const x=33+54*j;return L(x,85,x,130,grey)+R(x-25,91,50,40,j===i?red:teal,5)+T(x,117,parts[j],'white',17)+T(x,155,ids[j],j===i?red:ink,14)})
 foot='第 '+(i+1)+' 个片段　「'+parts[i]+'」　编号 '+ids[i]
 }else if(type==='sample'){
 let x=[.23,.74,.46,.95,.12,.66][i],k=x<.6?0:x<.9?1:2
 s=T(168,60,'春天到了，窗外的'+['花','树','猫'][k]+'……',ink,19)+each(10,j=>R(14+31*j,91,28,38,cols[j<6?0:j<9?1:2])+T(28+31*j,116,j<6?'花':j<9?'树':'猫','white',16))+T(14+x*307,87,'▼',ink,15)+T(103,155,'60%',teal)+T(243,155,'30%',red)+T(307,155,'10%',gold)
 foot='抽到 '+x.toFixed(2)+'　落在「'+['花','树','猫'][k]+'」的区间'
 }else if(type==='mask'){
 const words=['维修店','今天','修','苹果']
 s=each(4,r=>T(68,65+r*34,words[r],r===i?red:ink,14,'end')+each(4,c=>R(80+c*61,45+r*34,56,28,c>r?'#e3e5dd':r===i?teal:'#b1cfc4')+T(108+c*61,64+r*34,c>r?'·':words[c],r===i&&c<=r?'white':ink,13)))
 foot='读到「'+words[i]+'」时能看到前 '+(i+1)+' 个位置'
 }else if(type==='res'){
 let m=[.02,.5,-1][i]
 s=L(38,129,298,129,teal,3)+L(38,129,38,64,red,2)+L(38,64,298,64,red,2)+L(298,64,298,129,red,2)+R(95,47,146,35,red,6)+T(168,70,'主路斜率 '+m,'white',16)+T(168,120,'捷径 × 1',teal,16)+C(38,129,16,ink)+C(298,129,16,ink)+T(38,135,'x','white',18)+T(298,135,'+','white',20)+T(168,165,'←　上游梯度为 1',ink)
 foot='两路相加　1 + ('+m+') = '+(1+m)
 }else if(type==='iris'){
 let a=window.observations.iris
 s=L(22,166,314,166)+L(22,42,22,166)+a.map((v,j)=>C(22+(v[i?2:0]-(i?1:4))* (i?45:70),166-(v[i?3:1]-(i?0:2))*46,2.9,cols[Math.floor(j/50)])).join('')
 heading=(i?'花瓣':'花萼')+'　横轴为长度，纵轴为宽度'
 foot='每点一朵花，三种颜色代表三个品种'
 }else if(type==='digit'){
 const a=window.observations.digits[args[0]+i]
 s=each(64,j=>R(28+j%8*16,43+Math.floor(j/8)*16,15,15,'rgba(9,61,58,'+(.04+.96*a[0][j]/16)+')'))+T(245,76,'真实数字 '+a[1],ink,16)+T(245,114,'线性模型 '+a[2],teal,16)+T(245,148,'隐藏层模型 '+a[3],red,16)
 foot='测试样本 '+a[4]+'　训练种子 17'
 }else if(type==='grid'){
 let x=i%3,y=Math.floor(i/3)
 s=each(25,j=>R(35+j%5*26,43+Math.floor(j/5)*26,24,24,(j%5>=x&&j%5<x+3&&Math.floor(j/5)>=y&&Math.floor(j/5)<y+3)?teal:grey))+each(9,j=>R(212+j%3*24,71+Math.floor(j/3)*24,22,22,j===i?red:grey))+T(188,115,'→',ink,20)
 foot='窗口移动到第 '+(i+1)+' 处，输出一个数'
 }else if(type==='curve'){
 const [label,values,note]=row
 heading=label
 const all=args.flatMap(v=>v[1]),lo=Math.min(...all),hi=Math.max(...all),point=(v,j)=>[32+270*j/(values.length-1),151-90*(v-lo)/(hi-lo||1)]
 s=L(24,159,311,159)+each(values.length,j=>{const p=point(values[j],j);return (j?L(...point(values[j-1],j-1),...p,teal,2):'')+C(...p,4)+T(p[0],p[1]-11,values[j],ink,13)})
 foot=note
 }else if(type==='gradient'||type==='step'){
 let P=x=>type==='gradient'?[22+(x-.35)*149,165-(x-2)**2*44]:[168+(x-2)*29,166-(x-2)**2*6]
 s=plot(t=>P(type==='gradient'?.35+t*2:2+(t-.5)*9))
 if(type==='gradient'){
 const h=[.5,.1,.01][i],a=P(1-h),b=P(1+h)
 s+=L(a[0],a[1],a[0],166)+L(b[0],b[1],b[0],166)+L(14,a[1]+(14-a[0])*88/149,209,a[1]+(209-a[0])*88/149,red,2)+C(...a,4)+C(...b,4)+T(222,61,'斜率 −2',red,18)+T(222,86,'间距 '+2*h,ink)
 foot='左 '+(1-h).toFixed(2)+'　中心 1　右 '+(1+h).toFixed(2)
 }else{
 const eta=[.25,.5,.8,1.1][i],q=j=>P(2-2*(1-2*eta)**j)
 s+=each(5,j=>(j?L(...q(j-1),...q(j),red,1.7):'')+C(...q(j),j===4?5:3,j===4?red:ink))+T(168,55,'η = '+eta,teal,18)
 foot=['逐步接近最低点','一步到达最低点','左右交替，逐渐靠近','左右交替，越走越远'][i]
 }
 }else if(type==='batches'){
 const n=[2,3,4,10][i]
 s=each(10,j=>R(19+j*30,78,26,42,cols[Math.floor(j/n)%4])+T(32+j*30,105,j+1,'white'))+T(168,151,'更新 '+Math.ceil(10/n)+' 次',teal,17)
 foot='相同颜色的相邻样本一起处理'
 }else if(type==='hidden'){
 const x=[0,2,3,5][i],p=u=>[32+54*u,151-45*Math.max(0,Math.min(u-1,2))]
 s=plot(t=>p(5*t))+C(...p(x),6)+T(86,175,'1')+T(194,175,'3')
 foot='输入 '+x+'　输出 '+Math.min(2,Math.max(0,x-1))
 }
 const svg=el.querySelector('svg')
 const prev=[...svg.querySelectorAll('rect,circle,line')].map(e=>Object.fromEntries([...e.attributes].map(a=>[a.name,a.value])))
 svg.innerHTML=T(168,25,heading,teal,15)+s+T(168,198,foot,ink,14)
 if(!reduce.matches&&prev.length&&prev.length===svg.querySelectorAll('rect,circle,line').length){
  const moved=[]
  svg.querySelectorAll('rect,circle,line').forEach((node,j)=>{
    for(const key of ['x','y','width','cx','cy','x1','y1','x2','y2']){
     if(!node.hasAttribute(key)||!(key in prev[j]))continue
     const from=+prev[j][key],to=+node.getAttribute(key)
     if(from!==to)moved.push({node,key,from,to})
    }
  })
  if(moved.length){
   const start=performance.now()
   const tween=t=>{
    const p=Math.min(1,Math.max(0,(t-start)/560)),q=p*p*(3-2*p)
    for(const m of moved)m.node.setAttribute(m.key,m.from+(m.to-m.from)*q)
    if(p<1)el.anim=requestAnimationFrame(tween)
   }
   cancelAnimationFrame(el.anim);tween(start)
  }
 }
}
const visible=new Set(),reduce=matchMedia('(prefers-reduced-motion:reduce)')
function sync(e){
 clearInterval(e.tick)
 if(!e.paused&&!document.hidden&&visible.has(e))e.tick=setInterval(()=>{e.pos=(e.pos+1)%+e.dataset.steps;draw(e,e.pos);if(e.choose)e.choose(e.pos)},+e.dataset.delay||2900)
}
const ob=new IntersectionObserver(items=>items.forEach(({target:e,isIntersecting:b})=>{if(b)visible.add(e);else visible.delete(e);sync(e)}),{threshold:.22})
document.querySelectorAll('[data-draw]').forEach(el=>{
 el.pos=0;draw(el,0)
 const opts=el.querySelectorAll('[data-observe]')
 if(opts.length){
   let stopped=reduce.matches
   const ctl=document.createElement('button')
   ctl.type='button';ctl.className='playback'
   const update=()=>{ctl.textContent=stopped?'演示':'暂停';el.paused=stopped;sync(el)}
   el.querySelector('p').prepend(ctl)
   ctl.onclick=()=>{stopped=!stopped;update()}
   el.dataset.steps=opts.length;el.dataset.delay=4800
   el.choose=i=>{opts.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));el.querySelector('output').textContent=opts[i].dataset.observe}
   opts.forEach((b,i)=>b.addEventListener('click',()=>{el.pos=i;stopped=true;update();draw(el,i)}))
   update();ob.observe(el)
 }
 else if(+el.dataset.steps>1){
 const button=document.createElement('button');button.type='button'
 el.paused=reduce.matches
 const label=()=>button.textContent=el.paused?'播放':'暂停'
 label()
 button.onclick=()=>{el.paused=!el.paused;label();sync(el)}
 el.querySelector('figcaption').prepend(button);ob.observe(el)
 }
})
document.addEventListener('visibilitychange',()=>visible.forEach(sync))
})()
