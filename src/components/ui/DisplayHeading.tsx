import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './DisplayHeading.css';

export interface DisplayHeadingProps {
    /** livello del titolo nella pagina: h1, h2 o h3 (la struttura, per chi legge con lo screen reader) */
    level: 1 | 2 | 3;
    /** misura del titolo (l'aspetto): indipendente dal livello */
    size: 'hero' | 'section' | 'statement';
    /** il testo; le parole da accentare vanno in <em> e diventano più piene (Playfair 500) */
    children: ReactNode;
    /** solo per titoli di una o due parole, come «Matrimoni & Eventi» (ADR-001) */
    uppercase?: boolean;
    /** se manca, il titolo segue l'allineamento del contenitore */
    align?: 'left' | 'center';
    id?: string;
    className?: string;
}

/**
 * Titolo serif sottile (Playfair 300) nelle tre misure del design system.
 *
 *   <DisplayHeading level={2} size="section">
 *       Racconti visivi <em>eleganti</em>
 *   </DisplayHeading>
 */
export default function DisplayHeading({ level, size, children, uppercase = false, align, id, className }: DisplayHeadingProps) {
    // "h" + 1 diventa "h1": il tag giusto per il livello, uno solo
    const Tag = `h${level}` as const;

    return (
        <Tag
            id={id}
            className={cx(
                'display-heading',
                `display-heading--${size}`,
                uppercase && 'is-uppercase',
                align && `is-${align}`,
                className,
            )}
        >
            {children}
        </Tag>
    );
}
