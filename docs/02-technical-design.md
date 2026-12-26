# 02 - Technical & Software Architecture Design

Scelte tecnologiche, struttura modulare con separazione rigorosa tra dati, logica e viste, contratti TypeScript, strategia di testing, performance budget e pipeline CI/CD.

---

## 1. Stack Tecnologico

| Livello | Scelta | Motivazione |
|---|---|---|
| **Framework UI** | **Svelte 5** (runes: `$state`, `$derived`, `$effect`, `$props`) | Bundle minimo, zero Virtual DOM, sintassi pulita e ideale per componenti modulari e micro-interazioni fluide. |
| **Linguaggio** | **TypeScript** (`strict: true`, `noUncheckedIndexedAccess: true`) | Sicurezza statica sui dati del curriculum: errori di battuta in date, ID o categorie vengono intercettati a compile-time. |
| **Build & Prerender** | **SvelteKit** + **`@sveltejs/adapter-static`** (`prerender = true`, `trailingSlash = 'never'`) | Rispetto a Vite puro genera HTML statico già popolato per SEO e primo paint immediato, gestisce `<svelte:head>` in modo nativo e produce un output compatibile con GitHub Pages senza backend. L'app resta comunque **one-page** su `/`. |
| **Styling** | **CSS Vanilla + Custom Properties** (niente Tailwind / UI kit) | Controllo totale su token semantici Light/Dark, filetti `1px`, spaziature e tipografia monocode; CSS finale compattissimo (`< 12 KB` gzip). |
| **Tipografia** | **`@fontsource/ibm-plex-mono`** (pesi `400`, `500`, `600`, `400 italic`) | Self-hosted nel bundle: zero richieste verso CDN esterne, massima privacy e zero FOUT/CLS. |
| **Immagini** | **`@sveltejs/enhanced-img`** (o `vite-imagetools`) | Genera formati `avif`/`webp`, dimensioni `width`/`height` esplicite e `srcset` responsive a build-time (essenziale per `07 Fotografia`). |
| **Qualità & Test** | `svelte-check`, `eslint`, `prettier`, **`vitest`** | Verifica tipi, stile codice, test unitari su logica pura e test di integrità sui file dati. |
| **Hosting / CI** | **GitHub Actions → GitHub Pages** | Deploy automatico ad ogni push su `main`, zero costi di gestione. |

> [!TIP]
> **Scelta `adapter-static` con base path vuoto**: poiché il sito vive su un sottodominio dedicato (`emanuele.valente.my`), `paths.base` rimane `''` (root), semplificando tutti i percorsi assoluti per asset statici, favicon e OpenGraph.

---

## 2. Struttura del Repository (Separazione Dati / Logica / Viste)

