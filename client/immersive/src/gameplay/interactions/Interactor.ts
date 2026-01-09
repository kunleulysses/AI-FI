import * as THREE from 'three';
import { InputManager } from '../../core/Input';

interface InteractionData {
  object: THREE.Object3D;
  prompt: string;
  onActivate: () => void;
}

export class Interactor {
  private raycaster = new THREE.Raycaster();
  private targets = new Map<string, InteractionData>();
  private currentPrompt: string | null = null;

  addTarget(mesh: THREE.Object3D, config: Omit<InteractionData, 'object'>) { // Changed parameter name and type
    this.targets.set(mesh.uuid, { ...config, object: mesh }); // Store uuid as key and include object in data
  }

  removeTarget(mesh: THREE.Object3D) {
    this.targets.delete(mesh.uuid);
  }

  update(input: InputManager, camera: THREE.Camera) {
    // 1. Raycast
    this.raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);

    // We need to raycast against the actual objects, not the UUID strings
    const candidates = Array.from(this.targets.values()).map(data => data.object);
    const intersections = this.raycaster.intersectObjects(candidates, false);

    if (intersections.length > 0) {
      const hit = intersections[0].object;
      const data = this.targets.get(hit.uuid);

      if (data && intersections[0].distance < 5) {

        // Show Prompt
        if (this.currentPrompt !== data.prompt) {
          this.currentPrompt = data.prompt;
          import('../../core/events/EventBus').then(({ eventBus }) => {
            eventBus.emit('interaction:prompt', { text: data.prompt });
          });
        }

        // Handle Input
        if (input.consumePress('KeyE')) {
          data.onActivate();
          import('../../core/events/EventBus').then(({ eventBus }) => {
            eventBus.emit('interaction:clear', undefined);
          });
          this.currentPrompt = null;
        }
        return;
      }
    }
    if (this.currentPrompt) {
      import('../../core/events/EventBus').then(({ eventBus }) => {
        eventBus.emit('interaction:clear', undefined);
      });
      this.currentPrompt = null;
    }
  }
}
