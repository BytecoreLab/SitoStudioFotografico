import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { motion } from 'framer-motion';

// Importazioni magiche di Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function SingleProject() {
    const { id } = useParams(); // Catturo l'ID dalla barra degli indirizzi!
    const [project, setProject] = useState<any>(null);
    const [loading, setLoading] = useState(true);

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

    // Unisco la cover con le altre foto in un'unica super-lista temporanea per vederle tutte, se non ha una galleria mostro solo la cover!
    const allPhotos = project.gallery_urls && project.gallery_urls.length > 0
        ? [project.cover_url, ...project.gallery_urls]
        : [project.cover_url];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>

            {/* 1. SEZIONE SLIDESHOW FULL SCREEN CIREMATOGRAFICA */}
            <div style={{ height: '70vh', width: '100vw', backgroundColor: '#111' }}>
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3500, disableOnInteraction: false }}
                    loop={true}
                    style={{ width: '100%', height: '100%' }}
                >
                    {allPhotos.map((photoUrl: string, idx: number) => (
                        <SwiperSlide key={idx} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <img
                                src={photoUrl}
                                alt={`${project.title} - Scatto ${idx + 1}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* 2. SEZIONE DESCRIZIONE ED ELEGANZA */}
            <div style={{ maxWidth: '800px', margin: '4rem auto', padding: '0 2rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    {project.category}
                </p>
                <h1 style={{ fontSize: '3.5rem', fontWeight: 300, marginBottom: '2rem' }}>{project.title}</h1>

                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>
                    Un reportage fotografico che racconta l'energia irripetibile e l'eleganza di questo evento speciale attraverso istanti senza tempo e dettagli accurati.
                </p>
            </div>

            {/* 3. GRIGLIA STORICA SOTTOSTANTE (Opzionale, stile Pinterest) */}
            <div style={{ padding: '2rem 10vw 5rem 10vw', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                {allPhotos.map((photoUrl: string, idx: number) => (
                    <img key={'grid'+idx} src={photoUrl} alt="" style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover' }} />
                ))}
            </div>

        </motion.div>
    );
}
