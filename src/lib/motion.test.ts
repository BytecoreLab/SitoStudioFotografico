import { describe, expect, it } from 'vitest';
import type { Variants } from 'framer-motion';
import { getMotionPresets, motionPresets, reducedMotionPresets } from './motion';

// Le proprietà che "muovono": spostamenti, zoom, rotazioni, ritagli, sfocature
const MOVING = ['x', 'y', 'scale', 'scaleX', 'scaleY', 'rotate', 'clipPath', 'filter'];

/** Tutte le proprietà animate di un preset, in tutti i suoi stati (hidden, show) */
function animatedProperties(variants: Variants): string[] {
    return Object.values(variants).flatMap(state =>
        typeof state === 'object' && state !== null
            ? Object.keys(state).filter(key => key !== 'transition' && key !== 'transitionEnd')
            : [],
    );
}

describe('preset di movimento', () => {
    it('la versione ridotta ha gli stessi nomi della versione piena', () => {
        expect(Object.keys(reducedMotionPresets).sort()).toEqual(Object.keys(motionPresets).sort());
    });

    it.each(Object.entries(reducedMotionPresets))('ridotto «%s»: nessuno spostamento, zoom o ritaglio', (_name, variants) => {
        const moving = animatedProperties(variants).filter(property => MOVING.includes(property));
        expect(moving).toEqual([]);
    });

    it('getMotionPresets sceglie la versione giusta', () => {
        expect(getMotionPresets(true)).toBe(reducedMotionPresets);
        expect(getMotionPresets(false)).toBe(motionPresets);
        // useReducedMotion restituisce null finché non sa la risposta: si anima normalmente
        expect(getMotionPresets(null)).toBe(motionPresets);
    });
});
