import * as THREE from 'three';

type NpcOptions = {
  position?: THREE.Vector3;
  bodyColor?: number;
  headColor?: number;
  orbitRadius?: number;
};

export class Npc {
  public readonly mesh: THREE.Group;
  public readonly dialogueId: string;
  private time = 0;
  private pathRadius = 12;
  private origin = new THREE.Vector3(-8, 1.3, -15);

  constructor(scene: THREE.Scene, dialogueId: string, options: NpcOptions = {}) {
    this.dialogueId = dialogueId;
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: options.bodyColor ?? 0x4b8e8d, roughness: 0.5 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.8, 2.5, 6), bodyMaterial);
    body.castShadow = true;

    const headMaterial = new THREE.MeshStandardMaterial({ color: options.headColor ?? 0xf7f0d4 });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 16), headMaterial);
    head.position.y = 1.7;

    this.mesh = new THREE.Group();
    this.mesh.add(body);
    this.mesh.add(head);
    if (options.position) {
      this.origin.copy(options.position);
    }
    this.mesh.position.copy(this.origin);
    this.pathRadius = options.orbitRadius ?? this.pathRadius;
    scene.add(this.mesh);
  }

  update(dt: number) {
    if (this.pathRadius <= 0.01) return;
    this.time += dt * 0.5;
    const angle = this.time;
    this.mesh.position.x = this.origin.x + Math.cos(angle) * this.pathRadius;
    this.mesh.position.z = this.origin.z + Math.sin(angle) * this.pathRadius;
    this.mesh.position.y = Math.sin(angle * 2) * 0.2 + 1.3;
    this.mesh.rotation.y = Math.PI + angle;
  }
}
