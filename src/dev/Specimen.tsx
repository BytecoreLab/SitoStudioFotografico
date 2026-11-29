import { useEffect, useState, type CSSProperties } from 'react';
import fotoHero from '../assets/hero/01-bacio.jpg';
import fotoInvito from '../assets/hero/03-sposi-scalinata.jpg';
import ritratto from '../assets/web/ritratto-michele.jpg';
import cardMatrimoni from '../assets/web/galleria-1-in-braccio.jpg';
import cardFeste from '../assets/web/galleria-4-abito-porta-rossa.jpg';
import cardVideo from '../assets/web/galleria-2-velo-tramonto.jpg';
import './specimen.css';

/*
 * Specimen tipografico (TASK-003): pagina di prova per scegliere i font del sito.
 * Esiste solo con `npm run dev` (vedi App.tsx) e non arriva mai nella build di produzione.
 * I font si scaricano da Google Fonts solo qui, in sviluppo: nel sito vero si installeranno
 * in locale con Fontsource (TASK-004), senza chiamate a server esterni.
 */

interface FontChoice {
    label: string;
    /** valore di font-family, con i ripieghi */
    stack: string;
    /** foglio di stile di Google Fonts; null per i font di sistema */
    href: string | null;
    /** pesi disponibili per i titoli */
    weights: number[];
    /** peso delle parole accentate nei titoli misti */
    accentWeight: number;
    hasItalic: boolean;
    licenza: string;
    note: string;
}

const GF = 'https://fonts.googleapis.com/css2?display=swap&family=';

const SERIFS = {
    cormorant: {
        label: 'Cormorant Garamond',
        stack: "'Cormorant Garamond', Georgia, serif",
        href: `${GF}Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500`,
        weights: [300, 400, 500, 600],
        accentWeight: 600,
        hasItalic: true,
        licenza: 'SIL OFL 1.1',
        note: 'Garamond da titoli, sottilissimo nel 300, corsivo vero. Elegante e caldo, contrasto medio.',
    },
    playfair: {
        label: 'Playfair',
        stack: "'Playfair', Georgia, serif",
        href: `${GF}Playfair:ital,opsz,wght@0,5..1200,300..900;1,5..1200,300..900`,
        weights: [300, 400, 500, 600],
        accentWeight: 500,
        hasItalic: true,
        licenza: 'SIL OFL 1.1',
        note: 'Playfair 2.0: alto contrasto e dimensione ottica fino a 1200, così i titoli enormi restano finissimi. Il più vicino al riferimento.',
    },
    bodoni: {
        label: 'Bodoni Moda',
        stack: "'Bodoni Moda', Georgia, serif",
        href: `${GF}Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900`,
        weights: [400, 500, 600],
        accentWeight: 600,
        hasItalic: true,
        licenza: 'SIL OFL 1.1',
        note: 'Didone classico. Parte dal 400: niente titoli sottili, più carattere e meno leggerezza.',
    },
    gilda: {
        label: 'Gilda Display',
        stack: "'Gilda Display', Georgia, serif",
        href: `${GF}Gilda+Display`,
        weights: [400],
        accentWeight: 400,
        hasItalic: false,
        licenza: 'SIL OFL 1.1',
        note: 'Un solo peso e nessun corsivo: le parole accentate non si possono distinguere.',
    },
    georgia: {
        label: 'Georgia (oggi)',
        stack: 'Georgia, serif',
        href: null,
        weights: [400],
        accentWeight: 700,
        hasItalic: true,
        licenza: 'font di sistema',
        note: 'Il serif di oggi. Il 300 non esiste: il browser mostra il 400.',
    },
} satisfies Record<string, FontChoice>;

