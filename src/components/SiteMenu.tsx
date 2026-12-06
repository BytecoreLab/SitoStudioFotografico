import { useEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { navLinks } from '../content/navigation';
import type { SocialLink } from '../content/site';
import { EASE_OUT } from '../lib/motion';
import SocialIcons from './SocialIcons';
import logoNero from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6)nero.png';

// Tutto ciò che si può raggiungere con Tab dentro il menu
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Il menu compare in dissolvenza; le voci salgono una dopo l'altra. Alla chiusura sparisce tutto insieme, svelto.
const panel: Variants = {
    hidden: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
    show: { opacity: 1, transition: { duration: 0.3, ease: EASE_OUT, staggerChildren: 0.04, delayChildren: 0.06 } },
};
const item: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};
// «Riduci animazioni»: le voci compaiono senza muoversi
const itemReduced: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.3 } },
};

export interface SiteMenuProps {
    open: boolean;
    onClose: () => void;
    /** Il pulsante che ha aperto il menu: alla chiusura il focus torna lì */
    returnFocusRef: RefObject<HTMLElement | null>;
    socials: readonly SocialLink[];
    /** C'è una sessione aperta: compare Logout */
    signedIn: boolean;
    /** L'utente è un admin: compare anche Dashboard */
    isAdmin: boolean;
    onLogout: () => void;
}

/**
 * Il menu a tutta pagina della Home (telefono e tablet), ADR-002.
 * È una finestra di dialogo: il focus resta dentro, Esc la chiude, la pagina sotto non scorre.
 */
export default function SiteMenu({ open, onClose, returnFocusRef, socials, signedIn, isAdmin, onLogout }: SiteMenuProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const reduceMotion = useReducedMotion();
    const itemVariants = reduceMotion ? itemReduced : item;

    useEffect(() => {
        if (!open) return;

        // 1. Il focus entra nel menu, sul pulsante Chiudi: chi usa la tastiera sa subito come uscire
        closeRef.current?.focus();

        // 2. La pagina sotto non scorre finché il menu è aperto
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        // 3. Esc chiude; Tab e Maiusc+Tab girano solo fra le voci del menu (focus trap)
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
                return;
            }
            const panelEl = panelRef.current;
            if (event.key !== 'Tab' || !panelEl) return;

            const items = Array.from(panelEl.querySelectorAll<HTMLElement>(FOCUSABLE));
            if (items.length === 0) return;
            const first = items[0];
            const last = items[items.length - 1];
            const active = document.activeElement;
            const outside = !panelEl.contains(active);

            if (event.shiftKey && (active === first || outside)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (active === last || outside)) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener('keydown', onKeyDown);

        // Il pulsante da cui ripartire, letto adesso: alla chiusura il ref potrebbe essere già cambiato
        const returnTarget = returnFocusRef.current;

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
            // 4. Alla chiusura il focus torna all'icona del menu (se c'è ancora: dopo un cambio di pagina no)
            if (returnTarget?.isConnected) returnTarget.focus();
        };
    }, [open, onClose, returnFocusRef]);

    // Montato in fondo al <body>: nessun genitore (l'header animato) può ritagliarlo o spostarlo
    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div
                    ref={panelRef}
                    id="site-menu"
                    className="site-menu"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu"
                    variants={panel}
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                >
                    <div className="site-menu__bar">
                        <Link to="/" className="brand-logo site-logo" onClick={onClose} aria-label="Michele De Marco – torna alla home">
                            <img src={logoNero} alt="" />
                        </Link>
                        <button ref={closeRef} type="button" className="site-menu__close" onClick={onClose}>
                            Chiudi
                            <span className="site-menu__close-icon" aria-hidden="true" />
                        </button>
                    </div>

                    <nav className="site-menu__nav" aria-label="Tutte le pagine">
                        <ul className="site-menu__list">
                            {navLinks.map(link => (
                                <motion.li key={link.path} variants={itemVariants}>
                                    {/* NavLink mette da solo aria-current="page" sulla pagina in cui si è.
                                        end: «Home» è corrente solo su "/", non su ogni indirizzo che inizia con "/" */}
                                    <NavLink to={link.path} end={link.path === '/'} className="site-menu__link" onClick={onClose}>
                                        {link.label}
                                    </NavLink>
                                </motion.li>
                            ))}
                        </ul>
                    </nav>

                    {(socials.length > 0 || signedIn) && (
                        <motion.div className="site-menu__footer" variants={itemVariants}>
                            <SocialIcons links={socials} />
                            {signedIn && (
                                <div className="site-menu__account">
                                    {isAdmin && <Link to="/admin" onClick={onClose}>Dashboard</Link>}
                                    <button type="button" onClick={onLogout}>Logout</button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    );
}
