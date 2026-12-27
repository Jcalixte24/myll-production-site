/* Sons générés dans le navigateur : rien n'est téléchargé, rien ne démarre sans geste. */
window.MyllSon = (function () {
  'use strict';
  var ctx = null, sortie = null, ecoute = null, ondes = null;
  function pret() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      sortie = ctx.createDynamicsCompressor();
      ecoute = ctx.createAnalyser(); ecoute.fftSize = 256; ondes = new Uint8Array(ecoute.fftSize);
      sortie.connect(ecoute); ecoute.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function note(freq, o) {
    if (!pret()) return;
    o = o || {};
    var t = ctx.currentTime + (o.dans || 0), d = o.duree || 0.6;
    var osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.forme || 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    if (o.chute) osc.frequency.exponentialRampToValueAtTime(o.chute, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.volume || 0.16, t + (o.attaque || 0.012));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    osc.connect(g); g.connect(o.vers || sortie);
    osc.start(t); osc.stop(t + d + 0.05);
  }
  function bus(volume) {
    if (!pret()) return null;
    var g = ctx.createGain(); g.gain.value = volume; g.connect(sortie); return g;
  }
  /* volume entendu à l'instant, de 0 à 1 : ne démarre rien tout seul */
  function niveau() {
    if (!ecoute) return 0;
    ecoute.getByteTimeDomainData(ondes);
    var s = 0; for (var i = 0; i < ondes.length; i++) s += Math.abs(ondes[i] - 128);
    return Math.min(1, s / ondes.length / 14);
  }
  return { pret: pret, note: note, bus: bus, niveau: niveau };
})();
