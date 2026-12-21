document.querySelectorAll('.replicate').forEach(form=>{
 const field=form.querySelector('input'),out=form.querySelector('output')
 field.oninput=()=>out.textContent=''
 form.onsubmit=e=>{
  e.preventDefault()
  const raw=field.value.trim().replace(/[％%]$/,'').replace(/，/g,'.')
  const ok=/^\d*\.?\d+$/.test(raw)&&Math.abs(Number(raw)-Number(form.dataset.expected))<1e-8
  out.textContent=ok?'结果一致。'+form.dataset.reason:'再检查一下单位和计算。'+form.dataset.reason
 }
})
