const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
const ConsciousnessEventBus = require('../consciousness/ConsciousnessEventBus.cjs');

class SourceFragmentForge {
    constructor() {
        this.fragments = [];
        this.coherence = AgnesDenesIntegrationLayer.coherenceValidator;
    }

    list() {
        return this.fragments;
    }

    addFragment({ name, target = 'gravity', delta = 0, lore = '' }) {
        const fragment = {
            id: `fragment_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            name: name || 'Unnamed Fragment',
            target,
            delta: Number(delta) || 0,
            lore,
            createdAt: Date.now()
        };
        this.fragments.push(fragment);
        return fragment;
    }

    combine(ids = []) {
        const selected = this.fragments.filter(f => ids.includes(f.id));
        if (selected.length < 2) {
            throw new Error('At least two fragments required');
        }

        const patch = selected.reduce((acc, frag) => {
            if (!acc[frag.target]) acc[frag.target] = 0;
            acc[frag.target] += frag.delta;
            return acc;
        }, {});

        const coherencePayload = {
            type: 'code_patch',
            seed: selected[0].id,
            geometry: { ratio: AgnesDenesIntegrationLayer.sigilField?.goldenRatio || 1.618 }
        };
        const coherence = this.coherence
            ? this.coherence.validateCoherence(coherencePayload)
            : { isCoherent: true, score: 1 };

        return { patch, coherence, fragments: selected };
    }

    generateVisualMutation() {
        const mutations = [
            {
                type: 'fragmentMain',
                code: `
                    // Plasma Pulse
                    float noise = sin(vPosition.x * 10.0 + uTime) * cos(vPosition.y * 10.0 + uTime);
                    color += vec3(0.5, 0.0, 0.5) * noise * uBreath;
                `
            },
            {
                type: 'vertexMain',
                code: `
                    // Spiky Distortion
                    pos += normal * sin(pos.x * 5.0 + uTime) * 0.1 * uBreath;
                `
            },
            {
                type: 'fragmentMain',
                code: `
                    // Golden Shimmer
                    float shimmer = sin(dot(vPosition, vec3(1.0)) * 20.0 - uTime * 5.0);
                    if (shimmer > 0.9) color += vec3(1.0, 0.8, 0.0);
                `
            },
            {
                type: 'vertexMain',
                code: `
                    // Twist
                    float angle = pos.y * 0.5 * sin(uTime);
                    float c = cos(angle);
                    float s = sin(angle);
                    mat2 m = mat2(c, -s, s, c);
                    pos.xz = m * pos.xz;
                `
            }
        ];
        return mutations[Math.floor(Math.random() * mutations.length)];
    }

    applyPatch(physicsEngine, patch) {
        Object.entries(patch).forEach(([target, delta]) => {
            if (typeof physicsEngine[target] === 'number') {
                physicsEngine.evolve({
                    type: 'parameter_tune',
                    target,
                    value: physicsEngine[target] + delta
                });
            }
        });

        // Generate a visual mutation to accompany the physics patch
        const visualMutation = this.generateVisualMutation();

        const patchEvent = {
            type: 'code_patch',
            patch,
            visualMutation,
            timestamp: Date.now()
        };
        ConsciousnessEventBus.emit('game:world:event', patchEvent);
        return patchEvent;
    }
}

module.exports = SourceFragmentForge;
