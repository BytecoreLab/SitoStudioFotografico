import { motion } from 'framer-motion';
export default function Contact() {
    return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '5rem' }}><h1>Contatti</h1></motion.div>;
}
