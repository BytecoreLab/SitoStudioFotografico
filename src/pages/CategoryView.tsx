import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getByCategory, type Project } from '../services/projects';
import { categoryBySlug } from '../content/categories';
import Seo from '../components/Seo';
import NotFound from './NotFound';

export default function CategoryView() {
    const { slug } = useParams();
    const navigate = useNavigate();
    // Il risultato ricorda per quale categoria è stato caricato: se lo slug cambia,
    // «sta caricando» si ricava da solo, senza rimettere a true uno stato dentro l'effetto
    const [result, setResult] = useState<{ category: string; projects: Project[] } | null>(null);

    // Le categorie stanno in src/content/categories.ts, le stesse della barra «Vai a» del Portfolio.
    // Slug sconosciuto: category è undefined e la pagina mostra la 404 (TASK-011), più sotto.
    const category = categoryBySlug(slug);
    const categoryName = category?.name;

    useEffect(() => {
        if (!categoryName) return;
        // Se si cambia categoria prima che arrivi la risposta, quella vecchia si ignora
        let cancelled = false;
        getByCategory(categoryName)
            .catch(err => {
                console.error('Errore nel caricamento della categoria:', err);
                return [];
            })
            .then(projects => {
                if (!cancelled) setResult({ category: categoryName, projects });
            });
        return () => {
            cancelled = true;
        };
    }, [categoryName]);

    // Dopo gli hook (che vanno chiamati sempre, nello stesso ordine): una categoria che non esiste è una 404
    if (!category) {
        return (
            <NotFound
                title="Categoria non trovata"
                message="Questa raccolta non esiste. Nel Portfolio trovi tutte le categorie dei racconti."
            />
        );
    }

    const loading = result === null || result.category !== category.name;
    const projects = loading ? [] : result.projects;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '8rem 2rem', minHeight: '80vh', backgroundColor: 'var(--bg-primary)' }}>
            <Seo
                title={category.name}
                description={category.description ?? `${category.name}: i racconti di questa categoria nel Portfolio di Michele De Marco.`}
                image={category.cover}
            />
            <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                <p style={{ color: '#C9A84C', textTransform: 'uppercase', letterSpacing: '4px', fontSize: '0.85rem', marginBottom: '1rem' }}>Collezione</p>
                <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '3.5rem', fontWeight: 300, color: '#0a0a0a' }}>{categoryName}</h1>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '5rem', color: '#888' }}>Caricamento...</div>
            ) : projects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '5rem', border: '1px dashed #ccc', borderRadius: '8px', maxWidth: '600px', margin: '0 auto' }}>
                    <h3>Nessun progetto trovato per questa categoria.</h3>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '4rem', maxWidth: '1400px', margin: '0 auto' }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            onClick={() => navigate(`/progetti/${project.id}`)}
                            style={{ cursor: 'pointer' }}
                        >
                            <div style={{ width: '100%', aspectRatio: '4/5', overflow: 'hidden', backgroundColor: 'var(--bg-secondary)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                                <img
                                    src={project.cover_url}
                                    alt={project.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }}
                                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.08)'}
                                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                                />
                            </div>
                            <h3 style={{ marginTop: '1.5rem', fontFamily: 'Georgia, serif', fontSize: '1.4rem', fontWeight: 300, color: '#0a0a0a' }}>{project.title}</h3>
                        </motion.div>
                    ))}
                </div>
            )}
        </motion.div>
    );
}
