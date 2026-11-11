// Zero-re-render shared configuration and event bus for the WebGL Background & ChromeStar
export type StarShapeId = 0 | 1 | 2; // 0 = Synapse Star, 1 = Quantum Torus, 2 = Hyper Crystal
export type QualityTier = 'ultra' | 'high' | 'eco';

export interface ShaderConfigState {
  particleSpeed: number;
  vortexStrength: number;
  constellationGlow: number;
  warpMultiplier: number;
  horizonGridOpacity: number;
  blackHoleEnabled: boolean;
  starShape: StarShapeId;
  starWireframe: boolean;
  starSpinBoost: number;
  starIridescence: number;
  // Performance and telemetry
  tier: QualityTier;
  fps: number;
  frameTimeMs: number;
  drawCalls: number;
  triangles: number;
  perfHudOpen: boolean;
  // Synapse Audio Reactive Engine
  audioReactive: {
    low: number;
    mid: number;
    high: number;
  };
  ambientDroneEnabled: boolean;
  // Scene Director & Matrix Mode
  activeSection: string;
  matrixMode: boolean;
}

export const shaderConfig: ShaderConfigState = {
  particleSpeed: 1.0,
  vortexStrength: 1.2,
  constellationGlow: 1.15,
  warpMultiplier: 1.5,
  horizonGridOpacity: 0.55,
  blackHoleEnabled: true,
  starShape: 0,
  starWireframe: false,
  starSpinBoost: 1.0,
  starIridescence: 0.65,
  tier: 'ultra',
  fps: 60,
  frameTimeMs: 16.6,
  drawCalls: 4,
  triangles: 12000,
  perfHudOpen: false,
  audioReactive: { low: 0, mid: 0, high: 0 },
  ambientDroneEnabled: false,
  activeSection: 'hero',
  matrixMode: false,
};

/** Terminal/Matrix Mode: single entry point so shader branch, html phosphor class & TerminalOverlay stay in sync */
export function setMatrixMode(on: boolean): void {
  shaderConfig.matrixMode = on;
  document.documentElement.classList.toggle('matrix-mode', on);
  window.dispatchEvent(new Event('synapse:toggle-matrix'));
}

export interface ShockEventDetail {
  nx: number; // Normalized screen X (-1 to 1)
  ny: number; // Normalized screen Y (-1 to 1)
  strength: number;
}

export function triggerShockwave(
  clientX?: number,
  clientY?: number,
  strength = 1.0
): void {
  if (typeof window === 'undefined') return;
  const x = clientX ?? window.innerWidth / 2;
  const y = clientY ?? window.innerHeight / 2;
  const nx = (x / window.innerWidth) * 2 - 1;
  const ny = -(y / window.innerHeight) * 2 + 1;

  window.dispatchEvent(
    new CustomEvent<ShockEventDetail>('synapse:shock', {
      detail: { nx, ny, strength },
    })
  );
}
