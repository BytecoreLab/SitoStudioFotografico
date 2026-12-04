import { useId, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cx } from '../../lib/cx';
import { useMotionPresets } from '../../lib/motion';
import DisplayHeading from './DisplayHeading';
import Eyebrow from './Eyebrow';
import FullBleedImage from './FullBleedImage';
import OutlineButton from './OutlineButton';
import './CtaBand.css';

export interface CtaBandProps {
    eyebrow?: ReactNode;
    /** il titolo dell'invito (h2); può contenere <br /> ed <em> */
    title: ReactNode;
    /** dove porta il pulsante, per esempio '/contatti' */
    linkTo: string;
    linkLabel: string;
    /** la foto di sfondo: decorativa, il senso lo danno titolo e pulsante */
    image: string;
    /** object-position della foto */
    imagePosition?: string;
    className?: string;
}

/**
 * Invito su foto a tutta larghezza: eyebrow, titolo, pulsante a contorno chiaro.
 * È una FullBleedImage (con la sua parallasse) con dentro un testo già composto.
 */
export default function CtaBand({ eyebrow, title, linkTo, linkLabel, image, imagePosition, className }: CtaBandProps) {
    const m = useMotionPresets();
    // Un id unico per collegare la sezione al suo titolo: la sezione prende il nome del titolo
    const titleId = useId();

    return (
        <section className={cx('cta-band', className)} aria-labelledby={titleId}>
            <FullBleedImage
                image={image}
                alt=""
                position={imagePosition}
                overlay={
                    <motion.div
                        className="cta-band__content"
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.5 }}
                        variants={m.group}
                    >
                        {eyebrow && (
                            <motion.div variants={m.fadeUp}>
                                <Eyebrow className="cta-band__eyebrow">{eyebrow}</Eyebrow>
                            </motion.div>
                        )}
                        <motion.div variants={m.fadeUp}>
                            <DisplayHeading id={titleId} level={2} size="section" className="cta-band__title">
                                {title}
                            </DisplayHeading>
                        </motion.div>
                        <motion.div variants={m.fadeUp}>
                            <OutlineButton to={linkTo} tone="light">{linkLabel}</OutlineButton>
                        </motion.div>
                    </motion.div>
                }
            />
        </section>
    );
}
