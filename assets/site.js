(function () {
  'use strict';
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  var links = document.getElementById('links');

  function onScroll() { nav.classList.toggle('s', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function setMenu(open) {
    links.classList.toggle('o', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', function () { setMenu(!links.classList.contains('o')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* compteurs */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var end = parseInt(el.dataset.count, 10), done = false;
    var o = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting || done) return;
      done = true;
      var t0 = performance.now();
      (function step(t) {
        var p = Math.min((t - t0) / 1200, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, { threshold: 0.6 });
    o.observe(el);
  });

  /* banque de sons : filtres (les cartes viennent de assets/sons.js) */
  var grid = document.getElementById('sons');
  if (grid) {
    var catalogue = window.SONS || [];
    var vide = document.getElementById('sons-vide');
    var barre = document.getElementById('filtres');
    var courant = 'Tous';
    var rendre = function () {
      grid.textContent = '';
      var liste = catalogue.filter(function (s) { return courant === 'Tous' || s.categorie === courant; });
      vide.hidden = catalogue.length > 0;
      barre.hidden = catalogue.length === 0;
      liste.forEach(function (s) {
        var c = document.createElement('article'); c.className = 'son';
        var p = document.createElement('span'); p.className = 'puce gris'; p.textContent = s.categorie;
        var h = document.createElement('h3'); h.textContent = s.titre;
        var a = document.createElement('audio'); a.controls = true; a.preload = 'none'; a.src = s.fichier;
        var m = document.createElement('p'); m.className = 'meta'; m.textContent = s.infos || '';
        c.append(p, h, a, m); grid.appendChild(c);
      });
    };
    var cats = ['Tous'];
    catalogue.forEach(function (s) { if (cats.indexOf(s.categorie) < 0) cats.push(s.categorie); });
    cats.forEach(function (n) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = n;
      b.setAttribute('aria-pressed', String(n === courant));
      b.addEventListener('click', function () {
        courant = n;
        barre.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        rendre();
      });
      barre.appendChild(b);
    });
    rendre();
  }

  /* contact : le message s'ouvre dans WhatsApp, rien n'est envoyé à un serveur */
  var form = document.getElementById('contact-form');
  if (form) {
    var NUMERO_WHATSAPP = '2250102529724'; /* numéro public de MYLL / Sir Heal */
    var err = document.getElementById('form-err');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.textContent = '';
      var d = new FormData(form);
      var nom = String(d.get('nom') || '').trim(), msg = String(d.get('message') || '').trim();
      if (!nom || !msg) { err.textContent = 'Merci d’indiquer votre nom et votre message.'; return; }
      if (!/^\d{8,15}$/.test(NUMERO_WHATSAPP)) {
        err.textContent = 'Le numéro WhatsApp de MYLL Production n’est pas encore configuré sur le site.';
        return;
      }
      var texte = 'Bonjour MYLL Production,\nJe suis ' + nom + (d.get('structure') ? ' (' + d.get('structure') + ')' : '') +
        '.\nBesoin : ' + d.get('besoin') + '\n\n' + msg;
      window.open('https://wa.me/' + NUMERO_WHATSAPP + '?text=' + encodeURIComponent(texte), '_blank', 'noopener');
    });
  }
})();
