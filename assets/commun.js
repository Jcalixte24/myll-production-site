/* Menu, transitions entre pages et petites animations communes à tout le site. */
(function () {
  'use strict';
  var Son = window.MyllSon;
  var PAGES = [['index.html', 'Accueil'], ['qui-sommes-nous.html', 'Qui sommes-nous ?'], ['services.html', 'Nos services'], ['projets.html', 'Nos projets'], ['ambe-kele.html', 'Ambé Kélé'],
    ['banque-de-sons.html', 'Banque de sons'], ['ils-nous-ont-fait-confiance.html', 'Ils nous ont fait confiance'], ['contact.html', 'Contact']];
  var ici = location.pathname.split('/').pop() || 'index.html';
  var tete = document.querySelector('.tete');
  var bouton = document.createElement('button'); bouton.type = 'button'; bouton.className = 'burger'; bouton.setAttribute('aria-expanded', 'false');
  bouton.innerHTML = '<span>Pages</span><i></i>';
  var menu = document.createElement('nav'); menu.className = 'tiroir'; menu.setAttribute('aria-label', 'Pages du site');
  PAGES.forEach(function (p, i) {
    var a = document.createElement('a'); a.href = p[0]; a.textContent = p[1]; a.style.setProperty('--i', i);
    if (p[0] === ici) a.setAttribute('aria-current', 'page');
    menu.appendChild(a);
  });
  tete.appendChild(bouton); document.body.appendChild(menu);
  function ouvre(o) { document.body.classList.toggle('menu-ouvert', o); bouton.setAttribute('aria-expanded', String(o)); }
  bouton.addEventListener('click', function () { ouvre(!document.body.classList.contains('menu-ouvert')); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') ouvre(false); });

  /* titre des pages : les mots sont posés sur la corde */
  var titre = document.getElementById('titre-p'), toile = document.getElementById('c-une');
  if (titre && toile) {
    var mots = titre.textContent.split(' '); titre.setAttribute('aria-label', titre.textContent); titre.textContent = '';
    var spans = mots.map(function (m, i) {
      var s = document.createElement('span'); s.textContent = m; s.setAttribute('aria-hidden', 'true'); s.style.setProperty('--i', i);
      titre.appendChild(s); titre.appendChild(document.createTextNode(' ')); return s;
    });
    var corde = new window.MyllCorde(toile, { apres: function (c) {
      spans.forEach(function (s) {
        var r = s.offsetLeft + s.offsetWidth / 2 + titre.offsetLeft, y = c.dep(r);
        s.style.transform = 'translateY(' + (y * 0.6).toFixed(1) + 'px) rotate(' + ((c.dep(r + 20) - c.dep(r - 20)) * 0.4).toFixed(2) + 'deg)';
      });
    } });
    setTimeout(function () { corde.pince(30, 0.5); }, 700);
  }

  /* les chiffres montent */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        var b = e.target, n = +b.dataset.n, t0 = performance.now();
        (function monte(t) { var k = Math.min(1, (t - t0) / 1200); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(monte); })(t0);
      });
    });
    document.querySelectorAll('.chiffres [data-n]').forEach(function (b) { io.observe(b); });
    var vus = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('la'); vus.unobserve(e.target); } }); }, { threshold: 0.2 });
    document.querySelectorAll('.jalon, .pave, .affichettes span, .logos li, .noms li, .films figure, .chaine li, .flip, .pad').forEach(function (el) {
      el.style.setProperty('--i', [].indexOf.call(el.parentNode.children, el)); el.classList.add('entree'); vus.observe(el);
    });
  }

  /* méthode : les cartes se retournent */
  document.querySelectorAll('.flip').forEach(function (f) {
    f.addEventListener('click', function () { f.classList.toggle('retourne'); });
    f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('retourne'); } });
  });

  /* photos en ronde : un cylindre qui tourne */
  var ronde = document.getElementById('ronde');
  if (ronde) {
    var figs = [].slice.call(ronde.children), axe = document.createElement('div'), pas = 360 / figs.length, angle = 0, prise = null, vue = false;
    axe.className = 'axe'; figs.forEach(function (f, i) { f.style.setProperty('--a', i * pas + 'deg'); axe.appendChild(f); }); ronde.appendChild(axe);
    var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
    ronde.addEventListener('pointerdown', function (e) { prise = { x: e.clientX, a: angle }; e.preventDefault(); });
    addEventListener('pointermove', function (e) { if (prise) angle = prise.a + (e.clientX - prise.x) * 0.3; });
    addEventListener('pointerup', function () { prise = null; }); addEventListener('pointercancel', function () { prise = null; });
    new IntersectionObserver(function (es) { vue = es[0].isIntersecting; }).observe(ronde);
    (function tourne() { if (vue) { if (!prise && !calme) angle -= 0.12; axe.style.setProperty('--tour', angle + 'deg'); } requestAnimationFrame(tourne); })();
  }

  /* banque de sons : maquettes générées */
  var SONS = {
    jingle: [[523, 0], [659, .14], [784, .28], [1047, .42, { duree: 1 }]],
    logo: [[392, 0, { forme: 'sine', duree: 1.4 }], [587, .25, { forme: 'sine', duree: 1.6 }]],
    percu: [0, .18, .36, .45, .72, .9].map(function (d, i) { return [i % 3 ? 220 : 130, d, { forme: 'sine', chute: 60, duree: .2, volume: .4 }]; }),
    kora: [392, 494, 587, 784, 659, 587].map(function (f, i) { return [f, i * .13, { duree: .9 }]; }),
    tension: [[110, 0, { forme: 'sawtooth', duree: 2.4, attaque: 1, volume: .1 }], [117, .1, { forme: 'sawtooth', duree: 2.3, attaque: 1, volume: .1 }]],
    nappe: [262, 330, 392, 494].map(function (f) { return [f, 0, { forme: 'sine', duree: 2.6, attaque: .9, volume: .1 }]; }),
    balafon: [784, 659, 880, 587, 784, 1047].map(function (f, i) { return [f, i * .1, { forme: 'sine', duree: .25 }]; }),
    basse: [98, 98, 131, 147].map(function (f, i) { return [f, i * .26, { forme: 'sine', duree: .5, volume: .35 }]; })
  };
  document.querySelectorAll('.pad').forEach(function (p) {
    p.addEventListener('click', function () {
      SONS[p.dataset.son].forEach(function (n) { Son.note(n[0], Object.assign({ dans: n[1] }, n[2])); });
      p.classList.add('joue'); setTimeout(function () { p.classList.remove('joue'); }, 1600);
    });
  });

  var form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var t = 'Bonjour MYLL Production,\nNom : ' + d.get('nom') + (d.get('structure') ? '\nStructure : ' + d.get('structure') : '') + '\nBesoin : ' + d.get('besoin') + '\n\n' + d.get('message');
    window.open('https://wa.me/2250102529724?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });
})();
