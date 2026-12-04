import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { stagger, useMotionPresets } from '../lib/motion';
import '../styles/photo-strip.css';

export interface StripPhoto {
    src: string;
    alt: string;
    /** object-position: quale parte resta visibile se la foto viene ritagliata */
    position?: string;
    /** foto orizzontale: su telefono occupa tutta la larghezza, in fondo alla striscia */
    wide?: boolean;
}

interface PhotoStripProps {
    photos: StripPhoto[];
    /** frasi brevi nella fascia sotto le foto */
    claims?: string[];
}

// Le frasi partono poco dopo che la fascia è entrata nello schermo
const claimsGroup = stagger({ delay: 0.15 });

export default function PhotoStrip({ photos, claims }: PhotoStripProps) {
    // Preset comuni (src/lib/motion.ts): le foto si scoprono una dopo l'altra, dal basso verso
    // l'alto, con un leggero zoom; le frasi salgono. Ridotti se il sistema chiede meno animazioni.
    const m = useMotionPresets();

    return (
        <section className="photo-strip" aria-label="Galleria fotografica">
            {/* L'animazione parte dalla riga: le singole foto, finché sono ritagliate, non risultano "in vista" */}
            <motion.div
                className="photo-strip__row"
                style={{ '--cols': photos.length } as CSSProperties}
                variants={m.group}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
            >
                {photos.map(photo => (
                    <motion.figure
                        key={photo.src}
                        className={`photo-strip__item${photo.wide ? ' is-wide' : ''}`}
                        variants={m.reveal}
                    >
                        <motion.img
                            src={photo.src}
                            alt={photo.alt}
                            decoding="async"
                            style={{ objectPosition: photo.position ?? 'center' }}
                            variants={m.zoom}
                        />
                    </motion.figure>
                ))}
            </motion.div>

            {claims && claims.length > 0 && (
                <div className="photo-strip__band">
                    <motion.ul
                        className="photo-strip__claims"
                        variants={claimsGroup}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.6 }}
                    >
                        {claims.map(claim => (
                            <motion.li key={claim} variants={m.fadeUp}>{claim}</motion.li>
                        ))}
                    </motion.ul>
                </div>
            )}
        </section>
    );
}
