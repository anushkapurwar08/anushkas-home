// Phones only: every room fits on one screen, with its caption and buttons outside the picture. Laptops are untouched.
(()=>{
  const upright=matchMedia('(max-aspect-ratio:1/1)'), flat=matchMedia('(min-aspect-ratio:1/1) and (max-height:500px)');
  // the part of each painting that holds everything worth tapping: left edge and width
  const frame={study:[272,930],library:[262,1080],kitchen:[330,900],balcony:[370,950],vibes:[436,806],courtyard:[0,1672]};
  const art={study:'ap-study',library:'ap-library',kitchen:'ap-kitchen-blue',balcony:'ap-balcony',vibes:'ap-den',courtyard:'ap-courtyard2'};
  const css=document.createElement('style');
  css.textContent=`
  #haze{display:none}
  body.fit #haze{display:block;position:fixed;inset:-40px;z-index:0;background:center/cover;filter:blur(22px) brightness(1.04) saturate(.9);pointer-events:none}
  body.fit #view{position:relative;z-index:1;overflow:hidden;display:grid;place-items:center}
  body.fit .gift,body.fit .spot,body.fit .knob>rect{pointer-events:all}body.fit .gift{stroke:#fff;stroke-opacity:0;stroke-width:34}
  @media (max-aspect-ratio:1/1){
    body.fit #view{padding:74px 0 172px}
    body.fit #wall{width:100vw;border-radius:16px;overflow:hidden;box-shadow:0 8px 26px rgba(70,45,20,.3)}
    #mapbtn{width:62px;border-width:3px;border-radius:13px}#mapbtn img{border-radius:10px}#mapbtn b{font-size:13px;bottom:-12px;padding:0 9px}
    #mail.kept{top:max(14px,env(safe-area-inset-top))!important;right:90px!important;font-size:13px}#mail.kept svg{width:50px}#mail.kept b{padding:0 9px;margin-top:-7px}
    body.fit:not(:has(#big:not([hidden]),#map.open)) #sub{bottom:auto!important;top:calc(100dvh - 164px);font-size:clamp(16px,4.7vw,28px)!important;line-height:1.25!important;height:92px;display:grid;place-content:center}
    #next{bottom:max(16px,env(safe-area-inset-bottom));white-space:nowrap}
    @media (max-width:385px){#back{font-size:15px;padding:6px 12px;left:10px}#mapbtn{right:10px}#mail.kept{right:78px!important}}
    body:has(#big:not([hidden])) #sub{visibility:hidden}
    #big:has(.menu){align-items:flex-start;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:66px 0 28px}#big .spread.menu{width:95vw!important;margin:0;flex:none}
  }
  @media (min-aspect-ratio:1/1) and (max-height:500px){
    body.fit #wall{width:min(100vw,calc(100dvh * 1672 / 941))}
    body #sub{font-size:16px!important;bottom:8px!important;padding:0 24vw!important;transition:opacity .35s}body.looked:not(:has(#map.open)) #sub{opacity:0}body:has(#map.open) #sub,body:has(#big:not([hidden])) #sub{visibility:hidden}
    #next{top:auto;bottom:10px;font-size:16px;padding:10px 14px}#mapbtn{width:76px}#map svg{width:auto;height:94vh;margin:0}
    #big .job{max-height:none;margin:auto}#big:has(.job){overflow-y:auto;padding:46px 0 14px}#big .item{height:52vh}.tag{width:min(440px,56vw)}.paper{padding:40px 30px 14px;font-size:14px;line-height:1.36}.paper h3{margin-bottom:8px}.paper p{margin-bottom:7px}.paper img{margin-bottom:7px}.paper img.conquest{height:40px}.paper img.pinch{width:50px;height:50px}.paper img.shoffr{height:46px}.label{margin-top:9px;padding-top:8px}
    #big .spread{margin-bottom:0}.letter{font-size:16px!important}.letter h1{font-size:25px!important}
  }
  @media (pointer:coarse){.point g{animation:none!important}.halo{animation:none!important;opacity:.8}#bye{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}`;
  document.head.append(css);
  const haze=document.createElement('div'); haze.id='haze'; document.body.prepend(haze);
  let timer;
  function fit(){
    const on=upright.matches||flat.matches, pic=wall.firstElementChild, [x,w]=upright.matches?frame[room]:[0,1672];
    document.body.classList.toggle('fit',on);
    pic?.setAttribute('viewBox',`${x} 0 ${w} 941`); wall.style.aspectRatio=on?`${w}/941`:'';
    if(on)haze.style.backgroundImage=`url(assets/${art[room]}.webp)`;
    // held sideways the caption lies over the picture, so it leaves once it has been read
    document.body.classList.remove('looked'); clearTimeout(timer); if(flat.matches)timer=setTimeout(()=>document.body.classList.add('looked'),6000);
  }
  addEventListener('room',fit); upright.addEventListener('change',fit); flat.addEventListener('change',fit); fit();
})();
