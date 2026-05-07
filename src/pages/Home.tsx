import { motion } from 'framer-motion';
import {Link, useNavigate} from 'react-router-dom';
import coverMatrimoni from '../assets/cover-matrimoni.png';
import coverFeste from '../assets/cover-feste.png';
import coverDrone from '../assets/cover-drone.png';
import PhotoDeck from '../components/PhotoDeck';
import imgMichele from '../utils/Michele.png';


export default function Home() {

    const navigate = useNavigate();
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
                        objectPosition: 'center 30%', // <-- Aggiungi questa riga! (20% focalizza più in alto)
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

            {/* SERVIZI & CATEGORIE - IMMERSIVO CON STUCCO CLASSICO */}
            <section id="portfolio" style={{
                backgroundColor: '#FDFBF7', // Avorio elegantissimo
                // Effetto Stucco Veneziano / Rilievo Classico generato dinamicamente
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Cfilter id='stucco'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.015' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 0, 0 1 0 0 0, 0 0 1 0 0, 0 0 0 0.05 0' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23stucco)'/%3E%3C/svg%3E")`,
                padding: '8rem 0',
                overflow: 'hidden'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <p style={{ color: gold, letterSpacing: '4px', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem' }}>Portfolio</p>
                    <h2 style={{ color: '#0a0a0a', fontFamily: 'Georgia, serif', fontSize: '3.5rem', fontWeight: 300 }}>Le Collezioni</h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
                    {[
                        { nome: 'Matrimoni', slug: 'matrimoni', img: coverMatrimoni, keyword: 'wedding' },
                        { nome: 'Feste ed Eventi', slug: 'feste-ed-eventi', img: coverFeste, keyword: 'event' },
                        { nome: 'Video & Drone', slug: 'video-drone', img: coverDrone, keyword: 'aerial' }
                    ].map((cat, index) => (
                        <div key={cat.nome} style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

                            {/* Titolo Sezione */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid rgba(0,0,0,0.08)', paddingBottom: '1rem', marginBottom: '4rem' }}>
                                <h3 style={{ color: '#0a0a0a', fontFamily: 'Georgia, serif', fontSize: '2.5rem', fontWeight: 300 }}>
                                    {cat.nome}
                                </h3>
                                <button
                                    onClick={() => navigate(`/categoria/${cat.slug}`)}
                                    style={{ background: 'none', border: 'none', color: gold, fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer', padding: '0.5rem 0', transition: 'opacity 0.3s' }}
                                    onMouseOver={e => e.currentTarget.style.opacity = '0.6'}
                                    onMouseOut={e => e.currentTarget.style.opacity = '1'}
                                >
                                    Scopri →
                                </button>
                            </div>

                            {/* Composizione Immersiva (Fluttuante) */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>

                                {/* 1. Foto Ufficiale (Centrale) - Entra e poi fa un lento zoom continuo */}
                                <motion.div
                                    initial={{ y: 100, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                    style={{ width: '100%', maxWidth: '550px', aspectRatio: '3/4', backgroundColor: '#e0e0e0', zIndex: 2, boxShadow: '0 30px 60px rgba(0,0,0,0.2)', overflow: 'hidden' }}
                                >
                                    <motion.img
                                        src={cat.img}
                                        alt={`${cat.nome} 1`}
                                        animate={{ scale: [1, 1.05, 1] }} // Zoom lentissimo continuo
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </motion.div>

                                {/* 2. Placeholder 1 (Sinistra) - Fluttua su e giù */}
                                <motion.div
                                    initial={{ x: -100, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                    style={{ width: '65%', maxWidth: '350px', aspectRatio: '4/5', alignSelf: 'flex-start', position: 'relative', marginTop: '-200px', zIndex: 1, boxShadow: '0 15px 40px rgba(0,0,0,0.15)', overflow: 'hidden' }}
                                >
                                    <motion.img
                                        src={`https://images.unsplash.com/photo-random?${cat.keyword}&sig=${index}1`}
                                        alt="placeholder"
                                        animate={{ y: [0, -15, 0] }} // Effetto fluttuante (Respiro)
                                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                        style={{ width: '100%', height: '110%', objectFit: 'cover', filter: 'grayscale(100%) contrast(1.2)' }}
                                    />
                                </motion.div>

                                {/* 3. Placeholder 2 (Destra) - Fluttua asincrono */}
                                <motion.div
                                    initial={{ x: 100, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    style={{ width: '75%', maxWidth: '400px', aspectRatio: '1/1', alignSelf: 'flex-end', position: 'relative', marginTop: '-150px', zIndex: 3, boxShadow: '0 20px 50px rgba(0,0,0,0.2)', overflow: 'hidden' }}
                                >
                                    <motion.img
                                        src={`https://images.unsplash.com/photo-random?${cat.keyword}&sig=${index}2`}
                                        alt="placeholder"
                                        animate={{ y: [0, 20, 0] }} // Fluttua al contrario per dinamismo
                                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                        style={{ width: '100%', height: '110%', objectFit: 'cover', filter: 'grayscale(100%) contrast(1.2)' }}
                                    />
                                </motion.div>

                            </div>
                        </div>
                    ))}
                </div>
            </section>



            {/* CHI SONO */}
            <section style={{ backgroundColor: '#fff', padding: '8rem 3rem' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>

                    {/* Mazzo di Carte Animato */}
                    <div style={{ position: 'relative', height: '600px' }}>
                        <PhotoDeck
                            images={[
                                imgMichele, // La foto personalizzata in cima
                                'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=500&q=80',
                                'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&q=80'
                            ]}
                        />
                    </div>


                    {/* Testo */}
                    <div>
                        <p style={{ color: '#C9A84C', letterSpacing: '4px', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '1rem' }}>Chi Sono</p>
                        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2.8rem', fontWeight: 300, marginBottom: '1rem', lineHeight: 1.2 }}>Michele<br/>De Marco</h2>
                        <div style={{ width: '50px', height: '1px', backgroundColor: '#C9A84C', marginBottom: '2rem' }}></div>
                        <p style={{ color: '#555', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.5rem' }}>
                            Sono un fotografo e videomaker campano specializzato in matrimoni ed eventi esclusivi.
                            Da anni racconto storie attraverso la mia lente, con uno stile naturale,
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
