import { motion } from 'framer-motion';
import {Link} from 'react-router-dom';
import coverFeste from '../assets/cover-feste.png';
import coverDrone from '../assets/cover-drone.png';
import PhotoDeck from '../components/PhotoDeck';
import StickyScrollSection from '../components/StickyScrollSection';
import imgMichele from '../utils/Michele.png';

// Import Asset Ufficiali
import heroCopertina from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Copertina/DSC03309.jpg';
import matrimoni1 from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Matrimoni/DSC03270-Migliorato-NR.jpg';
import matrimoni2 from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Matrimoni/DSC03399.jpg';
import matrimoni3 from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Matrimoni/_DSC2798.jpg';
import feste2 from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Feste ed Eventi/_DSC3781-Migliorato-NR.jpg';
import trailerVideo from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Trailer/v&a trailer.mp4';


export default function Home() {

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
                    src={heroCopertina}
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

            {/* STICKY SCROLL SECTIONS (Edge-to-Edge Full Screen) */}
            <div id="portfolio">
                <StickyScrollSection 
                    title="Matrimoni" 
                    slug="matrimoni" 
                    images={[
                        matrimoni1,
                        matrimoni2,
                        matrimoni3
                    ]} 
                />
                
                <StickyScrollSection 
                    title="Feste ed Eventi" 
                    slug="feste-ed-eventi" 
                    images={[
                        coverFeste,
                        feste2,
                        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=80'
                    ]} 
                />

                <StickyScrollSection 
                    title="Video & Drone" 
                    slug="video-drone" 
                    images={[
                        coverDrone,
                        'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1600&q=80',
                        trailerVideo
                    ]} 
                />
            </div>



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
