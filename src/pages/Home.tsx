import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Home() {
    const categorie = [
        { nome: "Matrimoni", keyword: "wedding,couple" },
        { nome: "Feste ed Eventi", keyword: "party,celebration" },
        { nome: "Video & Drone", keyword: "aerial,landscape" },
        { nome: "Servizi Corporate", keyword: "corporate,business" },
    ];

    const gold = '#C9A84C';

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>

            {/* HERO */}
            <section style={{
                height: '100vh',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                overflow: 'hidden'
            }}>
                <img
                    src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1600&q=80"
                    alt="hero"
                    style={{
                        position: 'absolute', inset: 0,
                        width: '100%', height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.45)'
                    }}
                />
                <div style={{ position: 'relative', zIndex: 1, padding: '2rem' }}>
                    <motion.p
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                        style={{ letterSpacing: '5px', textTransform: 'uppercase', color: gold, fontSize: '0.8rem', marginBottom: '1.5rem' }}
                    >
                        Campania · Italia
                    </motion.p>
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
                        style={{
                            fontFamily: 'Georgia, serif',
                            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                            fontWeight: 300,
                            color: 'white',
                            lineHeight: 1.2,
                            marginBottom: '1.5rem',
                            letterSpacing: '-1px'
                        }}
                    >
                        Emozioni da<br />rivivere per sempre.
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}
                        style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto 2.5rem', lineHeight: 1.8, letterSpacing: '0.5px' }}
                    >
                        Fotografia e Videomaking per Matrimoni ed Eventi Esclusivi.
                    </motion.p>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
                        <Link to="/progetti" style={{
                            display: 'inline-block',
                            border: `1px solid ${gold}`,
                            color: gold,
                            padding: '0.9rem 2.5rem',
                            fontSize: '0.75rem',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                            transition: 'background 0.3s, color 0.3s'
                        }}>
                            Scopri il Portfolio
                        </Link>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                    onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                    style={{
                        position: 'absolute',
                        bottom: '2rem',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        cursor: 'pointer'
                    }}
                >
    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', letterSpacing: '3px', textTransform: 'uppercase' }}>
        Scorri ↓
    </span>
                </motion.div>
            </section>

            {/* SERVIZI */}
            <section id="portfolio" style={{ backgroundColor: '#fff', padding: '6rem 3rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <p style={{ color: gold, letterSpacing: '4px', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '1rem' }}>Portfolio</p>
                    <h2 style={{ color: '#0a0a0a', fontFamily: 'Georgia, serif', fontSize: '2.5rem', fontWeight: 300 }}>Servizi & Categorie</h2>
                </div>
                <div style={{ maxWidth: '700px', margin: '0 auto' }}>
                    {categorie.map((cat, index) => (
                        <motion.div
                            key={cat.nome}
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '2rem',
                                padding: '2rem 0',
                                borderBottom: '1px solid rgba(0,0,0,0.08)',
                            }}
                        >
                <span style={{ color: gold, fontSize: '0.75rem', letterSpacing: '2px', minWidth: '30px' }}>
                    0{index + 1}
                </span>
                            <h3 style={{ color: '#0a0a0a', fontFamily: 'Georgia, serif', fontSize: '1.8rem', fontWeight: 300 }}>
                                {cat.nome}
                            </h3>
                        </motion.div>
                    ))}

                    <div style={{ textAlign: 'right', marginTop: '3rem' }}>
                        <Link to="/progetti" style={{
                            color: gold,
                            fontSize: '0.75rem',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                            borderBottom: `1px solid ${gold}`,
                            paddingBottom: '3px'
                        }}>
                            Vedi tutto il Portfolio →
                        </Link>
                    </div>
                </div>
            </section>
            {/* CHI SONO */}
            <section style={{ backgroundColor: '#fff', padding: '8rem 3rem' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>

                    {/* Foto sovrapposte */}
                    <div style={{ position: 'relative', height: '550px' }}>
                        <img
                            src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=500&q=80"
                            alt="foto 1"
                            style={{ position: 'absolute', top: 0, left: 0, width: '65%', height: '70%', objectFit: 'cover', zIndex: 1 }}
                        />
                        <img
                            src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&q=80"
                            alt="foto 2"
                            style={{ position: 'absolute', bottom: 0, right: 0, width: '65%', height: '70%', objectFit: 'cover', zIndex: 2, border: '6px solid white' }}
                        />
                    </div>

                    {/* Testo */}
                    <div>
                        <p style={{ color: '#C9A84C', letterSpacing: '4px', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '1rem' }}>Chi Sono</p>
                        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2.8rem', fontWeight: 300, marginBottom: '1rem', lineHeight: 1.2 }}>Michele<br/>De Marco</h2>
                        <div style={{ width: '50px', height: '1px', backgroundColor: '#C9A84C', marginBottom: '2rem' }}></div>
                        <p style={{ color: '#555', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.5rem' }}>
                            Sono un fotografo e videomaker campano specializzato in matrimoni ed eventi esclusivi.
                            Da oltre 10 anni racconto storie attraverso la mia lente, con uno stile naturale,
                            elegante e senza tempo.
                        </p>
                        <p style={{ color: '#555', lineHeight: 1.9, fontSize: '1rem', marginBottom: '2.5rem' }}>
                            Ogni servizio è unico, curato nei minimi dettagli per consegnarti ricordi
                            che durano per sempre. Lavoro in tutta la Campania e su tutto il territorio nazionale.
                        </p>
                        <Link to="/about" style={{ color: '#C9A84C', fontSize: '0.8rem', letterSpacing: '3px', textTransform: 'uppercase', borderBottom: '1px solid #C9A84C', paddingBottom: '3px' }}>
                            Scopri di più →
                        </Link>

                    </div>
                </div>
            </section>
        </motion.div>
    );
}
