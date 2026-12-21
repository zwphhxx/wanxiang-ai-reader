(()=>{
const input=document.querySelector('#words'),line=document.querySelector('#split'),result=document.querySelector('#count')
const w=new Worker('edition/bpe.js')
let seq=0
const run=()=>w.postMessage({id:++seq,value:input.value})
w.onerror=()=>{result.textContent='词表暂时没有载入，请刷新后重试。';line.replaceChildren()}
w.onmessage=({data:{id,parts,total}})=>{
 if(id!==seq)return
 line.replaceChildren()
 for(const [word,ids] of parts){
   const span=document.createElement('span')
   span.textContent=word
   span.title=ids.join(' · ')
   if(ids.length>1)span.dataset.size=ids.length
   line.append(span)
 }
 result.textContent=total?Array.from(input.value).length+' 个字符，'+total+' 个 token'+(parts.some(p=>p[1].length>1)?'。下划线表示一个字跨了多个片段。':''):'输入一句话，看看它分成几段。'
}
input.oninput=run
run()
})()
