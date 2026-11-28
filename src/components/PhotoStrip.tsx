import type { CSSProperties } from 'react';
import { motion, type Variants } from 'framer-motion';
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

const EASE = [0.22, 1, 0.36, 1] as const;

// Le foto si scoprono una dopo l'altra, dal basso verso l'alto, con un leggero zoom
const row: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const reveal: Variants = {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
    show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease: [0.77, 0, 0.175, 1] } },
};

const zoom: Variants = {
    hidden: { scale: 1.2 },
    show: { scale: 1, transition: { duration: 1.8, ease: EASE } },
};

const claimsGroup: Variants = {
    hidden: {},
    show: { transition: { delayChildren: 0.15, staggerChildren: 0.12 } },
};

const claimItem: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function PhotoStrip({ photos, claims }: PhotoStripProps) {
    return (
        <section className="photo-strip" aria-label="Galleria fotografica">
            {/* L'animazione parte dalla riga: le singole foto, finché sono ritagliate, non risultano "in vista" */}
            <motion.div
                className="photo-strip__row"
                style={{ '--cols': photos.length } as CSSProperties}
                variants={row}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
            >
                {photos.map(photo => (
                    <motion.figure
                        key={photo.src}
                        className={`photo-strip__item${photo.wide ? ' is-wide' : ''}`}
                        variants={reveal}
                    >
                        <motion.img
                            src={photo.src}
                            alt={photo.alt}
                            decoding="async"
                            style={{ objectPosition: photo.position ?? 'center' }}
                            variants={zoom}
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
                            <motion.li key={claim} variants={claimItem}>{claim}</motion.li>
                        ))}
                    </motion.ul>
                </div>
            )}
        </section>
    );
}
