import type { ReactNode } from 'react';
import './PlaceholderNotice.css';

export interface PlaceholderNoticeProps {
    /** che cosa manca e a chi chiederlo, per esempio «Citazione di una coppia, con il consenso» */
    children: ReactNode;
    /** il titolo del riquadro */
    title?: string;
}

/**
 * Segnaposto per una sezione senza contenuti reali (design-system §4: niente dati inventati).
 * Si vede SOLO con `npm run dev`: nella build pubblicata import.meta.env.DEV è false,
 * il componente restituisce null e il visitatore non vede niente.
 */
export default function PlaceholderNotice({ children, title = 'Contenuto da completare' }: PlaceholderNoticeProps) {
    if (!import.meta.env.DEV) return null;

    return (
        <div className="placeholder-notice" role="note" aria-label={title}>
            <p className="placeholder-notice__title">{title}</p>
            <div className="placeholder-notice__body">{children}</div>
        </div>
    );
}
