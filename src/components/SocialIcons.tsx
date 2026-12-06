import type { ReactNode } from 'react';
import type { SocialLink } from '../content/site';
import { cx } from '../lib/cx';
import '../styles/social-icons.css';

// Icone disegnate a filo, nel colore del testo intorno (currentColor): bianche sulla hero, antracite sul chiaro.
const icons: Record<SocialLink['id'], ReactNode> = {
    instagram: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" focusable="false">
            <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
    ),
    facebook: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" focusable="false">
            <path d="M13.5 20.5v-7.25h2.6l.4-3h-3V8.4c0-.85.3-1.45 1.5-1.45h1.6V4.3a21 21 0 0 0-2.35-.12c-2.3 0-3.85 1.4-3.85 3.98v2.09H8v3h2.4v7.25" strokeLinejoin="round" />
        </svg>
    ),
};

export interface SocialIconsProps {
    /** I profili da mostrare: di solito socialLinks(siteConfig), che tiene solo quelli presenti */
    links: readonly SocialLink[];
    className?: string;
}

/**
 * Le icone dei profili social, ognuna un link che si apre in una nuova scheda.
 * Senza profili non disegna niente: nessuna icona che porta a una pagina vuota.
 *
 *   <SocialIcons links={socialLinks(siteConfig)} />
 */
export default function SocialIcons({ links, className }: SocialIconsProps) {
    if (links.length === 0) return null;

    return (
        <ul className={cx('social-icons', className)}>
            {links.map(link => (
                <li key={link.id}>
                    <a
                        className="social-icons__link"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} (si apre in una nuova scheda)`}
                    >
                        {icons[link.id]}
                    </a>
                </li>
            ))}
        </ul>
    );
}
