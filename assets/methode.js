(function () {
  'use strict';
  var bloc = document.getElementById('methode');
  if (!bloc) return;
  var temps = bloc.querySelectorAll('.temps'), tete = bloc.querySelector('.bande-son');
  var chaine = bloc.querySelector('.chaine'), tick = false;

  /* la tête de lecture avance avec le défilement et allume chaque étape */
  function maj() {
    var h = innerHeight, r = chaine.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, (h * 0.9 - r.top) / (h * 0.6)));
    tete.style.setProperty('--p', p.toFixed(3));
    var enColonne = temps[1].offsetTop > temps[0].offsetTop + 10;
    temps.forEach(function (el, i) {
      var vu = enColonne ? el.getBoundingClientRect().top < h * 0.8 : p >= i / temps.length + 0.04;
      el.classList.toggle('on', vu);
    });
  }
  addEventListener('scroll', function () {
    if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; maj(); }); }
  }, { passive: true });
  addEventListener('resize', maj);
  maj();
})();
