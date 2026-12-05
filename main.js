{
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const de=(n,d)=>n.toFixed(d).replace('.',',');

/* Menü */
const hdr=$('hdr'),burger=$('burger'),nav=$('nav');
if(burger)burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};

/* Schichtaufbau */
const xfig=$('xfig'),story=$('wand');
let P=0,lastStep=-1,drawWall=()=>{};
if(xfig&&story){
const T=[
  {n:"Die Bestandswand",d:"Das vorhandene Mauerwerk wird geprüft, gereinigt und, wo nötig, ausgebessert. Lose Putzstellen und Risse schließen wir mit passendem Mörtel.",k:"Typisch für Häuser aus den 50er bis 70er Jahren: 30 cm Ziegel oder Bims, kaum gedämmt. Hier liegt das größte Sparpotenzial.",c:"#B9734F",w:.2},
  {n:"Der Klebemörtel",d:"Er verbindet die Dämmplatte mit dem Untergrund. Bei unebenen alten Wänden kleben wir im Randwulst-Punkt-Verfahren und gleichen so Toleranzen aus.",k:"Bei schlechtem Untergrund wird zusätzlich gedübelt. Das prüfen wir vor Ort mit einer Haftprobe.",c:"#B8B0A0",w:.025},
  {n:"Die Dämmplatte",d:"Mineralwolle, Holzfaser oder EPS, hier 14 cm stark. Ab jetzt bleibt die Wärme im Haus, und die Wand innen wird spürbar wärmer.",k:"Wärmere Innenwände bedeuten auch: kein Tauwasser mehr in den Ecken und deutlich weniger Schimmelrisiko.",c:"#E8DDB8",w:.17},
  {n:"Die Armierung",d:"Armierungsmörtel mit eingebettetem Glasfasergewebe macht die Fläche rissfest und schützt die Dämmung dauerhaft.",k:"An Fensterecken legen wir Diagonalgewebe ein. So entstehen dort später keine Risse.",c:"#9DB09C",w:.03},
  {n:"Die Grundierung",d:"Sie sorgt für gleichmäßige Saugfähigkeit, damit der Oberputz überall gleich gut haftet und einheitlich trocknet.",k:"Die Grundierung wird im Farbton des Oberputzes eingefärbt. Das gibt ein gleichmäßigeres Ergebnis.",c:"#D8D2C6",w:.014},
  {n:"Der Oberputz",d:"Die sichtbare Oberfläche, mineralisch oder auf Silikonharzbasis, in Struktur und Farbe nach Wunsch. Fertig ist die neue Haut des Hauses.",k:"Fensterbänke, Dachüberstand und Sockel passen wir mit an, damit alles sauber abgeschlossen ist.",c:"#F7F3EA",w:.032}
];
const xs=document.createElementNS('http://www.w3.org/2000/svg','svg');xfig.appendChild(xs);
drawWall=()=>{
  const W=xfig.clientWidth,H=xfig.clientHeight;
  if(!W||!H)return;
  const a=i=>i===0?1:clamp((P-.06)/.84*5-(i-1),0,1);
  const s=clamp(Math.floor((P-.06)/.84*5+.5),0,5);
  const ud=a(2),U=1.4-(1.4-.22)*ud,q=U*25,ts=20-.13*q;
  /* Geometrie: schräger 3D-Wandschnitt */
  const D=Math.min(W*.2,H*.34),dx=D*.8,dy=-D*.55;
  const ins=W*.15,top=78-dy,bot=H-46;
  const wts=[.30,.03,.21,.04,.025,.045],mins=[0,7,0,8,6,9];
  const avail=W-ins-dx-26,sum=wts.reduce((x,y)=>x+y,0);
  let x=ins;const R=wts.map((w,i)=>{const ww=Math.max(w/sum*avail*.98,mins[i]);const r={x,w:ww,i,a:a(i)};x+=ww;return r});
  const end=x;
  const fills=['url(#bk)','url(#kl)','url(#wl)','url(#ms)','url(#gr)','url(#op)'];
  const P4=(p)=>p.map(v=>v[0].toFixed(1)+','+v[1].toFixed(1)).join(' ');
  let h=`<defs>
<linearGradient id="gi" x1="0" x2="1"><stop offset="0" stop-color="#F2CBA8"/><stop offset="1" stop-color="#F7E4D0"/></linearGradient>
<linearGradient id="go" x1="0" x2="1"><stop offset="0" stop-color="#E4EEF2"/><stop offset="1" stop-color="#C3D9E4"/></linearGradient>
<pattern id="bk" width="28" height="16" patternUnits="userSpaceOnUse"><rect width="28" height="16" fill="#DCCFBE"/><rect x="1" y="1" width="26" height="6.5" rx="1" fill="#B8694A"/><rect x="-13" y="9" width="26" height="6.5" rx="1" fill="#A85E41"/><rect x="15" y="9" width="26" height="6.5" rx="1" fill="#BF7454"/><path d="M3 3h6M18 5h5M-6 12h4M20 13h6" stroke="#9A553A" stroke-width=".8" opacity=".6"/></pattern>
<pattern id="kl" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#CFC8BA"/><circle cx="3" cy="3" r="1.1" fill="#A9A192"/><circle cx="8" cy="7" r=".9" fill="#B5AD9E"/></pattern>
<pattern id="wl" width="18" height="10" patternUnits="userSpaceOnUse"><rect width="18" height="10" fill="#EBDDA6"/><path d="M0 3q4.5-4 9 0t9 0M0 8q4.5-4 9 0t9 0" stroke="#CDB66F" stroke-width="1" fill="none"/><path d="M2 5.5q3-1.5 6 0" stroke="#D9C584" stroke-width=".7" fill="none"/></pattern>
<pattern id="ms" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#C9D3C4"/><path d="M0 .6H7M.6 0V7" stroke="#6E8A6F" stroke-width="1.1"/></pattern>
<pattern id="gr" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#E6DCCB"/><circle cx="2" cy="2" r=".6" fill="#D2C5AF"/></pattern>
<pattern id="op" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#F6F1E6"/><circle cx="2" cy="3" r=".9" fill="#DCD1BD"/><circle cx="8" cy="2" r=".6" fill="#E3D9C7"/><circle cx="6" cy="8" r="1" fill="#D6CAB4"/><circle cx="10.5" cy="10" r=".7" fill="#E0D5C2"/><circle cx="3" cy="10.5" r=".5" fill="#D9CEB9"/></pattern>
</defs>`;
  h+=`<rect width="${W}" height="${H}" fill="url(#go)"/><rect width="${ins}" height="${H}" fill="url(#gi)"/>`;
  /* Geisterumriss der noch fehlenden Schichten */
  R.forEach(r=>{if(r.a<1)h+=`<polygon points="${P4([[r.x,top],[r.x+r.w,top],[r.x+r.w+dx,top+dy],[r.x+dx,top+dy]])}" fill="none" stroke="#9FB0B8" stroke-dasharray="4 4"/><rect x="${r.x}" y="${top}" width="${r.w}" height="${bot-top}" fill="none" stroke="#9FB0B8" stroke-dasharray="4 4"/>`});
  /* Schichten als Quader, von innen nach außen gezeichnet */
  R.forEach(r=>{
    if(r.a<=0)return;
    const e=1-r.a,ox=e*e*W*.35,oy=-e*e*40,op=clamp(r.a*1.8,0,1);
    const x0=r.x+ox,x1=r.x+r.w+ox,t=top+oy,b=bot+oy,cur=r.i===s;
    const f=fills[r.i];
    const front=`<rect x="${x0}" y="${t}" width="${r.w}" height="${b-t}" fill="${f}"/>`;
    const tp=P4([[x0,t],[x1,t],[x1+dx,t+dy],[x0+dx,t+dy]]);
    const sd=P4([[x1,t],[x1+dx,t+dy],[x1+dx,b+dy],[x1,b]]);
    h+=`<g opacity="${op}">${front}<rect x="${x0}" y="${t}" width="${r.w}" height="${b-t}" fill="none" stroke="#6F6758" stroke-width=".7"/>`;
    h+=`<polygon points="${tp}" fill="${f}"/><polygon points="${tp}" fill="#fff" opacity=".32" stroke="#6F6758" stroke-width=".7"/>`;
    h+=`<polygon points="${sd}" fill="${f}"/><polygon points="${sd}" fill="#2a2a2a" opacity=".2" stroke="#6F6758" stroke-width=".7"/>`;
    if(cur&&r.i>0)h+=`<polygon points="${tp}" fill="none" stroke="#2E4D38" stroke-width="2.2"/><rect x="${x0}" y="${t}" width="${r.w}" height="${b-t}" fill="none" stroke="#2E4D38" stroke-width="2.2"/>`;
    h+=`</g>`;
  });
  /* Wärmestrom */
  for(let k=1;k<=5;k++){const y=top+(bot-top)*k/6,o=k===3?1:clamp(1-ud*1.2,0,1),len=ins*.3+(end+40-ins*.3)*(1-.55*ud);
    if(o<=0)continue;h+=`<g opacity="${o}"><path class="flow" d="M${ins*.3} ${y}H${len}" stroke="#D0662F" stroke-width="${3.5-2*ud}" fill="none" stroke-linecap="round"/><path d="M${len} ${y-6}l9 6-9 6Z" fill="#D0662F"/></g>`}
  /* Nummern: alle sechs, gleichmäßig verteilt, mit Linie zur Schicht */
  const lx0=ins+dx*.5+14,lx1=end+dx*.5-14,ly=24;
  R.forEach((r,i)=>{const lx=lx0+(lx1-lx0)*i/5,ax=r.x+r.w/2+dx*.5,ay=top+dy*.5,on=r.a>.5,cur=i===s;
    h+=`<path d="M${lx} ${ly+12}L${ax} ${ay}" stroke="${on?'#2E4D38':'#9FB0B8'}" stroke-width="1" ${on?'':'stroke-dasharray="3 3"'}/><circle cx="${ax}" cy="${ay}" r="2.5" fill="${on?'#2E4D38':'#9FB0B8'}"/>`;
    h+=`<circle cx="${lx}" cy="${ly}" r="${cur?13:11}" fill="${on?'#2E4D38':'#FBF9F5'}" stroke="${on?'#2E4D38':'#9FB0B8'}" stroke-width="${cur?3:1}"/><text x="${lx}" y="${ly+4.5}" text-anchor="middle" font-size="12.5" font-weight="700" font-family="Manrope,sans-serif" fill="${on?'#fff':'#56615A'}">${i+1}</text>`});
  h+=`<g font-family="Manrope,sans-serif" font-size="14" font-weight="700" style="paint-order:stroke;stroke-width:4px"><text x="12" y="${H-16}" fill="#8A4A24" stroke="#F7E4D0">innen 20 °C</text><text x="${W-12}" y="${H-16}" text-anchor="end" fill="#2F5D74" stroke="#C3D9E4">außen −5 °C</text></g>`;
  xs.setAttribute('viewBox',`0 0 ${W} ${H}`);xs.innerHTML=h;
  $('iU').textContent=de(U,2);$('iQ').textContent=Math.round(q)+' W/m²';$('iT').textContent=de(ts,1)+' °C';$('ibar').style.width=(P*100).toFixed(1)+'%';
  if(s!==lastStep){lastStep=s;$('sstep').textContent=`Schritt ${s+1} von 6`;$('stitle').textContent=T[s].n;$('sdesc').textContent=T[s].d;$('sdenk').textContent=T[s].k}
};
new ResizeObserver(()=>drawWall()).observe(xfig);
}

