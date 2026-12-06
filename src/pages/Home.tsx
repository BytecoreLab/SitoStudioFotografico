import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import IntroSplash from '../components/IntroSplash';
import HeroSlideshow, { type HeroSlide } from '../components/HeroSlideshow';
import { DisplayHeading, Eyebrow, OutlineButton } from '../components/ui';
import { stagger, useMotionPresets } from '../lib/motion';
import '../styles/home.css';

// Copia leggera per il web (l'originale ad alta risoluzione resta in src/assets;
// la copia si rifà con scripts/ottimizza-foto.ps1)
import imgMichele from '../assets/web/ritratto-michele.jpg';
import Seo from '../components/Seo';
import { pageMeta } from '../content/seo';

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

// Il testo di Chi Sono parte dopo la foto: aspetta 0,35 s, poi una riga ogni 0,12 s
const aboutText = stagger({ delay: 0.35 });

const aboutViewport = { once: true, amount: 0.35 };

export default function Home() {
    const [introDone, setIntroDone] = useState(introAlreadyPlayed);
    const [heroReady, setHeroReady] = useState(false);
    // Preset di movimento comuni (src/lib/motion.ts), ridotti se il sistema chiede meno animazioni
    const m = useMotionPresets();

    const finishIntro = useCallback(() => {
        introAlreadyPlayed = true;
        setIntroDone(true);
    }, []);
    const markHeroReady = useCallback(() => setHeroReady(true), []);

    return (
        <>
            <Seo {...pageMeta.home} />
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
                        variants={m.heroCaptionGroup}
                        initial="hidden"
                        animate={captionVisible ? 'show' : 'hidden'}
                        style={{ pointerEvents: captionVisible ? 'auto' : 'none' }}
                    >
                        {/* Ogni scritta sta in un contenitore animato: i componenti ui restano semplici,
                            l'animazione la decide la pagina */}
                        <motion.div variants={m.heroCaptionItem}>
                            <Eyebrow className="hero__role">Wedding Photographer</Eyebrow>
                        </motion.div>
                        <motion.div variants={m.heroCaptionItem}>
                            <Eyebrow className="hero__place">Campania · Italia</Eyebrow>
                        </motion.div>
                        <motion.div variants={m.heroCaptionItem}>
                            <DisplayHeading level={1} size="hero" className="hero__title">
                                Emozioni da<br />rivivere per sempre.
                            </DisplayHeading>
                        </motion.div>
                        <motion.div variants={m.heroCaptionItem}>
                            <OutlineButton to="/progetti" tone="light">Scopri il Portfolio</OutlineButton>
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
                            al 100%, per il browser non è mai "in vista" e non partirebbe.
                            La foto si scopre dal basso mentre si "allontana", poi arriva la cornice oro. */}
                        <motion.div className="home-about__media" initial="hidden" whileInView="show" viewport={aboutViewport}>
                            <motion.span className="home-about__frame" aria-hidden="true" variants={m.frameIn} />
                            <motion.div className="home-about__photo" variants={m.reveal}>
                                <motion.img
                                    src={imgMichele}
                                    alt="Ritratto di Michele De Marco con la macchina fotografica"
                                    style={{ objectPosition: 'center 30%' }}
                                    variants={m.zoom}
                                />
                            </motion.div>
                        </motion.div>

                        <motion.div
                            variants={aboutText}
                            initial="hidden"
                            whileInView="show"
                            viewport={aboutViewport}
                        >
                            <motion.div variants={m.fadeUp}>
                                <Eyebrow className="home-about__eyebrow">Chi Sono</Eyebrow>
                            </motion.div>
                            <motion.div variants={m.fadeUp}>
                                <DisplayHeading level={2} size="section" className="home-about__name">
                                    Michele<br />De Marco
                                </DisplayHeading>
                            </motion.div>
                            <motion.span className="gold-rule home-about__rule" aria-hidden="true" variants={m.lineGrow} />
                            <motion.p className="text-body home-about__text" variants={m.fadeUp}>
                                Sono un fotografo e videomaker campano specializzato in matrimoni ed eventi esclusivi.
                                Da anni racconto storie attraverso la mia lente, con uno stile naturale,
                                elegante e senza tempo.
                            </motion.p>
                            <motion.p className="text-body home-about__text" variants={m.fadeUp}>
                                Ogni servizio è unico, curato nei minimi dettagli per consegnarti ricordi
                                che durano per sempre. Lavoro in tutta la Campania e su tutto il territorio nazionale.
                            </motion.p>
                            <motion.div variants={m.fadeUp}>
                                <OutlineButton to="/about">Scopri di più</OutlineButton>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
                {/* La home finisce con la sezione About */}
            </motion.div>
        </>
    );
}
