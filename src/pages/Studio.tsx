import { motion } from 'framer-motion';
export default function Studio() {
    return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '5rem' }}><h1>Lo Studio</h1></motion.div>;
}
