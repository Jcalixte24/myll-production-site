/* Profondeur : les scènes basculent au défilement, un volet 3D accompagne la navigation. */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var scenes = [].slice.call(document.querySelectorAll('main > .s, main > .fin')), attente = false;
  document.documentElement.classList.add('relief');

  /* offsetTop ignore les transformations : la mesure reste stable */
  function place() {
    attente = false;
    var y = scrollY, H = innerHeight;
    scenes.forEach(function (s, i) {
      var haut = s.offsetTop, h = s.offsetHeight;
      var entre = Math.min(1, Math.max(0, (y + H - haut) / (H * 0.85)));
      var sort = Math.min(1, Math.max(0, (y - (haut + Math.max(0, h - H))) / H));
      var k = 1 - entre;
      if (i && k > 0.001) {
        s.style.transform = 'perspective(1500px) rotateX(' + (k * 34).toFixed(2) + 'deg) scale(' + (1 - k * 0.16).toFixed(3) + ')';
        s.style.borderRadius = (k * 46).toFixed(0) + 'px';
      } else if (sort > 0.001) {
        s.style.transform = 'perspective(1500px) translateY(' + (sort * Math.min(h, H) * 0.3).toFixed(1) + 'px) rotateX(' + (-sort * 14).toFixed(2) + 'deg) scale(' + (1 - sort * 0.12).toFixed(3) + ')';
        s.style.borderRadius = (sort * 46).toFixed(0) + 'px';
      } else { s.style.transform = ''; s.style.borderRadius = ''; }
      s.style.setProperty('--ombre', sort.toFixed(3));
    });
  }
  function demande() { if (!attente) { attente = true; requestAnimationFrame(place); } }
  addEventListener('scroll', demande, { passive: true });
  addEventListener('resize', demande);
  place();

  /* les éléments arrivent en profondeur */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('vu', e.isIntersecting); });
  }, { threshold: 0, rootMargin: '0px 0px -30% 0px' });
  scenes.forEach(function (s, i) { if (i) io.observe(s); });
  document.querySelectorAll('.affiche').forEach(function (a, i) { a.style.setProperty('--i', i); });
  document.querySelectorAll('.piste-m').forEach(function (a, i) { a.style.setProperty('--i', i); });

  /* les affiches et la carte s'inclinent sous le doigt ou la souris */
  document.querySelectorAll('.affiche button, .carte-p').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.transform = 'perspective(700px) rotateY(' + (((e.clientX - r.left) / r.width - 0.5) * 26).toFixed(1) + 'deg) rotateX(' + (-((e.clientY - r.top) / r.height - 0.5) * 22).toFixed(1) + 'deg) translateZ(20px)';
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  });

  /* on regarde autour de soi dans la maison */
  var piece = document.getElementById('interieur');
  if (piece) piece.addEventListener('pointermove', function (e) {
    var r = piece.getBoundingClientRect();
    piece.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    piece.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });

  /* volet : trois panneaux pivotent, le logo tourne, on change de scène derrière */
  var volet = document.createElement('div');
  volet.className = 'volet'; volet.setAttribute('aria-hidden', 'true');
  volet.innerHTML = '<i></i><i></i><i></i><i></i><i></i><img src="logos/myll-production.png" alt="">';
  document.body.appendChild(volet);
  var occupe = false;
  /* d'une page à l'autre : le volet se ferme ici et se rouvre là-bas */
  if (sessionStorage.getItem('volet')) {
    sessionStorage.removeItem('volet');
    volet.classList.add('net', 'ferme'); void volet.offsetWidth;
    setTimeout(function () { volet.classList.remove('net', 'ferme'); volet.classList.add('ouvre'); setTimeout(function () { volet.classList.remove('ouvre'); }, 750); }, 250);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*=".html"]') : null;
    if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey || a.origin !== location.origin) return;
    e.preventDefault(); volet.classList.add('ferme');
    setTimeout(function () { sessionStorage.setItem('volet', '1'); location.href = a.href; }, 750);
  });
  addEventListener('pageshow', function (e) { if (e.persisted) volet.classList.remove('ferme'); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || a.classList.contains('skip')) return;
    var cible = document.getElementById(a.getAttribute('href').slice(1));
    if (!cible) return;
    e.preventDefault();
    if (occupe) return;
    occupe = true; volet.classList.add('ferme');
    if (window.MyllSon) [196, 294, 392].forEach(function (f, i) { window.MyllSon.note(f, { dans: i * 0.09, duree: 0.7, volume: 0.08 }); });
    setTimeout(function () {
      document.documentElement.style.scrollBehavior = 'auto';
      scrollTo(0, cible.offsetTop);
      document.documentElement.style.scrollBehavior = '';
      history.replaceState(null, '', a.getAttribute('href'));
      place();
      volet.classList.remove('ferme'); volet.classList.add('ouvre');
      setTimeout(function () { volet.classList.remove('ouvre'); occupe = false; }, 750);
    }, 800);
  });
})();
