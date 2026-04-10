import { useState } from 'react';
import { supabase } from '../services/supabaseClient';
import { motion } from 'framer-motion';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    // Login Email Standard
    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('Controllo in corso...');
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setMessage(`Errore: ${error.message}`);
        else window.location.href = '/'; // Login Riuscito, vai alla Home
    };

    // Registrazione
    const handleSignup = async () => {
        setMessage('Ti stiamo registrando...');
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) setMessage(`Errore: ${error.message}`);
        else setMessage("Registrazione OK! Controlla la posta o effettua il login.");
    };

    // Login Social
    const handleSocialLogin = async (provider: 'google' | 'facebook') => {
        await supabase.auth.signInWithOAuth({ provider });
        // Supabase gestirà il redirect esterno e il ritorno al sito in automatico
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <div style={{ width: '100%', maxWidth: '400px', padding: '2.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', fontWeight: 300 }}>Accedi</h2>

                <form onSubmit={handleEmailLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="email" placeholder="La tua Email" required value={email} onChange={(e) => setEmail(e.target.value)}
                        style={{ padding: '0.8rem', border: '1px solid #ccc', borderRadius: '4px' }}
                    />
                    <input
                        type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)}
                        style={{ padding: '0.8rem', border: '1px solid #ccc', borderRadius: '4px' }}
                    />
                    <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>Login</button>
                    <button type="button" onClick={handleSignup} style={{ backgroundColor: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', textDecoration: 'underline' }}>
                        Non hai un account? Registrati
                    </button>
                </form>

                <div style={{ textAlign: 'center', margin: '2rem 0', color: 'var(--text-secondary)' }}>— Oppure —</div>

                {/* Pulsanti Social (Attivabili dopo su Supabase) */}
                <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                    <button onClick={() => handleSocialLogin('google')} style={{ padding: '0.8rem', backgroundColor: 'white', color: 'black', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}>
                        Login con Google
                    </button>
                    <button onClick={() => handleSocialLogin('facebook')} style={{ padding: '0.8rem', backgroundColor: '#1877F2', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}>
                        Login con Facebook
                    </button>
                </div>

                {message && <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'red' }}>{message}</p>}
            </div>
        </motion.div>
    );
}
