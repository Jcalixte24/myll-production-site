(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* piste de lecture = progression du défilement */
  var ph = document.getElementById('playhead');
  function prog() {
    var h = document.documentElement.scrollHeight - innerHeight;
    ph.style.transform = 'scaleX(' + (h > 0 ? Math.min(scrollY / h, 1) : 0) + ')';
  }
  addEventListener('scroll', prog, { passive: true }); prog();

  /* halo qui suit la souris */
  var glow = document.getElementById('glow');
  if (glow && matchMedia('(pointer:fine)').matches) {
    addEventListener('pointermove', function (e) {
      glow.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
    }, { passive: true });
  }

  /* ---------- audio génératif (activé seulement par le visiteur) ---------- */
  var ctx = null, analyser = null, data = null, playing = false, timer = null, step = 0, next = 0;
  var btn = document.getElementById('son'), vinyl = document.getElementById('vinyl');
  var ROOT = 55, GAMME = [0, 3, 5, 7, 10, 12, 15, 17];
  var hz = function (semi) { return ROOT * Math.pow(2, semi / 12); };

  function tone(t, f, dur, type, vol, cutoff) {
    var o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = cutoff;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(fl); fl.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function kick(t) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.14);
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.3);
  }
  function hat(t) {
    var n = ctx.createBufferSource(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
    n.buffer = noiseBuf; fl.type = 'highpass'; fl.frequency.value = 7000;
    g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    n.connect(fl); fl.connect(g); g.connect(master); n.start(t); n.stop(t + 0.06);
  }
  var master, noiseBuf;
  var BPM = 96, SIX = 60 / BPM / 4;
  var MELO = [0, 4, 2, 5, 0, 6, 4, 2, 1, 4, 3, 5, 0, 7, 5, 4];

  function schedule() {
    while (next < ctx.currentTime + 0.2) {
      var i = step % 16;
      if (i % 4 === 0) kick(next);
      if (i % 2 === 0) hat(next);
      if (i === 0 || i === 6 || i === 10) tone(next, hz(0 - 12), SIX * 3, 'sawtooth', 0.22, 300);
      if (i % 2 === 1 || i % 4 === 0) tone(next, hz(GAMME[MELO[i] % GAMME.length] + 24), SIX * 1.6, 'triangle', 0.1, 2400);
      next += SIX; step++;
    }
  }
  function start() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = ctx || new AC();
    if (!master) {
      master = ctx.createGain(); master.gain.value = 0.35;
      analyser = ctx.createAnalyser(); analyser.fftSize = 128; data = new Uint8Array(analyser.frequencyBinCount);
      master.connect(analyser); analyser.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0); for (var k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
    }
    ctx.resume(); next = ctx.currentTime + 0.05; step = 0;
    timer = setInterval(schedule, 50);
    playing = true;
  }
  function stop() { clearInterval(timer); playing = false; if (ctx) ctx.suspend(); }
  if (btn) btn.addEventListener('click', function () {
    playing ? stop() : start();
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', playing ? 'Couper l’ambiance sonore' : 'Activer l’ambiance sonore');
    if (vinyl) vinyl.classList.toggle('fast', playing);
  });

  /* ---------- ondes en fond (hero et en-têtes) ---------- */
  var mx = 0.5;
  addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth; }, { passive: true });
  document.querySelectorAll('canvas.wave').forEach(function (cv) {
    var c = cv.getContext('2d'), w, h, dpr = Math.min(devicePixelRatio || 1, 2), vis = true;
    function size() {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size(); addEventListener('resize', size);
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(cv);
    var big = cv.id === 'wave';
    function draw(t) {
      requestAnimationFrame(draw);
      if (!vis) return;
      c.clearRect(0, 0, w, h);
      var n = Math.floor(w / 9), bw = w / n, base = big ? h * 0.82 : h * 0.98;
      if (playing && analyser) analyser.getByteFrequencyData(data);
      for (var i = 0; i < n; i++) {
        var x = i * bw, u = i / n, amp;
        if (playing && analyser) amp = data[Math.floor(u * data.length * 0.7)] / 255;
        else {
          amp = 0.5 + 0.5 * Math.sin(u * 9 + t / 900) * Math.sin(u * 3.3 - t / 1400);
          amp *= 0.25 + 0.6 * Math.exp(-Math.pow((u - mx) * 3.2, 2));
          if (reduce) amp = 0.2;
        }
        var bh = (big ? h * 0.5 : h * 0.55) * amp + 3;
        c.fillStyle = 'rgba(245,166,35,' + (0.12 + amp * 0.5) + ')';
        c.fillRect(x + 1, base - bh, bw - 3, bh);
      }
    }
    requestAnimationFrame(draw);
  });

  /* ---------- vu-mètres des canaux ---------- */
  document.querySelectorAll('.vu').forEach(function (vu) {
    var segs = [];
    for (var i = 0; i < 12; i++) { var s = document.createElement('i'); vu.appendChild(s); segs.push(s); }
    var lvl = 3, hover = false, par = vu.closest('.canal');
    par.addEventListener('pointerenter', function () { hover = true; });
    par.addEventListener('pointerleave', function () { hover = false; });
    if (reduce) { for (var j = 0; j < 4; j++) segs[j].classList.add('on'); return; }
    setInterval(function () {
      var cible = hover || playing ? 4 + Math.random() * 8 : 1 + Math.random() * 4;
      lvl += (cible - lvl) * 0.6;
      segs.forEach(function (s, k) { s.classList.toggle('on', k < lvl); });
    }, 110);
  });
})();
