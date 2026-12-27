const preview=document.querySelector('.preview img')
const options=document.querySelector('.options')
const caption=document.createElement('p')
caption.className='caption'
caption.setAttribute('aria-live','polite')
caption.textContent=options.querySelector('[aria-pressed=true] span').textContent
options.after(caption)
options.addEventListener('click',event=>{
 const choice=event.target.closest('button')
 if(!choice||choice.getAttribute('aria-pressed')==='true')return
 for(const el of options.children)el.setAttribute('aria-pressed',String(el===choice))
 caption.textContent=choice.querySelector('span').textContent
 preview.alt=choice.dataset.alt
 preview.src='media/'+choice.dataset.screen+'.webp'
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  preview.animate([{opacity:.55,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'})
})
const modal=document.querySelector('dialog'),film=modal.querySelector('video')
document.querySelector('.play').addEventListener('click',event=>{
 if(!modal.showModal)return
 event.preventDefault()
 modal.showModal()
 film.play().catch(()=>{})
})
modal.onclick=event=>{if(event.target!==film)modal.close()}
modal.onclose=()=>film.pause()
