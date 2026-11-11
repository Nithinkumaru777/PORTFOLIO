import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { frame, cancelFrame, type MotionValue } from 'motion/react';
import { createStudioEnv } from '../utils/studioEnv';
import { themeColor, onThemeChange } from '../utils/theme';
import { shaderConfig, triggerShockwave } from '../utils/shaderConfig';
import { soundFx } from '../utils/audio';

type ShapeFn = (u: number, v: number, side: number) => [number, number, number];

// Shape 0: Signature Aerodynamic 4-Lobed Liquid Chrome Star
const evalSynapseStar: ShapeFn = (u, v, side) => {
  const lobe = Math.pow(Math.cos(2 * u), 2);
  const starShape = 0.38 + 1.95 * Math.pow(Math.abs(Math.cos(2 * u)), 1.35);
  const currentRadius = v * starShape;
  const x = Math.cos(u) * currentRadius;
  const y = Math.sin(u) * currentRadius;

  const twist = 0.42 * (1.0 - Math.pow(v, 1.3));
  const zThickness =
    0.36 * Math.sin(Math.PI * (1.0 - Math.pow(v, 1.15))) * (0.35 + 0.65 * lobe);
  const z = side * zThickness;

  const rx = x * Math.cos(twist) - y * Math.sin(twist);
  const ry = x * Math.sin(twist) + y * Math.cos(twist);
  return [rx, ry, z];
};

// Shape 1: Quantum Twisted Torus Sculpture (same u, v, side topology)
const evalQuantumTorus: ShapeFn = (u, v, side) => {
  const majorR = 1.42 + 0.18 * Math.cos(3 * u);
  const minorR = 0.48 + 0.14 * Math.sin(2 * u);
  // Map (v in 0..1, side in -1|1) smoothly around the tube cross-section angle (-pi/2 .. pi/2)
  const tubeAngle = side * (1.0 - v) * (Math.PI * 0.5) + u * 1.5;
  const ringR = majorR + minorR * Math.cos(tubeAngle);
  const x = Math.cos(u) * ringR;
  const y = Math.sin(u) * ringR;
  const z = minorR * Math.sin(tubeAngle) + 0.22 * Math.sin(3 * u);
  return [x, y, z];
};

// Shape 2: Hyper-Faceted 8-Point Prismatic Crystal Core
const evalHyperCrystal: ShapeFn = (u, v, side) => {
  const quantU = Math.round((u / (Math.PI * 2)) * 16) * ((Math.PI * 2) / 16);
  const mixU = u * 0.35 + quantU * 0.65;
  const spike = 0.52 + 1.68 * Math.pow(Math.abs(Math.cos(4 * mixU)), 1.55);
  const r = v * spike;
  const x = Math.cos(mixU) * r;
  const y = Math.sin(mixU) * r;
  const z = side * 0.58 * (1.0 - Math.pow(v, 0.95)) * (0.5 + 0.5 * Math.abs(Math.cos(4 * mixU)));
  return [x, y, z];
};

