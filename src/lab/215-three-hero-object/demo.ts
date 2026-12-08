import { AmbientLight, Color, DirectionalLight, Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, TorusKnotGeometry, WebGLRenderer } from 'three';

let raf = 0;
let ro: ResizeObserver | undefined;
let ac: AbortController | undefined;
let dispose: (() => void) | undefined;

export function mount(root: HTMLElement, ctx: { reduced: boolean; paused: boolean; speed: number }) {
  const area = root.querySelector<HTMLElement>('.tho')!;
  const canvas = root.querySelector('canvas')!;
  const css = getComputedStyle(root);
  const token = (name: string) => new Color(css.getPropertyValue(name).trim());

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 20);
  camera.position.set(0, 0, 6);
  const knot = new Mesh(new TorusKnotGeometry(0.95, 0.3, 200, 28), new MeshStandardMaterial({ color: token('--accent'), roughness: 0.38, metalness: 0.05 }));
  knot.position.x = 0.9;
  const key = new DirectionalLight(0xffffff, 2.6);
  key.position.set(2, 3, 4);
  const rim = new DirectionalLight(token('--accent-soft'), 1.4);
  rim.position.set(-4, -1, 1);
  scene.add(knot, key, rim, new AmbientLight(0xffffff, 0.9));

  let tx = 0, ty = 0, last = performance.now();
  const render = () => renderer.render(scene, camera);
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000) * ctx.speed;
    last = now;
    if (ctx.paused) return;
    knot.rotation.z += dt * 0.25;                               // idle spin
    knot.rotation.y += (tx * 0.9 - knot.rotation.y) * 0.06;     // lean toward the pointer, eased
    knot.rotation.x += (ty * 0.7 - knot.rotation.x) * 0.06;
    render();
  };

  ro = new ResizeObserver(() => {
    renderer.setSize(area.clientWidth, area.clientHeight, false);
    camera.aspect = area.clientWidth / area.clientHeight;
    camera.updateProjectionMatrix();
    render();
  });
  ro.observe(area);

  ac = new AbortController();
  area.addEventListener('pointermove', (e) => {
    const r = area.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ty = ((e.clientY - r.top) / r.height) * 2 - 1;
  }, { signal: ac.signal });
  area.addEventListener('pointerleave', () => { tx = ty = 0; }, { signal: ac.signal });
  if (!ctx.reduced) raf = requestAnimationFrame(frame);

  dispose = () => { knot.geometry.dispose(); knot.material.dispose(); renderer.dispose(); renderer.forceContextLoss(); };
}

export function unmount() {
  cancelAnimationFrame(raf);
  ro?.disconnect();
  ac?.abort();
  dispose?.();
}
