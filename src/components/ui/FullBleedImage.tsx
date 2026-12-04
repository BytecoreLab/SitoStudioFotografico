import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cx } from '../../lib/cx';
import './FullBleedImage.css';

export interface FullBleedImageProps {
    /** la foto (un import da src/assets, quindi la copia web) */
    image: string;
    /** testo alternativo; '' se la foto è solo decorativa */
    alt: string;
    /** altezza: 'full' una schermata intera, 'large' (predefinita) un invito, 'band' una fascia */
    height?: 'full' | 'large' | 'band';
    /** testo sopra la foto (titolo, citazione, pulsante): aggiunge il velo scuro e l'inchiostro chiaro */
    overlay?: ReactNode;
    /** bianco e nero */
    grayscale?: boolean;
    /** object-position: quale parte della foto resta visibile quando viene ritagliata */
    position?: string;
    className?: string;
}

/**
 * Foto a tutta larghezza con una parallasse leggera: la foto, più alta del riquadro,
 * scorre più lenta della pagina. Se c'è `overlay`, sopra compare il velo e il testo.
 */
export default function FullBleedImage({
    image,
    alt,
    height = 'large',
    overlay,
    grayscale = false,
    position = 'center',
    className,
}: FullBleedImageProps) {
    const frameRef = useRef<HTMLDivElement>(null);

    // Da quando il riquadro entra dal basso (start end) a quando esce dall'alto (end start)
    // scrollYProgress va da 0 a 1; la foto si sposta da -10% a +10% della sua altezza.
    // Scelta dell'operatore (come la parallasse di oggi nel Portfolio): resta attiva anche
    // con "riduci animazioni" del sistema.
    const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
    const photoY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

    const hasOverlay = overlay !== undefined && overlay !== null;

    return (
        <div
            ref={frameRef}
            className={cx(
                'full-bleed',
                `full-bleed--${height}`,
                hasOverlay && 'on-dark',
                grayscale && 'is-grayscale',
                className,
            )}
            // La navbar diventa chiara sopra le foto (vedi Navbar.tsx)
            data-nav-theme="dark"
        >
            <motion.img
                className="full-bleed__photo"
                src={image}
                alt={alt}
                loading="lazy"
                decoding="async"
                style={{ y: photoY, objectPosition: position }}
            />
            {hasOverlay && (
                <>
                    <div className="full-bleed__veil" aria-hidden="true" />
                    <div className="full-bleed__content">{overlay}</div>
                </>
            )}
        </div>
    );
}
