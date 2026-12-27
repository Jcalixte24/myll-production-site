(function () {
  'use strict';
  var scene = document.querySelector('.scene');
  if (!scene) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mot = scene.querySelector('.mot'), rangee = scene.querySelector('.touches');
  var touches = [];
  for (var i = 0; i < 24; i++) { var t = document.createElement('i'); rangee.appendChild(t); touches.push(t); }
  function allume(i) {
    var t = touches[i]; if (!t) return;
    t.classList.add('on'); setTimeout(function () { t.classList.remove('on'); }, 380);
  }
  rangee.addEventListener('pointerover', function (e) { allume(touches.indexOf(e.target)); });

  /* le mot occupe toute la largeur */
  function ajuste() {
    var w = 0;
    mot.style.fontSize = '100px';
    for (var i = 0; i < mot.children.length; i++) w += mot.children[i].offsetWidth;
    mot.style.fontSize = Math.min(100 * scene.clientWidth * 0.92 / Math.max(w, 1), innerHeight * 0.36) + 'px';
  }
  function leve() {
    ajuste(); mot.classList.add('up');
    if (reduce) return;
    Array.prototype.forEach.call(mot.children, function (_, i) { setTimeout(function () { allume(3 + i * 3); }, 420 + i * 75); });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(leve); else leve();
  addEventListener('resize', ajuste);

  /* le mot glisse derrière les personnes (souris et défilement) */
  if (reduce) return;
  var tx = 0, x = 0;
  addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth - 0.5; }, { passive: true });
  (function boucle() {
    x += (tx - x) * 0.06;
    if (scrollY < innerHeight * 1.2) mot.style.transform = 'translate3d(' + (x * 40).toFixed(1) + 'px,' + (scrollY * 0.32).toFixed(1) + 'px,0)';
    requestAnimationFrame(boucle);
  })();
})();