```text
emanuele.valente.my/
├── .github/
│   └── workflows/
│       └── deploy.yml              # CI: check, test, build e deploy GitHub Pages
├── cv/
│   └── CV_Emanuele Valente-compresso.pdf   # Documento storico di riferimento (non modificato)
├── docs/                           # Documentazione di design (01–05 + README)
├── static/
│   ├── CNAME                       # emanuele.valente.my
│   ├── .nojekyll                   # Preserva cartella _app/ su GitHub Pages
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── favicon.svg
│   └── og-image.jpg                # Immagine anteprima social (1200×630)
├── src/
│   ├── app.html                    # Shell HTML + micro-script anti-FOUC tema
│   ├── app.d.ts
│   ├── lib/
│   │   ├── assets/                 # Immagini processate a build-time
│   │   │   ├── portrait/           # Ritratto per EntryGate e bio
│   │   │   ├── projects/           # Cover / foto progetti musicali
│   │   │   └── photography/        # Scatti ad alta risoluzione per 07 Fotografia
│   │   ├── types/                  # Contratti TypeScript condivisi
│   │   │   ├── content.ts
│   │   │   ├── navigation.ts
│   │   │   └── theme.ts
│   │   ├── data/                   # SOLO dati puri (nessuna logica, nessuna UI)
│   │   │   ├── profile.ts
│   │   │   ├── bio.ts
│   │   │   ├── education.ts
│   │   │   ├── teaching.ts
│   │   │   ├── projects.ts
│   │   │   ├── concerts.ts
│   │   │   ├── software.ts
│   │   │   ├── photography.ts
│   │   │   ├── contacts.ts
│   │   │   └── sections.ts
│   │   ├── logic/                  # Stato reattivo e funzioni pure
│   │   │   ├── theme.svelte.ts     # Light/Dark + localStorage + prefers-color-scheme
│   │   │   ├── gate.svelte.ts      # Stato EntryGate, hash bypass, scroll lock
│   │   │   ├── scrollspy.svelte.ts # IntersectionObserver sezione attiva
│   │   │   ├── clock.svelte.ts     # Orologio live Europe/Rome (Genova)
│   │   │   ├── filters.ts          # Filtro/raggruppamento concerti e foto (puro)
│   │   │   ├── clipboard.ts        # Copia email con fallback
│   │   │   └── youtube.ts          # Validazione ID + URL nocookie/thumbnail (puro)
│   │   ├── components/
│   │   │   ├── ui/                 # Mattoni UI riusabili e privi di dominio
│   │   │   │   ├── Accordion.svelte
│   │   │   │   ├── CopyButton.svelte
│   │   │   │   ├── IndexRow.svelte
│   │   │   │   ├── Lightbox.svelte
│   │   │   │   ├── SectionHeading.svelte
│   │   │   │   ├── Tag.svelte
│   │   │   │   ├── ThemeToggle.svelte
│   │   │   │   └── YouTubeFacade.svelte
│   │   │   └── layout/             # Shell e navigazione globale
│   │   │       ├── EntryGate.svelte
│   │   │       ├── FloatingBar.svelte
│   │   │       ├── Footer.svelte
│   │   │       └── SideNav.svelte
│   │   └── sections/               # Le 8 sezioni one-page (compongono data + ui)
│   │       ├── BioSection.svelte
│   │       ├── EducationSection.svelte
│   │       ├── TeachingSection.svelte
│   │       ├── ProjectsSection.svelte
│   │       ├── ConcertsSection.svelte
│   │       ├── SoftwareSection.svelte
│   │       ├── PhotographySection.svelte
│   │       └── ContactsSection.svelte
│   ├── styles/                     # Design system CSS modulare
│   │   ├── reset.css
│   │   ├── tokens.css              # Token colori Light/Dark, spazi, font, motion
│   │   ├── typography.css
│   │   ├── motion.css
│   │   └── utilities.css
│   └── routes/
│       ├── +layout.ts              # export const prerender = true; export const trailingSlash = 'never';
│       ├── +layout.svelte          # Import CSS, init tema/orologio, meta globali
│       └── +page.svelte            # Composizione EntryGate + SideNav + 8 sezioni + FloatingBar
├── tests/
│   ├── filters.test.ts             # Test unitari logic/filters.ts
│   ├── youtube.test.ts             # Test unitari logic/youtube.ts
│   └── data-integrity.test.ts      # Verifica unicità ID, formato date, URL, riferimenti
├── svelte.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

### Regole di Dipendenza tra Livelli

```mermaid
flowchart TD
    T["types/"] --> D["data/"]
    T --> L["logic/"]
    T --> U["components/ui/"]
    D --> S["sections/"]
    L --> S
    U --> S
    L --> LY["components/layout/"]
    U --> LY
    S --> R["routes/+page.svelte"]
    LY --> R
    D --> R
```

- `data/` **non** importa mai da `logic/`, `components/` o `sections/`.
- `logic/` **non** importa mai componenti Svelte.
- `components/ui/` riceve dati via `$props()` ed è completamente agnostico rispetto ai contenuti specifici di Emanuele.

---

## 3. Contratti Dati TypeScript (`src/lib/types/content.ts`)

```ts
export type ExternalLink = {
	label: string;
	url: string;
};

export type YouTubeVideo = {
	id: string; // ID video YouTube di 11 caratteri (es. 'dQw4w9WgXcQ')
	title: string;
	year?: number;
	duration?: string;
	note?: string;
};

export type Profile = {
	fullName: string;
	shortName: string;
	handle: string;
	roles: string[]; // es. ['Contrabbassista', 'Bassista', 'Docente']
	location: string; // 'Genova, Italia'
	timezone: string; // 'Europe/Rome'
	birthYear?: number;
	birthPlace?: string;
	domain: string; // 'emanuele.valente.my'
	tagline: string;
	lastUpdated: string; // ISO 'YYYY-MM-DD'
	quickLinks: ExternalLink[];
};

