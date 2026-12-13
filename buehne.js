// Räumliche Bühne (three.js): eine Gliederpuppe auf einem Sockel wie im Abgusssaal.
// Je Menschenbild wechseln Haltung und wenige Requisiten, die den Kern der Theorie zeigen.
// Zweiter Modus „Landkarte“: alle Menschenbilder als kleine Figuren in einem Raum aus drei Achsen.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const reduziert = matchMedia("(prefers-reduced-motion: reduce)");
const glatt = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

export const FARBE = {
  natur: 0x586a22, vernunft: 0x2f5d9a, leib: 0xb4463c,
  gemeinschaft: 0x8f5e0c, freiheit: 0x6b4e9b, sinn: 0x256f6b
};
const GIPS = 0xeee6d8, GIPS_DUNKEL = 0xc9bca6, STEIN = 0xd8cebe, TINTE = 0x2a2f3a;

/* ---------- Haltungen: Drehwinkel der Gelenke (Bogenmaß, Figur blickt nach +z) ---------- */
const NULL = { y: 0.97, wurzel: [0, 0, 0], rumpf: [0, 0, 0], hals: [0, 0, 0], kopf: [0, 0, 0],
  lSch: [0, 0, 0.12], lEll: [-0.15, 0, 0], rSch: [0, 0, -0.12], rEll: [-0.15, 0, 0],
  lHue: [0, 0, 0.03], lKnie: [0, 0, 0], rHue: [0, 0, -0.03], rKnie: [0, 0, 0] };
const H = (o) => ({ ...NULL, ...o });
export const HALTUNG = {
  stehen: H({}),
  aufrecht: H({ kopf: [-0.12, 0, 0], lSch: [0, 0, 0.08], rSch: [0, 0, -0.08] }),
  offen: H({ kopf: [-0.35, 0, 0], lSch: [-0.25, 0, 2.1], rSch: [-0.25, 0, -2.1], lEll: [0, 0, 0], rEll: [0, 0, 0] }),
  denker: H({ y: 0.5, rumpf: [0.45, 0, 0], hals: [0.15, 0, 0], kopf: [0.2, 0, 0],
    lHue: [-1.45, 0, 0.12], lKnie: [1.5, 0, 0], rHue: [-1.45, 0, -0.12], rKnie: [1.5, 0, 0],
    rSch: [-1.05, 0, 0.05], rEll: [-2.35, 0, 0], lSch: [-0.55, 0, 0.15], lEll: [-0.9, 0, 0] }),
  hocken: H({ y: 0.66, rumpf: [1.0, 0, 0], hals: [-0.5, 0, 0], kopf: [-0.45, 0, 0],
    lSch: [-0.95, 0, 0.1], rSch: [-0.95, 0, -0.1], lEll: [0, 0, 0], rEll: [0, 0, 0],
    lHue: [-0.85, 0, 0.15], lKnie: [1.15, 0, 0], rHue: [-0.85, 0, -0.15], rKnie: [1.15, 0, 0] }),
  sitzen: H({ y: 0.13, rumpf: [-0.2, 0, 0], kopf: [0.05, 0, 0],
    lHue: [-1.45, 0, 0.12], lKnie: [0.35, 0, 0], rHue: [-1.45, 0, -0.12], rKnie: [0.5, 0, 0],
    lSch: [0.55, 0, 0.25], rSch: [0.55, 0, -0.25], lEll: [0, 0, 0], rEll: [0, 0, 0] }),
  meditieren: H({ y: 0.14, kopf: [0.12, 0, 0],
    lHue: [-1.35, 0, 0.95], lKnie: [2.5, 0, 0], rHue: [-1.35, 0, -0.95], rKnie: [2.5, 0, 0],
    lSch: [-0.35, 0, 0.32], lEll: [-0.75, 0, 0], rSch: [-0.35, 0, -0.32], rEll: [-0.75, 0, 0] }),
  schieben: H({ y: 0.86, rumpf: [0.62, 0, 0], hals: [-0.3, 0, 0], kopf: [-0.2, 0, 0],
    lSch: [-1.85, 0, 0.12], lEll: [-0.45, 0, 0], rSch: [-1.85, 0, -0.12], rEll: [-0.45, 0, 0],
    lHue: [-0.75, 0, 0.05], lKnie: [0.55, 0, 0], rHue: [0.45, 0, -0.05], rKnie: [0.35, 0, 0] }),
  abwehr: H({ y: 0.92, rumpf: [0.15, 0, 0], kopf: [0.1, 0, 0],
    lSch: [-1.15, 0, 0.35], lEll: [-1.7, 0, 0], rSch: [-1.15, 0, -0.35], rEll: [-1.7, 0, 0],
    lHue: [-0.3, 0, 0.12], lKnie: [0.35, 0, 0], rHue: [0.25, 0, -0.12], rKnie: [0.3, 0, 0] }),
  balance: H({ lSch: [0, 0, 1.5], rSch: [0, 0, -1.5], lEll: [0, 0, 0.1], rEll: [0, 0, -0.1], kopf: [-0.05, 0, 0] }),
  sprechen: H({ kopf: [-0.05, 0, 0], rSch: [-1.05, 0, -0.35], rEll: [-0.35, 0, 0], lSch: [-0.2, 0, 0.12] }),
  gehen: H({}),
  liegen: H({ y: 0.12, wurzel: [-1.5, 0, 0], lSch: [0, 0, 0.2], rSch: [0, 0, -0.2] })
};
const GELENKE = ["wurzel", "rumpf", "hals", "kopf", "lSch", "lEll", "rSch", "rEll", "lHue", "lKnie", "rHue", "rKnie"];

/* ---------- Gliederpuppe ---------- */
function puppe(material, gelenkMat) {
  const g = {};
  const wurzel = new THREE.Group();
  const kapsel = (r, l, m = material) => {
    const n = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 14), m);
    n.castShadow = true; n.receiveShadow = true;
    return n;
  };
  const kugel = (r, m = gelenkMat) => {
    const n = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), m);
    n.castShadow = true;
    return n;
  };
  const glied = (eltern, name, x, y, z) => {
    const j = new THREE.Group(); j.position.set(x, y, z); eltern.add(j); g[name] = j; return j;
  };
  g.wurzel = wurzel;
  // Becken
  const becken = kapsel(0.11, 0.16); becken.rotation.z = Math.PI / 2; wurzel.add(becken);
  // Rumpf
  const rumpf = glied(wurzel, "rumpf", 0, 0.04, 0);
  const bauch = kapsel(0.12, 0.18); bauch.position.y = 0.17; rumpf.add(bauch);
  const brust = kapsel(0.15, 0.16); brust.position.y = 0.4; brust.scale.set(1.18, 1, 0.78); rumpf.add(brust);
  const hals = glied(rumpf, "hals", 0, 0.56, 0);
  const halsN = kapsel(0.045, 0.06); halsN.position.y = 0.04; hals.add(halsN);
  const kopf = glied(hals, "kopf", 0, 0.1, 0);
  const schaedel = kugel(0.115, material); schaedel.scale.set(0.92, 1.12, 1); schaedel.position.y = 0.11; kopf.add(schaedel);
  const nase = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.05, 8), material); nase.rotation.x = Math.PI / 2; nase.position.set(0, 0.1, 0.11); kopf.add(nase);
  g.kopfMesh = schaedel;
  // Arme
  for (const [s, x] of [["l", 0.22], ["r", -0.22]]) {
    const sch = glied(rumpf, s + "Sch", x, 0.49, 0);
    sch.add(kugel(0.055));
    const oa = kapsel(0.045, 0.22); oa.position.y = -0.15; sch.add(oa);
    const ell = glied(sch, s + "Ell", 0, -0.3, 0);
    ell.add(kugel(0.042));
    const ua = kapsel(0.04, 0.2); ua.position.y = -0.14; ell.add(ua);
    const hand = kugel(0.05, material); hand.scale.set(0.8, 1.15, 0.55); hand.position.y = -0.3; ell.add(hand);
    g[s + "Hand"] = hand;
  }
  // Beine
  for (const [s, x] of [["l", 0.1], ["r", -0.1]]) {
    const hue = glied(wurzel, s + "Hue", x, -0.04, 0);
    hue.add(kugel(0.065));
    const ob = kapsel(0.065, 0.3); ob.position.y = -0.22; hue.add(ob);
    const knie = glied(hue, s + "Knie", 0, -0.45, 0);
    knie.add(kugel(0.055));
    const ub = kapsel(0.05, 0.32); ub.position.y = -0.21; knie.add(ub);
    const fuss = kapsel(0.042, 0.1); fuss.rotation.x = Math.PI / 2; fuss.position.set(0, -0.44, 0.05); knie.add(fuss);
  }
  return g;
}
function setzeHaltung(p, h) {
  p.wurzel.position.y = h.y;
  for (const k of GELENKE) {
    const ziel = k === "wurzel" ? p.wurzel : p[k];
    ziel.rotation.set(h[k][0], h[k][1], h[k][2]);
  }
}
function mische(a, b, t) {
  const o = { y: lerp(a.y, b.y, t) };
  for (const k of GELENKE) o[k] = [0, 1, 2].map((i) => lerp(a[k][i], b[k][i], t));
  return o;
}

