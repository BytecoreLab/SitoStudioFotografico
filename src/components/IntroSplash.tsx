import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';
import logoNero from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6)nero.png';

// Il logo resta visibile almeno MIN_MS; se la prima foto della hero non è ancora pronta
// si aspetta, ma mai oltre MAX_MS (su una connessione lenta il sito si apre comunque).
// Scelta voluta: tempi ed effetto sono gli stessi anche con "riduci animazioni" del sistema.
const MIN_MS = 2200;
const MAX_MS = 5000;

interface IntroSplashProps {
    /** true quando la prima foto della hero è caricata */
    ready: boolean;
    /** chiamata quando l'intro può chiudersi; il genitore la smonta e parte la dissolvenza */
    onFinish: () => void;
}

export default function IntroSplash({ ready, onFinish }: IntroSplashProps) {
    const [minElapsed, setMinElapsed] = useState(false);
    const [maxElapsed, setMaxElapsed] = useState(false);

    // Blocca lo scroll finché la pagina bianca è visibile
    useEffect(() => {
        window.scrollTo(0, 0);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    useEffect(() => {
        const minTimer = window.setTimeout(() => setMinElapsed(true), MIN_MS);
        const maxTimer = window.setTimeout(() => setMaxElapsed(true), MAX_MS);
        return () => {
            window.clearTimeout(minTimer);
            window.clearTimeout(maxTimer);
        };
    }, []);

    useEffect(() => {
        if ((minElapsed && ready) || maxElapsed) onFinish();
    }, [minElapsed, maxElapsed, ready, onFinish]);

    return (
        <motion.div
            className="intro-splash"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        >
            <motion.img
                src={logoNero}
                alt=""
                draggable={false}
                className="intro-splash__logo"
                initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.6, ease: 'easeIn' } }}
                transition={{ duration: 1.2, ease: EASE_OUT }}
            />
        </motion.div>
    );
}
