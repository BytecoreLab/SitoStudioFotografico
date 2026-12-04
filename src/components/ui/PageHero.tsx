import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cx } from '../../lib/cx';
import { useMotionPresets } from '../../lib/motion';
import DisplayHeading from './DisplayHeading';
import Eyebrow from './Eyebrow';
import './PageHero.css';

export interface PageHeroProps {
    eyebrow?: ReactNode;
    /** il titolo della pagina: è l'h1, quindi una sola PageHero per pagina */
    title: ReactNode;
    subtitle?: ReactNode;
    /** con la foto: fondo foto con velo e testo bianco; senza: fascia salvia con testo antracite */
    image?: string;
    /** testo alternativo della foto; '' (predefinito) se è solo atmosfera */
    imageAlt?: string;
    /** object-position della foto */
    imagePosition?: string;
    /** 'full' una schermata intera (predefinita), 'half' circa metà */
    height?: 'full' | 'half';
    className?: string;
}

/**
 * Apertura di una pagina interna: eyebrow, titolo h1 in misura hero, sottotitolo.
 * La foto è la prima cosa che si vede: si scarica subito (fetchPriority alta, niente lazy).
 */
export default function PageHero({
    eyebrow,
    title,
    subtitle,
    image,
    imageAlt = '',
    imagePosition = 'center',
    height = 'full',
    className,
}: PageHeroProps) {
    const m = useMotionPresets();
    const onPhoto = image !== undefined;

    return (
        <section
            className={cx(
                'page-hero',
                `page-hero--${height}`,
                onPhoto ? 'page-hero--photo on-dark' : 'page-hero--sage on-sage',
                className,
            )}
            data-nav-theme={onPhoto ? 'dark' : undefined}
        >
            {onPhoto && (
                <>
                    <img
                        className="page-hero__photo"
                        src={image}
                        alt={imageAlt}
                        fetchPriority="high"
                        decoding="async"
                        style={{ objectPosition: imagePosition }}
                    />
                    <div className="page-hero__veil" aria-hidden="true" />
                </>
            )}

            <motion.div className="page-hero__content" variants={m.group} initial="hidden" animate="show">
                {eyebrow && (
                    <motion.div variants={m.fadeUp}>
                        <Eyebrow className="page-hero__eyebrow">{eyebrow}</Eyebrow>
                    </motion.div>
                )}
                <motion.div variants={m.fadeUp}>
                    <DisplayHeading level={1} size="hero">{title}</DisplayHeading>
                </motion.div>
                {subtitle && (
                    <motion.p className="text-lead page-hero__subtitle" variants={m.fadeUp}>
                        {subtitle}
                    </motion.p>
                )}
            </motion.div>
        </section>
    );
}
