(function () {
  'use strict';
  var stage = document.getElementById('stage');
  if (!stage) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var word = document.getElementById('word'), man = stage.querySelector('.man');
  var chaps = stage.querySelectorAll('.chap'), dots = stage.querySelectorAll('.num-ch i');
  var strip = stage.querySelector('.strip'), hint = stage.querySelector('.hint');
  var MOTS = ['MYLL', 'CINÉMA', 'MARQUES', 'ARTISTES'];
  var cur = -1, timer = null;
  var BLANCHES = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24];

  /* touches du clavier au pied de la scène */
  var keys = [];
  for (var i = 0; i < 21; i++) {
    var k = document.createElement('i'); strip.appendChild(k); keys.push(k); sonne(k, BLANCHES[Math.floor(i * 15 / 21)]);
  }
  [1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16, 18, 19].forEach(function (n, j) {
    var b = document.createElement('i'); b.className = 'b'; b.style.left = (n * 100 / 21 - 1.7) + '%'; strip.appendChild(b); keys.push(b); sonne(b, BLANCHES[Math.floor((n - 0.5) * 15 / 21)] + 1);
  });
  function sonne(el, n) {
    el.addEventListener('pointerdown', function (e) {
      e.stopPropagation();
      if (window.MYLL_PIANO) window.MYLL_PIANO.jouer(n);
      el.classList.add('on'); setTimeout(function () { el.classList.remove('on'); }, 260);
    });
  }
  function joue(idx) {
    var a = keys[idx % keys.length]; if (!a) return;
    a.classList.add('on'); setTimeout(function () { a.classList.remove('on'); }, 420);
  }

  function fit() {
    var spans = word.children; if (!spans.length) return;
    word.style.fontSize = '100px';
    var w = 0; for (var i = 0; i < spans.length; i++) w += spans[i].getBoundingClientRect().width;
    var cible = Math.min(innerWidth * 0.94, innerHeight * 1.45);
    word.style.fontSize = Math.min(100 * cible / Math.max(w, 1), innerHeight * (innerWidth < 700 ? 0.3 : 0.5)) + 'px';
  }
  function ecrit(t) {
    word.textContent = '';
    t.split('').forEach(function (c, i) {
      var s = document.createElement('span'); s.textContent = c; s.style.setProperty('--k', i); word.appendChild(s);
    });
    fit();
  }
  function va(n) {
    if (n === cur) return;
    var premiere = cur < 0; cur = n;
    chaps.forEach(function (c, i) { c.classList.toggle('on', i === n); });
    dots.forEach(function (d, i) { d.classList.toggle('on', i === n); });
    clearTimeout(timer);
    var monte = function () {
      ecrit(MOTS[n]); word.classList.remove('down');
      requestAnimationFrame(function () { requestAnimationFrame(function () { word.classList.add('up'); }); });
      for (var j = 0; j < MOTS[n].length; j++) (function (j) { setTimeout(function () { joue(n * 5 + j * 3); }, 120 + j * 70); })(j);
    };
    if (premiere || reduce) { monte(); return; }
    word.classList.remove('up'); word.classList.add('down');
    timer = setTimeout(monte, 480);
  }

  /* chapitre selon le défilement */
  function onScroll() {
    var r = stage.getBoundingClientRect(), total = stage.offsetHeight - innerHeight;
    var p = Math.max(0, Math.min(0.9999, -r.top / Math.max(total, 1)));
    va(reduce ? 0 : Math.floor(p * MOTS.length));
    if (hint) hint.style.opacity = p > 0.03 ? 0 : 1;
    if (!reduce) man.style.setProperty('--sc', p);
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  /* parallaxe : le mot, l'homme et la lumière bougent à des vitesses différentes */
  var tx = 0, ty = 0, x = 0, y = 0, rim = stage.querySelector('.rim');
  if (!reduce) {
    addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
    (function loop() {
      x += (tx - x) * 0.07; y += (ty - y) * 0.07;
      var lv = window.MYLL_AUDIO ? window.MYLL_AUDIO.level() : 0, t = performance.now() / 180;
      if (lv > 0 || word._p) {
        var sp = word.children;
        for (var q = 0; q < sp.length; q++) sp[q].style.scale = '1 ' + (1 + lv * (0.12 + 0.1 * Math.sin(t + q * 1.3))).toFixed(3);
        word._p = lv > 0;
      }
      word.style.transform = 'translate3d(' + (x * 46) + 'px,' + (y * 18) + 'px,0)';
      man.style.transform = 'translate3d(calc(-50% + ' + (x * -22) + 'px),' + (y * -8) + 'px,0) rotateY(' + (x * 5) + 'deg)';
      if (rim) rim.style.transform = 'translateX(calc(-50% + ' + (x * -60) + 'px))';
      requestAnimationFrame(loop);
    })();
  }
  va(0); onScroll();
})();
