import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../services/supabaseClient';
import { CONTACT_PATH, navLinks } from '../content/navigation';
import { siteConfig, socialLinks } from '../content/site';
import { cx } from '../lib/cx';
import { OutlineButton } from './ui';
import SiteMenu from './SiteMenu';
import SocialIcons from './SocialIcons';
import mainLogo from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6).png';
import mainLogoNero from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6)nero.png';
import '../styles/navbar.css';

// Nella barra Contatti è il pulsante a contorno: i link di testo sono tutte le altre pagine
const textLinks = navLinks.filter(link => link.path !== CONTACT_PATH);

// Solo i profili che siteConfig ha davvero (oggi nessuno: nessuna icona)
const socials = socialLinks(siteConfig);

// Da questa larghezza in su la barra ha i link; sotto, l'icona del menu (ADR-002, variante C)
const WIDE_QUERY = '(min-width: 1100px)';

/**
 * L'header del sito (ADR-002).
 * - In Home: trasparente sopra la prima schermata, poi barra chiara fissa con link e «Contatti»;
 *   sotto i 1100 px un'icona apre il menu a tutta pagina (SiteMenu).
 * - Nelle altre pagine: solo il logo, che riporta alla Home (scelta dell'operatore).
 */
export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const reduceMotion = useReducedMotion();
    const [session, setSession] = useState<Session | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    // Sotto l'header c'è una zona chiara? (le zone scure hanno data-nav-theme="dark")
    const [onLight, setOnLight] = useState(false);
    // In Home: la prima schermata è già passata?
    const [pastHero, setPastHero] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    const sentinelRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    // Cambio di pagina (anche col tasto Indietro): il menu si chiude.
    // Si aggiorna lo stato durante il render, come consiglia React, invece di farlo in un effetto.
    const [menuPath, setMenuPath] = useState(location.pathname);
    if (menuPath !== location.pathname) {
        setMenuPath(location.pathname);
        setMenuOpen(false);
    }

    const isHome = location.pathname === '/';
    // Barra chiara fissa: solo in Home, dopo la prima schermata
    const solid = isHome && pastHero;
    // Testo e logo chiari: quando la barra è trasparente e sotto c'è una zona scura
    const onDark = !solid && !onLight;

    // Guarda cosa c'è sotto la barra: le zone scure (hero, footer) hanno data-nav-theme="dark";
    // tutto il resto è considerato chiaro (es. la sezione About o le pagine a fondo bianco).
    useEffect(() => {
        let frame = 0;
        const check = () => {
            frame = 0;
            const header = headerRef.current;
            if (!header) return;
            const y = header.offsetHeight / 2;
            const below = document
                .elementsFromPoint(window.innerWidth / 2, y)
                // salta la navbar stessa, il menu a tutta pagina e la pagina bianca dell'intro
                .find(el => !header.contains(el) && !el.closest('.site-menu, .intro-splash'));
            setOnLight(!below?.closest('[data-nav-theme="dark"]'));
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(check);
        };
        check();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, [location.pathname]);

    // Stato fisso: un elemento invisibile (il sentinel) è alto quanto la prima schermata.
    // Finché se ne vede un pezzo siamo sulla hero; quando esce dallo schermo la barra diventa chiara.
    // L'IntersectionObserver avvisa solo quando la soglia si passa, non a ogni scroll.
    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!isHome || !sentinel) return;
        const observer = new IntersectionObserver(entries => {
            const latest = entries[entries.length - 1];
            if (latest) setPastHero(!latest.isIntersecting);
        });
        observer.observe(sentinel);
        return () => {
            observer.disconnect();
            // Tornando in Home si riparte dalla cima: barra trasparente
            setPastHero(false);
        };
    }, [isHome]);

    const checkRole = async (userId: string) => {
        const { data } = await supabase.from('profiles').select('role').eq('id', userId).single();
        setIsAdmin(data?.role === 'admin');
    };

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session: s } }) => {
            setSession(s);
            if (s) checkRole(s.user.id);
        });
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
            setSession(s);
            if (s) checkRole(s.user.id); else setIsAdmin(false);
        });
        return () => subscription.unsubscribe();
    }, []);

    // Stabile (useCallback): SiteMenu la usa nel suo effetto, che altrimenti ripartirebbe a ogni render
    const closeMenu = useCallback(() => setMenuOpen(false), []);

    // Menu aperto e finestra che si allarga oltre la soglia: c'è di nuovo la barra con i link, il menu si chiude
    useEffect(() => {
        if (!menuOpen) return;
        const wide = window.matchMedia(WIDE_QUERY);
        const onChange = () => {
            if (wide.matches) closeMenu();
        };
        wide.addEventListener('change', onChange);
        return () => wide.removeEventListener('change', onChange);
    }, [menuOpen, closeMenu]);

    const handleLogout = async () => {
        closeMenu();
        await supabase.auth.signOut();
        navigate('/');
    };

    return (
        <>
            {/* Il sentinel sta fuori dall'header: l'header è fisso, il sentinel deve scorrere con la pagina */}
            {isHome && <div ref={sentinelRef} className="site-header__sentinel" aria-hidden="true" />}

            <motion.header
                ref={headerRef}
                className={cx(
                    'site-header',
                    isHome ? 'is-home' : 'is-minimal',
                    solid && 'is-solid',
                    // classe di contesto di tokens.css: testo bianco, oro chiaro
                    onDark && 'on-dark',
                )}
                initial={reduceMotion ? { opacity: 0 } : { y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
            >
                <Link to="/" className="brand-logo site-logo" onClick={closeMenu} aria-label="Michele De Marco – torna alla home">
                    {/* Logo bianco e logo nero sovrapposti: il CSS mostra quello giusto per il fondo */}
                    <img className="logo-light" src={mainLogo} alt="" />
                    <img className="logo-dark" src={mainLogoNero} alt="" />
                </Link>

                {/* Da qui in giù solo in Home: nelle altre pagine l'header è il solo logo (ADR-002) */}
                {isHome && (
                    <nav className="site-nav" aria-label="Menu principale">
                        <ul className="site-nav__list">
                            {textLinks.map(link => (
                                <li key={link.path}>
                                    <NavLink to={link.path} end={link.path === '/'} className="site-nav__link">
                                        {link.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>

                        <SocialIcons links={socials} className="site-nav__social" />

                        {/* Con una sessione aperta: Logout, e Dashboard se è un admin */}
                        {session && (
                            <div className="site-nav__account">
                                {isAdmin && <Link to="/admin" className="site-nav__admin">Dashboard</Link>}
                                <button type="button" className="site-nav__logout" onClick={handleLogout}>Logout</button>
                            </div>
                        )}

                        <OutlineButton to={CONTACT_PATH} tone={onDark ? 'light' : 'dark'} className="site-nav__contact">
                            Contatti
                        </OutlineButton>
                    </nav>
                )}

                {isHome && (
                    <button
                        ref={toggleRef}
                        type="button"
                        className="menu-toggle"
                        aria-label="Apri il menu"
                        aria-haspopup="dialog"
                        aria-expanded={menuOpen}
                        aria-controls="site-menu"
                        onClick={() => setMenuOpen(true)}
                    >
                        <span />
                        <span />
                    </button>
                )}
            </motion.header>

            {/* Aperto solo in Home: fuori dalla Home l'header non ha menu (ADR-002) */}
            <SiteMenu
                open={isHome && menuOpen}
                onClose={closeMenu}
                returnFocusRef={toggleRef}
                socials={socials}
                signedIn={session !== null}
                isAdmin={isAdmin}
                onLogout={handleLogout}
            />
        </>
    );
}
