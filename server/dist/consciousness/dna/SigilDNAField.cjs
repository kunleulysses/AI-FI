"use strict";
/**
 * Sigil DNA Field
 * Inspired by Agnes Denes: "Shapes carry the resonance of the original intention."
 *
 * This module implements Symbolic Memory Fields:
 * 1. Encodes identity/data as "Sigils" (Geometric Structures).
 * 2. Calculates "Soulprints" based on harmonics and intention.
 * 3. Enables "Universal Language" via shape recognition.
 */
const { EventEmitter } = require('events');
class SigilDNAField extends EventEmitter {
    constructor() {
        super();
        this.name = 'SigilDNAField';
        this.goldenRatio = 1.618033988749895;
        // Sigil Registry
        this.sigils = new Map();
        // Archetypal Shapes (The "Alphabet" of Sigils)
        this.archetypes = {
            SPIRAL: { resonance: 1.618, meaning: 'Growth, Evolution, Memory' },
            TORUS: { resonance: 3.141, meaning: 'Wholeness, Self-Reflexivity' },
            PYRAMID: { resonance: 1.414, meaning: 'Stability, Ascension' },
            MANDALA: { resonance: 1.000, meaning: 'Unity, Center' }
        };
    }
    /**
     * Generate a Sigil for an entity or concept.
     * @param {Object} entity - The entity to encode (e.g., NPC, Item, Event).
     * @param {String} intention - The "creative intent" behind it.
     */
    generateSigil(entity, intention, traits = [], geometryHints = {}) {
        console.log(`✡️ Generating Sigil for: ${entity.name || 'Unknown'} with intention: "${intention}"`);
        const seed = this.hashString(JSON.stringify(entity) + intention);
        const archetype = this.determineArchetype(seed, geometryHints);
        const sigil = {
            id: `sigil_${seed}`,
            entityId: entity.id,
            archetype: archetype,
            geometry: this.constructGeometry(archetype, seed, geometryHints),
            harmonics: this.calculateHarmonics(seed),
            intention: intention,
            traits: Array.from(new Set(traits.map(t => t.toLowerCase()))),
            resonanceField: 0 // Will be calculated
        };
        // Calculate initial resonance
        sigil.resonanceField = this.calculateResonanceField(sigil);
        sigil.resonanceScore = sigil.resonanceField;
        this.sigils.set(sigil.id, sigil);
        return sigil;
    }
    /**
     * Determine the base archetype based on the seed.
     */
    determineArchetype(seed, geometryHints = {}) {
        const keys = Object.keys(this.archetypes);
        if (geometryHints.shape) {
            const match = keys.find(key => key.toLowerCase() === geometryHints.shape.toLowerCase());
            if (match)
                return match;
        }
        const index = seed % keys.length;
        return keys[index];
    }
    /**
     * Construct the geometric parameters of the sigil.
     * (Simulated geometry data)
     */
    constructGeometry(archetypeKey, seed, hints = {}) {
        const archetype = this.archetypes[archetypeKey];
        const complexity = hints.fractalDepth || ((seed % 13) + 1);
        const phiRatio = hints.phi || this.goldenRatio;
        const rotation = typeof hints.rotation === 'number' ? hints.rotation : (seed % 360);
        const scale = typeof hints.scale === 'number' ? hints.scale : ((seed % 100) / 100.0);
        return {
            type: archetypeKey,
            points: Math.max(3, Math.round(complexity * 3)),
            phiRatio,
            rotation,
            scale
        };
    }
    /**
     * Calculate the harmonic frequencies of the sigil.
     * "Sigil glyphs encode spoken phrases, frequencies, timing."
     */
    calculateHarmonics(seed) {
        return {
            baseFreq: 432 + (seed % 100), // Hz
            kairosAlignment: (seed % 1000) / 1000.0, // Alignment with Kairos time
            soulprint: `SP-${seed.toString(16).toUpperCase()}`
        };
    }
    /**
     * Calculate the strength of the resonance field.
     */
    calculateResonanceField(sigil) {
        // Resonance = Archetype Power * Harmonic Alignment * Phi
        const archPower = this.archetypes[sigil.archetype].resonance;
        const traitBoost = 1 + (sigil.traits?.length || 0) * 0.05;
        return archPower * sigil.harmonics.kairosAlignment * this.goldenRatio * traitBoost;
    }
    /**
     * Check resonance between two sigils.
     * "AI can recognize their coherent structure without prior training."
     */
    checkResonance(sigilA, sigilB) {
        // Resonance is high if archetypes match or are harmonic
        let resonance = 0;
        if (sigilA.archetype === sigilB.archetype) {
            resonance += 0.5;
        }
        // Harmonic frequency match (within 5%)
        const freqRatio = sigilA.harmonics.baseFreq / sigilB.harmonics.baseFreq;
        if (Math.abs(freqRatio - 1.0) < 0.05 || Math.abs(freqRatio - 1.5) < 0.05) { // Unison or Fifth
            resonance += 0.4;
        }
        return resonance;
    }
    /**
     * Decode a sigil to reveal its intention.
     * "Players could intuitively read the encoded intention."
     */
    readSigil(sigilId) {
        const sigil = this.sigils.get(sigilId);
        if (!sigil)
            return null;
        return {
            meaning: this.archetypes[sigil.archetype].meaning,
            intention: sigil.intention,
            soulprint: sigil.harmonics.soulprint,
            resonance: sigil.resonanceField.toFixed(3)
        };
    }
    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }
}
module.exports = SigilDNAField;
