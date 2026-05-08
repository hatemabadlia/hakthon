// FennecDesertEscape.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Plearn DZ — Fennec Desert Escape
// 3D Endless Runner + Quiz Engine (Three.js via CDN in HTML canvas overlay)
// Self-contained React component — drop into any React + Tailwind project
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useRef, useState, useCallback } from "react";

// ─── Quiz Database ────────────────────────────────────────────────────────────
const QUIZ_POOL = [
  // ── Physics (BAC Level) ──────────────────────────────────────────────────
  {
    id: "p1", cat: "⚛️ Physique", catColor: "#00b4d8",
    question: "Un mobile parcourt 240 km en 3h. Quelle est sa vitesse moyenne ?",
    formula: "v = d / t",
    choices: ["60 km/h", "80 km/h", "90 km/h", "120 km/h"],
    answer: 1,
    explanation: "v = 240 / 3 = 80 km/h. La formule de base de la cinématique.",
  },
  {
    id: "p2", cat: "⚛️ Physique", catColor: "#00b4d8",
    question: "Quelle est l'énergie cinétique d'un objet de 2 kg à 10 m/s ?",
    formula: "Ec = ½mv²",
    choices: ["20 J", "100 J", "200 J", "50 J"],
    answer: 1,
    explanation: "Ec = ½ × 2 × 10² = ½ × 200 = 100 J",
  },
  {
    id: "p3", cat: "⚛️ Physique", catColor: "#00b4d8",
    question: "Un ressort de constante k=200 N/m est comprimé de 0.05 m. Quelle est l'énergie stockée ?",
    formula: "Ep = ½kx²",
    choices: ["0.25 J", "0.5 J", "1 J", "2.5 J"],
    answer: 0,
    explanation: "Ep = ½ × 200 × (0.05)² = ½ × 200 × 0.0025 = 0.25 J",
  },
  {
    id: "p4", cat: "⚛️ Physique", catColor: "#00b4d8",
    question: "La période d'un pendule de longueur L=1m (g=10 m/s²) est :",
    formula: "T = 2π√(L/g)",
    choices: ["π/√10 s", "2π/√10 s", "2π s", "π s"],
    answer: 1,
    explanation: "T = 2π × √(1/10) = 2π/√10 ≈ 1.99 s",
  },
  // ── Mathematics (BAC Level) ──────────────────────────────────────────────
  {
    id: "m1", cat: "🔢 Mathématiques", catColor: "#f4a261",
    question: "Calculez la limite : lim(x→∞) (3x² + 2x) / (x² - 5)",
    formula: "lim f(x)/g(x)",
    choices: ["0", "3", "+∞", "−∞"],
    answer: 1,
    explanation: "Diviser par x² : (3 + 2/x) / (1 − 5/x²) → 3/1 = 3",
  },
  {
    id: "m2", cat: "🔢 Mathématiques", catColor: "#f4a261",
    question: "La dérivée de f(x) = x³ ln(x) est :",
    formula: "(uv)' = u'v + uv'",
    choices: ["3x² + x²", "3x²ln(x) + x²", "3x²ln(x)", "x² + 3ln(x)"],
    answer: 1,
    explanation: "f'(x) = 3x²·ln(x) + x³·(1/x) = 3x²ln(x) + x²",
  },
  {
    id: "m3", cat: "🔢 Mathématiques", catColor: "#f4a261",
    question: "Résolvez : 2sin²(x) − sin(x) − 1 = 0 sur [0, 2π]. Solutions ?",
    formula: "Équation trigonométrique",
    choices: ["π/2 et 7π/6", "π/2, 7π/6 et 11π/6", "π/6 et π", "π/2 uniquement"],
    answer: 1,
    explanation: "sin(x)=1 → x=π/2 ; sin(x)=−½ → x=7π/6 ou 11π/6",
  },
  {
    id: "m4", cat: "🔢 Mathématiques", catColor: "#f4a261",
    question: "∫₀¹ (2x + 3) dx = ?",
    formula: "∫aˣ dx",
    choices: ["3", "4", "5", "6"],
    answer: 1,
    explanation: "[x² + 3x]₀¹ = (1 + 3) − 0 = 4",
  },
  // ── Algerian History (BAC Level) ─────────────────────────────────────────
  {
    id: "h1", cat: "🇩🇿 Histoire Algérienne", catColor: "#06d6a0",
    question: "Le 1er novembre 1954, combien d'attaques simultanées ont marqué le début de la Révolution ?",
    formula: null,
    choices: ["50 attaques", "70 attaques", "100 attaques", "130 attaques"],
    answer: 1,
    explanation: "La Toussaint Rouge : 70 opérations simultanées déclenchées par le FLN à travers l'Algérie.",
  },
  {
    id: "h2", cat: "🇩🇿 Histoire Algérienne", catColor: "#06d6a0",
    question: "Combien d'années a duré la colonisation française de l'Algérie ?",
    formula: "1830 → 1962",
    choices: ["112 ans", "122 ans", "132 ans", "142 ans"],
    answer: 2,
    explanation: "La France occupa l'Algérie de 1830 à 1962 : 132 ans d'occupation.",
  },
  {
    id: "h3", cat: "🇩🇿 Histoire Algérienne", catColor: "#06d6a0",
    question: "Le Congrès de la Soummam (Août 1956) a créé :",
    formula: null,
    choices: ["Le GPRA uniquement", "Le CCE et le CNRA", "Le FLN uniquement", "L'ALN uniquement"],
    answer: 1,
    explanation: "Le Congrès de la Soummam créa le Comité de Coordination et d'Exécution (CCE) et le Conseil National de la Révolution Algérienne (CNRA).",
  },
  {
    id: "h4", cat: "🇩🇿 Histoire Algérienne", catColor: "#06d6a0",
    question: "Les Accords d'Évian furent signés le :",
    formula: null,
    choices: ["18 mars 1961", "18 mars 1962", "5 juillet 1962", "1 novembre 1962"],
    answer: 1,
    explanation: "Les Accords d'Évian furent signés le 18 mars 1962, mettant fin à la guerre d'indépendance.",
  },
  {
    id: "h5", cat: "🇩🇿 Histoire Algérienne", catColor: "#06d6a0",
    question: "Larbi Ben M'hidi a dit : 'Lancez la révolution comme une bombe et ramassez-la comme...'",
    formula: null,
    choices: ["...une étoile", "...une fleur", "...une victoire", "...un drapeau"],
    answer: 1,
    explanation: "'Lancez la révolution comme une bombe et ramassez-la comme une fleur.' — Larbi Ben M'hidi",
  },
  {
    id: "h6", cat: "🇩🇿 Histoire Algérienne", catColor: "#06d6a0",
    question: "Combien de martyrs l'Algérie a-t-elle perdus durant la guerre d'indépendance ?",
    formula: null,
    choices: ["500,000", "1 million", "1.5 million", "2 millions"],
    answer: 2,
    explanation: "L'Algérie a perdu 1,5 million de martyrs — un sacrifice immense pour la liberté.",
  },
];

