import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import mainLogo from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6).png';

export default function Footer() {
    return (
        <footer data-nav-theme="dark" style={{
            padding: '4rem 2rem 2rem',
            backgroundColor: 'var(--bg-darkest)',
            color: '#fff',
            textAlign: 'center',
            marginTop: '4rem'
        }}>
            <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* Logo ritagliato sulla scritta (vedi .brand-logo in index.css), largo al massimo il 78% dello schermo */}
                <span className="brand-logo" style={{ '--logo-w': 'min(340px, 78vw)', marginBottom: '1.5rem' } as CSSProperties}>
                    <img src={mainLogo} alt="Michele De Marco" />
                </span>
                <p style={{ color: '#888', fontSize: '0.9rem', maxWidth: '400px', margin: '0 auto' }}>
                    Racconti visivi eleganti e senza tempo per Matrimoni ed Eventi esclusivi in tutta Italia.
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem', fontSize: '0.9rem' }}>
                <Link to="/progetti" style={{ color: '#ccc', textDecoration: 'none', transition: 'color 0.3s' }}>Portfolio</Link>
                <Link to="/about" style={{ color: '#ccc', textDecoration: 'none', transition: 'color 0.3s' }}>Chi Sono</Link>
                <Link to="/contatti" style={{ color: '#ccc', textDecoration: 'none', transition: 'color 0.3s' }}>Contatti</Link>
            </div>

            <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2rem' }}>
                &copy; {new Date().getFullYear()} Michele De Marco. Tutti i diritti riservati. <br/>
                <Link to="/login" style={{ color: 'rgba(255,255,255,0.22)', textDecoration: 'none', fontSize: '0.7rem' }}>Admin Area</Link>
            </div>
        </footer>
    );
}
