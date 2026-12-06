import { motion } from 'framer-motion';
import { services, type ServiceId } from '../content/services';
import Seo from '../components/Seo';
import { pageMeta } from '../content/seo';

// Le icone sono solo grafica: restano qui, i testi dei servizi stanno in src/content/services.ts
const serviceIcons: Partial<Record<ServiceId, string>> = {
    matrimonio: '◎',
    video: '▷',
    eventi: '◇',
    corporate: '△',
};

// Questi due non sono servizi ma testi sullo studio: passano in src/content/studio.ts con TASK-019
const studioNotes = [
    {
        icon: '◈',
        title: 'Il Team',
        text: 'Uno staff qualificato composto da operatori video e collaboratori esperti per offrire un servizio completo a 360°.'
    },
    {
        icon: '✦',
        title: 'Tecnica e Passione',
        text: 'Ogni dettaglio è curato con attenzione maniacale. Utilizziamo attrezzatura professionale di ultima generazione per risultati impeccabili.'
    },
];

// Le schede della griglia: prima i servizi, poi i testi sullo studio, come prima
const cards = [
    ...services.map(service => ({ icon: serviceIcons[service.id] ?? '◇', title: service.title, text: service.text })),
    ...studioNotes,
];

export default function Studio() {
    const gold = '#C9A84C';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <Seo {...pageMeta.studio} />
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
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.title}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            style={{ textAlign: 'center' }}
                        >
                            <div style={{ fontSize: '1.5rem', color: gold, marginBottom: '1.2rem' }}>
                                {card.icon}
                            </div>
                            <p style={{ letterSpacing: '3px', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: '1rem', color: '#111' }}>
                                {card.title}
                            </p>
                            <div style={{ width: '30px', height: '1px', backgroundColor: gold, margin: '0 auto 1rem' }}></div>
                            <p style={{ color: '#777', fontSize: '0.9rem', lineHeight: 1.8 }}>
                                {card.text}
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