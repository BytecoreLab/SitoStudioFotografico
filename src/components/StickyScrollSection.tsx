import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface StickyProps {
    title: string;
    slug: string;
    images: string[];
}

function StickyImage({ src, index, total, scrollYProgress, title }: { src: string, index: number, total: number, scrollYProgress: MotionValue<number>, title: string }) {
    const startAnimation = index === 0 ? 0 : (index - 0.2) / total;
    const endAnimation = index === 0 ? 1 : index / total;

    const yOffset = useTransform(
        scrollYProgress,
        [startAnimation, endAnimation],
        index === 0 ? ["0%", "0%"] : ["100%", "0%"]
    );
    
    const scale = useTransform(
        scrollYProgress,
        [0, 1],
        [1, 1.15] 
    );

    return (
        <motion.div
            style={{
                position: 'absolute',
                inset: 0,
                y: yOffset,
                scale,
                zIndex: index
            }}
        >
            {src.toLowerCase().includes('.mp4') ? (
                <video src={src} autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
                <img src={src} alt={`${title} ${index}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
            <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.3)' }} />
        </motion.div>
    );
}

export default function StickyScrollSection({ title, slug, images }: StickyProps) {
    const containerRef = useRef(null);
    const navigate = useNavigate();

    // L'altezza totale della sezione determina quanto tempo l'utente deve scrollare.
    // 100vh = 1 schermata. Se abbiamo 3 foto, 300vh dà il giusto respiro allo scroll.
    const containerHeight = `${images.length * 100}vh`;

    // Hook che traccia quanto abbiamo scrollato DENTRO il nostro containerRef
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <div ref={containerRef} data-nav-theme="dark" style={{ height: containerHeight, position: 'relative' }}>
            
            {/* Blocco Sticky: Questo div rimane bloccato sullo schermo mentre si scende lungo i 300vh */}
            <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden', backgroundColor: '#0a0a0a' }}>
                
                {images.map((src, index) => (
                    <StickyImage 
                        key={index}
                        src={src}
                        index={index}
                        total={images.length}
                        scrollYProgress={scrollYProgress}
                        title={title}
                    />
                ))}

                {/* Contenuto Testuale (Titolo e Bottone) sempre fisso sopra le immagini */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 100, // Sopra tutte le immagini
                    pointerEvents: 'none' // Il click passa attraverso il div vuoto per cliccare il bottone
                }}>
                    <motion.p 
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}
                        style={{ color: '#C9A84C', letterSpacing: '4px', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1.5rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
                    >
                        Collezione
                    </motion.p>
                    
                    <motion.h2 
                        initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}
                        style={{ color: '#fff', fontFamily: 'Georgia, serif', fontSize: 'clamp(3.5rem, 8vw, 6rem)', fontWeight: 300, marginBottom: '3rem', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                    >
                        {title}
                    </motion.h2>

                    <motion.button 
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
                        onClick={() => navigate(`/categoria/${slug}`)}
                        style={{
                            background: 'rgba(10, 10, 10, 0.5)', backdropFilter: 'blur(10px)',
                            border: '1px solid #C9A84C', color: '#C9A84C',
                            padding: '1.2rem 3.5rem', cursor: 'pointer', textTransform: 'uppercase',
                            fontSize: '0.8rem', letterSpacing: '4px', transition: 'all 0.3s',
                            pointerEvents: 'auto' // Riabilita il click solo sul bottone
                        }}
                        onMouseOver={e => { e.currentTarget.style.background = 'rgba(201, 168, 76, 0.8)'; e.currentTarget.style.color = '#fff'; }}
                        onMouseOut={e => { e.currentTarget.style.background = 'rgba(10, 10, 10, 0.5)'; e.currentTarget.style.color = '#C9A84C'; }}
                    >
                        Scopri la Galleria
                    </motion.button>
                </div>

            </div>
        </div>
    );
}
