// Once all four rooms have been seen, Anushka comes in, waves and says let's connect. Once per visit.
(()=>{
  const all=['library','study','kitchen','balcony'], linger=20000;
  const get=k=>{try{return sessionStorage.getItem(k)}catch{return null}}, put=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}};
  const seen=new Set((get('roomsSeen')||'').split(',').filter(Boolean));
  const css=document.createElement('style');
  css.textContent=`
  #bye{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);position:fixed;inset:0;z-index:6;overflow:hidden;background:linear-gradient(90deg,rgba(48,30,20,.35),rgba(48,30,20,.66) 45%,rgba(48,30,20,.6));display:flex;align-items:flex-end;justify-content:center;gap:clamp(10px,3vw,54px);animation:byein .5s ease-out}@keyframes byein{from{opacity:0}}
  #bye canvas{flex:none;height:min(84vh,780px);margin-bottom:-1.5vh;filter:drop-shadow(0 10px 16px rgba(30,15,5,.45));animation:stroll 1.1s cubic-bezier(.2,.75,.3,1) backwards}@keyframes stroll{from{transform:translateX(-70vw)}}
  #bye .talk{align-self:center;text-align:center;color:#f6d365;font:italic 700 clamp(19px,3.6vh,34px)/1.3 'Courier Prime','Courier New',monospace;-webkit-text-stroke:.16em #2b1a0c;paint-order:stroke fill;text-shadow:.09em .09em 0 #2b1a0c;animation:byein .5s .9s ease-out backwards}
  #bye h2{font-size:clamp(40px,9vh,84px);line-height:1.1;margin:.12em 0 0}
  #bye .stay{border:0;background:none;color:inherit;font:inherit;font-size:1.15em;text-shadow:inherit;-webkit-text-stroke:inherit;paint-order:inherit;cursor:pointer;padding:4px 10px}#bye .stay:hover,#bye .stay:focus-visible{color:#fff3b8;outline:none;text-decoration:underline;text-underline-offset:.2em}
  #bye .talk svg{display:block;width:clamp(74px,14vh,120px);margin:4px auto 6px;overflow:visible}
  #bye .links{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;-webkit-text-stroke:0;text-shadow:none}
  #bye .links a{background:#fffaf0;color:#a83a5e;border:2.5px solid #d4587f;border-radius:99px;font:400 clamp(20px,3.2vh,27px)/1 'Architects Daughter',cursive;padding:13px 28px;text-decoration:none;transition:transform .2s}#bye .links a:hover,#bye .links a:focus-visible{background:#d4587f;color:#fffaf0;transform:scale(1.05) rotate(-1.5deg);outline:none}
  #bye .shut{position:absolute;right:18px;top:max(14px,env(safe-area-inset-top));width:42px;height:42px;border:0;border-radius:50%;background:#fffaf0ee;color:#4f3627;font:400 26px/1 'Architects Daughter',cursive;cursor:pointer}#bye .shut:hover,#bye .shut:focus-visible{background:#fff;outline:2px solid #ffb765}
  body:has(#bye) :is(#sub,#back,#mapbtn,#mail,#wall .point){visibility:hidden!important}
  @media (max-aspect-ratio:1/1){#bye{flex-direction:column-reverse;align-items:center;justify-content:flex-start;gap:12px;background:rgba(48,30,20,.6)}#bye canvas{height:52vh}#bye .talk{align-self:auto;padding:0 12px;font-size:min(5.4vw,34px)}#bye h2{font-size:clamp(38px,12vw,64px)}#bye .talk svg{width:64px;margin:0 auto 4px}}
  @media (prefers-reduced-motion:reduce){#bye,#bye *{animation:none!important}}`;
  document.head.append(css);
  let frames=null, asked=false, up=null, timer;
  const ready=()=>{ // fetch the two waving pictures and clear the green behind her
    if(asked)return; asked=true; const img=new Image();
    img.onload=()=>{frames=[215,849].map(x=>{const c=Object.assign(document.createElement('canvas'),{width:420,height:1024}), g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(img,-x,0);
      const d=g.getImageData(0,0,420,1024), p=d.data; for(let i=0;i<p.length;i+=4){const m=Math.max(p[i],p[i+2]), green=p[i+1]-m; if(green>6){p[i+3]=Math.max(0,255-(green-6)*3.2);p[i+1]=m}} g.putImageData(d,0,0); return c})};
    img.src='assets/ap-wave.webp'};
  const due=()=>all.every(r=>seen.has(r))&&get('saidBye')!=='1'&&!!frames&&!up;
  function wave(then){
    put('saidBye','1'); $('next').hidden=true; clearTimeout(timer); const back=document.activeElement;
    const b=document.createElement('div'); b.id='bye'; b.setAttribute('role','dialog'); b.setAttribute('aria-label',"Thank you for coming in! Let's connect or keep exploring!");
    b.innerHTML=`<div class="talk"><p>Thank you for coming in!</p><h2>Let's connect</h2><button class="stay">or keep exploring!</button><svg viewBox="0 0 110 96" aria-hidden="true">${point(['#d4587f',[22,8,66,86]])}</svg><div class="links">${connectLinks()}</div></div><button class="shut" aria-label="Close">×</button>`;
    const c=Object.assign(document.createElement('canvas'),{width:420,height:1024}), g=c.getContext('2d'); c.setAttribute('aria-hidden','true'); b.prepend(c);
    const beat=[0,1,0,1,0,1,0,0,0,0]; let n=0; const draw=()=>{g.clearRect(0,0,420,1024);g.drawImage(frames[beat[n++%beat.length]],0,0)}; draw(); const tick=still?0:setInterval(draw,290);
    const shut=()=>{if(up!==b)return; up=null; clearInterval(tick); removeEventListener('keydown',key,true); b.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}); setTimeout(()=>b.remove(),250); back?.focus?.(); then?.()};
    const key=e=>{if(e.key==='Escape'){e.stopPropagation();shut()}}; addEventListener('keydown',key,true);
    b.onclick=e=>{if(!e.target.closest('a,h2,p'))shut()}; document.body.append(b); up=b; b.querySelector('.shut').focus({preventScroll:true});
  }
  // she never interrupts: not while something is open, the map is out, or a letter is being read
  const quiet=()=>big.hidden&&!busy&&!document.hidden&&!$('map').classList.contains('open')&&!post.busy()&&room!=='vibes';
  function wait(ms){clearTimeout(timer); if(all.every(r=>seen.has(r))&&get('saidBye')!=='1')timer=setTimeout(()=>due()&&quiet()?wave():wait(3000),ms)}
  function visit(name){if(all.includes(name)&&!seen.has(name)){seen.add(name);put('roomsSeen',[...seen].join(','))} if(seen.size>1)ready(); wait(linger)}
  // the pink button: on to the next room not seen yet, and after the last one, goodbye; then the tour is over and the button goes
  const next=$('next'), order=['study','kitchen','library','balcony'];
  const ahead=()=>{const i=order.indexOf(room), rest=[1,2,3].map(k=>order[(i+k)%4]); return rest.find(r=>!seen.has(r))};
  const label=()=>{next.hidden=!order.includes(room)||get('saidBye')==='1'; next.textContent=ahead()?'next room →':'finish the tour →'};
  next.onclick=async()=>{if(busy||up)return; const to=ahead(); if(to){glide(to);return} ready(); for(let i=0;i<40&&!frames;i++)await new Promise(r=>setTimeout(r,100)); if(frames&&!up)wave(label)};
  addEventListener('room',e=>{visit(e.detail);label()}); visit(room); label();
  // or as they reach for the map or the way out, and then carry on to where they were going
  const map=$('mapbtn').onclick, out=$('back').onclick;
  $('mapbtn').onclick=()=>due()&&!busy?wave(map):map();
  $('back').onclick=()=>due()&&!busy&&big.hidden&&!rooms[room].from?wave(out):out();
})();
