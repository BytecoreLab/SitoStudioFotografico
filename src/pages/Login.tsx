import { useState } from 'react';
import { supabase } from '../services/supabaseClient';
import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import { pageMeta } from '../content/seo';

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

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <Seo {...pageMeta.login} noindex />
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
                </form>
                {message && <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'red' }}>{message}</p>}
            </div>
        </motion.div>
    );
}
