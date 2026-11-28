import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { motion } from 'framer-motion';

// Imporzioni Swiper (Per il carosello in cima)
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Importazioni Lightbox (Per ingrandire le foto cliccandole)
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface ProjectData {
    id: string;
    title: string;
    category: string;
    cover_url: string;
    gallery_urls?: string[];
}

export default function SingleProject() {
    const { id } = useParams();
    const [project, setProject] = useState<ProjectData | null>(null);
    const [loading, setLoading] = useState(true);

    // Stato per gestire il Lightbox (indice della foto aperta. Se è -1, il lightbox è chiuso)
    const [openLightboxIndex, setOpenLightboxIndex] = useState<number>(-1);

    useEffect(() => {
        const fetchDetailedProject = async () => {
            const { data, error } = await supabase
                .from('projects')
                .select('*')
                .eq('id', id)
                .single();

            if (!error && data) setProject(data);
            setLoading(false);
        };

        if (id) fetchDetailedProject();
    }, [id]);

    if (loading) return <div style={{ padding: '6rem', textAlign: 'center' }}>Caricamento Dettagli...</div>;
    if (!project) return <div style={{ padding: '6rem', textAlign: 'center' }}>Progetto non trovato.</div>;

    const galleryWithoutDuplicates = (project.gallery_urls || [])
        .filter((url: string) => url !== project.cover_url);

    const allPhotos = [project.cover_url, ...galleryWithoutDuplicates];

    // Preparo l'array per la Lightbox nel formato voluto dalla libreria [{src: '...'}, {src: '...'}]
    const lightboxSlides = allPhotos.map(url => ({ src: url }));

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} style={{paddingTop: '70px' , backgroundColor: 'var(--bg-primary)'}}>

            {/* 1. SEZIONE SLIDESHOW FULL SCREEN CON TRUCCO "BLUR" PER FOTO VERTICALI */}
            <div data-nav-theme="dark" style={{ height: '75vh', width: '100vw', backgroundColor: 'var(--bg-dark)', overflow: 'hidden' }}>
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    loop={true}
                    style={{ width: '100%', height: '100%' }}
                >
                    {allPhotos.map((photoUrl: string, idx: number) => (
                        <SwiperSlide key={idx} style={{ position: 'relative', width: '100%', height: '100%' }}>

                            {/* Sfondo sfocato per riempire gli spazi (effetto premium) */}
                            <div style={{
                                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                                backgroundImage: `url(${photoUrl})`, backgroundSize: 'cover', backgroundPosition: 'center',
                                filter: 'blur(30px)', opacity: 0.5, zIndex: 1
                            }} />

                            {/* Foto originale e intonsa in primo piano */}
                            <img
                                src={photoUrl}
                                alt={`${project.title} - Scatto ${idx + 1}`}
                                style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%', objectFit: 'contain' }}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* 2. DESCRIZIONE TESTUALE E TITOLO */}
            <div style={{ maxWidth: '800px', margin: '4rem auto', padding: '0 2rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    {project.category}
                </p>
                <h1 style={{ fontSize: '3rem', fontWeight: 300, marginBottom: '2rem' }}>{project.title}</h1>

                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>
                    Esplora l'intera galleria cliccando su ogni singolo scatto per vederlo a tutto schermo ed apprezzare i dettagli, la luce e i colori del reportage fotografico.
                </p>
            </div>

            {/* 3. GRIGLIA STORICA SOTTOSTANTE (Cliccabile) */}
            <div style={{ padding: '0 5vw 5rem 5vw', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {allPhotos.map((photoUrl: string, idx: number) => (
                    <div
                        key={'grid'+idx}
                        style={{ cursor: 'pointer', overflow: 'hidden', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
                        onClick={() => setOpenLightboxIndex(idx)} /* Al click, dico alla Lightbox di aprirsi alla foto N° idx */
                    >
                        <img
                            src={photoUrl} alt=""
                            style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                        />
                    </div>
                ))}
            </div>

            {/* 4. LIGHTBOX COMPONENT - È nascosto, compare solo quando openLightboxIndex è >= 0 */}
            <Lightbox
                open={openLightboxIndex >= 0}
                close={() => setOpenLightboxIndex(-1)}
                index={openLightboxIndex >= 0 ? openLightboxIndex : 0}
                slides={lightboxSlides}
            />

        </motion.div>
    );
}
