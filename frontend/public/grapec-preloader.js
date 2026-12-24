/* GrapeC Official Preloader v4 — lightweight WebP wordmark + flash + safe boot handoff */
(function(){
  function removeCover(){
    var c = document.getElementById('gc-boot-cover');
    if (c) { c.style.display = 'none'; c.style.pointerEvents = 'none'; c.style.opacity = '0'; }
  }
  function revealSite(){
    document.documentElement.removeAttribute('data-gc-loading');
    removeCover();
  }
  try {
    if (window.__GC_PRELOADER_RAN__) {
      if (window.__GC_PRELOADER_DONE__) revealSite();
      else removeCover();
      return;
    }
    window.__GC_PRELOADER_RAN__ = true;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealSite();
      return;
    }

    var CYCLE = 7400, MIN = 7400, MAX_WAIT = 9500, start = Date.now(), pops = 0, done = false;
    var G = [[880,303,80],[617,310,78],[752,305,79],[675,408,76],[821,408,72],[751,505,74]];
    var order = [5,3,4,1,2,0];
    var lines = ["Squeezing fresh ideas","Ripening your experience","Picking the best for you","Pssst… tap a grape"];

    var css = [
      "#gc{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 38%,#ffffff 28%,#f5f0fa 100%);font-family:Montserrat,system-ui,-apple-system,sans-serif;color:#260638;clip-path:circle(150% at 50% 40%);transition:clip-path .65s cubic-bezier(.7,0,.3,1),opacity .45s ease;overflow:hidden;user-select:none}",
      "#gc.out{clip-path:circle(0 at 50% 40%);pointer-events:none;opacity:0}",
      "#gc svg{width:min(56vw,230px,38vh);overflow:visible}",
      "#gc .g{transform-box:fill-box;transform-origin:center;cursor:pointer;animation:gcDrop .48s cubic-bezier(.3,1.5,.5,1) both}",
      "#gc .w{transform-box:fill-box;transform-origin:center;animation:gcWave 1.2s ease-in-out infinite}",
      "#gc .g.pop .w{animation:gcPop .42s}",
      "#gc .leaf{transform-origin:740px 250px;animation:gcLeaf .48s .45s both,gcSway 1.5s .95s ease-in-out infinite,gcGo .5s 6.8s forwards}",
      "#gc .stem{animation:gcFade .3s .42s both,gcGo .5s 6.8s forwards}",
      "#gc .bite{transform-box:fill-box;transform-origin:center;animation:gcChomp .25s .95s cubic-bezier(.3,2,.5,1) both}",
      "#gc .dot-accent{animation:gcFade .35s 1s both,gcGo .5s 6.8s forwards}",
      "@keyframes gcGo{to{opacity:0}}",
      "#gc .cr{opacity:0;animation:gcCrumb .6s 1.05s ease-out}",
      "#gc img{width:min(70vw,310px);height:auto;margin-top:4px;animation:gcUp .45s .25s both}",
      "#gc .t{display:flex;align-items:center;gap:12px;margin-top:10px;font-weight:600;font-size:clamp(9px,2.4vw,12px);letter-spacing:.28em;white-space:nowrap;color:#260638}",
      "#gc .t i{width:clamp(16px,6vw,40px);height:1.5px;background:#6500a8;opacity:.75}",
      "#gc .t b{font-weight:600;display:inline-block;white-space:pre;animation:gcUp .32s both}",
      "#gc .bar{width:min(58vw,228px);height:6px;border-radius:999px;background:#ece3f6;margin-top:26px;overflow:hidden}",
      "#gc .bar span{display:block;height:100%;width:0;background:linear-gradient(90deg,#6500a8,#69b82b);border-radius:999px;transition:width .08s linear}",
      "#gc p{font-size:12.5px;color:#665872;margin:12px 0 0;min-height:1.4em;font-weight:500}",
      "#gc .skip{margin-top:18px;border:1px solid #e5dfec;background:#fff;color:#453652;font-family:inherit;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;padding:6px 14px;border-radius:999px;cursor:pointer;transition:border-color .2s,color .2s}",
      "#gc .skip:hover{border-color:#6500a8;color:#6500a8}",
      "#gc-flash{position:fixed;inset:0;z-index:2147483647;pointer-events:none;background:radial-gradient(circle at 50% 45%,#ffffff 0%,#f5f0fa 55%,rgba(101,0,168,0.28) 100%);opacity:0;animation:gcFlashBurst .62s cubic-bezier(.16,1,.3,1) forwards}",
      "@keyframes gcFlashBurst{0%{opacity:0;transform:scale(0.92)}18%{opacity:.98;transform:scale(1)}100%{opacity:0;transform:scale(1.06)}}",
      "#gc .eat{transform-box:fill-box;transform-origin:center;animation:gcChomp .25s cubic-bezier(.3,2,.5,1) both}",
      "@keyframes gcDrop{from{transform:translateY(-220px) scale(.6);opacity:0}}",
      "@keyframes gcWave{0%,60%,100%{transform:none}25%{transform:translateY(-12px) scale(1.03)}42%{transform:scale(1.05,.95)}}",
      "@keyframes gcPop{30%{transform:scale(1.32,.72)}60%{transform:scale(.82,1.22)}}",
      "@keyframes gcLeaf{from{transform:scale(0) rotate(45deg)}}",
      "@keyframes gcSway{50%{transform:rotate(6deg)}}",
      "@keyframes gcFade{from{opacity:0}}",
      "@keyframes gcChomp{from{transform:scale(0)}}",
      "@keyframes gcCrumb{0%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y))}}",
      "@keyframes gcUp{from{opacity:0;transform:translateY(12px)}}"
    ].join("");

    function circle(i) {
      var c = G[i], d = order.indexOf(i);
      return '<g class="g" data-i="'+i+'" style="animation-delay:'+(d*0.07)+'s"><g class="w" style="animation-delay:'+(1.1+d*0.09)+'s">'
        + '<g mask="url(#gcm'+i+')"><circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="url(#gcp)"/>'
        + '<ellipse cx="'+(c[0]-28)+'" cy="'+(c[1]-40)+'" rx="28" ry="13" transform="rotate(-35 '+(c[0]-28)+' '+(c[1]-40)+')" fill="#fff" opacity=".52"/></g></g></g>';
    }

    function crumb(x, y, dx, dy, t) {
      return '<circle class="cr" cx="'+x+'" cy="'+y+'" r="8" fill="#a933d8" style="--x:'+dx+'px;--y:'+dy+'px'+(t?';animation-delay:'+t+'s':'')+'"/>';
    }

    var side = [-30,180,-90,180,0,90], bites = [[],[],[],[],[],[]], when = 1.7;
    var crumbs = [[55,-45],[75,5],[45,45]].map(function(p){ return crumb(920,265,p[0],p[1]); }).join("");
    [0,2,1,4,3,5].forEach(function(i){
      var c = G[i];
      [[0,.95,.62],[40,.55,.9],[180,.5,1.65]].slice(i===0?1:0).forEach(function(q){
        var a = (side[i]+q[0])*Math.PI/180;
        var x = c[0] + Math.cos(a)*c[2]*q[1];
        var y = c[1] + Math.sin(a)*c[2]*q[1];
        var t = when.toFixed(2);
        bites[i].push('<circle class="eat" cx="'+x+'" cy="'+y+'" r="'+c[2]*q[2]+'" fill="#000" style="animation-delay:'+t+'s"/>');
        crumbs += crumb(x,y,55,-35,t) + crumb(x,y,35,50,t);
        when += 0.3;
      });
    });

    var masks = G.map(function(c, i){
      var box = ' x="'+(c[0]-150)+'" y="'+(c[1]-150)+'" width="300" height="300"';
      return '<mask id="gcm'+i+'" maskUnits="userSpaceOnUse"'+box+'><rect'+box+' fill="#fff"/>'
        + (i===0 ? '<circle class="bite" cx="952" cy="262" r="50" fill="#000"/>' : '') + bites[i].join('') + '</mask>';
    }).join("");

    var el = document.createElement('div');
    el.id = 'gc';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-label', 'Loading GrapeC, Digital Service Company');
    el.innerHTML = '<style>'+css+'</style>'
      + '<svg viewBox="450 95 570 495" aria-hidden="true"><defs>'
      + '<radialGradient id="gcp" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="#c13be8"/><stop offset=".42" stop-color="#7c05b8"/><stop offset="1" stop-color="#260638"/></radialGradient>'
      + '<linearGradient id="gcl" x1="0" y1="0" x2="1" y2="1"><stop offset=".15" stop-color="#8fd414"/><stop offset="1" stop-color="#3f7812"/></linearGradient>'
      + masks + '</defs>'
      + '<path class="stem" d="M740 250C740 170 780 120 838 107C858 108 858 134 844 140C800 150 773 180 765 250Z" fill="#4a1c10"/>'
      + '<g class="leaf"><path d="M458 257C515 195 525 108 640 110C725 118 740 190 742 262C660 275 580 205 458 257Z" fill="url(#gcl)"/><path d="M462 255C560 170 650 165 738 240" fill="none" stroke="#a6e22e" stroke-width="5"/></g>'
      + [0,1,2,3,4,5].map(circle).join('')
      + '<circle class="dot-accent" cx="980" cy="276" r="10" fill="#c158e8"/>'
      + '<circle class="dot-accent" cx="972" cy="312" r="9" fill="#d387f0"/>'
      + crumbs + '</svg>'
      + '<img alt="GrapeC" src="data:image/webp;base64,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"/>'
      + '<div class="t"><i></i><span>' + "DIGITAL SERVICE COMPANY".split('').map(function(ch, idx){ return '<b style="animation-delay:'+(.45+idx*.02)+'s">'+ch+'</b>'; }).join('') + '</span><i></i></div>'
      + '<div class="bar"><span></span></div>'
      + '<p></p>'
      + '<button type="button" class="skip">Skip Intro</button>';

    var root = document.documentElement;
    root.appendChild(el);
    removeCover(); // Immediately hand off from SSR curtain to live #gc preloader!
    var prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    var bar = el.querySelector('.bar span');
    var p = el.querySelector('p');
    var skipBtn = el.querySelector('.skip');
    var n = Math.floor(Math.random() * 3);
    p.textContent = lines[n];

    var rot = setInterval(function(){
      if (!pops) { n = (n + 1) % lines.length; p.textContent = lines[n]; }
    }, 950);

    el.addEventListener('pointerdown', function(e){
      var g = e.target.closest('.g');
      if (!g) return;
      g.classList.remove('pop');
      void g.getBoundingClientRect();
      g.classList.add('pop');
      p.textContent = ++pops < 6 ? 'Juicy! ' + pops + ' of 6' : 'Grape master! 🍇';
      if (navigator.vibrate) navigator.vibrate(15);
    });

    function triggerFlash() {
      var flash = document.createElement('div');
      flash.id = 'gc-flash';
      flash.setAttribute('aria-hidden', 'true');
      root.appendChild(flash);
      setTimeout(function(){ flash.remove(); }, 700);
    }

    function finish() {
      if (done) return;
      done = true;
      clearInterval(tick);
      clearInterval(rot);
      clearInterval(loop);
      revealSite();
      triggerFlash();
      el.classList.add('out');
      root.style.overflow = prevOverflow;
      window.__GC_PRELOADER_DONE__ = true;
      try { window.dispatchEvent(new CustomEvent('grapec:preloader-done')); } catch (_e) {}
      setTimeout(function(){ el.remove(); }, 680);
    }

    skipBtn.addEventListener('click', finish);

    var loaded = document.readyState === 'complete';
    window.addEventListener('load', function(){ loaded = true; }, { once: true });
    setTimeout(function(){ loaded = true; }, MAX_WAIT);

    var loop = setInterval(function(){
      if (loaded || done) return;
      var s = el.querySelector('svg');
      var c = s.cloneNode(true);
      [].forEach.call(c.querySelectorAll('.pop'), function(g){ g.classList.remove('pop'); });
      s.replaceWith(c);
      pops = 0;
    }, CYCLE);

    var pct = 0;
    var tick = setInterval(function(){
      if (done) return;
      var elapsed = Date.now() - start;
      var t = Math.min(elapsed / MIN, 1);
      var goal = (loaded && t === 1) ? 100 : Math.min(t * 98, 98);
      pct += (goal - pct) * 0.2;
      if (t === 1 && loaded && pct > 98.5) pct = 100;
      bar.style.width = pct + '%';
      if (pct >= 100) {
        bar.style.width = '100%';
        setTimeout(finish, 180);
      }
    }, 45);
  } catch (_err) {
    revealSite();
  }
})();