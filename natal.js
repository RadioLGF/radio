/* Natal LGF — pisca-pisca, gorro no logo, Noel LGF (laranja com detalhes azuis) e bolinhas com as músicas de Natal.
   Liga sozinho de 1/12 a 6/1. Para testar fora da data: ?natal=1 */
(function(){
 const d=new Date(),m=d.getMonth()+1,dia=d.getDate();
 const ativo=(m===12)||(m===1&&dia<=6)||/[?&]natal=1/.test(location.search);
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

 const NOEL=`<svg class="noel" viewBox="0 0 140 170" role="img" aria-label="Noel da Rádio LGF">
  <ellipse cx="70" cy="164" rx="44" ry="5" fill="#000" opacity=".25"/>
  <path d="M30 160 C28 120 40 96 70 94 C100 96 112 120 110 160 Z" fill="#FF6B1A"/>
  <path d="M66 96 h8 v64 h-8z" fill="#1E5BFF"/>
  <rect x="30" y="128" width="80" height="11" rx="3" fill="#0B1E5B"/><rect x="62" y="126" width="16" height="15" rx="3" fill="none" stroke="#FFB27A" stroke-width="3"/>
  <path d="M34 104 C20 112 16 128 22 140" stroke="#FF6B1A" stroke-width="14" stroke-linecap="round" fill="none"/>
  <circle cx="22" cy="142" r="8" fill="#1E5BFF"/>
  <path d="M106 104 C122 104 128 90 126 78" stroke="#FF6B1A" stroke-width="14" stroke-linecap="round" fill="none"/>
  <circle cx="126" cy="74" r="8" fill="#1E5BFF"/>
  <line x1="126" y1="66" x2="126" y2="52" stroke="#F4F6FF" stroke-width="1.5"/>
  <rect x="122" y="47" width="8" height="5" rx="1.5" fill="#F4F6FF"/>
  <circle cx="126" cy="38" r="11" fill="#1E5BFF"/><circle cx="122" cy="34" r="3" fill="#fff" opacity=".55"/>
  <text x="126" y="41" text-anchor="middle" font-size="7" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">LGF</text>
  <circle cx="70" cy="66" r="24" fill="#F2C9A0"/>
  <path d="M44 66 C44 104 96 104 96 66 C90 80 80 84 70 84 C60 84 50 80 44 66Z" fill="#F4F6FF"/>
  <path d="M58 78 C64 74 76 74 82 78 C76 82 64 82 58 78Z" fill="#E3E7F5"/>
  <circle cx="61" cy="62" r="3" fill="#0B1E5B"/><circle cx="79" cy="62" r="3" fill="#0B1E5B"/>
  <circle cx="70" cy="70" r="4.5" fill="#E8977A"/>
  <path d="M54 56 q7-5 14 0M72 56 q7-5 14 0" stroke="#F4F6FF" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  <path d="M44 50 C48 22 76 10 104 24 L96 50 Z" fill="#FF6B1A"/>
  <rect x="40" y="44" width="60" height="12" rx="6" fill="#1E5BFF"/>
  <circle cx="106" cy="24" r="8" fill="#1E5BFF"/>
 </svg>`;

 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

 function banner(){
  const live=document.querySelector('.panel[data-p=aovivo]');if(!live||live.querySelector('.natal-banner'))return;
  const b=document.createElement('div');b.className='natal-banner';
  b.innerHTML=NOEL+`<div><h2>É Natal na Rádio LGF! 🎄</h2><p>O nosso Noel trocou o vermelho pelo laranja. Aperta o play e vem pra roda.</p><div class="bolas" id="bolas"></div></div>`;
  live.prepend(b);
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
