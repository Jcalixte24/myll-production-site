/* Projets réalisés, mixage, Ambé Kélé, message vocal. */
(function () {
  'use strict';
  var Son = window.MyllSon;

  /* 4. projets réalisés */
  var PROJETS = [
    ['2022', 'Soirée de Wow', 'Musique à l’image'],
    ['2024', 'Allah n’est pas obligé', 'Long métrage de Zaven Najjar · ingénierie du son'],
    ['2025', 'On the Surface', 'Musique à l’image'],
    ['2026', 'Eeeh Papa', 'Long métrage de Christ Vital · bande originale et mixage final'],
    ['2026', 'Corlay, 60 ans', 'Film institutionnel · bande originale'],
    ['2026', 'SNKA, Salon National du Karité', 'Branding sonore'],
    ['2026', 'BOMLAAH', 'Ciné-concert au YELAM’S, 13 novembre : 13 musiciens en live']
  ];
  var frise = document.getElementById('frise'), manege = document.getElementById('manege'), anneau = document.getElementById('anneau');
  var PAS = 360 / PROJETS.length, angle = 0, actif = 0, prise = null, glisse = false;
  var cartes = PROJETS.map(function (p, i) {
    var c = document.createElement('article'); c.className = 'carte-p ' + ['o', 'n', 'w'][i % 3]; c.style.setProperty('--a', i * PAS + 'deg');
    [['span', p[0]], ['h3', p[1]], ['p', p[2]]].forEach(function (d) { var e = document.createElement(d[0]); e.textContent = d[1]; c.appendChild(e); });
    c.addEventListener('click', function () { if (!glisse) montre(i); });
    anneau.appendChild(c); return c;
  });
  function tourne() { anneau.style.setProperty('--tour', -angle + 'deg'); }
  function marque(i) {
    actif = i;
    cartes.forEach(function (c, k) { c.classList.toggle('face', k === i); c.setAttribute('aria-hidden', String(k !== i)); });
    frise.querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
  }
  function montre(i) {
    i = (i + PROJETS.length) % PROJETS.length;
    angle += ((i * PAS - angle) % 360 + 540) % 360 - 180;
    tourne(); marque(i);
  }
  PROJETS.forEach(function (p, i) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = p[1].split(',')[0];
    b.addEventListener('click', function () { montre(i); Son.note(330 + i * 45, { duree: 0.5, volume: 0.09 }); });
    frise.appendChild(b);
  });
  manege.addEventListener('pointerdown', function (e) { prise = { x: e.clientX, a: angle }; glisse = false; });
  addEventListener('pointermove', function (e) {
    if (!prise) return;
    if (Math.abs(e.clientX - prise.x) > 6) { glisse = true; manege.classList.add('tire'); }
    if (glisse) { angle = prise.a - (e.clientX - prise.x) * 0.3; tourne(); }
  });
  function relache() {
    if (!prise) return; prise = null; manege.classList.remove('tire');
    if (glisse) montre(Math.round(angle / PAS));
  }
  addEventListener('pointerup', relache); addEventListener('pointercancel', relache);
  montre(PROJETS.length - 1);

  /* 5. mixez vous-même */
  var PISTES = [
    { nom: 'Kora', v: 62, pas: [0, 2, 3, 5, 6], f: [392, 494, 587, 659, 587], o: { duree: 0.5 } },
    { nom: 'Balafon', v: 74, pas: [1, 3, 4, 7], f: [784, 659, 880, 587], o: { forme: 'sine', duree: 0.25 } },
    { nom: 'Percussions', v: 80, pas: [0, 2, 4, 5, 6], f: [190, 190, 150, 190, 150], o: { forme: 'sine', chute: 60, duree: 0.16 } },
    { nom: 'Basse', v: 45, pas: [0, 4], f: [98, 131], o: { forme: 'sine', duree: 0.7 } },
    { nom: 'Cordes', v: 66, pas: [0, 4], f: [247, 262], o: { forme: 'sawtooth', duree: 1.2, attaque: 0.3 } },
    { nom: 'Ambiance', v: 32, pas: [0], f: [196], o: { duree: 2.4, attaque: 0.8 } }
  ];
  var mix = document.getElementById('mix'), bouton = document.getElementById('mix-b'), horloge = null, temps = 0;
  PISTES.forEach(function (p) {
    var l = document.createElement('label'); l.className = 'piste-m';
    var s = document.createElement('span'); s.textContent = p.nom;
    var d = document.createElement('div'), c = document.createElement('canvas'), r = document.createElement('input');
    r.type = 'range'; r.min = 0; r.max = 100; r.value = p.v; r.setAttribute('aria-label', 'Volume ' + p.nom);
    d.append(c, r); l.append(s, d); mix.appendChild(l);
    p.r = r; p.c = c; p.energie = 0; p.bus = null;
    r.addEventListener('input', function () { p.energie = Math.max(p.energie, 0.6); if (p.bus) p.bus.gain.value = r.value / 260; });
  });
  function dessine(ms) {
    var t = (ms || 0) / 1000;
    PISTES.forEach(function (p) {
      var c = p.c, x = c.getContext('2d'), W = c.width = c.clientWidth, H = c.height = c.clientHeight, fin = 15 + (W - 30) * p.r.value / 100;
      x.strokeStyle = '#6b5236'; x.lineWidth = 2; x.beginPath(); x.moveTo(fin, H / 2); x.lineTo(W, H / 2); x.stroke();
      x.strokeStyle = '#ffa300'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath();
      for (var px = 4; px <= fin; px += 5) { var y = H / 2 + Math.sin(px * 0.09 + t * 16) * Math.sin(Math.PI * px / fin) * p.energie * 12; if (px === 4) x.moveTo(px, y); else x.lineTo(px, y); }
      x.stroke(); p.energie *= 0.93;
    });
    requestAnimationFrame(dessine);
  }
  requestAnimationFrame(dessine);
  function boucle(on) {
    clearInterval(horloge); horloge = null;
    bouton.textContent = on ? '■ Arrêter' : '▶ Lancer la boucle'; bouton.setAttribute('aria-pressed', String(on));
    if (!on || !Son.pret()) return;
    temps = 0;
    horloge = setInterval(function () {
      PISTES.forEach(function (p) {
        var k = p.pas.indexOf(temps % 8); if (k < 0 || +p.r.value === 0) return;
        p.bus = p.bus || Son.bus(p.r.value / 260);
        Son.note(p.f[k], Object.assign({ vers: p.bus, volume: 0.6 }, p.o));
        p.energie = p.r.value / 100;
      });
      temps++;
    }, 300);
  }
  bouton.addEventListener('click', function () { boucle(!horloge); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (!es[0].isIntersecting && horloge) boucle(false); }, { threshold: 0.25 }).observe(document.getElementById('production'));

  /* 6. Ambé Kélé : entrer dans la maison, toucher les instruments */
  document.getElementById('entrer').addEventListener('click', function () {
    document.getElementById('interieur').classList.add('dedans');
    [262, 330, 392, 523].forEach(function (f, i) { Son.note(f, { dans: i * 0.18, duree: 1.2 }); });
  });
  var SONS = {
    djembe: function () { [0, 0.18, 0.3, 0.5].forEach(function (d, i) { Son.note(i % 2 ? 260 : 130, { forme: 'sine', chute: 70, duree: 0.2, dans: d, volume: 0.4 }); }); },
    kora: function () { [392, 494, 587, 784, 659].forEach(function (f, i) { Son.note(f, { duree: 0.9, dans: i * 0.12 }); }); },
    prise: function () { Son.note(1000, { forme: 'sine', duree: 0.12 }); Son.note(1500, { forme: 'sine', duree: 0.2, dans: 0.16 }); }
  };
  document.querySelectorAll('.inst').forEach(function (b) {
    b.addEventListener('click', function () { SONS[b.dataset.note](); b.classList.add('joue'); setTimeout(function () { b.classList.remove('joue'); }, 600); });
  });

  /* 7. parlez, la corde vous écoute */
  var corde = new window.MyllCorde(document.getElementById('c-contact'), {});
  var micro = document.getElementById('micro'), txt = document.getElementById('voix-txt'), suite = document.getElementById('voix-suite');
  var enreg = null, flux = null, morceaux = [], fichier = null, adresse = null, tenu = false, anim = 0;
  function niveau(an, data) {
    an.getByteTimeDomainData(data);
    var s = 0; for (var i = 0; i < data.length; i++) s += Math.abs(data[i] - 128);
    corde.voix = Math.min(1, s / data.length / 22);
    anim = requestAnimationFrame(function () { niveau(an, data); });
  }
  function stop() {
    tenu = false; cancelAnimationFrame(anim); corde.voix = 0; micro.textContent = '● Maintenez pour parler';
    if (enreg && enreg.state === 'recording') enreg.stop();
    if (flux) flux.getTracks().forEach(function (t) { t.stop(); });
  }
  function parle() {
    if (tenu) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) { txt.textContent = 'Votre navigateur ne permet pas l’enregistrement. Utilisez « Plutôt écrire ».'; return; }
    tenu = true;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
      flux = s;
      if (!tenu) { stop(); txt.textContent = 'Micro autorisé. Maintenez le bouton et parlez.'; return; }
      var ctx = Son.pret(), an = ctx.createAnalyser(); an.fftSize = 512; ctx.createMediaStreamSource(s).connect(an);
      morceaux = []; enreg = new MediaRecorder(s);
      enreg.ondataavailable = function (e) { morceaux.push(e.data); };
      enreg.onstop = function () {
        var type = enreg.mimeType || 'audio/webm';
        fichier = new File(morceaux, 'message-pour-myll.' + (type.indexOf('mp4') > -1 ? 'm4a' : 'webm'), { type: type });
        if (adresse) URL.revokeObjectURL(adresse);
        adresse = URL.createObjectURL(fichier); document.getElementById('voix-audio').src = adresse;
        suite.hidden = false; txt.textContent = 'Réécoutez, puis envoyez.';
      };
      enreg.start(); micro.textContent = '● On vous écoute…'; niveau(an, new Uint8Array(an.fftSize));
    }).catch(function () { tenu = false; txt.textContent = 'Le micro n’est pas accessible. Utilisez « Plutôt écrire ».'; });
  }
  micro.addEventListener('pointerdown', function (e) { micro.setPointerCapture(e.pointerId); parle(); });
  micro.addEventListener('pointerup', stop); micro.addEventListener('pointercancel', stop);
  micro.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); parle(); } });
  micro.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') stop(); });
  document.getElementById('voix-envoi').addEventListener('click', function () {
    if (!fichier) return;
    if (navigator.canShare && navigator.canShare({ files: [fichier] })) { navigator.share({ files: [fichier], text: 'Bonjour MYLL Production' }).catch(function () {}); return; }
    var a = document.createElement('a'); a.href = adresse; a.download = fichier.name; a.click();
    window.open('https://wa.me/2250102529724?text=' + encodeURIComponent('Bonjour MYLL Production, je vous envoie mon message vocal en pièce jointe.'), '_blank', 'noopener');
    txt.textContent = 'Le fichier est téléchargé : joignez-le dans la conversation WhatsApp qui vient de s’ouvrir.';
  });
})();