function buildMorphableStarGeometry(): THREE.BufferGeometry {
  const radialSegments = 120;
  const rings = 40;
  const indices: number[] = [];

  const samplePositions = (fn: ShapeFn): Float32Array => {
    const out: number[] = [];
    for (let side = -1; side <= 1; side += 2) {
      for (let r = 0; r <= rings; r++) {
        const v = r / rings;
        for (let a = 0; a < radialSegments; a++) {
          const u = (a / radialSegments) * Math.PI * 2;
          const [px, py, pz] = fn(u, v, side);
          out.push(px, py, pz);
        }
      }
    }
    return new Float32Array(out);
  };

  for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
    const side = sideIdx === 0 ? -1 : 1;
    const startIndex = sideIdx * (rings + 1) * radialSegments;
    for (let r = 0; r < rings; r++) {
      for (let a = 0; a < radialSegments; a++) {
        const nextA = (a + 1) % radialSegments;
        const p1 = startIndex + r * radialSegments + a;
        const p2 = startIndex + r * radialSegments + nextA;
        const p3 = startIndex + (r + 1) * radialSegments + a;
        const p4 = startIndex + (r + 1) * radialSegments + nextA;

        if (side === 1) {
          indices.push(p1, p3, p2);
          indices.push(p2, p3, p4);
        } else {
          indices.push(p1, p2, p3);
          indices.push(p2, p4, p3);
        }
      }
    }
  }

  const topRimStart = rings * radialSegments;
  const bottomRimStart = (rings + 1) * radialSegments + rings * radialSegments;
  for (let a = 0; a < radialSegments; a++) {
    const nextA = (a + 1) % radialSegments;
    const t1 = topRimStart + a;
    const t2 = topRimStart + nextA;
    const b1 = bottomRimStart + a;
    const b2 = bottomRimStart + nextA;

    indices.push(t1, b1, t2);
    indices.push(t2, b1, b2);
  }

  const computeNormalsFor = (posArray: Float32Array): THREE.Float32BufferAttribute => {
    const tmp = new THREE.BufferGeometry();
    tmp.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    tmp.setIndex(indices);
    tmp.computeVertexNormals();
    const norm = tmp.getAttribute('normal') as THREE.BufferAttribute;
    return new THREE.Float32BufferAttribute(new Float32Array(norm.array), 3);
  };

  const basePos = samplePositions(evalSynapseStar);
  const torusPos = samplePositions(evalQuantumTorus);
  const crystalPos = samplePositions(evalHyperCrystal);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(basePos, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  geo.morphAttributes.position = [
    new THREE.BufferAttribute(torusPos, 3),
    new THREE.BufferAttribute(crystalPos, 3),
  ];
  geo.morphAttributes.normal = [
    computeNormalsFor(torusPos),
    computeNormalsFor(crystalPos),
  ];

  return geo;
}

