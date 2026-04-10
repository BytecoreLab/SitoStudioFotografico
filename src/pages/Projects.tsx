import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../services/supabaseClient';
import { useNavigate } from 'react-router-dom';

// Definiamo come è fatto un Progetto nel nostro database
interface Project {
    id: string;
    title: string;
    category: string;
    cover_url: string;
}

export default function Projects() {
    const navigate = useNavigate();
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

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
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ padding: '4rem 2rem', minHeight: '80vh' }}
        >
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 300, marginBottom: '1rem' }}>Portfolio</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Una selezione dei miei migliori racconti visivi.</p>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>
                    Caricamento progetti in corso...
                </div>
            ) : projects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)', border: '1px dashed #ccc', borderRadius: '8px' }}>
                    <h3>Ancora nessun progetto caricato.</h3>
                    <p>Vai sulla dashboard di Supabase (Table Editor {">"} projects) per inserire una riga!</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                    gap: '3rem'
                }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            onClick={() => navigate(`/progetti/${project.id}`)}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            style={{ cursor: 'pointer' }}
                        >
                            <div style={{
                                width: '100%',
                                aspectRatio: '4/5',
                                backgroundColor: 'var(--bg-secondary)',
                                overflow: 'hidden'
                            }}>
                                <img
                                    src={project.cover_url}
                                    alt={project.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }}
                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                    onError={(e) => e.currentTarget.src = `https://placehold.co/600x800/eeeeee/999999?text=Immagine+Non+Trovata`}
                                />
                            </div>
                            <h3 style={{ marginTop: '1.2rem', fontSize: '1.2rem', fontWeight: 500 }}>{project.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.3rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                {project.category}
                            </p>
                        </motion.div>
                    ))}
                </div>
            )}
        </motion.div>
    );
}
