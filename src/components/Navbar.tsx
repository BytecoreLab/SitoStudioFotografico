import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../services/supabaseClient';
import type {Session} from '@supabase/supabase-js';

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [session, setSession] = useState<Session | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);

    const checkRole = async (userId: string) => {
        const { data } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', userId)
            .single();

        if (data && data.role === 'admin') setIsAdmin(true);
        else setIsAdmin(false);
    };

    useEffect(() => {
        // 1. Controlliamo se è loggato
        supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
            setSession(currentSession);
            if (currentSession) checkRole(currentSession.user.id);
        });

        // 2. Ascoltiamo il cambio di Sessione
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, currentSession) => {
            setSession(currentSession);
            if (currentSession) {
                checkRole(currentSession.user.id);
            } else {
                setIsAdmin(false); // Reset se fa logout
            }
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

    return (
        <motion.header
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
                position: 'sticky', top: 0,
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)', zIndex: 100,
                padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                borderBottom: '1px solid var(--bg-secondary)'
            }}
        >
            <Link to="/" style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '4px', textTransform: 'uppercase' }}>
                MICHELE DE MARCO
            </Link>

            <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                {navLinks.map((link) => (
                    <Link
                        key={link.name} to={link.path}
                        style={{
                            fontSize: '0.85rem', letterSpacing: '1px', textTransform: 'uppercase',
                            fontWeight: location.pathname === link.path ? 600 : 400,
                            color: location.pathname === link.path ? 'var(--accent-color)' : 'var(--text-secondary)',
                            borderBottom: location.pathname === link.path ? '1px solid currentColor' : 'none',
                            paddingBottom: '4px'
                        }}
                    >
                        {link.name}
                    </Link>
                ))}

                <Link to="/party" className="btn-primary" style={{ marginLeft: '1rem', padding: '0.7rem 1.2rem', fontSize: '0.8rem', backgroundColor: '#e63946', color: 'white', border: 'none', borderRadius: '4px' }}>
                    Party Corner 📸
                </Link>

                <div style={{ marginLeft: '1rem', paddingLeft: '1rem', borderLeft: '1px solid #ccc', display:'flex', gap: '1rem' }}>
                    {!session ? (
                        <Link to="/login" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>LOGIN / OSPITI</Link>
                    ) : (
                        <>
                            {/* MAGIA: Mostra Dashboard SOLO per l'Admin */}
                            {isAdmin && (
                                <Link to="/admin" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'green' }}>DASHBOARD</Link>
                            )}
                            <button
                                onClick={handleLogout}
                                style={{ fontSize: '0.85rem', fontWeight: 600, color: 'red', background: 'transparent', border: 'none', cursor: 'pointer' }}
                            >
                                LOGOUT
                            </button>
                        </>
                    )}
                </div>
            </nav>
        </motion.header>
    );
}

