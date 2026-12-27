(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- titres : révélation mot à mot ---------- */
  function split(el) {
    var k = 0;
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var i = document.createElement('i'); i.textContent = t; i.style.setProperty('--k', k++);
            w.appendChild(i); frag.appendChild(w);
          });
          n.replaceChild(frag, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
  }
  if (!reduce) document.querySelectorAll('h1.rv, h2.rv').forEach(split);

  /* ---------- inclinaison 3D au survol ---------- */
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.canal, .carte, .proj-img, .logos li').forEach(function (el) {
      el.classList.add('tilt');
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(800px) rotateY(' + x * 8 + 'deg) rotateX(' + -y * 8 + 'deg) translateY(-3px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
    var vin = document.getElementById('vinyl');
    if (vin) vin.classList.add('float');
  }

  /* ---------- parallaxe des photos ---------- */
  var plx = document.querySelectorAll('.hero .fond, .galerie img');
  if (!reduce && plx.length) {
    addEventListener('scroll', function () {
      plx.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        var d = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.transform = 'translateY(' + (-d * 28) + 'px) scale(1.06)';
      });
    }, { passive: true });
  }

  /* ---------- piano ---------- */
  var keysEl = document.getElementById('keys');
  if (!keysEl) return;
  var scene = document.getElementById('piano-scene');
  var cv = document.getElementById('notes'), cx = cv.getContext('2d');
  var BASE = 60, WHITES = 15, WOFF = [0, 2, 4, 5, 7, 9, 11];
  var NOMS = ['do', 'ré', 'mi', 'fa', 'sol', 'la', 'si'];
  var QWERTY = ['a', 'w', 's', 'e', 'd', 'f', 't', 'g', 'y', 'h', 'u', 'j', 'k', 'o', 'l', 'p', 'm'];
  var el = {}, flux = [];

  function semi(i) { return Math.floor(i / 7) * 12 + WOFF[i % 7]; }
  for (var i = 0; i < WHITES; i++) {
    var w = document.createElement('div');
    w.className = 'key w'; w.dataset.n = semi(i);
    if (i % 7 === 0) { var s = document.createElement('small'); s.textContent = 'do' + (i < 7 ? '4' : i < 14 ? '5' : '6'); w.appendChild(s); }
    keysEl.appendChild(w); el[semi(i)] = w;
  }
  for (var j = 0; j < WHITES - 1; j++) {
    if ([2, 6].indexOf(j % 7) > -1) continue;
    var b = document.createElement('div');
    b.className = 'key b'; b.dataset.n = semi(j) + 1;
    b.style.width = (100 / WHITES * 0.6) + '%';
    b.style.left = ((j + 1) * 100 / WHITES - 100 / WHITES * 0.3) + '%';
    keysEl.appendChild(b); el[semi(j) + 1] = b;
  }

  /* son : synthèse additive d'un piano, créée au premier geste */
  var ctx = null, master = null, bus = {}, niveaux = { piano: 1, bass: 0.7, pad: 0.55 };
  function audio() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.28;
    var comp = ctx.createDynamicsCompressor();
    master.connect(comp); comp.connect(ctx.destination);
    ['piano', 'bass', 'pad'].forEach(function (k) { bus[k] = ctx.createGain(); bus[k].gain.value = niveaux[k]; bus[k].connect(master); });
    return true;
  }
  function note(n, when) {
    if (!audio()) return;
    var t = when || ctx.currentTime;
    var f = 440 * Math.pow(2, (BASE + n - 69) / 12);
    var amps = [1, 0.55, 0.3, 0.16, 0.08], dur = 2.2 - Math.min(n, 24) * 0.04;
    var g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 7, t); lp.frequency.exponentialRampToValueAtTime(f * 1.5, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    amps.forEach(function (a, k) {
      var o = ctx.createOscillator(), og = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f * (k + 1) * (1 + k * 0.0004);
      og.gain.value = a; o.connect(og); og.connect(g);
      o.start(t); o.stop(t + dur + 0.1);
    });
    g.connect(lp); lp.connect(bus.piano);
  }

  function nappe(n, dur, type, vol, cut, dest) {
    var t = ctx.currentTime, f = 440 * Math.pow(2, (BASE + n - 69) / 12);
    var o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = cut;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp); lp.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.1);
  }
  var ROOTS = [0, -3, -7, -5], TRIADES = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]];
  function accompagnement(acc) {
    if (!ctx || idx % 8 !== 0) return;
    nappe(ROOTS[acc] - 12, 1.9, 'sawtooth', 0.5, 420, bus.bass);
    TRIADES[acc].forEach(function (n) { nappe(n, 2.0, 'triangle', 0.22, 1500, bus.pad); });
  }

  function lumiere(n, ms) {
    var k = el[n]; if (!k) return;
    k.classList.add('on');
    setTimeout(function () { k.classList.remove('on'); }, ms || 160);
    var kr = k.getBoundingClientRect(), sr = scene.getBoundingClientRect();
    flux.push({ x: kr.left + kr.width / 2 - sr.left, y: cv.height / dpr, v: 1.6 + Math.random(), h: 40 + Math.random() * 60, a: 1, black: k.classList.contains('b') });
  }
  function jouer(n) { note(n); lumiere(n); }

  window.MYLL_PIANO = { jouer: jouer };

  /* souris / doigt (avec glissando) */
  var down = false, last = null;
  function cible(e) { var t = document.elementFromPoint(e.clientX, e.clientY); return t && t.closest ? t.closest('.key') : null; }
  keysEl.addEventListener('pointerdown', function (e) {
    var k = cible(e); if (!k) return;
    down = true; last = k; jouer(+k.dataset.n); e.preventDefault();
  });
  keysEl.addEventListener('pointermove', function (e) {
    if (!down) return;
    var k = cible(e); if (k && k !== last) { last = k; jouer(+k.dataset.n); }
  });
  addEventListener('pointerup', function () { down = false; last = null; });
  addEventListener('keydown', function (e) {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /input|textarea|select/i.test((e.target.tagName || ''))) return;
    var n = QWERTY.indexOf(e.key.toLowerCase());
    if (n > -1) jouer(n);
  });

  /* morceau de démonstration : arpèges C – Am – F – G */
  var CH = [[0, 4, 7, 12, 16, 12, 7, 4], [9, 12, 16, 21, 16, 12, 9, 12], [5, 9, 12, 17, 21, 17, 12, 9], [7, 11, 14, 19, 23, 19, 14, 11]];
  var demo = document.getElementById('piano-demo'), tdemo = null, idx = 0;
  function pas() {
    var acc = Math.floor(idx / 8) % 4, c = CH[acc], n = c[idx % 8];
    audio(); accompagnement(acc);
    jouer(n); idx++;
    tdemo = setTimeout(pas, 230);
  }
  if (demo) demo.addEventListener('click', function () {
    var on = demo.getAttribute('aria-pressed') !== 'true';
    demo.setAttribute('aria-pressed', String(on));
    demo.textContent = on ? '■ Arrêter' : '▶ Écouter un morceau';
    clearTimeout(tdemo);
    if (on) { idx = 0; audio(); pas(); }
  });

  /* table de mixage */
  document.querySelectorAll('#mixer input').forEach(function (r) {
    r.style.setProperty('--v', r.value + '%');
    r.addEventListener('input', function () {
      var v = r.value / 100; niveaux[r.dataset.bus] = v;
      r.style.setProperty('--v', r.value + '%');
      if (bus[r.dataset.bus]) bus[r.dataset.bus].gain.setTargetAtTime(v, ctx.currentTime, 0.02);
    });
  });

  /* inclinaison liée au défilement et à la souris */
  function tilt() {
    var r = scene.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, 1 - (r.top + r.height / 2) / innerHeight));
    keysEl.style.setProperty('--sc', reduce ? 0.5 : p.toFixed(3));
  }
  addEventListener('scroll', tilt, { passive: true }); tilt();
  if (!reduce) addEventListener('pointermove', function (e) {
    keysEl.style.setProperty('--ry', ((e.clientX / innerWidth - 0.5) * 8).toFixed(2) + 'deg');
  }, { passive: true });

  /* notes lumineuses qui montent */
  var dpr = Math.min(devicePixelRatio || 1, 2), vis = true;
  function size() {
    cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size(); addEventListener('resize', size);
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(scene);
  (function boucle() {
    requestAnimationFrame(boucle);
    if (!vis) return;
    var W = cv.width / dpr, H = cv.height / dpr;
    cx.clearRect(0, 0, W, H);
    flux = flux.filter(function (f) { return f.a > 0.02; });
    flux.forEach(function (f) {
      f.y -= f.v * 3; f.a *= 0.972;
      var bw = f.black ? 10 : 16;
      var gr = cx.createLinearGradient(0, f.y, 0, f.y + f.h);
      gr.addColorStop(0, 'rgba(255,196,87,' + f.a + ')'); gr.addColorStop(1, 'rgba(245,166,35,0)');
      cx.fillStyle = gr; cx.fillRect(f.x - bw / 2, f.y, bw, f.h);
    });
  })();
})();
