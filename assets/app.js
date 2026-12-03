const hdr=document.getElementById('hdr'),nav=document.getElementById('nav'),burger=document.getElementById('burger');
const onScroll=()=>hdr.classList.toggle('scrolled',scrollY>40);onScroll();addEventListener('scroll',onScroll,{passive:true});
burger.onclick=()=>nav.classList.toggle('open');
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// Show a ready-made WhatsApp link (works everywhere, including sandboxed viewers)
function wa(form,text){
  let a=form.querySelector('.wa-link');
  if(!a){a=document.createElement('a');a.className='btn btn-ghost wa-link';a.target='_blank';a.rel='noopener';
    a.style.cssText='display:flex;justify-content:center;margin-top:14px;grid-column:1/-1';form.appendChild(a)}
  a.href='https://wa.me/250793524631?text='+encodeURIComponent(text);
  a.textContent='Tap to open WhatsApp and send →';a.scrollIntoView({block:'nearest',behavior:'smooth'});
}
const wl=document.getElementById('wl');
if(wl)wl.addEventListener('submit',e=>{e.preventDefault();const v=id=>document.getElementById(id).value;
  wa(wl,`Hello KAỊRIE! I'd like to join the waitlist.\nName: ${v('n')}\nLocation: ${v('m')}\nJoining as: ${v('t')}`)});
document.querySelectorAll('form[data-wa]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
  const lines=[...f.elements].filter(x=>x.name&&x.value).map(x=>`${x.name}: ${x.value}`);
  wa(f,`Hello KAỊRIE! ${f.dataset.wa}.\n`+lines.join('\n'))}));
if(location.search.includes('shot'))document.documentElement.classList.add('shot');