/* ---------- Bewegungen: je Menschenbild eine eigene, gut sichtbare Bewegung der Figur ---------- */
const kopie = (h) => { const o = { y: h.y }; for (const k of GELENKE) o[k] = [...h[k]]; return o; };
const plus = (h, k, x = 0, y = 0, z = 0) => { h[k] = [h[k][0] + x, h[k][1] + y, h[k][2] + z]; };
const wipp = (t, f = 1, p = 0) => Math.sin(t * f + p);
const weich = (t, f = 1, p = 0) => (Math.sin(t * f + p) + 1) / 2;
// Schritt auf der Stelle: s zwischen −1 und 1
const marsch = (h, s, hub = 0.7, knie = 1.1, arm = 0.5) => {
  plus(h, "lHue", -hub * Math.max(0, s)); plus(h, "lKnie", knie * Math.max(0, s));
  plus(h, "rHue", -hub * Math.max(0, -s)); plus(h, "rKnie", knie * Math.max(0, -s));
  plus(h, "lSch", arm * s); plus(h, "rSch", -arm * s);
};
const ANIM = {
  darwin(h, t) { const b = 1 - weich(t, 0.7); plus(h, "rumpf", 0.55 * b); plus(h, "hals", -0.2 * b); plus(h, "kopf", -0.25 * b); plus(h, "lHue", -0.65 * b); plus(h, "rHue", -0.65 * b); plus(h, "lKnie", b); plus(h, "rKnie", b); h.y -= 0.12 * b; },
  gehlen(h, t) { plus(h, "rumpf", 0, 0, 0.045 * wipp(t, 17)); plus(h, "lSch", -0.8 + 0.1 * wipp(t, 2), 0, -0.2); plus(h, "lEll", -1.6); plus(h, "kopf", 0, -0.55 * weich(t, 0.6)); },
  scheler(h, t) { const k = weich(t, 0.9); plus(h, "lSch", 0, 0, -1.2 * (1 - k)); plus(h, "rSch", 0, 0, 1.2 * (1 - k)); plus(h, "kopf", -0.1 * k, 0.45 * wipp(t, 0.5)); plus(h, "rumpf", -0.05 * k); },
  nietzsche(h, t) { const s = wipp(t, 1.7); plus(h, "lSch", 0, 0, 0.4 * s); plus(h, "rSch", 0, 0, 0.4 * s); plus(h, "rumpf", 0, 0, -0.1 * s); plus(h, "lHue", 0.18 * s); plus(h, "rHue", -0.18 * s); },
  aristoteles(h, t) { plus(h, "rSch", 0.3 * wipp(t, 2), 0, 0.4 * wipp(t, 1.3)); plus(h, "rEll", -0.4 * weich(t, 2.4)); plus(h, "kopf", 0, 0.35 * wipp(t, 0.9)); plus(h, "lSch", -0.25 * weich(t, 1.1, 1)); },
  kant(h, t) { const k = weich(t, 0.6); plus(h, "kopf", -0.45 * k); plus(h, "hals", -0.1 * k); plus(h, "rumpf", -0.06 * k); plus(h, "rSch", -0.5 * k, 0, 0.25 * k); plus(h, "rEll", -1.7 * k); },
  descartes(h, t) { plus(h, "kopf", 0.14 * wipp(t, 1.2)); plus(h, "rEll", 0.2 * wipp(t, 2.4)); plus(h, "rumpf", 0.06 * wipp(t, 0.8)); plus(h, "lSch", 0.12 * wipp(t, 1.5)); },
  cassirer(h, t) { plus(h, "lSch", -0.3 * weich(t, 1.3), 0, 0.35 * wipp(t, 1.3)); plus(h, "rSch", -0.3 * weich(t, 1.7), 0, -0.35 * wipp(t, 1.7)); plus(h, "rEll", -0.4 * weich(t, 1.7)); plus(h, "kopf", 0, 0.5 * wipp(t, 0.7)); },
  platon(h, t) { plus(h, "rumpf", 0.07 * wipp(t, 1.6)); plus(h, "lSch", 0, 0, 0.2 * wipp(t, 1.6)); plus(h, "rSch", 0, 0, -0.2 * wipp(t, 1.6)); plus(h, "kopf", 0, 0.2 * wipp(t, 0.5)); },
  lamettrie(h, t) { const s = Math.tanh(2.5 * wipp(t, 3.4)) / Math.tanh(2.5); marsch(h, s); h.y += 0.02 * Math.abs(Math.cos(t * 3.4)); plus(h, "kopf", 0, 0.25 * Math.sign(wipp(t, 1.7))); },
  hirn(h, t) { const s = wipp(t, 1.3); plus(h, "lHue", 0.28 * s); plus(h, "rHue", -0.28 * s); plus(h, "lKnie", 0.4 * Math.max(0, s)); plus(h, "rKnie", 0.4 * Math.max(0, -s)); },
  freud(h, t) { plus(h, "rumpf", 0, 0, 0.09 * wipp(t, 1.1)); plus(h, "lSch", 0, 0, 0.35 * wipp(t, 2.2)); plus(h, "rSch", 0, 0, 0.35 * wipp(t, 2.2)); },
  hobbes(h, t) { plus(h, "lSch", -0.35 * weich(t, 3)); plus(h, "rSch", -0.35 * weich(t, 3, Math.PI)); plus(h, "rumpf", 0.1 * wipp(t, 3)); plus(h, "lHue", 0.2 * wipp(t, 1.5)); plus(h, "rHue", -0.2 * wipp(t, 1.5)); },
  rousseau(h, t) { plus(h, "rumpf", 0.06 * wipp(t, 1.4)); plus(h, "kopf", 0.05 * wipp(t, 1), 0.4 * wipp(t, 0.5)); plus(h, "rSch", -0.5 * weich(t, 1.4), 0, -0.2 * weich(t, 1.4)); },
  dahrendorf(h, t) { const s = wipp(t, 0.8); plus(h, "rumpf", 0, 0.5 * s); plus(h, "kopf", 0, 0.5 * s); plus(h, "lSch", -0.9 * Math.max(0, s)); plus(h, "rSch", -0.9 * Math.max(0, -s)); },
  buber(h, t) { plus(h, "rSch", -0.35 * wipp(t, 2.2), 0, -0.1); plus(h, "rEll", -0.3 * weich(t, 2.2)); plus(h, "kopf", 0.12 * wipp(t, 1.4)); },
  pico(h, t) {
    const w = 0.4, k = (1 - Math.cos(w * t)) / 2, z = 1.3 - 2.2 * k, richtung = Math.sin(w * t);
    const s = wipp(t, 4.2);
    plus(h, "lHue", -0.6 * Math.max(0, s)); plus(h, "lKnie", 0.9 * Math.max(0, s)); plus(h, "rHue", -0.6 * Math.max(0, -s)); plus(h, "rKnie", 0.9 * Math.max(0, -s));
    h.y += 0.02 * Math.abs(Math.cos(t * 4.2)) - 0.03;
    h.pos = [0, 0.28 + 0.18 + 0.45 * (1.6 - z), z];
    h.ry = Math.PI * (0.5 + 0.5 * Math.tanh(5 * richtung));
  },
  sartre(h, t) { plus(h, "kopf", 0.05 * wipp(t, 1)); },
  camus(h, t) { const s = wipp(t, 2.2); plus(h, "lHue", 0.3 * s); plus(h, "rHue", -0.3 * s); plus(h, "lKnie", 0.4 * Math.max(0, s)); plus(h, "rKnie", 0.4 * Math.max(0, -s)); plus(h, "rumpf", 0.05 * wipp(t, 2.2)); },
  plessner(h, t) { plus(h, "kopf", 0, 0.9 * weich(t, 0.8)); plus(h, "lSch", 0, 0, 0.2 * wipp(t, 1.6)); },
  bieri(h, t) { plus(h, "rEll", 0.18 * wipp(t, 2.4)); plus(h, "rumpf", 0.05 * wipp(t, 0.8)); plus(h, "lSch", 0.2 * wipp(t, 1.3)); },
  christlich(h, t) { const k = weich(t, 0.9); plus(h, "lSch", 0, 0, -0.5 * (1 - k)); plus(h, "rSch", 0, 0, 0.5 * (1 - k)); plus(h, "kopf", -0.15 * k); plus(h, "rumpf", -0.04 * k); },
  buddhistisch(h, t) { plus(h, "rumpf", 0.05 * wipp(t, 0.9)); plus(h, "lSch", 0.05 * wipp(t, 0.9)); plus(h, "rSch", 0.05 * wipp(t, 0.9)); plus(h, "kopf", 0.04 * wipp(t, 0.9)); },
  transhumanismus(h, t) { plus(h, "lSch", -0.7 * weich(t, 1.6)); plus(h, "lEll", -1.3 * weich(t, 1.6)); plus(h, "kopf", 0, 0.5 * wipp(t, 0.9)); plus(h, "rKnie", 0.5 * Math.max(0, wipp(t, 1.6))); },
  augustinus(h, t) { plus(h, "kopf", 0.05 * wipp(t, 1.2), 0.4 * wipp(t, 0.6)); plus(h, "rEll", 0.2 * wipp(t, 2)); plus(h, "rumpf", 0.05 * wipp(t, 0.7)); }
};

