import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { supabase } from '../services/supabaseClient';
import type { Session } from '@supabase/supabase-js';
import mainLogo from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6).png';
import mainLogoNero from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6)nero.png';
import '../styles/navbar.css';

const gold = '#C9A84C';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/progetti' },
    { name: 'Lo Studio', path: '/studio' },
    { name: 'Chi Sono', path: '/about' },
    { name: 'Contatti', path: '/contatti' },
];

// Menu a tendina (telefono/tablet): scende dall'alto e le voci entrano una dopo l'altra
const menuPanel: Variants = {
    closed: { opacity: 0, y: -10, transition: { duration: 0.2, ease: 'easeIn' } },
    open: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.05, delayChildren: 0.05 } },
};

const menuItem: Variants = {
    closed: { opacity: 0, y: -6 },
    open: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [session, setSession] = useState<Session | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    // La barra è sempre trasparente: onLight dice se sotto c'è una zona chiara (logo e link scuri)
    const [onLight, setOnLight] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    // La navbar completa c'è solo nella home; nelle altre pagine resta solo il logo, che riporta alla home
    const isHome = location.pathname === '/';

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
                // salta la navbar stessa, lo sfondo del menu e la pagina bianca dell'intro
                .find(el => !header.contains(el) && !el.closest('.mobile-menu-backdrop, .intro-splash'));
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

    // Menu aperto: si chiude con Esc o se la finestra torna larga (dove c'è la navbar completa)
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setMenuOpen(false);
        };
        const wide = window.matchMedia('(min-width: 981px)');
        const onWide = () => {
            if (wide.matches) setMenuOpen(false);
        };
        window.addEventListener('keydown', onKey);
        wide.addEventListener('change', onWide);
        return () => {
            window.removeEventListener('keydown', onKey);
            wide.removeEventListener('change', onWide);
        };
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = async () => {
        closeMenu();
        await supabase.auth.signOut();
        navigate('/');
    };

    // La barra è sempre trasparente (diventa scura solo col menu a tendina aperto, nella home).
    // Sopra le zone chiare logo, link e icona diventano scuri per restare leggibili.
    const transparent = !menuOpen;
    const darkText = transparent && onLight;
    const linkColor = darkText ? 'rgba(26,26,26,0.8)' : 'rgba(255,255,255,0.75)';

    return (
        <>
            <motion.header
                ref={headerRef}
                className={`site-header${darkText ? ' on-light' : ''}${isHome ? '' : ' is-minimal'}`}
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                style={{
                    backgroundColor: transparent ? 'rgba(47,51,45,0)' : 'var(--bg-dark-glass)',
                    backdropFilter: transparent ? 'blur(0px)' : 'blur(12px)',
                }}
            >
                <Link to="/" className="brand-logo site-logo" onClick={closeMenu} aria-label="Michele De Marco – torna alla home">
                    <img className="logo-light" src={mainLogo} alt="Michele De Marco" />
                    <img className="logo-dark" src={mainLogoNero} alt="" aria-hidden="true" />
                </Link>

                {/* Navbar completa: solo nella home e su schermi larghi */}
                {isHome && (
                <nav className="site-nav" aria-label="Menu principale">
                    {navLinks.map((link) => {
                        const active = location.pathname === link.path;
                        return (
                            <Link key={link.name} to={link.path} style={{
                                fontSize: '0.75rem',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                color: active ? gold : linkColor,
                                borderBottom: active ? `1px solid ${gold}` : '1px solid transparent',
                                paddingBottom: '3px',
                                transition: 'color 0.35s, border-color 0.35s',
                                fontWeight: 400
                            }}>
                                {link.name}
                            </Link>
                        );
                    })}

                    <Link to="/party" style={{
                        fontSize: '0.72rem',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        color: gold,
                        border: `1px solid ${gold}`,
                        padding: '0.5rem 1rem',
                        marginLeft: '0.5rem',
                        transition: 'background 0.3s, color 0.3s'
                    }}>
                        Party Corner
                    </Link>

                    {/* Se l'utente è loggato come Admin, mostro Dashboard e Logout. Altrimenti NON MOSTRO NULLA */}
                    {session && (
                        <div style={{ paddingLeft: '1rem', borderLeft: `1px solid ${darkText ? 'rgba(26,26,26,0.2)' : 'rgba(255,255,255,0.2)'}`, display: 'flex', gap: '1rem' }}>
                            {isAdmin && (
                                <Link to="/admin" style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: gold }}>
                                    Dashboard
                                </Link>
                            )}
                            <button onClick={handleLogout} style={{
                                fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase',
                                color: darkText ? 'rgba(26,26,26,0.55)' : 'rgba(255,255,255,0.5)', background: 'transparent', border: 'none', cursor: 'pointer'
                            }}>
                                Logout
                            </button>
                        </div>
                    )}
                </nav>
                )}

                {/* Telefono/tablet (solo nella home): icona che apre il menu a tendina */}
                {isHome && (
                    <button
                        type="button"
                        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setMenuOpen(open => !open)}
                    >
                        <span />
                        <span />
                    </button>
                )}

                <AnimatePresence>
                    {isHome && menuOpen && (
                        <motion.nav
                            id="mobile-menu"
                            className="mobile-menu"
                            aria-label="Menu"
                            variants={menuPanel}
                            initial="closed"
                            animate="open"
                            exit="closed"
                        >
                            {navLinks.map((link) => (
                                <motion.div key={link.name} variants={menuItem}>
                                    <Link
                                        to={link.path}
                                        className={`mobile-menu__link${location.pathname === link.path ? ' is-active' : ''}`}
                                        onClick={closeMenu}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div variants={menuItem}>
                                <Link to="/party" className="mobile-menu__party" onClick={closeMenu}>
                                    Party Corner
                                </Link>
                            </motion.div>

                            {session && (
                                <motion.div variants={menuItem} className="mobile-menu__account">
                                    {isAdmin && (
                                        <Link to="/admin" onClick={closeMenu}>Dashboard</Link>
                                    )}
                                    <button type="button" onClick={handleLogout}>Logout</button>
                                </motion.div>
                            )}
                        </motion.nav>
                    )}
                </AnimatePresence>
            </motion.header>

            <AnimatePresence>
                {isHome && menuOpen && (
                    <motion.div
                        className="mobile-menu-backdrop"
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={closeMenu}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