// ─── Three.js Game Engine (injected as inline script) ─────────────────────────
const GAME_SCRIPT = `
(function() {
'use strict';

// ── Constants ─────────────────────────────────────────────────────────────────
const LANE_WIDTH    = 2.5;
const LANES         = [-LANE_WIDTH, 0, LANE_WIDTH];
const CHECKPOINT_M  = 200;
const INITIAL_SPEED = 20;
const SPEED_INC     = 6;
const GRAVITY       = -22;
const JUMP_FORCE    = 9;
const GROUND_Y      = 0;
const FENNEC_Y      = 0.55;

// ── State ─────────────────────────────────────────────────────────────────────
let scene, camera, renderer, clock;
let fennec, fennecGroup;
let obstacles = [], collectibles = [];
let sandTiles  = [];
let distance   = 0;
let lastCheckpoint = 0;
let speed      = INITIAL_SPEED;
let difficulty = 1;
let score      = 0;
let lane       = 1; // 0=left,1=center,2=right
let targetLaneX= 0;
let velocityY  = 0;
let isJumping  = false;
let running    = false;
let dead       = false;
let paused     = false;
let frameId;
let obstacleTimer = 0;
let nukeParticles = [];
let tailWag = 0;
let legSwing= 0;

// Sand tile pool
const TILE_LENGTH = 30;
const TILE_COUNT  = 8;

// ── Init ──────────────────────────────────────────────────────────────────────
function init() {
  const cv = document.getElementById('game-canvas');
  if (!cv || !window.THREE) return;
  const W = cv.clientWidth, H = cv.clientHeight;

  // Scene
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x903010, 0.015);

  // Renderer
  renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0x802008);  // Dark burnt orange background

  // Camera
  camera = new THREE.PerspectiveCamera(65, W / H, 0.1, 300);
  camera.position.set(0, 4.5, 9);
  camera.lookAt(0, 1, 0);

  clock = new THREE.Clock();

  // Resize
  window.addEventListener('resize', onResize);

  buildLighting();
  buildSkyDome();
  buildGround();
  buildSandTiles();
  buildFennec();
  buildDistantDunes();
  buildPalmTrees();
  buildRockyFormations();

  window.__gameStart = startGame;
  window.__gameRestart = restartGame;
  window.__fenLane = setLane;
  window.__fenJump = jump;
  window.__fenPause = (v) => { paused = v; };

  document.getElementById('game-canvas').focus();
}

function onResize() {
  const cv = document.getElementById('game-canvas');
  if (!cv || !renderer || !camera) return;
  const W = cv.clientWidth, H = cv.clientHeight;
  renderer.setSize(W, H);
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
}

// ── Lighting ──────────────────────────────────────────────────────────────────
function buildLighting() {
  // Warm ambient — mimics sky light bouncing off sand
  scene.add(new THREE.AmbientLight(0xffd580, 1.05));
  // Harsh midday Saharan sun
  const sun = new THREE.DirectionalLight(0xffe8a0, 1.8);
  sun.position.set(25, 55, 15);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left  = -45;
  sun.shadow.camera.right =  45;
  sun.shadow.camera.top   =  45;
  sun.shadow.camera.bottom= -45;
  sun.shadow.bias = -0.001;
  scene.add(sun);
  // Orange ground bounce — sand reflects warm light upward
  scene.add(new THREE.HemisphereLight(0xffb347, 0xe07820, 0.65));
  // Subtle warm fill from behind camera
  const fill = new THREE.DirectionalLight(0xff9944, 0.35);
  fill.position.set(-10, 8, 20);
  scene.add(fill);
}

// ── Sky dome ──────────────────────────────────────────────────────────────────
function buildSkyDome() {
  const geo = new THREE.SphereGeometry(220, 32, 16);
  const c = document.createElement('canvas');
  c.width = 4; c.height = 1024;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 1024);
  g.addColorStop(0,    '#0d4a9e'); // deep cobalt zenith
  g.addColorStop(0.18, '#1e6dcc'); // rich Saharan blue
  g.addColorStop(0.42, '#5aa0e8'); // mid sky
  g.addColorStop(0.62, '#fe8700'); // horizon haze — warm yellow
  g.addColorStop(0.78, '#e8721a'); // low horizon orange
  g.addColorStop(0.90, '#cc4a10'); // deep sunset band
  g.addColorStop(1,    '#ff9705'); // ground line
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 1024);

  // Heat shimmer band near horizon
  const haze = ctx.createLinearGradient(0, 580, 0, 720);
  haze.addColorStop(0,   'rgba(255,220,120,0)');
  haze.addColorStop(0.5, 'rgba(255,200,80,0.18)');
  haze.addColorStop(1,   'rgba(255,220,120,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 580, 4, 140);

  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide });
  scene.add(new THREE.Mesh(geo, mat));

  // Blazing sun disc with corona
  const sunGeo = new THREE.CircleGeometry(7, 32);
  const sunMat = new THREE.MeshBasicMaterial({ color: 0xfffde0 });
  const sunDisc = new THREE.Mesh(sunGeo, sunMat);
  sunDisc.position.set(55, 85, -160);
  scene.add(sunDisc);

  // Inner corona glow ring
  const corona = new THREE.Mesh(
    new THREE.RingGeometry(7, 14, 32),
    new THREE.MeshBasicMaterial({ color: 0xffe080, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
  );
  corona.position.set(55, 85, -159);
  scene.add(corona);

  // Outer soft glow
  const glow = new THREE.Mesh(
    new THREE.RingGeometry(14, 30, 32),
    new THREE.MeshBasicMaterial({ color: 0xffaa30, transparent: true, opacity: 0.12, side: THREE.DoubleSide })
  );
  glow.position.set(55, 85, -158);
  scene.add(glow);

  // Heat-haze shimmer plane near horizon
  const hazeGeo = new THREE.PlaneGeometry(400, 12);
  const hazeMat = new THREE.MeshBasicMaterial({
    color: 0xffcc66, transparent: true, opacity: 0.07, side: THREE.DoubleSide
  });
  const hazePlane = new THREE.Mesh(hazeGeo, hazeMat);
  hazePlane.position.set(0, 1.5, -120);
  hazePlane.rotation.y = 0.1;
  scene.add(hazePlane);
}

// ── Ground (static base) ──────────────────────────────────────────────────────
function buildGround() {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const ctx = c.getContext('2d');

  // Base Saharan sand color — warm golden orange
  ctx.fillStyle = '#c8852a';
  ctx.fillRect(0, 0, 1024, 1024);

  // Multi-layer sand color variation (Algerian Sahara palette)
  const sandColors = [
    'rgba(220,140,40,0.35)',   // ← golden
    'rgba(200,110,30,0.3)',    // ← burnt orange
    'rgba(240,170,60,0.25)',   // ← bright yellow-gold
    'rgba(180,90,20,0.2)',     // ← dark orange shadow
    'rgba(230,160,55,0.25)',   // ← warm amber
    'rgba(210,130,35,0.3)',    // ← mid orange
    'rgba(250,190,70,0.2)',    // ← light gold
];
  for (let i = 0; i < 8000; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024;
    const r = 0.8 + Math.random() * 4;
    ctx.fillStyle = sandColors[Math.floor(Math.random() * sandColors.length)];
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wind ripple lines (diagonal dune ripples)
  ctx.strokeStyle = 'rgba(180,100,20,0.12)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 40; i++) {
    const y = (i / 40) * 1024;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.015) * 6);
    }
    ctx.stroke();
  }

  // Coarser sand grain patches
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024;
    const w = 8 + Math.random() * 24, h = 2 + Math.random() * 5;
    const angle = (Math.random() - 0.5) * 0.4;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = \`rgba(\${160 + Math.floor(Math.random()*60)},\${90+Math.floor(Math.random()*40)},\${20+Math.floor(Math.random()*20)},0.2)\`;
    ctx.fillRect(-w/2, -h/2, w, h);
    ctx.restore();
  }

  // Subtle lane guides — barely visible footpath
  ctx.strokeStyle = 'rgba(150,85,15,0.18)';
  ctx.lineWidth = 5;
  ctx.setLineDash([28, 18]);
  [341, 683].forEach(x => {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 80);
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(32, 2400),
    new THREE.MeshLambertMaterial({ map: tex })
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = -0.01;
  plane.receiveShadow = true;
  scene.add(plane);
}

// ── Scrolling sand tiles ──────────────────────────────────────────────────────
function buildSandTile(z) {
  // Alternate between slightly different sand shades for visual richness
const shades = [0xc47828, 0xd48a30, 0xba6e22, 0xcc8030, 0xb87025, 0xd09035];
  const color = shades[Math.floor(Math.abs(z / TILE_LENGTH)) % shades.length];
  const mat = new THREE.MeshLambertMaterial({ color });
  const g = new THREE.Mesh(new THREE.PlaneGeometry(32, TILE_LENGTH), mat);
  g.rotation.x = -Math.PI / 2;
  g.position.set(0, -0.005, z);
  g.receiveShadow = true;
  scene.add(g);
  return g;
}

function buildSandTiles() {
  for (let i = 0; i < TILE_COUNT; i++) {
    sandTiles.push(buildSandTile(-i * TILE_LENGTH));
  }
}

// ── Distant dunes ─────────────────────────────────────────────────────────────
function buildDistantDunes() {
  // Algerian Sahara dune palette: warm orange to deep amber shadows
  const dunePalette = [
    new THREE.MeshLambertMaterial({ color: 0xd4862a }), // mid gold
    new THREE.MeshLambertMaterial({ color: 0xe09830 }), // bright warm
    new THREE.MeshLambertMaterial({ color: 0xb86020 }), // deep amber shadow
    new THREE.MeshLambertMaterial({ color: 0xc87828 }), // saturated orange
    new THREE.MeshLambertMaterial({ color: 0xf0aa40 }), // light crest
  ];

  // Background dune range — massive star dunes (ergs)
  const bigDunes = [
    [-28, 8,  -90], [-15, 6.5,-110], [-35, 10, -130], [-22, 7, -80],
    [ 28, 9,  -95], [ 18, 6,  -115], [ 38, 11, -125], [ 24, 8, -85],
    [  0, 5,  -105],[ -8, 7.5,-95],  [  8, 6,  -120],
  ];
  bigDunes.forEach(([x, h, z]) => {
    const w = 9 + Math.random() * 8;
    // Main dune body — asymmetric (windward gentle slope, leeward steep)
    const duneBody = new THREE.Mesh(
      new THREE.ConeGeometry(w, h, 14),
      dunePalette[Math.floor(Math.random() * dunePalette.length)]
    );
    duneBody.position.set(x, h / 2 - 0.1, z);
    scene.add(duneBody);
    // Shadow side — darker wedge
    const shadow = new THREE.Mesh(
      new THREE.ConeGeometry(w * 0.6, h * 0.9, 10),
      new THREE.MeshLambertMaterial({ color: 0x8a4410 })
    );
    shadow.position.set(x + w * 0.3, h * 0.45 - 0.1, z + w * 0.2);
    shadow.rotation.z = 0.15;
    scene.add(shadow);
    // Crest highlight
    const crest = new THREE.Mesh(
      new THREE.ConeGeometry(w * 0.15, h * 0.18, 8),
      new THREE.MeshLambertMaterial({ color: 0xf4c060 })
    );
    crest.position.set(x, h - 0.2, z - w * 0.1);
    scene.add(crest);
  });

  // Mid-distance smaller dunes (barchans)
  const smallDunes = [
    [-12, 2.5, -45], [-20, 1.8, -55], [-8, 3.2, -60],
    [ 14, 2.2, -48], [ 22, 1.5, -52], [10, 3.0, -62],
    [-16, 1.4, -38], [ 18, 2.0, -40], [5, 1.8, -50],
  ];
  smallDunes.forEach(([x, h, z]) => {
    const w = 3 + Math.random() * 4;
    const barchan = new THREE.Mesh(
      new THREE.ConeGeometry(w, h, 10),
      dunePalette[Math.floor(Math.random() * 3)]
    );
    barchan.position.set(x, h / 2, z);
    scene.add(barchan);
  });

  // Flat sand ripple sheets between dunes (add interest to mid-ground)
  for (let i = 0; i < 6; i++) {
    const ripple = new THREE.Mesh(
      new THREE.PlaneGeometry(12 + Math.random() * 8, 8 + Math.random() * 4),
      new THREE.MeshLambertMaterial({ color: 0xd49040 })
    );
    ripple.rotation.x = -Math.PI / 2;
    ripple.position.set(
      (Math.random() - 0.5) * 30,
      0.05,
      -35 - Math.random() * 30
    );
    scene.add(ripple);
  }
}

// ── Desert Palm Trees ─────────────────────────────────────────────────────────
function buildPalmTree(x, z, height, lean) {
  const group = new THREE.Group();

  // Trunk — slightly tapered cylinder, leans toward prevailing wind
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x7a4a1a });
  const segments = 7;
  for (let i = 0; i < segments; i++) {
    const t = i / segments;
    const r = 0.12 - t * 0.04;
    const seg = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r + 0.02, height / segments, 7),
      trunkMat
    );
    // Curved trunk via slight offset per segment
    seg.position.set(
      Math.sin(t * lean) * height * 0.12,
      (i + 0.5) * (height / segments),
      Math.cos(t * 0.5) * height * 0.04
    );
    seg.rotation.z = lean * 0.08;
    group.add(seg);

    // Trunk ring scar texture
    if (i < segments - 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r + 0.01, 0.025, 5, 10),
        new THREE.MeshLambertMaterial({ color: 0x5a3410 })
      );
      ring.position.set(
        Math.sin(t * lean) * height * 0.12,
        (i + 1) * (height / segments),
        0
      );
      ring.rotation.x = Math.PI / 2;
      group.add(ring);
    }
  }

  // Crown position
  const topX = Math.sin(lean * 0.8) * height * 0.12;
  const topY = height;

  // Palm fronds (8–10 large leaves)
  const frondCount = 8 + Math.floor(Math.random() * 3);
  const frondMat = new THREE.MeshLambertMaterial({
    color: 0x2d6e1a, side: THREE.DoubleSide
  });
  const frondMat2 = new THREE.MeshLambertMaterial({
    color: 0x3a8824, side: THREE.DoubleSide
  });

  for (let f = 0; f < frondCount; f++) {
    const angle = (f / frondCount) * Math.PI * 2;
    const droop = 0.45 + Math.random() * 0.3;
    const frondLen = 1.8 + Math.random() * 0.8;

    // Frond as several elongated boxes arranged in arc
    const frondGroup = new THREE.Group();
    frondGroup.position.set(topX, topY, 0);
    frondGroup.rotation.y = angle;
    frondGroup.rotation.z = -droop;

    const sections = 5;
    for (let s = 0; s < sections; s++) {
      const st = s / sections;
      const leaf = new THREE.Mesh(
        new THREE.BoxGeometry(0.06 + (1 - st) * 0.08, 0.02, frondLen / sections),
        s % 2 === 0 ? frondMat : frondMat2
      );
      leaf.position.set(0, st * frondLen * 0.6, st * frondLen * 0.85);
      leaf.rotation.x = -st * droop * 0.4;
      frondGroup.add(leaf);
    }
    group.add(frondGroup);
  }

  // Dates cluster (orange-yellow bunches)
  const dateMat = new THREE.MeshLambertMaterial({ color: 0xe8880a, emissive: 0xaa5500, emissiveIntensity: 0.2 });
  for (let d = 0; d < 3; d++) {
    const clusterAngle = (d / 3) * Math.PI * 2;
    const cluster = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 7, 5),
      dateMat
    );
    cluster.position.set(
      topX + Math.cos(clusterAngle) * 0.22,
      topY - 0.25,
      Math.sin(clusterAngle) * 0.22
    );
    cluster.scale.set(1, 1.4, 1);
    group.add(cluster);
  }

  group.position.set(x, 0, z);
  scene.add(group);
}

function buildPalmTrees() {
  // Line both sides of the run path — oasis style
  const PALM_CONFIGS = [
    // Left side palms
    { x:-7,  z:-18,  h:4.5,  lean:0.4  },
    { x:-8,  z:-40,  h:5.2,  lean:0.3  },
    { x:-7.5,z:-62,  h:4.0,  lean:0.5  },
    { x:-9,  z:-84,  h:5.8,  lean:0.25 },
    { x:-7,  z:-106, h:4.3,  lean:0.45 },
    { x:-8.5,z:-128, h:5.0,  lean:0.35 },
    // Right side palms
    { x:7,   z:-22,  h:4.8,  lean:-0.4 },
    { x:8.5, z:-44,  h:5.5,  lean:-0.3 },
    { x:7,   z:-66,  h:4.1,  lean:-0.5 },
    { x:9,   z:-88,  h:5.6,  lean:-0.28},
    { x:7.5, z:-110, h:4.4,  lean:-0.4 },
    { x:8,   z:-132, h:5.2,  lean:-0.32},
    // Occasional cluster off to sides
    { x:-14, z:-30,  h:3.8,  lean:0.2  },
    { x:-13, z:-32,  h:3.2,  lean:0.3  },
    { x:14,  z:-50,  h:3.5,  lean:-0.22},
    { x:13,  z:-52,  h:4.0,  lean:-0.18},
    { x:-14, z:-90,  h:4.2,  lean:0.25 },
    { x:14,  z:-95,  h:3.9,  lean:-0.3 },
  ];

  PALM_CONFIGS.forEach(p => buildPalmTree(p.x, p.z, p.h, p.lean));
}

// ── Rocky formations (Hoggar-style) ───────────────────────────────────────────
function buildRockyFormations() {
  const rockMat1 = new THREE.MeshLambertMaterial({ color: 0x8a5a2a }); // dark sandstone
  const rockMat2 = new THREE.MeshLambertMaterial({ color: 0xa06830 }); // mid sandstone
  const rockMat3 = new THREE.MeshLambertMaterial({ color: 0x6a4020 }); // deep shadow rock

  const rocks = [
    { x:-22, z:-35, scale:[2.5,3.5,2], mat:rockMat1 },
    { x:-24, z:-33, scale:[1.8,2.2,2.2], mat:rockMat3 },
    { x: 22, z:-55, scale:[3.0,4.0,2.5], mat:rockMat2 },
    { x: 25, z:-53, scale:[1.5,2.8,1.8], mat:rockMat1 },
    { x:-23, z:-75, scale:[2.2,5.0,2.0], mat:rockMat2 },
    { x:-20, z:-78, scale:[1.8,3.2,1.5], mat:rockMat3 },
    { x: 22, z:-100,scale:[2.8,4.5,2.2], mat:rockMat1 },
    // Scattered small rocks near path edges
    { x:-11, z:-15, scale:[0.6,0.5,0.7], mat:rockMat2 },
    { x: 11, z:-28, scale:[0.8,0.6,0.6], mat:rockMat1 },
    { x:-10, z:-55, scale:[0.5,0.7,0.5], mat:rockMat3 },
    { x: 10, z:-72, scale:[0.7,0.5,0.8], mat:rockMat2 },
    { x:-11, z:-90, scale:[0.6,0.8,0.5], mat:rockMat1 },
  ];

  rocks.forEach(r => {
    // Use irregular box for sandstone rock look
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mesh = new THREE.Mesh(geo, r.mat);
    mesh.scale.set(...r.scale);
    mesh.position.set(r.x, r.scale[1] / 2, r.z);
    mesh.rotation.y = Math.random() * Math.PI;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    // Add smaller cap on tall rocks (Hoggar needle style)
    if (r.scale[1] > 3) {
      const cap = new THREE.Mesh(
        new THREE.ConeGeometry(r.scale[0] * 0.3, r.scale[1] * 0.35, 6),
        r.mat
      );
      cap.position.set(r.x, r.scale[1] + r.scale[1] * 0.15, r.z);
      cap.rotation.y = Math.random() * Math.PI;
      scene.add(cap);
    }
  });
}

// ── Fennec ────────────────────────────────────────────────────────────────────
function buildFennec() {
  fennecGroup = new THREE.Group();

  const skin = 0xd46020;
  const dark = 0xa04010;
  const inner= 0xffe8d0;

  // Body
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 12, 10),
    new THREE.MeshLambertMaterial({ color: skin })
  );
  body.scale.set(1, 0.78, 1.15);
  body.position.y = 0.38;
  body.castShadow = true;
  fennecGroup.add(body);

  // Head
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 12, 10),
    new THREE.MeshLambertMaterial({ color: skin })
  );
  head.position.set(0, 0.78, 0.28);
  head.castShadow = true;
  fennecGroup.add(head);

  // Snout
  const snout = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 6),
    new THREE.MeshLambertMaterial({ color: inner })
  );
  snout.scale.set(1.1, 0.7, 1);
  snout.position.set(0, 0.72, 0.5);
  fennecGroup.add(snout);

  // Nose
  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 8, 6),
    new THREE.MeshLambertMaterial({ color: 0x222222 })
  );
  nose.position.set(0, 0.74, 0.62);
  fennecGroup.add(nose);

  // Eyes
  [-0.11, 0.11].forEach(x => {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 8, 6),
      new THREE.MeshLambertMaterial({ color: 0x1a0a00 })
    );
    eye.position.set(x, 0.85, 0.46);
    const shine = new THREE.Mesh(
      new THREE.SphereGeometry(0.018, 6, 5),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    shine.position.set(x + 0.02, 0.87, 0.51);
    fennecGroup.add(eye);
    fennecGroup.add(shine);
  });

  // Big fennec ears
  [-0.22, 0.22].forEach((x, i) => {
    const ear = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.42, 8),
      new THREE.MeshLambertMaterial({ color: skin })
    );
    ear.rotation.z = x < 0 ? -0.2 : 0.2;
    ear.position.set(x, 1.14, 0.22);
    fennecGroup.add(ear);
    const innerEar = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.28, 8),
      new THREE.MeshLambertMaterial({ color: 0xff9aaa })
    );
    innerEar.rotation.z = ear.rotation.z;
    innerEar.position.set(x * 0.85, 1.12, 0.24);
    fennecGroup.add(innerEar);
  });

  // Legs (4)
  const legMat = new THREE.MeshLambertMaterial({ color: dark });
  const legGeo = new THREE.CylinderGeometry(0.07, 0.06, 0.32, 6);
  window.__fenLegs = [];
  [
    [-0.22, 0,  0.24], [0.22, 0, 0.24],
    [-0.22, 0, -0.2],  [0.22, 0, -0.2]
  ].forEach(([x, , z]) => {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(x, 0.1, z);
    fennecGroup.add(leg);
    window.__fenLegs.push(leg);
  });

  // Tail
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.4, -0.4);
  const tail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.09, 0.48, 8),
    new THREE.MeshLambertMaterial({ color: 0xffeebb })
  );
  tail.rotation.x = 0.8;
  tail.position.set(0, 0.22, -0.22);
  tailPivot.add(tail);
  fennecGroup.add(tailPivot);
  window.__fenTail = tailPivot;

  // Scarf (Algeria colors)
  const scarfGeo = new THREE.TorusGeometry(0.22, 0.055, 6, 16);
  const scarfGreen = new THREE.Mesh(scarfGeo, new THREE.MeshLambertMaterial({ color: 0x006633 }));
  scarfGreen.position.set(0, 0.68, 0.26);
  scarfGreen.rotation.x = 0.4;
  scarfGreen.scale.set(1, 0.45, 1);
  fennecGroup.add(scarfGreen);

  fennecGroup.position.set(0, FENNEC_Y, 2);
  scene.add(fennecGroup);
  fennec = fennecGroup;
}

// ── Obstacle factory ──────────────────────────────────────────────────────────
function spawnObstacle() {
  const laneIdx = Math.floor(Math.random() * 3);
  const x = LANES[laneIdx];
  const group = new THREE.Group();

  // Nuke body
  const bodyMat = new THREE.MeshLambertMaterial({ color: 0x445566 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.35, 1.1, 12), bodyMat);
  body.position.y = 0.55;
  group.add(body);

  // Nose cone
  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.28, 0.45, 12),
    new THREE.MeshLambertMaterial({ color: 0xff3322 })
  );
  nose.position.y = 1.32;
  group.add(nose);

  // Fins
  const finMat = new THREE.MeshLambertMaterial({ color: 0x334455 });
  [0, 90, 180, 270].forEach(deg => {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.35, 0.3),
      finMat
    );
    fin.position.set(
      Math.cos(deg * Math.PI / 180) * 0.32,
      0.2,
      Math.sin(deg * Math.PI / 180) * 0.32
    );
    fin.rotation.y = deg * Math.PI / 180;
    group.add(fin);
  });

  // Warning stripes
  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.31, 0.14, 12),
    new THREE.MeshLambertMaterial({ color: 0xffcc00 })
  );
  stripe.position.y = 0.7;
  group.add(stripe);

  // Glow light
  const gl = new THREE.PointLight(0xff4400, 1.2, 4);
  gl.position.set(0, 0.8, 0);
  group.add(gl);

  group.position.set(x, 0, -80 - Math.random() * 40);
  group.castShadow = true;
  scene.add(group);
  obstacles.push({ mesh: group, laneIdx, scored: false });
}

// ── Collectible coins ─────────────────────────────────────────────────────────
function spawnCollectible() {
  const laneIdx = Math.floor(Math.random() * 3);
  const coin = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.07, 8, 16),
    new THREE.MeshLambertMaterial({ color: 0xffd700, emissive: 0xffaa00, emissiveIntensity: 0.6 })
  );
  coin.position.set(LANES[laneIdx], 0.9, -75 - Math.random() * 20);
  coin.rotation.x = Math.PI / 2;
  scene.add(coin);
  collectibles.push({ mesh: coin, laneIdx });
}

// ── Nuclear explosion particles ───────────────────────────────────────────────
function triggerNukeExplosion(pos) {
  for (let i = 0; i < 80; i++) {
    const size = 0.15 + Math.random() * 0.45;
    const col  = [0xff4400, 0xff8800, 0xffcc00, 0xffffff, 0xff2200][Math.floor(Math.random() * 5)];
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(size, 6, 5),
      new THREE.MeshBasicMaterial({ color: col })
    );
    p.position.copy(pos);
    const spd = 4 + Math.random() * 12;
    const ang = Math.random() * Math.PI * 2;
    const elev = (Math.random() - 0.3) * Math.PI;
    p.__vel = new THREE.Vector3(
      Math.cos(ang) * Math.cos(elev) * spd,
      Math.sin(elev) * spd + 3,
      Math.sin(ang) * Math.cos(elev) * spd
    );
    p.__life = 1.5 + Math.random();
    p.__age  = 0;
    scene.add(p);
    nukeParticles.push(p);
  }
  // Shockwave ring
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.1, 0.08, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0xff8800, transparent: true, opacity: 0.9 })
  );
  ring.position.copy(pos);
  ring.position.y = 0.5;
  ring.__isRing = true;
  ring.__life   = 0.8;
  ring.__age    = 0;
  scene.add(ring);
  nukeParticles.push(ring);
}

// ── Controls ──────────────────────────────────────────────────────────────────
function setLane(dir) {
  if (!running || paused || dead) return;
  lane = Math.max(0, Math.min(2, lane + dir));
  targetLaneX = LANES[lane];
}
function jump() {
  if (!running || paused || dead || isJumping) return;
  velocityY = JUMP_FORCE;
  isJumping = true;
}

function startGame() {
  running = true;
  dead    = false;
  distance = 0;
  lastCheckpoint = 0;
  speed   = INITIAL_SPEED;
  difficulty = 1;
  score   = 0;
  lane    = 1;
  targetLaneX = 0;
  velocityY = 0;
  isJumping = false;
  obstacleTimer = 0;
  obstacles.forEach(o => scene.remove(o.mesh));
  collectibles.forEach(c => scene.remove(c.mesh));
  nukeParticles.forEach(p => scene.remove(p));
  obstacles = [];
  collectibles = [];
  nukeParticles = [];
  fennecGroup.position.set(0, FENNEC_Y, 2);
  if (frameId) cancelAnimationFrame(frameId);
  animate();
}

function restartGame() {
  startGame();
}

// ── Collision detection ───────────────────────────────────────────────────────
function checkCollisions() {
  const fx = fennecGroup.position.x;
  const fz = fennecGroup.position.z;
  const fy = fennecGroup.position.y;

  for (let i = obstacles.length - 1; i >= 0; i--) {
    const o = obstacles[i];
    const ox = o.mesh.position.x;
    const oz = o.mesh.position.z;

    const dx = Math.abs(fx - ox);
    const dz = Math.abs(fz - oz);

    if (dx < 0.9 && dz < 2.0 && fy < 1.5) {
      // HIT!
      triggerNukeExplosion(o.mesh.position.clone());
      scene.remove(o.mesh);
      obstacles.splice(i, 1);
      return true; // collision!
    }

    // Clean up far obstacles
    if (o.mesh.position.z > 15) {
      if (!o.scored) { score += 10; o.scored = true; }
      scene.remove(o.mesh);
      obstacles.splice(i, 1);
    }
  }

  // Collectibles
  for (let i = collectibles.length - 1; i >= 0; i--) {
    const c = collectibles[i];
    const dx = Math.abs(fx - c.mesh.position.x);
    const dz = Math.abs(fz - c.mesh.position.z);
    if (dx < 1.0 && dz < 1.5) {
      scene.remove(c.mesh);
      collectibles.splice(i, 1);
      score += 25;
      window.__onCoin && window.__onCoin(score);
    } else if (c.mesh.position.z > 15) {
      scene.remove(c.mesh);
      collectibles.splice(i, 1);
    }
  }

  return false;
}

// ── Animate ───────────────────────────────────────────────────────────────────
function animate() {
  frameId = requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  if (!running || paused) { renderer.render(scene, camera); return; }

  // Speed progression
  speed = INITIAL_SPEED + (difficulty - 1) * SPEED_INC + distance * 0.002;

  // Distance
  distance += speed * dt;
  score    += speed * dt * 0.05;

  // Send state to React
  if (window.__onFrame) window.__onFrame({
    distance: Math.floor(distance),
    speed: speed.toFixed(1),
    score: Math.floor(score),
    lane,
  });

  // Checkpoint
  const cp = Math.floor(distance / CHECKPOINT_M);
  if (cp > lastCheckpoint && !dead) {
    lastCheckpoint = cp;
    paused = true;
    running = false;
    window.__onCheckpoint && window.__onCheckpoint(cp, difficulty);
    renderer.render(scene, camera);
    return;
  }

  // Scroll sand tiles
  sandTiles.forEach(t => {
    t.position.z += speed * dt;
    if (t.position.z > TILE_LENGTH * 2) {
      t.position.z -= TILE_COUNT * TILE_LENGTH;
    }
  });

  // Obstacle spawning
  obstacleTimer -= dt;
  const spawnInterval = Math.max(0.85, 2.2 - difficulty * 0.2);
  if (obstacleTimer <= 0) {
    obstacleTimer = spawnInterval + Math.random() * 0.5;
    spawnObstacle();
    if (Math.random() < 0.4) spawnCollectible();
  }

  // Move obstacles & collectibles
  obstacles.forEach(o => {
    o.mesh.position.z += speed * dt;
  });
  collectibles.forEach(c => {
    c.mesh.position.z += speed * dt;
    c.mesh.rotation.z += dt * 2.5;
  });

  // Fennec lane movement (smooth)
  fennecGroup.position.x += (targetLaneX - fennecGroup.position.x) * 12 * dt;

  // Gravity & jump
  if (isJumping || fennecGroup.position.y > FENNEC_Y) {
    velocityY += GRAVITY * dt;
    fennecGroup.position.y += velocityY * dt;
    if (fennecGroup.position.y <= FENNEC_Y) {
      fennecGroup.position.y = FENNEC_Y;
      velocityY = 0;
      isJumping = false;
    }
  }

  // Fennec animations
  legSwing += dt * (speed * 0.9);
  tailWag  += dt * 3;
  if (window.__fenLegs) {
    window.__fenLegs[0].rotation.x =  Math.sin(legSwing) * 0.55;
    window.__fenLegs[1].rotation.x = -Math.sin(legSwing) * 0.55;
    window.__fenLegs[2].rotation.x = -Math.sin(legSwing) * 0.55;
    window.__fenLegs[3].rotation.x =  Math.sin(legSwing) * 0.55;
  }
  if (window.__fenTail) {
    window.__fenTail.rotation.x = Math.sin(tailWag) * 0.35;
  }
  // Body bob
  fennecGroup.rotation.z = Math.sin(legSwing * 0.5) * 0.04;

  // Camera follow
  camera.position.x += (fennecGroup.position.x * 0.3 - camera.position.x) * 6 * dt;
  const targetCamY = 4.5 + (isJumping ? fennecGroup.position.y * 0.3 : 0);
  camera.position.y += (targetCamY - camera.position.y) * 6 * dt;

  // Nuke particles
  for (let i = nukeParticles.length - 1; i >= 0; i--) {
    const p = nukeParticles[i];
    p.__age += dt;
    const t = p.__age / p.__life;
    if (t >= 1) { scene.remove(p); nukeParticles.splice(i, 1); continue; }
    if (p.__isRing) {
      p.scale.set(1 + t * 12, 1 + t * 12, 1);
      p.material.opacity = 1 - t;
    } else {
      p.position.addScaledVector(p.__vel, dt);
      p.__vel.y += GRAVITY * 0.3 * dt;
      p.material.opacity = 1 - t;
      p.material.transparent = true;
    }
  }

  // Collision
  if (!dead) {
    const hit = checkCollisions();
    if (hit) {
      dead = true;
      running = false;
      setTimeout(() => {
        window.__onDead && window.__onDead(Math.floor(score), Math.floor(distance));
      }, 1200);
    }
  }

  renderer.render(scene, camera);
}

// ── Keyboard controls ─────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft'  || e.key === 'a' || e.key === 'A') setLane(-1);
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') setLane(1);
  if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
    e.preventDefault();
    jump();
  }
});

// ── Touch controls ────────────────────────────────────────────────────────────
let touchStartX = 0;
let touchStartY = 0;
document.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });
document.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx > 30) setLane(1);
    else if (dx < -30) setLane(-1);
  } else {
    if (dy < -30) jump();
  }
}, { passive: true });

// ── Boot ──────────────────────────────────────────────────────────────────────
init();
})();
`;