/* Scrollen */
let ticking=false;
function onScroll(){ticking=false;
  if(hdr)hdr.classList.toggle('solid',scrollY>10);
  if(story){const r=story.getBoundingClientRect(),span=r.height-innerHeight,np=clamp(-r.top/span,0,1);if(Math.abs(np-P)>.001){P=np;drawWall()}}
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();

/* Kontaktformular */
const form=$('form');
if(form){
  try{const t=new URLSearchParams(location.search).get('thema');if(t&&$('f-topic'))$('f-topic').value=t}catch(e){}
  form.addEventListener('submit',e=>{e.preventDefault();$('ok').hidden=false});
}

/* Bildergalerie mit Großansicht */
document.querySelectorAll('.gal').forEach(gal=>{
  const figs=[...gal.querySelectorAll('figure')].filter(f=>f.querySelector('img'));let cur=0;
  const lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Bild vergrößert');
  lb.innerHTML='<button class="x" aria-label="Schließen">×</button><button class="pv" aria-label="Vorheriges Bild">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="nx" aria-label="Nächstes Bild">›</button>';
  document.body.appendChild(lb);
  const li=lb.querySelector('img'),lc=lb.querySelector('figcaption');
  const show=i=>{cur=(i+figs.length)%figs.length;const f=figs[cur],im=f.querySelector('img');li.src=im.src;li.alt=im.alt;lc.textContent=(cur+1)+' / '+figs.length+'  ·  '+im.alt;lb.hidden=false};
  const close=()=>{lb.hidden=true};
  figs.forEach((f,i)=>{f.addEventListener('click',()=>show(i));f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(i)}})});
  lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=()=>show(cur-1);lb.querySelector('.nx').onclick=()=>show(cur+1);
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
});

