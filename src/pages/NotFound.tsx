import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import { DisplayHeading, Eyebrow, OutlineButton } from '../components/ui';
import { pageMeta } from '../content/seo';
import { useMotionPresets } from '../lib/motion';
import '../styles/not-found.css';

export interface NotFoundProps {
    /** Il titolo grande; se manca: «Pagina non trovata», con «non trovata» accentato */
    title?: string;
    /** La frase sotto il titolo; se manca, quella generica per un indirizzo sbagliato */
    message?: ReactNode;
}

const DEFAULT_MESSAGE = "L'indirizzo che hai aperto non porta a nessuna pagina: forse è cambiato, o c'è un errore di battitura.";

/**
 * La pagina 404, nello stile del sito. È una pagina (la route path="*" di App.tsx) e anche
 * un componente: Progetto e Categoria la mostrano quando l'id o lo slug non esistono.
 *
 *   <NotFound />
 *   <NotFound title="Progetto non trovato" message="Questo racconto non c'è più…" />
 */
export default function NotFound({ title, message = DEFAULT_MESSAGE }: NotFoundProps) {
    const presets = useMotionPresets();

    return (
        <motion.section
            className="not-found"
            aria-labelledby="not-found-title"
            variants={presets.group}
            initial="hidden"
            animate="show"
        >
            {/* La scheda del browser dice quale pagina manca; Google non la mostra (noindex) */}
            <Seo title={title ?? pageMeta.notFound.title} description={pageMeta.notFound.description} noindex />

            <motion.div variants={presets.fadeUp}>
                <Eyebrow className="not-found__eyebrow">Errore 404</Eyebrow>
            </motion.div>

            <motion.div variants={presets.fadeUp}>
                <DisplayHeading level={1} size="hero" align="center" id="not-found-title">
                    {title ?? <>Pagina <em>non trovata</em></>}
                </DisplayHeading>
            </motion.div>

            <motion.span className="not-found__line" variants={presets.lineGrow} aria-hidden="true" />

            <motion.p className="not-found__message" variants={presets.fadeUp}>
                {message}
            </motion.p>

            <motion.nav className="not-found__actions" aria-label="Da dove ripartire" variants={presets.fadeUp}>
                <OutlineButton to="/">Torna alla Home</OutlineButton>
                <OutlineButton to="/progetti">Guarda il Portfolio</OutlineButton>
            </motion.nav>
        </motion.section>
    );
}