export type BioContent = {
	summary: string[]; // 1–2 paragrafi brevi sempre visibili
	extended: string[]; // Rivelati tramite toggle "Approfondisci"
	highlights: { label: string; value: string }[];
};

export type EducationItem = {
	id: string;
	period: string; // es. '2018' o '2010–2013'
	title: string;
	institution: string;
	location: string;
	mentor?: string;
	note?: string;
};

export type WorkshopItem = {
	id: string;
	period: string;
	name: string;
	location: string;
	faculty: string[];
};

export type TeachingCategory = 'public-school' | 'music-school' | 'private';

export type TeachingRole = {
	id: string;
	category: TeachingCategory;
	period: string; // es. '2025–oggi'
	role: string;
	institution: string;
	location: string;
	badge?: string; // es. 'Di ruolo', 'PNRR2 2025'
	subjects?: string[];
	note?: string;
};

export type DiscographyItem = {
	year: number;
	title: string;
	format: string; // es. 'LP', 'EP', 'CD', '10" LP'
	label?: string;
	url?: string;
};

export type MusicProject = {
	id: string;
	indexLabel: string; // es. '01'
	title: string;
	period: string;
	category: 'bluegrass' | 'jazz' | 'theatre' | 'club' | 'festival' | 'ensemble';
	role: string;
	shortDescription: string;
	fullDescription: string[];
	lineup?: string[];
	discography?: DiscographyItem[];
	videos?: YouTubeVideo[];
	links?: ExternalLink[];
};

export type ConcertCategory = 'jazz' | 'bluegrass' | 'theatre' | 'festival';

export type ConcertItem = {
	id: string;
	date: string; // 'YYYY-MM-DD' oppure 'YYYY-MM' oppure 'YYYY'
	year: number;
	title: string;
	venue: string;
	city: string;
	category: ConcertCategory;
	withArtists?: string;
	note?: string;
	sourceUrl?: string;
};

export type SoftwareProject = {
	id: string;
	name: string;
	year: number;
	summary: string;
	stack: string[];
	repoUrl: string;
	demoUrl?: string;
	status?: 'active' | 'archived' | 'wip';
};

export type PhotoItem = {
	id: string;
	src: string; // import statico o chiave mappa asset
	alt: string;
	title?: string;
	series?: string;
	year?: number;
	location?: string;
	camera?: string;
	aspectRatio?: number;
};

export type ContactLink = {
	id: string;
	label: string;
	value: string;
	href: string;
	kind: 'email' | 'social' | 'music' | 'code' | 'document';
	copyable?: boolean;
};
```

---

## 4. Strategia di Gestione Stato (`src/lib/logic/`)

### 4.1 Anti-FOUC Tema in `src/app.html`
Per evitare lampeggiamenti tra tema chiaro e scuro al caricamento, un micro-script sincrono in `<head>` (meno di 10 righe) imposta `data-theme` prima del primo paint:

```html
<script>
	(() => {
		try {
			const stored = localStorage.getItem('ev-theme');
			const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
			document.documentElement.dataset.theme = stored === 'dark' || stored === 'light' ? stored : preferred;
		} catch {
			document.documentElement.dataset.theme = 'light';
		}
	})();
</script>
```

### 4.2 Moduli Logici Principali
- **`email.ts`**: offuscamento XOR/byte-array dell'indirizzo di contatto (zero email in chiaro nell'HTML statico); espone `decodeEmail()`, `openMailClient()`, `getMaskedLabel()`.
- **`theme.svelte.ts`**: espone `theme` (`'light' | 'dark'`), `toggle()`, e ascolta i cambiamenti di `prefers-color-scheme` solo se l'utente non ha espresso una preferenza manuale salvata in `localStorage` (`ev-theme`).
- **`gate.svelte.ts`**:
  - `isOpen` parte `true`, ma viene immediatamente portato a `false` in `onMount` se `window.location.hash` corrisponde a una sezione valida (`#biografia`..`#contatti`).
  - `enter()` chiude il gate, rimuove `inert` da `<main>`, sblocca `overflow` e sposta il focus sul titolo della sezione `01`.
  - `reopen()` riporta `isOpen = true` per mostrare nuovamente il biglietto da visita.
