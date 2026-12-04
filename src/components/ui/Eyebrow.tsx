import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import './Eyebrow.css';

export interface EyebrowProps {
    children: ReactNode;
    /**
     * Colore dell'inchiostro:
     * - 'gold' (predefinito): oro che si legge su quel fondo. Sul chiaro è --gold-text (5,28:1),
     *   su scuro e foto è --gold, sulla salvia diventa antracite (lo decidono .on-dark e .on-sage)
     * - 'dark': antracite
     * - 'light': bianco, su scuro o su foto velata
     */
    tone?: 'dark' | 'light' | 'gold';
    className?: string;
}

/** Etichetta sopra un titolo: sans maiuscolo piccolo con spaziatura ampia. */
export default function Eyebrow({ children, tone = 'gold', className }: EyebrowProps) {
    return <p className={cx('eyebrow', `eyebrow--${tone}`, className)}>{children}</p>;
}
