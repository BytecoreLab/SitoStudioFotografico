import { Link } from 'react-router-dom';
import mainLogo from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6).png';

export default function Footer() {
    return (
        <footer style={{
            padding: '4rem 2rem 2rem',
            backgroundColor: '#111',
            color: '#fff',
            textAlign: 'center',
            marginTop: '4rem'
        }}>
            <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <img src={mainLogo} alt="Michele De Marco" style={{ height: '80px', transform: 'scale(6)', transformOrigin: 'center center', objectFit: 'contain', marginBottom: '1.5rem' }} />
                <p style={{ color: '#888', fontSize: '0.9rem', maxWidth: '400px', margin: '0 auto' }}>
                    Racconti visivi eleganti e senza tempo per Matrimoni ed Eventi esclusivi in tutta Italia.
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem', fontSize: '0.9rem' }}>
                <Link to="/progetti" style={{ color: '#ccc', textDecoration: 'none', transition: 'color 0.3s' }}>Portfolio</Link>
                <Link to="/about" style={{ color: '#ccc', textDecoration: 'none', transition: 'color 0.3s' }}>Chi Sono</Link>
                <Link to="/contatti" style={{ color: '#ccc', textDecoration: 'none', transition: 'color 0.3s' }}>Contatti</Link>
            </div>

            <div style={{ fontSize: '0.8rem', color: '#555', borderTop: '1px solid #222', paddingTop: '2rem' }}>
                &copy; {new Date().getFullYear()} Michele De Marco. Tutti i diritti riservati. <br/>
                <Link to="/login" style={{ color: '#333', textDecoration: 'none', fontSize: '0.7rem' }}>Admin Area</Link>
            </div>
        </footer>
    );
}