export const ChromeStar: React.FC<{ progress?: MotionValue<number> }> = ({
  progress,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.38;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 6.5);

    const envTexture = createStudioEnv(renderer);
    scene.environment = envTexture;

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 3.0);
    dirLight1.position.set(6, 10, 8);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xc4b5fd, 2.4);
    dirLight2.position.set(-8, -5, 5);
    scene.add(dirLight2);

    const dirLight3 = new THREE.DirectionalLight(0x38bdf8, 2.0);
    dirLight3.position.set(0, -6, -4);
    scene.add(dirLight3);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const dirLight4 = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight4.position.set(8, -2, 3);
    scene.add(dirLight4);

    const group = new THREE.Group();
    scene.add(group);

    const geo = buildMorphableStarGeometry();
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 1.0,
      roughness: 0.035,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.65,
      iridescenceIOR: 1.72,
    });
    const star = new THREE.Mesh(geo, mat);
    star.morphTargetInfluences = [0, 0];
    group.add(star);

    // Dual Orbiting Gyro Rings around the 3D Sculpture
    const ringGeo1 = new THREE.TorusGeometry(2.55, 0.014, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x8b7cff,
      transparent: true,
      opacity: 0.42,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.35;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.8, 0.01, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x5be2ee,
      transparent: true,
      opacity: 0.32,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI * 0.4;
    group.add(ring2);

    const applyTheme = () => {
      const cVolt = themeColor('volt');
      const cSignal = themeColor('signal');
      const cFlare = themeColor('flare');
      dirLight2.color.copy(cVolt);
      dirLight3.color.copy(cSignal);
      dirLight4.color.copy(cFlare);
      ringMat1.color.copy(cVolt);
      ringMat2.color.copy(cSignal);
    };
    applyTheme();
    const offTheme = onThemeChange(applyTheme);

    const starRadius = 2.85;
    const FRAME_FILL = 0.76;
    let fitScale = 1;

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = container;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const halfV = THREE.MathUtils.degToRad(camera.fov / 2);
      const halfH = Math.atan(Math.tan(halfV) * camera.aspect);
      fitScale =
        (camera.position.z * Math.sin(Math.min(halfV, halfH)) * FRAME_FILL) /
        starRadius;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    let onScreen = false;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    io.observe(container);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Interactive Drag-to-Rotate & Click-to-Pulse Physics
    let mouseX = 0;
    let mouseY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotX = 0;
    let dragRotY = 0;
    let velX = 0;
    let velY = 0;
    let scaleImpulse = 0;
    let velZBoost = 0;

    const onPointerDown = (e: PointerEvent) => {
      e.stopPropagation();
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      scaleImpulse = 0.16;
      velZBoost += 2.2;
      soundFx.playClick();
      triggerShockwave(e.clientX, e.clientY, 1.35);
      container.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        velY = dx * 0.012;
        velX = dy * 0.012;
        dragRotY += velY;
        dragRotX += velX;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging) {
        isDragging = false;
        if (container.hasPointerCapture(e.pointerId)) {
          container.releasePointerCapture(e.pointerId);
        }
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const loop = ({ timestamp, delta }: { timestamp: number; delta: number }) => {
      if (!onScreen || document.hidden) return;
      const dt = Math.min(delta / 1000, 0.1);
      const t = reduceMotion.matches ? 0 : timestamp / 1000;
      const p = progress ? progress.get() : 0.5;

      // Sync interactive playground config (clamp iridescence >= 0.01 to avoid shader recompile)
      mat.wireframe = shaderConfig.starWireframe;
      mat.iridescence = Math.max(0.01, shaderConfig.starIridescence);

      // Smooth GPU morph-target interpolation across the 3 shapes
      if (star.morphTargetInfluences) {
        const targetTorus = shaderConfig.starShape === 1 ? 1 : 0;
        const targetCrystal = shaderConfig.starShape === 2 ? 1 : 0;
        star.morphTargetInfluences[0] = THREE.MathUtils.damp(
          star.morphTargetInfluences[0],
          targetTorus,
          5.5,
          dt
        );
        star.morphTargetInfluences[1] = THREE.MathUtils.damp(
          star.morphTargetInfluences[1],
          targetCrystal,
          5.5,
          dt
        );
      }

      // Damped inertia
      if (!isDragging) {
        dragRotY += velY;
        dragRotX += velX;
        velY *= 0.94;
        velX *= 0.94;
      }
      velZBoost = THREE.MathUtils.damp(velZBoost, 0, 3.5, dt);
      scaleImpulse = THREE.MathUtils.damp(scaleImpulse, 0, 6, dt);

      const pulse = progress ? 1 - Math.abs(p - 0.5) * 0.55 : 0.88;
      group.scale.setScalar(fitScale * Math.min(pulse + scaleImpulse, 1.08));

      // Continuous fluid organic rotation + interactive drag inertia
      const spinMult = shaderConfig.starSpinBoost;
      star.rotation.z =
        t * 0.28 * spinMult +
        (progress ? p * Math.PI * 1.5 : 0) +
        velZBoost * 0.35;
      star.rotation.y = t * 0.42 * spinMult + mouseX * 0.55 + dragRotY;
      star.rotation.x = Math.sin(t * 0.5) * 0.22 + mouseY * 0.45 + dragRotX;

      // Counter-rotating orbital gyro rings
      ring1.rotation.z = -t * 0.5 * spinMult;
      ring1.rotation.y = Math.cos(t * 0.35) * 0.4 + dragRotY * 0.5;
      ring2.rotation.x = t * 0.45 * spinMult + dragRotX * 0.5;
      ring2.rotation.z = Math.sin(t * 0.3) * 0.5;

      renderer.render(scene, camera);
    };
    frame.render(loop, true);

    return () => {
      cancelFrame(loop);
      offTheme();
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      envTexture.dispose();
      geo.dispose();
      mat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG / MORPH ✦"
      title="Drag to rotate 3D Chrome Sculpture • Click to fire quantum shockwave"
      className="pointer-events-auto cursor-grab active:cursor-grabbing w-full h-full min-h-[450px] relative z-10 select-none touch-none"
    />
  );
};
