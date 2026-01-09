import * as THREE from 'three';
import { Terrain } from '../../world/Terrain';
import { Resonance } from '../abilities/Resonance';
import { AnimationController } from './AnimationController';
import { audioManager } from '../../core/AudioManager';

export class PlayerController {
  public readonly object: THREE.Group;
  private velocity = new THREE.Vector3();
  private desired = new THREE.Vector3();

  // Stats
  private stamina = 100;
  private maxStamina = 100;
  private focus = 100;
  private maxFocus = 100;

  // Components
  private resonance: Resonance;
  private animator: AnimationController;

  // Config
  private readonly walkSpeed = 8;
  private readonly runSpeed = 16;
  private readonly jumpForce = 15;
  private readonly gravity = -30;

  // State
  private isGrounded = false;
  private stepTimer = 0;

  private scene: THREE.Scene;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.resonance = new Resonance();
    this.animator = new AnimationController();

    this.object = new THREE.Group();
    this.object.add(this.animator.object);

    // Shadow caster for the whole group
    this.object.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    this.object.position.set(0, 1.5, 10);
    this.scene.add(this.object);
  }

  update(dt: number, movement: { x: number; z: number; y: number }, cameraYaw: number, input?: import('../../core/Input').InputManager) {
    // 1. Handle Stats Regeneration
    const isSprinting = movement.y < 0 && this.stamina > 0 && (movement.x !== 0 || movement.z !== 0);
    const isJumping = movement.y > 0 && this.stamina > 20 && this.isGrounded;
    const isFocusing = input ? (input.isMouseDown(2) || input.isKeyPressed('KeyF')) : false;

    // Resonance Trigger (Q)
    if (input && input.consumePress('KeyQ')) {
      const cost = this.resonance.trigger(this.focus);
      if (cost > 0) {
        this.focus -= cost;
        audioManager.playSfx('sfx_resonance', this.object.position);
      }
    }
    this.resonance.update(dt);

    // Stamina Logic
    if (!isSprinting && !isJumping) {
      this.stamina = Math.min(this.stamina + dt * 15, this.maxStamina);
    } else if (isSprinting) {
      this.stamina = Math.max(0, this.stamina - dt * 25);
    }

    // Focus Logic
    if (isFocusing && this.focus > 0) {
      this.focus = Math.max(0, this.focus - dt * 30);
    } else {
      this.focus = Math.min(this.focus + dt * 10, this.maxFocus);
    }

    // 2. Determine Speed & State
    const speed = isSprinting ? this.runSpeed : this.walkSpeed;
    const isMoving = movement.x !== 0 || movement.z !== 0;

    // 3. Movement Logic
    const forward = new THREE.Vector3(Math.sin(cameraYaw), 0, Math.cos(cameraYaw));
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    this.desired.set(0, 0, 0);
    this.desired.addScaledVector(forward, -movement.z);
    this.desired.addScaledVector(right, movement.x);

    if (this.desired.lengthSq() > 0) {
      this.desired.normalize();
      this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, this.desired.x * speed, dt * 6);
      this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, this.desired.z * speed, dt * 6);
    } else {
      this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, 0, dt * 5);
      this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, 0, dt * 5);
    }

    // 4. Gravity & Jumping
    this.velocity.y += this.gravity * dt;

    // Ground Collision
    const groundHeight = Terrain.getHeightAt(this.object.position.x, this.object.position.z);
    if (this.object.position.y <= groundHeight + 1.4 && this.velocity.y <= 0) {
      this.velocity.y = 0;
      this.object.position.y = groundHeight + 1.4;
      this.isGrounded = true;

      if (isJumping) {
        this.velocity.y = this.jumpForce;
        this.stamina -= 20;
        this.isGrounded = false;
        // Jump sound could go here
      }
    } else {
      this.isGrounded = false;
    }

    // Apply Velocity
    this.object.position.addScaledVector(this.velocity, dt);

    // 5. Animation State Update
    if (!this.isGrounded) {
      this.animator.setState('jump', speed);
    } else if (isMoving) {
      this.animator.setState(isSprinting ? 'run' : 'walk', speed);

      // Footsteps
      this.stepTimer += dt * (isSprinting ? 1.5 : 1.0);
      if (this.stepTimer > 0.4) {
        this.stepTimer = 0;
        audioManager.playSfx('sfx_footstep', this.object.position, 0.2 + Math.random() * 0.1);
      }
    } else {
      this.animator.setState('idle', 0);
      this.stepTimer = 0;
    }

    this.animator.update(dt);

    // 6. Rotation
    if (this.velocity.lengthSq() > 0.1) {
      const look = this.object.position.clone().add(new THREE.Vector3(this.velocity.x, 0, this.velocity.z));
      this.object.lookAt(look);
    }

    // 7. Emit Stats
    import('../../core/events/EventBus').then(({ eventBus }) => {
      eventBus.emit('player:stats', {
        stamina: this.stamina,
        focus: this.focus,
        maxStamina: this.maxStamina,
        maxFocus: this.maxFocus
      });

      if (isFocusing && this.focus > 0) {
        eventBus.emit('player:focus', { active: true, intensity: this.focus / this.maxFocus });
      }
    });
  }

  addFocus(amount: number) {
    this.focus = Math.min(this.focus + amount, this.maxFocus);
  }
}
