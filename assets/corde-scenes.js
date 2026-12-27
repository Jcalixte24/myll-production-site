/* Musique à l'image, identité sonore, publicités. */
(function () {
  'use strict';
  var Son = window.MyllSon, calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function visibleSeul(el, cb) {
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { cb(es[0].isIntersecting); }, { threshold: 0.35 }).observe(el);
  }

  /* 1. même image, trois musiques */
  var HUMEURS = [
    { nom: 'Tendresse', ciel: ['#7fa9d8', '#f6c59a', '#ffe3ad'], eau: ['#d99a6c', '#4a2c3a'], astre: '#fff4d6', mot: '#fff', pas: 0.62, notes: [262, 330, 392, 494, 392, 330], forme: 'sine' },
    { nom: 'Suspense', ciel: ['#0f141c', '#242c39', '#3d4654'], eau: ['#222a36', '#07090d'], astre: '#8d99ab', mot: '#e8ecf4', pas: 0.48, notes: [110, 117, 110, 104], forme: 'sawtooth', pluie: true },
    { nom: 'Fête', ciel: ['#1d0f3a', '#6b2a6e', '#e0705a'], eau: ['#6a2b55', '#14081f'], astre: '#ffe6b0', mot: '#ffd27a', pas: 0.22, notes: [392, 494, 587, 659, 587, 494, 784, 659], forme: 'triangle', lanternes: true }
  ];
  var scene = document.getElementById('image'), toile = document.getElementById('paysage'), x = toile.getContext('2d');
  var mot = document.getElementById('humeur'), boutons = scene.querySelectorAll('.choix button');
  var h = 0, joue = null, pas = 0, vu = false, anime = false;
  var alea = []; for (var i = 0; i < 90; i++) alea.push([Math.random(), Math.random(), Math.random()]);

  function paysage(ms) {
    var W = toile.width = toile.clientWidth, H = toile.height = toile.clientHeight, m = HUMEURS[h], t = (ms || 0) / 1000, hz = H * 0.6;
    var g = x.createLinearGradient(0, 0, 0, hz); m.ciel.forEach(function (c, i) { g.addColorStop(i / 2, c); }); x.fillStyle = g; x.fillRect(0, 0, W, hz);
    x.fillStyle = m.astre; x.beginPath(); x.arc(W * 0.66, hz * 0.62, Math.min(W, H) * 0.06, 0, 6.283); x.fill();
    var e = x.createLinearGradient(0, hz, 0, H); e.addColorStop(0, m.eau[0]); e.addColorStop(1, m.eau[1]); x.fillStyle = e; x.fillRect(0, hz, W, H - hz);
    x.fillStyle = 'rgba(20,8,20,.6)'; x.beginPath(); x.moveTo(0, hz);
    for (var px = 0; px <= W; px += 30) x.lineTo(px, hz - 12 - Math.abs(Math.sin(px * 0.021)) * 16); x.lineTo(W, hz); x.fill();
    x.fillStyle = m.astre; for (var k = 0; k < 26; k++) { x.globalAlpha = 0.32 * (1 - k / 26); var lw = 20 + k * 6 + Math.sin(t * 2 + k) * 12; x.fillRect(W * 0.66 - lw / 2, hz + 6 + k * 9, lw, 2); } x.globalAlpha = 1;
    /* pirogue et piroguier */
    var bx = W * 0.67 + Math.sin(t * 0.4) * 14, by = hz + H * 0.07 + Math.sin(t * 1.3) * 3, u = Math.min(W, H) / 700;
    x.save(); x.translate(bx, by); x.scale(u, u); x.fillStyle = '#160a12'; x.strokeStyle = '#160a12';
    x.beginPath(); x.moveTo(-150, -6); x.quadraticCurveTo(0, 46, 165, -16); x.quadraticCurveTo(0, 16, -150, -6); x.fill();
    x.beginPath(); x.arc(-58, -112, 12, 0, 6.283); x.fill(); x.beginPath(); x.moveTo(-72, -98); x.lineTo(-44, -98); x.lineTo(-48, 2); x.lineTo(-70, 2); x.fill();
    x.lineWidth = 5; x.beginPath(); x.moveTo(-20, -150); x.lineTo(-92, 40); x.stroke();
    x.beginPath(); x.arc(66, -48, 11, 0, 6.283); x.fill(); x.beginPath(); x.moveTo(50, -36); x.lineTo(82, -36); x.lineTo(96, 4); x.lineTo(40, 4); x.fill();
    x.restore();
    /* palmier */
    x.save(); x.translate(W * 0.93, H * 0.72); x.scale(u * 1.3, u * 1.3); x.strokeStyle = '#1a0c10'; x.lineCap = 'round';
    x.lineWidth = 16; x.beginPath(); x.moveTo(10, 80); x.quadraticCurveTo(-30, -130, -10, -300); x.stroke(); x.lineWidth = 9;
    for (var f = 0; f < 8; f++) { var a = -3.3 + f * 0.5 + Math.sin(t * 1.2 + f) * 0.04; x.beginPath(); x.moveTo(-10, -300); x.quadraticCurveTo(-10 + Math.cos(a) * 80, -340 + Math.sin(a) * 50, -10 + Math.cos(a) * 150, -270 + Math.sin(a) * 80); x.stroke(); }
    x.restore();
    if (m.pluie) { x.strokeStyle = 'rgba(200,215,240,.35)'; x.lineWidth = 1; alea.forEach(function (a) { var y = (a[1] * H + t * 620) % H, px2 = (a[0] * W + y * -0.18 + W) % W; x.beginPath(); x.moveTo(px2, y); x.lineTo(px2 - 5, y + 22); x.stroke(); }); }
    if (m.lanternes) alea.slice(0, 34).forEach(function (a) { var y = hz * 1.05 - ((a[1] * hz + t * (10 + a[2] * 18)) % hz), px2 = a[0] * W + Math.sin(t + a[2] * 9) * 10; x.shadowColor = '#ffb347'; x.shadowBlur = 18; x.fillStyle = '#ffcb6b'; x.fillRect(px2, y, 7 + a[2] * 8, 10 + a[2] * 10); x.shadowBlur = 0; });
    if (vu && !calme) requestAnimationFrame(paysage); else anime = false;
  }
  function relance() { if (!anime) { anime = true; requestAnimationFrame(paysage); } }
  function musique(on) {
    clearInterval(joue); joue = null;
    if (!on) return;
    var m = HUMEURS[h]; pas = 0;
    joue = setInterval(function () {
      Son.note(m.notes[pas % m.notes.length], { forme: m.forme, duree: m.pas * 2.2, volume: h === 1 ? 0.07 : 0.1 });
      if (h === 2 && pas % 2 === 0) Son.note(150, { forme: 'sine', chute: 45, duree: 0.18, volume: 0.25 });
      if (h === 1 && pas % 4 === 0) Son.note(55, { forme: 'sine', duree: 1.4, volume: 0.2 });
      pas++;
    }, m.pas * 1000);
  }
  function choisit(n) {
    h = (n + HUMEURS.length) % HUMEURS.length;
    boutons.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === h)); });
    mot.classList.add('sort');
    setTimeout(function () { mot.textContent = HUMEURS[h].nom; mot.style.color = HUMEURS[h].mot; mot.classList.remove('sort'); }, 220);
    Son.pret(); musique(true); relance();
  }
  boutons.forEach(function (b, i) { b.addEventListener('click', function () { choisit(i); }); });
  new window.MyllCorde(document.getElementById('c-image'), { son: false, lache: function (f) { if (f > 30) choisit(h + 1); } });
  visibleSeul(scene, function (v) { vu = v; if (v) relance(); else musique(false); });
  paysage(0);
  addEventListener('resize', function () { if (!anime) paysage(0); });

  /* 2. dessinez votre son */
  var GAMME = [523, 440, 392, 330, 294, 262, 220, 196], NOMS = ['do aigu', 'la', 'sol', 'mi', 'ré', 'do', 'la grave', 'sol grave'];
  var d = document.getElementById('dessin'), c = d.getContext('2d'), trait = [], melodie = [], trace = false;
  var bRejoue = document.getElementById('id-rejoue'), bEfface = document.getElementById('id-efface'), bEnvoi = document.getElementById('id-envoi');
  function cadre() { var r = d.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); d.width = r.width * dpr; d.height = r.height * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); peint(-1); }
  function peint(actif) {
    var W = d.clientWidth, H = d.clientHeight; c.clearRect(0, 0, W, H);
    if (!trait.length) { c.strokeStyle = '#ffa300'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke(); return; }
    c.strokeStyle = '#ffa300'; c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; c.beginPath();
    trait.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.stroke();
    melodie.forEach(function (m, i) { c.beginPath(); c.arc(m.x, m.y, i === actif ? 19 : 11, 0, 6.283); c.fillStyle = i === actif ? '#ffa300' : '#0a080a'; c.fill(); });
  }
  function pos(e) { var r = d.getBoundingClientRect(); return { x: e.clientX - r.left, y: Math.max(0, Math.min(r.height, e.clientY - r.top)) }; }
  d.addEventListener('pointerdown', function (e) { trace = true; trait = [pos(e)]; melodie = []; d.setPointerCapture(e.pointerId); Son.pret(); peint(-1); });
  d.addEventListener('pointermove', function (e) { if (trace) { trait.push(pos(e)); peint(-1); } });
  function joueMelodie() {
    melodie.forEach(function (m, i) { Son.note(GAMME[m.n], { duree: 0.5, dans: i * 0.28, volume: 0.18 }); setTimeout(function () { peint(i); }, i * 280); });
    setTimeout(function () { peint(-1); }, melodie.length * 280 + 200);
  }
  function fini() {
    if (!trace) return; trace = false;
    if (trait.length < 4) { trait = []; peint(-1); return; }
    var H = d.clientHeight;
    melodie = [];
    for (var k = 0; k < 8; k++) { var p = trait[Math.round(k * (trait.length - 1) / 7)]; melodie.push({ x: p.x, y: p.y, n: Math.min(7, Math.floor(p.y / H * 8)) }); }
    bRejoue.disabled = bEfface.disabled = bEnvoi.disabled = false;
    document.getElementById('id-txt').textContent = 'Votre signature : ' + melodie.map(function (m) { return NOMS[m.n]; }).join(' · ');
    joueMelodie();
  }
  d.addEventListener('pointerup', fini); d.addEventListener('pointercancel', fini);
  bRejoue.addEventListener('click', joueMelodie);
  bEfface.addEventListener('click', function () { trait = []; melodie = []; peint(-1); bRejoue.disabled = bEfface.disabled = bEnvoi.disabled = true; document.getElementById('id-txt').textContent = 'Tracez une ligne de gauche à droite : elle devient une mélodie.'; });
  bEnvoi.addEventListener('click', function () {
    var t = 'Bonjour MYLL Production, voici la mélodie que j’ai dessinée sur votre site : ' + melodie.map(function (m) { return NOMS[m.n]; }).join(', ') + '.';
    window.open('https://wa.me/2250102529724?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });
  addEventListener('resize', cadre); cadre();

  /* 3. les affiches pendues à la corde */
  function barres(c1) { var s = ''; for (var i = 0; i < 15; i++) { var hh = 12 + Math.abs(Math.sin(i * 1.7)) * 62; s += '<rect x="' + (6 + i * 7.6) + '" y="' + (50 - hh / 2) + '" width="4" height="' + hh + '" rx="2" fill="' + (i % 4 ? c1 : '#fff') + '"/>'; } return s; }
  function ondes() { var s = ''; for (var i = 1; i < 6; i++) s += '<circle cx="14" cy="86" r="' + i * 20 + '" fill="none" stroke="#0a080a" stroke-width="7"/>'; return s; }
  function grille() { var s = ''; for (var a = 0; a < 7; a++) for (var b = 0; b < 7; b++) s += '<circle cx="' + (18 + a * 14) + '" cy="' + (8 + b * 14) + '" r="' + (1.5 + Math.abs(Math.sin(a + b)) * 3.5) + '" fill="' + ((a + b) % 5 ? '#fff' : '#ffa300') + '"/>'; return s; }
  function rayons() { var s = ''; for (var i = 0; i < 36; i++) s += '<path d="M60 ' + (26 - (i % 3) * 8) + 'V34" stroke="' + (i % 6 ? '#ffa300' : '#fff') + '" stroke-width="3" transform="rotate(' + i * 10 + ' 60 50)"/>'; return s; }
  var fleur = '<g fill="#0a080a"><circle cx="60" cy="24" r="17"/><circle cx="60" cy="76" r="17"/><circle cx="34" cy="50" r="17"/><circle cx="86" cy="50" r="17"/><circle cx="60" cy="50" r="24"/></g><circle cx="60" cy="50" r="9" fill="#fff"/>';
  var AFFICHES = [
    ['Spot TV', 'n', barres('#ffa300'), [523, 659, 784, 1047]], ['Jingle', 'o', ondes(), [392, 523, 392, 659]],
    ['Documentaire', 'w', '<circle cx="60" cy="42" r="30" fill="#ffa300"/>' + barres('#0a080a').replace(/#fff/g, '#0a080a'), [220, 262, 330, 247]],
    ['Spot radio', 'n', grille(), [330, 392, 494, 392]], ['Habillage sonore', 'o', fleur, [659, 587, 440, 523]], ['Film institutionnel', 'n', rayons(), [262, 330, 392, 523]]
  ];
  var fil = document.getElementById('fil'), depart = null, glisse = false;
  AFFICHES.forEach(function (a, i) {
    var li = document.createElement('li'); li.className = 'affiche ' + a[1]; li.style.setProperty('--r', (i % 2 ? 3.5 : -3.5) + 'deg');
    var b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<svg viewBox="0 0 120 100" aria-hidden="true">' + a[2] + '</svg><span></span>'; b.querySelector('span').textContent = a[0];
    b.addEventListener('click', function () {
      if (glisse) return;
      li.classList.remove('joue'); void li.offsetWidth; li.classList.add('joue');
      a[3].forEach(function (f, k) { Son.note(f, { duree: 0.45, dans: k * 0.16, volume: 0.18 }); });
    });
    li.appendChild(b); fil.appendChild(li);
  });
  fil.addEventListener('pointerdown', function (e) { glisse = false; if (e.pointerType === 'mouse') depart = { x: e.clientX, s: fil.scrollLeft }; });
  addEventListener('pointermove', function (e) { if (!depart) return; if (Math.abs(e.clientX - depart.x) > 6) glisse = true; fil.scrollLeft = depart.s - (e.clientX - depart.x); });
  addEventListener('pointerup', function () { depart = null; });
  var cordePub = new window.MyllCorde(document.getElementById('c-pub'), { son: false });
  var dernier = 0;
  fil.addEventListener('scroll', function () { var s = fil.scrollLeft; cordePub.pince(Math.max(-9, Math.min(9, (s - dernier) * 0.2))); dernier = s; }, { passive: true });
})();
