// ==UserScript==
// @name         Threads • Winter Gold
// @namespace    maxmossdev
// @version      4.12.0
// @description  Святкові SVG, хвоя, вогники та прикраси аватарок для Threads.
// @match        https://www.threads.com/*
// @match        https://threads.com/*
// @match        https://www.threads.net/*
// @match        https://threads.net/*
// @run-at       document-idle
// @noframes
// @grant        none
// @homepageURL  https://github.com/max-moss-dev/Threads-winter-edition
// @supportURL   https://github.com/max-moss-dev/Threads-winter-edition/issues
// @updateURL    https://raw.githubusercontent.com/max-moss-dev/Threads-winter-edition/main/threads-winter.meta.js
// @downloadURL  https://raw.githubusercontent.com/max-moss-dev/Threads-winter-edition/main/threads-winter.user.js
// ==/UserScript==

(() => {
  'use strict';
  // Зміни true на false, щоб вимкнути окрему деталь.
  const options = {
    navigation: true, reactions: true, avatars: true,
    pine: true, snowBank: false, snowfall: true, twinkle: true
  };
  if (self === top && [40,41,42,43,44,45,46,47,48,49,50,51].includes(window.__nyThreadsVer)) window.__nyStop?.();
  if (self !== top || !document.body || window.__nyThreadsVer >= 52 ||
      document.getElementById('tw-winter-style')) return;
  if (window.__nyThreadsVer === 31) window.__nyStop?.();
  window.__nyThreadsVer = 52;
  window.__nyThreads = true;

  const NS = 'http://www.w3.org/2000/svg';
  const style = document.createElement('style');
  style.id = 'tw-winter-style';
  style.textContent = `
    :root { --tw-gold:#ffcf70; --tw-ink:#f7f7fa; --tw-red:#ff4656 }
    :root[data-tw-light] { --tw-gold:#995000; --tw-ink:#252833; --tw-red:#d01031 }
    svg[data-tw-icon] { overflow:visible!important }
    svg[data-tw-icon] > :not([data-tw-art]):not(title):not(desc):not(defs) { opacity:0!important }
    [data-tw-art], [data-tw-art] * { pointer-events:none!important; user-select:none!important }
    [data-tw-art="gold"] { color:var(--tw-gold)!important; filter:drop-shadow(0 0 1.5px #ffae283d) }
    [data-tw-art="ink"] { color:var(--tw-ink)!important }
    [data-tw-art="red"] { color:var(--tw-red)!important }
    [data-tw-host] { position:relative!important }
    span[data-tw-art] { display:block!important; position:absolute!important; z-index:2; line-height:0 }
    #tw-trim { position:fixed; inset:0; overflow:hidden; z-index:999; contain:strict }
    #tw-trim > * { position:absolute; display:block }
    #tw-trim .pine { top:0; width:min(24vw,144px); height:auto }
    #tw-trim .bank { bottom:0; left:0 }
    #tw-trim .sky { left:0; top:0 }
    #tw-trim .tw-floor {
      position:absolute;bottom:0;left:0;right:0;
      top:var(--tw-floor-top,100%);height:auto;
      background:var(--tw-floor-color,#101113);
      pointer-events:none;display:none;
    }
    #tw-trim[data-tw-dock-visible] .tw-floor { display:block }
    #tw-trim .photo-snow {
      position:absolute;bottom:var(--tw-snow-bottom,0px);left:0;
      width:100%;height:min(33.333vw,186px);display:none;
      pointer-events:none;object-fit:fill;
    }
    #tw-trim[data-tw-dock-visible] .photo-snow { display:block }
    /* The snow image's own alpha keeps light off the dark gap. */
    #tw-trim img.photo-snow.tw-reflection, [data-tw-dock] .tw-dock-floor img.tw-reflection {
      display:none;
    }
    @supports (-webkit-mask-image:radial-gradient(black,transparent)) or (mask-image:radial-gradient(black,transparent)) {
      #tw-trim[data-tw-dock-visible] img.tw-reflection,
      [data-tw-dock] .tw-dock-floor img.tw-reflection {
        display:block;
        filter:sepia(.52) brightness(1.09);
        --tw-light-pools:radial-gradient(ellipse 20% 14% at 49% 80%,rgba(0,0,0,.42),transparent 100%),
          radial-gradient(ellipse 13% 11% at 16% 78%,rgba(0,0,0,.29),transparent 100%);
        -webkit-mask-image:var(--tw-light-pools);
        mask-image:var(--tw-light-pools);
      }
    }
    [data-tw-dock] > .tw-dock-floor {
      position:absolute!important;display:block!important;
      top:100%!important;bottom:auto!important;left:50%!important;
      transform:translateX(-50%)!important;width:100vw!important;
      height:var(--tw-dock-floor-height,48px)!important;pointer-events:none!important;
      background:var(--tw-floor-color,#101113)!important;
      z-index:-1!important;
    }
    [data-tw-dock] > .tw-dock-floor > img {
      position:absolute;display:block;left:0;top:var(--tw-dock-photo-top,-80px);
      width:100%;height:min(33.333vw,186px);object-fit:fill;pointer-events:none;
    }
    /* The native posting toast must remain unobstructed. */
    :root[data-tw-posting] #tw-trim :is(.tw-floor,.photo-snow,.bank),
    :root[data-tw-posting] [data-tw-dock] > .tw-dock-floor {
      display:none!important;
    }
    [data-tw-action-row] {
      display:flex!important;justify-content:space-between!important;align-items:center!important;
      flex-wrap:wrap!important;gap:2px 6px!important;min-width:0!important;
      width:100%!important;max-width:min(100%,var(--tw-room,100%))!important;
      box-sizing:border-box!important;height:auto!important;max-height:none!important;
      padding-inline:0!important;
    }
    [data-tw-action-row] > [data-tw-action-cell] {
      flex:0 0 auto!important;white-space:nowrap!important;
      margin-inline:0!important;padding-inline:0!important;
      width:max-content!important;min-width:32px!important;
    }
    svg[data-tw-reaction] {width:var(--tw-size,20px)!important;height:var(--tw-size,20px)!important;flex-shrink:0!important}
    [data-tw-action-row] [data-tw-action-cell] :is(button,[role=button]) {
      align-items:center!important;min-width:28px!important;
    }
    [data-tw-action-row][data-tw-tight] {--tw-size:18px;column-gap:4px!important}
    [data-tw-action-row][data-tw-tight] [data-tw-action-cell] :is(button,[role=button],div,span):has(svg[data-tw-reaction]) {
      padding-inline:0!important;margin-inline:0!important;min-width:0!important;
      width:auto!important;column-gap:3px!important;
    }
    [data-tw-action-row][data-tw-tight] [data-tw-action-cell] :is(span,div):not(:has(svg)) {
      font-size:12px!important;letter-spacing:0!important;margin-inline:0!important;padding-inline:0!important;
    }
    [data-tw-action-row][data-tw-tight] svg[data-tw-reaction] {margin-inline:0 2px!important}
    :is([data-tw-action-cell],button,[role=button]):has(svg[data-tw-reaction="liked"]),
    :is([data-tw-action-cell],button,[role=button]):has(svg[data-tw-reaction="liked"]) :is(span,div,a) {
      color:var(--tw-gold)!important;-webkit-text-fill-color:var(--tw-gold)!important;
    }
    [data-tw-like-tap], [data-tw-like-tap] :is(span,div,a) {
      color:var(--tw-gold)!important;-webkit-text-fill-color:var(--tw-gold)!important;
      transition-property:opacity,transform!important;
    }
    [data-tw-like-tap] svg:not([data-tw-icon]) {opacity:0!important}
    .tw-spark {opacity:0}
    @media (prefers-reduced-motion:no-preference) {
      .tw-pop .tw-tree {transform-origin:12px 14px;animation:tw-grow 480ms ease-out both}
      .tw-pop .tw-spark {animation:tw-starburst 530ms ease-out both;animation-delay:var(--tw-lag)}
      .tw-pop .tw-star {animation:tw-shine 580ms ease-out}
    }
    @keyframes tw-grow {
      0% {transform:scale(.48) rotate(-12deg);opacity:.3}
      42% {transform:scale(1.24) rotate(4deg);opacity:1}
      70% {transform:scale(.94) rotate(-2deg)}
      100% {transform:scale(1) rotate(0)}
    }
    @keyframes tw-starburst {
      0% {opacity:0;transform:translateY(0)}
      22% {opacity:1}
      100% {opacity:0;transform:translateY(-11px)}
    }
    @keyframes tw-shine {35% {filter:drop-shadow(0 0 2px #fff3bb);fill:#fff}}
    svg[data-tw-top-native] { color:var(--tw-gold)!important; filter:drop-shadow(0 0 2px #ffc56850) }
    svg[data-tw-top-native] [stroke]:not([stroke="none"]) {stroke:var(--tw-gold)!important}
    svg[data-tw-top-native] [fill]:not([fill="none"]):not([fill="transparent"]) {fill:var(--tw-gold)!important}
    svg[data-tw-top-native][fill]:not([fill="none"]) {fill:var(--tw-gold)!important}
    @keyframes tw-glint { to { opacity:.48 } }
    @media (prefers-reduced-motion:no-preference) {
      #tw-trim .glow { animation:tw-glint 2.8s ease-in-out infinite alternate }
    }
    :root:has([aria-modal="true"],dialog[open],textarea:focus,[contenteditable="true"]:focus) #tw-trim,
    :root:fullscreen #tw-trim { display:none }
    @media print { #tw-trim,span[data-tw-art] {display:none!important} }
  `;
  document.head.append(style);

  // Тільки локальні SVG. Жодні дані сторінки не вставляються в розмітку.
  const svg = (tag, attrs = {}) => {
    const node = document.createElementNS(NS, tag);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    return node;
  };
  const path = (d,fill='none',stroke='currentColor',w=1.8) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="none"/>`;
  const repeat = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const hat = path('M4 13 Q4 5 10 2 Q17 -1 21 5 Q23 8 22 13 Q18 10 18 7 Q15 13 6 14Z','#b50b20','none')
    +path('M6 11C6 3 12 0 17 3Q13 4 11 8Z','#ec2942','none')
    +path('M18 5 Q21 6 22 12L19 10Z','#800e1c','none')
    +path('M4.6 12.1Q11 8.7 18.5 11.6','none','#c0c6ce',4.1)
    +path('M4.3 11.5Q11 8.1 18.8 11','none','#fff',3.3)
    +dot(22,12.4,2.4,'#c7cbd0')+dot(21.7,11.9,2.05,'#fff');
  const antlers = repeat(2,i=>`<g transform="${i?'translate(24 0) scale(-1 1)':''}">`+
    path('M7 13 Q1 9 3 3 M4 10 L.5 8 M3 7 L6 4','none','#efa559',1.65)+'</g>');
  const wreath = repeat(24,i=>`<g transform="rotate(${i*15} 12 12)">`+
    path('M10 1l4 1-2-3','none',i%2?'#409460':'#216541',1.15)+(i%4?'':dot(12,1,.85,'#ffd471'))+'</g>')+
    path('M12 22L8 20V24L12 22L16 24V20Z','#ef273b','#c0172e',.6)+dot(12,22,1.3,'#ff4245');
  const wreathPhoto = 'data:image/webp;base64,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';
  const art = {
    home:path('M2.5 10 12 2l9.5 8v10q0 1.5-1.5 1.5h-5V15a3 3 0 0 0-6 0v6.5H4q-1.5 0-1.5-1.5Z','currentColor','currentColor',1),
    search:'<circle cx="10.4" cy="10.4" r="8.1"/>'+path('M16.4 16.4 22 22'),
    create:'<rect x="2" y="2" width="20" height="20" rx="6"/>'+path('M7 12H17M12 7V17')+
      `<g transform="translate(9 -6) rotate(14 12 12) scale(.71)">${hat}</g>`,
    activity:path('M12 21C9 19 1.7 14 1.7 8.5A5.55 5.55 0 0 1 12 5.6A5.55 5.55 0 0 1 22.3 8.5C22.3 14 15 19 12 21Z'),
    profile:'<circle cx="12" cy="9" r="3.3"/>'+path('M5.8 18C6 12 18 12 18.2 18')+'<image x="-4" y="-4" width="32" height="32" href="'+wreathPhoto+'"/>',
    like:repeat(6,i=>`<g transform="rotate(${60*i} 12 12)">`+path('M12 12V1M8.8 3.6 12 6.2 15.2 3.6')+'</g>'),
    liked:'<g class="tw-tree">'+
      path('M12 5 18 12H15.8L20 17H17.2L21 21H13.4V23H10.6V21H3L6.8 17H4L8.2 12H6Z','currentColor','currentColor',.65)+
      '<path class="tw-star" fill="currentColor" stroke="none" d="M12 0 13 2 15.2 2.4 13.6 4 14 6.2 12 5.1 10 6.2 10.4 4 8.8 2.4 11 2Z"/>'+
      dot(11,10,.88,'#77450f')+dot(14.4,14,.95,'#77450f')+dot(9,17.8,1,'#77450f')+'</g>',
    reply:path('M20.2 16.4 21.3 21 16.4 19.8A9.1 9.1 0 1 1 20.2 16.4Z')
      +path('M6 4.7Q9 2 12 3.2Q15 2.3 18 5.2','none','#ffedb9',2.2),
    repost:path('M3 10A9 9 0 0 1 19.6 6.8H15.7M19.6 6.8 19.2 2.7M21 14A9 9 0 0 1 4.4 17.2H8.3M4.4 17.2 4.8 21.3','none','currentColor',1.9),
    gift:path('M3 8H21V12H3ZM5 12V21H19V12M12 8V21M12 8C1 8 6-4 12 8C18-4 23 8 12 8'),
    share:path('M21.5 2.5 14.7 21.5 10.6 13.4 2.5 9.3Z M10.6 13.4 21.5 2.5','none','currentColor',1.9),
    messages:path('M21.5 2.5 14.7 21.5 10.6 13.4 2.5 9.3Z M10.6 13.4 21.5 2.5','none','currentColor',2),
    save:path('M5 22V4Q5 2 7 2H17Q19 2 19 4V22L12 17Z')
      +path('M12 6V13M9 8l6 3M9 11l6-3','none','currentColor',1.15),
    more:repeat(3,i=>dot(4+i*8,12,2.1,'currentColor')+
      dot(3.4+i*8,11.3,.65,'#fff0bf')),
    back:path('M15.5 4.5 7.5 12 15.5 19.5','none','currentColor',2.2),
    menu:path('M4 6H20M4 12H20M4 18H20','none','currentColor',2)+dot(20,6,1.9,'#ffe7a7'),
    close:path('M5 5 19 19M19 5 5 19','none','currentColor',2),
    compose:path('M19 13V20Q19 22 17 22H4Q2 22 2 20V7Q2 5 4 5H11M10 15l1-5L20 1 23 4 14 13Z')

  };
  art.saved=path('M5 22V4Q5 2 7 2H17Q19 2 19 4V22L12 17Z','currentColor','currentColor',1)+path('M12 6V13M9 8l6 3M9 11l6-3','none','#78521f',1.2);
  function draw(node, markup) {
    node.setAttribute('stroke-linecap','round');
    node.setAttribute('stroke-linejoin','round');
    node.setAttribute('stroke','currentColor');
    node.setAttribute('stroke-width','1.8');
    node.setAttribute('fill','none');
    node.innerHTML = markup;
  }

  const trim = document.createElement('div');
  trim.id='tw-trim';
  trim.dataset.twArt='trim';
  trim.setAttribute('aria-hidden','true');
  function ornament(cls,box,content) {
    const s=svg('svg',{viewBox:box,class:cls});
    draw(s,content);
    trim.append(s);
    return s;
  }
  if(options.pine) {
    const needles = repeat(36,i=>{
      const x=i*2.7,y=3+.0017*x*(96-x);
      return path(`M${x} ${y}l${7+i%4} ${(i%2?-1:1)*(3+i%7)}`,'none',
        ['#154337','#58805b','#356346','#90a97c','#254c3c'][i%5],1.2);
    });
    const bulbs = repeat(5,i=>{
      const x=8+i*23,y=13+5*Math.sin(i*1.95);
      return `<g class="${options.twinkle?'glow':''}" style="animation-delay:-${i*.83}s">`+
        path(`M${x} 5V${y}`,'none','#68522c',.75)+dot(x,y,7,'#ffaf2115')+
        dot(x,y,4,'#ffae3033')+dot(x,y,2,'#ffd36a')+dot(x,y,1.1,'#fffde4')+'</g>';
    });
    for(const side of ['left','right']){
      const s=ornament('pine','0 0 112 27',path('M0 3Q50 12 98 3','none','#344734',2)+needles+bulbs);
      s.style[side]='0';
      if(side==='right') s.style.transform='scaleX(-1)';
    }
  }
  // Окремий нерухомий замет і прозорий шар для снігопаду.
  function winterSnow(){
    const bank=document.createElement('canvas'), sky=document.createElement('canvas');
    const ground=bank.getContext('2d'), ctx=sky.getContext('2d');
    if(!ctx || !ground) return ()=>{};
    sky.className='sky'; bank.className='bank';
    if(options.snowfall) trim.append(sky);
    if(options.snowBank) trim.append(bank);
    let W=0,H=0,D=0,B=0,flakes=[],timer=0,last=0,elapsed=0;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const rand=(a,b)=>a+Math.random()*(b-a);
    const wrap=(v,m)=>((v%m)+m)%m;
    function fit(c,g,w,h){
      c.width=Math.round(w*D); c.height=Math.round(h*D);
      c.style.width=w+'px';c.style.height=h+'px';
      g.setTransform(D,0,0,D,0,0);
    }
    function drift(){
      let seed=751;
      const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
      for(let layer=0;layer<3;layer++){
        const y0=B*[.44,.69,.91][layer];
        const shade=ground.createLinearGradient(0,y0-B*.28,0,y0+B*.34);
        ['#fff','#e4efff','#adc4df','#7f99bc'].forEach((col,i)=>shade.addColorStop([0,.31,.63,1][i],col));
        ground.beginPath(); ground.moveTo(0,B);
        let rough=0;
        const edge=[];
        for(let i=0;i<=Math.ceil(W*D);i++){
          const x=i/D;
          rough=rough*.86+(noise()-.5)*.57;
          const y=y0+B*(.075*Math.sin(x/34+layer*4)+.034*Math.cos(x/12+layer)
            +.012*Math.sin(x/4)-.29*Math.exp(-Math.min(x,W-x)/50))+rough;
          edge.push(y); ground.lineTo(x,y);
        }
        ground.lineTo(W,B);ground.closePath();ground.fillStyle=shade;ground.fill();
        for(let i=0;i<W*B*.43;i++){
          const x=noise()*W,y=edge[Math.floor(x*D)]+noise()**2*B*.45;
          ground.fillStyle=noise()<.65?'rgba(255,255,255,.48)':'rgba(72,101,151,.14)';
          ground.fillRect(x,y,.4+noise(),.5);
        }
      }
    }
    function make(){
      const z= Math.random()**1.5;
      return {x:Math.random(),y:Math.random(),z,phase:rand(0,6.283),spin:rand(.65,1.7),
        speed:rand(12,21)+z*25,r:.65+z*1.95,a:rand(.43,.88)};
    }
    // М’які краї в передньому плані, різкі кристали вдалині.
    function sprite(rgb,blur){
      const s=document.createElement('canvas'); s.width=s.height=40;
      const g=s.getContext('2d'),p=g.createRadialGradient(20,20,0,20,20,20);
      for(const [at,a] of [[0,1],[.32,blur ? .55:.98],[.57,blur ? .24:.74],[1,0]])
        p.addColorStop(at,'rgba('+rgb+','+a+')');
      g.fillStyle=p;g.fillRect(0,0,40,40);return s;
    }
    const sprites=['247,251,255','56,102,151'].map(rgb=>[sprite(rgb,false),sprite(rgb,true)]);
    function resize(){
      const w=trim.clientWidth||innerWidth,h=trim.clientHeight||innerHeight;
      const d=Math.min(devicePixelRatio||1,2);
      if(!w||!h||(w===W&&h===H&&D===d)) return;
      const redraw=w!==W||d!==D;
      W=w; H=h; D=d; B=W<700?19:25;
      if(options.snowBank&&redraw){fit(bank,ground,W,B);drift();}
      if(!options.snowfall)return;
      fit(sky,ctx,W,H);
      const n=Math.max(42,Math.min(155,Math.round(W*H/5200)));
      while(flakes.length<n) flakes.push(make());
      flakes.length=n;
      paint(0);
    }
    function paint(dt){
      const slow=reduced.matches;
      const t=elapsed+=dt*(slow ? .32:1);
      const set=sprites[document.documentElement.hasAttribute('data-tw-light')?1:0];
      ctx.clearRect(0,0,W,H);
      const breeze=3+4*Math.sin(t*.38)+2*Math.cos(t*.64);
      for(const f of flakes){
        if(slow && f.z>.45) continue;
        f.y+=dt*f.speed*(slow ? .32:1)/(H+16);
        if(f.y>1){f.y-=1;f.x=Math.random();}
        const wave=Math.sin(t*f.spin+f.phase);
        f.x=wrap(f.x+dt*(breeze+wave*(5+f.z*8))*(.5+f.z)*(slow ? .32:1)/(W+16),1);
        const x=f.x*(W+16)-8,y=f.y*(H+16)-8;
        const r=f.r*(1.12+.09*wave);
        const center=Math.min(1,Math.max(0,Math.min(x,W-x)/(W*.23)));
        ctx.globalAlpha=f.a*(1-.37*center)*(.91+.09*Math.sin(t*2+f.phase))*(slow ? .67:1);
        ctx.drawImage(set[f.z>.78?1:0],x-r,y-r,2*r,2*r);
      }
    }
    function tick(now){
      if(document.hidden)return;
      if(!last||now-last>=31){
        const dt=last?Math.min(.1,(now-last)/1000):0;
        last=now;
        if(trim.getClientRects().length) paint(dt);
      }
      timer=requestAnimationFrame(tick);
    }
    function resume(){
      cancelAnimationFrame(timer);last=0;
      if(!document.hidden){resize();if(options.snowfall)timer=requestAnimationFrame(tick);}
    }
    const watch=new ResizeObserver(resize);watch.observe(trim);
    document.addEventListener('visibilitychange',resume);
    addEventListener('pageshow',resume);
    resume();
    return ()=>{watch.disconnect();cancelAnimationFrame(timer);
      removeEventListener('pageshow',resume);document.removeEventListener('visibilitychange',resume);};
  }
  const floor=document.createElement('div');
  floor.className='tw-floor';
  trim.append(floor);
  const photo=document.createElement('img');
  photo.className='photo-snow';
  photo.alt='';
  photo.src='data:image/webp;base64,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';
  trim.append(photo);
  const reflection=document.createElement('img');
  reflection.className='photo-snow tw-reflection';
  reflection.alt='';
  reflection.src=photo.src;
  trim.append(reflection);
  document.body.append(trim);
  const stopSnow=winterSnow();


  const control='button,a[href],[role="button"],[role="link"],[role="tab"]';
  const picture='img,svg';
  const rules=[
    ['back',/^(back|go back|назад|повернутися|natrag)( |$)/],
    ['more',/^(more|more options|more actions|options|post options|ще|більше|інші дії|додаткові параметри|ещё|еще|действия|više)( |$)/],
    ['menu',/^(menu|main menu|меню|izbornik)( |$)/],
    ['close',/^(close|dismiss|закрити|закрыть|zatvori)( |$)/],
    ['compose',/^(compose|new thread|new post|створити допис)( |$)/],
    ['messages',/^(messages|inbox|direct messages|повідомлення|сообщения|poruke)( |$)/],
    ['home',/^(home|головна|главная|početna|naslovnica)$/],
    ['search',/^(search|пошук|поиск|pretraži|pretraživanje)$/],
    ['create',/^(create|new thread|new post|compose|post a thread|створити|новий допис|создать|нова гілка|izradi|nova objava)( |$)/],
    ['activity',/^(activity|notifications|активність|дії|сповіщення|уведомления|действия|aktivnost|obavijesti)( |$)/],
    ['profile',/^(profile|your profile|профіль|ваш профіль|профиль|profil)$/],
    ['liked',/^(unlike|remove like|не подобається|більше не подобається|скасувати вподобання|убрать отметку|больше не нравится|не нравится|ukloni oznaku|više mi se ne sviđa)/],
    ['like',/^(like|подобається|вподобати|уподобати|мені подобається|нравится|sviđa mi se)( |$)/],
    ['reply',/^(reply|comment|відповісти|коментар|ответить|комментировать|odgovori|komentiraj)( |$)/],
    ['gift',/^(undo repost|remove repost|скасувати репост|отменить репост|poništi ponovnu)/],
    ['repost',/^(repost|розмістити повторно|поширити повторно|репост|зробити репост|сделать репост|ponovno objavi)( |$)/],
    ['share',/^(share|send|поділитися|надіслати|поделиться|отправить|podijeli|pošalji)( |$)/],
    ['saved',/^(unsave|remove from saved|скасувати збереження|видалити зі збережених|удалить из сохраненных|ukloni iz spremljenih)/],
    ['save',/^(save|bookmark|зберегти|сохранить|spremi)( |$)/]
  ];
  const navKeys=['home','search','create','activity','profile','messages'];
  const routes={'/':'home','/following':'home','/for_you':'home','/search':'search','/activity':'activity','/messages':'messages','/inbox':'messages','/create':'create'};
  const clean=p=>p.replace(/\/+$/,'')||'/';
  const label=e=>e?.getAttribute('aria-label')||'';
  const current=new Set(), badges=new Map();
  function clearIcon(el) {
    el.querySelector(':scope > [data-tw-art]')?.remove();
    el.removeAttribute('data-tw-icon');
    el.removeAttribute('data-tw-reaction');
    el.removeAttribute('data-tw-top-native');
    current.delete(el);
  }
  function icon(el,key,tone) {
    const box=el.viewBox?.baseVal;
    if(!box) return;
    const w=box.width||el.clientWidth, h=box.height||el.clientHeight;
    if(!w||!h) return;
    const scale=Math.min(w,h)/24;
    const move=`translate(${box.x+w/2} ${box.y+h/2}) scale(${scale}) translate(-12 -12)`;
    const id=key+tone+move;
    if(el.dataset.twIcon===id && el.querySelector(':scope > [data-tw-art]')) return;
    clearIcon(el);
    const g=svg('g',{'data-tw-art':tone,'aria-hidden':'true',transform:move});
    draw(g,art[key]);
    el.append(g);
    el.dataset.twIcon=id;
    current.add(el);
  }
  function unpin(el){
    const b=badges.get(el);
    if(!b) return;
    b.node.remove();
    badges.delete(el);
    if(!b.host.querySelector(':scope > span[data-tw-art]')) b.host.removeAttribute('data-tw-host');
  }
  function pin(el,kind) {
    const r=el.getBoundingClientRect();
    if(r.width<16||r.width>65||Math.abs(r.width-r.height)>4) return unpin(el);
    let host=el.parentElement;
    for(let i=0;i<7 && host && host!==document.body;i++,host=host.parentElement) {
      const cs=getComputedStyle(host);
      if(cs.display!=='contents'&&cs.overflowX==='visible'&&cs.overflowY==='visible'&&host.clientWidth) break;
    }
    if(!host || host===document.body || host.clientWidth>r.width*5) return unpin(el);
    let b=badges.get(el);
    if(!b||b.kind!==kind||b.host!==host||!b.node.isConnected) {
      unpin(el);
      if(getComputedStyle(host).position==='static') host.dataset.twHost='';
      const node=document.createElement('span');
      node.dataset.twArt='badge';
      node.setAttribute('aria-hidden','true');
      const s=svg('svg',{viewBox:'0 0 24 24',width:'100%',height:'100%',overflow:'visible'});
      draw(s,{hat,antlers,wreath}[kind]);
      node.append(s);
      if(kind==='wreath'){
        const img=document.createElement('img');
        img.alt='';
        img.setAttribute('aria-hidden','true');
        img.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:none';
        img.addEventListener('load',()=>{s.style.display='none';img.style.display='block';},{once:true});
        img.src=wreathPhoto;
        node.append(img);
      }
      host.append(node);
      b={kind,node,host};
      badges.set(el,b);
    }
    const p=host.getBoundingClientRect(),size=r.width*(kind==='wreath'?1.39:1);
    const x=r.left-p.left-host.clientLeft+(r.width-size)/2;
    const y=r.top-p.top-host.clientTop+(kind==='wreath'?(r.height-size)/2:-r.width*.32);
    const pos=[x,y,size].join('/');
    if(b.pos!==pos){
      Object.assign(b.node.style,{left:x+'px',top:y+'px',width:size+'px',height:size+'px'});
      b.pos=pos;
    }
  }
  function topIcon(el) {
    if(el.closest('article,[role=article]')) return false;
    if(!el.getBoundingClientRect) return false;
    const r=el.getBoundingClientRect();
    if(r.top< -8||r.bottom>140) return false;
    if(el.closest('header,[role=banner]')) return true;
    for(let n=el.parentElement,i=0;n&&i<10;n=n.parentElement,i++){
      const c=getComputedStyle(n),q=n.getBoundingClientRect();
      if(['fixed','sticky'].includes(c.position)&&q.top<24&&
         q.height>=32&&q.height<=140&&q.width>=Math.min(innerWidth*.65,450)) return true;
    }
    return false;
  }
  // Play once after a real tap, even if Threads replaces the whole SVG.
  let pendingLike, likeHost, likeTimer;
  function releaseLikeHost(){
    clearTimeout(likeTimer);
    likeHost?.removeAttribute('data-tw-like-tap');
    likeHost=null;
  }
  function onLikeTap(event){
    const target=event.target.closest?.('[data-tw-action-cell],button,[role=button],svg[data-tw-reaction]');
    const el=target?.matches('svg[data-tw-reaction]')?target:target?.querySelector('svg[data-tw-reaction]');
    if(!el)return;
    pendingLike=null;
    releaseLikeHost();
    if(el.dataset.twReaction!=='like')return;
    likeHost=el.closest('[data-tw-action-cell]')||el.closest('button,[role=button]')||el;
    likeHost.setAttribute('data-tw-like-tap','');
    likeTimer=setTimeout(releaseLikeHost,320);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const r=el.getBoundingClientRect();
    pendingLike={el,row:el.closest('[data-tw-action-row]'),x:r.left,y:r.top,until:performance.now()+1400};
  }
  function celebrate(el){
    const p=pendingLike;
    if(!p||performance.now()>p.until)return;
    if(p.el!==el && (!p.row||p.row!==el.closest('[data-tw-action-row]'))){
      const r=el.getBoundingClientRect();
      if(Math.hypot(r.left-p.x,r.top-p.y)>16)return;
    }
    const group=el.querySelector(':scope > [data-tw-art]');
    if(!group)return;
    pendingLike=null;
    const sparks=svg('g',{'pointer-events':'none'});
    sparks.innerHTML=repeat(8,i=>`<g transform="rotate(${i*45+20} 12 12)"><path class="tw-spark" style="--tw-lag:${60+i%3*24}ms" d="M12 1L12.7 3 14.3 3.6 12.7 4.2 12 6.2 11.3 4.2 9.7 3.6 11.3 3Z" fill="${i%2?'currentColor':'#fff0c1'}" stroke="none"/></g>`);
    group.append(sparks);
    group.classList.add('tw-pop');
    setTimeout(()=>{sparks.remove();group.classList.remove('tw-pop');},750);
  }
  document.addEventListener('click',onLikeTap,true);
  function update(el) {
    if(!el.isConnected||el.closest('[data-tw-art]')||el.ownerSVGElement) return;
    const a=el.closest(control), link=el.closest('a[href]');
    const href=link?clean(link.pathname):'';
    const inNav=el.closest('nav,[role="navigation"],[data-tw-dock]');
    const isTop=el.localName==='svg'&&topIcon(el);
    const words=[label(el),el.querySelector('title')?.textContent,label(a),label(el.parentElement)]
      .filter(Boolean).map(s=>s.trim().toLowerCase());
    if(el.localName==='img'){
      const alt=el.alt.toLowerCase();
      if(inNav && options.navigation && (/^\/@[^/]+$/.test(href)||/profile|профіл|profil/.test(alt)||!!el.closest('[data-tw-dock]'))) return pin(el,'wreath');
      if(!options.avatars || !(/profile picture|profile photo|фото проф|світлина проф|фотографія проф|фотография проф|slika profila/.test(alt)||/^\/@[^/]+$/.test(href))) return unpin(el);
      const n=Array.from(alt||href).reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,0);
      return pin(el,n%2?'hat':'antlers');
    }
    if(words.includes('threads') && isTop){
      clearIcon(el);
      el.setAttribute('data-tw-top-native','');
      current.add(el);
      return options.pine?pin(el,'hat'):unpin(el);
    }
    unpin(el);
    let key=words.map(t=>rules.find(([,re])=>re.test(t))?.[0]).find(Boolean);
    if(!key && href && (!words.length || inNav)) key=routes[href]||(inNav&&/^\/@[^/]+$/.test(href)?'profile':null);
    if(!key && a && el.querySelectorAll('circle').length===3){
      const dots=[...el.querySelectorAll('circle')];
      const xs=dots.map(n=>Number(n.getAttribute('cx')));
      const ys=dots.map(n=>Number(n.getAttribute('cy')));
      if((Math.max(...xs)-Math.min(...xs)<.2)||(Math.max(...ys)-Math.min(...ys)<.2)) key='more';
    }
    if(el.closest('[role=menu], [role=menuitem],[role=dialog],dialog')) return clearIcon(el);
    if(isTop){
      if(key && art[key]) return icon(el,key,'gold');
      if(!a) return clearIcon(el);
      clearIcon(el);
      el.setAttribute('data-tw-top-native','');
      current.add(el);
      return;
    }
    if(!key || ['back','menu','close','compose'].includes(key) && !inNav) return clearIcon(el);
    if(key==='compose') key='create';
    if(inNav && key==='share') key='messages';
    if(navKeys.includes(key)){
      if(!options.navigation) return clearIcon(el);
      const p=clean(location.pathname);
      const active=el.closest('[aria-current]:not([aria-current=false]),[aria-selected=true]')||
        routes[p]===key || (href && href===p);
      icon(el,key,active||key==='create'?'gold':'ink');
      if(key==='create' && inNav && a){
        a.setAttribute('data-tw-dock-create','');
        const p=a.parentElement;
        if(p&&p.querySelectorAll('svg[data-tw-icon]').length===1)p.setAttribute('data-tw-dock-create','');
      }
      return;
    }
    if(!options.reactions || inNav || el.closest('[contenteditable=true]')) return clearIcon(el);
    if(el.closest('[aria-pressed=true]')) key=({like:'liked',repost:'gift',save:'saved'})[key]||key;
    icon(el,key,'gold');
    if(['like','liked','reply','repost','gift','share','save','saved'].includes(key))
      el.setAttribute('data-tw-reaction',key);
    if(key==='liked')celebrate(el);
  }

  // Обробляємо лише нові вузли та елементи поблизу екрана.
  const visible=new Set(), dirty=new Set();
  let frame=0, stopped=false, lastPath='', themeDirty=true;
  const queue=()=>{ if(!stopped&&!frame) frame=requestAnimationFrame(flush); };
  function theme(){
    let light=matchMedia('(prefers-color-scheme:light)').matches;
    for(const node of [document.querySelector('main,[role=main]'),document.body,document.documentElement]){
      if(!node) continue;
      const rgb=getComputedStyle(node).backgroundColor.match(/[\d.]+/g)?.map(Number);
      if(rgb?.length>=3 && (rgb[3]??1)>.8){light=rgb[0]+rgb[1]*2+rgb[2]>510;break;}
    }
    document.documentElement.toggleAttribute('data-tw-light',light);
  }
  const actionRows=new Set();
  const fitHistory=new WeakMap();
  function fitActions(row,cells){
    const rect=row.getBoundingClientRect();
    const edge=row.closest('article,[role=article],main')?.getBoundingClientRect().right;
    const room=Math.floor(Math.min(innerWidth,edge||innerWidth)-rect.left-12);
    if(room<100)return;
    const limit=room+'px';
    if(row.style.getPropertyValue('--tw-room')!==limit)row.style.setProperty('--tw-room',limit);
    const available=Math.min(row.clientWidth,room);
    const needed=cells.reduce((sum,c)=>{
      const count=(c.textContent||'').trim().replace(/\s/g,'').length;
      return sum+Math.max(32,20+(count?6+count*8:0));
    },0)+14*(cells.length-1);
    const tight=needed>available||cells.some(c=>c.offsetTop>cells[0].offsetTop+18||c.getBoundingClientRect().right>rect.left+available+1);
    const previous=fitHistory.get(row);
    if(tight){
      if(!row.hasAttribute('data-tw-tight'))row.setAttribute('data-tw-tight','');
      fitHistory.set(row,available-needed);
    }else if(previous!==undefined && available-needed>Math.max(16,previous+12)){
      row.removeAttribute('data-tw-tight');
      fitHistory.delete(row);
    }
  }
  function spreadRows(){
    const seen=new Set();
    for(const row of actionRows) if(!row.isConnected) actionRows.delete(row);
    for(const el of visible){
      if(!el.hasAttribute('data-tw-reaction')||!el.getBoundingClientRect)continue;
      let row=el.parentElement;
      for(let i=0;row&&i<9&&row!==document.body;i++,row=row.parentElement){
        if(seen.has(row))break;
        if(row.closest('nav,[data-tw-dock],[role=dialog],dialog'))break;
        const icons=[...row.querySelectorAll('svg[data-tw-reaction]')];
        if(icons.length<3)continue;
        if(icons.length>6)break;
        const rect=row.getBoundingClientRect();
        if(rect.width<110)break;
        const known=actionRows.has(row);
        if(!known&&rect.height>60)break;
        const ys=icons.map(x=>{const r=x.getBoundingClientRect();return r.top+r.height/2;});
        if(!known&&Math.max(...ys)-Math.min(...ys)>10)break;
        const cells=[...row.children].filter(x=>x.querySelector('svg[data-tw-reaction]')||x.matches('svg[data-tw-reaction]'));
        if(cells.length<3)continue;
        if(!row.hasAttribute('data-tw-action-row'))row.setAttribute('data-tw-action-row','');
        for(const cell of cells)if(!cell.hasAttribute('data-tw-action-cell'))cell.setAttribute('data-tw-action-cell','');
        actionRows.add(row);seen.add(row);
        fitActions(row,cells);
        break;
      }
    }
  }
  function flush(){
    frame=0;
    if(themeDirty){theme();themeDirty=false;}
    if(lastPath!==location.pathname){
      lastPath=location.pathname;
      for(const el of visible) dirty.add(el);
    }
    for(const el of dirty) if(visible.has(el)) update(el);
    spreadRows();
    dirty.clear();
  }
  const io=new IntersectionObserver(entries=>{
    for(const {target:el,isIntersecting} of entries){
      if(isIntersecting && el.isConnected){visible.add(el);dirty.add(el);}
      else visible.delete(el);
    }
    queue();
  },{rootMargin:'180px'});
  function visit(root,fn){
    if(root.nodeType!==1 || root.closest('[data-tw-art]')) return;
    if(root.matches(picture)) fn(root);
    for(const el of root.querySelectorAll(picture)) if(!el.closest('[data-tw-art]')) fn(el);
  }
  function forget(el){
    if(el.isConnected) return;
    io.unobserve(el); visible.delete(el);dirty.delete(el);
    if(current.has(el)) clearIcon(el);
    unpin(el);
  }
  // Threads may replace the heart before IntersectionObserver delivers its first entry.
  // Handle just the affected reaction synchronously, before the next browser paint.
  const mo=new MutationObserver(records=>{
    const urgent=new Set();
    function prepaint(el){
      if(el.localName!=='svg'||!el.isConnected||el.ownerSVGElement)return;
      if(el.dataset.twReaction==='like'||el.dataset.twReaction==='liked'||
         el.closest('[data-tw-like-tap]')||
         (likeHost && (el.closest('[data-tw-action-row]') || !likeHost.isConnected)))
        urgent.add(el);
    }
    for(const m of records){
      const t=m.target;
      if(m.type==='characterData'){if(t.parentElement?.closest('[data-tw-action-cell]'))queue();continue;}
      if(t.closest('[data-tw-art]')) continue;
      if(m.type==='attributes'){
        if(t===document.body||t===document.documentElement) themeDirty=true;
        if(m.attributeName==='class'||m.attributeName==='style') continue;
        visit(t,el=>{dirty.add(el);prepaint(el);});
      }else{
        for(const n of m.removedNodes) visit(n,forget);
        for(const n of m.addedNodes) visit(n,el=>{prepaint(el);io.observe(el);});
        const owner=t.closest('svg');
        if(owner){
          dirty.add(owner);
          if(!owner.querySelector(':scope > [data-tw-art]'))prepaint(owner);
        }
      }
    }
    for(const el of urgent)update(el);
    queue();
  });
  const attrs=['aria-label','aria-pressed','aria-selected','aria-current','href','alt','viewBox','data-tw-dock'];
  mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
  const tm=new MutationObserver(()=>{themeDirty=true;queue();});
  for(const node of [document.documentElement,document.body])
    tm.observe(node,{attributeFilter:['class','style','data-theme']});
  const refresh=()=>{themeDirty=true;for(const el of visible) dirty.add(el);queue();};
  const media=matchMedia('(prefers-color-scheme:dark)');
  const events=[[window,'resize'],[window,'popstate'],[window,'pageshow'],[media,'change'],[document,'load']];
  for(const [target,event] of events) target.addEventListener(event,event==='load'?onLoad:refresh,true);
  function onLoad(e){if(e.target.localName==='img'){dirty.add(e.target);queue();}}
  visit(document.body,el=>io.observe(el));
  queue();
  window.__nyStop=()=>{
    stopped=true;
    releaseLikeHost();
    document.removeEventListener('click',onLikeTap,true);
    cancelAnimationFrame(frame);
    io.disconnect();mo.disconnect();tm.disconnect();
    for(const [target,event] of events) target.removeEventListener(event,event==='load'?onLoad:refresh,true);
    for(const el of current) clearIcon(el);
    for(const el of badges.keys()) unpin(el);
    for(const row of actionRows){
      row.removeAttribute('data-tw-action-row');row.removeAttribute('data-tw-tight');row.style.removeProperty('--tw-room');
      for(const cell of row.querySelectorAll('[data-tw-action-cell]'))cell.removeAttribute('data-tw-action-cell');
    }
    actionRows.clear();
    document.querySelectorAll('[data-tw-dock-create]').forEach(x=>x.removeAttribute('data-tw-dock-create'));
    stopSnow();trim.remove();style.remove();
    document.documentElement.removeAttribute('data-tw-light');
    delete window.__nyThreadsVer;delete window.__nyThreads;delete window.__nyStop;
  };
})();



(() => {
  'use strict';
  if (self !== top || document.getElementById('tw-dock-style')) return;
  const css = document.createElement('style');
  css.id = 'tw-dock-style';
  css.textContent = `
    body[data-tw-scene] { isolation:isolate!important }
    #tw-sky-layer {
      position:fixed; inset:0; z-index:-1;
      pointer-events:none; overflow:hidden;
    }
    #tw-sky-layer canvas {
      position:absolute; top:0; left:0; pointer-events:none;
    }
    [data-tw-clear] { background-color:transparent!important }
    #tw-trim .glow {
      animation:tw-blink var(--tw-speed,1.8s) infinite!important;
      animation-delay:var(--tw-delay,0s)!important;
    }
    @keyframes tw-blink {
      0%,100% { opacity:1; filter:drop-shadow(0 0 2px #ffc568) }
      39%,68% { opacity:.22; filter:none }
      47%,81% { opacity:.9; filter:drop-shadow(0 0 1px #ffbd52) }
    }
    [data-tw-dock] {
      box-sizing:border-box!important;
      width:min(calc(100vw - 32px),440px)!important;
      max-width:440px!important;
      min-width:0!important;
      min-height:58px!important;
      border-radius:999px!important;
      border:1px solid rgba(224,225,230,.16)!important;
      background:radial-gradient(ellipse at 14% 55%,#ffd17a14,transparent 30%),radial-gradient(ellipse at 50% 45%,#ffc5680d,transparent 32%),linear-gradient(180deg,#151618,#101113)!important;
      box-shadow:0 8px 22px #000a,0 0 12px #ffc56810,inset 0 1px 0 #ffffff19,inset 0 -1px 0 #ffda7c19!important;
      -webkit-backdrop-filter:none!important;
      backdrop-filter:none!important;
      bottom:max(40px,calc(env(safe-area-inset-bottom) + 14px))!important;
      overflow:visible!important;
    }
    [data-tw-dock] {isolation:isolate!important}
    [data-tw-dock] [data-tw-dock-create] {
      background:transparent!important;
      box-shadow:none!important;
    }
    [data-tw-dock] svg[data-tw-icon] {
      width:clamp(23px,6.8vw,28px)!important;
      height:clamp(23px,6.8vw,28px)!important;
    }
    [data-tw-dock] svg[data-tw-icon^="homegold"] [data-tw-art] {
      color:#ffcd72!important;
      filter:drop-shadow(0 0 5px #ffae286e);
    }
    [data-tw-dock] svg[data-tw-icon^="creategold"] [data-tw-art] {
      color:#f5ce75!important;
      filter:drop-shadow(0 0 2px #ffc46048);
    }
    [data-tw-dock="fixed"] {
      left:50%!important; right:auto!important; top:auto!important;
      margin:0!important; translate:none!important;
      transform:translateX(-50%)!important;
    }
    [data-tw-dock="sticky"] {
      margin-inline:auto!important;
      margin-bottom:max(40px,calc(env(safe-area-inset-bottom) + 14px))!important;
    }
    :root[data-tw-light] [data-tw-dock] {
      background:rgba(254,252,248,.95)!important;
      box-shadow:0 8px 20px #0002!important;
      border-color:#c8ab7655!important;
    }
    :root:has([aria-modal="true"],dialog[open],textarea:focus,[contenteditable="true"]:focus) #tw-sky-layer {
      visibility:hidden;
    }
    @media(prefers-reduced-motion:reduce) {
      #tw-trim .glow { animation:tw-blink 4s infinite!important }
    }
  `;
  document.head.append(css);
  const scene = document.createElement('div');
  scene.id = 'tw-sky-layer';
  scene.dataset.twArt = 'sky-layer';
  scene.setAttribute('aria-hidden','true');
  document.body.prepend(scene);
  let cleared = new Set(), dock = null, timer = 0;
  let resetBackgrounds = true, base = '';
  let sky = null, dockFloor = null;
  let dockGeometry = '', sceneColor = '';
  function setCustom(node,name,value){
    if(node.style.getPropertyValue(name)!==value)node.style.setProperty(name,value);
  }
  function themeSignature(){
    return [document.documentElement.getAttribute('data-theme'),document.body.getAttribute('data-theme'),
      document.documentElement.hasAttribute('data-tw-light'),
      getComputedStyle(document.body).backgroundColor,getComputedStyle(document.documentElement).backgroundColor].join('|');
  }
  let lastTheme = themeSignature();
  const skip = '[data-tw-art],header,nav,button,a,[role=button],[role=navigation],[role=banner],[role=dialog],[role=menu],dialog,textarea,[contenteditable=true]';

  function opaque(color) {
    return color && color !== 'transparent' &&
      !/^rgba\([^)]*,\s*(0(?:\.\d+)?|\.\d+)\s*\)$/.test(color);
  }
  function baseSurfaces() {
    // Restore only the backgrounds managed by this script.
    if(resetBackgrounds){
      for(const e of cleared) e.removeAttribute('data-tw-clear');
      cleared.clear();base='';resetBackgrounds=false;
    }
    for(const e of cleared) if(!e.isConnected) cleared.delete(e);
    const w=innerWidth,h=innerHeight, candidates=new Set();
    for(const x of [.12,.3,.5,.7,.88]) for(const y of [.23,.43,.63,.79]) {
      let e=document.elementFromPoint(w*x,h*y);
      if(e?.closest('[role=dialog],dialog,[aria-modal=true]')) continue;
      while(e && e!==document.body && e!==document.documentElement){
        const r=e.getBoundingClientRect();
        if(r.width>=Math.min(w*.71,510) && r.height>=48 &&
           !e.closest(skip) && /^(DIV|MAIN|SECTION|ARTICLE)$/.test(e.tagName)) candidates.add(e);
        e=e.parentElement;
      }
    }
    const surfaces=[...candidates].map(e=>({e,r:e.getBoundingClientRect(),s:getComputedStyle(e)}))
      .filter(({s})=>opaque(s.backgroundColor)&&s.backgroundImage==='none'&&
        !['fixed','sticky'].includes(s.position));
    const large=surfaces.filter(({r})=>r.height>=h*.55)
      .sort((a,b)=>Math.min(b.r.height,h)*b.r.width-Math.min(a.r.height,h)*a.r.width);
    base=base || large[0]?.s.backgroundColor ||
      [document.body,document.documentElement].map(e=>getComputedStyle(e).backgroundColor).find(opaque) ||
      (document.documentElement.hasAttribute('data-tw-light')?'#fff':'#101113');
    if(sceneColor!==base){scene.style.backgroundColor=base;sceneColor=base;}
    for(const {e,s} of surfaces) if(s.backgroundColor===base){
      if(!cleared.has(e)){e.setAttribute('data-tw-clear','');cleared.add(e);}
    }
    if(!document.body.hasAttribute('data-tw-scene'))document.body.setAttribute('data-tw-scene','');
  }

  function findDock() {
    const w=innerWidth,h=innerHeight;
    if(w>820) return null;
    const pool=new Set(document.querySelectorAll('nav,[role=navigation],[data-tw-icon]'));
    for(const x of [.1,.3,.5,.7,.9])
      for(const y of [h-16,h-32,h-50,h-70,h-88]) {
        const e=document.elementFromPoint(w*x,y);
        if(e) pool.add(e);
      }
    const found=new Set();
    for(let e of pool) {
      while(e && e!==document.body) {
        const r=e.getBoundingClientRect();
        if(r.bottom>=h-130 && r.top>=h-220 &&
          r.height>=35 && r.height<=140 && r.width>=w*.65 &&
          !e.closest('[role=dialog],dialog,[data-tw-art]')) {
          const s=getComputedStyle(e);
          if(['fixed','sticky'].includes(s.position)) found.add(e);
        }
        e=e.parentElement;
      }
    }
    return [...found].filter(e=>{
      const r=e.getBoundingClientRect();
      const controls=[...e.querySelectorAll('a[href],button,[role=button],[role=link],[role=tab]')];
      const centers=new Set(controls.filter(el=>{
        const q=el.getBoundingClientRect();
        return q.width>=20&&q.height>=20&&q.width<r.width*.4;
      }).map(el=>Math.round((el.getBoundingClientRect().left+el.getBoundingClientRect().width/2)/22)));
      return centers.size>=4 && centers.size<=7;
    }).sort((a,b)=>a.getBoundingClientRect().height-b.getBoundingClientRect().height)[0]||null;
  }

  // Detect native posting feedback without moving or modifying the toast.
  const postingNodes=new Set();
  const postingText=/^(?:posting(?:\s+(?:your\s+)?(?:post|thread|reply|video|photo))?|posted|post(?:ed)? successfully|uploading(?:\s+(?:video|photo|media))?|sending(?:\s+reply)?|your (?:post|thread|reply) (?:was |is )?(?:posted|published)|(?:couldn['’]t|failed to) post|post failed|публікація|публікуємо|публікується|опублікування|опубліковано|надсилання|завантаження|не вдалося опублікувати|публикация|публикуется|опубликовано|objavljivanje|objavljeno)(?:[.!…\s]*|\s+\d+%)$/iu;
  function collectPosting(node){
    if(!node||node.parentElement?.closest?.('[data-tw-art]'))return;
    if(node.nodeType===3){
      if(postingText.test(node.textContent.trim()))postingNodes.add(node);
      return;
    }
    if(node.nodeType!==1||node.closest?.('[data-tw-art]'))return;
    if(!document.createTreeWalker)return;
    const walker=document.createTreeWalker(node,4);
    for(let n; (n=walker.nextNode());)
      if(!n.parentElement?.closest?.('[data-tw-art]')&&postingText.test(n.textContent.trim()))postingNodes.add(n);
  }
  function isPostingVisible(node){
    if(!node.isConnected||!postingText.test(node.textContent.trim()))return false;
    const bottom=Math.min(innerHeight,(window.visualViewport?.offsetTop||0)+(window.visualViewport?.height||innerHeight));
    let el=node.parentElement;
    if(!el)return false;
    const r=el.getBoundingClientRect();
    if(r.width<8||r.height<8||r.bottom<bottom*.55||r.top>bottom)return false;
    for(let depth=0;el&&el!==document.body&&depth<16;depth++,el=el.parentElement){
      const cs=getComputedStyle(el);
      if(cs.display==='none'||cs.visibility==='hidden'||Number(cs.opacity)===0&&cs.opacity!=='')return false;
      if(['fixed','sticky'].includes(cs.position)||el.matches?.('[role=status],[role=alert],[aria-live],[role=dialog]'))return true;
    }
    return false;
  }
  function syncPosting(){
    let active=false;
    for(const node of postingNodes){
      if(!node.isConnected||!postingText.test(node.textContent.trim()))postingNodes.delete(node);
      else if(isPostingVisible(node))active=true;
    }
    const root=document.documentElement;
    if(active&&!root.hasAttribute('data-tw-posting'))root.setAttribute('data-tw-posting','');
    else if(!active&&root.hasAttribute('data-tw-posting'))root.removeAttribute('data-tw-posting');
  }
  collectPosting(document.body);
  const postObserver=new MutationObserver(records=>{
    // Mutation callbacks run before painting, so the floor never covers a new toast.
    for(const record of records){
      if(record.type==='characterData')collectPosting(record.target);
      else if(record.type==='childList')for(const node of record.addedNodes)collectPosting(node);
    }
    if(postingNodes.size||document.documentElement.hasAttribute('data-tw-posting'))syncPosting();
  });
  postObserver.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-hidden','hidden','style','class']});
  function refresh(){
    timer=0;
    syncPosting();
    const trim=document.getElementById('tw-trim');
    if(!trim) {
      if(sky) sky.remove();
      sky=null;
      for(const e of cleared)e.removeAttribute('data-tw-clear');
      cleared.clear();
      dockGeometry='';dockFloor?.remove();dockFloor=null;
      dock?.removeAttribute('data-tw-dock');dock=null;
      document.body.removeAttribute('data-tw-scene');
      scene.style.display='none';resetBackgrounds=true;
      return;
    }
    const canvas=trim.querySelector('canvas.sky')||scene.querySelector('canvas.sky');
    if(canvas){
      if(scene.style.display!=='block')scene.style.display='block';
      if(canvas!==sky){sky?.remove();sky=canvas;resetBackgrounds=true;}
      if(canvas.parentElement!==scene) scene.append(canvas);
      baseSurfaces();
    }
    for(const [i,light] of [...trim.querySelectorAll('.glow')].entries()){
      if(light.hasAttribute('data-tw-blink')) continue;
      light.setAttribute('data-tw-blink','');
      light.style.setProperty('--tw-speed',(1.4+(i%5)*.27)+'s');
      light.style.setProperty('--tw-delay',(-i*.37)+'s');
    }
    if(dock && (!dock.isConnected||innerWidth>820||
      dock.getBoundingClientRect().bottom<innerHeight-180)){
      dockGeometry='';dockFloor?.remove();dockFloor=null;
      dock.removeAttribute('data-tw-dock');dock=null;
    }
    if(!dock){
      dock=findDock();
      if(dock) dock.setAttribute('data-tw-dock',getComputedStyle(dock).position);
    }
    if(dock){
      const dr=dock.getBoundingClientRect(),tr=trim.getBoundingClientRect();
      const vv=window.visualViewport;
      const rawBottom=vv?Math.min(tr.bottom,vv.offsetTop+vv.height):tr.bottom;
      const visibleBottom=Math.min(tr.bottom,Math.max(rawBottom,dr.bottom+28));
      // Anchor to the actual dock edge, not the browser's reported page height.
      const floorTop=Math.max(0,Math.min(tr.height,dr.bottom-tr.top-1));
      const signature=[floorTop,base,visibleBottom,tr.bottom,dr.bottom,innerWidth].join('|');
      if(dockGeometry===signature && dockFloor?.parentElement===dock && trim.hasAttribute('data-tw-dock-visible'))return;
      dockGeometry=signature;
      if(!trim.hasAttribute('data-tw-dock-visible'))trim.setAttribute('data-tw-dock-visible','');
      setCustom(trim,'--tw-floor-top',floorTop+'px');
      setCustom(trim,'--tw-floor-color',base||'#101113');
      setCustom(trim,'--tw-snow-bottom',Math.max(0,tr.bottom-visibleBottom)+'px');
      if(!dockFloor||dockFloor.parentElement!==dock){
        dockFloor?.remove();
        dockFloor=document.createElement('div');
        dockFloor.className='tw-dock-floor';
        dockFloor.dataset.twArt='floor';
        dockFloor.setAttribute('aria-hidden','true');
        const image=trim.querySelector('.photo-snow');
        if(image){
          const copy=document.createElement('img');copy.alt='';copy.src=image.src;
          dockFloor.append(copy);
          const light=document.createElement('img');
          light.className='tw-reflection';light.alt='';light.src=image.src;
          dockFloor.append(light);
        }
        dock.append(dockFloor);
      }
      setCustom(dockFloor,'--tw-floor-color',base||'#101113');
      setCustom(dockFloor,'--tw-dock-floor-height',Math.max(0,tr.bottom-dr.bottom)+'px');
      setCustom(dockFloor,'--tw-dock-photo-top',(visibleBottom-dr.bottom-Math.min(innerWidth/3,186))+'px');
    }else{
      trim.removeAttribute('data-tw-dock-visible');
      dockGeometry='';dockFloor?.remove();dockFloor=null;
    }
  }
  function schedule(){
    if(!timer) timer=setTimeout(refresh,160);
  }
  const observer=new MutationObserver(records=>{
    if(records.some(r=>!r.target.closest?.('[data-tw-art]'))) schedule();
  });
  observer.observe(document.body,{childList:true,subtree:true});
  const themeObserver=new MutationObserver(()=>{
    const next=themeSignature();
    if(next===lastTheme)return;
    lastTheme=next;resetBackgrounds=true;schedule();
  });
  for(const node of [document.body,document.documentElement])
    themeObserver.observe(node,{attributes:true,attributeFilter:['class','style','data-theme','data-tw-light']});
  addEventListener('resize',()=>{resetBackgrounds=true;schedule();},{passive:true});
  addEventListener('scroll',schedule,{passive:true,capture:true});
  addEventListener('pageshow',schedule);
  window.visualViewport?.addEventListener('resize',schedule,{passive:true});
  window.visualViewport?.addEventListener('scroll',schedule,{passive:true});
  refresh();
})();
