import { useEffect, useState, type SyntheticEvent } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import PhotoStrip, { type StripPhoto } from '../components/PhotoStrip';
import { CtaBand, DisplayHeading, EditorialSplit, Eyebrow, SageBand } from '../components/ui';
import { useMotionPresets } from '../lib/motion';
// Le stesse categorie delle pagine /categoria/:slug: una sola fonte in src/content
import { categories } from '../content/categories';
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

// Se una copertina non arriva da Supabase, al suo posto compare un segnaposto (come prima).
// Il controllo evita un giro infinito nel caso non arrivasse nemmeno il segnaposto.
const COVER_FALLBACK = 'https://placehold.co/600x800/eeeeee/999999?text=Immagine+Non+Trovata';

function showCoverFallback(event: SyntheticEvent<HTMLImageElement>) {
    if (event.currentTarget.src !== COVER_FALLBACK) event.currentTarget.src = COVER_FALLBACK;
}

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    // Preset di movimento comuni (src/lib/motion.ts), ridotti se il sistema chiede meno animazioni
    const m = useMotionPresets();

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
                variants={m.group}
            >
                <motion.div variants={m.fadeUp}>
                    <Eyebrow className="portfolio-intro__eyebrow">Portfolio</Eyebrow>
                </motion.div>
                <motion.div variants={m.fadeUp}>
                    <DisplayHeading level={1} size="hero" className="portfolio-intro__title">
                        Racconti in evidenza
                    </DisplayHeading>
                </motion.div>
                <motion.p className="text-lead portfolio-intro__subtitle" variants={m.fadeUp}>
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
                    <EditorialSplit
                        key={project.id}
                        as="article"
                        image={project.cover_url}
                        alt={project.title}
                        reverse={index % 2 === 1}
                        imageLink={{ to: `/progetti/${project.id}`, label: `Apri la galleria: ${project.title}` }}
                        onImageError={showCoverFallback}
                    >
                        <motion.span className="story__pill" variants={m.fadeUp}>{project.category}</motion.span>
                        <motion.div variants={m.fadeUp}>
                            <DisplayHeading level={2} size="section" className="story__title">{project.title}</DisplayHeading>
                        </motion.div>
                        {project.description && (
                            <motion.p className="text-body story__desc" variants={m.fadeUp}>{project.description}</motion.p>
                        )}
                        <motion.div variants={m.fadeUp}>
                            <Link to={`/progetti/${project.id}`} className="story__link">Guarda la galleria →</Link>
                        </motion.div>
                    </EditorialSplit>
                ))
            )}

            {/* Invito finale su foto a tutta larghezza, con la parallasse di FullBleedImage */}
            <CtaBand
                title={<>Raccontiamo insieme<br />il vostro giorno</>}
                linkTo="/contatti"
                linkLabel="Verifica la disponibilità"
                image={fotoInvito}
                imagePosition="center 40%"
            />

            {/* Catalogo dei lavori: tutte le gallerie, a schede verticali su fascia salvia piena.
                SageBand rende antracite tutto il testo: il bianco sulla salvia (2,28:1) non si leggeva. */}
            {projects.length > 0 && (
                <SageBand deep className="catalog" labelledBy="catalog-title">
                    <motion.div
                        className="catalog__head"
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.6 }}
                        variants={m.group}
                    >
                        <motion.div variants={m.fadeUp}>
                            <Eyebrow className="catalog__eyebrow">Catalogo dei lavori</Eyebrow>
                        </motion.div>
                        <motion.div variants={m.fadeUp}>
                            <DisplayHeading id="catalog-title" level={2} size="statement" uppercase>
                                Matrimoni &amp; Eventi
                            </DisplayHeading>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="catalog__grid"
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={m.group}
                    >
                        {projects.map(project => (
                            <motion.div key={project.id} variants={m.fadeUp}>
                                <Link to={`/progetti/${project.id}`} className="catalog__card">
                                    <motion.div className="catalog__cover" variants={m.reveal}>
                                        <motion.img
                                            src={project.cover_url}
                                            alt={project.title}
                                            loading="lazy"
                                            decoding="async"
                                            variants={m.zoom}
                                            onError={showCoverFallback}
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
                </SageBand>
            )}
        </motion.div>
    );
}

function scrollToTop() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}
