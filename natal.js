/* Natal LGF — pisca-pisca, gorro no logo, Noel LGF (laranja com detalhes azuis) e bolinhas com as músicas de Natal.
   Natal: 1/12 a 26/12. Virada (só um selo discreto de 2027, sem Mamãe Landa): 27/12 a 6/1.
   Plano 2027 da Rádio LGF aprovado pelo Jhonatan em 29/12/2026. Testes: ?natal=1 ou ?virada=1 */
(function(){
 const d=new Date(),m=d.getMonth()+1,dia=d.getDate(),q=location.search;
 const ativo=(m===12&&dia<=26&&!/[?&]virada=1/.test(q))||/[?&]natal=1/.test(q);
 const virada=!ativo&&((m===12&&dia>=27)||(m===1&&dia<=6)||/[?&]virada=1/.test(q));
 if(virada){
  const v=()=>{const live=document.querySelector('.panel[data-p=aovivo]');if(!live||live.querySelector('.virada-tag'))return;
   const t=document.createElement('p');t.className='virada-tag';t.textContent='✨ 2027 começou com música nova na Rádio LGF. Obrigada por cada play no Natal!';live.prepend(t)};
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',v):v();
  return;
 }
 if(!ativo)return;
 document.documentElement.classList.add('natal');
 const COR=['#FF6B1A','#1E5BFF','#F4F6FF','#FFB27A','#8FB0FF'];

 function pisca(){
  const h=document.querySelector('header');if(!h||h.querySelector('.pisca'))return;
  const n=Math.max(12,Math.round(innerWidth/46)),w=1000,step=w/n;
  let fio='M0 4',lps='';
  for(let i=0;i<n;i++){const x0=i*step,x1=x0+step;fio+=` Q${x0+step/2} 14 ${x1} 4`;
   const cx=x0+step/2,cy=9,c=COR[i%COR.length];
   lps+=`<g class="lp" style="color:${c};animation-delay:${(i%5)*.45}s"><rect x="${cx-2.2}" y="${cy-1}" width="4.4" height="3.6" rx=".8" fill="#0B1E5B"/><ellipse cx="${cx}" cy="${cy+7}" rx="3.6" ry="6" fill="${c}"/></g>`}
  const el=document.createElement('div');el.className='pisca';el.setAttribute('aria-hidden','true');
  el.innerHTML=`<svg viewBox="0 0 ${w} 30" preserveAspectRatio="none"><path class="fio" d="${fio}"/>${lps}</svg>`;
  h.style.position=h.style.position||'sticky';h.appendChild(el);
 }

 const GORRO='<svg class="gorro" viewBox="0 0 40 34" aria-hidden="true"><path d="M4 26 C8 10 20 2 33 6 L28 26 Z" fill="#FF6B1A"/><rect x="1" y="23" width="30" height="8" rx="4" fill="#1E5BFF"/><circle cx="34" cy="6" r="5" fill="#1E5BFF"/></svg>';

 const POSES=['mamae-landa','mamae-landa-acenando','mamae-landa-microfone','mamae-landa-presentes'];
 const NOEL='<img class="noel" src="social/'+POSES[new Date().getDate()%POSES.length]+'.jpg" width="161" height="200" alt="Landa de Mamãe Noel, com fone branco da Rádio LGF, segurando um presente">';

 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

 function banner(){
  const live=document.querySelector('.panel[data-p=aovivo]');if(!live||live.querySelector('.natal-banner'))return;
  const b=document.createElement('div');b.className='natal-banner';
  b.innerHTML=NOEL+`<div><h2>É Natal na Rádio LGF! 🎄</h2><p>A Mamãe Landa trouxe músicas novas de presente pra você. Abre o seu: aperta o play e vem pra roda.</p><div class="bolas" id="bolas"></div></div>`;
  live.prepend(b);
  const im=b.querySelector('.noel');let i=POSES.indexOf(im.src.split('/').pop().replace('.jpg',''));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{i=(i+1)%POSES.length;im.style.opacity=0;setTimeout(()=>{im.src='social/'+POSES[i]+'.jpg';im.style.opacity=1},300)},7000);
  bolas();
 }

 function bolas(){
  const box=document.getElementById('bolas');if(!box)return;
  const l=(window.MUS||[]).filter(x=>x.natal);
  if(!l.length){box.innerHTML='';return}
  box.innerHTML=l.map(x=>`<button class="bola" data-play="${esc(x.id)}" aria-label="Ouvir ${esc(x.t)}"><span class="tp"></span><span class="bl">${esc(x.t)}<small>▶ ouvir</small></span></button>`).join('');
 }

 function logo(){const a=document.querySelector('header .logo');if(a&&!a.querySelector('.gorro'))a.insertAdjacentHTML('afterbegin',GORRO)}

 function init(){
  logo();pisca();banner();
  document.addEventListener('click',e=>{const p=e.target.closest('.bola[data-play]');if(p&&window.tocarPrev)window.tocarPrev(p.dataset.play)});
  let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{document.querySelector('.pisca')?.remove();pisca()},250)});
  addEventListener('lgf:musicas',bolas);
 }
 document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
