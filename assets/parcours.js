(function () {
  'use strict';
  var suite = document.querySelector('.suite');
  if (!suite) return;
  var mot = suite.querySelector('.suite-mot'), img = suite.querySelector('img');

  function ajuste() {
    var w = 0;
    mot.style.fontSize = '100px';
    for (var i = 0; i < mot.children.length; i++) w += mot.children[i].offsetWidth;
    mot.style.fontSize = Math.min(100 * suite.clientWidth * 0.86 / Math.max(w, 1), innerHeight * 0.3) + 'px';
  }
  /* l'image s'ouvre à mesure qu'on approche de la page suivante */
  function avance() {
    var r = suite.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, (innerHeight - r.top) / (r.height * 0.95)));
    suite.style.setProperty('--p', p.toFixed(3));
    suite.classList.toggle('up', p > 0.4);
  }
  var tick = false;
  addEventListener('scroll', function () {
    if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; avance(); }); }
  }, { passive: true });
  addEventListener('resize', function () { ajuste(); avance(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajuste);
  ajuste(); avance();

  suite.addEventListener('click', function () {
    var actuelle = document.querySelector('.scene .bg');
    if (actuelle) actuelle.style.viewTransitionName = 'none';
    img.style.viewTransitionName = 'affiche';
  });
  /* retour arrière : on remet les noms d'origine */
  addEventListener('pageshow', function () {
    var actuelle = document.querySelector('.scene .bg');
    if (actuelle) actuelle.style.viewTransitionName = '';
    img.style.viewTransitionName = '';
  });
})();
