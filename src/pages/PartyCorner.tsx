import { motion } from 'framer-motion';
export default function PartyCorner() {
    return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '5rem' }}><h1>Party Corner</h1></motion.div>;
}
