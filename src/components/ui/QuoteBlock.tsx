import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './QuoteBlock.css';

export interface QuoteBlockProps {
    /** la citazione: solo frasi vere, di Michele o di clienti che hanno dato il consenso */
    quote: ReactNode;
    /** chi l'ha detta; se manca, la firma non compare */
    author?: ReactNode;
    /** il fondo su cui sta la citazione: decide i colori di testo, firma e virgolette */
    tone?: 'light' | 'dark' | 'sage';
    className?: string;
}

/**
 * Citazione con le virgolette grandi sopra e la firma sotto.
 * <figure> tiene insieme citazione e firma; <blockquote> dice che il testo è di qualcun altro;
 * <figcaption> è la firma. Le virgolette sono decorazione: aria-hidden, lo screen reader non le legge.
 */
export default function QuoteBlock({ quote, author, tone = 'light', className }: QuoteBlockProps) {
    const hasAuthor = author !== undefined && author !== null && author !== '';

    return (
        <figure className={cx('quote-block', `quote-block--${tone}`, className)}>
            <span className="quote-block__mark" aria-hidden="true">“</span>
            <blockquote className="quote-block__text">
                <p>{quote}</p>
            </blockquote>
            {hasAuthor && <figcaption className="quote-block__author">{author}</figcaption>}
        </figure>
    );
}
