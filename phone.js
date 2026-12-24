// Phones only: arrows for looking around a room, captions that step aside, and roomier cards. Laptops are untouched.
(()=>{
  const css=document.createElement('style');
  css.textContent=`
  @supports (height:100dvh){#wall{width:max(100vw,calc(100dvh * 1672 / 941))}}
  .look{display:none}
  @media (max-aspect-ratio:1/1){
    .look{display:grid;place-items:center;position:fixed;top:45%;z-index:2;width:44px;height:58px;border:0;background:#fffaf0e6;color:#a83a5e;font:400 30px/1 'Architects Daughter',cursive;box-shadow:0 3px 10px rgba(80,50,20,.35);transition:opacity .25s;cursor:pointer;padding:0}
    .look.r{right:0;border-radius:29px 0 0 29px;animation:beckon 1s ease-in-out 5 alternate}.look.l{left:0;border-radius:0 29px 29px 0}.look.end{opacity:0;pointer-events:none}@keyframes beckon{to{transform:translateX(-7px)}}
    #big:not([hidden])~.look,body:has(#map.open) .look,body:has(#bye) .look,body:has(#post) .look{display:none}
    #sub{transition:opacity .35s}body.looked:not(:has(#map.open)) #sub{opacity:0}
    body:has(#big:not([hidden])) #sub{visibility:hidden}
    #big:has(.menu){align-items:flex-start;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:66px 0 28px}#big .spread.menu{width:95vw!important;margin:0;flex:none}
  }
  @media (min-aspect-ratio:1/1) and (max-height:500px){
    body #sub{font-size:17px!important;bottom:10px!important;padding:0 190px 0 20px!important;transition:opacity .35s}body.looked:not(:has(#map.open)) #sub{opacity:0}body:has(#map.open) #sub,body:has(#big:not([hidden])) #sub{visibility:hidden}
    #next{top:auto;bottom:10px;font-size:17px;padding:10px 16px}#mapbtn{width:84px}#map svg{width:auto;height:94vh;margin:0}
    #big .job{max-height:none;margin:auto}#big:has(.job){overflow-y:auto;padding:46px 0 14px}#big .item{height:52vh}.tag{width:min(440px,56vw)}.paper{padding:40px 30px 14px;font-size:14px;line-height:1.36}.paper h3{margin-bottom:8px}.paper p{margin-bottom:7px}.paper img{margin-bottom:7px}.paper img.conquest{height:40px}.paper img.pinch{width:50px;height:50px}.paper img.shoffr{height:46px}.label{margin-top:9px;padding-top:8px}
    #big .spread{margin-bottom:0}.letter{font-size:16px!important}.letter h1{font-size:25px!important}
  }
  @media (pointer:coarse){.point g{animation:none!important}.halo{animation:none!important;opacity:.8}#bye{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
  @media (prefers-reduced-motion:reduce){.look.r{animation:none}}`;
  document.head.append(css);
  const side=(cls,sign,label)=>{const b=Object.assign(document.createElement('button'),{className:'look '+cls,textContent:cls==='l'?'←':'→'}); b.setAttribute('aria-label',label); b.onclick=()=>view.scrollBy({left:sign*view.clientWidth*.72,behavior:still?'auto':'smooth'}); $('next').after(b); return b};
  const left=side('l',-1,'Look to the left'), right=side('r',1,'Look to the right');
  let home=0, timer;
  const edges=()=>{left.classList.toggle('end',view.scrollLeft<12); right.classList.toggle('end',view.scrollLeft>view.scrollWidth-view.clientWidth-12)};
  // the caption has been read once they look around, or after a while
  const arrive=()=>{home=view.scrollLeft; document.body.classList.remove('looked'); clearTimeout(timer); timer=setTimeout(()=>document.body.classList.add('looked'),9000); edges()};
  view.addEventListener('scroll',()=>{edges(); if(Math.abs(view.scrollLeft-home)>60)document.body.classList.add('looked')},{passive:true});
  addEventListener('room',()=>setTimeout(arrive,60)); addEventListener('resize',edges); arrive();
})();
