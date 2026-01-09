import * as THREE from 'three';
import { PlayerController } from './PlayerController';
import { InputManager } from '../../core/Input';

export class CameraRig {
  public yaw = Math.PI;
  private pitch = -0.3;
  private distance = 14;
  private target = new THREE.Vector3(); // This `target` is a Vector3 for camera look-at position

  private camera: THREE.PerspectiveCamera;
  private player: PlayerController; // Renamed from 'target' in the instruction to avoid conflict with the Vector3 'target'

  constructor(camera: THREE.PerspectiveCamera, player: PlayerController) { // Renamed from 'target' in the instruction
    this.camera = camera;
    this.player = player; // Renamed from 'target' in the instruction
  }

  update(dt: number, input: InputManager) {
    const mouse = input.consumeMouseDelta();
    const sensitivity = 0.002;
    this.yaw -= mouse.x * sensitivity;
    this.pitch = THREE.MathUtils.clamp(this.pitch - mouse.y * sensitivity, -1.2, 0.2);

    const offset = new THREE.Vector3(
      Math.sin(this.yaw) * Math.cos(this.pitch),
      Math.sin(this.pitch),
      Math.cos(this.yaw) * Math.cos(this.pitch)
    ).multiplyScalar(this.distance);

    this.target.copy(this.player.object.position);
    const desired = this.target.clone().add(offset);
    this.camera.position.lerp(desired, 1 - Math.pow(0.001, dt));
    this.camera.lookAt(this.target);
  }

  getYaw() {
    return this.yaw;
  }
}
