import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { frame, cancelFrame } from 'motion/react';
import { createStudioEnv } from '../utils/studioEnv';
import { themeColor, onThemeChange } from '../utils/theme';
import { getLenis } from '../hooks/useLenis';
import { shaderConfig, type ShockEventDetail } from '../utils/shaderConfig';
import { soundFx } from '../utils/audio';

const SHARED_NOISE_GLSL = /* glsl */ `
  vec3 computeSynapseDrift(vec3 pos, float time, float seed, float speed) {
    float t = time * 0.45 * speed;
    float dx = sin(pos.y * 0.45 + t + seed * 6.28) * 0.42 + cos(pos.z * 0.35 - t * 0.8) * 0.25;
    float dy = cos(pos.x * 0.42 - t + seed * 3.14) * 0.42 + sin(pos.z * 0.38 + t * 0.7) * 0.25;
    float dz = sin((pos.x + pos.y) * 0.3 + t * 1.1 + seed * 4.7) * 0.45;
    return pos + vec3(dx, dy, dz);
  }

  vec3 applyCursorAndShocks(
    vec3 worldPos,
    vec2 mouseNDC,
    vec2 halfExtent,
    vec4 shocks[4],
    float time,
    float vortexStrength,
    out float energyBoost
  ) {
    energyBoost = 0.0;
    vec2 approxNDC = worldPos.xy / max(halfExtent, vec2(1.0));
    vec2 toMouse = approxNDC - mouseNDC;
    float mouseDist = length(toMouse);

    // Cursor magnetic swirl + gentle repulsion
    if (mouseDist < 0.75) {
      float influence = pow(1.0 - mouseDist / 0.75, 2.0) * vortexStrength;
      vec2 perp = vec2(-toMouse.y, toMouse.x);
      worldPos.xy += normalize(toMouse + 0.0001) * influence * 0.55;
      worldPos.xy += perp * influence * 0.85;
      worldPos.z += influence * 0.65;
      energyBoost += influence * 1.4;
    }

    // 4-slot ring buffer click shockwaves
    for (int i = 0; i < 4; i++) {
      vec4 s = shocks[i];
      float age = time - s.z;
      if (age > 0.0 && age < 2.6 && s.w > 0.0) {
        vec2 dVec = approxNDC - s.xy;
        float dist = length(dVec);
        float waveRadius = age * 0.95;
        float band = abs(dist - waveRadius);
        if (band < 0.38) {
          float wave = (1.0 - band / 0.38) * exp(-age * 1.25) * s.w;
          worldPos.xy += normalize(dVec + 0.0001) * wave * 0.95;
          worldPos.z += sin((dist - waveRadius) * 14.0) * wave * 0.85;
          energyBoost += wave * 2.2;
        }
      }
    }

    return worldPos;
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aSeed;
  attribute float aMix;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uVortex;
  uniform float uCharge;
  uniform float uScroll;
  uniform float uScrollVel;
  uniform vec2 uMouse;
  uniform vec2 uHalfExtent;
  uniform vec4 uShocks[4];
  uniform vec3 uAudio; // x: low, y: mid, z: high

  varying float vMix;
  varying float vEnergy;
  varying float vDepth;

  ${SHARED_NOISE_GLSL}

  void main() {
    vMix = aMix;
    vec3 pos = position;

    // Continuous vertical & Z wrap based on page scroll
    pos.y = mod(pos.y + uScroll * 12.0 + 11.0, 22.0) - 11.0;
    pos.z = mod(pos.z + uScroll * 8.0 + 9.0, 18.0) - 11.0;

    vec3 drifted = computeSynapseDrift(pos, uTime, aSeed, uSpeed);

    float energy = 0.0;
    drifted = applyCursorAndShocks(drifted, uMouse, uHalfExtent, uShocks, uTime, uVortex, energy);

    // Audio-reactive bass pulse (sub-bass expands particle coordinates)
    drifted += normalize(drifted + 0.001) * (uAudio.x * 0.45 * aSeed);

    // Hold-to-charge Keplerian Black Hole Singularity Accretion Disk
    if (uCharge > 0.001) {
      vec3 holeCenter = vec3(uMouse * uHalfExtent * 0.88, 0.0);
      float r = (0.36 + pow(aSeed, 0.85) * 3.1) * (1.0 + uAudio.x * 0.25);
      float keplerAngle = aSeed * 6.283185 + uTime * (2.6 / max(r, 0.36));
      vec3 diskPos = holeCenter + vec3(
        cos(keplerAngle) * r,
        sin(keplerAngle) * r * 0.46,
        sin(keplerAngle * 2.0) * 0.28
      );
      float pull = uCharge * smoothstep(0.0, 1.0, aSeed * 0.35 + uCharge * 0.85);
      drifted = mix(drifted, diskPos, pull);
      energy += uCharge * 1.55;
    }

    // Scroll velocity hyperspace warp
    drifted.y += uScrollVel * (0.3 + aSeed * 0.7);
    drifted.z += abs(uScrollVel) * 0.65;

    vEnergy = clamp(energy + abs(uScrollVel) * 0.35 + uAudio.y * 0.5, 0.0, 2.8);

    vec4 mvPosition = modelViewMatrix * vec4(drifted, 1.0);
    vDepth = clamp((-mvPosition.z - 1.5) / 18.0, 0.0, 1.0);

    // Shrink point size during singularity collapse; pulse with audio
    float chargeShrink = mix(1.0, 0.52, uCharge);
    float baseSize = mix(16.0, 36.0, aSeed) * chargeShrink;
    float audioBoost = 1.0 + uAudio.x * 0.5 + uAudio.z * 0.3;
    float boostSize = (1.0 + vEnergy * 0.65) * audioBoost;
    float rawPointSize = (baseSize * boostSize) / max(-mvPosition.z, 1.2);
    gl_PointSize = min(rawPointSize, 28.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorVolt;
  uniform vec3 uColorSignal;
  uniform vec3 uColorFlare;
  uniform vec3 uAudio;
  uniform float uMatrixMode;

  varying float vMix;
  varying float vEnergy;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.04, d);
    float glow = pow(1.0 - d * 2.0, 2.2);

    vec3 col;
    if (uMatrixMode > 0.5) {
      // Phosphor Green Matrix Mode
      col = mix(vec3(0.08, 0.85, 0.35), vec3(0.65, 1.0, 0.75), core);
    } else {
      col = vMix < 0.5
        ? mix(uColorVolt, uColorSignal, vMix * 2.0)
        : mix(uColorSignal, uColorFlare, (vMix - 0.5) * 2.0);

      // Treble sparkle flash
      col = mix(col, vec3(1.0), clamp(core * 0.55 + vEnergy * 0.32 + uAudio.z * 0.4, 0.0, 0.95));
    }

    float alpha = (glow * 0.68 + core * 0.45) * (1.0 - vDepth * 0.65) * (0.65 + min(vEnergy, 1.0) * 0.55);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
  }
`;