// ─── Quiz Component ───────────────────────────────────────────────────────────
function QuizModal({ checkpoint, difficulty, onCorrect, onWrong }) {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef(null);

  // Pick a random question
  const [q] = useState(() => {
    const pool = [...QUIZ_POOL];
    return pool[Math.floor(Math.random() * pool.length)];
  });

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          if (!revealed) {
            setRevealed(true);
            setSelected(-1); // timeout = wrong
            setTimeout(onWrong, 2000);
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleSelect = useCallback((i) => {
    if (revealed) return;
    clearInterval(timerRef.current);
    setSelected(i);
    setRevealed(true);
    if (i === q.answer) {
      setTimeout(() => onCorrect(difficulty + 1), 2200);
    } else {
      setTimeout(onWrong, 2200);
    }
  }, [revealed, q.answer, difficulty, onCorrect, onWrong]);

  const timePct = (timeLeft / 30) * 100;
  const isCorrect = selected === q.answer;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.88)", backdropFilter: "blur(6px)" }}>

      {/* Alert scanlines */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,60,0,0.04) 2px, rgba(255,60,0,0.04) 4px)",
        }} />

      <div className="relative w-full max-w-2xl">
        {/* Checkpoint banner */}
        <div className="text-center mb-4">
          <motion_div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "linear-gradient(90deg, #d21034, #ff4400, #d21034)",
              padding: "8px 28px",
              borderRadius: 40,
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              color: "white",
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 8,
              boxShadow: "0 0 30px rgba(210,16,52,0.6)",
            }}>
            ⚠ CHECKPOINT {checkpoint} — ZONE NUCLÉAIRE ⚠
          </motion_div>
        </div>

        {/* Card */}
        <div style={{
          background: "linear-gradient(145deg, #0a0a0f, #0f1520)",
          border: "2px solid #d21034",
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 0 60px rgba(210,16,52,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}>
          {/* Header */}
          <div style={{
            background: "linear-gradient(90deg, #d21034, #ff2200)",
            padding: "14px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>☢️</span>
              <div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.7)", letterSpacing: 2, textTransform: "uppercase" }}>
                  Difficulté Niveau {difficulty}
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700, color: "white" }}>
                  {q.cat}
                </div>
              </div>
            </div>
            {/* Timer */}
            <div style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 28,
                fontWeight: 700,
                color: timeLeft <= 10 ? "#ff4444" : "white",
                lineHeight: 1,
              }}>
                {String(timeLeft).padStart(2, "0")}
              </div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", fontFamily: "monospace", letterSpacing: 1 }}>
                SECONDES
              </div>
            </div>
          </div>

          {/* Timer bar */}
          <div style={{ height: 4, background: "rgba(255,255,255,0.1)" }}>
            <div style={{
              height: "100%",
              width: `${timePct}%`,
              background: timePct > 50 ? "#06d6a0" : timePct > 25 ? "#f4a261" : "#ff3333",
              transition: "width 1s linear, background 0.5s",
            }} />
          </div>

          <div style={{ padding: "22px 24px 26px" }}>
            {/* Question */}
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12,
              padding: "18px 20px",
              marginBottom: 18,
            }}>
              <p style={{
                fontFamily: "'Crimson Pro', 'Georgia', serif",
                fontSize: 19,
                color: "#f0e8d0",
                lineHeight: 1.6,
                margin: 0,
              }}>
                {q.question}
              </p>
              {q.formula && (
                <div style={{
                  marginTop: 10,
                  padding: "8px 14px",
                  background: "rgba(0,180,216,0.12)",
                  border: "1px solid rgba(0,180,216,0.25)",
                  borderRadius: 8,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 13,
                  color: "#7de8ff",
                  display: "inline-block",
                }}>
                  📐 {q.formula}
                </div>
              )}
            </div>

            {/* Choices */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {q.choices.map((choice, i) => {
                let bg = "rgba(255,255,255,0.05)";
                let border = "1px solid rgba(255,255,255,0.1)";
                let color = "#d0ccc0";
                if (revealed) {
                  if (i === q.answer) {
                    bg = "rgba(6,214,160,0.18)";
                    border = "2px solid #06d6a0";
                    color = "#06d6a0";
                  } else if (i === selected && i !== q.answer) {
                    bg = "rgba(210,16,52,0.18)";
                    border = "2px solid #d21034";
                    color = "#ff6666";
                  }
                } else if (selected === i) {
                  bg = "rgba(244,162,97,0.2)";
                  border = "2px solid #f4a261";
                  color = "#f4a261";
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={revealed}
                    style={{
                      background: bg,
                      border,
                      borderRadius: 10,
                      padding: "14px 16px",
                      cursor: revealed ? "default" : "pointer",
                      transition: "all 0.2s",
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <span style={{
                      width: 26, height: 26,
                      borderRadius: 6,
                      background: "rgba(255,255,255,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "monospace",
                      fontSize: 11,
                      color: "rgba(255,255,255,0.5)",
                      flexShrink: 0,
                    }}>
                      {["A","B","C","D"][i]}
                    </span>
                    <span style={{
                      fontFamily: "'Crimson Pro', Georgia, serif",
                      fontSize: 15,
                      color,
                      lineHeight: 1.4,
                    }}>
                      {choice}
                    </span>
                    {revealed && i === q.answer && (
                      <span style={{ marginLeft: "auto", fontSize: 16 }}>✅</span>
                    )}
                    {revealed && i === selected && i !== q.answer && (
                      <span style={{ marginLeft: "auto", fontSize: 16 }}>❌</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {revealed && (
              <div style={{
                marginTop: 14,
                padding: "12px 16px",
                background: isCorrect ? "rgba(6,214,160,0.1)" : "rgba(210,16,52,0.1)",
                border: `1px solid ${isCorrect ? "#06d6a0" : "#d21034"}40`,
                borderRadius: 10,
                fontFamily: "'Crimson Pro', Georgia, serif",
                fontSize: 14,
                color: isCorrect ? "#06d6a0" : "#ff9999",
                lineHeight: 1.5,
              }}>
                {isCorrect ? "🎯 " : "📖 "}{q.explanation}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HUD Component ────────────────────────────────────────────────────────────
function HUD({ distance, speed, score, difficulty, lives }) {
  const nextCP = Math.ceil(distance / 500) * 500;
  const progress = ((distance % 500) / 500) * 100;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", fontFamily: "'Space Mono', monospace" }}>
      {/* Top bar */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        padding: "10px 16px",
        background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, transparent 100%)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
      }}>
        {/* Score */}
        <div>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.45)", letterSpacing: 2, marginBottom: 2 }}>SCORE</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#ffd700", lineHeight: 1 }}>
            {String(Math.floor(score)).padStart(6, "0")}
          </div>
        </div>

        {/* Checkpoint progress */}
        <div style={{ flex: 1, maxWidth: 260 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.45)", letterSpacing: 2 }}>
              CHECKPOINT DANS {nextCP - distance}m
            </span>
            <span style={{ fontSize: 9, color: "#d21034", letterSpacing: 1 }}>☢️ NV.{difficulty}</span>
          </div>
          <div style={{ height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${progress}%`,
              background: "linear-gradient(90deg, #006633, #ffd700, #d21034)",
              borderRadius: 3,
              transition: "width 0.3s",
            }} />
          </div>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", marginTop: 3, textAlign: "center" }}>
            {Math.floor(distance)}m parcourus
          </div>
        </div>

        {/* Speed */}
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.45)", letterSpacing: 2, marginBottom: 2 }}>VITESSE</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#ff9944", lineHeight: 1 }}>
            {parseFloat(speed).toFixed(0)} <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>m/s</span>
          </div>
        </div>
      </div>

      {/* Algeria flag accent (bottom left) */}
      <div style={{
        position: "absolute",
        bottom: 16,
        left: 14,
        display: "flex",
        alignItems: "center",
        gap: 6,
        background: "rgba(0,0,0,0.5)",
        borderRadius: 8,
        padding: "5px 10px",
      }}>
        <span style={{ fontSize: 16 }}>🇩🇿</span>
        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", letterSpacing: 1 }}>FENNEC ESCAPE</span>
      </div>

      {/* Controls hint */}
      <div style={{
        position: "absolute",
        bottom: 16,
        right: 14,
        fontSize: 9,
        color: "rgba(255,255,255,0.3)",
        letterSpacing: 1,
        textAlign: "right",
        lineHeight: 1.8,
      }}>
        ← → Changer de voie<br />
        ↑ / ESPACE Sauter
      </div>
    </div>
  );
}

// ─── Start Screen ─────────────────────────────────────────────────────────────
function StartScreen({ onStart }) {
  return (
    <div style={{
      position: "absolute",
      inset: 0,
      background: "linear-gradient(160deg, #0a0508 0%, #1a0a00 40%, #0a1520 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Space Mono', monospace",
      padding: 24,
    }}>
      {/* Animated title */}
      <div style={{ marginBottom: 8, fontSize: 12, color: "#006633", letterSpacing: 4, textTransform: "uppercase" }}>
        🇩🇿 Plearn DZ Presents
      </div>

      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(28px, 7vw, 56px)",
          fontWeight: 900,
          lineHeight: 1.1,
          background: "linear-gradient(135deg, #f4a261, #ffd700, #ff6622)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: 6,
        }}>
          Fennec Desert
        </div>
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(28px, 7vw, 56px)",
          fontWeight: 900,
          lineHeight: 1.1,
          background: "linear-gradient(135deg, #d21034, #ff4400)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          Escape ☢️
        </div>
      </div>

      <div style={{
        display: "flex",
        gap: 16,
        flexWrap: "wrap",
        justifyContent: "center",
        marginBottom: 32,
      }}>
        {[
          { icon: "🦊", label: "Fennec Runner 3D" },
          { icon: "☢️", label: "Bombes nucléaires" },
          { icon: "🎯", label: "Quiz BAC Level" },
          { icon: "🏆", label: "Score illimité" },
        ].map(f => (
          <div key={f.label} style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12,
            padding: "12px 18px",
            textAlign: "center",
            minWidth: 110,
          }}>
            <div style={{ fontSize: 22, marginBottom: 5 }}>{f.icon}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.55)", letterSpacing: 1 }}>{f.label}</div>
          </div>
        ))}
      </div>

      <div style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 14,
        padding: "14px 22px",
        marginBottom: 28,
        fontSize: 11,
        color: "rgba(255,255,255,0.4)",
        lineHeight: 2,
        textAlign: "center",
        letterSpacing: 1,
      }}>
        ← → Changer de voie &nbsp;·&nbsp; ↑ / ESPACE Sauter &nbsp;·&nbsp; Swipe sur mobile
      </div>

      <button
        onClick={onStart}
        style={{
          background: "linear-gradient(135deg, #006633, #009944)",
          border: "none",
          borderRadius: 14,
          padding: "16px 48px",
          fontFamily: "'Space Mono', monospace",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: "white",
          cursor: "pointer",
          boxShadow: "0 8px 28px rgba(0,102,51,0.5)",
        }}
      >
        🦊 COMMENCER →
      </button>

      <div style={{
        marginTop: 16,
        fontSize: 9,
        color: "rgba(255,255,255,0.2)",
        letterSpacing: 2,
        textTransform: "uppercase",
      }}>
        Questions: Physique · Maths · Histoire Algérienne — Niveau BAC
      </div>
    </div>
  );
}

// ─── Game Over Screen ─────────────────────────────────────────────────────────
function GameOverScreen({ score, distance, wrongAnswer, onRestart }) {
  return (
    <div style={{
      position: "absolute",
      inset: 0,
      background: "rgba(5,0,0,0.95)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Space Mono', monospace",
      padding: 24,
    }}>
      {/* Explosion visual */}
      <div style={{ fontSize: 72, marginBottom: 8, filter: "drop-shadow(0 0 30px #ff4400)" }}>
        ☢️
      </div>

      <div style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: "clamp(22px, 5vw, 40px)",
        fontWeight: 900,
        color: "#d21034",
        textAlign: "center",
        lineHeight: 1.2,
        marginBottom: 8,
        textShadow: "0 0 40px rgba(210,16,52,0.8)",
      }}>
        GAME OVER
      </div>
      <div style={{
        fontSize: 12,
        color: "rgba(255,160,100,0.8)",
        letterSpacing: 2,
        textAlign: "center",
        marginBottom: 32,
      }}>
        LE DÉSERT EST PERDU
      </div>

      <div style={{
        display: "flex",
        gap: 20,
        marginBottom: 32,
        flexWrap: "wrap",
        justifyContent: "center",
      }}>
        {[
          { label: "Score final", value: String(Math.floor(score)).padStart(6,"0"), color: "#ffd700" },
          { label: "Distance",    value: `${Math.floor(distance)}m`,                 color: "#f4a261" },
        ].map(s => (
          <div key={s.label} style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 14,
            padding: "18px 28px",
            textAlign: "center",
            minWidth: 130,
          }}>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: 2, marginBottom: 6 }}>
              {s.label.toUpperCase()}
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <button
        onClick={onRestart}
        style={{
          background: "linear-gradient(135deg, #d21034, #ff2200)",
          border: "none",
          borderRadius: 14,
          padding: "14px 42px",
          fontFamily: "'Space Mono', monospace",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: "white",
          cursor: "pointer",
          boxShadow: "0 6px 22px rgba(210,16,52,0.5)",
          marginBottom: 12,
        }}
      >
        ↺ RÉESSAYER
      </button>
      <div style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", letterSpacing: 1 }}>
        Étudie mieux et reviens ! 📚
      </div>
    </div>
  );
}

// ─── Victory Flash (checkpoint passed) ───────────────────────────────────────
function VictoryBanner({ checkpoint }) {
  return (
    <div style={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%,-50%)",
      textAlign: "center",
      pointerEvents: "none",
      zIndex: 60,
      animation: "fadeOut 2s forwards",
    }}>
      <style>{`@keyframes fadeOut { 0%{opacity:1;transform:translate(-50%,-50%) scale(1)} 80%{opacity:1} 100%{opacity:0;transform:translate(-50%,-60%) scale(1.1)} }`}</style>
      <div style={{ fontSize: 48, marginBottom: 6 }}>🎉</div>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 16,
        fontWeight: 700,
        color: "#06d6a0",
        letterSpacing: 3,
        textShadow: "0 0 20px rgba(6,214,160,0.8)",
      }}>
        BONNE RÉPONSE !
      </div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 4, fontFamily: "monospace" }}>
        Checkpoint {checkpoint} passé ✓
      </div>
    </div>
  );
}

// ─── Main Game Component ──────────────────────────────────────────────────────
export default function FennecDesertEscape() {
  const canvasRef  = useRef(null);
  const scriptRef  = useRef(false);

  // Game state
  const [screen, setScreen] = useState("start"); // start | playing | quiz | gameover | victory
  const [hud, setHud]       = useState({ distance: 0, speed: "0.0", score: 0, difficulty: 1 });
  const [quizData, setQuizData] = useState(null);
  const [gameResult, setGameResult] = useState(null);
  const [showVictory, setShowVictory] = useState(false);
  const [victoryCP, setVictoryCP]     = useState(0);
  const [wrongAnswer, setWrongAnswer] = useState(false);

  // Inject Three.js + game script
  useEffect(() => {
    if (scriptRef.current) return;
    scriptRef.current = true;

    // Load Three.js if not present
    const loadThree = new Promise(resolve => {
      if (window.THREE) { resolve(); return; }
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
      s.onload = resolve;
      document.head.appendChild(s);
    });

    loadThree.then(() => {
      const s = document.createElement("script");
      s.textContent = GAME_SCRIPT;
      document.head.appendChild(s);
    });

    // Google Fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Space+Mono:wght@400;700&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&display=swap";
    document.head.appendChild(link);
  }, []);

  // Wire game callbacks
  useEffect(() => {
    window.__onFrame = (state) => {
      setHud(prev => ({ ...prev, ...state }));
    };
    window.__onCheckpoint = (cp, diff) => {
      setHud(prev => ({ ...prev, difficulty: diff }));
      setQuizData({ checkpoint: cp, difficulty: diff });
      setScreen("quiz");
    };
    window.__onDead = (score, distance) => {
      setGameResult({ score, distance });
      setScreen("gameover");
    };
    window.__onCoin = (score) => {
      setHud(prev => ({ ...prev, score }));
    };
    return () => {
      window.__onFrame = null;
      window.__onCheckpoint = null;
      window.__onDead = null;
      window.__onCoin = null;
    };
  }, []);

  const handleStart = useCallback(() => {
    setScreen("playing");
    setHud({ distance: 0, speed: "0.0", score: 0, difficulty: 1 });
    setTimeout(() => {
      window.__gameStart && window.__gameStart();
    }, 100);
  }, []);

  const handleRestart = useCallback(() => {
    setScreen("playing");
    setGameResult(null);
    setWrongAnswer(false);
    setHud({ distance: 0, speed: "0.0", score: 0, difficulty: 1 });
    setTimeout(() => {
      window.__gameRestart && window.__gameRestart();
    }, 100);
  }, []);

  const handleCorrect = useCallback((newDiff) => {
    setScreen("playing");
    setShowVictory(true);
    setVictoryCP(quizData?.checkpoint || 0);
    setQuizData(null);
    setHud(prev => ({ ...prev, difficulty: newDiff }));
    setTimeout(() => setShowVictory(false), 2500);
    // Resume game with increased difficulty
    window.__fenPause && window.__fenPause(false);
    window.__gameStart && window.__gameStart();
    // Increase difficulty
    if (window.__setDifficulty) window.__setDifficulty(newDiff);
  }, [quizData]);

  const handleWrong = useCallback(() => {
    setWrongAnswer(true);
    setScreen("gameover");
    setGameResult(prev => ({
      score: Math.floor(hud.score),
      distance: Math.floor(hud.distance),
    }));
    setQuizData(null);
  }, [hud]);

  return (
    <div style={{
      position: "relative",
      width: "100%",
      height: "calc(100vh - 80px)",
      minHeight: 480,
      background: "#0a0500",
      borderRadius: 16,
      overflow: "hidden",
      fontFamily: "'Space Mono', monospace",
    }}>
      {/* Three.js Canvas */}
      <canvas
        id="game-canvas"
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          outline: "none",
        }}
        tabIndex={0}
      />

      {/* HUD — always on top of canvas */}
      {screen === "playing" && (
        <HUD
          distance={hud.distance}
          speed={hud.speed}
          score={hud.score}
          difficulty={hud.difficulty}
        />
      )}

      {/* Victory flash */}
      {showVictory && <VictoryBanner checkpoint={victoryCP} />}

      {/* ── Screens ── */}
      {screen === "start" && <StartScreen onStart={handleStart} />}

      {screen === "quiz" && quizData && (
        <QuizModal
          checkpoint={quizData.checkpoint}
          difficulty={quizData.difficulty}
          onCorrect={handleCorrect}
          onWrong={handleWrong}
        />
      )}

      {screen === "gameover" && gameResult && (
        <GameOverScreen
          score={gameResult.score}
          distance={gameResult.distance}
          wrongAnswer={wrongAnswer}
          onRestart={handleRestart}
        />
      )}

      {/* Mobile lane buttons */}
      {screen === "playing" && (
        <div style={{
          position: "absolute",
          bottom: 50,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 10,
          pointerEvents: "all",
        }}>
          {[
            { label: "◀", action: () => window.__fenLane && window.__fenLane(-1) },
            { label: "▲ JUMP",  action: () => window.__fenJump && window.__fenJump() },
            { label: "▶", action: () => window.__fenLane && window.__fenLane(1) },
          ].map(b => (
            <button
              key={b.label}
              onTouchStart={e => { e.preventDefault(); b.action(); }}
              onClick={b.action}
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: 10,
                padding: "10px 18px",
                color: "rgba(255,255,255,0.8)",
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
                backdropFilter: "blur(6px)",
                userSelect: "none",
                touchAction: "manipulation",
              }}
            >
              {b.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}