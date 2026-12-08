import * as THREE from 'three';
import { PROJECTS, type Project } from '../content';
import { rel } from '../lib/paths';

/**
 * Interactive 3D Universe (/universe/):
 * Fly Byte's camera ship around 9 orbiting project planets + moons,
 * click any planet or telemetry entry to warp and inspect the mission brief.
 */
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

  const reduced = () =>
    document.documentElement.hasAttribute('data-reduced') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x090a0f, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x090a0f, 0.018);

  const camera = new THREE.PerspectiveCamera(52, 16 / 9, 0.1, 220);

  // Starfield
  const starCount = 1200;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 28 + Math.random() * 90;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi) * 0.6;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xf1ebdf, size: 0.16, transparent: true, opacity: 0.72 })));

  // Lights
  scene.add(new THREE.AmbientLight(0xf1ebdf, 0.55));
  const sunLight = new THREE.PointLight(0xf04e27, 90, 90);
  scene.add(sunLight);
  const fillLight = new THREE.DirectionalLight(0xf4efe6, 0.7);
  fillLight.position.set(14, 18, 12);
  scene.add(fillLight);

  // Central Star (Nithin Core)
  const sun = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.1, 2),
    new THREE.MeshStandardMaterial({ color: 0xf04e27, emissive: 0xe8481f, emissiveIntensity: 0.8, roughness: 0.25 })
  );
  const sunCage = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.55, 1),
    new THREE.MeshBasicMaterial({ color: 0xf1ebdf, wireframe: true, transparent: true, opacity: 0.22 })
  );
  scene.add(sun, sunCage);

  // Orbiting Project Planets
  interface PlanetNode {
    project: Project;
    mesh: THREE.Mesh;
    ring: THREE.Mesh;
    orbitR: number;
    angle: number;
    speed: number;
    yOff: number;
  }

  const planets: PlanetNode[] = [];
  const palette = [0xf04e27, 0xf1ebdf, 0xdfd6c4, 0xff7350, 0xc2b9a8];

  PROJECTS.forEach((p, idx) => {
    const orbitR = 5.4 + idx * 2.15;
    const angle = idx * 1.15;
    const yOff = Math.sin(idx * 1.7) * 1.4;
    const size = p.category === 'Client work' ? 0.92 : 0.72;

    // Orbit track ring
    const track = new THREE.Mesh(
      new THREE.RingGeometry(orbitR - 0.025, orbitR + 0.025, 96),
      new THREE.MeshBasicMaterial({ color: 0xf1ebdf, side: THREE.DoubleSide, transparent: true, opacity: 0.12 })
    );
    track.rotation.x = Math.PI / 2;
    track.position.y = yOff;
    scene.add(track);

    const mesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(size, 2),
      new THREE.MeshStandardMaterial({
        color: palette[idx % palette.length],
        roughness: 0.42,
        metalness: 0.35,
      })
    );
    mesh.userData = { slug: p.slug, index: idx };

    // Accent equatorial ring on every planet
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(size * 1.45, 0.03, 8, 48),
      new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xf04e27 : 0xf1ebdf, transparent: true, opacity: 0.55 })
    );
    ring.rotation.x = Math.PI / 2.4;
    mesh.add(ring);

    mesh.position.set(Math.cos(angle) * orbitR, yOff, Math.sin(angle) * orbitR);
    scene.add(mesh);

    planets.push({
      project: p,
      mesh,
      ring,
      orbitR,
      angle,
      speed: (0.18 / (1 + idx * 0.14)) * (idx % 2 === 0 ? 1 : -1),
      yOff,
    });
  });

  // Camera state
  let selectedIdx = 0;
  let followPlanet = false;
  let autoOrbit = true;
  let yaw = 0.4;
  let pitch = 0.42;
  let dist = 24;
  const targetLook = new THREE.Vector3(0, 0, 0);
  const currentLook = new THREE.Vector3(0, 0, 0);
  const keys = new Set<string>();

  const selectProject = (idx: number, focusCamera = true) => {
    selectedIdx = ((idx % planets.length) + planets.length) % planets.length;
    const p = planets[selectedIdx].project;
    followPlanet = focusCamera;
    if (focusCamera) dist = 6.2;

    hudTitle.textContent = p.title;
    hudMeta.textContent = `${p.id} · ${p.category} · ${p.year} · ${p.status}`;
    hudTagline.textContent = p.tagline;
    hudSummary.textContent = p.summary;
    hudStack.innerHTML = p.stack.map((s) => `<span>${s}</span>`).join('');
    hudCase.href = rel(`work/${p.slug}/`);
    hudSolo.href = rel(`?solo=${p.slug}`);

    listEl.querySelectorAll<HTMLButtonElement>('button[data-idx]').forEach((b) => {
      b.setAttribute('aria-current', String(Number(b.dataset.idx) === selectedIdx));
    });
  };

  // Populate telemetry sidebar
  listEl.innerHTML = planets
    .map(
      (n, i) =>
        `<button type="button" data-idx="${i}"><span class="mono">${n.project.id}</span><b>${n.project.title}</b></button>`
    )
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

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    moved += Math.hypot(dx, dy);
    yaw -= dx * 0.006;
    pitch = Math.max(0.08, Math.min(1.3, pitch + dy * 0.005));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('pointerup', (e) => {
    if (dragging && moved < 6) {
      const r = canvas.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(ptr, camera);
      const hits = raycaster.intersectObjects(planets.map((n) => n.mesh), false);
      if (hits.length) {
        const idx = hits[0].object.userData.index as number;
        selectProject(idx, true);
      }
    }
    dragging = false;
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      dist = Math.max(4.5, Math.min(44, dist + e.deltaY * 0.012));
    },
    { passive: false }
  );

  window.addEventListener('keydown', (e) => keys.add(e.key.toLowerCase()));
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  autoBtn.addEventListener('click', () => {
    autoOrbit = !autoOrbit;
    autoBtn.setAttribute('aria-pressed', String(autoOrbit));
    autoBtn.textContent = autoOrbit ? 'Orbit: ON' : 'Orbit: OFF';
  });

  resetBtn.addEventListener('click', () => {
    followPlanet = false;
    dist = 24;
    pitch = 0.42;
    targetLook.set(0, 0, 0);
  });

  // Check hash deep-link (#cabmitra, #cipherguard, etc.)
  const hashSlug = location.hash.replace(/^#/, '');
  const hashIdx = PROJECTS.findIndex((p) => p.slug === hashSlug);
  selectProject(hashIdx >= 0 ? hashIdx : 0, hashIdx >= 0);

  const resize = () => {
    const w = Math.max(300, canvas.clientWidth || window.innerWidth);
    const h = Math.max(300, canvas.clientHeight || window.innerHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  let lastTs = performance.now();
  const loop = (ts: number) => {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (!document.hidden) {
      const motion = reduced() ? 0 : 1;
      if (keys.has('a') || keys.has('arrowleft')) yaw += dt * 1.4;
      if (keys.has('d') || keys.has('arrowright')) yaw -= dt * 1.4;
      if (keys.has('w') || keys.has('arrowup')) dist = Math.max(4.5, dist - dt * 12);
      if (keys.has('s') || keys.has('arrowdown')) dist = Math.min(44, dist + dt * 12);

      if (autoOrbit && !dragging) yaw += dt * 0.14 * motion;

      sun.rotation.y += dt * 0.35 * motion;
      sunCage.rotation.y -= dt * 0.2 * motion;

      planets.forEach((n, idx) => {
        if (!followPlanet || idx !== selectedIdx) {
          n.angle += n.speed * dt * motion;
        }
        n.mesh.position.set(Math.cos(n.angle) * n.orbitR, n.yOff, Math.sin(n.angle) * n.orbitR);
        n.mesh.rotation.y += dt * 0.5 * motion;
      });

      if (followPlanet) {
        targetLook.copy(planets[selectedIdx].mesh.position);
      } else {
        targetLook.set(0, 0, 0);
      }

      currentLook.lerp(targetLook, Math.min(1, dt * 6));
      camera.position.set(
        currentLook.x + Math.cos(yaw) * Math.cos(pitch) * dist,
        currentLook.y + Math.sin(pitch) * dist,
        currentLook.z + Math.sin(yaw) * Math.cos(pitch) * dist
      );
      camera.lookAt(currentLook);
      renderer.render(scene, camera);
    }

    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