const CONSTELLATION_VERTEX_SHADER = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uVortex;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform vec2 uHalfExtent;
  uniform vec4 uShocks[4];
  uniform vec3 uAudio;

  varying float vEnergy;
  varying float vMouseProx;

  ${SHARED_NOISE_GLSL}

  void main() {
    vec3 pos = position;
    pos.y = mod(pos.y + uScroll * 7.0 + 10.0, 20.0) - 10.0;

    vec3 drifted = computeSynapseDrift(pos, uTime, aSeed, uSpeed);
    float energy = 0.0;
    drifted = applyCursorAndShocks(drifted, uMouse, uHalfExtent, uShocks, uTime, uVortex, energy);

    vec2 approxNDC = drifted.xy / max(uHalfExtent, vec2(1.0));
    float mDist = length(approxNDC - uMouse);
    vMouseProx = smoothstep(0.85, 0.0, mDist);
    vEnergy = energy + uAudio.y * 0.6;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(drifted, 1.0);
  }
`;

const CONSTELLATION_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorVolt;
  uniform vec3 uColorSignal;
  uniform float uConstellationGlow;
  uniform vec3 uAudio;
  uniform float uMatrixMode;

  varying float vEnergy;
  varying float vMouseProx;

  void main() {
    vec3 col;
    if (uMatrixMode > 0.5) {
      col = vec3(0.12, 0.92, 0.42);
    } else {
      col = mix(uColorVolt, uColorSignal, clamp(vMouseProx + vEnergy * 0.5, 0.0, 1.0));
    }
    float baseAlpha = 0.09 * uConstellationGlow;
    float activeAlpha = (vMouseProx * 0.48 + min(vEnergy, 1.2) * 0.45 + uAudio.z * 0.35) * uConstellationGlow;
    float alpha = clamp(baseAlpha + activeAlpha, 0.0, 0.88);
    gl_FragColor = vec4(col, alpha);
  }
`;

