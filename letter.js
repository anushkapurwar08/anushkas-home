// The letter a bird brings once the painting has settled. The words live in letter.txt:
// the first line is the heading, everything after it is the letter.
const connect=[ // shown in the letter and in the goodbye. Add Twitter here when it is ready: ['Twitter','https://x.com/...'],
  ['LinkedIn','https://www.linkedin.com/in/anushka-purwar-5479712aa/'],
  ['Email','mailto:f20231173@pilani.bits-pilani.ac.in']];
const connectLinks=(cls='')=>connect.map(([n,u])=>`<a class="${cls}" href="${u}"${u.startsWith('http')?' target="_blank" rel="noopener"':''}>${n}</a>`).join('');
const post=(()=>{
  const resume='assets/Anushka-Purwar.pdf', map=document.getElementById('mapbtn'); // map: we are inside the house
  // Movie reccos land in Anushka's inbox through this Formspree form
  const formspree='https://formspree.io/f/xrpkowqw';
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const get=(s,k)=>{try{return s.getItem(k)}catch{return null}}, put=(s,k,v)=>{try{s.setItem(k,v)}catch{}};
  const css=document.createElement('style');
  css.textContent=`
  #post{position:fixed;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(48,30,20,0);transition:background .5s;perspective:1400px}
  #post.on{background:rgba(48,30,20,.5)}#post.flying{pointer-events:none}
  #post .bird{position:absolute;left:50%;top:50%;width:min(62vw,62vh);height:min(62vw,62vh);margin:calc(min(62vw,62vh)/-2) 0 0 calc(min(62vw,62vh)/-2);background-repeat:no-repeat}
  .env{position:absolute;width:min(74vw,420px);aspect-ratio:1.5;cursor:pointer;transform-style:preserve-3d}
  .env svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 12px 18px rgba(40,20,10,.4))}
  .env .flap{transform-origin:50% 0;transform-box:fill-box}
  .letter{position:relative;width:min(88vw,800px);max-height:90vh;max-height:90dvh;box-sizing:border-box;overflow:auto;scrollbar-width:thin;scrollbar-color:#b9c9e4 transparent;padding:38px 48px 0;border-radius:3px;color:#466596;font:400 20px/1.5 'Architects Daughter',cursive;
    background:radial-gradient(90% 60% at 0 0,#ffd9c4,#ffd9c400 75%),radial-gradient(80% 55% at 100% 30%,#cfe3f7,#cfe3f700 78%),radial-gradient(90% 50% at 10% 100%,#dcd8f5,#dcd8f500 75%),radial-gradient(80% 45% at 100% 100%,#ffdccb,#ffdccb00 75%),#fffaf1;box-shadow:0 22px 50px rgba(30,15,5,.5),inset 0 0 0 7px #fffaf1b0}
  .letter h1{font:400 34px/1.2 'Architects Daughter',cursive;margin:0 0 14px;color:#c4567a}.letter .words p{white-space:pre-wrap;margin:0 0 .75em}
  .letter .sprig{position:absolute;right:18px;top:12px;width:62px;opacity:.85;pointer-events:none}
  .letter .go{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;position:sticky;bottom:0;margin:10px -48px 0;padding:14px 20px 20px;background:linear-gradient(#fdeee600,#fdeee6 14px)}
  .letter .go>:not(.card){border:2px solid #d4587f;border-radius:99px;font:400 19px/1 'Architects Daughter',cursive;padding:11px 24px;cursor:pointer;text-decoration:none}
  .letter .in{background:#d4587f;color:#fffaf0}.letter .in:hover,.letter .in:focus-visible{background:#b9446a;border-color:#b9446a;outline:none}.letter .cv{background:#fffaf0aa;color:#a83a5e}.letter .cv:hover,.letter .cv:focus-visible{background:#fbe3e6;outline:none}
  .letter .reccos{margin:22px 0 0;padding-top:16px;border-top:2px dashed #eba98f}.letter .reccos p{margin:0 0 12px}
  .letter .reccos h2{display:flex;align-items:center;gap:9px;font:400 23px/1.2 'Architects Daughter',cursive;color:#6d5597;margin:0 0 4px}.letter .reccos h2 svg{width:32px;flex:none}
  .letter .reccos input{display:block;width:100%;box-sizing:border-box;border:0;border-bottom:1.6px solid #9db4d6;border-radius:0;background:none;color:#466596;font:400 18px/1.3 'Architects Daughter',cursive;padding:9px 2px 5px;margin:0 0 8px}
  .letter .reccos input::placeholder{color:#6b80a3;opacity:1}.letter .reccos input:focus{outline:none;border-bottom-color:#6d5597;box-shadow:0 1.5px 0 #6d5597}
  .letter .reccos .row{display:flex;gap:16px;align-items:flex-end}.letter .reccos .row input{flex:1;min-width:0;margin:0}
  .letter .reccos button{flex:none;border:0;border-radius:99px;background:#7d65a8;color:#fffaf0;font:400 18px/1 'Architects Daughter',cursive;padding:10px 18px;cursor:pointer}.letter .reccos button:hover,.letter .reccos button:focus-visible{background:#655089;outline:none}.letter .reccos button:disabled{opacity:.6}
  .letter .reccos .note{margin:10px 0 0;color:#6d5597}.letter .reccos .note:empty{display:none}
  .letter .go .to{border-color:#8ba6d3;background:#fffaf0aa;color:#466596}.letter .go .to:hover,.letter .go .to:focus-visible{background:#dce8f8;outline:none}
  .letter .card{position:absolute;bottom:calc(100% - 4px);left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 28px);background:#fffdf8;border:2px solid #8ba6d3;border-radius:16px;padding:8px;box-shadow:0 12px 30px rgba(60,50,90,.35);display:grid;gap:2px;cursor:default;font:inherit;line-height:1.3}.letter .card[hidden]{display:none}
  .letter .card a{display:block;padding:9px 16px;border-radius:10px;color:#466596;text-decoration:none;font-size:16px;overflow-wrap:anywhere}.letter .card b{display:block;font-weight:400;font-size:20px;color:#c4567a}.letter .card a:hover,.letter .card a:focus-visible{background:#e8f0fb;outline:none}
  .letter .glit{position:relative;display:inline-block;white-space:nowrap;padding:0 .4em;margin:0;color:#9c2456;font-size:1.12em;line-height:1.3;isolation:isolate}
  .letter .glit svg{position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1;overflow:visible}.letter .glit .tw{animation:glint 1.9s ease-in-out infinite alternate}.letter .glit .tw+.tw{animation-delay:-1.2s;animation-duration:1.4s}@keyframes glint{from{opacity:.15}to{opacity:1}}
  @media (prefers-reduced-motion:reduce){.letter .glit .tw{animation:none}}
  .letter .shut{position:absolute;left:10px;top:8px;width:34px;height:34px;border:0;background:none;color:#8a6d55;font:400 24px/1 'Architects Daughter',cursive;cursor:pointer}
  #mail{position:fixed;top:max(14px,env(safe-area-inset-top));left:62px;z-index:3;width:36px;height:36px;border:0;border-radius:50%;background:#fffaf0ee;color:#4f3627;cursor:pointer;display:grid;place-items:center;padding:0}#mail:hover,#mail:focus-visible{background:#fff;outline:2px solid #ffb765}#mail svg{width:21px;height:21px}
  #mail.kept{left:auto;width:auto;height:auto;border-radius:0;background:none;outline:none;color:#4f3627;font:400 16px/1.5 'Architects Daughter',cursive;transition:transform .2s;justify-items:center}#mail.kept:hover,#mail.kept:focus-visible{transform:scale(1.06) rotate(-2deg);background:none;outline:none}
  #mail.kept svg{width:clamp(54px,5vw,76px);height:auto;filter:drop-shadow(0 4px 7px rgba(80,50,20,.35))}#mail.kept b{font-weight:400;background:#fffaf0;border-radius:99px;padding:0 12px;margin-top:-9px;position:relative}
  #big:not([hidden])~#mail,#map.open~#mail{visibility:hidden}
  .letter.whole .go{background:none}
  @media (max-width:767px){.letter{padding:42px 24px 0;font-size:18px}.letter .go{margin:10px -24px 0;padding:14px 8px 16px;gap:8px}.letter .go>:not(.card){font-size:16px;padding:11px 15px}.letter h1{font-size:28px}.letter .reccos h2{font-size:20px}.letter .reccos input{font-size:16px;letter-spacing:-.3px}.letter .reccos .row{flex-wrap:wrap;justify-content:center}.letter .reccos .row input{flex:1 0 100%}}`;
  document.head.append(css);
  const seal='<path d="M150 118c-15-13-10-27-1-22 1 0 1 1 1 2 0-1 0-2 1-2 9-5 14 9-1 22z" fill="#f7d9d3"/>';
  const envelope=`<svg viewBox="0 0 300 200"><rect width="300" height="200" rx="7" fill="#e9d3a6" stroke="#a37c4c" stroke-width="2"/><path d="M0 7L150 118 300 7V193Q300 200 293 200H7Q0 200 0 193Z" fill="#f7e8c8" stroke="#a37c4c" stroke-width="2" stroke-linejoin="round"/><path d="M3 197L118 95M297 197L182 95" stroke="#a37c4c" stroke-width="1.6" fill="none"/>
    <g class="flap"><path d="M2 3H298L156 113Q150 118 144 113Z" fill="#fbefd4" stroke="#a37c4c" stroke-width="2" stroke-linejoin="round"/><circle cx="150" cy="106" r="22" fill="#b8323a"/><circle cx="150" cy="106" r="16.5" fill="none" stroke="#8f222b" stroke-width="1.6"/>${seal}</g></svg>`;
  const bloom=(x,y,k,t)=>`<g transform="translate(${x} ${y}) rotate(${t}) scale(${k})">${[0,72,144,216,288].map((a,i)=>`<path transform="rotate(${a})" d="M0-1C-6-5-6.500-13-1.500-14.500 0-13.500 1-13.700 2-14.500 7-12.500 6-5 0-1Z" fill="${i%2?'#ffd95e':'#fbcb3f'}" stroke="#d99a1e" stroke-width=".9" stroke-linejoin="round"/><path transform="rotate(${a})" d="M0-4L.3-9" stroke="#e5a52a" stroke-width=".8" stroke-linecap="round"/>`).join('')}<circle r="3.4" fill="#e08a2c" stroke="#b8651a" stroke-width=".8"/></g>`;
  const sprig='<svg class="sprig" viewBox="0 0 66 90" aria-hidden="true"><path d="M33 88Q37 58 27 24M34 66Q46 56 50 42M34 74Q22 66 14 54" fill="none" stroke="#86a066" stroke-width="1.9" stroke-linecap="round"/><path d="M35 78q11-9 17-5-7 8-17 5M33 60q-12-3-13-11 10 0 13 11" fill="#a9c189" stroke="#7d9660" stroke-width=".9"/>'+bloom(26,19,1.18,8)+bloom(51,38,.85,-14)+bloom(13,50,.66,24)+'</svg>';
  const box='<svg viewBox="0 0 40 34" aria-hidden="true" fill="none" stroke="#5b4630" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M18 24v8h5v-8" fill="#c99a62"/><path d="M11 6h17q8 0 8 9v9H11z" fill="#9fc0dc"/><path d="M4 24v-9q0-9 7-9t7 9v9z" fill="#c4dbec"/><path d="M7 15l8-1v6l-8 1z" fill="#fffaf0"/><path d="M27 15V3h6v4h-6" fill="#d4587f"/></svg>';
  const glitter=()=>{ // a highlighter stroke full of glitter, a little different every time
    const hue=['#f2b41f','#fff','#ff6f9f','#fff','#9d78ea','#58abea','#f2b41f'], rnd=(a,b)=>a+Math.random()*(b-a);
    const dust=(n,a,b)=>Array.from({length:n},(_,i)=>`<circle cx="${rnd(4,196).toFixed(1)}" cy="${rnd(4,28).toFixed(1)}" r="${rnd(a,b).toFixed(2)}" fill="${hue[i%hue.length]}"/>`).join('');
    const star=(x,y,k,c)=>`<path d="M${x} ${y-k}Q${x} ${y} ${x+k} ${y}Q${x} ${y} ${x} ${y+k}Q${x} ${y} ${x-k} ${y}Q${x} ${y} ${x} ${y-k}" fill="${c}"/>`;
    return `<svg viewBox="0 0 200 32" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gl"><stop stop-color="#ffc9d9"/><stop offset=".35" stop-color="#ffdcb8"/><stop offset=".7" stop-color="#e2d2fb"/><stop offset="1" stop-color="#c9e2fa"/></linearGradient></defs><path d="M3 7Q50 1 104 4T197 3Q201 14 196 27 150 31 92 28T5 30Q-2 18 3 7Z" fill="url(#gl)"/>${dust(90,.4,1)}<g class="tw">${dust(46,.7,1.5)}${star(5,3,7.5,'#f2b41f')}${star(152,30,5.5,'#ff6f9f')}</g><g class="tw">${dust(46,.7,1.5)}${star(196,4,8,'#f2b41f')}${star(62,1,5,'#9d78ea')}</g></svg>`};
  function reccos(){ // the little movie form at the end of the letter
    const f=document.createElement('form'); f.className='reccos';
    f.innerHTML=`<p>Fav movie genre - <span class="glit">${glitter()}disaster & horror</span>. Drop suggestions, if any</p><h2>${box}Drop your movie reccos!</h2><input name="film" required maxlength="200" autocomplete="off" aria-label="Your movie suggestion" placeholder="A disaster/horror film I must see…"><div class="row"><input name="from" maxlength="80" autocomplete="name" aria-label="Your name (optional)" placeholder="your name (optional)"><button>Send it →</button></div><p class="note" role="status"></p>`;
    const note=f.querySelector('.note'), send=f.querySelector('button');
    f.onsubmit=async e=>{e.preventDefault(); const film=f.elements.film.value.trim(), from=f.elements.from.value.trim(); if(!film)return;
      send.disabled=true; note.textContent='Sending…';
      try{const a=await fetch(formspree,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({recommendation:film,from:from||'anonymous',_subject:'New movie rec'})}); if(!a.ok)throw 0; f.reset(); note.textContent="Noted ✦ thank you - I'll go watch it."}
      catch{note.textContent="Hmm, that didn't go through. Try again?"} send.disabled=false};
    return f}
  // the bird: four wing positions, flying towards us, each square cell centred on its envelope
  let frames=null; const bird=new Image();
  bird.onload=()=>{const fw=Math.floor(bird.width/4); frames=[0,1,2,3].map(n=>{const c=Object.assign(document.createElement('canvas'),{width:fw,height:fw}); c.getContext('2d').drawImage(bird,-n*fw,(fw-bird.height)/2); return c})};
  bird.src='assets/ap-bird-front.webp';
  let words=null; const ready=fetch('letter.txt',{cache:'no-cache'}).then(r=>r.ok?r.text():Promise.reject()).catch(()=>"Hi, I'm Anushka").then(t=>words=t);
  const wait=t=>new Promise(r=>setTimeout(r,t)); let up=null;
  const again=document.createElement('button'); again.id='mail'; again.hidden=true; again.setAttribute('aria-label','Read the letter again');
  again.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="1.6"/><path d="M3.5 6.5L12 13l8.5-6.5"/></svg>';
  if(map){ // in every room, the letter waits right under the map
    again.className='kept'; again.hidden=false; again.innerHTML=envelope.replace('<svg ','<svg aria-hidden="true" ')+'<b>Letter</b>';
    const place=()=>{const r=map.getBoundingClientRect(); if(!r.width)return; again.style.top=r.top+r.height+24+'px'; again.style.right=innerWidth-r.right+(r.width-again.offsetWidth)/2+'px'};
    map.querySelector('img').addEventListener('load',place); new ResizeObserver(place).observe(map); addEventListener('resize',place); setTimeout(place,0); document.fonts?.ready.then(place)}
  again.onclick=e=>{e.stopPropagation();open()}; document.body.append(again);
  function close(walk){if(!up)return; const p=up; up=null; p.classList.remove('on'); p.animate([{opacity:1},{opacity:0}],{duration:260,fill:'forwards'}); setTimeout(()=>p.remove(),270); again.hidden=false; if(walk)setTimeout(()=>dispatchEvent(new Event('comein')),still?0:320)}
  async function read(p){ // the letter itself
    await ready; if(up!==p)return; const cut=words.indexOf('\n'), head=cut<0?words:words.slice(0,cut), rest=cut<0?'':words.slice(cut).replace(/^\n+/,'').trimEnd();
    const l=document.createElement('div'); l.className='letter'; l.setAttribute('role','dialog'); l.setAttribute('aria-label','A letter from Anushka');
    l.innerHTML=`<button class="shut" aria-label="Close the letter">×</button>${sprig}<h1></h1><div class="words"></div><div class="go"><button class="in">${map?'back to the house':'come in'}</button><a class="cv" href="${resume}" target="_blank" rel="noopener">just the resume</a><button class="to" aria-expanded="false">let's connect</button><div class="card" hidden>${connect.map(([n,u])=>`<a href="${u}"${u.startsWith('http')?' target="_blank" rel="noopener"':''}><b>${n}</b><span>${u.replace(/^mailto:|^https?:\/\/(www\.)?|\/$/g,'')}</span></a>`).join('')}</div></div>`;
    const h=l.querySelector('h1'), w=l.querySelector('.words'); h.textContent=head; w.append(...rest.split(/\n\s*\n/).map(t=>Object.assign(document.createElement('p'),{textContent:t}))); w.after(reccos());
    l.querySelector('.shut').onclick=()=>close(); l.querySelector('.in').onclick=()=>close(true);
    const card=l.querySelector('.card'), hello=l.querySelector('.go .to'), show=on=>{card.hidden=!on;hello.setAttribute('aria-expanded',on)};
    hello.onclick=e=>{e.stopPropagation();show(card.hidden)}; l.addEventListener('click',e=>{if(!card.contains(e.target))show(false)});
    p.append(l); new ResizeObserver(()=>l.classList.toggle('whole',l.scrollHeight<=l.clientHeight+1)).observe(l); // a paper strip behind the buttons only when the letter scrolls
    if(!still)l.animate([{transform:'translateY(60px) scale(.35,.2)',opacity:0},{transform:'none',opacity:1}],{duration:360,easing:'cubic-bezier(.2,.9,.3,1.1)'});
  }
  async function unseal(p,from=.42){ // the envelope opens and the letter slides out
    p.classList.add('on'); p.classList.remove('flying'); if(still)return read(p);
    const e=document.createElement('div'); e.className='env'; e.innerHTML=envelope; p.append(e);
    e.animate([{transform:`scale(${from})`},{transform:'scale(1)'}],{duration:330,easing:'cubic-bezier(.2,.8,.3,1.2)'}); await wait(330); if(up!==p)return;
    e.querySelector('.flap').animate([{transform:'scaleY(1)'},{transform:'scaleY(-.72)'}],{duration:260,easing:'ease-in-out',fill:'forwards'}); await wait(220); if(up!==p)return;
    e.animate([{transform:'none',opacity:1},{transform:'translateY(38vh) scale(.8)',opacity:0}],{duration:320,easing:'ease-in',fill:'forwards'}); setTimeout(()=>e.remove(),330); read(p);
  }
  function open(){if(up)return; const p=document.createElement('div'); p.id='post'; p.onclick=e=>{if(e.target===p)close()}; document.body.append(p); up=p; void p.offsetWidth; unseal(p); return p}
  async function deliver(){ // the bird flies in from the mountains
    if(up)return; put(sessionStorage,'letterRead','1'); for(let i=0;i<20&&!frames&&!still;i++)await wait(100); if(up)return; if(still||!frames)return open(); // no bird yet? give it two seconds
    const p=document.createElement('div'); p.id='post'; p.className='flying'; p.onclick=e=>{if(e.target===p)close()}; document.body.append(p); up=p;
    const c=Object.assign(document.createElement('canvas'),{className:'bird',width:frames[0].width,height:frames[0].width}), g=c.getContext('2d'); p.append(c);
    const order=[0,1,2,3]; let n=0, holding=true; const flap=()=>{g.clearRect(0,0,c.width,c.width);g.drawImage(frames[order[n++%4]],0,0);if(!holding)g.clearRect(c.width*.355,c.width*.69,c.width*.29,c.width*.31)}; flap(); const beat=setInterval(flap,95);
    await c.animate([{transform:'translate(16vw,-30vh) scale(.05)',opacity:0},{transform:'translate(13vw,-27vh) scale(.09)',opacity:1,offset:.12},{transform:'translate(-7vw,-15vh) scale(.32)',offset:.55},{transform:'translate(0,calc(min(62vw,62vh)*-.31)) scale(1)',opacity:1}],{duration:1150,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{});
    if(up!==p){clearInterval(beat);return}
    holding=false; flap(); unseal(p,c.offsetWidth*.262/Math.min(innerWidth*.74,420)); c.animate([{transform:'translate(0,calc(min(62vw,62vh)*-.31)) scale(1)',opacity:1},{transform:'translate(34vw,-85vh) scale(1.15)',opacity:1}],{duration:620,easing:'ease-in',fill:'forwards'}); setTimeout(()=>{clearInterval(beat);c.remove()},640);
  }
  addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  return {deliver,open,close,read:()=>get(sessionStorage,'letterRead')==='1',show:()=>again.hidden=false,busy:()=>!!up};
})();
