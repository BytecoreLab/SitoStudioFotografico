import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<'upload' | 'users'>('upload');

    // Stato per i dati del progetto
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Matrimoni');

    // Stato per i File reali pronti al caricamento
    const [coverFile, setCoverFile] = useState<File | null>(null);
    const [galleryFiles, setGalleryFiles] = useState<FileList | null>(null);

    const [status, setStatus] = useState('');
    const [utenti, setUtenti] = useState<{ id: string; role: string; email?: string }[]>([]);

    // Funzione Suprema di Caricamento
    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!coverFile) return setStatus("Errore: La foto copertina è obbligatoria.");
        setStatus("1/3 Caricamento copertina in corso...");

        try {
            const coverExt = coverFile.name.split('.').pop();
            const coverPath = `cover-${Date.now()}.${coverExt}`;

            // Upload Cover nello Storage "progetti"
            const { error: coverErr } = await supabase.storage.from('progetti').upload(coverPath, coverFile);
            if (coverErr) throw coverErr;
            const { data: { publicUrl: coverUrl } } = supabase.storage.from('progetti').getPublicUrl(coverPath);

            // Upload Foto Galleria Multiple
            setStatus(`2/3 Caricamento galleria (${galleryFiles?.length || 0} foto)...`);
            const imgUrls: string[] = [];
            if (galleryFiles) {
                for (let i = 0; i < galleryFiles.length; i++) {
                    const f = galleryFiles[i];
                    const ext = f.name.split('.').pop();
                    const pPath = `gallery-${Date.now()}-${i}.${ext}`;

                    await supabase.storage.from('progetti').upload(pPath, f);
                    const { data: { publicUrl } } = supabase.storage.from('progetti').getPublicUrl(pPath);
                    imgUrls.push(publicUrl);
                }
            }

            // Ora scriviamo nel Database!
            setStatus("3/3 Salvataggio dati finali...");
            const { error: dbErr } = await supabase.from('projects').insert([
                { title, category, cover_url: coverUrl, gallery_urls: imgUrls }
            ]);

            if (dbErr) throw dbErr;

            setStatus("Vittoria! Progetto Caricato con successo 🔥");
            setTitle(''); setCoverFile(null); setGalleryFiles(null); // Reset
        }catch (err: unknown) {
            console.error(err);
            setStatus("Errore tragico: " + (err instanceof Error ? err.message : String(err)));
        }
    };

    // Funzione per spiare chi si iscrive (ospiti/etc)
    const fetchUsers = async () => {
        const { data } = await supabase.from('profiles').select('*');
        if (data) setUtenti(data);
    };

    useEffect(() => {
        if (activeTab === 'users') fetchUsers();
    }, [activeTab]);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '3rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 300, marginBottom: '2rem' }}>Pannello di Controllo Michele</h1>

            {/* Tabs di navigazione Admin */}
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '2rem' }}>
                <button onClick={() => setActiveTab('upload')} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: activeTab === 'upload' ? 'bold' : 'normal', color: activeTab === 'upload' ? 'black' : 'gray' }}>Aggiungi Lavoro</button>
                <button onClick={() => setActiveTab('users')} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: activeTab === 'users' ? 'bold' : 'normal', color: activeTab === 'users' ? 'black' : 'gray' }}>Lista Ospiti/Iscritti</button>
            </div>

            {activeTab === 'upload' ? (
                <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px' }}>

                    <div>
                        <label style={{ display:'block', fontWeight: 600 }}>Titolo Evento/Progetto</label>
                        <input type="text" required value={title} onChange={e => setTitle(e.target.value)} style={{ padding: '0.8rem', width: '100%', marginTop: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
                    </div>

                    <div>
                        <label style={{ display:'block', fontWeight: 600 }}>Categoria</label>
                        <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '0.8rem', width: '100%', marginTop: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}>
                            <option value="Matrimoni">Matrimoni</option>
                            <option value="Feste ed Eventi">Feste ed Eventi</option>
                            <option value="Video & Drone">Video & Drone</option>
                            <option value="Servizi Corporate">Servizi Corporate</option>
                        </select>
                    </div>

                    <div style={{ padding: '1rem', border: '2px dashed #aaa', borderRadius: '8px' }}>
                        <label style={{ display:'block', fontWeight: 600, color: 'var(--text-secondary)' }}>FOTO COPERTINA PRINCIPALE (Obbligatoria)</label>
                        <input type="file" accept="image/*" required onChange={e => setCoverFile(e.target.files?.[0] || null)} style={{ marginTop: '1rem' }} />
                    </div>

                    <div style={{ padding: '1rem', border: '2px dashed #aaa', borderRadius: '8px' }}>
                        <label style={{ display:'block', fontWeight: 600, color: 'var(--text-secondary)' }}>GALLERIA (Seleziona foto multiple che andranno nello slider)</label>
                        <input type="file" accept="image/*" multiple onChange={e => setGalleryFiles(e.target.files)} style={{ marginTop: '1rem' }} />
                    </div>

                    <button type="submit" className="btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }}>Carica Online</button>

                    {status && <p style={{ textAlign: 'center', marginTop: '1rem', fontWeight: 600, color: status.includes("Errore") ? 'red' : 'green' }}>{status}</p>}
                </form>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 300 }}>Utenti e Ospiti Party Corner</h2>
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