const GRID_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uSpeed;
  uniform vec3 uAudio;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float flowY = pos.y + uScroll * 18.0 + uTime * 1.2 * uSpeed;
    float audioWave = sin(pos.x * 0.8 + uTime * 2.5) * (uAudio.x * 0.85);
    float wave = (sin(pos.x * 0.38 + uTime * 0.9) * cos(flowY * 0.35) * 0.55) + audioWave;
    pos.z += wave;
    vElevation = wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const GRID_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorVolt;
  uniform vec3 uColorSignal;
  uniform float uGridOpacity;
  uniform float uScroll;
  uniform float uTime;
  uniform vec3 uAudio;
  uniform float uMatrixMode;

  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec2 scrolledUv = vec2(vUv.x * 34.0, (vUv.y + uScroll * 1.5 + uTime * 0.04) * 20.0);
    vec2 grid = abs(fract(scrolledUv - 0.5) - 0.5) / fwidth(scrolledUv);
    float line = min(grid.x, grid.y);
    float lineMask = 1.0 - min(line, 1.0);

    float distCenter = length((vUv - vec2(0.5, 0.35)) * vec2(1.4, 1.8));
    float mask = smoothstep(0.95, 0.15, distCenter);

    vec3 col;
    if (uMatrixMode > 0.5) {
      col = vec3(0.15, 0.88, 0.38);
    } else {
      col = mix(uColorVolt, uColorSignal, clamp(vElevation + 0.5 + uAudio.x * 0.3, 0.0, 1.0));
    }

    float alpha = lineMask * mask * (0.28 + uAudio.x * 0.22) * uGridOpacity;
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// Scene Director presets per section id: [vortex, speed, constellationGlow, gridOpacity].
// Multipliers on top of shaderConfig, so the Playground sliders and themes still compose.
const SCENES: Record<string, [number, number, number, number]> = {
  hero: [1, 1, 1, 1],
  'selected-work': [0.6, 0.8, 1.35, 0.6],
  beyond: [1.6, 1.4, 0.9, 1.25],
  showcase: [0.4, 0.6, 0.5, 0.3], // hush the field so the ChromeStar owns the frame
  constellation: [0.8, 0.9, 1.8, 0.8],
  gallery: [0.7, 0.8, 1.0, 0.5],
  'github-hud': [1.2, 1.1, 1.2, 1.4],
  contact: [1.8, 1.2, 1.0, 1.6],
};

