import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export interface HeroSlide {
    src: string;
    alt: string;
    /** object-position: dove tenere il soggetto quando la foto viene ritagliata (es. su telefono) */
    position?: string;
}

interface HeroSlideshowProps {
    slides: HeroSlide[];
    /** false mentre c'è l'intro: la prima foto resta ferma e il timer non parte */
    playing: boolean;
    /** quanto resta ogni foto */
    intervalMs?: number;
    /** dopo quanto, dall'arrivo di una foto, compaiono le scritte (restano fino al cambio) */
    captionDelayMs?: number;
    /** su quali foto (indici) mostrare le scritte; se assente, su tutte */
    captionSlides?: number[];
    onFirstImageReady?: () => void;
    /** testi e controlli sopra le foto; captionVisible dice se è il momento di mostrare le scritte */
    children?: (captionVisible: boolean) => ReactNode;
}

// Quante foto tenere caricate in anticipo rispetto a quella visibile
const PRELOAD_AHEAD = 1;
const RETRY_MS = 400;

export default function HeroSlideshow({
    slides,
    playing,
    intervalMs = 5000,
    captionDelayMs = 1500,
    captionSlides,
    onFirstImageReady,
    children,
}: HeroSlideshowProps) {
    // current = foto visibile, prev = quella che resta sotto mentre la nuova appare in dissolvenza
    const [view, setView] = useState({ current: 0, prev: -1 });
    // Le foto vengono montate (e quindi scaricate) solo quando servono: sono file pesanti
    const [mountedUpTo, setMountedUpTo] = useState(PRELOAD_AHEAD + 1);
    // Indice della foto per cui le scritte sono già comparse: quando la foto cambia, spariscono da sole
    const [captionFor, setCaptionFor] = useState(-1);
    const loadedRef = useRef(new Set<number>());

    const goTo = useCallback((index: number) => {
        setView(v => (v.current === index ? v : { current: index, prev: v.current }));
        setMountedUpTo(m => Math.max(m, index + PRELOAD_AHEAD + 1));
    }, []);

    const current = view.current;
    const next = (current + 1) % slides.length;
    const captionVisible = playing && captionFor === current && (captionSlides?.includes(current) ?? true);

    // Ogni foto arriva "pulita", a pieno colore; dopo captionDelayMs compaiono le scritte
    useEffect(() => {
        if (!playing) return;
        const timer = window.setTimeout(() => setCaptionFor(current), captionDelayMs);
        return () => window.clearTimeout(timer);
    }, [playing, current, captionDelayMs]);

    // Avanza dopo intervalMs, ma solo se la foto successiva è già scaricata
    useEffect(() => {
        if (!playing || slides.length < 2) return;
        let timer = 0;
        const tryAdvance = () => {
            if (loadedRef.current.has(next)) goTo(next);
            else timer = window.setTimeout(tryAdvance, RETRY_MS);
        };
        timer = window.setTimeout(tryAdvance, intervalMs);
        return () => window.clearTimeout(timer);
    }, [playing, next, intervalMs, slides.length, goTo]);

    // "Pronta" = scaricata e decodificata: con foto da 6000 px il browser impiega un attimo
    // a prepararle per lo schermo, e senza aspettare la dissolvenza mostrerebbe un vuoto.
    const markReady = (index: number) => {
        loadedRef.current.add(index);
        if (index === 0) onFirstImageReady?.();
    };

    const handleLoad = (index: number, img: HTMLImageElement) => {
        img.decode().catch(() => undefined).finally(() => markReady(index));
    };

    const visibleSlides = slides.slice(0, Math.min(mountedUpTo, slides.length));
    const classes = ['hero', playing ? '' : 'is-paused', captionVisible ? 'is-caption' : ''].filter(Boolean).join(' ');

    return (
        <section
            className={classes}
            data-nav-theme="dark"
            style={{ '--slide-ms': `${intervalMs}ms` } as CSSProperties}
            aria-roledescription="carousel"
            aria-label="Foto di matrimonio"
        >
            {visibleSlides.map((slide, i) => {
                const state = i === current ? ' is-active' : i === view.prev ? ' is-prev' : '';
                return (
                    <img
                        key={slide.src}
                        src={slide.src}
                        alt={i === current ? slide.alt : ''}
                        aria-hidden={i !== current}
                        className={`hero__slide${state}`}
                        style={{ objectPosition: slide.position ?? 'center' }}
                        decoding="async"
                        fetchPriority={i === 0 ? 'high' : 'low'}
                        onLoad={e => handleLoad(i, e.currentTarget)}
                        onError={() => markReady(i)}
                    />
                );
            })}

            {/* Leggera sfumatura solo in alto e in basso, per leggere navbar e indicatori */}
            <div className="hero__edges" aria-hidden="true" />
            {/* Ombra morbida al centro, solo mentre ci sono le scritte */}
            <div className="hero__shade" aria-hidden="true" />

            {children?.(captionVisible)}

            {slides.length > 1 && (
                <div className="hero__dots">
                    {slides.map((slide, i) => (
                        <button
                            key={slide.src}
                            type="button"
                            className={`hero__dot${i === current ? ' is-active' : ''}`}
                            aria-label={`Foto ${i + 1} di ${slides.length}`}
                            aria-current={i === current}
                            onClick={() => goTo(i)}
                        >
                            <span className="hero__dot-fill" />
                        </button>
                    ))}
                </div>
            )}
        </section>
    );
}