- **`scrollspy.svelte.ts`**: utilizza `IntersectionObserver` con `rootMargin: '-25% 0px -65% 0px'` per tracciare la sezione corrente in `SideNav` e `FloatingBar` senza listener `scroll` onerosi.
- **`clock.svelte.ts`**: formatta l'ora corrente in `Europe/Rome` tramite `Intl.DateTimeFormat('it-IT', { ... })` aggiornando ogni secondo solo finché il componente è montato (`$effect` con cleanup `clearInterval`).
- **`filters.ts`**: funzioni pure (`filterConcerts(items, category)`, `groupConcertsByYear(items)`) usate da `ConcertsSection.svelte` e coperte da unit test.
- **`youtube.ts`**: costruisce in sicurezza URL `https://www.youtube-nocookie.com/embed/${id}` e URL thumbnail (`https://i.ytimg.com/vi/${id}/hqdefault.jpg`) validando il formato dell'ID (11 caratteri alfanumerici/`-`/`_`).

---

## 5. Flusso di Aggiornamento Futuro (< 2 minuti)

Per aggiornare il sito non serve toccare componenti Svelte o CSS:

1. **Aggiungere un concerto**: inserire una nuova voce in `src/lib/data/concerts.ts` rispettando il tipo `ConcertItem`. L'ordinamento e il raggruppamento per anno sono automatici.
2. **Aggiungere una scuola o incarico**: modificare `src/lib/data/teaching.ts`.
3. **Aggiungere un progetto o video YouTube**: aggiornare `src/lib/data/projects.ts` (aggiungendo `{ id, title, year }` in `videos[]`).
4. **Aggiungere fotografie**: salvare le immagini sorgente in `src/lib/assets/photography/` e dichiarare i metadati in `src/lib/data/photography.ts`. Il build genererà automaticamente versioni ottimizzate `avif`/`webp`.
5. **Verifica e pubblicazione**: eseguire `npm run check && npm test && npm run build`, quindi `git push origin main`.

---

## 6. Performance Budget & Testing

### Budget di Performance
| Metrica | Obiettivo |
|---|---|
| JS iniziale (gzip) | `< 55 KB` |
| CSS totale (gzip) | `< 12 KB` |
| Richieste di rete esterne al load | `0` (font self-hosted, YouTube facade) |
| LCP | `< 1.2 s` (4G simulato) |
| CLS | `0.00` (dimensioni esplicite su ritratto, video facade e foto) |
| Lighthouse | `>= 98` su Performance, Accessibility, Best Practices, SEO |

- `src/lib/data/tvb-concerts.ts`: generato automaticamente dall'archivio storico di `trufflevalleyboys.com/shows.html` (289 date passate reali, `2014–2026`).
- `src/lib/data/youtube.ts`: tutti gli 11 video del canale ufficiale `@EmanueleValente`.
- `static/videos/primocanale/`: 5 video ottimizzati H.264/AAC (*Mila Ogliastro & The Trio*, 2020) con poster locali e `preload="none"`.
- `static/cv/CV_Emanuele_Valente_2026.pdf`: nuovo CV pubblico aggiornato al 2026 senza dati sensibili privati.

### Piano di Test
- **`tests/filters.test.ts`**: filtri concerti per categoria, ricerca testuale, ordinamento cronologico inverso, raggruppamento per anno.
- **`tests/youtube.test.ts`**: validazione ID video validi/invalidi e generazione corretta URL privacy-enhanced.
- **`tests/email.test.ts`**: verifica decodifica `decodeEmail()` e assenza di email in chiaro nei byte codificati.
- **`tests/data-integrity.test.ts`**: unicità di tutti gli `id` nei file di `src/lib/data/`, assenza di campi vuoti obbligatori, validità sintattica degli URL esterni, presenza di tutti gli 11 video YouTube e di tutte le date TVB.

---

## 7. Pipeline CI/CD (`.github/workflows/deploy.yml`)

```yaml
name: Build & Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run check
      - run: npm test
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: build

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```
