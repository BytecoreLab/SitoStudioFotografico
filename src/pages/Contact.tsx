import { motion } from 'framer-motion';
import { useState } from 'react';
import { contactChannels, siteConfig, socialLinks } from '../content/site';
import { services } from '../content/services';
import Seo from '../components/Seo';
import { pageMeta } from '../content/seo';

export default function Contact() {
    const gold = '#C9A84C';
    const [formData, setFormData] = useState({ nome: '', email: '', telefono: '', messaggio: '', servizio: '' });
    const [inviato, setInviato] = useState(false);

    // Solo i dati presenti in src/content/site.ts: un dato vuoto non si mostra.
    // Se non c'è nessun dato, sparisce tutta la colonna «Informazioni» e resta il modulo.
    const channels = contactChannels(siteConfig);
    const hours = siteConfig.hours ?? [];
    const socials = socialLinks(siteConfig);
    const hasInfo = channels.length > 0 || hours.length > 0 || socials.length > 0;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Qui collegherai Supabase per salvare il messaggio
        setInviato(true);
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Seo {...pageMeta.contact} />

            {/* HERO */}
            <section data-nav-theme="dark" style={{
                height: '40vh',
                backgroundColor: 'var(--bg-dark)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                padding: '2rem',
                marginTop: '80px'
            }}>
                <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                    style={{ color: gold, letterSpacing: '5px', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '1.5rem' }}
                >
                    Parliamo insieme
                </motion.p>
                <motion.h1
                    initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}
                    style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, color: 'white' }}
                >
                    Contatti
                </motion.h1>
            </section>

            {/* CONTENUTO */}
            <section style={{ backgroundColor: 'var(--bg-primary)', padding: '7rem 3rem' }}>
                <div style={{ maxWidth: hasInfo ? '1100px' : '640px', margin: '0 auto', display: 'grid', gridTemplateColumns: hasInfo ? '1fr 1.5fr' : '1fr', gap: '6rem', alignItems: 'start' }}>

                    {/* INFO: solo se src/content/site.ts ha almeno un dato */}
                    {hasInfo && (
                    <div>
                        <p style={{ color: gold, letterSpacing: '4px', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: '2rem' }}>Informazioni</p>

                        {channels.map(item => (
                            <div key={item.id} style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                                <p style={{ fontSize: '0.7rem', letterSpacing: '3px', textTransform: 'uppercase', color: '#aaa', marginBottom: '0.5rem' }}>{item.label}</p>
                                <p style={{ fontSize: '1rem', color: '#111' }}>
                                    {item.href ? <a href={item.href} style={{ color: 'inherit' }}>{item.value}</a> : item.value}
                                </p>
                            </div>
                        ))}

                        {hours.length > 0 && (
                            <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                                <p style={{ fontSize: '0.7rem', letterSpacing: '3px', textTransform: 'uppercase', color: '#aaa', marginBottom: '0.5rem' }}>Orari</p>
                                <p style={{ fontSize: '0.95rem', color: '#111', lineHeight: 1.8 }}>
                                    {hours.map((line, index) => (
                                        <span key={line}>{index > 0 && <br />}{line}</span>
                                    ))}
                                </p>
                            </div>
                        )}

                        {socials.length > 0 && (
                            <div>
                                <p style={{ fontSize: '0.7rem', letterSpacing: '3px', textTransform: 'uppercase', color: '#aaa', marginBottom: '1rem' }}>Social</p>
                                <div style={{ display: 'flex', gap: '1.5rem' }}>
                                    {socials.map(social => (
                                        <a key={social.id} href={social.href} target="_blank" rel="noreferrer" style={{ color: gold, fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', borderBottom: `1px solid ${gold}`, paddingBottom: '2px' }}>{social.label}</a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    )}

                    {/* FORM */}
                    <div>
                        <p style={{ color: gold, letterSpacing: '4px', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: '2rem' }}>Richiedi un preventivo</p>

                        {inviato ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                style={{ textAlign: 'center', padding: '4rem 2rem' }}
                            >
                                <p style={{ fontSize: '2rem', marginBottom: '1rem' }}>✦</p>
                                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.8rem', fontWeight: 300, marginBottom: '1rem' }}>Messaggio inviato!</h3>
                                <p style={{ color: '#777', lineHeight: 1.8 }}>Ti risponderò al più presto. Non vedo l'ora di raccontare la tua storia.</p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                {/* Nome */}
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#aaa', marginBottom: '0.5rem' }}>Nome e Cognome</label>
                                    <input
                                        type="text" name="nome" required
                                        value={formData.nome} onChange={handleChange}
                                        style={{ width: '100%', border: 'none', borderBottom: '1px solid #ddd', padding: '0.8rem 0', fontSize: '1rem', outline: 'none', color: '#111', backgroundColor: 'transparent' }}
                                    />
                                </div>

                                {/* Email */}
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#aaa', marginBottom: '0.5rem' }}>Email</label>
                                    <input
                                        type="email" name="email" required
                                        value={formData.email} onChange={handleChange}
                                        style={{ width: '100%', border: 'none', borderBottom: '1px solid #ddd', padding: '0.8rem 0', fontSize: '1rem', outline: 'none', color: '#111', backgroundColor: 'transparent' }}
                                    />
                                </div>

                                {/* Telefono */}
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#aaa', marginBottom: '0.5rem' }}>Telefono</label>
                                    <input
                                        type="tel" name="telefono"
                                        value={formData.telefono} onChange={handleChange}
                                        style={{ width: '100%', border: 'none', borderBottom: '1px solid #ddd', padding: '0.8rem 0', fontSize: '1rem', outline: 'none', color: '#111', backgroundColor: 'transparent' }}
                                    />
                                </div>

                                {/* Servizio */}
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#aaa', marginBottom: '0.5rem' }}>Servizio di interesse</label>
                                    <select
                                        name="servizio"
                                        value={formData.servizio} onChange={handleChange}
                                        style={{ width: '100%', border: 'none', borderBottom: '1px solid #ddd', padding: '0.8rem 0', fontSize: '1rem', outline: 'none', color: '#111', backgroundColor: 'transparent', appearance: 'none' }}
                                    >
                                        <option value="">Seleziona un servizio</option>
                                        {/* Il valore inviato è l'id stabile del servizio (src/content/services.ts) */}
                                        {services.map(service => (
                                            <option key={service.id} value={service.id}>{service.title}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Messaggio */}
                                <div style={{ marginBottom: '2.5rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#aaa', marginBottom: '0.5rem' }}>Messaggio</label>
                                    <textarea
                                        name="messaggio" rows={4}
                                        value={formData.messaggio} onChange={handleChange}
                                        style={{ width: '100%', border: 'none', borderBottom: '1px solid #ddd', padding: '0.8rem 0', fontSize: '1rem', outline: 'none', color: '#111', backgroundColor: 'transparent', resize: 'none', fontFamily: 'inherit' }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    style={{ border: `1px solid ${gold}`, color: gold, backgroundColor: 'transparent', padding: '1rem 3rem', fontSize: '0.75rem', letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer' }}
                                >
                                    Invia Messaggio
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </motion.div>
    );
}