const SANS = {
    jost: {
        label: 'Jost',
        stack: "'Jost', system-ui, sans-serif",
        href: `${GF}Jost:ital,wght@0,200..700;1,200..700`,
        weights: [300, 400],
        accentWeight: 500,
        hasItalic: true,
        licenza: 'SIL OFL 1.1',
        note: 'Geometrico, parente della scritta del logo.',
    },
    mulish: {
        label: 'Mulish',
        stack: "'Mulish', system-ui, sans-serif",
        href: `${GF}Mulish:ital,wght@0,200..900;1,200..900`,
        weights: [300, 400],
        accentWeight: 600,
        hasItalic: true,
        licenza: 'SIL OFL 1.1',
        note: 'Più morbido e aperto: si legge bene nei testi lunghi.',
    },
    sistema: {
        label: 'Sistema (oggi)',
        stack: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        href: null,
        weights: [400],
        accentWeight: 600,
        hasItalic: true,
        licenza: 'font di sistema',
        note: 'Inter è dichiarato ma non caricato: oggi si vede Segoe UI o Roboto.',
    },
} satisfies Record<string, FontChoice>;

type SerifId = keyof typeof SERIFS;
type SansId = keyof typeof SANS;

const PRESETS: { id: string; nome: string; serif: SerifId; sans: SansId }[] = [
    { id: 'oggi', nome: 'Oggi', serif: 'georgia', sans: 'sistema' },
    { id: 'A', nome: 'A · Classica leggera', serif: 'cormorant', sans: 'jost' },
    { id: 'B', nome: 'B · Moderna ad alto contrasto', serif: 'playfair', sans: 'jost' },
    { id: 'C', nome: 'C · Didone piena', serif: 'bodoni', sans: 'mulish' },
];

interface Scelte {
    serif: SerifId;
    sans: SansId;
    peso: 300 | 400;
    accento: 'peso' | 'corsivo';
    heroMaiuscolo: boolean;
    oro: 'parco' | 'attuale';
    pulsanti: 'neutro' | 'frase' | 'oro';
}

// Tutti i fogli di stile dei font candidati: definiti una volta sola, fuori dal componente
const FONT_HREFS = [...Object.values(SERIFS), ...Object.values(SANS)]
    .map(font => font.href)
    .filter((href): href is string => href !== null);

/** Aggiunge i fogli di stile dei font nel <head> e li toglie quando si lascia la pagina. */
function useFontSheets(hrefs: string[]) {
    useEffect(() => {
        const links = hrefs.map(href => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            document.head.appendChild(link);
            return link;
        });
        return () => links.forEach(link => link.remove());
    }, [hrefs]);
}

