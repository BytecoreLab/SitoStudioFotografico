import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../services/supabaseClient';
import type { Session } from '@supabase/supabase-js';

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [session, setSession] = useState<Session | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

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

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/');
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Portfolio', path: '/progetti' },
        { name: 'Lo Studio', path: '/studio' },
        { name: 'Chi Sono', path: '/about' },
        { name: 'Contatti', path: '/contatti' },
    ];

    const gold = '#C9A84C';

    return (
        <motion.header
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{
                position: 'fixed', top: 0, left: 0, right: 0,
                backgroundColor: scrolled ? 'rgba(10,10,10,0.97)' : 'rgba(10,10,10,0.6)',
                backdropFilter: 'blur(12px)',
                borderBottom: scrolled ? `1px solid ${gold}33` : 'none',
                zIndex: 100,
                padding: '1.2rem 3rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                transition: 'background-color 0.4s ease, border-bottom 0.4s ease'
            }}
        >
            <Link to="/" style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 400,
                fontSize: '1.1rem',
                letterSpacing: '4px',
                textTransform: 'uppercase',
                color: 'white'
            }}>
                Michele De Marco
            </Link>

            <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                {navLinks.map((link) => {
                    const active = location.pathname === link.path;
                    return (
                        <Link key={link.name} to={link.path} style={{
                            fontSize: '0.75rem',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            color: active ? gold : 'rgba(255,255,255,0.75)',
                            borderBottom: active ? `1px solid ${gold}` : '1px solid transparent',
                            paddingBottom: '3px',
                            transition: 'color 0.3s, border-color 0.3s',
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

                <div style={{ paddingLeft: '1rem', borderLeft: '1px solid rgba(255,255,255,0.2)', display: 'flex', gap: '1rem' }}>
                    {!session ? (
                        <Link to="/login" style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
                            Login / Ospiti
                        </Link>
                    ) : (
                        <>
                            {isAdmin && (
                                <Link to="/admin" style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: gold }}>
                                    Dashboard
                                </Link>
                            )}
                            <button onClick={handleLogout} style={{
                                fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase',
                                color: 'rgba(255,255,255,0.5)', background: 'transparent', border: 'none', cursor: 'pointer'
                            }}>
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </nav>
        </motion.header>
    );
}
