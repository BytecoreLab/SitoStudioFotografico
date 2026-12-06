import { motion } from 'framer-motion';
import imgMichele from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/About/DSC05416.JPG';
import Seo from '../components/Seo';
import { pageMeta } from '../content/seo';

const stats = [
    { numero: '50+', label: 'Matrimoni fotografati' },
    { numero: '50+', label: 'Eventi realizzati' },
    { numero: '100+', label: 'Clienti soddisfatti' },
];

const valori = [
    { titolo: 'Spontaneità', testo: 'Credo che i momenti più belli siano quelli rubati alla vita vera. Non poso, racconto.' },
    { titolo: 'Eleganza', testo: 'Ogni scatto è curato nei minimi dettagli per restituire un risultato raffinato e senza tempo.' },
    { titolo: 'Emozione', testo: 'Il mio obiettivo è farti rivivere ogni sensazione ogni volta che guardi le tue foto.' },
    { titolo: 'Professionalità', testo: 'Attrezzatura di ultima generazione e anni di esperienza al servizio del tuo giorno speciale.' },
];

export default function About() {
    const gold = '#C9A84C';

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Seo {...pageMeta.about} />

            {/* HERO */}
            <section data-nav-theme="dark" style={{
                height: '100vh',
                backgroundColor: 'var(--bg-dark)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                overflow: 'hidden'
            }}>
                <img
                    src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=1600&q=80"
                    alt="about hero"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)' }}
                />
                <div style={{ position: 'relative', zIndex: 1, padding: '2rem' }}>
                    <motion.p
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                        style={{ color: gold, letterSpacing: '5px', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '1.5rem' }}
                    >
                        Fotografo & Videomaker
                    </motion.p>
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
                        style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(3rem, 7vw, 6rem)', fontWeight: 300, color: 'white', lineHeight: 1.1, marginBottom: '2rem' }}
                    >
                        Michele<br />De Marco
                    </motion.h1>
                    <motion.div
                        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 0.8 }}
                        style={{ width: '60px', height: '1px', backgroundColor: gold, margin: '0 auto' }}
                    />
                </div>
            </section>

            {/* BIO */}
            <section style={{ backgroundColor: 'var(--bg-primary)', padding: '8rem 3rem' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
                    <motion.div
                        initial={{ x: -40, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        style={{
                            position: 'relative',
                            height: '600px',
                        }}
                    >
                        {/* Immagine principale */}
                        <img
                            src={imgMichele}
                            alt="Michele De Marco"
                            style={{
                                position: 'absolute',
                                top: '-10%',
                                left: '15%',
                                width: '70%',
                                height: '80%',
                                objectFit: 'cover',
                                borderRadius: '20px',
                                zIndex: 1,
                                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                            }}
                        />

                        {/* Seconda immagine sovrapposta */}
                        <img
                            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&q=80"
                            alt="Michele De Marco 2"
                            style={{
                                position: 'absolute',
                                bottom: '-15%',
                                left: '-5%',
                                width: '50%',
                                height: '40%',
                                objectFit: 'cover',
                                borderRadius: '20px',
                                zIndex: 2,
                                opacity: 0.95,
                                boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                            }}
                        />

                        {/* Immagine piccola */}
                        <img
                            src="https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=400&q=80"
                            alt="al lavoro"
                            style={{
                                position: 'absolute',
                                bottom: '-20%',
                                right: '-5%',
                                width: '55%',
                                height: '45%',
                                objectFit: 'cover',
                                border: '6px solid white',
                                borderRadius: '20px',
                                zIndex: 3,
                                boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                            }}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                    >
                        <p style={{ color: gold, letterSpacing: '4px', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Chi Sono</p>
                        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2.5rem', fontWeight: 300, marginBottom: '1rem', lineHeight: 1.2 }}>
                            Racconto storie<br />attraverso la luce.
                        </h2>
                        <div style={{ width: '40px', height: '1px', backgroundColor: gold, marginBottom: '2rem' }} />
                        <p style={{ color: '#555', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.5rem' }}>
                            Sono Michele De Marco, fotografo e videomaker campano con esperienza
                            nel racconto visivo di matrimoni ed eventi esclusivi. Nasco con una macchina fotografica
                            in mano e una passione viscerale per la luce e le persone.
                        </p>
                        <p style={{ color: '#555', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.5rem' }}>
                            Il mio stile è spontaneo, elegante e senza tempo. Non cerco la posa perfetta —
                            cerco il momento vero, quello che fa stringere il cuore ogni volta che lo riguardi.
                        </p>
                        <p style={{ color: '#555', lineHeight: 1.9, fontSize: '1rem', marginBottom: '2.5rem' }}>
                            Integro fotografia professionale e videomaking cinematografico
                            per offrirti un racconto visivo completo del tuo giorno più bello.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* STATS */}
            <section data-nav-theme="dark" style={{ backgroundColor: 'var(--bg-dark)', padding: '5rem 3rem' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', textAlign: 'center' }}>
                    {stats.map((s, index) => (
                        <motion.div
                            key={s.label}
                            initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.6 }}
                        >
                            <p style={{ fontFamily: 'Georgia, serif', fontSize: '3rem', fontWeight: 300, color: gold, marginBottom: '0.5rem' }}>{s.numero}</p>
                            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase' }}>{s.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* VALORI */}
            <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '8rem 3rem' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                        <p style={{ color: gold, letterSpacing: '4px', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: '1rem' }}>Il mio approccio</p>
                        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2.5rem', fontWeight: 300 }}>I miei valori</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '3rem 5rem' }}>
                        {valori.map((v, index) => (
                            <motion.div
                                key={v.titolo}
                                initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.6 }}
                            >
                                <div style={{ width: '30px', height: '1px', backgroundColor: gold, marginBottom: '1.5rem' }} />
                                <h3 style={{ fontSize: '1.1rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem', color: '#111' }}>{v.titolo}</h3>
                                <p style={{ color: '#777', lineHeight: 1.9, fontSize: '0.95rem' }}>{v.testo}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section data-nav-theme="dark" style={{ backgroundColor: 'var(--bg-dark)', padding: '7rem 3rem', textAlign: 'center' }}>
                <motion.p
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    style={{ color: gold, letterSpacing: '4px', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: '1.5rem' }}
                >
                    Iniziamo insieme
                </motion.p>
                <motion.h2
                    initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                    style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: 'white', marginBottom: '2.5rem' }}
                >
                    Raccontiamo la tua storia.
                </motion.h2>
                <motion.a
                    href="/contatti"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
                    style={{ display: 'inline-block', border: `1px solid ${gold}`, color: gold, padding: '1rem 3rem', fontSize: '0.75rem', letterSpacing: '3px', textTransform: 'uppercase' }}
                >
                    Contattami →
                </motion.a>
            </section>

        </motion.div>
    );
}
