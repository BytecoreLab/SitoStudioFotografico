import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import PhotoStrip, { type StripPhoto } from '../components/PhotoStrip';
import '../styles/portfolio.css';

// Copie leggere per il web delle foto in src/assets/FotoPerHome (gli originali restano lì;
// le copie si rifanno con scripts/ottimizza-foto.ps1)
import galleria1 from '../assets/web/galleria-1-in-braccio.jpg';
import galleria2 from '../assets/web/galleria-2-velo-tramonto.jpg';
import galleria3 from '../assets/web/galleria-3-mamma-sulla-porta.jpg';
import galleria4 from '../assets/web/galleria-4-abito-porta-rossa.jpg';
import galleria5 from '../assets/web/galleria-5-papa-e-sposa.jpg';
import fotoInvito from '../assets/hero/02-sposa-terrazza.jpg';

// Definiamo come è fatto un Progetto nel nostro database
interface Project {
    id: string;
    title: string;
    category: string;
    cover_url: string;
    description: string | null;
}

// Si alternano bianco e nero e colore; quella orizzontale sta al centro,
// ritagliata in verticale sulla mamma (su telefono va in fondo, intera).
const galleryPhotos: StripPhoto[] = [
    { src: galleria1, alt: 'Lo sposo tiene in braccio la sposa nel giardino' },
    { src: galleria2, alt: 'Gli sposi sotto il velo al tramonto' },
    { src: galleria3, alt: 'La mamma della sposa sorride sulla porta mentre la sposa sistema il papà', position: '18% center', wide: true },
    { src: galleria4, alt: "L'abito da sposa appeso a una vecchia porta rossa" },
    { src: galleria5, alt: 'Il papà guarda la sposa prima di uscire di casa' },
];

const galleryClaims = [
    'Fotografia e videomaking per matrimoni.',
    'Matrimoni ed eventi esclusivi in Campania.',
    'Disponibile su tutto il territorio nazionale.',
];

// Le stesse categorie delle pagine /categoria/:slug
const categories = [
    { name: 'Matrimoni', slug: 'matrimoni' },
    { name: 'Feste ed Eventi', slug: 'feste-ed-eventi' },
    { name: 'Video & Drone', slug: 'video-drone' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const storyGroup: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

// La copertina si scopre dal basso con un leggero zoom (l'animazione parte dal blocco intero)
const reveal: Variants = {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
    show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease: [0.77, 0, 0.175, 1] } },
};

