import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer style={{
            padding: '4rem 2rem 2rem',
            backgroundColor: '#111',
            color: '#fff',
            textAlign: 'center',
            marginTop: '4rem'
        }}>
            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 300, letterSpacing: '4px', marginBottom: '1rem', textTransform: 'uppercase' }}>
                    Michele De Marco
                </h3>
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
