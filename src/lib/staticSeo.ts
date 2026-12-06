// I metadati scritti a mano in index.html valgono solo finché l'app non parte (TASK-011).
// Dopo, ogni pagina mette i suoi con il componente Seo: questi vanno tolti, altrimenti nella
// <head> resterebbero due <title> e il browser mostrerebbe il primo, quello di index.html.

/** Toglie dalla <head> i tag segnati con data-static-seo; restituisce quanti ne ha tolti */
export function removeStaticSeoTags(doc: Document = document): number {
    const tags = doc.head.querySelectorAll('[data-static-seo]');
    tags.forEach(tag => tag.remove());
    return tags.length;
}