export default function Specimen() {
    useFontSheets(FONT_HREFS);

    const [scelte, setScelte] = useState<Scelte>({
        serif: 'playfair',
        sans: 'jost',
        peso: 300,
        accento: 'peso',
        heroMaiuscolo: false,
        oro: 'parco',
        pulsanti: 'neutro',
    });
    // Il pannello parte chiuso: si vede solo la riga con la scelta attuale, un clic lo apre
    const [panelOpen, setPanelOpen] = useState(false);

    const serif: FontChoice = SERIFS[scelte.serif];
    const sans: FontChoice = SANS[scelte.sans];
    const preset = PRESETS.find(p => p.serif === scelte.serif && p.sans === scelte.sans);
    const pesoMancante = !serif.weights.includes(scelte.peso);
    const set = <K extends keyof Scelte>(key: K, value: Scelte[K]) => setScelte(s => ({ ...s, [key]: value }));

    const riepilogo = [
        preset ? preset.nome : 'Su misura',
        `${serif.label} + ${sans.label}`,
        `titoli ${scelte.peso}`,
        `accento ${scelte.accento}`,
        scelte.heroMaiuscolo ? 'hero maiuscolo' : 'hero normale',
        `oro ${scelte.oro}`,
        `pulsanti ${scelte.pulsanti}`,
    ].join(' · ');

    // Le scelte arrivano al CSS come variabili e attributi data-*
    const vars = {
        '--sp-serif': serif.stack,
        '--sp-sans': sans.stack,
        '--sp-title-weight': scelte.peso,
        '--sp-accent-weight': serif.accentWeight,
    } as CSSProperties;

    return (
        <div
            className="specimen"
            style={vars}
            data-oro={scelte.oro}
            data-pulsanti={scelte.pulsanti}
            data-accento={scelte.accento}
            data-hero-maiuscolo={scelte.heroMaiuscolo}
        >
            {/* 1. HERO: titolo display su foto a tutto schermo */}
            <section className="sp-hero sp-on-dark" data-nav-theme="dark">
                <img className="sp-hero__photo" src={fotoHero} alt="Il bacio degli sposi sulla terrazza" />
                <div className="sp-hero__shade" aria-hidden="true" />
                <div className="sp-hero__content">
                    <p className="sp-eyebrow">Wedding Photographer · Campania</p>
                    <h1 className="sp-hero__title">Emozioni da<br />rivivere per sempre.</h1>
                    <p className="sp-lead">Fotografia e videomaking per matrimoni ed eventi</p>
                    <a className="sp-button" href="#sp-scala">Scopri il Portfolio</a>
                </div>
                <p className="sp-tag">Hero · titolo display · clamp(3rem, 2rem + 5.5vw, 6.25rem)</p>
            </section>

            {/* 2. DICHIARAZIONE: titolo di sezione con parole accentate */}
            <section className="sp-section sp-on-light">
                <div className="sp-statement">
                    <p className="sp-eyebrow">Lo studio</p>
                    <h2 className="sp-h2">
                        Racconti visivi <span className="sp-accent">eleganti</span>
                        <br />e senza tempo per
                        <br />matrimoni ed <span className="sp-accent">eventi</span>
                    </h2>
                    <span className="sp-rule" aria-hidden="true" />
                    <p className="sp-lead">Fotografia e videomaking in Campania e in tutta Italia</p>
                </div>
                <p className="sp-tag">Titolo di sezione · clamp(2rem, 1.25rem + 3vw, 3.5rem)</p>
            </section>

            {/* 3. CHI SONO su fascia salvia: testo sempre scuro */}
            <section className="sp-section sp-on-sage">
                <div className="sp-about">
                    <div>
                        <p className="sp-eyebrow">Chi sono</p>
                        <h2 className="sp-name">Michele De Marco</h2>
                        <p className="sp-lead">Fotografo e videomaker</p>
                        <p className="sp-body">
                            Sono un fotografo e videomaker campano specializzato in matrimoni ed eventi esclusivi.
                            Da anni racconto storie attraverso la mia lente, con uno stile naturale, elegante e
                            senza tempo.
                        </p>
                        <a className="sp-button" href="#sp-scala">Scopri di più</a>
                    </div>
                    <img
                        className="sp-about__photo"
                        src={ritratto}
                        alt="Ritratto di Michele De Marco con la macchina fotografica"
                    />
                </div>
                <p className="sp-tag">Nome · clamp(2.5rem, 1.5rem + 3.6vw, 4.375rem) · testo scuro su salvia 7,5:1</p>
            </section>

            {/* 4. CITAZIONE centrata su fondo chiaro */}
            <section className="sp-section sp-on-light">
                <figure className="sp-quote">
                    <span className="sp-quote__mark" aria-hidden="true">“</span>
                    <blockquote className="sp-quote__text">
                        Testo di prova: qui andrà una frase vera di Michele, o di una coppia che ha dato il
                        consenso a pubblicarla.
                    </blockquote>
                    <figcaption className="sp-quote__by">Nome della coppia · luogo</figcaption>
                </figure>
                <p className="sp-tag">Citazione · clamp(1.6rem, 1.1rem + 2.2vw, 3.125rem)</p>
            </section>

            {/* 5. INVITO su foto a tutto schermo */}
            <section className="sp-invite sp-on-dark" data-nav-theme="dark">
                <img className="sp-invite__photo" src={fotoInvito} alt="Gli sposi scendono la scalinata mano nella mano" />
                <div className="sp-invite__shade" aria-hidden="true" />
                <div className="sp-invite__content">
                    <p className="sp-eyebrow">Prenota la tua data</p>
                    <h2 className="sp-h2">
                        Raccontiamo insieme
                        <br />il vostro <span className="sp-accent">giorno</span>
                    </h2>
                    <a className="sp-button" href="#sp-scala">Verifica la disponibilità</a>
                </div>
            </section>

            {/* 6. COLLEZIONI su salvia piena: titolo maiuscolo enorme */}
            <section className="sp-section sp-on-sage sp-on-sage--deep">
                <div className="sp-collections__head">
                    <p className="sp-eyebrow">Catalogo dei lavori</p>
                    <h2 className="sp-display">Matrimoni &amp; Eventi</h2>
                </div>
                <div className="sp-collections__grid">
                    {[
                        { nome: 'Matrimoni', foto: cardMatrimoni },
                        { nome: 'Feste ed Eventi', foto: cardFeste },
                        { nome: 'Video & Drone', foto: cardVideo },
                    ].map(card => (
                        <article key={card.nome} className="sp-card">
                            <h3 className="sp-h3">{card.nome}</h3>
                            <img src={card.foto} alt="" />
                            <a className="sp-button" href="#sp-scala">Vedi la galleria</a>
                        </article>
                    ))}
                </div>
                <p className="sp-tag">Titolo maiuscolo · clamp(2.75rem, 1.5rem + 6.5vw, 7.5rem)</p>
            </section>

            {/* 7. SCALA, COLORI E PULSANTI in un colpo d'occhio */}
            <section id="sp-scala" className="sp-section sp-on-light sp-scale">
                <h2 className="sp-h2 sp-scale__title">Scala tipografica</h2>
                <dl className="sp-scale__list">
                    <div><dt>Hero</dt><dd className="sp-hero__title sp-scale__sample">Emozioni</dd></div>
                    <div><dt>Maiuscolo</dt><dd className="sp-display sp-scale__sample">Matrimoni</dd></div>
                    <div><dt>Nome</dt><dd className="sp-name sp-scale__sample">Michele De Marco</dd></div>
                    <div><dt>Titolo di sezione</dt><dd className="sp-h2 sp-scale__sample">Racconti in evidenza</dd></div>
                    <div><dt>Citazione</dt><dd className="sp-quote__text sp-scale__sample">Una frase breve</dd></div>
                    <div><dt>Titolo di scheda</dt><dd className="sp-h3 sp-scale__sample">Feste ed Eventi</dd></div>
                    <div><dt>Sottotitolo</dt><dd className="sp-lead sp-scale__sample">Fotografia e videomaking per matrimoni</dd></div>
                    <div><dt>Eyebrow</dt><dd className="sp-eyebrow sp-scale__sample">Catalogo dei lavori</dd></div>
                    <div><dt>Testo</dt><dd className="sp-body sp-scale__sample">Ogni servizio è unico, curato nei minimi dettagli per consegnarti ricordi che durano per sempre.</dd></div>
                </dl>

                <h2 className="sp-h2 sp-scale__title">Pulsanti sui quattro fondi</h2>
                <div className="sp-swatches">
                    <div className="sp-swatch sp-on-light"><a className="sp-button" href="#sp-scala">Scrivimi</a><small>chiaro #F4F5F0</small></div>
                    <div className="sp-swatch sp-on-sage"><a className="sp-button" href="#sp-scala">Scrivimi</a><small>salvia #B8BDB0</small></div>
                    <div className="sp-swatch sp-on-dark"><a className="sp-button" href="#sp-scala">Scrivimi</a><small>scuro #2F332D</small></div>
                    <div className="sp-swatch sp-on-dark sp-swatch--photo" style={{ backgroundImage: `url(${fotoInvito})` }}>
                        <a className="sp-button" href="#sp-scala">Scrivimi</a><small>foto con velo</small>
                    </div>
                </div>

                <h2 className="sp-h2 sp-scale__title">Licenze</h2>
                <ul className="sp-body sp-licenses">
                    {[...Object.values(SERIFS), ...Object.values(SANS)].map((font: FontChoice) => (
                        <li key={font.label}><strong>{font.label}</strong> — {font.licenza}. {font.note}</li>
                    ))}
                </ul>
            </section>

            {/* PANNELLO DI PROVA: in basso, fisso */}
            <details className="sp-panel" open={panelOpen} onToggle={e => setPanelOpen(e.currentTarget.open)}>
                <summary>Specimen tipografico — {riepilogo}</summary>
                <div className="sp-panel__body">
                    <fieldset>
                        <legend>Coppia di font</legend>
                        {PRESETS.map(p => (
                            <label key={p.id}>
                                <input
                                    type="radio"
                                    name="sp-preset"
                                    checked={preset?.id === p.id}
                                    onChange={() => setScelte(s => ({ ...s, serif: p.serif, sans: p.sans }))}
                                />
                                {p.nome}
                            </label>
                        ))}
                        <label>
                            Serif{' '}
                            <select value={scelte.serif} onChange={e => set('serif', e.target.value as SerifId)}>
                                {Object.entries(SERIFS).map(([id, f]) => <option key={id} value={id}>{f.label}</option>)}
                            </select>
                        </label>
                        <label>
                            Sans{' '}
                            <select value={scelte.sans} onChange={e => set('sans', e.target.value as SansId)}>
                                {Object.entries(SANS).map(([id, f]) => <option key={id} value={id}>{f.label}</option>)}
                            </select>
                        </label>
                    </fieldset>
                    <fieldset>
                        <legend>Peso dei titoli</legend>
                        <label><input type="radio" name="sp-peso" checked={scelte.peso === 300} onChange={() => set('peso', 300)} />300 sottile</label>
                        <label><input type="radio" name="sp-peso" checked={scelte.peso === 400} onChange={() => set('peso', 400)} />400 normale</label>
                    </fieldset>
                    <fieldset>
                        <legend>Parole accentate</legend>
                        <label><input type="radio" name="sp-accento" checked={scelte.accento === 'peso'} onChange={() => set('accento', 'peso')} />più piene</label>
                        <label><input type="radio" name="sp-accento" checked={scelte.accento === 'corsivo'} onChange={() => set('accento', 'corsivo')} />in corsivo</label>
                    </fieldset>
                    <fieldset>
                        <legend>Hero</legend>
                        <label><input type="checkbox" checked={scelte.heroMaiuscolo} onChange={e => set('heroMaiuscolo', e.target.checked)} />titolo in maiuscolo</label>
                    </fieldset>
                    <fieldset>
                        <legend>Oro</legend>
                        <label><input type="radio" name="sp-oro" checked={scelte.oro === 'parco'} onChange={() => set('oro', 'parco')} />parco</label>
                        <label><input type="radio" name="sp-oro" checked={scelte.oro === 'attuale'} onChange={() => set('oro', 'attuale')} />come oggi</label>
                    </fieldset>
                    <fieldset>
                        <legend>Pulsanti a contorno</legend>
                        <label><input type="radio" name="sp-pulsanti" checked={scelte.pulsanti === 'neutro'} onChange={() => set('pulsanti', 'neutro')} />neutri, maiuscoli</label>
                        <label><input type="radio" name="sp-pulsanti" checked={scelte.pulsanti === 'frase'} onChange={() => set('pulsanti', 'frase')} />neutri, minuscoli</label>
                        <label><input type="radio" name="sp-pulsanti" checked={scelte.pulsanti === 'oro'} onChange={() => set('pulsanti', 'oro')} />oro, come oggi</label>
                    </fieldset>
                    <p className="sp-panel__note">
                        {serif.note}
                        {pesoMancante && ` ${serif.label} non ha il peso ${scelte.peso}: vedi il più vicino.`}
                        {scelte.accento === 'corsivo' && !serif.hasItalic && ` ${serif.label} non ha il corsivo: il browser lo inclina da sé.`}
                    </p>
                    <p className="sp-panel__note">
                        Da riportare nell'ADR: <output>{riepilogo}</output>
                    </p>
                </div>
            </details>
        </div>
    );
}
