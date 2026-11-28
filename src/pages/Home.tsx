import { useCallback, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import IntroSplash from '../components/IntroSplash';
import HeroSlideshow, { type HeroSlide } from '../components/HeroSlideshow';
import '../styles/home.css';

// Copia leggera per il web (l'originale ad alta risoluzione resta in src/assets;
// la copia si rifà con scripts/ottimizza-foto.ps1)
import imgMichele from '../assets/web/ritratto-michele.jpg';

// Foto della hero: tutte quelle nella cartella src/assets/hero/, in ordine di nome
// (01-..., 02-..., 03-...). Per aggiungerne o toglierne una basta mettere o togliere
// il file dalla cartella, senza toccare il codice. Le scritte compaiono sulla prima.
const heroFolder = import.meta.glob<string>('../assets/hero/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    import: 'default',
});

// Testo alternativo e inquadratura delle foto attuali; "position" decide quale parte
// resta visibile quando la foto viene ritagliata (soprattutto su telefono).
const heroDetails: Record<string, { alt: string; position?: string }> = {
    '01-bacio.jpg': { alt: 'Il bacio degli sposi sulla terrazza', position: '62% 30%' },
    '02-sposa-terrazza.jpg': { alt: 'La sposa con il bouquet sulla terrazza panoramica' },
    '03-sposi-scalinata.jpg': { alt: 'Gli sposi scendono la scalinata mano nella mano' },
};

const heroSlides: HeroSlide[] = Object.keys(heroFolder)
    .sort()
    .map(path => {
        const details = heroDetails[path.split('/').pop() ?? ''];
        return {
            src: heroFolder[path],
            alt: details?.alt ?? 'Gli sposi nel giorno del matrimonio',
            position: details?.position ?? 'center',
        };
    });

// L'intro con il logo si vede solo al primo caricamento del sito,
// non ogni volta che si torna alla home dal menu.
let introAlreadyPlayed = false;

const gold = '#C9A84C';
const EASE = [0.22, 1, 0.36, 1] as const;

const stagger = (delayChildren: number, staggerChildren: number): Variants => ({
    hidden: {},
    show: { transition: { delayChildren, staggerChildren } },
});

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

// Scritte della hero: compaiono una dopo l'altra poco prima del cambio foto
// e svaniscono mentre arriva la foto successiva.
const captionGroup: Variants = {
    hidden: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
    show: { transition: { delayChildren: 0.1, staggerChildren: 0.14 } },
};

const captionItem: Variants = {
    hidden: { opacity: 0, y: 18, filter: 'blur(6px)', transition: { duration: 0.5, ease: 'easeIn' } },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

const lineGrow: Variants = {
    hidden: { scaleX: 0 },
    show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } },
};

// Foto dell'About: si scopre dal basso verso l'alto mentre si "allontana" (zoom da 1.25 a 1),
// poi arriva la cornice oro.
const photoReveal: Variants = {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
    show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease: [0.77, 0, 0.175, 1] } },
};

const photoZoom: Variants = {
    hidden: { scale: 1.25 },
    show: { scale: 1, transition: { duration: 1.8, ease: EASE } },
};

const frameIn: Variants = {
    hidden: { opacity: 0, x: -18, y: -18 },
    show: { opacity: 1, x: 0, y: 0, transition: { duration: 1.1, delay: 0.7, ease: EASE } },
};

const aboutViewport = { once: true, amount: 0.35 };

