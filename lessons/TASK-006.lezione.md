# Lezione — Copie web leggere delle foto, con un registro che si controlla da solo

## In parole semplici

Le foto della fotocamera pesano 5–25 MB l'una: un sito che le mostra così è lentissimo, soprattutto sul telefono.
Per ogni foto che il sito userà abbiamo fatto una **copia web**: più piccola (al massimo 2200 px di lato) e
leggera (sotto i 600 KB), lasciando l'originale dov'era. Poi abbiamo scritto un **registro**, `docs/ASSETS.md`,
che dice per ogni copia da dove viene e dove va. È come l'archivio di un fotografo: i negativi restano nel
cassetto, in vetrina vanno le stampe, e un quaderno dice quale stampa viene da quale negativo.
Infine un **test** controlla da solo che nessuna copia sia troppo pesante e che il quaderno sia in ordine.

## Prova a prevedere

Una foto di 6000×4000 px viene ridotta a 2200 px di lato lungo, con la stessa qualità JPEG. Il peso scende
più o meno in proporzione al lato (2200/6000, circa un terzo) o di più?

**Risposta**: di più. Il peso dipende dal numero di **pixel**, cioè dall'area: (2200/6000)² ≈ 0,13, circa un
ottavo. Per questo un originale da 10 MB diventa una copia da 300–400 KB. Non è una regola esatta: le foto con
molti dettagli fini (foglie, siepi) restano più pesanti, ed è proprio quello che è successo con
`home-hero-coppia-1a-arco-verde.jpg` e `home-invito-finale.jpg`.

## Passo 1 — Fare una copia con lo script

**File**: `scripts/ottimizza-foto.ps1` (già scritto)

```powershell
powershell -ExecutionPolicy Bypass -File scripts\ottimizza-foto.ps1 `
    -Sorgente "src\assets\photos\Galleria\DSC02270.jpg" `
    -Destinazione "src\assets\web\home-invito-finale.jpg" `
    -LatoMax 2200 -Qualita 65
```

**Riga per riga**

- `powershell -ExecutionPolicy Bypass -File ...` — avvia lo script anche se Windows di solito blocca gli script
  scaricati; vale solo per questo comando.
- `-Sorgente "...DSC02270.jpg"` — l'originale. Lo script lo **legge** e basta: non lo modifica mai (se sorgente e
  destinazione coincidono si ferma con un errore).
- `-Destinazione "src\assets\web\home-invito-finale.jpg"` — dove salvare la copia, con un **nome parlante**:
  pagina (`home`), sezione (`invito-finale`). Fra sei mesi «DSC02270» non dice niente, questo sì.
- `-LatoMax 2200` — il lato più lungo della copia. 2200 basta per uno schermo intero anche Retina; per le foto
  piccole nella pagina abbiamo usato 1400, per le miniature del footer 600.
- `-Qualita 65` — la compressione JPEG (1–100, predefinita 80). Qui l'abbiamo abbassata perché a 80 la copia
  pesava 772 KB: a 65 pesa 568 KB e a schermo la differenza non si vede.

**Perché**: lo script esisteva già (TASK precedenti, per la hero). Usarlo per tutte le copie vuol dire che ogni
foto del sito è fatta allo stesso modo e che chiunque può rifarla con un comando.

## Passo 2 — Il registro

**File**: `docs/ASSETS.md` (già scritto)

```markdown
| Sezione | Copia | Originale | Dimensioni | Peso | B/N | Testo alternativo | Note |
|---|---|---|---|---|---|---|---|
| 9 · fascia B/N | `src/assets/web/home-fascia-bn.jpg` | `LUG/DSC01619.jpg` (3761 KB) | 2200×1466 | 253 KB | originale | Gli sposi abbracciati davanti a una portafinestra fra tende chiare | non usarla nella stessa pagina di `portfolio-striscia-1` (stessa scena) |
```

**Riga per riga**

- `Sezione` — il numero della sezione nella mappa di `docs/design-system.md`: chi costruirà la pagina (TASK-012 e
  seguenti) cerca qui la sua sezione e trova la foto.
- `Copia` — il percorso completo. Il test lo legge proprio da questa colonna.
- `Originale` — `LUG` è una sigla (spiegata in cima al file) per `src/assets/photos/Galleria/`. Serve perché
  alcuni nomi, come `DSC09897.jpg`, esistono in **due** reportage diversi.
- `B/N` — «originale» se la foto è stata consegnata già in bianco e nero; «CSS» se si mostra in B/N con
  `filter: grayscale(1)`: così non serve una seconda copia da scaricare.
- `Testo alternativo` — quello che andrà nell'attributo `alt`: lo legge chi usa uno screen reader e Google.
  Descrive la scena, non dice «foto di…».
- `Note` — avvertenze per chi userà la foto: qui, che la stessa scena esiste anche in verticale.

**Perché**: senza registro, fra qualche mese nessuno sa più da quale originale viene una copia, né se si può
pubblicare (le foto dei reportage richiedono il consenso degli sposi).

## Passo 3 — Il test che controlla copie e registro

**File**: `src/assets/assets.test.ts` (già scritto)

```ts
/// <reference types="node" />
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const LIMITE_KB = 600;
const cartellaWeb = join(process.cwd(), 'src', 'assets', 'web');
const registro = readFileSync(join(process.cwd(), 'docs', 'ASSETS.md'), 'utf8');

