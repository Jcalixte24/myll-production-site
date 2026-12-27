/* Le logo MYLL en relief : assemblage, lumière, ondes et grains d'or. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import formes from './logo-forme.js';

const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hote = document.getElementById('scene3d'), fin = document.getElementById('scene3d-fin');
const toile = document.createElement('canvas');
toile.className = 'toile3d';
toile.setAttribute('role', 'img');
toile.setAttribute('aria-label', 'Logo MYLL Production en relief : faites-le tourner');

let rendu;
try { rendu = new THREE.WebGLRenderer({ canvas: toile, antialias: true, alpha: true }); }
catch (e) { throw new Error('WebGL indisponible : le logo reste en image'); }
rendu.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
hote.appendChild(toile);
hote.classList.add('pret');

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(rendu).fromScene(new RoomEnvironment(), 0.04).texture;
const camera = new THREE.PerspectiveCamera(30, 1, 10, 6000);
const soleil = new THREE.DirectionalLight(0xffffff, 1.6);
soleil.position.set(-300, 400, 500);
const lueur = new THREE.PointLight(0xffa300, 60000, 1200);
scene.add(soleil, lueur);

const noir = new THREE.MeshStandardMaterial({ color: 0xf3ede2, roughness: 0.35, metalness: 0.25 });
const or = new THREE.MeshStandardMaterial({ color: 0xf59a00, roughness: 0.38, metalness: 0.12, emissive: 0x6b3a00, envMapIntensity: 0.55 });

const logo = new THREE.Group();
scene.add(logo);

function piece(liste, matiere, profondeur, biseau, z) {
  const g = new THREE.Group();
  liste.forEach((f) => {
    const v = (p) => new THREE.Vector2(p[0], p[1]);
    const s = new THREE.Shape(f.c.map(v));
    f.t.forEach((t) => s.holes.push(new THREE.Path(t.map(v))));
    const geo = new THREE.ExtrudeGeometry(s, { depth: profondeur, bevelEnabled: true, bevelThickness: biseau, bevelSize: biseau * 0.7, bevelOffset: -biseau * 0.7, bevelSegments: 3 });
    const m = new THREE.Mesh(geo, matiere);
    m.position.z = z - profondeur / 2;
    g.add(m);
  });
  logo.add(g);
  return g;
}
/* « PRODUCTION » reste celui du fichier d'origine : net, sans retraitement */
function mot() {
  const g = new THREE.Group();
  new THREE.TextureLoader().load('logos/myll-production-blanc.png', (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.repeat.set(205 / 640, 38 / 461);
    tex.offset.set(352 / 640, 0);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(205, 38), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    m.position.set(352 + 102.5 - 320, 230 - 442, 26);
    g.add(m);
  });
  logo.add(g);
  return g;
}
/* [pièce, d'où elle arrive, sa rotation de départ, retard en secondes] */
const pieces = [
  [piece(formes.m, noir, 46, 6, 0), [-900, 0, 500], [0, -2.6, 0], 0],
  [piece(formes.y, or, 46, 6, 24), [0, 620, 700], [2.4, 0, 0], 0.22],
  [piece(formes.l, or, 46, 6, 40), [900, -100, 500], [0, 2.6, 0.6], 0.44],
  [piece(formes.couronne, noir, 34, 5, 24), [0, 900, 100], [0, 9.4, 0], 0.8],
  [mot(), [0, -500, 300], [-1.5, 0, 0], 1.05]
];

const ondes = [0, 1, 2].map(() => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(330, 1.6, 8, 160), new THREE.MeshBasicMaterial({ color: 0xffa300, transparent: true }));
  m.position.z = -90; scene.add(m); return m;
});

const N = 420, pos = new Float32Array(N * 3), graine = [];
for (let i = 0; i < N; i++) graine.push([Math.random() * 6.283, 370 + Math.random() * 250, (Math.random() - 0.5) * 420, 0.04 + Math.random() * 0.12]);
const nuage = new THREE.BufferGeometry();
nuage.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const grains = new THREE.Points(nuage, new THREE.PointsMaterial({ color: 0xf29400, size: 5, transparent: true, opacity: 0.75, depthWrite: false }));
scene.add(grains);

