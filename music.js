// The music that plays through the whole tour. Browsers only allow sound after a first tap or key press,
// so it waits for one, then carries on from the same moment on the next page.
(()=>{
  const file='assets/mountain-forest.m4a', loud=.8;
  const get=(s,k)=>{try{return s.getItem(k)}catch{return null}}, put=(s,k,v)=>{try{s.setItem(k,v)}catch{}};
  const tune=new Audio(); tune.loop=true; tune.preload='auto';
  let off=get(localStorage,'tourMuted')==='1', ready=false, fade;
  const css=document.createElement('style');
  css.textContent=`#sound{position:fixed;top:max(14px,env(safe-area-inset-top));left:16px;z-index:3;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:#fffaf0ee;color:#4f3627;cursor:pointer;display:grid;place-items:center}
    #sound:hover,#sound:focus-visible{background:#fff;outline:2px solid #ffb765}#sound svg{width:21px;height:21px}#sound .no{display:none}#sound.off .no{display:block}#sound.off .note{opacity:.45}`;
  document.head.append(css);
  const b=document.createElement('button'); b.id='sound';
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="note"><path d="M9 17.5V5.5l10-2v12"/><ellipse cx="6.5" cy="17.7" rx="2.7" ry="2.2" fill="currentColor"/><ellipse cx="16.5" cy="15.7" rx="2.7" ry="2.2" fill="currentColor"/></g><path class="no" d="M4 3l16 18"/></svg>';
  document.body.append(b);
  const back=document.getElementById('back'); // inside the house it sits beside the back button
  if(back){const place=()=>b.style.left=back.offsetLeft+back.offsetWidth+10+'px'; new ResizeObserver(place).observe(back); place()}
  const paint=()=>{b.classList.toggle('off',off);b.setAttribute('aria-label',off?'Turn the music on':'Turn the music off');b.setAttribute('aria-pressed',String(!off))};
  const rise=()=>{clearInterval(fade);tune.volume=0;fade=setInterval(()=>{tune.volume=Math.min(loud,tune.volume+.02);if(tune.volume>=loud)clearInterval(fade)},50)};
  const start=()=>{if(off||!ready||document.hidden||!tune.paused)return;tune.play().then(rise).catch(()=>{})};
  const remember=()=>{if(ready&&tune.currentTime)put(sessionStorage,'forestAt',tune.currentTime)};
  const pickUp=()=>{const t=+get(sessionStorage,'forestAt');if(t&&t<tune.duration)tune.currentTime=t};
  tune.onloadedmetadata=()=>{if(!ready){ready=true;pickUp()}start()};
  const bring=()=>fetch(file).then(r=>r.ok?r.blob():Promise.reject()).then(x=>tune.src=URL.createObjectURL(x)).catch(()=>tune.src=file);
  document.readyState==='complete'?bring():addEventListener('load',bring); // the pictures come first
  b.onclick=e=>{e.stopPropagation();off=!off;put(localStorage,'tourMuted',off?'1':'0');paint();off?tune.pause():start()};
  for(const k of ['pointerup','keydown','touchend'])addEventListener(k,e=>{if(!b.contains(e.target))start()},true);
  addEventListener('pagehide',()=>{remember();tune.pause()});
  addEventListener('pageshow',e=>{if(e.persisted){off=get(localStorage,'tourMuted')==='1';paint();pickUp();start()}});
  document.addEventListener('visibilitychange',()=>document.hidden?(remember(),tune.pause()):start());
  b.tune=tune; paint();
})();
