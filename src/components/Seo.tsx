import { useInRouterContext, useLocation } from 'react-router-dom';
import { siteConfig } from '../content/site';
import { absoluteUrl, DEFAULT_OG_IMAGE, fullTitle } from '../content/seo';

export interface SeoProps {
    /** Il titolo della pagina da solo («Portfolio»): il nome dello studio lo aggiunge Seo */
    title: string;
    /** Una o due frasi che riassumono la pagina */
    description: string;
    /** L'immagine dell'anteprima quando si condivide il link; se manca, quella dello studio */
    image?: string;
    /** Per login, area riservata e 404: chiede ai motori di ricerca di non mostrarle */
    noindex?: boolean;
}

/**
 * I metadati di una pagina: il titolo nella scheda del browser, la descrizione per Google
 * e i tag Open Graph per l'anteprima su WhatsApp, Facebook e simili.
 *
 *   <Seo title="Portfolio" description="I racconti di matrimoni…" />
 *
 * Non disegna niente nella pagina: React 19 sposta da solo <title>, <meta> e <link>
 * dentro <head>, e li toglie quando la pagina si smonta.
 */
export default function Seo(props: SeoProps) {
    // Dentro il sito c'è sempre un Router; in un test che monta una pagina da sola può mancare,
    // e useLocation fuori da un Router lancia un errore. Allora si legge l'indirizzo dal browser.
    return useInRouterContext()
        ? <SeoInRouter {...props} />
        : <SeoTags {...props} pathname={window.location.pathname} />;
}

/** Nel Router: l'indirizzo è quello della route aperta (anche in MemoryRouter, nei test) */
function SeoInRouter(props: SeoProps) {
    const { pathname } = useLocation();
    return <SeoTags {...props} pathname={pathname} />;
}

/** I tag veri e propri, dato l'indirizzo della pagina */
function SeoTags({ title, description, image = DEFAULT_OG_IMAGE, noindex = false, pathname }: SeoProps & { pathname: string }) {
    const pageTitle = fullTitle(title);

    // Open Graph vuole indirizzi completi: il dominio è quello da cui il sito è aperto
    const origin = window.location.origin;
    const url = absoluteUrl(pathname, origin);
    const imageUrl = absoluteUrl(image, origin);

    return (
        <>
            <title>{pageTitle}</title>
            <meta name="description" content={description} />
            {noindex && <meta name="robots" content="noindex" />}
            <link rel="canonical" href={url} />

            <meta property="og:type" content="website" />
            <meta property="og:locale" content="it_IT" />
            <meta property="og:site_name" content={siteConfig.name} />
            <meta property="og:title" content={pageTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={imageUrl} />
            <meta name="twitter:card" content="summary_large_image" />
        </>
    );
}
