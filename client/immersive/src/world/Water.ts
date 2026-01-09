import * as THREE from 'three';

export class Water {
  private mesh: THREE.Mesh;
  private material: THREE.ShaderMaterial;
  private time = 0;
  private targetColor = new THREE.Color(0x3a7bd5);
  private currentColor = new THREE.Color(0x3a7bd5);

  constructor(scene: THREE.Scene) {
    const geometry = new THREE.PlaneGeometry(120, 120, 64, 64);
    geometry.rotateX(-Math.PI / 2);

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0x3a7bd5) }
      },
      transparent: true,
      vertexShader: `
        uniform float uTime;
        varying float vElevation;
        void main() {
          vec3 pos = position;
          float wave = sin(pos.x * 0.15 + uTime * 2.0) * 0.2;
          wave += cos(pos.y * 0.1 + uTime * 1.5) * 0.15;
          pos.y += wave;
          vElevation = wave;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vElevation;
        void main() {
          float alpha = 0.5 + vElevation * 2.0;
          gl_FragColor = vec4(uColor, clamp(alpha, 0.3, 0.8));
        }
      `
    });
    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.position.set(0, 0.05, -20);
    scene.add(this.mesh);
  }

  update(dt: number) {
    this.time += dt;
    this.material.uniforms.uTime.value = this.time;
    this.currentColor.lerp(this.targetColor, dt * 0.5);
    this.material.uniforms.uColor.value.copy(this.currentColor);
  }

  setResonance(amount: number) {
    const clamped = THREE.MathUtils.clamp(amount, 0, 1);
    this.targetColor.setHSL(0.55 - clamped * 0.2, 0.7, 0.5 + clamped * 0.2);
  }

  setMoodColor(hex: number) {
    this.targetColor.set(hex);
  }
}
