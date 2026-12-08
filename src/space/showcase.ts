import * as THREE from 'three';

export interface ShowcaseSceneDef {
  id: string;
  num: string;
  label: string;
  universeHash: string;
  subtitle: string;
}

export const SHOWCASE_SCENES: ShowcaseSceneDef[] = [
  { id: 'orbital', num: '01', label: 'Orbital Portfolio', universeHash: '#cabmitra', subtitle: '9 real builds orbiting in 3D space' },
  { id: 'lattice', num: '02', label: 'Skills Lattice', universeHash: '#motion-index', subtitle: 'TypeScript · GSAP · Three.js · Python · MERN' },
  { id: 'fleet', num: '03', label: 'CabMitra Fleet', universeHash: '#cabmitra', subtitle: 'Booking site, dispatch dashboard & driver app' },
  { id: 'cipher', num: '04', label: 'CipherGuard Grid', universeHash: '#cipherguard', subtitle: 'Passive IPsec VPN posture analyzer · SIH 2026' },
  { id: 'byte', num: '05', label: 'Byte Core', universeHash: '#byte', subtitle: 'Interactive SVG & pixel-art robot companion' },
];

export interface ShowcaseController {
  setScene: (index: number) => void;
  setAutoTour: (on: boolean) => void;
  destroy: () => void;
}

/**
 * Original Three.js live 3D preview stage for the home split-showcase.
 * Renders 5 distinct procedural 3D scenes in Nithin's dark space + vermilion palette.
 */
