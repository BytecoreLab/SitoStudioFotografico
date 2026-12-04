import type { ReactEventHandler, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cx } from '../../lib/cx';
import { useMotionPresets } from '../../lib/motion';
import './EditorialSplit.css';

export interface EditorialSplitProps {
    /** la foto della colonna */
    image: string;
    alt: string;
    /** foto a sinistra e testo a destra (su telefono la foto resta comunque sopra) */
    reverse?: boolean;
    /** la colonna del testo; i figli con variants (es. m.fadeUp) entrano uno dopo l'altro */
    children: ReactNode;
    /** se c'è, la foto è un link (per esempio alla galleria): `label` è il nome del link */
    imageLink?: { to: string; label: string };
    /** object-position della foto */
    imagePosition?: string;
    /** cosa fare se la foto non arriva (per esempio una copertina mancante su Supabase) */
    onImageError?: ReactEventHandler<HTMLImageElement>;
    /** il tag del blocco: 'article' per un racconto che sta in piedi da solo */
    as?: 'div' | 'article' | 'section';
    className?: string;
}

/**
 * Testo e foto in due colonne (5 a 6), invertibili; su telefono una colonna, foto sopra.
 * Entrando nello schermo il testo sale riga per riga e la foto si scopre dal basso con uno zoom.
 */
export default function EditorialSplit({
    image,
    alt,
    reverse = false,
    children,
    imageLink,
    imagePosition = 'center',
    onImageError,
    as = 'div',
    className,
}: EditorialSplitProps) {
    const m = useMotionPresets();

    const photo = (
        <motion.img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: imagePosition }}
            variants={m.zoom}
            onError={onImageError}
        />
    );

    const content = (
        <>
            <div className="editorial-split__text">{children}</div>

            {/* Il ritaglio va sul contenitore: la foto, finché è ritagliata al 100%,
                per il browser non è "in vista" e l'animazione non partirebbe */}
            <motion.div className="editorial-split__media" variants={m.reveal}>
                {imageLink ? (
                    <Link to={imageLink.to} className="editorial-split__photo" aria-label={imageLink.label}>
                        {photo}
                    </Link>
                ) : (
                    <div className="editorial-split__photo">{photo}</div>
                )}
            </motion.div>
        </>
    );

    // Lo stesso blocco animato con tre tag possibili: tre rami espliciti, così TypeScript
    // controlla le props di ciascuno (un "motion[as]" dinamico non saprebbe farlo).
    const shared = {
        className: cx('editorial-split', reverse && 'is-reversed', className),
        initial: 'hidden',
        whileInView: 'show',
        viewport: { once: true, amount: 0.3 },
        variants: m.group,
    } as const;

    if (as === 'article') return <motion.article {...shared}>{content}</motion.article>;
    if (as === 'section') return <motion.section {...shared}>{content}</motion.section>;
    return <motion.div {...shared}>{content}</motion.div>;
}
