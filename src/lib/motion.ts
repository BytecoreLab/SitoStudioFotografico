import { useReducedMotion, type Variants } from 'framer-motion';

/*
 * Preset di movimento del sito, scritti una volta sola (prima erano copiati in Home,
 * Projects e PhotoStrip). Ogni preset ha due stati: "hidden" (prima di entrare nello
 * schermo) e "show" (dopo). Le pagine li usano così:
 *
 *   const m = useMotionPresets();
 *   <motion.div variants={m.group} initial="hidden" whileInView="show">
 *       <motion.p variants={m.fadeUp}>...</motion.p>
 *   </motion.div>
 *
 * Con "riduci animazioni" attivo nel sistema, useMotionPresets restituisce la versione
 * ridotta: stessi nomi, ma solo dissolvenze, senza spostamenti, zoom o ritagli.
 */

/** La curva di quasi tutte le animazioni: parte veloce e si posa piano. Uguale a --ease-out in tokens.css */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** La curva delle foto che si scoprono: lenta all'inizio e alla fine, rapida nel mezzo */
export const EASE_REVEAL = [0.77, 0, 0.175, 1] as const;

/** Durata delle dissolvenze nella versione ridotta: abbastanza per non "saltare", senza movimento */
const REDUCED_FADE = { duration: 0.6, ease: 'easeOut' } as const;

interface StaggerOptions {
    /** secondi fra un figlio e il successivo */
    step?: number;
    /** secondi prima del primo figlio */
    delay?: number;
}

/**
 * Un "gruppo": non si muove da sé, fa partire i figli uno dopo l'altro.
 * È uguale nelle due versioni (con e senza riduzione), perché non anima nulla.
 */
export function stagger({ step = 0.12, delay = 0 }: StaggerOptions = {}): Variants {
    return {
        hidden: {},
        show: { transition: { delayChildren: delay, staggerChildren: step } },
    };
}

/** I nomi dei preset: la versione piena e quella ridotta li hanno tutti */
export interface MotionPresets {
    /** gruppo standard: figli a 0,12 s l'uno dall'altro */
    group: Variants;
    /** sale di 24 px mentre compare */
    fadeUp: Variants;
    /** la foto si scopre dal basso verso l'alto (va sul contenitore, non sull'immagine) */
    reveal: Variants;
    /** la foto parte ingrandita e si "allontana" fino alla misura giusta */
    zoom: Variants;
    /** scritte della hero: compaiono una dopo l'altra, spariscono in ordine inverso */
    heroCaptionGroup: Variants;
    /** una scritta della hero: sale e si mette a fuoco */
    heroCaptionItem: Variants;
    /** linea che si allunga da sinistra */
    lineGrow: Variants;
    /** cornice che arriva in diagonale dopo la foto */
    frameIn: Variants;
}

export const motionPresets: MotionPresets = {
    group: stagger(),
    fadeUp: {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT } },
    },
    reveal: {
        hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
        show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease: EASE_REVEAL } },
    },
    zoom: {
        hidden: { scale: 1.2 },
        show: { scale: 1, transition: { duration: 1.8, ease: EASE_OUT } },
    },
    heroCaptionGroup: {
        hidden: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
        show: { transition: { delayChildren: 0.1, staggerChildren: 0.14 } },
    },
    heroCaptionItem: {
        hidden: { opacity: 0, y: 18, filter: 'blur(6px)', transition: { duration: 0.5, ease: 'easeIn' } },
        show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE_OUT } },
    },
    lineGrow: {
        hidden: { scaleX: 0 },
        show: { scaleX: 1, transition: { duration: 0.9, ease: EASE_OUT } },
    },
    frameIn: {
        hidden: { opacity: 0, x: -18, y: -18 },
        show: { opacity: 1, x: 0, y: 0, transition: { duration: 1.1, delay: 0.7, ease: EASE_OUT } },
    },
};

/** Solo opacità: niente spostamenti, zoom, ritagli o sfocature */
const fadeOnly: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: REDUCED_FADE },
};

/** Fermo: l'elemento è già al suo posto e alla sua misura */
const still: Variants = { hidden: {}, show: {} };

export const reducedMotionPresets: MotionPresets = {
    group: stagger({ step: 0.06 }),
    fadeUp: fadeOnly,
    reveal: fadeOnly,
    zoom: still,
    heroCaptionGroup: motionPresets.heroCaptionGroup,
    heroCaptionItem: {
        hidden: { opacity: 0, transition: { duration: 0.4, ease: 'easeIn' } },
        show: { opacity: 1, transition: REDUCED_FADE },
    },
    lineGrow: fadeOnly,
    frameIn: fadeOnly,
};

/** La versione giusta dei preset, dato il valore di "riduci animazioni" */
export function getMotionPresets(reduce: boolean | null): MotionPresets {
    return reduce ? reducedMotionPresets : motionPresets;
}

/** Hook per i componenti: legge la preferenza del sistema e restituisce i preset adatti */
export function useMotionPresets(): MotionPresets {
    return getMotionPresets(useReducedMotion());
}
