import * as THREE from 'three';

const vertexShader = `
varying vec3 vWorldPosition;
void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 bottomColor;
uniform sampler2D skyTexture;
uniform float useTexture;
varying vec3 vWorldPosition;
void main() {
  float h = normalize(vWorldPosition).y * 0.5 + 0.5;
  vec3 sky = mix(bottomColor, horizonColor, smoothstep(0.0, 0.5, h));
  sky = mix(sky, topColor, smoothstep(0.5, 1.0, h));
  
  if (useTexture > 0.5) {
    // Simple spherical mapping
    vec3 dir = normalize(vWorldPosition);
    float u = 0.5 + atan(dir.z, dir.x) / (2.0 * 3.14159);
    float v = 0.5 - asin(dir.y) / 3.14159;
    vec4 texColor = texture2D(skyTexture, vec2(u, v));
    sky = mix(sky, texColor.rgb, 0.8); // Blend texture with procedural base
  }
  
  gl_FragColor = vec4(sky, 1.0);
}
`;

export class SkyDome {
  private mesh: THREE.Mesh;
  private uniforms: Record<string, THREE.IUniform>;
  private time = 0;
  private externalPhase = 0.5;
  private blendStrength = 0.6;
  private moodStrength = 0;
  private moodTop = new THREE.Color(0x225588);
  private moodHorizon = new THREE.Color(0xffc266);
  private moodBottom = new THREE.Color(0x110b1c);
  private textureLoader = new THREE.TextureLoader();

  constructor(scene: THREE.Scene) {
    const geometry = new THREE.SphereGeometry(400, 32, 15);
    this.uniforms = {
      topColor: { value: new THREE.Color(0x225588) },
      horizonColor: { value: new THREE.Color(0xffc266) },
      bottomColor: { value: new THREE.Color(0x110b1c) },
      skyTexture: { value: null },
      useTexture: { value: 0.0 }
    };
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader,
      fragmentShader,
      side: THREE.BackSide
    });
    this.mesh = new THREE.Mesh(geometry, material);
    scene.add(this.mesh);
  }

  update(dt: number) {
    this.time += dt * 0.02;
    const base = (Math.sin(this.time) + 1) / 2;
    const phase = THREE.MathUtils.lerp(base, this.externalPhase, this.blendStrength);
    const night = 1 - phase;
    const top = new THREE.Color().setHSL(0.55 - phase * 0.18, 0.6, 0.7);
    const horizon = new THREE.Color().setHSL(0.08 + night * 0.4, 0.5, 0.6);
    const bottom = new THREE.Color().setHSL(0.6, 0.4, 0.1 + phase * 0.2);

    if (this.moodStrength > 0.001) {
      top.lerp(this.moodTop, this.moodStrength);
      horizon.lerp(this.moodHorizon, this.moodStrength);
      bottom.lerp(this.moodBottom, this.moodStrength);
      this.moodStrength = THREE.MathUtils.lerp(this.moodStrength, 0, dt * 0.6);
    }

    this.uniforms.topColor.value.copy(top);
    this.uniforms.horizonColor.value.copy(horizon);
    this.uniforms.bottomColor.value.copy(bottom);
  }

  setCyclePhase(phase: number) {
    this.externalPhase = THREE.MathUtils.clamp(phase, 0, 1);
  }

  setBlend(strength: number) {
    this.blendStrength = THREE.MathUtils.clamp(strength, 0, 1);
  }

  setMoodColors(topHex: number, horizonHex: number, bottomHex: number, intensity = 0.8) {
    this.moodTop.set(topHex);
    this.moodHorizon.set(horizonHex);
    this.moodBottom.set(bottomHex);
    this.moodStrength = intensity;
  }

  setTexture(url: string, isVideo: boolean = false) {
    if (isVideo) {
      const video = document.createElement('video');
      video.src = url;
      video.loop = true;
      video.muted = true;
      video.crossOrigin = 'anonymous';
      video.play();

      const texture = new THREE.VideoTexture(video);
      this.uniforms.skyTexture.value = texture;
      this.uniforms.useTexture.value = 1.0;
      console.log('[SkyDome] 🎥 Applied video skybox:', url);
    } else {
      this.textureLoader.load(url, (texture) => {
        this.uniforms.skyTexture.value = texture;
        this.uniforms.useTexture.value = 1.0;
        console.log('[SkyDome] 🖼️ Applied image skybox:', url);
      }, undefined, (err) => {
        console.warn('[SkyDome] Failed to load skybox:', err);
        this.uniforms.useTexture.value = 0.0;
      });
    }
  }
}
