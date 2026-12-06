import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import { pageMeta } from '../content/seo';

export default function PartyCorner() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '5rem' }}>
            <Seo {...pageMeta.party} />
            <h1>Party Corner</h1>
        </motion.div>
    );
}