const copieSulDisco = readdirSync(cartellaWeb).filter((nome) => /\.(jpe?g|png|webp)$/i.test(nome));

const copieNelRegistro = [
    ...new Set(
        registro
            .split('\n')
            .filter((riga) => riga.startsWith('|'))
            .flatMap((riga) => riga.match(/src\/assets\/(?:web|hero)\/[\w.-]+\.(?:jpe?g|png|webp)/gi) ?? []),
    ),
];

describe('copie web delle foto', () => {
    it.each(copieSulDisco)('web/%s pesa al massimo 600 KB', (nome) => {
        const kb = statSync(join(cartellaWeb, nome)).size / 1024;
        expect(kb, `${nome} pesa ${Math.round(kb)} KB`).toBeLessThanOrEqual(LIMITE_KB);
    });

    it('il registro elenca almeno una copia', () => {
        expect(copieNelRegistro.length).toBeGreaterThan(0);
    });

    it.each(copieNelRegistro)('%s, scritta in docs/ASSETS.md, esiste sul disco', (percorso) => {
        expect(existsSync(join(process.cwd(), percorso))).toBe(true);
    });

    it.each(copieSulDisco)('web/%s ha la sua riga in docs/ASSETS.md', (nome) => {
        expect(copieNelRegistro).toContain(`src/assets/web/${nome}`);
    });
});
```

**Riga per riga**

- `/// <reference types="node" />` — dice a TypeScript «in questo file uso anche Node». Il progetto, di suo,
  conosce solo i tipi del browser e di Vite; senza questa riga `npm run build` direbbe che `node:fs` non esiste.
- `import { ... } from 'node:fs'` — le funzioni di Node per leggere il disco: elencare una cartella
  (`readdirSync`), leggere un file (`readFileSync`), sapere quanto pesa (`statSync`), sapere se esiste
  (`existsSync`). I test girano in Node, quindi possono usarle anche se il sito no.
- `join(process.cwd(), 'src', 'assets', 'web')` — costruisce il percorso partendo dalla cartella da cui lanci
  `npm run test` (la cartella del progetto). `join` mette le barre giuste su Windows e su Mac.
- `.filter((nome) => /\.(jpe?g|png|webp)$/i.test(nome))` — tiene solo le immagini: un `LEGGIMI.txt` finito lì per
  caso non deve far fallire il test.
- `registro.split('\n').filter((riga) => riga.startsWith('|'))` — prende solo le righe delle tabelle: un percorso
  citato in un paragrafo non è una riga del registro.
- `riga.match(/src\/assets\/(?:web|hero)\/.../gi) ?? []` — cerca in ogni riga i percorsi delle copie. `?? []`:
  se una riga non ne ha, `match` dà `null` e lo sostituiamo con una lista vuota.
