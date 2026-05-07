import { useState } from 'react';
import { motion } from 'framer-motion';

interface PhotoDeckProps {
    images: string[];
}

export default function PhotoDeck({ images }: PhotoDeckProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

            {/* Contenitore delle carte (Cliccabile per scorrere) */}
            <div style={{ position: 'relative', width: '75%', height: '80%', cursor: 'pointer' }} onClick={handleNext}>
                {images.map((src, index) => {
                    // Calcola la posizione della carta nel mazzo (0 = in cima)
                    let diff = index - currentIndex;
                    if (diff < 0) diff += images.length;

                    // Non renderizziamo carte troppo profonde nel mazzo (ottimizzazione)
                    if (diff > 2) return null;

                    return (
                        <motion.div
                            key={index}
                            animate={{
                                scale: 1 - diff * 0.05,       // Più è in fondo, più è piccola
                                y: diff * 25,                 // Più è in fondo, più scende verso il basso
                                opacity: 1 - diff * 0.15,     // Sfuma leggermente dietro
                                zIndex: images.length - diff  // Quella con diff 0 sta in cima
                            }}
                            transition={{ duration: 0.6, type: 'spring', bounce: 0.2 }}
                            style={{
                                position: 'absolute', top: 0, left: 0,
                                width: '100%', height: '100%',
                                backgroundColor: '#f5f5f5',
                                boxShadow: diff === 0 ? '0 25px 50px rgba(0,0,0,0.3)' : '0 10px 20px rgba(0,0,0,0.1)',
                                overflow: 'hidden',
                                border: '6px solid white' // Effetto cornice fotografica
                            }}
                        >
                            <img src={src} alt={`Foto ${index}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </motion.div>
                    );
                })}
            </div>

            {/* Frecce di navigazione */}
            <div style={{ position: 'absolute', bottom: '-40px', display: 'flex', gap: '1rem', zIndex: 50 }}>
                <button
                    onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                    style={{ background: 'transparent', border: '1px solid #C9A84C', color: '#C9A84C', padding: '0.4rem 1.2rem', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '2px', transition: 'background 0.3s' }}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(201, 168, 76, 0.1)'}
                    onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                >
                    ← Prec
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); handleNext(); }}
                    style={{ background: 'transparent', border: '1px solid #C9A84C', color: '#C9A84C', padding: '0.4rem 1.2rem', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '2px', transition: 'background 0.3s' }}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(201, 168, 76, 0.1)'}
                    onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                >
                    Succ →
                </button>
            </div>
        </div>
    );
}
