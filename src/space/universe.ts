import * as THREE from 'three';
import { PROJECTS, type PlanetKind, type Project } from '../content';
import { rel } from '../lib/paths';

/**
 * Interactive 3D Universe (/universe/): every project is a real-textured planet orbiting the sun.
 * Lit by the sun alone, so each planet has a day side and a night side.
 * Planet maps: Solar System Scope (CC BY 4.0); Io and Europa: NASA/JPL-Caltech; Pluto: NASA. Converted by scripts/make-textures.mjs.
 */

/** Radius per planet kind, scaled so the whole system fits one view (not true to scale). */
const SIZE: Record<PlanetKind, number> = {
  mercury: 0.55, venus: 0.8, earth: 0.85, mars: 0.65, jupiter: 1.5,
  saturn: 1.25, uranus: 1.05, neptune: 1.0, moon: 0.45, io: 0.6, europa: 0.55, pluto: 0.5,
};
/** Axial tilt in degrees, so planets do not all spin upright. */
const TILT: Record<PlanetKind, number> = {
  mercury: 0, venus: 177, earth: 23.4, mars: 25, jupiter: 3, saturn: 26.7, uranus: 97.8, neptune: 28, moon: 6.7, io: 0, europa: 0, pluto: 122.5,
};
const SATURN_RING = { inner: 1.25, outer: 2.3 }; // × planet radius