- `[...new Set(...)]` — toglie i doppioni: la stessa copia può comparire in due tabelle (Home e Lo Studio).
- `it.each(copieSulDisco)(...)` — un test **per ogni file**: se una copia è troppo pesante, il nome del test dice
  quale. Con un solo test per tutte sapresti solo che «qualcosa» non va.
- `expect(kb, \`${nome} pesa ...\`)` — il secondo argomento è il messaggio mostrato se il test fallisce.
- Gli ultimi due `it.each` controllano il registro **nei due versi**: ogni riga ha il suo file, e ogni file ha la
  sua riga. Così non si può né dimenticare di registrare una copia, né lasciare nel registro una copia cancellata.

**Perché**: una regola scritta solo nei documenti («sotto i 600 KB») prima o poi si dimentica. Un test la
ricontrolla a ogni `npm run test`, anche fra un anno. L'abbiamo provato in rosso: un file finto da 700 KB non
registrato ha fatto fallire esattamente due test, quello del peso e quello del registro.

## Mettiti alla prova

### Quiz — Perché le candidate della hero sono in `src/assets/web/` e non in `src/assets/hero/`?

- [ ] Perché `hero/` accetta solo foto in bianco e nero
- [x] Perché la Home mostra da sola tutte le foto di `hero/`: metterle lì avrebbe cambiato il sito subito
- [ ] Perché lo script non sa scrivere nella cartella `hero/`

**Spiegazione**: `Home.tsx` usa `import.meta.glob('../assets/hero/*...')`, che prende ogni file della cartella.
Questa task prepara le foto, non cambia le pagine: le sposterà TASK-012, quando deciderà la hero.

### Completa — la copia di una foto per la FAQ (non a tutto schermo)

```powershell
powershell -ExecutionPolicy Bypass -File scripts\ottimizza-foto.ps1 `
    -Sorgente "src\assets\photos\Galleria\DSC00388.jpg" `
    -Destinazione "src\assets\web\faq-sposa-pizzo.jpg" -LatoMax ___
```

**Soluzione**: `1400`

**Spiegazione**: 2200 px servono solo alle foto che riempiono lo schermo; una foto accanto al testo occupa al
massimo metà pagina, e 1400 px bastano anche su uno schermo Retina, con un terzo del peso.

### Trova l'errore — il test non trova mai nessuna copia nel registro

```ts
const copieNelRegistro = registro
    .split('\n')
    .filter((riga) => riga.startsWith('#'))
    .flatMap((riga) => riga.match(/src\/assets\/(?:web|hero)\/[\w.-]+\.jpg/gi) ?? []);
```

**Soluzione**: riga 3

**Spiegazione**: le righe che iniziano con `#` sono i **titoli** del Markdown, non le righe delle tabelle; nei
titoli non c'è nessun percorso, quindi la lista resta vuota. Per fortuna il test «il registro elenca almeno una
copia» se ne accorge. La correzione: `riga.startsWith('|')`.

### Spiega a parole tue — Perché il bianco e nero si fa con il CSS e non con una seconda copia?

**Punti chiave**:

- una seconda copia è un altro file da scaricare e da tenere allineato con la prima;
- `filter: grayscale(1)` trasforma la stessa copia a colori, senza peso in più;
- la stessa foto può essere a colori in una pagina e in B/N in un'altra;
- fanno eccezione le foto che il fotografo ha già consegnato in B/N: lì la copia è già in bianco e nero.

## Cosa hai imparato

- **Copia web**: l'originale resta nel cassetto, nel sito va una copia ridotta; il peso cala con l'area, non con il
  lato.
- **Nomi parlanti**: `home-invito-finale.jpg` dice dove va la foto, `DSC02270.jpg` no.
- **Registro**: per ogni copia, da dove viene, dove va, quanto pesa e che testo alternativo ha.
- **Test sui file**: una regola scritta in un documento si dimentica, un test la ricontrolla ogni volta.
- **`it.each`**: un test per ogni elemento, così il fallimento dice quale elemento non va.
