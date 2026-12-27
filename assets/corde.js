/* La corde : pincer, tirer, lâcher. Utilisée sur toute la page. */
window.MyllCorde = (function () {
  'use strict';
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var actives = [];

  function Corde(toile, options) {
    var o = options || {}, x = toile.getContext('2d'), moi = this;
    var w = 0, h = 0, tx = 0, amp = 0, vit = 0, tire = false, visible = true, dernierY = null;
    this.voix = 0;

    function taille() {
      var dpr = Math.min(devicePixelRatio || 1, 2);
      w = toile.offsetWidth; h = toile.offsetHeight; toile.width = w * dpr; toile.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      tx = tx || w / 2;
    }
    function local(e) { var r = toile.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    /* déplacement de la corde à l'abscisse px */
    this.dep = function (px) {
      if (!w) return 0;
      var t = px <= tx ? px / Math.max(tx, 1) : (w - px) / Math.max(w - tx, 1);
      var pointe = Math.max(0, t), arc = Math.sin(Math.PI * Math.max(0, Math.min(1, px / w)));
      return amp * (tire ? pointe : pointe * 0.35 + arc * 0.65);
    };
    this.pince = function (force, ou) {
      if (ou !== undefined) tx = ou * w;
      vit += force; if (window.MyllSon && o.son !== false) window.MyllSon.note(110 + (tx / Math.max(w, 1)) * 120, { duree: 1.1, volume: 0.09 });
    };
    toile.addEventListener('pointerdown', function (e) {
      var p = local(e); tire = true; tx = p.x; toile.setPointerCapture(e.pointerId);
      amp = Math.max(-h * 0.42, Math.min(h * 0.42, p.y - h / 2));
    });
    toile.addEventListener('pointermove', function (e) {
      var p = local(e);
      if (tire) { tx = p.x; amp = Math.max(-h * 0.42, Math.min(h * 0.42, p.y - h / 2)); return; }
      if (dernierY !== null && (dernierY - h / 2) * (p.y - h / 2) < 0) { tx = p.x; moi.pince(p.y > dernierY ? 11 : -11); }
      dernierY = p.y;
    });
    toile.addEventListener('pointerleave', function () { dernierY = null; });
    function lache() {
      if (!tire) return; tire = false; vit = 0;
      var force = Math.abs(amp);
      if (window.MyllSon && o.son !== false && force > 6) window.MyllSon.note(98 + (tx / w) * 130, { duree: 1.3, volume: 0.12 });
      if (o.lache) o.lache(force);
    }
    toile.addEventListener('pointerup', lache);
    toile.addEventListener('pointercancel', lache);

    this.dessine = function (temps) {
      if (!visible || !w) return;
      if (!tire) { vit += -amp * 0.16; vit *= 0.955; amp += vit; if (Math.abs(amp) < 0.05 && Math.abs(vit) < 0.05) { amp = 0; vit = 0; } }
      x.clearRect(0, 0, w, h);
      var pts = [];
      for (var px = -4; px <= w + 8; px += 6) {
        var env = Math.pow(Math.sin(Math.PI * Math.max(0, Math.min(1, px / w))), 1.5);
        var y = h / 2 + moi.dep(px) + (calme ? 0 : Math.sin(px * 0.006 + temps * 1.4) * 2.5);
        if (moi.voix) y += Math.sin(px * 0.07 - temps * 14) * Math.sin(px * 0.019 + temps * 5) * moi.voix * h * 0.34 * env;
        pts.push([px, y]);
      }
      function trace(decale, couleur, epais) {
        x.beginPath(); pts.forEach(function (p, i) { if (i) x.lineTo(p[0], p[1] + decale); else x.moveTo(p[0], p[1] + decale); });
        x.strokeStyle = couleur; x.lineWidth = epais; x.lineCap = 'round'; x.lineJoin = 'round'; x.stroke();
      }
      trace(9, 'rgba(0,0,0,.10)', 7); trace(0, '#e08e00', 7); trace(-1, '#ffb11f', 4); trace(-2, '#ffe0a0', 1.2);
      if (tire) { x.beginPath(); x.arc(tx, h / 2 + amp, 13, 0, 6.283); x.fillStyle = '#ffa300'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#0a080a'; x.stroke(); }
      if (o.apres) o.apres(moi, w);
    };

    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(toile);
    addEventListener('resize', taille);
    taille();
    actives.push(this);
  }
  (function boucle(ms) {
    actives.forEach(function (c) { c.dessine((ms || 0) / 1000); });
    requestAnimationFrame(boucle);
  })();
  return Corde;
})();

/* accueil : le logo animé, le titre posé sur la corde, le menu en perles */
(function () {
  'use strict';
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var titre = document.getElementById('titre'), perles = document.getElementById('perles');
  if (!titre) return;
  var lettres = [], n = 0;
  ['Music to', 'stand out'].forEach(function (ligne) {
    var l = document.createElement('span'); l.className = 'l'; l.setAttribute('aria-hidden', 'true');
    ligne.split('').forEach(function (c) {
      var s = document.createElement('span'); s.textContent = c === ' ' ? '\u00a0' : c; s.style.setProperty('--i', n++); l.appendChild(s); lettres.push(s);
    });
    titre.appendChild(l);
  });
  perles.querySelectorAll('a').forEach(function (a, i) { a.style.setProperty('--i', i); });
  function menu(ouvert) { perles.classList.toggle('ouvert', ouvert); }
  document.getElementById('menu-b').addEventListener('click', function () { menu(!perles.classList.contains('ouvert')); });

  var centres = [];
  function mesure() { centres = lettres.map(function (s) { var r = s.getBoundingClientRect(); return r.left + r.width / 2; }); }
  var corde = new window.MyllCorde(document.getElementById('c-accueil'), {
    lache: function (force) { if (force > 55) menu(true); },
    apres: function (c) {
      if (centres.length !== lettres.length) mesure();
      lettres.forEach(function (s, i) {
        var y = c.dep(centres[i]), pente = c.dep(centres[i] + 20) - c.dep(centres[i] - 20);
        /* vers le haut, le saut reste court : le titre ne doit pas entrer dans le logo */
        var saut = Math.max(-8, y * (innerWidth <= 760 ? 0.45 : (i < 8 ? 0.55 : 0.9)));
        s.style.transform = 'translateY(' + saut.toFixed(1) + 'px) rotate(' + (pente * 0.5).toFixed(2) + 'deg)';
      });
    }
  });
  addEventListener('resize', mesure);

  function annonce() { window.MYLL_ENTRE = true; dispatchEvent(new Event('myll:entre')); }
  var intro = document.getElementById('intro'), video = document.getElementById('intro-v'), fait = false;
  function entre() {
    if (fait) return; fait = true; video.muted = true; intro.classList.add('parti'); annonce();
    lettres.forEach(function (s) { s.classList.add('tombe'); });
    setTimeout(function () { mesure(); corde.pince(26, 0.5); }, 650);
    setTimeout(function () { corde.pince(34, 0.5); menu(true); }, 1900);
    setTimeout(function () { lettres.forEach(function (s) { s.classList.remove('tombe'); }); mesure(); }, 1800);
  }
  var deja = false; try { deja = sessionStorage.getItem('entre') === '1'; } catch (e) {}
  if (calme || location.hash || deja) { intro.classList.add('parti'); fait = true; annonce(); menu(true); }
  else {
    /* tout est sombre : seul le geste sur la corde allume le logo */
    var lance = false;
    function allume() {
      if (lance) return; lance = true;
      try { sessionStorage.setItem('entre', '1'); } catch (e) {}
      intro.classList.remove('noir'); intro.classList.add('allume');
      video.addEventListener('timeupdate', function () { if (video.currentTime > 3.6) entre(); });
      video.addEventListener('ended', entre);
      video.addEventListener('error', entre);
      video.muted = false;
      var p = video.play();
      if (p) p.catch(function () { video.muted = true; video.play().catch(entre); });
      setTimeout(entre, 7000);
    }
    new window.MyllCorde(document.getElementById('c-porte'), { lache: function (force) { if (force > 30) allume(); } });
    document.getElementById('porte-b').addEventListener('click', allume);
  }
  document.getElementById('intro-passer').addEventListener('click', function () { try { sessionStorage.setItem('entre', '1'); } catch (e) {} video.pause(); entre(); });

  var dialogue = document.getElementById('pres'), pres = document.getElementById('pres-v');
  document.getElementById('pres-b').addEventListener('click', function () { dialogue.showModal(); pres.play().catch(function () {}); });
  document.getElementById('pres-x').addEventListener('click', function () { dialogue.close(); });
  dialogue.addEventListener('close', function () { pres.pause(); });

  /* repère en haut à droite */
  var ou = document.getElementById('ou'), points = document.querySelectorAll('#points a');
  points.forEach(function (a) { a.setAttribute('aria-label', a.dataset.nom); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        ou.textContent = e.target.dataset.nom || '';
        points.forEach(function (a) { if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('.s').forEach(function (s) { io.observe(s); });
  }
})();
