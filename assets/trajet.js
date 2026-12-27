(function () {
  'use strict';
  var bloc = document.getElementById('parcours');
  if (!bloc || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var piste = bloc.querySelector('.piste');
  var etapes = bloc.querySelectorAll('.etape');
  var notes = bloc.querySelectorAll('.portee button');
  var n = etapes.length, tick = false;

  function course() { return bloc.offsetHeight - innerHeight; }
  function maj() {
    var p = Math.max(0, Math.min(1, -bloc.getBoundingClientRect().top / course()));
    var x = p * (n - 1);
    piste.style.transform = 'translate3d(' + (-x * 100 / n).toFixed(3) + '%,0,0)';
    etapes.forEach(function (e, i) { e.style.setProperty('--d', Math.max(-1, Math.min(1, i - x)).toFixed(3)); });
    var actif = Math.round(x);
    notes.forEach(function (b, i) {
      b.classList.toggle('on', i === actif);
      b.classList.toggle('lu', i < actif);
      b.setAttribute('aria-current', i === actif ? 'step' : 'false');
    });
  }
  function va(i) {
    scrollTo({ top: bloc.getBoundingClientRect().top + scrollY + course() * i / (n - 1), behavior: 'smooth' });
  }
  notes.forEach(function (b, i) { b.addEventListener('click', function () { va(i); }); });
  addEventListener('scroll', function () {
    if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; maj(); }); }
  }, { passive: true });
  addEventListener('resize', maj);
  maj();
})();
