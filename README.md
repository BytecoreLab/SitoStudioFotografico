# Sito Studio Fotografico — Michele De Marco

Sito di Michele De Marco, fotografo e videomaker di matrimoni ed eventi in Campania: Home con intro e
foto a scorrimento, Portfolio, pagine dei progetti e delle categorie, Lo Studio, Chi Sono, Contatti,
Party Corner e un'area riservata per caricare i lavori.

React 19 · TypeScript · Vite · React Router 7 · Framer Motion · Supabase (Auth, PostgreSQL, Storage).

## Avvio in locale

Serve Node.js 24 (la stessa versione della CI) con npm.

```powershell
npm ci
Copy-Item .env.example .env.local   # poi inserisci URL e chiave anon del progetto Supabase
npm run dev
```

Senza `.env.local` il sito non parte: `src/services/supabaseClient.ts` si ferma se mancano
`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`. Le chiavi le fornisce chi gestisce il progetto Supabase.

| Comando | Che cosa fa |
|---|---|
| `npm run dev` | server di sviluppo Vite (porta 5173, o la prima libera) |
| `npm run build` | controllo dei tipi e build di produzione in `dist/` |
| `npm run lint` | ESLint su tutto il codice |
| `npm run preview` | serve la build di produzione in locale |

## Dove sta cosa

| Percorso | Contenuto |
|---|---|
| `src/pages/` | una pagina per route (`App.tsx` le elenca) |
| `src/components/` | Navbar, Footer, IntroSplash, HeroSlideshow, PhotoStrip, … |
| `src/styles/` | palette in `index.css`, poi un CSS per pagina o componente |
| `src/services/supabaseClient.ts` | client Supabase (solo chiave anon) |
| `src/assets/hero/` | foto della hero della Home: compaiono da sole, in ordine di nome |
| `src/assets/web/` | copie leggere delle foto usate dalle pagine |
| `src/assets/FotoPerHome/`, `src/assets/hero-originali/`, `src/assets/wetransfer_…/` | originali da cui si ricavano le copie |
| `scripts/ottimizza-foto.ps1` | crea una copia web da un originale |

### Foto

Le pagine importano solo copie leggere, mai gli originali della fotocamera:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\ottimizza-foto.ps1 -Sorgente "src\assets\hero-originali\FOTO.jpg" -Destinazione "src\assets\web\nome-foto.jpg"
```

La copia esce con il lato lungo di 2200 px (cambia con `-LatoMax`) e di solito pesa meno di 500 KB. I video (`*.mp4`) restano fuori
dal repository: GitHub rifiuta i file sopra i 100 MB.

## Piano di lavoro (AI Company OS)

Il progetto è il #14 di AI Company OS e il piano vive in questo repository:

| File | Contenuto |
|---|---|
| `MASTER_PROMPT.md` | obiettivi, vincoli, direzione visiva |
| `AGENTS.md` (letto anche tramite `CLAUDE.md` e `GEMINI.md`) | regole per chi lavora con un agente AI |
| `docs/IMPLEMENTATION_PLAN.md`, `docs/phases/` | piano e fasi |
| `tasks/TASK-NNN.md` | una scheda per task: obiettivo, file, test, criteri di fine |
| `references/design-targets/robertopanciatici.md` | il sito a cui ispirarsi, sezione per sezione |
| `.aicos/plan.json` | forma canonica del piano, importata da AI Company OS |

Restano solo locali i pacchetti di consegna (`.aicos/handoffs/`), le copie di sicurezza
(`.aicos/upgrades/`) e i diari delle task (`tasks/*.diario.md`).

## Collaborare

- **Remoti**: `origin` è GitHub, il principale
  (<https://github.com/BytecoreLab/SitoStudioFotografico>); una copia è su GitLab
  (<https://gitlab.com/bytecore.lab-group/sitostudiofotografico>). Per tenerla allineata:
  `git remote add gitlab https://gitlab.com/bytecore.lab-group/sitostudiofotografico.git`, poi
  `git push gitlab main` dopo ogni aggiornamento di `main`.
- **Flusso**: un branch per ogni modifica, pull request verso `main`. La CI di GitHub Actions
  (`.github/workflows/ci.yml`) esegue `npm ci`, lint, test e build a ogni pull request e a ogni push su `main`.
- **Mai nel repository**: `.env.local` e qualsiasi chiave privata di Supabase.
- **Area riservata**: `/login` e `/admin` usano Supabase Auth; l'accesso alla dashboard richiede
  `role = 'admin'` nella tabella `profiles`.
