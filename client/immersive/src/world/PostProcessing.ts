import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export class PostProcessing {
    private composer: EffectComposer;
    private bloomPass: UnrealBloomPass;

    constructor(
        renderer: THREE.WebGLRenderer,
        scene: THREE.Scene,
        camera: THREE.PerspectiveCamera
    ) {
        this.composer = new EffectComposer(renderer);
        this.composer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap pixel ratio for performance

        // 1. Render Pass (Base Scene)
        const renderPass = new RenderPass(scene, camera);
        this.composer.addPass(renderPass);

        // 2. Unreal Bloom Pass (Glow)
        // Resolution, Strength, Radius, Threshold
        const resolution = new THREE.Vector2(window.innerWidth, window.innerHeight);
        this.bloomPass = new UnrealBloomPass(resolution, 1.5, 0.4, 0.85);
        this.bloomPass.strength = 0.8; // Intensity of glow
        this.bloomPass.radius = 0.3;   // Spread of glow
        this.bloomPass.threshold = 0.2; // Brightness threshold to trigger glow
        this.composer.addPass(this.bloomPass);

        // 3. Output Pass (Tone Mapping & Color Correction)
        // Handles ACES Filmic Tone Mapping automatically if renderer uses it
        const outputPass = new OutputPass();
        this.composer.addPass(outputPass);

        // Configure Renderer for Cinematic Look
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.0;
    }

    setSize(width: number, height: number) {
        this.composer.setSize(width, height);
        this.bloomPass.resolution.set(width, height);
    }

    render() {
        this.composer.render();
    }

    // Dynamic adjustment based on world state (e.g. high coherence = more bloom)
    setBloomStrength(strength: number) {
        this.bloomPass.strength = strength;
    }
}
