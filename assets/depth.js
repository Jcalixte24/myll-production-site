(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* profondeur : chaque couche défile à sa propre vitesse */
  var couches = [];
  document.querySelectorAll('[data-speed]').forEach(function (el) { couches.push({ el: el, v: parseFloat(el.dataset.speed), mode: 'y' }); });
  document.querySelectorAll('.band > img, .phead.img > img').forEach(function (el) { couches.push({ el: el, v: 0.12, mode: 'y', zoom: 1.18 }); });
  document.querySelectorAll('.ghost').forEach(function (el) {
    var g = el.classList.contains('g-big');
    couches.push({ el: el, v: g ? 0.35 : 0.5, mode: 'x', base: g ? '0px' : '-50%' });
  });

  function maj() {
    var h = innerHeight;
    couches.forEach(function (c) {
      var p = c.el.parentElement.getBoundingClientRect();
      if (p.bottom < -200 || p.top > h + 200) return;
      var d = (p.top + p.height / 2 - h / 2) / h;
      if (c.mode === 'y') c.el.style.transform = 'translate3d(0,' + (-d * c.v * 160).toFixed(1) + 'px,0)' + (c.zoom ? ' scale(' + c.zoom + ')' : '');
      else c.el.style.transform = 'translate3d(' + (d * c.v * -420).toFixed(1) + 'px,' + c.base + ',0)';
    });
  }
  var tick = false;
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; maj(); }); } }, { passive: true });
  addEventListener('resize', maj);
  maj();
})();
