// Reduz títulos e números grandes até caberem na largura disponível
function largura(el){const r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect().width}
document.fonts.ready.then(()=>{
  document.querySelectorAll('.big,.linha .n,h1,.titulo').forEach(el=>{
    const lim = el.matches('.linha .n') ? 300 : el.parentElement.clientWidth;
    let fs=parseFloat(getComputedStyle(el).fontSize);
    while(largura(el)>lim && fs>20){fs-=2;el.style.fontSize=fs+'px'}
  });
  document.body.dataset.pronto='1';
});