export function baueBuehne(host, { onPick, etikett, etikettB, etikettHover, kurz, titelKurz, onWinkel } = {}) {
  const kurzName = kurz || ((p) => p.person.split(" ").slice(-1)[0]);
  const titelName = titelKurz || ((p) => p.titel);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) { return null; }
  if (!renderer.getContext()) return null;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  host.append(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe7ddcc);
  scene.fog = new THREE.Fog(0xe7ddcc, 8, 19);
  scene.add(new THREE.HemisphereLight(0xfff8ee, 0xb9ab95, 1.15));
  const spot = new THREE.SpotLight(0xfff3df, 32, 20, 0.55, 0.55, 1.6);
  spot.position.set(-2.2, 6.5, 3.2);
  spot.target.position.set(0, 0.8, 0);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.bias = -0.0004;
  scene.add(spot, spot.target);
  const fuell = new THREE.DirectionalLight(0xdfe6ff, 0.55);
  fuell.position.set(4, 3, -3);
  scene.add(fuell);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  const controls = new OrbitControls(camera, renderer.domElement);
  renderer.domElement.style.touchAction = "pan-y";
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enableZoom = false;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.45;
  controls.rotateSpeed = 0.6;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: null };

  /* ----- Raum: Boden, Sockel mit sechs Feldern für die Dimensionen ----- */
  const boden = new THREE.Mesh(new THREE.CircleGeometry(60, 64), new THREE.MeshStandardMaterial({ color: 0xe2d8c8, roughness: 0.95 }));
  boden.rotation.x = -Math.PI / 2; boden.receiveShadow = true; scene.add(boden);

  const DIMS = ["natur", "vernunft", "leib", "gemeinschaft", "freiheit", "sinn"];
  const sockelMat = new THREE.MeshStandardMaterial({ color: STEIN, roughness: 0.85 });
  // Eine Station = Sockel + Gliederpuppe + Requisiten. Zwei Stationen erlauben den Vergleich.
  function baueStation() {
    const raum = new THREE.Group(); scene.add(raum);
    const sockel = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.32, 0.28, 72), sockelMat);
    sockel.position.y = 0.14; sockel.receiveShadow = true; sockel.castShadow = true;
    raum.add(sockel);
    const felder = {};
    DIMS.forEach((d, i) => {
      const a0 = Math.PI / 2 - (i + 0.5) * (Math.PI * 2 / 6) + 0.04;
      const geo = new THREE.RingGeometry(1.08, 1.24, 24, 1, a0, Math.PI * 2 / 6 - 0.08);
      geo.rotateX(-Math.PI / 2);
      const m = new THREE.MeshStandardMaterial({ color: FARBE[d], roughness: 0.6, transparent: true, opacity: 0.28, emissive: FARBE[d], emissiveIntensity: 0 });
      const f = new THREE.Mesh(geo, m); f.position.y = 0.282; raum.add(f); felder[d] = m;
    });
    const gips = new THREE.MeshStandardMaterial({ color: GIPS, roughness: 0.72 });
    const gelenk = new THREE.MeshStandardMaterial({ color: GIPS_DUNKEL, roughness: 0.7 });
    const held = puppe(gips, gelenk);
    const heldWurzel = new THREE.Group();
    heldWurzel.position.y = 0.28;
    heldWurzel.add(held.wurzel);
    raum.add(heldWurzel);
    setzeHaltung(held, HALTUNG.stehen);
    return { raum, sockel, felder, gips, gelenk, held, heldWurzel, req: null, tick: null, von: HALTUNG.stehen, nach: HALTUNG.stehen, tH: 1, bild: null };
  }

  /* ----- Werkzeuge für Requisiten ----- */
  function entsorge(obj) {
    if (!obj) return;
    const mats = new Set();
    obj.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
    });
    mats.forEach((m) => { m.map?.dispose?.(); m.dispose?.(); });
  }
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
  const box = (w, h, d, m) => { const n = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); n.castShadow = n.receiveShadow = true; return n; };
  const zyl = (r1, r2, h, m, s = 20) => { const n = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, s), m); n.castShadow = n.receiveShadow = true; return n; };
  const kug = (r, m) => { const n = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), m); n.castShadow = true; return n; };
  const nebenPuppe = (haltung, m = mat(0xd9cfbf), skala = 1) => {
    const p = puppe(m, m); setzeHaltung(p, HALTUNG[haltung]);
    const huelle = new THREE.Group(); huelle.add(p.wurzel); huelle.scale.setScalar(skala);
    return { ...p, innen: p, wurzel: huelle };
  };
  const leuchten = (c, s = 1) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: s, roughness: 0.4 });
  const glas = (c, o = 0.25) => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: 0.2, depthWrite: false });
  const baum = (h = 2.2) => {
    const g = new THREE.Group();
    const st = zyl(0.07, 0.11, h * 0.55, mat(0x7a5a3a)); st.position.y = h * 0.27; g.add(st);
    for (const [x, y, z, r] of [[0, h * 0.7, 0, 0.55], [0.35, h * 0.62, 0.1, 0.4], [-0.3, h * 0.6, -0.1, 0.42], [0.05, h * 0.88, 0.05, 0.38]]) {
      const k = kug(r, mat(0x6f8a4a, { roughness: 0.9 })); k.position.set(x, y, z); g.add(k);
    }
    return g;
  };
  const zahnrad = (r, m) => {
    const g = new THREE.Group();
    const scheibe = zyl(r, r, 0.05, m, 24); scheibe.rotation.x = Math.PI / 2; g.add(scheibe);
    for (let i = 0; i < 10; i++) {
      const z = box(0.05, r * 0.35, 0.05, m); const a = i / 10 * Math.PI * 2;
      z.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); z.rotation.z = a + Math.PI / 2; g.add(z);
    }
    return g;
  };

  /* ----- Requisiten je Menschenbild: Aufbau + optionale Bewegung ----- */
  // Jede Funktion bekommt eine leere Gruppe g und gibt optional tick(t) zurück.
  const REQ = {
    darwin(g, S) { // Stammbaum: Schimpanse und Mensch auf zwei Ästen eines gemeinsamen Vorfahren
      // Stammbaum als leuchtende Linie auf dem Boden: ein Vorfahr, zwei Äste
      const linie = leuchten(0xc9a35a, 0.6);
      const vor = new THREE.Vector3(1.3, 0.03, -1.7), mensch = new THREE.Vector3(0.45, 0.03, -1.2), affe = new THREE.Vector3(2.3, 0.03, -0.45);
      for (const ziel of [mensch, affe]) {
        const k = new THREE.QuadraticBezierCurve3(vor, new THREE.Vector3((vor.x + ziel.x) / 2, 0.03, vor.z + 0.15), ziel);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(k, 24, 0.025, 6), linie));
      }
      const stamm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(vor, new THREE.Vector3(1.3, 0.03, -3.4)), 4, 0.025, 6), linie); g.add(stamm);
      const vorfahr = kug(0.1, leuchten(0xc9a35a, 1)); vorfahr.position.copy(vor); g.add(vorfahr);
      const platte = zyl(0.55, 0.6, 0.16, mat(STEIN), 40); platte.position.set(2.35, 0.08, 0.1); g.add(platte);
      const schimp = nebenPuppe("hocken", mat(0x7d6550), 0.92); schimp.wurzel.position.set(2.35, 0.16, 0.1); schimp.wurzel.rotation.y = -1.2; g.add(schimp.wurzel);
      S.held.zusatz = {};
      return (t) => {
        const h = kopie(HALTUNG.hocken);
        plus(h, "rSch", -1.7 + 0.2 * wipp(t, 7), 0, -0.1); plus(h, "rEll", -1.3 + 0.3 * wipp(t, 7)); plus(h, "kopf", 0, 0, 0.12 * wipp(t, 7)); plus(h, "rumpf", 0.1 * wipp(t, 1.5));
        setzeHaltung(schimp.innen, h);
        schimp.wurzel.position.y = 0.16 + 0.03 * Math.abs(wipp(t, 3));
      };
    },
    gehlen(g, S) { // Mängelwesen: ohne Fell und Krallen – erst Haus, Feuer und Werkzeug machen das Leben möglich
      const holz = mat(0x9a7650);
      const haus = new THREE.Group(); haus.position.set(1.95, 0, -1.2); haus.rotation.y = -0.5; g.add(haus);
      const w = box(1.1, 0.8, 0.9, mat(0xcdb48c)); w.position.y = 0.4; haus.add(w);
      const dach = new THREE.Mesh(new THREE.ConeGeometry(0.88, 0.55, 4), mat(0x9b4a30)); dach.rotation.y = Math.PI / 4; dach.position.y = 1.07; dach.castShadow = true; haus.add(dach);
      const tuer = box(0.25, 0.45, 0.02, holz); tuer.position.set(0, 0.23, 0.46); haus.add(tuer);
      const feuer = new THREE.Group(); feuer.position.set(-1.7, 0, 0.9); g.add(feuer);
      for (let i = 0; i < 4; i++) { const s = zyl(0.035, 0.035, 0.6, holz); s.rotation.z = Math.PI / 2; s.rotation.y = i * Math.PI / 4; s.position.y = 0.05; feuer.add(s); }
      const flamme = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.45, 12), leuchten(0xff9a3c, 1.4)); flamme.position.y = 0.28; feuer.add(flamme);
      const licht = new THREE.PointLight(0xff9a3c, 2.5, 3); licht.position.y = 0.5; feuer.add(licht);
      const speer = zyl(0.02, 0.02, 1.7, holz); speer.position.set(0, -0.15, 0); S.held.rHand.add(speer); g.userData.aufraeumen = () => { S.held.rHand.remove(speer); entsorge(speer); };
      return (t) => { flamme.scale.set(1, 0.85 + 0.2 * Math.sin(t * 9), 1); licht.intensity = 2.2 + 0.6 * Math.sin(t * 7); };
    },
    scheler(g, S) { // Weltoffenheit: ein offener Rahmen, dahinter ein weiter Horizont statt einer festen Umwelt
      const rahmenM = mat(0x6d5a45);
      const r = new THREE.Group(); r.position.set(1.75, 0, -0.3); r.rotation.y = -1.1; g.add(r);
      for (const x of [-0.6, 0.6]) { const p = box(0.08, 2.1, 0.08, rahmenM); p.position.set(x, 1.05, 0); r.add(p); }
      const o = box(1.28, 0.08, 0.08, rahmenM); o.position.y = 2.1; r.add(o);
      const sonne = kug(0.45, leuchten(0xffd27a, 1.1)); sonne.position.set(5, 1.4, -2.5); g.add(sonne);
      S.held.zusatz = {};
      return (t) => { sonne.position.y = 1.4 + 0.3 * Math.sin(t * 0.8); sonne.scale.setScalar(1 + 0.12 * Math.sin(t * 1.6)); };
    },
    nietzsche(g, S) { // Seil zwischen zwei Masten: der Mensch als Übergang, der sich selbst überwinden soll
      const m = mat(0x6d5a45);
      for (const z of [-2.2, 2.2]) { const p = zyl(0.05, 0.06, 1.5, m); p.position.set(0, 0.75, z); g.add(p); }
      const seil = zyl(0.012, 0.012, 4.4, mat(0x3a3128)); seil.rotation.x = Math.PI / 2; seil.position.y = 1.35; g.add(seil);
      S.held.zusatz = { y: 1.07 };
      return (t) => { S.held.wurzel.rotation.z = 0.08 * Math.sin(t * 1.6); };
    },
    aristoteles(g, S) { // Mit anderen sprechen und beraten: Kreis von Gesprächspartnern zwischen zwei Säulen
      const m = mat(0xd5c9b5);
      for (const x of [-2.1, 2.1]) { const s = zyl(0.16, 0.18, 2.4, mat(0xe6dccb), 18); s.position.set(x, 1.2, -1.6); g.add(s); }
      const ps = [];
      for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.35 + i * Math.PI * 0.43;
        const name = i % 2 ? "sprechen" : "stehen";
        const p = nebenPuppe(name, m, 0.82);
        p.wurzel.position.set(Math.cos(a) * 1.9, 0, Math.sin(a) * 1.9 - 0.2);
        p.wurzel.rotation.y = -a - Math.PI / 2;
        g.add(p.wurzel); ps.push([p, name]);
      }
      return (t) => ps.forEach(([p, name], i) => {
        const h = kopie(HALTUNG[name]);
        plus(h, "kopf", 0.22 * wipp(t, 1.8 + i * 0.3, i), 0.3 * wipp(t, 0.7, i));
        if (name === "sprechen") { plus(h, "rSch", 0.35 * wipp(t, 2.6 + i, i), 0, 0.2 * wipp(t, 1.4, i)); plus(h, "rEll", -0.4 * weich(t, 2.6 + i, i)); }
        else { plus(h, "lSch", -0.4 * weich(t, 1.2, i)); plus(h, "lEll", -0.6 * weich(t, 1.2, i)); }
        setzeHaltung(p.innen, h);
      });
    },
    kant(g, S) { // „Der bestirnte Himmel über mir und das moralische Gesetz in mir“
      const sterne = new THREE.Group(); g.add(sterne);
      const sm = leuchten(0xfff1c8, 1.5);
      let z = 7;
      const zufall = () => (z = (z * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 90; i++) {
        const a = Math.PI * (0.15 + 0.7 * zufall()), r = 4 + zufall() * 3;
        const s = kug(0.02 + zufall() * 0.025, sm); s.position.set(Math.cos(a) * r, 2.2 + zufall() * 2.6, -Math.sin(a) * r); sterne.add(s);
      }
      const kern = kug(0.06, leuchten(0xffd27a, 2.2)); kern.position.set(0, 0.42, 0.13); S.held.rumpf.add(kern);
      g.userData.aufraeumen = () => { S.held.rumpf.remove(kern); entsorge(kern); };
      return (t) => { sterne.rotation.y = 0.3 * Math.sin(t * 0.25); sterne.rotation.z = 0.06 * Math.sin(t * 0.17); sm.emissiveIntensity = 1.1 + 0.6 * Math.sin(t * 2.2); kern.scale.setScalar(1 + 0.3 * Math.sin(t * 2)); };
    },
    descartes(g, S) { // Zwei Substanzen: ein denkendes Licht über dem Kopf, ein Körper wie eine Maschine
      const geist = kug(0.16, leuchten(0x9fc2ff, 1.3)); g.add(geist);
      const faden = zyl(0.006, 0.006, 0.5, leuchten(0x9fc2ff, 0.8)); g.add(faden);
      S.gips.color.set(0xcfcac2);
      g.userData.aufraeumen = () => S.gips.color.set(GIPS);
      return (t) => {
        const k = new THREE.Vector3(); S.held.kopfMesh.getWorldPosition(k);
        geist.position.set(k.x, k.y + 0.5 + 0.05 * Math.sin(t * 1.5), k.z);
        faden.position.set(k.x, k.y + 0.26, k.z);
      };
    },
    cassirer(g, S) { // Symbole: Schrift, Zahl, Note, Bild schweben um den Menschen – er lebt in einer Welt aus Zeichen
      const formen = [
        new THREE.TorusGeometry(0.16, 0.04, 10, 28), new THREE.BoxGeometry(0.26, 0.26, 0.04),
        new THREE.ConeGeometry(0.17, 0.3, 3), new THREE.OctahedronGeometry(0.17)
      ];
      const ring = new THREE.Group(); g.add(ring);
      formen.forEach((geo, i) => {
        const n = new THREE.Mesh(geo, leuchten([0x2f5d9a, 0xc08a2e, 0xb4463c, 0x2d7f7a][i], 0.4));
        const a = i / formen.length * Math.PI * 2; n.position.set(Math.cos(a) * 0.95, 1.8, Math.sin(a) * 0.95); n.castShadow = true; ring.add(n);
      });
      return (t) => { ring.rotation.y = t * 0.35; ring.children.forEach((c, i) => { c.rotation.y = t + i; c.position.y = 1.8 + 0.08 * Math.sin(t * 1.4 + i); }); };
    },
    platon(g, S) { // Die Seele löst sich vom Körper: ein heller Abdruck steigt aus der liegenden Figur auf
      const seele = nebenPuppe("offen", glas(0xbcd3ff, 0.35)); seele.wurzel.position.y = 1.2; g.add(seele.wurzel);
      return (t) => { const k = (t * 0.18) % 1; seele.wurzel.position.y = 0.4 + k * 1.6; seele.wurzel.children.forEach(() => {}); seele.wurzel.traverse((o) => { if (o.material) o.material.opacity = 0.42 * (1 - k); }); };
    },
    lamettrie(g, S) { // Der Mensch als Maschine: Zahnräder im Brustkorb, Metallglanz
      const m = mat(0x9c8a6a, { metalness: 0.6, roughness: 0.35 });
      const z1 = zahnrad(0.12, m), z2 = zahnrad(0.08, m);
      z1.position.set(0.04, 0.38, 0.13); z2.position.set(-0.1, 0.24, 0.12);
      S.held.rumpf.add(z1, z2);
      S.gips.color.set(0xc9c3b8); S.gips.metalness = 0.35; S.gips.roughness = 0.45;
      g.userData.aufraeumen = () => { S.held.rumpf.remove(z1, z2); entsorge(z1); entsorge(z2); S.gips.color.set(GIPS); S.gips.metalness = 0; S.gips.roughness = 0.72; };
      return (t) => { z1.rotation.z = t * 1.2; z2.rotation.z = -t * 1.8; };
    },
    hirn(g, S) { // Neuronen feuern, Fäden laufen nach oben wie bei einer Marionette
      const kreuz = new THREE.Group(); kreuz.position.y = 3.1; g.add(kreuz);
      const holz = mat(0x7a5a3a);
      const a = box(1.1, 0.06, 0.06, holz), b = box(0.06, 0.06, 0.7, holz); kreuz.add(a, b);
      const fm = new THREE.LineBasicMaterial({ color: 0x3a3128 });
      const linien = [];
      const ziele = [S.held.lHand, S.held.rHand, S.held.kopfMesh];
      const punkte = [[0.5, 0, 0], [-0.5, 0, 0], [0, 0, 0.3]];
      for (let i = 0; i < 3; i++) { const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]); const l = new THREE.Line(geo, fm); g.add(l); linien.push(l); }
      const hirn = kug(0.1, leuchten(0xff7aa8, 1.2)); hirn.position.set(0, 0.13, 0); S.held.kopfMesh.parent.add(hirn);
      g.userData.aufraeumen = () => { hirn.parent && hirn.parent.remove(hirn); entsorge(hirn); };
      const v = new THREE.Vector3();
      return (t) => {
        hirn.material.emissiveIntensity = 0.6 + 0.8 * Math.abs(Math.sin(t * 4));
        kreuz.rotation.z = 0.12 * Math.sin(t * 1.3);
        S.held.lSch.rotation.x = -0.4 - 0.35 * Math.sin(t * 1.3); S.held.rSch.rotation.x = -0.4 + 0.35 * Math.sin(t * 1.3);
        linien.forEach((l, i) => {
          const p = l.geometry.attributes.position;
          v.set(...punkte[i]).applyMatrix4(kreuz.matrixWorld); p.setXYZ(0, v.x, v.y, v.z);
          ziele[i].getWorldPosition(v); p.setXYZ(1, v.x, v.y + (i === 2 ? 0.12 : 0), v.z); p.needsUpdate = true;
        });
      };
    },
    freud(g, S) { // Eisberg: Nur ein kleiner Teil des Seelenlebens ist bewusst
      // Die Figur steht auf der Spitze eines Eisbergs; der größte Teil liegt unter Wasser
      const wasser = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 1.1, 64, 1, true), glas(0x4f8fb8, 0.28)); wasser.position.y = 0.55; g.add(wasser);
      const flaeche = new THREE.Mesh(new THREE.CircleGeometry(1.9, 64), glas(0x6fa6cc, 0.45)); flaeche.rotation.x = -Math.PI / 2; flaeche.position.y = 1.1; g.add(flaeche);
      const eisM = new THREE.MeshStandardMaterial({ color: 0xeaf4fb, roughness: 0.35, flatShading: true });
      const unten = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), eisM); unten.scale.set(1.5, 0.62, 1.3); unten.position.y = 0.55; g.add(unten);
      const spitze = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.4, 7), eisM); spitze.position.y = 1.25; g.add(spitze);
      S.held.zusatz = { y: 1.17, ohneSockel: true };
      return (t) => { const w = 0.06 * Math.sin(t * 1.1); flaeche.position.y = 1.1 + 0.03 * Math.sin(t * 1.2); unten.rotation.z = w; spitze.rotation.z = w; S.heldWurzel.rotation.z = w; };
    },
    hobbes(g, S) { // Naturzustand: zwei Menschen in Abwehrhaltung – ohne Staat traut keiner dem anderen
      const p = nebenPuppe("abwehr", mat(0xb3a38c)); p.wurzel.position.set(1.0, 0.28, 0.1); p.wurzel.rotation.y = -Math.PI / 2; g.add(p.wurzel);
      S.held.zusatz = { ry: 1.0 };
      return (t) => {
        const h = kopie(HALTUNG.abwehr);
        plus(h, "lSch", -0.35 * weich(t, 3, 1)); plus(h, "rSch", -0.35 * weich(t, 3, 1 + Math.PI)); plus(h, "rumpf", 0.1 * wipp(t, 3, 1));
        setzeHaltung(p.innen, h);
        p.wurzel.position.x = 1.0 + 0.14 * Math.sin(t * 1.1); p.wurzel.position.z = 0.1 + 0.1 * Math.sin(t * 0.9);
      };
    },
    rousseau(g, S) { // Friedlich unter dem Baum: Der Naturmensch ist sich selbst genug
      const b = baum(2.6); b.position.set(-0.9, 0.28, -0.9); g.add(b);
      S.held.zusatz = {};
      const blaetter = [];
      for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mat(i % 2 ? 0x9bb35a : 0xd9b64a)); l.scale.set(1.4, 0.35, 1); l.castShadow = true; g.add(l); blaetter.push(l); }
      return (t) => blaetter.forEach((l, i) => {
        const k = (t * 0.22 + i / 7) % 1;
        l.position.set(-0.9 + 0.55 * Math.sin(i * 2.3) + 0.25 * Math.sin(t * 1.4 + i * 2), 2.5 - k * 2.2, -0.9 + 0.5 * Math.cos(i * 1.7) + 0.2 * Math.cos(t * 1.1 + i));
        l.rotation.set(t * 1.2 + i, t * 0.8, t * 1.5 + i);
      });
    },
    dahrendorf(g, S) { // Rollen: drei Masken mit Erwartungen schweben um den Kopf
      const ring = new THREE.Group(); g.add(ring);
      [0xc08a2e, 0x2f5d9a, 0xb4463c].forEach((c, i) => {
        const mk = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14, 0, Math.PI), mat(c, { side: THREE.DoubleSide }));
        mk.scale.set(0.9, 1.15, 0.5);
        const a = i / 3 * Math.PI * 2; mk.position.set(Math.cos(a) * 0.75, 2.05, Math.sin(a) * 0.75); mk.castShadow = true; ring.add(mk);
      });
      return (t) => { ring.rotation.y = t * 0.45; ring.children.forEach((m) => m.lookAt(0, 2.05, 0)); };
    },
    marx(g, S) { // Arbeit: am Amboss ein Werkstück formen – der Mensch verwirklicht sich in dem, was er herstellt
      const eisen = mat(0x4a4d55, { metalness: 0.5, roughness: 0.4 });
      const amboss = new THREE.Group(); amboss.position.set(0, 0.28, 0.62); g.add(amboss);
      const fuss = box(0.24, 0.42, 0.24, eisen); fuss.position.y = 0.21; amboss.add(fuss);
      const kopf = box(0.52, 0.14, 0.22, eisen); kopf.position.y = 0.48; amboss.add(kopf);
      const werk = box(0.22, 0.05, 0.08, leuchten(0xff7a3c, 1.2)); werk.position.y = 0.58; amboss.add(werk);
      const stiel = zyl(0.018, 0.018, 0.36, mat(0x7a5a3a)); stiel.position.y = -0.12; S.held.rHand.add(stiel);
      const hammer = box(0.08, 0.08, 0.16, eisen); hammer.position.set(0, -0.3, 0); S.held.rHand.add(hammer);
      g.userData.aufraeumen = () => { S.held.rHand.remove(stiel, hammer); entsorge(stiel); entsorge(hammer); };
      S.held.zusatz = { schlagen: true };
      return (t) => { werk.material.emissiveIntensity = 0.7 + 0.5 * Math.max(0, Math.sin(t * 4)); };
    },
    buber(g, S) { // Ich und Du: zwei Menschen zugewandt, zwischen ihnen ein Bogen aus Licht
      const p = nebenPuppe("sprechen", mat(0xd9cfbf)); p.wurzel.position.set(1.0, 0.28, 0.1); p.wurzel.rotation.y = -Math.PI / 2; g.add(p.wurzel);
      S.held.zusatz = { ry: 1.0 };
      const kurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0.12, 1.9, 0.05), new THREE.Vector3(0.5, 2.45, 0.08), new THREE.Vector3(0.9, 1.9, 0.1));
      const bogen = new THREE.Mesh(new THREE.TubeGeometry(kurve, 30, 0.018, 8), leuchten(0xffc86b, 1.2)); g.add(bogen);
      return (t) => {
        bogen.material.emissiveIntensity = 0.8 + 0.6 * Math.sin(t * 2);
        const h = kopie(HALTUNG.sprechen);
        plus(h, "rSch", 0.35 * wipp(t, 2.2, 2), 0, -0.1); plus(h, "rEll", -0.3 * weich(t, 2.2, 2)); plus(h, "kopf", 0.12 * wipp(t, 1.4, 2));
        setzeHaltung(p.innen, h);
      };
    },
    pico(g, S) { // Der Mensch steht in der Mitte einer Treppe und kann selbst wählen, ob er hinauf- oder hinabsteigt
      const m = mat(STEIN);
      for (let i = 0; i < 9; i++) { const h = 0.18 * (i + 1); const s = box(1.3, h, 0.4, m); s.position.set(0, h / 2, 1.6 - i * 0.4); g.add(s); }
      const oben = kug(0.18, leuchten(0xffd27a, 1)); oben.position.set(0, 2.6, -2.2); g.add(oben);
      S.held.zusatz = { y: 0.62, ohneSockel: true, ry: Math.PI };
      return (t) => { oben.position.y = 2.6 + 0.2 * Math.sin(t * 1.3); oben.scale.setScalar(1 + 0.15 * Math.sin(t * 2.6)); };
    },
    sartre(g, S) { // Erst existieren, dann sich selbst entwerfen: die Figur wird beim Gehen Schritt für Schritt fester
      S.held.zusatz = { gehen: true };
      S.gips.transparent = true;
      g.userData.aufraeumen = () => { S.gips.transparent = false; S.gips.opacity = 1; S.gelenk.transparent = false; S.gelenk.opacity = 1; };
      const spuren = new THREE.Group(); g.add(spuren);
      for (let i = 0; i < 6; i++) { const s = box(0.09, 0.01, 0.2, mat(0x8a7a64)); s.position.set(i % 2 ? 0.1 : -0.1, 0.29, -1.1 + i * 0.22); spuren.add(s); }
      return (t) => { const k = (t * 0.2) % 1; S.gips.opacity = 0.25 + 0.75 * glatt(k); S.gelenk.transparent = true; S.gelenk.opacity = S.gips.opacity; spuren.children.forEach((s, i) => { s.visible = i / 6 < k; }); };
    },
    camus(g, S) { // Sisyphos: den Stein immer wieder hinaufrollen – und darin trotzdem glücklich sein
      const hang = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 4.2), mat(0xb9a88e)); hang.rotation.x = 0.28; hang.position.set(0, 0.62, -0.2); hang.receiveShadow = true; g.add(hang);
      const stein = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 1), mat(0x8c8476, { flatShading: true })); stein.castShadow = true; g.add(stein);
      S.held.zusatz = { y: 0, ry: Math.PI, x: 0, ohneSockel: true, hang: true, blick: 1.25 };
      return (t) => {
        const k = (t * 0.12) % 1, z = 1.6 - k * 2.6;
        const y = 0.62 - Math.tan(0.28) * (z + 0.2) + 0.05;
        S.heldWurzel.position.set(0, y - 0.02, z + 0.62); stein.position.set(0, y + 0.55, z - 0.05); stein.rotation.x = -t * 1.3;
      };
    },
    plessner(g, S) { // Exzentrische Positionalität: der Mensch steht in sich und sieht sich zugleich von außen
      const blick = nebenPuppe("stehen", glas(0x9fb7e6, 0.3), 1.08); blick.wurzel.position.set(1.15, 0.9, 0.65); blick.wurzel.rotation.y = -2.07; g.add(blick.wurzel);
      setzeHaltung(blick.innen, { ...HALTUNG.stehen, y: 0.97, kopf: [0.45, 0, 0], rumpf: [0.12, 0, 0] });
      const kurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(1.0, 2.35, 0.55), new THREE.Vector3(0.55, 2.4, 0.3), new THREE.Vector3(0.1, 1.95, 0.08));
      const strahl = new THREE.Mesh(new THREE.TubeGeometry(kurve, 20, 0.012, 6), leuchten(0x9fb7e6, 1)); g.add(strahl);
      return (t) => {
        blick.wurzel.position.y = 0.9 + 0.1 * Math.sin(t * 1.2);
        const h = { ...HALTUNG.stehen, y: 0.97, kopf: [0.45, 0, 0], rumpf: [0.12, 0, 0] };
        h.rSch = [-0.2, 0, -2.4]; h.rEll = [-0.3 + 0.5 * Math.sin(t * 5), 0, 0];
        setzeHaltung(blick.innen, h);
      };
    },
    bieri(g, S) { // Kompatibilismus: an der Weggabelung überlegen – Gründe bestimmen den Willen, und gerade das ist Freiheit
      const m = mat(0x7a5a3a);
      const pfosten = zyl(0.035, 0.035, 1.6, m); pfosten.position.set(0.75, 1.08, 0.75); g.add(pfosten);
      for (const [y, r] of [[1.7, 0.5], [1.45, -0.6]]) { const s = box(0.62, 0.15, 0.03, mat(0xe8dcc4)); s.position.set(0.75, y, 0.75); s.rotation.y = r; g.add(s); }
      const wegM = mat(0xcbbd9f);
      for (const r of [-0.55, 0.55]) { const w = box(0.45, 0.012, 2.6, wegM); w.position.set(Math.sin(r) * 1.4, 0.006, 1.2 + Math.cos(r) * 1.4); w.rotation.y = r; g.add(w); }
      return (t) => { S.held.kopf.rotation.y = 0.45 * Math.sin(t * 0.7); };
    },
    christlich(g, S) { // Ebenbild Gottes: Licht von oben, jeder Mensch hat unverlierbare Würde
      const kegel = new THREE.Mesh(new THREE.ConeGeometry(1.2, 5, 40, 1, true), glas(0xfff1c8, 0.16)); kegel.position.y = 2.6; g.add(kegel);
      const licht = new THREE.PointLight(0xfff1c8, 3, 6); licht.position.y = 4; g.add(licht);
      return (t) => { kegel.material.opacity = 0.13 + 0.04 * Math.sin(t * 1.2); };
    },
    buddhistisch(g, S) { // Unter dem Baum in Ruhe: das Selbst ist kein fester Kern, Leiden entsteht aus Anhaften
      const b = baum(3); b.position.set(0, 0.28, -1.3); g.add(b);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.012, 8, 64), leuchten(0xc08a2e, 0.8)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.45; g.add(ring);
      ring.material.transparent = true;
      return (t) => { const k = (t * 0.22) % 1, sk = 0.55 + 0.95 * k; ring.scale.set(sk, sk, sk); ring.material.opacity = 1 - k; };
    },
    transhumanismus(g, S) { // Technik ersetzt Körperteile: leuchtende Prothesen, ein Datenring um den Kopf
      const cyan = leuchten(0x3ad0e0, 0.9);
      const teile = [];
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.2, 6, 12), cyan); arm.position.y = -0.14; S.held.lEll.add(arm); teile.push([S.held.lEll, arm]);
      const bein = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.32, 6, 12), cyan); bein.position.y = -0.21; S.held.rKnie.add(bein); teile.push([S.held.rKnie, bein]);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.012, 8, 48), cyan); ring.rotation.x = Math.PI / 2; ring.position.y = 0.12; S.held.kopf.add(ring); teile.push([S.held.kopf, ring]);
      g.userData.aufraeumen = () => teile.forEach(([e, n]) => { e.remove(n); entsorge(n); });
      return (t) => { ring.rotation.z = t; cyan.emissiveIntensity = 0.7 + 0.4 * Math.sin(t * 3); };
    },
    rosa(g, S) { // Beschleunigung: die Figur geht auf einem Laufband, das immer schneller wird, um sie kreist eine Uhr
      const band = box(0.9, 0.12, 2.0, mat(0x3a3a3f)); band.position.y = 0.34; g.add(band);
      const uhr = new THREE.Group(); uhr.position.set(0, 2.5, -0.9); g.add(uhr);
      const blatt = zyl(0.45, 0.45, 0.05, mat(0xf4efe6), 40); blatt.rotation.x = Math.PI / 2; uhr.add(blatt);
      const rand = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.03, 8, 40), mat(TINTE)); uhr.add(rand);
      const zeiger = box(0.03, 0.38, 0.02, mat(TINTE)); zeiger.geometry.translate(0, 0.17, 0); zeiger.position.z = 0.04; uhr.add(zeiger);
      S.held.zusatz = { y: 0.12, gehen: true, tempo: true };
      return (t) => { zeiger.rotation.z = -t * (1 + (t % 8)); };
    },
    augustinus(g, S) { // Was ist Zeit? Vergangenheit als Erinnerung, Zukunft als Erwartung – erlebt nur in der Gegenwart
      const sand = new THREE.Group(); sand.position.set(1.0, 0.28, 0.5); sand.scale.setScalar(1.7); g.add(sand);
      const glasM = glas(0xcfe3f0, 0.35);
      for (const s of [1, -1]) { const k = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.45, 24, 1, true), glasM); k.position.y = 0.55 + s * 0.24; k.rotation.x = s > 0 ? Math.PI : 0; sand.add(k); }
      const oben = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.2, 24), mat(0xd9b46a)); oben.position.y = 0.72; oben.rotation.x = Math.PI; sand.add(oben);
      const unten = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.2, 24), mat(0xd9b46a)); unten.position.y = 0.4; sand.add(unten);
      return (t) => { const k = (t * 0.1) % 1; oben.scale.setScalar(1 - k * 0.9 + 0.05); unten.scale.setScalar(0.1 + k * 0.9); };
    }
  };


  /* ----- Landkarte: alle Menschenbilder als Symbole in einem Raum aus drei Achsen ----- */
  const karte = new THREE.Group(); karte.visible = false; scene.add(karte);
  const marken = new Map();
  const kartePick = [];
  let kartenDaten = [];
  const schilder = [];
  function leinwandSprite(b, h) {
    const c = document.createElement("canvas"); c.width = b; c.height = h;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    sp.userData.c = c; sp.userData.tex = tex;
    return sp;
  }
  function beschrifte(sp, text) {
    const c = sp.userData.c, x = c.getContext("2d");
    x.clearRect(0, 0, 512, 96);
    let px = 40; x.font = `600 ${px}px 'Instrument Sans', system-ui, sans-serif`;
    while (x.measureText(text).width > 452 && px > 24) { px -= 2; x.font = `600 ${px}px 'Instrument Sans', system-ui, sans-serif`; }   // Text passt immer ins Schild
    const w = Math.min(500, x.measureText(text).width + 40);
    x.fillStyle = "rgba(251,248,242,.94)"; x.strokeStyle = "#8a7d68"; x.lineWidth = 3;
    x.beginPath(); x.roundRect((512 - w) / 2, 12, w, 72, 36); x.fill(); x.stroke();
    x.fillStyle = "#23262e"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 256, 50);
    sp.userData.tex.needsUpdate = true;
    sp.scale.set(1.55, 0.29, 1);
  }
  // Symbolmarke: farbige Scheibe der Dimension mit Symbol + lesbarem Kurznamen-Etikett
  function zeichneMarke(sp, p, rolle) {
    const c = sp.userData.c, x = c.getContext("2d"), f = "#" + FARBE[p.dim].toString(16).padStart(6, "0");
    x.clearRect(0, 0, c.width, c.height);
    const cx = c.width / 2, cy = 56;
    if (rolle) {
      x.fillStyle = rolle === "A" ? "#23262e" : "#ffffff";
      x.beginPath(); x.arc(cx, cy, 50, 0, Math.PI * 2); x.fill();
      if (rolle === "B") { x.strokeStyle = "#23262e"; x.lineWidth = 4; x.stroke(); }
    }
    x.fillStyle = f; x.beginPath(); x.arc(cx, cy, rolle ? 43 : 45, 0, Math.PI * 2); x.fill();
    x.fillStyle = "rgba(255,255,255,.94)"; x.beginPath(); x.arc(cx, cy, rolle ? 35 : 37, 0, Math.PI * 2); x.fill();
    x.font = "42px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(p.symbol || "•", cx, cy + 3);
    const label = kurzName(p);
    x.font = "600 28px 'Instrument Sans', system-ui, sans-serif";
    let tw = x.measureText(label).width;
    if (tw > 240) { x.font = "600 23px 'Instrument Sans', system-ui, sans-serif"; tw = x.measureText(label).width; }
    const pw = Math.min(272, Math.max(96, tw + 28)), ph = 42, py = 114;
    x.fillStyle = rolle === "A" ? "#23262e" : "rgba(251,248,242,.96)";
    x.strokeStyle = rolle ? "#23262e" : f;
    x.lineWidth = rolle ? 4 : 3;
    x.beginPath(); x.roundRect(cx - pw / 2, py, pw, ph, ph / 2); x.fill(); x.stroke();
    x.fillStyle = rolle === "A" ? "#ffffff" : "#23262e";
    x.fillText(label, cx, py + ph / 2 + 1);
    sp.userData.tex.needsUpdate = true;
  }
  let achsInfo = {};
  function baueKarte(liste, info = {}) {
    kartenDaten = liste; achsInfo = info;
    for (let i = 0; i < 6; i++) { const sp = leinwandSprite(512, 96); sp.material.depthTest = false; sp.renderOrder = 10; karte.add(sp); schilder.push(sp); }
    const rahmenM = new THREE.LineBasicMaterial({ color: 0x8a7d68 });
    const w = 1.6;
    const kanten = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w * 2, w * 2, w * 2)), rahmenM);
    kanten.position.y = w + 0.1; karte.add(kanten);
    const achsM = new THREE.MeshStandardMaterial({ color: TINTE });
    for (const [rx, rz, len] of [[0, Math.PI / 2, w * 2.2], [0, 0, w * 2.2], [Math.PI / 2, 0, w * 2.2]]) {
      const a = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, len, 8), achsM); a.rotation.set(rx, 0, rz); a.position.y = w + 0.1; karte.add(a);
    }
    const platte = new THREE.Mesh(new THREE.BoxGeometry(w * 2, 0.06, w * 2), mat(STEIN)); platte.position.y = 0.07; platte.receiveShadow = true; karte.add(platte);
    for (const p of liste) {
      const grp = new THREE.Group();
      const sp = leinwandSprite(280, 176); sp.center.set(0.5, 0.68); sp.scale.set(0.78, 0.49, 1); sp.userData.id = p.id;
      zeichneMarke(sp, p, null);
      const schatten = new THREE.Mesh(new THREE.CircleGeometry(0.08, 20), new THREE.MeshBasicMaterial({ color: FARBE[p.dim], transparent: true, opacity: 0.5 }));
      schatten.rotation.x = -Math.PI / 2;
      const lot = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 6), new THREE.MeshBasicMaterial({ color: 0x8a7d68, transparent: true, opacity: 0.5 }));
      grp.add(sp, lot, schatten); grp.userData = { id: p.id, p, lot, sp, schatten, rolle: null };
      kartePick.push(sp);
      karte.add(grp); marken.set(p.id, grp);
    }
  }
  function ordneKarte(achsen, sofort) {
    const w = 1.6 / 2;
    const enden = [[[-2.05, 1.7, 0], [2.05, 1.7, 0]], [[0, -0.3, 0], [0, 3.62, 0]], [[0.55, 1.7, 2.1], [-0.55, 1.7, -2.1]]];
    achsen.forEach((a, i) => {
      const inf = achsInfo[a]; if (!inf) return;
      beschrifte(schilder[i * 2], inf[0]); schilder[i * 2].position.set(...enden[i][0]);
      beschrifte(schilder[i * 2 + 1], inf[1]); schilder[i * 2 + 1].position.set(...enden[i][1]);
    });
    // Gleiche Lage: Marken leicht auffächern, damit sie sich nicht verdecken
    const belegt = new Map();
    for (const p of kartenDaten) {
      const g = marken.get(p.id);
      const k = achsen.map((a) => p.achsen[a]).join(",");
      const n = belegt.get(k) || 0; belegt.set(k, n + 1);
      const ver = n ? [Math.cos(n * 2.1) * 0.22 * Math.ceil(n / 3), 0, Math.sin(n * 2.1) * 0.22 * Math.ceil(n / 3)] : [0, 0, 0];
      const ziel = new THREE.Vector3(p.achsen[achsen[0]] * w * 0.95 + ver[0], 0.1 + (p.achsen[achsen[1]] + 2) * w * 0.95 + 0.2, -p.achsen[achsen[2]] * w * 0.95 + ver[2]);
      g.userData.ziel = ziel;
      if (sofort) g.position.copy(ziel);
    }
  }

  /* ----- Zustand ----- */
  const A = baueStation(), B = baueStation();
  B.raum.visible = false;
  let modus = "figur", pausiert = reduziert.matches, vergleich = false;
  let zoom = 1, winkel = 0.35, hoehe = 0;
  let internKamera = false, sichtbar = true, hoverId = null;
  const kamZiel = new THREE.Vector3(0, 1.25, 0);
  let kamAbstand = 6.6;

  function kamPose(S = A) {
    const r = kamAbstand / zoom * (vergleich && modus === "figur" ? 1.12 : 1);
    const pol = THREE.MathUtils.clamp(1.22 - hoehe, controls.minPolarAngle, controls.maxPolarAngle);
    const z = modus === "figur" ? S.held.zusatz || {} : {};
    const w = winkel + (z.blick || 0);
    const ziel = kamZiel.clone(); ziel.y += (z.y || 0) * 0.55;
    const pos = new THREE.Vector3(Math.sin(w) * Math.sin(pol) * r, Math.cos(pol) * r, Math.cos(w) * Math.sin(pol) * r).add(ziel);
    return { pos, ziel };
  }
  function stelleKamera(S = A) {
    const { pos, ziel } = kamPose(S);
    internKamera = true;
    camera.position.copy(pos);
    controls.target.copy(ziel);
    camera.lookAt(ziel);
    controls.update();
    internKamera = false;
  }
  // Drehen mit Maus oder Finger ändert Blickwinkel und Neigung; der Regler zeigt den Winkel an
  controls.addEventListener("change", () => {
    if (internKamera) return;
    const z = (modus === "figur" ? A.held.zusatz : null) || {};
    const off = camera.position.clone().sub(controls.target);
    const r = off.length();
    if (r > 0.001) {
      winkel = Math.atan2(off.x, off.z) - (z.blick || 0);
      const pol = Math.acos(THREE.MathUtils.clamp(off.y / r, -1, 1));
      hoehe = 1.22 - pol;
      onWinkel?.(winkel);
    }
    anfordern();
  });
  controls.addEventListener("start", () => {
    controls._ziehe = true;
    hoverLeeren();
    anfordern();
  });
  controls.addEventListener("end", () => { controls._ziehe = false; anfordern(); });

  function zeigeIn(S, p) {
    if (S.req) { S.req.userData.aufraeumen?.(); S.raum.remove(S.req); entsorge(S.req); }
    const { held, gips, gelenk } = S;
    held.zusatz = null; S.tick = null;
    held.wurzel.rotation.z = 0; held.kopf.rotation.y = 0;
    gips.transparent = false; gips.opacity = 1; gelenk.transparent = false; gelenk.opacity = 1;
    S.req = new THREE.Group(); S.raum.add(S.req);
    if (p.haltung === "denker") { const h = zyl(0.2, 0.22, 0.42, mat(0x8a6a48), 24); h.position.set(0, 0.28 + 0.21, -0.08); S.req.add(h); }
    const f = REQ[p.id];
    S.tick = f ? f(S.req, S) || null : null;
    const z = held.zusatz || {};
    S.heldWurzel.position.set(0, 0.28 + (z.y || 0), 0);
    S.heldWurzel.rotation.y = 0;
    S.zielDrehung = z.ry || 0;
    S.sockel.visible = !z.ohneSockel;
    for (const d in S.felder) { S.felder[d].opacity = d === p.dim ? 0.95 : 0.22; S.felder[d].emissiveIntensity = d === p.dim ? 0.35 : 0; S.felder[d].visible = !z.ohneSockel; }
    // Jede Theorie beginnt im selben Ausgangspunkt: aufrecht, mittig, nach vorn
    S.von = HALTUNG.stehen;
    S.nach = HALTUNG[p.haltung] || HALTUNG.stehen;
    S.tH = reduziert.matches ? 1 : 0;
    S.bild = p;
  }

  function markiere() {
    for (const [id, g] of marken) {
      const rolle = A.bild?.id === id ? "A" : (vergleich && B.bild?.id === id ? "B" : null);
      if (rolle !== g.userData.rolle) { g.userData.rolle = rolle; zeichneMarke(g.userData.sp, g.userData.p, rolle); }
      g.userData.sp.scale.set(rolle ? 0.94 : 0.78, rolle ? 0.59 : 0.49, 1);
      g.userData.sp.renderOrder = rolle ? 4 : 1;
    }
  }

  function zeige(pA, pB = null) {
    if (pA && pA !== A.bild) zeigeIn(A, pA);
    vergleich = !!pB;
    if (pB && pB !== B.bild) zeigeIn(B, pB);
    if (!pB) B.bild = null;
    markiere();
    stelleKamera();
    groesse();
  }

  function setzeModus(m, achsen) {
    modus = m;
    karte.visible = m === "karte";
    hoverLeeren();
    if (m === "karte") { ordneKarte(achsen, reduziert.matches); kamZiel.set(0, 1.75, 0); kamAbstand = 8.8; hoehe = 0.14; }
    else { kamZiel.set(0, 1.25, 0); kamAbstand = 6.6; hoehe = 0; }
    stelleKamera();
    groesse();
  }

  /* ----- Antippen & Hover in der Landkarte ----- */
  const ray = new THREE.Raycaster(), maus = new THREE.Vector2();
  let unten = null;
  function trefferBei(e) {
    const r = renderer.domElement.getBoundingClientRect();
    maus.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(maus, camera);
    return ray.intersectObjects(kartePick, false)[0] || null;
  }
  function hoverLeeren() {
    if (!hoverId) return;
    hoverId = null;
    host.classList.remove("hat-treffer");
    if (etikettHover) etikettHover.hidden = true;
  }
  renderer.domElement.addEventListener("pointerdown", (e) => { unten = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener("pointerup", (e) => {
    if (!unten || modus !== "karte") return;
    if (Math.hypot(e.clientX - unten[0], e.clientY - unten[1]) > 6) return;
    const hit = trefferBei(e);
    if (hit) onPick?.(hit.object.userData.id);
  });
  renderer.domElement.addEventListener("pointermove", (e) => {
    if (modus !== "karte" || controls._ziehe || e.pointerType === "touch") return;
    const hit = trefferBei(e);
    const id = hit ? hit.object.userData.id : null;
    if (id === hoverId) return;
    if (!id) { hoverLeeren(); return; }
    hoverId = id;
    host.classList.add("hat-treffer");
    const p = marken.get(id)?.userData.p;
    if (etikettHover && p) {
      etikettHover.textContent = `${kurzName(p)} · ${titelName(p)}`;
      etikettHover.style.setProperty("--d", "#" + FARBE[p.dim].toString(16).padStart(6, "0"));
    }
    anfordern();
  });
  renderer.domElement.addEventListener("pointerleave", hoverLeeren);

  /* ----- Etiketten: Name über dem Kopf bzw. über der Marke ----- */
  const v = new THREE.Vector3();
  function etikettSetzen(el, S, vp) {
    if (!el) return;
    const zeigen = S.bild && (S === A || vergleich);
    el.hidden = !zeigen;
    if (!zeigen) return;
    if (modus === "figur") { S.held.kopfMesh.getWorldPosition(v); v.y += 0.42; }
    else { const g = marken.get(S.bild.id); g.getWorldPosition(v); v.y += 0.34; }
    v.project(camera);
    const halb = (el.offsetWidth || 120) / 2 + 8;
    const x = Math.min(vp.x + vp.w - halb, Math.max(vp.x + halb, vp.x + (v.x + 1) / 2 * vp.w));
    const y = Math.max((el.offsetHeight || 32) + 8, (1 - v.y) / 2 * vp.h);
    el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -100%)`;
  }
  function hoverEtikettSetzen(vp) {
    if (!etikettHover) return;
    const versteckt = modus !== "karte" || !hoverId || hoverId === A.bild?.id || (vergleich && hoverId === B.bild?.id);
    etikettHover.hidden = versteckt;
    if (versteckt) return;
    const g = marken.get(hoverId); if (!g) { etikettHover.hidden = true; return; }
    g.getWorldPosition(v); v.y += 0.32;
    v.project(camera);
    const halb = (etikettHover.offsetWidth || 140) / 2 + 8;
    const x = Math.min(vp.x + vp.w - halb, Math.max(vp.x + halb, vp.x + (v.x + 1) / 2 * vp.w));
    const y = Math.max((etikettHover.offsetHeight || 32) + 8, (1 - v.y) / 2 * vp.h);
    etikettHover.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -100%)`;
  }

  /* ----- Größe und Schleife ----- */
  let B_, H_;
  function groesse() {
    B_ = host.clientWidth; H_ = host.clientHeight;
    if (!B_ || !H_) return;
    renderer.setSize(B_, H_, false);
    anfordern();
  }
  function kameraFuer(b, h) {
    camera.aspect = b / h;
    camera.fov = b / h < 0.85 ? 42 : 32;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(groesse).observe(host);
  new IntersectionObserver(([e]) => {
    sichtbar = e.isIntersecting;
    if (sichtbar) anfordern();
  }, { threshold: 0.01 }).observe(host);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && sichtbar) anfordern(); });

  function bewege(S, dt) {
    if (!S.bild) return;
    if (S.tH < 1) S.tH = Math.min(1, S.tH + dt * 1.4);
    let h = mische(S.von, S.nach, glatt(S.tH));
    S.heldWurzel.rotation.y = (S.zielDrehung || 0) * glatt(S.tH);
    const z = S.held.zusatz || {};
    if (z.gehen && !pausiert && S.tH >= 1) {
      const tempo = z.tempo ? 4 + 2.5 * ((t % 8) / 8) : 4;
      const s = Math.sin(t * tempo);
      h = { ...h, lHue: [s * 0.45, 0, 0.03], rHue: [-s * 0.45, 0, -0.03], lKnie: [Math.max(0, -s) * 0.7, 0, 0], rKnie: [Math.max(0, s) * 0.7, 0, 0],
        lSch: [-s * 0.4, 0, 0.12], rSch: [s * 0.4, 0, -0.12], y: 0.97 + 0.02 * Math.abs(Math.cos(t * tempo)) };
    }
    if (z.schlagen && S.tH >= 1) {
      const s = pausiert ? 0.5 : (Math.sin(t * 4) + 1) / 2;
      h = { ...h, rumpf: [0.25, 0, 0], rSch: [-0.6 - 1.6 * s, 0, -0.15], rEll: [-0.5 - 0.4 * s, 0, 0], lSch: [-0.7, 0, 0.2], lEll: [-0.8, 0, 0] };
    }
    if (S.tH >= 1) {
      h = kopie(h);
      plus(h, "rumpf", 0.015 * wipp(t, 1.5)); // Atmen
      ANIM[S.bild.id]?.(h, t, S);
      if (h.pos) S.heldWurzel.position.set(...h.pos);
      if (h.ry !== undefined) S.heldWurzel.rotation.y = h.ry;
    }
    setzeHaltung(S.held, h);
    if (S.tick && S.tH >= 1) S.tick(t);
  }

  const uhr = new THREE.Clock();
  let t = 0, laeuft = false;
  function bild() {
    const dt = Math.min(uhr.getDelta(), 0.05);
    if (!pausiert) t += dt;
    bewege(A, dt);
    if (vergleich) bewege(B, dt);
    let karteBewegt = false;
    if (modus === "karte") {
      for (const g of marken.values()) {
        const ziel = g.userData.ziel; if (!ziel) continue;
        if (g.position.distanceToSquared(ziel) > 1e-6) {
          g.position.lerp(ziel, reduziert.matches ? 1 : 0.08);
          if (g.position.distanceToSquared(ziel) <= 1e-6) g.position.copy(ziel);
          else karteBewegt = true;
        }
        const hoch = Math.max(0.001, g.position.y - 0.1);
        g.userData.lot.scale.y = hoch; g.userData.lot.position.y = -hoch / 2;
        g.userData.schatten.position.y = -hoch + 0.01;
      }
    }
    const kamBewegt = controls.update();
    if (!B_) return false;
    if (modus === "karte") {
      A.raum.visible = B.raum.visible = false;
      kameraFuer(B_, H_);
      renderer.setScissorTest(false); renderer.setViewport(0, 0, B_, H_);
      renderer.render(scene, camera);
      etikettSetzen(etikett, A, { x: 0, w: B_, h: H_ });
      etikettSetzen(etikettB, B, { x: 0, w: B_, h: H_ });
      hoverEtikettSetzen({ x: 0, w: B_, h: H_ });
    } else if (vergleich) {
      renderer.setScissorTest(true);
      const halb = Math.floor(B_ / 2);
      const altPos = camera.position.clone();
      const altZiel = controls.target.clone();
      A.raum.visible = true; B.raum.visible = false;
      kameraFuer(halb, H_);
      renderer.setViewport(0, 0, halb, H_); renderer.setScissor(0, 0, halb, H_);
      renderer.render(scene, camera);
      etikettSetzen(etikett, A, { x: 0, w: halb, h: H_ });
      if (B.bild) {
        A.raum.visible = false; B.raum.visible = true;
        const poseB = kamPose(B);
        camera.position.copy(poseB.pos);
        camera.lookAt(poseB.ziel);
        kameraFuer(B_ - halb, H_);
        renderer.setViewport(halb, 0, B_ - halb, H_); renderer.setScissor(halb, 0, B_ - halb, H_);
        renderer.render(scene, camera);
        etikettSetzen(etikettB, B, { x: halb, w: B_ - halb, h: H_ });
      } else if (etikettB) {
        etikettB.hidden = true;
      }
      renderer.setScissorTest(false);
      camera.position.copy(altPos);
      camera.lookAt(altZiel);
      if (etikettHover) etikettHover.hidden = true;
    } else {
      A.raum.visible = true; B.raum.visible = false;
      kameraFuer(B_, H_);
      renderer.setViewport(0, 0, B_, H_);
      renderer.render(scene, camera);
      etikettSetzen(etikett, A, { x: 0, w: B_, h: H_ });
      if (etikettB) etikettB.hidden = true;
      if (etikettHover) etikettHover.hidden = true;
    }
    const uebergang = (A.bild && A.tH < 1) || (vergleich && B.bild && B.tH < 1);
    const animiert = !pausiert && modus === "figur";
    return sichtbar && !document.hidden && (animiert || uebergang || karteBewegt || kamBewegt || controls._ziehe);
  }
  function schleife() {
    if (bild()) requestAnimationFrame(schleife);
    else laeuft = false;
  }
  function anfordern() {
    if (!sichtbar || document.hidden) return;
    if (!laeuft) { laeuft = true; uhr.getDelta(); requestAnimationFrame(schleife); }
  }

  stelleKamera();
  groesse();

  return {
    baueKarte, zeige, setzeModus,
    ordne(achsen) { ordneKarte(achsen, reduziert.matches); anfordern(); },
    pause(p) { pausiert = p; anfordern(); },
    get pausiert() { return pausiert; },
    winkel(w) { winkel = w; stelleKamera(); anfordern(); },
    zoom(f) { zoom = Math.min(1.8, Math.max(0.7, zoom * f)); stelleKamera(); anfordern(); },
    zuruecksetzen() { winkel = 0.35; zoom = 1; hoehe = modus === "karte" ? 0.14 : 0; stelleKamera(); anfordern(); }
  };
}