let bat = 0, depart = null, tour = 0, elan = 0, glisse = null, visible = true, lieu = hote;
const souris = { x: 0, y: 0 };
function assemble() { depart = performance.now(); toile.classList.add('la'); }
if (window.MYLL_ENTRE) assemble(); else addEventListener('myll:entre', assemble, { once: true });

addEventListener('pointermove', (e) => {
  souris.x = e.clientX / innerWidth - 0.5; souris.y = e.clientY / innerHeight - 0.5;
  if (glisse !== null) { elan = (e.clientX - glisse) * 0.012; tour += elan; glisse = e.clientX; }
});
toile.addEventListener('pointerdown', (e) => {
  glisse = e.clientX; elan = 0.22;
  if (window.MyllSon) [262, 330, 392, 523].forEach((f, i) => window.MyllSon.note(f, { dans: i * 0.07, duree: 1.4, volume: 0.1 }));
});
addEventListener('pointerup', () => { glisse = null; });
addEventListener('pointercancel', () => { glisse = null; });

function taille() {
  const w = lieu.clientWidth, h = lieu.clientHeight;
  rendu.setSize(w, h, false);
  camera.aspect = w / h;
  const demi = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.z = Math.max(530 / 2 / demi, 700 / 2 / demi / camera.aspect);
  camera.updateProjectionMatrix();
}
addEventListener('resize', taille);
new ResizeObserver(taille).observe(hote);

/* la même toile sert en haut et au pied de page */
new IntersectionObserver((es) => {
  es.forEach((e) => {
    if (e.isIntersecting) { lieu = e.target; lieu.appendChild(toile); lieu.classList.add('pret'); visible = true; taille(); }
    else if (e.target === lieu) visible = false;
  });
}, { threshold: 0.05 }).observe(fin);
new IntersectionObserver((es) => {
  if (es[0].isIntersecting) { lieu = hote; hote.appendChild(toile); visible = true; taille(); }
  else if (lieu === hote) visible = false;
}, { threshold: 0.05 }).observe(hote);

const doux = (t) => 1 - Math.pow(1 - t, 4);
function image(ms) {
  requestAnimationFrame(image);
  if (!visible || depart === null) return;
  const t = ms / 1000, age = calme ? 99 : (ms - depart) / 1000;
  pieces.forEach(([g, p, r, retard]) => {
    const k = 1 - doux(Math.min(1, Math.max(0, (age - retard) / 1.5)));
    g.position.set(p[0] * k, p[1] * k, p[2] * k);
    g.rotation.set(r[0] * k, r[1] * k, r[2] * k);
    g.visible = age >= retard;
  });
  /* au défilement, le logo pivote et vient vers nous */
  const d = lieu === hote && !calme ? Math.min(1, Math.max(0, scrollY / innerHeight)) : 0;
  if (glisse === null) { tour += elan; elan *= 0.95; tour += (Math.round(tour / 6.283) * 6.283 - tour) * 0.035; }
  bat += ((window.MyllSon ? window.MyllSon.niveau() : 0) - bat) * 0.25;
  logo.scale.setScalar(1 + bat * 0.14);
  or.emissiveIntensity = 1 + bat * 1.6;
  lueur.intensity = 60000 + bat * 240000;
  logo.rotation.y = tour + (calme ? 0 : Math.sin(t * 0.7) * 0.28 + souris.x * 0.7) + d * 6.283;
  logo.rotation.x = calme ? 0 : souris.y * 0.35 - d * 0.5;
  logo.position.set(0, calme ? 0 : Math.sin(t * 1.3) * 7, d * 520);
  lueur.position.set(Math.cos(t * 0.9) * 420, 120, 260 + Math.sin(t * 0.9) * 160);
  ondes.forEach((o, i) => {
    const c = (t * 0.28 + i / 3) % 1;
    o.scale.setScalar(0.35 + c * 0.5 + bat * 0.35);
    o.material.opacity = age < 1.2 ? 0 : Math.min(1, (1 - c) * (0.4 + bat * 2));
  });
  graine.forEach((g, i) => {
    const a = g[0] + (calme ? 0 : t * g[3]), r = g[1] * (1 + Math.max(0, 1.6 - age));
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = Math.sin(a) * r * 0.55 + g[2] * 0.25;
    pos[i * 3 + 2] = Math.sin(a * 2 + i) * 160 - 60;
  });
  nuage.attributes.position.needsUpdate = true;
  rendu.render(scene, camera);
}
requestAnimationFrame(image);
taille();