export const BackgroundShader: React.FC = () => {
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

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.5);

    const envTexture = createStudioEnv(renderer);
    scene.environment = envTexture;

    const computeHalfExtent = () => {
      const halfH =
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const halfW = halfH * camera.aspect;
      return new THREE.Vector2(halfW, halfH);
    };

    // Shared Shockwave Uniform Array (4 slots: x, y, startTime, strength)
    const shocksUniform = [
      new THREE.Vector4(0, 0, -100, 0),
      new THREE.Vector4(0, 0, -100, 0),
      new THREE.Vector4(0, 0, -100, 0),
      new THREE.Vector4(0, 0, -100, 0),
    ];
    let shockIdx = 0;

    // 1. 9,000-Particle Custom GLSL Quantum Starfield & Accretion Vortex
    const PARTICLE_COUNT = 9000;
    const pPositions = new Float32Array(PARTICLE_COUNT * 3);
    const pSeeds = new Float32Array(PARTICLE_COUNT);
    const pMix = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 26;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 1.5;
      pSeeds[i] = Math.random();
      pMix[i] = Math.random();
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeeds, 1));
    particleGeo.setAttribute('aMix', new THREE.BufferAttribute(pMix, 1));

    const particleUniforms = {
      uTime: { value: 0 },
      uSpeed: { value: shaderConfig.particleSpeed },
      uVortex: { value: shaderConfig.vortexStrength },
      uCharge: { value: 0 },
      uScroll: { value: 0 },
      uScrollVel: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uHalfExtent: { value: computeHalfExtent() },
      uShocks: { value: shocksUniform },
      uColorVolt: { value: new THREE.Color(0x8b7cff) },
      uColorSignal: { value: new THREE.Color(0x5be2ee) },
      uColorFlare: { value: new THREE.Color(0xff4fd8) },
      uAudio: { value: new THREE.Vector3(0, 0, 0) },
      uMatrixMode: { value: shaderConfig.matrixMode ? 1.0 : 0.0 },
    };

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 2. Precomputed 3D Neural Constellation Network (210 Nodes + k-Nearest Synapse Edges)
    const NODE_COUNT = 210;
    const nodePositions: THREE.Vector3[] = [];
    const nodeSeeds: number[] = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      nodePositions.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 10 - 1
        )
      );
      nodeSeeds.push(Math.random());
    }

    const linePositions: number[] = [];
    const lineSeeds: number[] = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      let connections = 0;
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (connections >= 3) break;
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 3.4) {
          linePositions.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
          lineSeeds.push(nodeSeeds[i], nodeSeeds[j]);
          connections++;
        }
      }
    }

    const constellationGeo = new THREE.BufferGeometry();
    constellationGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    constellationGeo.setAttribute(
      'aSeed',
      new THREE.Float32BufferAttribute(lineSeeds, 1)
    );

    const constellationUniforms = {
      uTime: particleUniforms.uTime,
      uSpeed: particleUniforms.uSpeed,
      uVortex: particleUniforms.uVortex,
      uScroll: particleUniforms.uScroll,
      uMouse: particleUniforms.uMouse,
      uHalfExtent: particleUniforms.uHalfExtent,
      uShocks: particleUniforms.uShocks,
      uColorVolt: particleUniforms.uColorVolt,
      uColorSignal: particleUniforms.uColorSignal,
      uConstellationGlow: { value: shaderConfig.constellationGlow },
      uAudio: particleUniforms.uAudio,
      uMatrixMode: particleUniforms.uMatrixMode,
    };

    const constellationMat = new THREE.ShaderMaterial({
      vertexShader: CONSTELLATION_VERTEX_SHADER,
      fragmentShader: CONSTELLATION_FRAGMENT_SHADER,
      uniforms: constellationUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const constellationLines = new THREE.LineSegments(
      constellationGeo,
      constellationMat
    );
    scene.add(constellationLines);

    // 3. Single-Draw-Call 3D Perspective Cyber Wave Horizon Grid
    const gridGeo = new THREE.PlaneGeometry(42, 24, 72, 40);
    const gridUniforms = {
      uTime: particleUniforms.uTime,
      uScroll: particleUniforms.uScroll,
      uSpeed: particleUniforms.uSpeed,
      uColorVolt: particleUniforms.uColorVolt,
      uColorSignal: particleUniforms.uColorSignal,
      uGridOpacity: { value: shaderConfig.horizonGridOpacity },
      uAudio: particleUniforms.uAudio,
      uMatrixMode: particleUniforms.uMatrixMode,
    };
    const gridMat = new THREE.ShaderMaterial({
      vertexShader: GRID_VERTEX_SHADER,
      fragmentShader: GRID_FRAGMENT_SHADER,
      uniforms: gridUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.set(0, -4.4, -3.5);
    gridMesh.rotation.x = -Math.PI * 0.42;
    scene.add(gridMesh);

    // 4. 40 Floating Metallic Chrome Crystals
    const shardCount = 40;
    const shardGeo = new THREE.OctahedronGeometry(0.32, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.92,
      roughness: 0.12,
      transparent: true,
      opacity: 0.72,
    });

    const shardGroup = new THREE.Group();
    const shards: THREE.Mesh[] = [];

    for (let i = 0; i < shardCount; i++) {
      const shard = new THREE.Mesh(shardGeo, shardMat);
      shard.position.set(
        (Math.random() - 0.5) * 19,
        (Math.random() - 0.5) * 17,
        (Math.random() - 0.5) * 11 - 2
      );
      shard.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      const s = Math.random() * 0.75 + 0.35;
      shard.scale.set(s, s * 0.42, s);
      shards.push(shard);
      shardGroup.add(shard);
    }
    scene.add(shardGroup);

    // 5. Dynamic Point Lights Synced to Active Color Theme
    const voltLight = new THREE.PointLight(0x8b7cff, 2.2, 24);
    voltLight.position.set(3, 4, 5);
    scene.add(voltLight);

    const signalLight = new THREE.PointLight(0x5be2ee, 2.4, 24);
    signalLight.position.set(-4, 3, 3);
    scene.add(signalLight);

    const flareLight = new THREE.PointLight(0xff4fd8, 2.2, 24);
    flareLight.position.set(4, -3, 3);
    scene.add(flareLight);

    const applyTheme = () => {
      const cVolt = themeColor('volt');
      const cSignal = themeColor('signal');
      const cFlare = themeColor('flare');
      voltLight.color.copy(cVolt);
      signalLight.color.copy(cSignal);
      flareLight.color.copy(cFlare);
      particleUniforms.uColorVolt.value.copy(cVolt);
      particleUniforms.uColorSignal.value.copy(cSignal);
      particleUniforms.uColorFlare.value.copy(cFlare);
    };
    applyTheme();
    const offTheme = onThemeChange(applyTheme);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Mouse Coordinates, Hold-to-Charge Black Hole & Global Shockwave Listener
    let targetMouseX = 0;
    let targetMouseY = 0;
    let isHoldingBlackHole = false;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    let skipNextClick = false;
    let currentCharge = 0;
    const clock = new THREE.Clock();

    // Cache page height on resize to eliminate per-frame layout thrashing
    let cachedMaxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );

    const onPointerMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const pushShock = (nx: number, ny: number, strength = 1.0) => {
      if (reduceMotion.matches) return;
      const slot = shocksUniform[shockIdx % 4];
      slot.set(nx, ny, clock.getElapsedTime(), strength);
      shockIdx++;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        e.pointerType !== 'mouse' ||
        e.button !== 0 ||
        !shaderConfig.blackHoleEnabled ||
        reduceMotion.matches
      ) {
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          'a,button,input,textarea,[role="button"],[role="link"],[role="dialog"],[data-cursor]'
        )
      ) {
        return;
      }
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      holdTimer = setTimeout(() => {
        isHoldingBlackHole = true;
      }, 170);
    };

    const releaseBlackHole = () => {
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
      if (isHoldingBlackHole) {
        isHoldingBlackHole = false;
        if (currentCharge > 0.15) {
          skipNextClick = true;
          soundFx.playSupernova();
          pushShock(targetMouseX, targetMouseY, 1.4 + currentCharge * 2.4);
        }
      }
      soundFx.setBlackHoleCharge(0);
    };

    const onWindowClick = (e: MouseEvent) => {
      if (skipNextClick) {
        skipNextClick = false;
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest('input,textarea,[role="dialog"]')) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pushShock(nx, ny, 0.95);
    };

    const onSynapseShock = (e: Event) => {
      const custom = e as CustomEvent<ShockEventDetail>;
      if (custom.detail) {
        pushShock(custom.detail.nx, custom.detail.ny, custom.detail.strength);
      }
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', releaseBlackHole, { passive: true });
    window.addEventListener('pointercancel', releaseBlackHole, { passive: true });
    window.addEventListener('click', onWindowClick, { passive: true });
    window.addEventListener('synapse:shock', onSynapseShock);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      particleUniforms.uHalfExtent.value.copy(computeHalfExtent());
      cachedMaxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
    };
    window.addEventListener('resize', onResize);

    // Scene Director: the section crossing the viewport's middle band becomes active
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) shaderConfig.activeSection = e.target.id;
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    Object.keys(SCENES).forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
    const sceneMix = [1, 1, 1, 1];

    let smoothVel = 0;
    let smoothedMs = 16.6;
    let slowFramesCount = 0;
    let fastFramesCount = 0;

    const loop = ({ delta }: { delta: number }) => {
      if (document.hidden) return;
      const dt = Math.min(delta / 1000, 0.1);
      const elapsedTime = reduceMotion.matches ? 0 : clock.getElapsedTime();

      // --- 1. Frame-rate Governor & Telemetry ---
      const deltaMs = delta;
      smoothedMs = smoothedMs * 0.93 + deltaMs * 0.07;
      const currentFps = 1000 / Math.max(deltaMs, 1);
      shaderConfig.fps = currentFps;
      shaderConfig.frameTimeMs = smoothedMs;
      shaderConfig.drawCalls = renderer.info.render.calls;
      shaderConfig.triangles = renderer.info.render.triangles;

      // Quality tier step-down / step-up
      if (smoothedMs > 25.0) {
        slowFramesCount++;
        fastFramesCount = 0;
        if (slowFramesCount > 50) {
          slowFramesCount = 0;
          if (shaderConfig.tier === 'ultra') {
            shaderConfig.tier = 'high';
            renderer.setPixelRatio(1.0);
          } else if (shaderConfig.tier === 'high') {
            shaderConfig.tier = 'eco';
            renderer.setPixelRatio(0.85);
            particleGeo.setDrawRange(0, 4800);
            constellationLines.visible = false;
          }
        }
      } else if (smoothedMs < 18.0) {
        fastFramesCount++;
        slowFramesCount = 0;
        if (fastFramesCount > 120) {
          fastFramesCount = 0;
          if (shaderConfig.tier === 'eco') {
            shaderConfig.tier = 'high';
            renderer.setPixelRatio(1.0);
            particleGeo.setDrawRange(0, PARTICLE_COUNT);
            constellationLines.visible = true;
          } else if (shaderConfig.tier === 'high') {
            shaderConfig.tier = 'ultra';
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
          }
        }
      }

      // --- 2. Read Real-time Audio Spectrum Bands ---
      const bands = soundFx.getAudioBands();
      shaderConfig.audioReactive = bands;
      particleUniforms.uAudio.value.set(bands.low, bands.mid, bands.high);

      // Matrix mode toggle
      particleUniforms.uMatrixMode.value = shaderConfig.matrixMode ? 1.0 : 0.0;

      // Sync live playground uniforms without React re-renders
      particleUniforms.uTime.value = elapsedTime;
      const sceneTarget = SCENES[shaderConfig.activeSection] ?? SCENES.hero;
      for (let i = 0; i < 4; i++) {
        sceneMix[i] = THREE.MathUtils.damp(sceneMix[i], sceneTarget[i], 1.8, dt);
      }
      particleUniforms.uVortex.value = shaderConfig.vortexStrength * sceneMix[0];
      particleUniforms.uSpeed.value = shaderConfig.particleSpeed * sceneMix[1];
      constellationUniforms.uConstellationGlow.value =
        shaderConfig.constellationGlow * sceneMix[2];
      gridUniforms.uGridOpacity.value = shaderConfig.horizonGridOpacity * sceneMix[3];

      // Ramp or decay Black Hole Singularity charge + Audio sweep
      currentCharge = THREE.MathUtils.damp(
        currentCharge,
        isHoldingBlackHole ? 1.0 : 0.0,
        isHoldingBlackHole ? 3.2 : 7.5,
        dt
      );
      particleUniforms.uCharge.value = currentCharge;
      if (isHoldingBlackHole) {
        soundFx.setBlackHoleCharge(currentCharge);
      }

      // Smooth mouse NDC
      particleUniforms.uMouse.value.x = THREE.MathUtils.damp(
        particleUniforms.uMouse.value.x,
        targetMouseX,
        8,
        dt
      );
      particleUniforms.uMouse.value.y = THREE.MathUtils.damp(
        particleUniforms.uMouse.value.y,
        targetMouseY,
        8,
        dt
      );

      // Read page scroll progress using cached height (zero layout thrashing)
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const scrollP = Math.min(Math.max(scrollY / cachedMaxScroll, 0), 1);
      particleUniforms.uScroll.value = scrollP;

      const lenis = getLenis();
      const rawVel = lenis && !reduceMotion.matches ? lenis.velocity : 0;

      // Play soft ambient arpeggio notes when scrolling fast
      if (Math.abs(rawVel) > 160) {
        soundFx.triggerScrollArp(rawVel);
      }

      smoothVel = THREE.MathUtils.damp(
        smoothVel,
        THREE.MathUtils.clamp(
          rawVel * 0.045 * shaderConfig.warpMultiplier,
          -3.2,
          3.2
        ),
        6,
        dt
      );
      particleUniforms.uScrollVel.value = smoothVel;

      // Camera parallax
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        targetMouseX * 0.55,
        3.5,
        dt
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        targetMouseY * 0.45,
        3.5,
        dt
      );
      camera.lookAt(0, 0, 0);

      // Orbit metallic shards
      shardGroup.rotation.y =
        elapsedTime * 0.06 * shaderConfig.particleSpeed + scrollP * Math.PI * 1.2;
      shardGroup.rotation.x = Math.sin(elapsedTime * 0.15) * 0.12;
      for (let i = 0; i < shards.length; i++) {
        const shard = shards[i];
        shard.rotation.x += dt * 0.4 * (i % 2 === 0 ? 1 : -1);
        shard.rotation.y += dt * 0.5;
      }

      renderer.render(scene, camera);
    };

    frame.render(loop, true);

    return () => {
      cancelFrame(loop);
      sectionObserver.disconnect();
      offTheme();
      if (holdTimer) clearTimeout(holdTimer);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', releaseBlackHole);
      window.removeEventListener('pointercancel', releaseBlackHole);
      window.removeEventListener('click', onWindowClick);
      window.removeEventListener('synapse:shock', onSynapseShock);
      window.removeEventListener('resize', onResize);

      envTexture.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      constellationGeo.dispose();
      constellationMat.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      shardGeo.dispose();
      shardMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 bg-transparent"
      aria-hidden="true"
    />
  );
};
