import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import { motion } from 'framer-motion';

interface ProjectData {
    id: string;
    title: string;
    category: string;
    cover_url: string;
    gallery_urls: string[];
    created_at?: string;
}


export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<'upload' | 'manage' | 'users'>('upload');
    const [status, setStatus] = useState('');

    // ---------- STATI PER TAB 'USERS' ----------
    const [utenti, setUtenti] = useState<{ id: string; role: string; email?: string }[]>([]);

    // ---------- STATI PER TAB 'MANAGE' ----------
    const [allProjects, setAllProjects] = useState<ProjectData[]>([]);
    const [editingProject, setEditingProject] = useState<ProjectData | null>(null);

    // ---------- STATI PER TAB 'UPLOAD' E EDIT ----------
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Matrimoni');
    const [coverFile, setCoverFile] = useState<File | null>(null);
    const [galleryFiles, setGalleryFiles] = useState<FileList | null>(null);


    // ============================================
    // FUNZIONI GENERALI DI RECUPERO DATI
    // ============================================
    const fetchUsers = async () => {
        const { data } = await supabase.from('profiles').select('*');
        if (data) setUtenti(data);
    };

    const fetchProjects = async () => {
        const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
        if (data) setAllProjects(data);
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
            const { error: dbErr } = await supabase.from('projects').insert([
                { title, category, cover_url: coverUrl, gallery_urls: mediaUrls }
            ]);

            if (dbErr) throw dbErr;

            setStatus("Progetto Caricato con successo 🔥");
            setTitle(''); setCoverFile(null); setGalleryFiles(null);
        } catch (err: unknown) {
            setStatus("Errore tragico: " + (err instanceof Error ? err.message : String(err)));
        }
    };


    // ============================================
    // 2. ELIMINAZIONE PROGETTO ESISTENTE
    // ============================================
    const handleDeleteProject = async (id: string, projTitle: string) => {
        if (!window.confirm(`Sei sicuro di voler ELIMINARE PER SEMPRE il lavoro "${projTitle}"?`)) return;

        const { error } = await supabase.from('projects').delete().eq('id', id);
        if (!error) {
            setStatus("Progetto disintegrato con successo!");
            fetchProjects(); // Aggiorna la vista
        } else {
            setStatus("Errore di eliminazione.");
        }
    };


    // ============================================
    // 3. EDIT (MODIFICA) PROGETTO ESISTENTE
    // ============================================
    const openEditMode = (proj: ProjectData) => {
        setEditingProject(proj);
        setTitle(proj.title);
        setCategory(proj.category);
        setStatus('');
    };

    const handleUpdateBaseDetails = async () => {
        if (!editingProject) return;
        setStatus("Salvataggio titolo/categoria...");
        const { error } = await supabase.from('projects').update({ title, category }).eq('id', editingProject.id);
        if (!error) {
            setStatus("Dettagli base aggiornati!");
            setEditingProject({ ...editingProject, title, category });
            fetchProjects();
        } else setStatus("Errore aggiornamento testuale.");
    };

    const handleRemovePhotoFromGallery = async (photoUrlToRemove: string) => {
        if (!editingProject) return;
        if (!window.confirm("Rimuovere definitivamente questo scatto dalla galleria?")) return;

        // Filtriamo l'array togliendo il link cliccato
        const newGallery = editingProject.gallery_urls.filter((url: string) => url !== photoUrlToRemove);
        const { error } = await supabase.from('projects').update({ gallery_urls: newGallery }).eq('id', editingProject.id);

        if (!error) {
            setEditingProject({ ...editingProject, gallery_urls: newGallery });
            setStatus("Scatto rimosso correttamente!");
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

            await supabase.from('projects').update({ gallery_urls: newMediaUrls }).eq('id', editingProject.id);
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
            <h1 style={{ fontSize: '2.5rem', fontWeight: 300, marginBottom: '2rem' }}>Centro di Comando (CMS)</h1>

            {/* TABS SUPERIORI */}
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '2rem' }}>
                <button onClick={() => { setActiveTab('upload'); setEditingProject(null); setStatus('') }} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: activeTab === 'upload' ? 'bold' : 'normal', color: activeTab === 'upload' ? 'black' : 'gray' }}>Aggiungi Nuovo</button>
                <button onClick={() => { setActiveTab('manage'); setEditingProject(null); setStatus('') }} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: activeTab === 'manage' ? 'bold' : 'normal', color: activeTab === 'manage' ? 'black' : 'gray' }}>Gestisci Lavori (Scrivi/Elimina)</button>
                <button onClick={() => setActiveTab('users')} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: activeTab === 'users' ? 'bold' : 'normal', color: activeTab === 'users' ? 'black' : 'gray' }}>Ospiti/Utenti</button>
            </div>

            {/* TESTO ESITO UNIVERSALE */}
            {status && <div style={{ background: status.includes('Errore') ? '#ffeef0' : '#f0fff4', color: status.includes('Errore') ? 'red' : 'green', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontWeight: 600, textAlign: 'center' }}>{status}</div>}


            {/* ======================= TAB: CARICA NUOVO ======================= */}
            {activeTab === 'upload' && (
                <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px' }}>
                    <div><label style={{ fontWeight: 600 }}>Titolo</label><input type="text" required value={title} onChange={e => setTitle(e.target.value)} style={{ padding: '0.8rem', width: '100%', marginTop: '0.5rem', border: '1px solid #ccc' }} /></div>
                    <div>
                        <label style={{ fontWeight: 600 }}>Categoria</label>
                        <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '0.8rem', width: '100%', marginTop: '0.5rem', border: '1px solid #ccc' }}>
                            <option value="Matrimoni">Matrimoni</option>
                            <option value="Feste ed Eventi">Feste ed Eventi</option>
                            <option value="Video & Drone">Video & Drone</option>
                            <option value="Servizi Corporate">Servizi Corporate</option>
                        </select>
                    </div>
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
                        <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px' }}>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.3rem' }}>{p.title}</h3>
                                <span style={{ fontSize: '0.85rem', color: 'gray' }}>{p.category} | Media: {(p.gallery_urls?.length || 0) + 1}</span>
                            </div>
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

                    {/* Form Cambio Titolo */}
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                        <input type="text" value={title} onChange={e => setTitle(e.target.value)} style={{ padding: '0.8rem', border: '1px solid #ccc', flex: 1 }} />
                        <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '0.8rem', border: '1px solid #ccc' }}>
                            <option value="Matrimoni">Matrimoni</option>
                            <option value="Feste ed Eventi">Feste ed Eventi</option>
                            <option value="Video & Drone">Video & Drone</option>
                            <option value="Servizi Corporate">Servizi Corporate</option>
                        </select>
                        <button onClick={handleUpdateBaseDetails} className="btn-primary" style={{ padding: '0 2rem' }}>SALVA TITOLO E CATEGORIA</button>
                    </div>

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
