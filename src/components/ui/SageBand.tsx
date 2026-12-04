import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './SageBand.css';

export interface SageBandProps {
    children: ReactNode;
    /** salvia piena #A7AE9E invece della salvia chiara #B8BDB0 */
    deep?: boolean;
    /** 'section' (predefinito) per una sezione della pagina, 'div' dentro un'altra sezione */
    as?: 'section' | 'div';
    id?: string;
    /** id del titolo della fascia: la sezione prende il suo nome (utile a chi naviga per sezioni) */
    labelledBy?: string;
    className?: string;
}

/**
 * Fascia salvia a tutta larghezza. Dentro, tutto il testo è antracite (ADR-001 §5):
 * anche un <Eyebrow> d'oro e il testo secondario diventano scuri da soli, così il bianco
 * o l'oro sulla salvia (1,2–2,3:1, illeggibili) non possono capitare per sbaglio.
 */
export default function SageBand({ children, deep = false, as: Tag = 'section', id, labelledBy, className }: SageBandProps) {
    return (
        <Tag
            id={id}
            aria-labelledby={labelledBy}
            className={cx('sage-band', 'on-sage', deep && 'sage-band--deep', className)}
        >
            {children}
        </Tag>
    );
}