/* Sanftes Einblenden */
if('IntersectionObserver' in window&&!reduce){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.1});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}
}
/* Zeitleiste: Linie füllt sich beim Scrollen, Punkte leuchten auf */
(()=>{const tl=document.getElementById('tl2');if(!tl)return;const line=tl.querySelector('.tline');const items=[...tl.querySelectorAll('.tli')];
const up=()=>{const r=tl.getBoundingClientRect(),vh=innerHeight,mid=vh*.6;const p=Math.max(0,Math.min(1,(mid-r.top)/r.height));line.style.setProperty('--p',p.toFixed(4));
items.forEach(li=>{const d=li.querySelector('.dot').getBoundingClientRect();li.classList.toggle('on',d.top<mid)})};
addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()})();
/* Zähler */
(()=>{const els=document.querySelectorAll('[data-count]');if(!els.length||!('IntersectionObserver' in window))return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);const el=en.target,to=+el.dataset.count,suf=el.dataset.suffix||'',from=el.dataset.plain?to-100:0,t0=performance.now(),D=1400;
const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);el.textContent=Math.round(from+(to-from)*e)+(k===1?suf:'');if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
els.forEach(el=>io.observe(el))})();
/* Bewerben: Post-it öffnen */
(()=>{const b=document.getElementById('bewerben'),bg=document.getElementById('postit');if(!b||!bg)return;
const x=bg.querySelector('.px');const open=()=>{bg.hidden=false;x.focus()};const close=()=>{bg.hidden=true;b.focus()};
b.addEventListener('click',open);x.addEventListener('click',close);bg.addEventListener('click',e=>{if(e.target===bg)close()});
addEventListener('keydown',e=>{if(!bg.hidden&&e.key==='Escape')close()})})();
/* Lüftung: Sommer/Winter umschalten, automatisch im Wechsel bis jemand klickt */
(()=>{const sc=document.getElementById('lscene');if(!sc)return;const bs=[...sc.querySelectorAll('.lmode button')];let auto=true;
const set=m=>{sc.dataset.mode=m;bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m))};
bs.forEach(b=>b.addEventListener('click',()=>{auto=false;set(b.dataset.m)}));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(auto)set(sc.dataset.mode==='sommer'?'winter':'sommer')},7000)})();
/* Team: Kachel antippen zeigt Spezialisierung (bleibt in der Kachel) */
(()=>{const ms=[...document.querySelectorAll('.mate.flip')];if(!ms.length)return;
const tog=m=>{const o=!m.classList.contains('open');ms.forEach(x=>{x.classList.remove('open');x.setAttribute('aria-expanded','false')});if(o){m.classList.add('open');m.setAttribute('aria-expanded','true')}};
ms.forEach(m=>{m.addEventListener('click',()=>{if(matchMedia('(hover:hover)').matches)return;tog(m)});m.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog(m)}})});
document.addEventListener('click',e=>{if(!e.target.closest('.mate.flip'))ms.forEach(x=>{x.classList.remove('open');x.setAttribute('aria-expanded','false')})})})();

/* Vorher/Nachher-Slider (Maus + Touch + Tastatur) */
(()=>{document.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('.ba-range');let drag=false,sx=0,sy=0,dec=false;
const set=v=>{v=Math.max(0,Math.min(100,v));b.style.setProperty('--p',v+'%');r.value=Math.round(v)};
const at=x=>{const k=b.getBoundingClientRect();set((x-k.left)/k.width*100)};
b.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;sy=e.clientY;dec=e.pointerType==='mouse';if(dec){at(e.clientX);b.setPointerCapture(e.pointerId)}});
b.addEventListener('pointermove',e=>{if(!drag)return;if(!dec){const dx=Math.abs(e.clientX-sx),dy=Math.abs(e.clientY-sy);if(dx<6&&dy<6)return;if(dy>dx){drag=false;return}dec=true;try{b.setPointerCapture(e.pointerId)}catch(_){}}at(e.clientX)});
const end=e=>{if(drag&&!dec&&e.type==='pointerup')at(e.clientX);drag=false};
b.addEventListener('pointerup',end);b.addEventListener('pointercancel',()=>{drag=false});
r.addEventListener('input',()=>set(+r.value));});})();
