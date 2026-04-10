import { motion } from 'framer-motion';

export default function About() {
    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ padding: '8rem 2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
        >
            <h1 style={{ fontSize: '3rem', fontWeight: 300, marginBottom: '2rem' }}>Chi Sono</h1>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
                Sono <strong>Michele De Marco</strong>, fotografo e videomaker specializzato in Wedding e reportage di Eventi. La mia base operativa è in Campania, ma il mio lavoro mi porta ovunque ci sia una bella storia da raccontare.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-secondary)', marginTop: '1.5rem' }}>
                Il mio approccio è orientato alla spontaneità: credo che le immagini e i video più belli siano quelli rubati agli istanti di vera felicità e commozione.
                Oltre alla fotografia, integro riprese video professionali e servizi con drone, per offrirvi un racconto visivo completo e spettacolare ad ogni livello.
            </p>
        </motion.div>
    );
}
