import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import { createProject, deleteProject, getProjects, updateProject, type Project } from '../services/projects';
import ProjectDetailsFields from '../components/admin/ProjectDetailsFields';
import { detailsFormFrom, emptyDetailsForm, readDetailsForm, type ProjectDetailsForm } from '../components/admin/projectForm';
import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import { pageMeta } from '../content/seo';

/** Il messaggio di un errore qualunque, per la riga di stato. */
function errorMessage(err: unknown): string {
    return err instanceof Error ? err.message : String(err);
}

/** 'AAAA-MM-GG' → '12/06/2026'. In UTC, così il giorno non scivola di uno col fuso orario. */
function formatEventDate(isoDay: string): string {
    return new Date(isoDay).toLocaleDateString('it-IT', { timeZone: 'UTC' });
}


export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<'upload' | 'manage' | 'users'>('upload');
    const [status, setStatus] = useState('');

    // ---------- STATI PER TAB 'USERS' ----------
    const [utenti, setUtenti] = useState<{ id: string; role: string; email?: string }[]>([]);

    // ---------- STATI PER TAB 'MANAGE' ----------
    const [allProjects, setAllProjects] = useState<Project[]>([]);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    // ---------- STATI PER TAB 'UPLOAD' E EDIT ----------
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Matrimoni');
    const [coverFile, setCoverFile] = useState<File | null>(null);
    const [galleryFiles, setGalleryFiles] = useState<FileList | null>(null);
    // Luogo, data, introduzione, crediti, in evidenza e ordine (TASK-010)
    const [details, setDetails] = useState<ProjectDetailsForm>(emptyDetailsForm);


    // ============================================
    // FUNZIONI GENERALI DI RECUPERO DATI
    // ============================================
    const fetchUsers = async () => {
        const { data } = await supabase.from('profiles').select('*');
        if (data) setUtenti(data);
    };

    const fetchProjects = async () => {
        try {
            setAllProjects(await getProjects());
        } catch (err: unknown) {
            setStatus("Errore nel caricare i progetti: " + errorMessage(err));
        }
    };

    // Il modulo di caricamento torna vuoto: niente dati di un progetto aperto prima finiscono in uno nuovo
    const resetUploadForm = () => {
        setTitle(''); setCategory('Matrimoni'); setDetails(emptyDetailsForm());
    };

    useEffect(() => {
        if (activeTab === 'users') fetchUsers();
        if (activeTab === 'manage') fetchProjects();
    }, [activeTab]);


    // ============================================
    // 1. CREAZIONE NUOVO PROGETTO
    // ============================================
    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!coverFile) return setStatus("Errore: La foto/video copertina è obbligatoria.");
        // Prima si controllano i campi nuovi: se c'è un errore non si carica nessun file
        const read = readDetailsForm(details);
        if (!read.ok) return setStatus(read.error);
        setStatus("1/3 Caricamento copertina in corso...");

        try {
            const coverExt = coverFile.name.split('.').pop();
            const coverPath = `cover-${Date.now()}.${coverExt}`;

            const { error: coverErr } = await supabase.storage.from('progetti').upload(coverPath, coverFile);
            if (coverErr) throw coverErr;
            const { data: { publicUrl: coverUrl } } = supabase.storage.from('progetti').getPublicUrl(coverPath);

            setStatus(`2/3 Caricamento galleria mista (${galleryFiles?.length || 0} file)...`);
            const mediaUrls: string[] = [];
            if (galleryFiles) {
                for (let i = 0; i < galleryFiles.length; i++) {
                    const f = galleryFiles[i];
                    const ext = f.name.split('.').pop();
                    const pPath = `gallery-${Date.now()}-${i}.${ext}`;

                    await supabase.storage.from('progetti').upload(pPath, f);
                    const { data: { publicUrl } } = supabase.storage.from('progetti').getPublicUrl(pPath);
                    mediaUrls.push(publicUrl);
                }
            }

            setStatus("3/3 Salvataggio dati finali...");
            await createProject({ title, category, cover_url: coverUrl, gallery_urls: mediaUrls, ...read.details });

            setStatus("Progetto Caricato con successo 🔥");
            resetUploadForm(); setCoverFile(null); setGalleryFiles(null);
        } catch (err: unknown) {
            setStatus("Errore tragico: " + (err instanceof Error ? err.message : String(err)));
        }
    };


    // ============================================
    // 2. ELIMINAZIONE PROGETTO ESISTENTE
    // ============================================
    const handleDeleteProject = async (id: string, projTitle: string) => {
        if (!window.confirm(`Sei sicuro di voler ELIMINARE PER SEMPRE il lavoro "${projTitle}"?`)) return;

        try {
            await deleteProject(id);
            setStatus("Progetto disintegrato con successo!");
            fetchProjects(); // Aggiorna la vista
        } catch (err: unknown) {
            setStatus("Errore di eliminazione: " + errorMessage(err));
        }
    };

    // L'interruttore «in evidenza» dell'elenco: salva subito, senza aprire la modifica
    const handleToggleFeatured = async (proj: Project) => {
        const featured = !proj.featured;
        try {
            await updateProject(proj.id, { featured });
            setAllProjects(list => list.map(p => (p.id === proj.id ? { ...p, featured } : p)));
            setStatus(featured ? `«${proj.title}» ora è in evidenza.` : `«${proj.title}» non è più in evidenza.`);
        } catch (err: unknown) {
            setStatus("Errore: in evidenza non aggiornato. " + errorMessage(err));
        }
    };


    // ============================================
    // 3. EDIT (MODIFICA) PROGETTO ESISTENTE
    // ============================================
    const openEditMode = (proj: Project) => {
        setEditingProject(proj);
        setTitle(proj.title);
        setCategory(proj.category);
        // Il modulo parte dai dati che il progetto ha già: salvando senza toccare nulla non si perde niente
        setDetails(detailsFormFrom(proj));
        setStatus('');
    };

    // Salva titolo, categoria e campi nuovi insieme. Copertina, galleria e descrizione non si toccano.
    const handleSaveDetails = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingProject) return;
        const read = readDetailsForm(details);
        if (!read.ok) return setStatus(read.error);

        setStatus("Salvataggio dei dettagli...");
        try {
            await updateProject(editingProject.id, { title, category, ...read.details });
            setStatus("Dettagli aggiornati!");
            setEditingProject({ ...editingProject, title, category, ...read.details });
            fetchProjects();
        } catch (err: unknown) {
            setStatus("Errore aggiornamento dei dettagli: " + errorMessage(err));
        }
    };

    const handleRemovePhotoFromGallery = async (photoUrlToRemove: string) => {
        if (!editingProject) return;
        if (!window.confirm("Rimuovere definitivamente questo scatto dalla galleria?")) return;

        // Filtriamo l'array togliendo il link cliccato
        const newGallery = editingProject.gallery_urls.filter((url: string) => url !== photoUrlToRemove);
        try {
            await updateProject(editingProject.id, { gallery_urls: newGallery });
            setEditingProject({ ...editingProject, gallery_urls: newGallery });
            setStatus("Scatto rimosso correttamente!");
        } catch (err: unknown) {
            setStatus("Errore: scatto non rimosso. " + errorMessage(err));
        }
    };

    const handleAddPhotosToExisting = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!editingProject) return;
        const files = e.target.files;
        if (!files || files.length === 0) return;
        setStatus(`Aggiunta in corso di ${files.length} nuovi scatti... attesa...`);

        try {
            const newMediaUrls: string[] = [...(editingProject.gallery_urls || [])];
            for (let i = 0; i < files.length; i++) {
                const f = files[i];
                const ext = f.name.split('.').pop();
                const pPath = `append-${Date.now()}-${i}.${ext}`;
                await supabase.storage.from('progetti').upload(pPath, f);
                const { data: { publicUrl } } = supabase.storage.from('progetti').getPublicUrl(pPath);
                newMediaUrls.push(publicUrl);
            }

            await updateProject(editingProject.id, { gallery_urls: newMediaUrls });
            setEditingProject({ ...editingProject, gallery_urls: newMediaUrls });
            setStatus("Foto nuove attaccate in coda con successo!");
        } catch(_err) {
            console.error(_err); // <-- Aggiungi questa riga qui!
            setStatus("Errore durante l'aggiunta media.");
        }
    };

    // ============================================
    // INTERFACCIA GRAFICA
    // ============================================
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '3rem 2rem', maxWidth: '1000px', margin: '0 auto' ,paddingTop: '100px'}}>
            <Seo {...pageMeta.admin} noindex />
            <h1 style={{ fontSize: '2.5rem', fontWeight: 300, marginBottom: '2rem' }}>Centro di Comando (CMS)</h1>

            {/* TABS SUPERIORI */}
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '2rem' }}>
                <button onClick={() => { setActiveTab('upload'); setEditingProject(null); resetUploadForm(); setStatus('') }} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: activeTab === 'upload' ? 'bold' : 'normal', color: activeTab === 'upload' ? 'black' : 'gray' }}>Aggiungi Nuovo</button>
                <button onClick={() => { setActiveTab('manage'); setEditingProject(null); setStatus('') }} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: activeTab === 'manage' ? 'bold' : 'normal', color: activeTab === 'manage' ? 'black' : 'gray' }}>Gestisci Lavori (Scrivi/Elimina)</button>
                <button onClick={() => setActiveTab('users')} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: activeTab === 'users' ? 'bold' : 'normal', color: activeTab === 'users' ? 'black' : 'gray' }}>Ospiti/Utenti</button>
            </div>

            {/* TESTO ESITO UNIVERSALE */}
            {status && <div style={{ background: status.includes('Errore') ? '#ffeef0' : '#f0fff4', color: status.includes('Errore') ? 'red' : 'green', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontWeight: 600, textAlign: 'center' }}>{status}</div>}


            {/* ======================= TAB: CARICA NUOVO ======================= */}
            {activeTab === 'upload' && (
                <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px' }}>
                    <div><label htmlFor="upload-title" style={{ fontWeight: 600 }}>Titolo</label><input id="upload-title" type="text" required value={title} onChange={e => setTitle(e.target.value)} style={{ padding: '0.8rem', width: '100%', marginTop: '0.5rem', border: '1px solid #ccc' }} /></div>
                    <div>
                        <label htmlFor="upload-category" style={{ fontWeight: 600 }}>Categoria</label>
                        <select id="upload-category" value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '0.8rem', width: '100%', marginTop: '0.5rem', border: '1px solid #ccc' }}>
                            <option value="Matrimoni">Matrimoni</option>
                            <option value="Feste ed Eventi">Feste ed Eventi</option>
                            <option value="Servizi Corporate">Servizi Corporate</option>
                        </select>
                    </div>
                    {/* LUOGO, DATA, INTRODUZIONE, CREDITI, IN EVIDENZA, ORDINE (TASK-010) */}
                    <ProjectDetailsFields value={details} onChange={setDetails} />
                    {/* ACCETTA FOTO E VIDEO! */}
                    <div style={{ padding: '1rem', border: '2px dashed #aaa' }}><label>COPERTINA (Foto o Video Intro)</label><input type="file" accept="image/*,video/*" required onChange={e => setCoverFile(e.target.files?.[0] || null)} /></div>
                    <div style={{ padding: '1rem', border: '2px dashed #aaa' }}><label>GALLERIA (Multi-selezione Foto/Video)</label><input type="file" accept="image/*,video/*" multiple onChange={e => setGalleryFiles(e.target.files)} /></div>
                    <button type="submit" className="btn-primary" style={{ padding: '1rem' }}>UPLOAD MASSIVO</button>
                </form>
            )}


            {/* ======================= TAB: GESTISCI (LISTA OR EDIT) ======================= */}
            {activeTab === 'manage' && !editingProject && (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {allProjects.map((p) => (
                        <div key={p.id} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px' }}>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.3rem' }}>{p.title}</h3>
                                <div className="admin-list__meta">
                                    <span>{p.category} | Media: {(p.gallery_urls?.length || 0) + 1}</span>
                                    {p.location && <span>{p.location}</span>}
                                    {p.event_date && <span>{formatEventDate(p.event_date)}</span>}
                                    <span>Ordine: {p.sort_order}</span>
                                </div>
                            </div>
                            <label className="admin-list__featured">
                                <input
                                    type="checkbox"
                                    role="switch"
                                    className="admin-switch"
                                    checked={p.featured}
                                    onChange={() => handleToggleFeatured(p)}
                                    aria-label={`In evidenza: ${p.title}`}
                                />
                                In evidenza
                            </label>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button onClick={() => openEditMode(p)} style={{ padding: '0.6rem 1rem', background: '#ccc', border: 'none', cursor: 'pointer', borderRadius: '4px', fontWeight: 600 }}>MODIFICA</button>
                                <button onClick={() => handleDeleteProject(p.id, p.title)} style={{ padding: '0.6rem 1rem', background: 'red', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px', fontWeight: 600 }}>ELIMINA</button>
                            </div>
                        </div>
                    ))}
                    {allProjects.length === 0 && <p>Ancora nessun progetto caricato.</p>}
                </div>
            )}

            {/* ======================= SUB-TAB: EDIT MODE ATTIVA ======================= */}
            {activeTab === 'manage' && editingProject && (
                <div style={{ background: '#fcfcfc', padding: '2rem', border: '1px solid #ddd', borderRadius: '12px' }}>
                    <button onClick={() => setEditingProject(null)} style={{ marginBottom: '2rem', border: 'none', background: 'none', cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}>← Torna Veloce alla Lista</button>

                    <h2 style={{ marginBottom: '1.5rem' }}>Stai Modificando: {editingProject.title}</h2>

                    {/* Form dei dettagli: titolo, categoria e campi nuovi (TASK-010) */}
                    <form onSubmit={handleSaveDetails} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                            <label htmlFor="edit-title" className="admin-visually-hidden">Titolo</label>
                            <input id="edit-title" type="text" required value={title} onChange={e => setTitle(e.target.value)} style={{ padding: '0.8rem', border: '1px solid #ccc', flex: 1 }} />
                            <label htmlFor="edit-category" className="admin-visually-hidden">Categoria</label>
                            <select id="edit-category" value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '0.8rem', border: '1px solid #ccc' }}>
                                <option value="Matrimoni">Matrimoni</option>
                                <option value="Feste ed Eventi">Feste ed Eventi</option>
                                <option value="Servizi Corporate">Servizi Corporate</option>
                            </select>
                        </div>
                        <ProjectDetailsFields value={details} onChange={setDetails} />
                        <button type="submit" className="btn-primary" style={{ padding: '1rem 2rem', alignSelf: 'flex-start' }}>SALVA DETTAGLI</button>
                    </form>

                    {/* Gestione Galleria Interna CRUD */}
                    <h3 style={{ marginBottom: '1rem' }}>Sostituzione e Taglio Galleria ({(editingProject.gallery_urls?.length || 0)} media collaterali)</h3>
                    <p style={{ fontSize: '0.9rem', color: 'gray', marginBottom: '1rem' }}>Premi la X Rossa per recidere all'istante uno scatto dal progetto corrente.</p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '1rem', marginBottom: '3rem' }}>
                        {editingProject.gallery_urls && editingProject.gallery_urls.map((url: string, i: number) => (
                            <div key={i} style={{ position: 'relative', aspectRatio: '1/1', background: '#eee' }}>
                                <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <button onClick={() => handleRemovePhotoFromGallery(url)} style={{ position: 'absolute', top: 5, right: 5, background: 'red', color: 'white', border: 'none', width: '30px', height: '30px', cursor: 'pointer', borderRadius: '50%' }}>X</button>
                            </div>
                        ))}
                    </div>

                    <div style={{ padding: '1rem', border: '2px dashed blue', borderRadius: '8px' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: 'blue' }}>+ AGGIUNGI IN CODA (Vuoi aggiungere scatti a questo lavoro post-evento? Fallo da qui)</label>
                        <input type="file" accept="image/*,video/*" multiple onChange={handleAddPhotosToExisting} style={{ marginTop: '1rem' }} />
                    </div>
                </div>
            )}

            {/* ======================= TAB: USERS ======================= */}
            {activeTab === 'users' && (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 300 }}>Utenti del Sito</h2>
                    {utenti.map((u) => (
                        <div key={u.id} style={{ padding: '1rem', border: '1px solid #eee', borderRadius: '8px' }}>
                            <strong style={{ display: 'inline-block', width: '50px', color: u.role === 'admin' ? 'red' : 'gray' }}>{u.role.toUpperCase()}</strong> - {u.email}
                        </div>
                    ))}
                </div>
            )}

        </motion.div>
    );
}
