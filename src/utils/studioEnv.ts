import * as THREE from 'three';

// Studio light-box baked into a PMREM env map — provides 360-degree liquid chrome reflections
export const createStudioEnv = (renderer: THREE.WebGLRenderer) => {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  // Subtle ambient floor/horizon tone so reflections never hit pure black void
  envScene.background = new THREE.Color(0x130e26);

  // Studio light panels: Overhead key, ground bounce, side lavenders, back sky rim, and front kicker
  const panels: [number, number, [number, number, number]][] = [
    [0xffffff, 16, [0, 12, 6]],
    [0xffffff, 12, [0, -10, 6]],
    [0xc4b5fd, 14, [-10, -2, 5]],
    [0xa855f7, 14, [10, 2, -4]],
    [0x38bdf8, 10, [-6, 8, -6]],
    [0xffffff, 8, [0, 0, 10]],
  ];
  for (const [color, size, pos] of panels) {
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(size, size),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    panel.position.set(...pos);
    panel.lookAt(0, 0, 0);
    envScene.add(panel);
  }
  const texture = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();
  envScene.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      o.material.dispose();
    }
  });
  return texture;
};
