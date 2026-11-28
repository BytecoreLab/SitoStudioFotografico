import { motion } from 'framer-motion';

const servizi = [
    {
        icon: '◎',
        titolo: 'Fotografia Matrimoniale',
        testo: 'Raccontiamo il tuo giorno speciale con uno stile naturale e senza tempo. Ogni scatto cattura l\'emozione autentica del momento.'
    },
    {
        icon: '▷',
        titolo: 'Videomaking & Drone',
        testo: 'Realizziamo film emozionali del tuo matrimonio, arricchiti da riprese aeree con drone per una prospettiva unica e cinematografica.'
    },
    {
        icon: '◇',
        titolo: 'Feste ed Eventi',
        testo: 'Compleanni, battesimi, comunioni e eventi aziendali. Ogni occasione merita di essere immortalata con cura e professionalità.'
    },
    {
        icon: '△',
        titolo: 'Servizi Corporate',
        testo: 'Shooting professionali per aziende, personal branding, eventi aziendali e comunicazione visiva d\'impresa.'
    },
    {
        icon: '◈',
        titolo: 'Il Team',
        testo: 'Uno staff qualificato composto da operatori video, dronisti e collaboratori esperti per offrire un servizio completo a 360°.'
    },
    {
        icon: '✦',
        titolo: 'Tecnica e Passione',
        testo: 'Ogni dettaglio è curato con attenzione maniacale. Utilizziamo attrezzatura professionale di ultima generazione per risultati impeccabili.'
    },
];

export default function Studio() {
    const gold = '#C9A84C';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            {/* HERO */}
            <section data-nav-theme="dark" style={{
                height: '50vh',
                backgroundColor: 'var(--bg-dark)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                padding: '2rem',
                marginTop: '80px'
            }}>
                <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                    style={{ color: gold, letterSpacing: '5px', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '1.5rem' }}
                >
                    Lo Studio Fotografico
                </motion.p>
                <motion.h1
                    initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}
                    style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, color: 'white', letterSpacing: '-1px' }}
                >
                    I Servizi
                </motion.h1>
            </section>

            {/* SERVIZI GRID */}
            <section style={{ backgroundColor: 'var(--bg-primary)', padding: '7rem 3rem' }}>
                <div style={{
                    maxWidth: '1000px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '4rem 5rem'
                }}>
                    {servizi.map((s, index) => (
                        <motion.div
                            key={s.titolo}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            style={{ textAlign: 'center' }}
                        >
                            <div style={{ fontSize: '1.5rem', color: gold, marginBottom: '1.2rem' }}>
                                {s.icon}
                            </div>
                            <p style={{ letterSpacing: '3px', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: '1rem', color: '#111' }}>
                                {s.titolo}
                            </p>
                            <div style={{ width: '30px', height: '1px', backgroundColor: gold, margin: '0 auto 1rem' }}></div>
                            <p style={{ color: '#777', fontSize: '0.9rem', lineHeight: 1.8 }}>
                                {s.testo}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* QUOTE */}
            <section data-nav-theme="dark" style={{ backgroundColor: 'var(--bg-dark)', padding: '6rem 3rem', textAlign: 'center' }}>
                <motion.p
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.2rem, 3vw, 2rem)', fontWeight: 300, color: 'white', maxWidth: '700px', margin: '0 auto', lineHeight: 1.8, fontStyle: 'italic' }}
                >
                    "La fotografia è l'arte di congelare il tempo,<br/>rendendolo eterno."
                </motion.p>
                <div style={{ width: '40px', height: '1px', backgroundColor: gold, margin: '2rem auto 0' }}></div>
            </section>
        </motion.div>
    );
}