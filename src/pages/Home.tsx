import { motion } from 'framer-motion';

export default function Home() {
    const categorie = ["Matrimoni", "Feste ed Eventi", "Video & Drone", "Servizi Corporate"];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{ paddingBottom: '5rem' }}
        >
            <section style={{
                height: '75vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                padding: '2rem'
            }}>
                <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                    style={{ textTransform: 'uppercase', letterSpacing: '3px', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}
                >
                    Campania | Italia
                </motion.p>
                <motion.h1
                    initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}
                    style={{ fontSize: '4rem', fontWeight: 300, marginBottom: '1.5rem', letterSpacing: '-1px' }}
                >
                    Emozioni da<br/>rivivere per sempre.
                </motion.h1>
                <motion.p
                    initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}
                    style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', marginBottom: '2rem', lineHeight: '1.6' }}
                >
                    Fotografia e Videomaking per Matrimoni ed Eventi Esclusivi. Raccontiamo la tua storia con uno stile spontaneo, elegante e senza tempo.
                </motion.p>
            </section>

            <section style={{ padding: '0 2rem' }}>
                <h2 style={{ fontSize: '1rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '2rem', borderBottom: '1px solid var(--bg-secondary)', paddingBottom: '1rem' }}>
                    Portfolio e Servizi
                </h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '3rem'
                }}>
                    {categorie.map((cat, index) => {
                        // Keyword per placehold.co/unsplash in modo da beccare foto inerenti
                        let keyword = cat === "Matrimoni" ? "wedding" : cat === "Feste ed Eventi" ? "party" : cat === "Video & Drone" ? "drone" : "corporate";
                        return (
                            <motion.div
                                key={crypto.randomUUID()}
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                style={{ cursor: 'pointer' }}
                            >
                                <div style={{
                                    width: '100%',
                                    aspectRatio: '4/5',
                                    backgroundColor: 'var(--bg-secondary)',
                                    overflow: 'hidden',
                                    position: 'relative'
                                }}>
                                    <img
                                        src={`https://source.unsplash.com/random/600x800/?${keyword},event`}
                                        alt={cat}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }}
                                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        onError={(e) => e.currentTarget.src = `https://placehold.co/600x800/eeeeee/999999?text=${cat.replace(' ', '+')}`}
                                    />
                                </div>
                                <h3 style={{ marginTop: '1rem', fontSize: '1.1rem', fontWeight: 500 }}>{cat}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.3rem' }}>Scopri i dettagli →</p>
                            </motion.div>
                        )})}
                </div>
            </section>
        </motion.div>
    );
}