export function mountShowcase3D(opts: {
  canvas: HTMLCanvasElement;
  onSceneChange?: (scene: ShowcaseSceneDef, index: number) => void;
}): ShowcaseController {
  const { canvas, onSceneChange } = opts;
  const reduced = () =>
    document.documentElement.hasAttribute('data-reduced') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 16 / 10, 0.1, 120);
  camera.position.set(0, 1.4, 8.2);

  // Subtle starfield background
  const starCount = 420;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 38;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 24;
    starPos[i * 3 + 2] = -6 - Math.random() * 24;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xf1ebdf, size: 0.08, transparent: true, opacity: 0.65 });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Lights
  const amb = new THREE.AmbientLight(0xf1ebdf, 0.55);
  const key = new THREE.PointLight(0xf04e27, 42, 30);
  key.position.set(4, 4, 5);
  const rim = new THREE.PointLight(0xf4efe6, 18, 30);
  rim.position.set(-5, -2, 4);
  scene.add(amb, key, rim);

  // Build 5 scene groups
  const matInk = new THREE.MeshStandardMaterial({ color: 0x1d1a15, roughness: 0.45, metalness: 0.55 });
  const matPaper = new THREE.MeshStandardMaterial({ color: 0xf1ebdf, roughness: 0.35, metalness: 0.25 });
  const matAccent = new THREE.MeshStandardMaterial({
    color: 0xf04e27,
    emissive: 0xe8481f,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.4,
  });
  const matWire = new THREE.MeshBasicMaterial({ color: 0xf04e27, wireframe: true, transparent: true, opacity: 0.42 });
  const matWireSoft = new THREE.MeshBasicMaterial({ color: 0xf1ebdf, wireframe: true, transparent: true, opacity: 0.22 });

  const groups: THREE.Group[] = [];

  // 01 Orbital Portfolio
  {
    const g = new THREE.Group();
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 2), matAccent);
    const halo = new THREE.Mesh(new THREE.IcosahedronGeometry(1.42, 1), matWireSoft);
    g.add(core, halo);
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2 + i * 0.9, 0.018, 8, 72), i === 1 ? matAccent : matWireSoft);
      ring.rotation.x = Math.PI / 2 + (i - 1) * 0.28;
      ring.rotation.y = i * 0.4;
      g.add(ring);
      const planet = new THREE.Mesh(new THREE.SphereGeometry(0.24 + (i % 2) * 0.1, 16, 16), i === 0 ? matPaper : matInk);
      planet.position.set(Math.cos(i * 2.1) * (2.2 + i * 0.9), (i - 1) * 0.4, Math.sin(i * 2.1) * (2.2 + i * 0.9));
      planet.userData = { orbitR: 2.2 + i * 0.9, orbitSpd: 0.55 - i * 0.12, phase: i * 2.1, yOff: (i - 1) * 0.35 };
      g.add(planet);
    }
    groups.push(g);
  }

  // 02 Skills Lattice
  {
    const g = new THREE.Group();
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.5, 0.36, 96, 14), matWire);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.9, 0), matPaper);
    g.add(knot, inner);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const node = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), i % 3 === 0 ? matAccent : matPaper);
      node.position.set(Math.cos(a) * 2.9, Math.sin(a * 2) * 0.9, Math.sin(a) * 2.9);
      g.add(node);
    }
    groups.push(g);
  }

  // 03 CabMitra Fleet Routes
  {
    const g = new THREE.Group();
    const grid = new THREE.GridHelper(9, 14, 0xf04e27, 0x2a261f);
    grid.position.y = -1.2;
    g.add(grid);
    for (let i = 0; i < 6; i++) {
      const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.24, 0.9 + (i % 3) * 0.6, 6), i % 2 === 0 ? matAccent : matPaper);
      beacon.position.set(-2.6 + i * 1.05, -0.7 + (i % 3) * 0.3, Math.sin(i * 1.4) * 1.6);
      g.add(beacon);
    }
    const arc = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.03, 8, 64, Math.PI), matAccent);
    arc.position.y = -1.1;
    g.add(arc);
    groups.push(g);
  }

  // 04 CipherGuard Grid
  {
    const g = new THREE.Group();
    const shield1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.85, 0), matWire);
    const shield2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.25, 0), matWireSoft);
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), matAccent);
    g.add(shield1, shield2, core);
    groups.push(g);
  }

  // 05 Byte Core (3D robot head inspired by scripts/lib/byte.ts)
  {
    const g = new THREE.Group();
    const head = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.0, 1.6), matPaper);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.15, 0.2), matInk);
    visor.position.z = 0.78;
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.45, 0.08), matPaper);
    eyeL.position.set(-0.42, 0.06, 0.89);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.42;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 8), matPaper);
    stem.position.y = 1.35;
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 16), matAccent);
    orb.position.y = 1.8;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.9, 2.5, 2.1), matWireSoft);
    g.add(head, visor, eyeL, eyeR, stem, orb, frame);
    groups.push(g);
  }

  groups.forEach((g, idx) => {
    g.visible = idx === 0;
    scene.add(g);
  });

  let activeIdx = 0;
  let autoTour = true;
  let tourTimer = 0;
  let ptrX = 0;
  let ptrY = 0;
  let rafId = 0;
  let destroyed = false;
  let lastTs = performance.now();
  let t = 0;

  const setScene = (idx: number) => {
    activeIdx = ((idx % groups.length) + groups.length) % groups.length;
    groups.forEach((g, i) => {
      g.visible = i === activeIdx;
    });
    tourTimer = 0;
    onSceneChange?.(SHOWCASE_SCENES[activeIdx], activeIdx);
  };

  const resize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = Math.max(200, parent.clientWidth);
    const h = Math.max(180, parent.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    ptrX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ptrY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };

  const ro = new ResizeObserver(resize);
  if (canvas.parentElement) ro.observe(canvas.parentElement);
  canvas.addEventListener('pointermove', onMove, { passive: true });
  resize();
  onSceneChange?.(SHOWCASE_SCENES[0], 0);

  const loop = (ts: number) => {
    if (destroyed) return;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (!document.hidden && !document.documentElement.hasAttribute('data-paused')) {
      const spd = reduced() ? 0 : Number(getComputedStyle(document.documentElement).getPropertyValue('--speed')) || 1;
      t += dt * spd;
      if (autoTour && !reduced()) {
        tourTimer += dt;
        if (tourTimer > 5.5) setScene(activeIdx + 1);
      }

      stars.rotation.y = t * 0.03;
      const g = groups[activeIdx];
      g.rotation.y = t * 0.35 + ptrX * 0.45;
      g.rotation.x = Math.sin(t * 0.4) * 0.12 + ptrY * 0.25;

      if (activeIdx === 0) {
        g.children.forEach((ch) => {
          const ud = ch.userData as { orbitR?: number; orbitSpd?: number; phase?: number; yOff?: number };
          if (ud.orbitR) {
            const a = t * (ud.orbitSpd ?? 0.4) + (ud.phase ?? 0);
            ch.position.set(Math.cos(a) * ud.orbitR, ud.yOff ?? 0, Math.sin(a) * ud.orbitR);
          }
        });
      }
      renderer.render(scene, camera);
    }
    rafId = requestAnimationFrame(loop);
  };

  renderer.render(scene, camera);
  rafId = requestAnimationFrame(loop);

  return {
    setScene,
    setAutoTour: (on: boolean) => {
      autoTour = on;
      tourTimer = 0;
    },
    destroy: () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      renderer.dispose();
    },
  };
}