export function mountUniverse(root: HTMLElement): void {
  const canvas = root.querySelector<HTMLCanvasElement>('.uni-canvas')!;
  const hudTitle = root.querySelector<HTMLElement>('[data-uni="title"]')!;
  const hudMeta = root.querySelector<HTMLElement>('[data-uni="meta"]')!;
  const hudTagline = root.querySelector<HTMLElement>('[data-uni="tagline"]')!;
  const hudSummary = root.querySelector<HTMLElement>('[data-uni="summary"]')!;
  const hudStack = root.querySelector<HTMLElement>('[data-uni="stack"]')!;
  const hudCase = root.querySelector<HTMLAnchorElement>('[data-uni="case"]')!;
  const hudSolo = root.querySelector<HTMLAnchorElement>('[data-uni="solo"]')!;
  const listEl = root.querySelector<HTMLElement>('.uni-list')!;
  const autoBtn = root.querySelector<HTMLButtonElement>('[data-uni-act="auto"]')!;
  const resetBtn = root.querySelector<HTMLButtonElement>('[data-uni-act="reset"]')!;

  // data-reduced follows the OS by default and the site's own switch once chosen (lib/runtime.ts).
  const reduced = () => document.documentElement.hasAttribute('data-reduced');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0x000000, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 800);

  // 2K maps on large/high-density screens, 1K on phones.
  const res = Math.max(innerWidth, innerHeight) * Math.min(devicePixelRatio || 1, 2) > 1600 ? '2k' : '1k';
  const loader = new THREE.TextureLoader();
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const tex = (name: string, color = true) => {
    const t = loader.load(rel(`textures/${res}/${name}.webp`));
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = aniso;
    return t;
  };

  // Milky Way sky, dimmed so planets stay the subject.
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(400, 64, 32),
    new THREE.MeshBasicMaterial({ map: tex('stars'), side: THREE.BackSide, color: 0x9a9a9a, depthWrite: false })
  );
  scene.add(sky);

  // The sun is the only real light; a faint ambient keeps night sides from going pure black.
  scene.add(new THREE.AmbientLight(0xffffff, 0.035));
  // decay 0: no falloff, so outer planets are lit as well as inner ones (not physically correct, on purpose).
  const sunLight = new THREE.PointLight(0xfff4e6, 3.2, 0, 0);
  scene.add(sunLight);

  const sun = new THREE.Mesh(new THREE.SphereGeometry(2.4, 64, 64), new THREE.MeshBasicMaterial({ map: tex('sun') }));
  scene.add(sun);
  sun.add(glowSprite(9.5, 'rgba(255,190,110,0.55)'), glowSprite(18, 'rgba(255,120,40,0.16)'));

  interface PlanetNode {
    project: Project;
    mesh: THREE.Mesh;
    spin: THREE.Object3D;
    clouds?: THREE.Mesh;
    track: THREE.LineLoop;
    orbitR: number;
    angle: number;
    speed: number;
    yOff: number;
  }
  const planets: PlanetNode[] = [];

  let orbitR = 2.4 + 1.8;
  let prevReach = 0;
  PROJECTS.forEach((p, idx) => {
    const size = SIZE[p.planet];
    const reach = p.planet === 'saturn' ? size * SATURN_RING.outer : size;
    orbitR += prevReach + reach + 1.4;
    prevReach = reach;
    const yOff = Math.sin(idx * 1.7) * 0.6;

    const track = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 160 }, (_, i) => new THREE.Vector3(Math.cos((i / 160) * Math.PI * 2) * orbitR, 0, Math.sin((i / 160) * Math.PI * 2) * orbitR))
      ),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.07 })
    );
    track.position.y = yOff;
    scene.add(track);

    // mesh carries orbit position and tilt; spin rotates the surface around the tilted axis.
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(size * 1.15, 16, 12), new THREE.MeshBasicMaterial({ visible: false }));
    mesh.userData = { index: idx }; // invisible, slightly larger hit sphere makes small planets easy to click
    mesh.rotation.z = THREE.MathUtils.degToRad(TILT[p.planet]);
    const spin = new THREE.Object3D();
    mesh.add(spin);

    const surface = new THREE.MeshStandardMaterial({ map: tex(p.planet), roughness: 1, metalness: 0 });
    if (p.planet === 'earth') {
      surface.normalMap = tex('earth_normal', false);
      surface.normalScale.set(0.6, 0.6);
      surface.roughness = 0.85;
    }
    spin.add(new THREE.Mesh(new THREE.SphereGeometry(size, 96, 64), surface));

    let clouds: THREE.Mesh | undefined;
    if (p.planet === 'earth') {
      clouds = new THREE.Mesh(
        new THREE.SphereGeometry(size * 1.012, 96, 64),
        new THREE.MeshStandardMaterial({ alphaMap: tex('earth_clouds', false), color: 0xffffff, transparent: true, depthWrite: false, roughness: 1 })
      );
      mesh.add(clouds);
    }
    if (p.planet === 'saturn') mesh.add(saturnRing(size));

    mesh.position.set(Math.cos(idx * 1.15) * orbitR, yOff, Math.sin(idx * 1.15) * orbitR);
    scene.add(mesh);

    planets.push({
      project: p, mesh, spin, clouds, track, orbitR, angle: idx * 1.15, yOff,
      // Kepler-ish: outer planets orbit slower.
      speed: 0.9 / Math.pow(orbitR, 1.2),
    });
  });
  const systemR = orbitR + prevReach;

  function saturnRing(size: number) {
    const inner = size * SATURN_RING.inner;
    const outer = size * SATURN_RING.outer;
    const g = new THREE.RingGeometry(inner, outer, 160, 1);
    // RingGeometry maps UVs as a square; remap so u runs from the inner to the outer edge of the ring texture.
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5);
    }
    const ring = new THREE.Mesh(
      g,
      // Unlit: a lit ring seen edge-on to the sun goes black, which reads as a rendering bug.
      new THREE.MeshBasicMaterial({ map: tex('saturn_ring'), color: 0xd8d2c4, side: THREE.DoubleSide, transparent: true, depthWrite: false })
    );
    ring.rotation.x = -Math.PI / 2;
    return ring;
  }

  function glowSprite(scale: number, inner: string) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, inner);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    s.scale.setScalar(scale);
    return s;
  }

  // Camera state
  const OVERVIEW = systemR * 1.25;
  const MAX_DIST = systemR * 2;
  let selectedIdx = 0;
  let followPlanet = false;
  let autoOrbit = true;
  let yaw = 0.4;
  let pitch = 0.38;
  let dist = OVERVIEW;
  const targetLook = new THREE.Vector3(0, 0, 0);
  const currentLook = new THREE.Vector3(0, 0, 0);
  const keys = new Set<string>();
  const focusDist = (n: PlanetNode) => SIZE[n.project.planet] * (n.project.planet === 'saturn' ? 7 : 5.5);
  /** Camera glide target; dragging cancels it. */
  let ease: { yaw: number; pitch: number; dist: number } | null = null;

  const selectProject = (idx: number, focusCamera = true) => {
    selectedIdx = ((idx % planets.length) + planets.length) % planets.length;
    const node = planets[selectedIdx];
    const p = node.project;
    followPlanet = focusCamera;
    if (focusCamera) {
      // Swing to the sunlit side: the sun is at angle + π from the planet; offset sideways so the terminator shows.
      const t = node.angle + Math.PI + 0.6;
      ease = {
        yaw: yaw + Math.atan2(Math.sin(t - yaw), Math.cos(t - yaw)),
        pitch: p.planet === 'saturn' ? 0.5 : 0.2,
        dist: focusDist(node),
      };
    }
    planets.forEach((n, i) => ((n.track.material as THREE.LineBasicMaterial).opacity = i === selectedIdx ? 0.32 : 0.07));

    hudTitle.textContent = p.title;
    hudMeta.textContent = `${p.category} · ${p.year} · ${p.planet}`;
    hudTagline.textContent = p.tagline;
    hudSummary.textContent = p.summary;
    hudStack.replaceChildren(...p.stack.map((s) => Object.assign(document.createElement('span'), { textContent: s })));
    hudCase.href = rel(`work/${p.slug}/`);
    hudSolo.href = rel(`?solo=${p.slug}`);

    listEl.querySelectorAll<HTMLButtonElement>('button[data-idx]').forEach((b) => {
      b.setAttribute('aria-current', String(Number(b.dataset.idx) === selectedIdx));
    });
  };

  listEl.innerHTML = planets
    .map((n, i) => `<button type="button" data-idx="${i}"><span class="mono">${n.project.planet}</span><b>${n.project.title}</b></button>`)
    .join('');
  listEl.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-idx]');
    if (btn) selectProject(Number(btn.dataset.idx), true);
  });

  // Pointer drag + raycast click
  const raycaster = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  let dragging = false;
  let moved = 0;
  let lastX = 0;
  let lastY = 0;
  const hitAt = (x: number, y: number) => {
    const r = canvas.getBoundingClientRect();
    ptr.x = ((x - r.left) / r.width) * 2 - 1;
    ptr.y = -((y - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(ptr, camera);
    return raycaster.intersectObjects(planets.map((n) => n.mesh), false)[0];
  };

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    ease = null;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) {
      if (e.target === canvas) canvas.style.cursor = hitAt(e.clientX, e.clientY) ? 'pointer' : 'grab';
      return;
    }
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    moved += Math.hypot(dx, dy);
    yaw -= dx * 0.006;
    pitch = Math.max(0.05, Math.min(1.35, pitch + dy * 0.005));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('pointerup', (e) => {
    if (dragging && moved < 6) {
      const hit = hitAt(e.clientX, e.clientY);
      if (hit) selectProject(hit.object.userData.index as number, true);
    }
    dragging = false;
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      ease = null;
      dist = Math.max(1.6, Math.min(MAX_DIST, dist * (1 + e.deltaY * 0.0012)));
    },
    { passive: false }
  );

  window.addEventListener('keydown', (e) => keys.add(e.key.toLowerCase()));
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  autoBtn.addEventListener('click', () => {
    autoOrbit = !autoOrbit;
    autoBtn.setAttribute('aria-pressed', String(autoOrbit));
    autoBtn.textContent = autoOrbit ? 'Orbit: on' : 'Orbit: off';
  });

  resetBtn.addEventListener('click', () => {
    followPlanet = false;
    ease = { yaw, pitch: 0.38, dist: OVERVIEW };
  });

  // Deep link: /universe/#cabmitra
  const hashIdx = PROJECTS.findIndex((p) => p.slug === location.hash.replace(/^#/, ''));
  selectProject(hashIdx >= 0 ? hashIdx : 0, hashIdx >= 0);

  const resize = () => {
    const w = Math.max(300, canvas.clientWidth || window.innerWidth);
    const h = Math.max(300, canvas.clientHeight || window.innerHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    aim();
  };
  /** On phones and tablets the panels cover the top and the bottom: aim at the middle of what is left between them. */
  const side = root.querySelector<HTMLElement>('.uni-sidebar')!;
  const brief = root.querySelector<HTMLElement>('.uni-brief')!;
  const aim = () => {
    const r = canvas.getBoundingClientRect();
    const free = innerWidth <= 980 ? (side.getBoundingClientRect().bottom + brief.getBoundingClientRect().top) / 2 - r.top : r.height / 2;
    camera.setViewOffset(r.width, r.height, 0, r.height / 2 - free, r.width, r.height); // also updates the projection
  };
  new ResizeObserver(resize).observe(canvas);
  new ResizeObserver(aim).observe(brief); // its height follows the chosen project's text
  resize();

  let lastTs = performance.now();
  const loop = (ts: number) => {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (!document.hidden) {
      const motion = reduced() ? 0 : 1;
      if (keys.has('a') || keys.has('arrowleft')) yaw += dt * 1.4;
      if (keys.has('d') || keys.has('arrowright')) yaw -= dt * 1.4;
      if (keys.has('w') || keys.has('arrowup')) dist = Math.max(1.6, dist * (1 - dt * 1.2));
      if (keys.has('s') || keys.has('arrowdown')) dist = Math.min(MAX_DIST, dist * (1 + dt * 1.2));

      if (ease) {
        const k = motion ? Math.min(1, dt * 2.5) : 1;
        yaw += (ease.yaw - yaw) * k;
        pitch += (ease.pitch - pitch) * k;
        dist += (ease.dist - dist) * k;
        if (Math.abs(ease.dist - dist) < 0.01 && Math.abs(ease.yaw - yaw) < 0.001) ease = null;
      } else if (autoOrbit && !dragging && !followPlanet) {
        yaw += dt * 0.05 * motion; // keep a focused planet on its lit side
      }
      sun.rotation.y += dt * 0.03 * motion;

      planets.forEach((n, idx) => {
        if (!followPlanet || idx !== selectedIdx) n.angle += n.speed * dt * motion;
        n.mesh.position.set(Math.cos(n.angle) * n.orbitR, n.yOff, Math.sin(n.angle) * n.orbitR);
        n.spin.rotation.y += dt * 0.12 * motion;
        if (n.clouds) n.clouds.rotation.y += dt * 0.15 * motion;
      });

      targetLook.copy(followPlanet ? planets[selectedIdx].mesh.position : new THREE.Vector3());
      currentLook.lerp(targetLook, Math.min(1, dt * 4));
      camera.position.set(
        currentLook.x + Math.cos(yaw) * Math.cos(pitch) * dist,
        currentLook.y + Math.sin(pitch) * dist,
        currentLook.z + Math.sin(yaw) * Math.cos(pitch) * dist
      );
      camera.lookAt(currentLook);
      sky.position.copy(camera.position); // sky stays at infinity
      renderer.render(scene, camera);
    }

    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