export default function Home() {
    const [introDone, setIntroDone] = useState(introAlreadyPlayed);
    const [heroReady, setHeroReady] = useState(false);

    const finishIntro = useCallback(() => {
        introAlreadyPlayed = true;
        setIntroDone(true);
    }, []);
    const markHeroReady = useCallback(() => setHeroReady(true), []);

    return (
        <>
            {/* INTRO: logo al centro su pagina bianca */}
            <AnimatePresence>
                {!introDone && <IntroSplash key="intro" ready={heroReady} onFinish={finishIntro} />}
            </AnimatePresence>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>

                {/* HERO a tutto schermo con foto a scorrimento automatico */}
                {/* Le scritte compaiono solo sulla prima foto (il bacio), a ogni giro */}
                <HeroSlideshow slides={heroSlides} playing={introDone} captionSlides={[0]} onFirstImageReady={markHeroReady}>
                    {captionVisible => (<>
                    <motion.div
                        className="hero__content"
                        variants={captionGroup}
                        initial="hidden"
                        animate={captionVisible ? 'show' : 'hidden'}
                        style={{ pointerEvents: captionVisible ? 'auto' : 'none' }}
                    >
                        <motion.p
                            variants={captionItem}
                            style={{ letterSpacing: '6px', textTransform: 'uppercase', color: gold, fontSize: '1.1rem', marginBottom: '0.6rem' }}
                        >
                            Wedding Photographer
                        </motion.p>
                        <motion.p
                            variants={captionItem}
                            style={{ letterSpacing: '5px', textTransform: 'uppercase', color: gold, fontSize: '0.8rem', marginBottom: '1.5rem' }}
                        >
                            Campania · Italia
                        </motion.p>
                        <motion.h1
                            variants={captionItem}
                            style={{
                                fontFamily: 'Georgia, serif',
                                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                                fontWeight: 300,
                                color: 'white',
                                lineHeight: 1.2,
                                marginBottom: '2.5rem',
                                letterSpacing: '-1px'
                            }}
                        >
                            Emozioni da<br />rivivere per sempre.
                        </motion.h1>
                        <motion.div variants={captionItem}>
                            <Link to="/progetti" style={{
                                display: 'inline-block',
                                border: `1px solid ${gold}`,
                                color: gold,
                                padding: '0.9rem 2.5rem',
                                fontSize: '0.75rem',
                                letterSpacing: '3px',
                                textTransform: 'uppercase',
                                transition: 'background 0.3s, color 0.3s'
                            }}>
                                Scopri il Portfolio
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* Scroll indicator */}
                    <motion.button
                        type="button"
                        className="hero__scroll"
                        initial={{ opacity: 0 }}
                        animate={introDone ? { opacity: 1, y: [0, 10, 0] } : { opacity: 0 }}
                        transition={{
                            opacity: { delay: 1.2, duration: 0.8 },
                            y: { repeat: Infinity, duration: 1.8, delay: 1.2 }
                        }}
                        onClick={() => document.getElementById('chi-sono')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Scorri ↓
                    </motion.button>
                    </>)}
                </HeroSlideshow>

                {/* CHI SONO: appare con un'animazione appena si scorre */}
                <section id="chi-sono" className="home-about">
                    <div className="home-about__grid">

                        {/* L'animazione parte dal contenitore: la foto, finché è ritagliata
                            al 100%, per il browser non è mai "in vista" e non partirebbe. */}
                        <motion.div className="home-about__media" initial="hidden" whileInView="show" viewport={aboutViewport}>
                            <motion.span className="home-about__frame" aria-hidden="true" variants={frameIn} />
                            <motion.div className="home-about__photo" variants={photoReveal}>
                                <motion.img
                                    src={imgMichele}
                                    alt="Ritratto di Michele De Marco con la macchina fotografica"
                                    style={{ objectPosition: 'center 30%' }}
                                    variants={photoZoom}
                                />
                            </motion.div>
                        </motion.div>

                        <motion.div
                            variants={stagger(0.35, 0.12)}
                            initial="hidden"
                            whileInView="show"
                            viewport={aboutViewport}
                        >
                            <motion.p variants={fadeUp} style={{ color: gold, letterSpacing: '4px', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '1rem' }}>
                                Chi Sono
                            </motion.p>
                            <motion.h2 variants={fadeUp} style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(2.2rem, 4vw, 2.8rem)', fontWeight: 300, marginBottom: '1rem', lineHeight: 1.2 }}>
                                Michele<br />De Marco
                            </motion.h2>
                            <motion.div variants={lineGrow} style={{ width: '50px', height: '1px', backgroundColor: gold, marginBottom: '2rem', transformOrigin: 'left' }} />
                            <motion.p variants={fadeUp} style={{ color: '#555', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.5rem' }}>
                                Sono un fotografo e videomaker campano specializzato in matrimoni ed eventi esclusivi.
                                Da anni racconto storie attraverso la mia lente, con uno stile naturale,
                                elegante e senza tempo.
                            </motion.p>
                            <motion.p variants={fadeUp} style={{ color: '#555', lineHeight: 1.9, fontSize: '1rem', marginBottom: '2.5rem' }}>
                                Ogni servizio è unico, curato nei minimi dettagli per consegnarti ricordi
                                che durano per sempre. Lavoro in tutta la Campania e su tutto il territorio nazionale.
                            </motion.p>
                            <motion.div variants={fadeUp}>
                                <Link to="/about" style={{ color: gold, fontSize: '0.8rem', letterSpacing: '3px', textTransform: 'uppercase', borderBottom: `1px solid ${gold}`, paddingBottom: '3px' }}>
                                    Scopri di più →
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
                {/* La home finisce con la sezione About */}
            </motion.div>
        </>
    );
}