const zoom: Variants = {
    hidden: { scale: 1.2 },
    show: { scale: 1, transition: { duration: 1.8, ease: EASE } },
};

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    // Parallasse dell'invito finale: mentre la sezione attraversa lo schermo la foto,
    // più alta del riquadro, scorre più lenta della pagina e si sposta al suo interno.
    // Scelta voluta: resta attiva anche con "riduci animazioni" del sistema.
    const ctaRef = useRef<HTMLElement>(null);
    const { scrollYProgress: ctaProgress } = useScroll({ target: ctaRef, offset: ['start end', 'end start'] });
    const ctaPhotoY = useTransform(ctaProgress, [0, 1], ['-10%', '10%']);

    useEffect(() => {
        // Funzione asincrona che interroga Supabase
        const fetchProjects = async () => {
            try {
                // Peschiamo tutti i progetti ordinati dal più recente
                const { data, error } = await supabase
                    .from('projects')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (error) {
                    console.error("Errore durante il fetch da Supabase:", error);
                } else if (data) {
                    setProjects(data);
                }
            } catch (err) {
                console.error("Errore di rete:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <motion.div className="portfolio-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

            {/* Striscia di foto a tutta larghezza con la fascia salvia sotto */}
            <PhotoStrip photos={galleryPhotos} claims={galleryClaims} />

            {/* Titolo */}
            <motion.header
                className="portfolio-intro"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={storyGroup}
            >
                <motion.p className="portfolio-intro__eyebrow" variants={fadeUp}>Portfolio</motion.p>
                <motion.h1 className="portfolio-intro__title" variants={fadeUp}>Racconti in evidenza</motion.h1>
                <motion.p className="portfolio-intro__subtitle" variants={fadeUp}>
                    Una selezione dei miei migliori racconti visivi.
                </motion.p>
            </motion.header>

            {/* Barra "Vai a": porta alle pagine delle categorie */}
            <nav className="portfolio-jump" aria-label="Categorie">
                <span className="portfolio-jump__label">Vai a:</span>
                {categories.map(category => (
                    <Link key={category.slug} to={`/categoria/${category.slug}`}>{category.name}</Link>
                ))}
            </nav>

            {/* Racconti: un blocco per progetto, testo e copertina alternati */}
            {loading ? (
                <p className="portfolio-message">Caricamento dei racconti…</p>
            ) : projects.length === 0 ? (
                <p className="portfolio-message">Nuovi racconti in arrivo.</p>
            ) : (
                projects.map((project, index) => (
                    <motion.article
                        key={project.id}
                        className={`story${index % 2 === 1 ? ' is-reversed' : ''}`}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={storyGroup}
                    >
                        <div className="story__text">
                            <motion.span className="story__pill" variants={fadeUp}>{project.category}</motion.span>
                            <motion.h2 className="story__title" variants={fadeUp}>{project.title}</motion.h2>
                            {project.description && (
                                <motion.p className="story__desc" variants={fadeUp}>{project.description}</motion.p>
                            )}
                            <motion.div variants={fadeUp}>
                                <Link to={`/progetti/${project.id}`} className="story__link">Guarda la galleria →</Link>
                            </motion.div>
                        </div>

                        <motion.div className="story__media-wrap" variants={reveal}>
                            <Link to={`/progetti/${project.id}`} className="story__media" aria-label={`Apri la galleria: ${project.title}`}>
                                <motion.img
                                    src={project.cover_url}
                                    alt={project.title}
                                    decoding="async"
                                    variants={zoom}
                                    onError={(e) => e.currentTarget.src = `https://placehold.co/600x800/eeeeee/999999?text=Immagine+Non+Trovata`}
                                />
                            </Link>
                        </motion.div>
                    </motion.article>
                ))
            )}

            {/* Invito finale su foto a tutta larghezza */}
            <section className="portfolio-cta" data-nav-theme="dark" ref={ctaRef}>
                <motion.img className="portfolio-cta__photo" src={fotoInvito} alt="" style={{ y: ctaPhotoY }} />
                <div className="portfolio-cta__shade" />
                <motion.div
                    className="portfolio-cta__content"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={storyGroup}
                >
                    <motion.h2 className="portfolio-cta__title" variants={fadeUp}>
                        Raccontiamo insieme<br />il vostro giorno
                    </motion.h2>
                    <motion.div variants={fadeUp}>
                        <Link to="/contatti" className="portfolio-cta__button">Verifica la disponibilità</Link>
                    </motion.div>
                </motion.div>
            </section>

            {/* Catalogo dei lavori: tutte le gallerie, a schede verticali su fascia salvia */}
            {projects.length > 0 && (
                <section className="catalog" aria-labelledby="catalog-title">
                    <motion.div
                        className="catalog__head"
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.6 }}
                        variants={storyGroup}
                    >
                        <motion.p className="catalog__eyebrow" variants={fadeUp}>Catalogo dei lavori</motion.p>
                        <motion.h2 id="catalog-title" className="catalog__title" variants={fadeUp}>Matrimoni &amp; Eventi</motion.h2>
                    </motion.div>

                    <motion.div
                        className="catalog__grid"
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={storyGroup}
                    >
                        {projects.map(project => (
                            <motion.div key={project.id} variants={fadeUp}>
                                <Link to={`/progetti/${project.id}`} className="catalog__card">
                                    <motion.div className="catalog__cover" variants={reveal}>
                                        <motion.img
                                            src={project.cover_url}
                                            alt={project.title}
                                            decoding="async"
                                            variants={zoom}
                                            onError={(e) => e.currentTarget.src = `https://placehold.co/600x800/eeeeee/999999?text=Immagine+Non+Trovata`}
                                        />
                                    </motion.div>
                                    <p className="catalog__name">{project.title}</p>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>

                    <button type="button" className="catalog__top" aria-label="Torna in cima alla pagina" onClick={scrollToTop}>
                        ↑
                    </button>
                </section>
            )}
        </motion.div>
    );
}

function scrollToTop() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}
