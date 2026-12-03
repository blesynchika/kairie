/* KAỊRIE branded pack illustrations + live hero touches */
(function(){
  // Matte stand-up pouch: zip top, logo, name, round product window, geometric base
  const PAL={
    grains:    {bg:'#0F4D3A',kind:'seeds',  col:'#EBD9A8'},
    thickeners:{bg:'#6f2a15',kind:'powder', col:'#7a5230'},
    leaves:    {bg:'#14502f',kind:'leaves', col:'#254d26'},
    spices:    {bg:'#7e3017',kind:'pods',   col:'#b3361a'},
    condiments:{bg:'#43291a',kind:'balls',  col:'#3b2412'},
    seafood:   {bg:'#0A3629',kind:'strands',col:'#b0572a'},
    oils:      {bg:'#5c4208',kind:'liquid', col:'#E8A412'},
    snacks:    {bg:'#2b5a43',kind:'chips',  col:'#E7CF98'}
  };
  const DESC={Egusi:'Melon Seeds',Ogbono:'Wild Mango Seeds',Ugu:'Fluted Pumpkin Leaves',Onugbu:'Bitter Leaf',Ukwa:'African Breadfruit',Ehuru:'African Nutmeg'};
  let uid=0;
  function lines(name){
    const w=name.split(/\s+/),out=[];let cur='';
    w.forEach(x=>{if((cur+' '+x).trim().length>10&&cur){out.push(cur);cur=x}else cur=(cur+' '+x).trim()});
    if(cur)out.push(cur);return out;
  }
  function filling(kind,col){
    const cx=100,cy=206,R=38;let s='';
    let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const pts=[];for(let i=0;i<150;i++){const x=cx-R+rnd()*2*R,y=cy-R+rnd()*2*R;if((x-cx)**2+(y-cy)**2<=(R-1)**2)pts.push([+x.toFixed(1),+y.toFixed(1),i+Math.floor(rnd()*7)])}
    if(kind==='seeds'){s+=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="#c9a96a"/>`;pts.forEach(([x,y,i])=>s+=`<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="${i%3?col:'#F6EBCB'}" stroke="#b8975a" stroke-width=".5" transform="rotate(${(i*47)%180} ${x} ${y})"/>`)}
    else if(kind==='powder'){s+=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="${col}"/>`;pts.forEach(([x,y,i])=>s+=`<circle cx="${x}" cy="${y}" r="${i%5?1.2:2}" fill="${i%2?'#4a2f18':'#a98156'}"/>`)}
    else if(kind==='leaves'){s+=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="#173a1a"/>`;pts.forEach(([x,y,i])=>{if(i%2)s+=`<circle cx="${x}" cy="${y}" r="7" fill="${i%4?'#2f6b34':'#1f4d24'}"/>`})}
    else if(kind==='pods'){s+=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="#5a1d0e"/>`;pts.forEach(([x,y,i])=>s+=`<ellipse cx="${x}" cy="${y}" rx="7" ry="3" fill="${i%3?col:'#d7592c'}" transform="rotate(${(i*53)%180} ${x} ${y})"/>`)}
    else if(kind==='balls'){s+=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="#1f1209"/>`;pts.forEach(([x,y,i])=>{if(i%2)s+=`<circle cx="${x}" cy="${y}" r="7" fill="${i%3?'#4a2d17':'#6b4526'}"/>`})}
    else if(kind==='strands'){s+=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="#8a3f1c"/>`;pts.forEach(([x,y,i])=>s+=`<rect x="${x-8}" y="${y}" width="16" height="3.4" rx="1.7" fill="${i%3?col:'#e39a55'}" transform="rotate(${(i*61)%120-60} ${x} ${y})"/>`)}
    else if(kind==='liquid')s+=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="${col}"/><ellipse cx="88" cy="190" rx="22" ry="7" fill="#fff" opacity=".35" transform="rotate(-25 88 190)"/>`;
    else if(kind==='chips'){s+=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="#caa968"/>`;pts.forEach(([x,y,i])=>s+=`<path d="M${x-7} ${y+4}L${x} ${y-6}L${x+7} ${y+4}Z" fill="${i%3?col:'#d1b678'}" transform="rotate(${(i*41)%90-45} ${x} ${y})"/>`)}
    return s;
  }
  function diamonds(){
    let s='';
    for(let i=0;i<5;i++){const x=20+i*40;
      s+=`<path d="M${x} 262L${x+18} 278L${x} 294L${x-18} 278Z" fill="${i%2?'#D4A017':'#B5522A'}"/><path d="M${x} 269L${x+10} 278L${x} 287L${x-10} 278Z" fill="#F8F5EC"/><path d="M${x} 273L${x+5} 278L${x} 283L${x-5} 278Z" fill="${i%2?'#B5522A':'#0F4D3A'}"/>`;
      s+=`<path d="M${x+20} 262L${x+30} 278L${x+20} 294L${x+10} 278Z" fill="none" stroke="#D4A017" stroke-width="1.4"/>`;
    }
    return s;
  }
  window.packSVG=function(name,cat){
    const P=PAL[cat]||PAL.grains,id='p'+(uid++),L=lines(name),desc=DESC[name]||'';
    const longest=Math.max(...L.map(s=>s.length));
    const fs=L.length===1?(longest<=6?22:longest<=8?19:16):(longest<=8?17:longest<=10?15:13),lh=fs*1.15;
    const ny=134+fs*.35-((L.length-1)*lh)/2;
    const nameT=L.map((s,i)=>`<text x="100" y="${(ny+i*lh).toFixed(1)}" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="600" font-size="${fs}" letter-spacing="2.6" fill="#F8F5EC">${s.toUpperCase().replace(/&/g,'&amp;')}</text>`).join('');
    const dy=ny+(L.length-1)*lh+12;
    const body='M16 6H184L192 40L196 256Q196 280 170 285Q100 294 30 285Q4 280 4 256L8 40Z';
    return `<svg viewBox="0 0 200 300" role="img" aria-label="${name} pack illustration">
      <defs>
        <clipPath id="${id}c"><path d="${body}"/></clipPath>
        <clipPath id="${id}w"><circle cx="100" cy="206" r="38"/></clipPath>
        <linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".22" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
        <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
      </defs>
      <path d="${body}" fill="${P.bg}"/>
      <g clip-path="url(#${id}c)">
        <rect x="0" y="0" width="200" height="300" fill="${P.bg}"/>
        <path d="M0 26H200M0 30H200" stroke="#000" stroke-opacity=".28" stroke-width="1.6"/>
        <path d="M0 24H200" stroke="#fff" stroke-opacity=".18" stroke-width="1.2"/>
        <rect x="0" y="6" width="200" height="14" fill="#000" opacity=".16"/>
        <g transform="translate(83 40) scale(.28)"><path d="M58 54C38 50 28 30 33 6C55 10 66 32 58 54Z" fill="#F8F5EC"/><path d="M62 54C82 50 92 30 87 6C65 10 54 32 62 54Z" fill="#F8F5EC"/><path d="M8 62H112C109 92 88 114 60 114C32 114 11 92 8 62Z" fill="#F8F5EC"/><path d="M8 62H112C100 71 82 75 60 75C38 75 20 71 8 62Z" fill="#D4A017"/></g>
        <text x="100" y="98" text-anchor="middle" font-family="Playfair Display,serif" font-weight="700" font-size="27" letter-spacing=".6" fill="#F8F5EC">KAỊRIE</text>
        ${nameT}
        ${desc?`<text x="100" y="${dy.toFixed(1)}" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="500" font-size="6.4" letter-spacing="1.6" fill="#F8F5EC" opacity=".85">(${desc.toUpperCase()})</text>`:''}
        <circle cx="100" cy="206" r="42" fill="#000" opacity=".25"/>
        <g clip-path="url(#${id}w)">${filling(P.kind,P.col)}<circle cx="100" cy="206" r="38" fill="url(#${id}g)"/></g>
        <circle cx="100" cy="206" r="39" fill="none" stroke="#F8F5EC" stroke-opacity=".7" stroke-width="2"/>
        <g>${diamonds()}</g>
        <rect width="200" height="300" fill="url(#${id}s)"/>
      </g>
      <path d="${body}" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="1"/>
    </svg>`;
  };

  // Catalogue cards
  const CATS=['grains','thickeners','leaves','spices','condiments','seafood','oils','snacks'];
  function build(ul,cat,variant){
    const grid=document.createElement('div');grid.className='pgrid';
    ul.querySelectorAll('li').forEach(li=>{
      const small=li.querySelector('small');const note=small?small.textContent:'';
      const name=(li.firstChild.textContent||'').trim();
      const card=document.createElement('div');card.className='pcard';
      card.innerHTML=`<div class="pic">${packSVG(name,cat)}</div><div class="cap"><h3>${name}</h3>${note?`<small>${note}</small>`:''}</div>`;
      grid.appendChild(card);
    });
    ul.replaceWith(grid);
  }

  // Hero floating packs
  document.querySelectorAll('[data-pack]').forEach(el=>{el.innerHTML=packSVG(el.dataset.pack,el.dataset.cat)});

  // Rotating "on the pot" word
  const rot=document.getElementById('rot');
  if(rot){const w=['Egusi','Ogbono','Ukwa','Oha leaves','Onugbu','Achicha','Ogiri'];let i=0;
    setInterval(()=>{rot.classList.add('out');setTimeout(()=>{i=(i+1)%w.length;rot.textContent=w[i];rot.classList.remove('out')},450)},2400)}
})();
