# emanuele.valente.my

Sito web personale, portfolio e curriculum one-page di **Emanuele Valente** (contrabbassista, bassista elettrico, compositore e docente di musica a Genova).

Progettato con un'estetica minimale *index-first* in font monocode (`IBM Plex Mono`), supporto nativo ai temi **Light / Dark**, ottimizzazione desktop e mobile e pubblicazione statica su GitHub Pages al dominio `emanuele.valente.my`.

## Caratteristiche principali

- **Biglietto da visita a tutto schermo (`EntryGate`)**: apertura con informazioni essenziali, ritratto, orologio locale di Genova, selettore tema e pulsante `[ ENTRA ↓ ]` che sblocca i contenuti nella stessa pagina HTML.
- **8 sezioni one-page**:
  1. **Biografia** (sintesi compatta espandibile)
  2. **Formazione** (diplomi, abilitazione A-30, concorso PNRR2 e workshop internazionali)
  3. **Didattica** (scuola pubblica e paritaria, scuole di musica e insegnamento privato)
  4. **Progetti Musicali** (The Truffle Valley Boys, La Leggenda del Pianista sull'Oceano, Mila Ogliastro & The Trio / Primocanale, Count Basie Jazz Club, Louisiana Jazz Club, Il Tetracordo, Susanna Massetti 4et, Uke Swing, Nuova Orchestra Genovese, formazioni a proprio nome + archivio YouTube)
  5. **Concerti** (oltre 360 date tra curati, Nuova Orchestra Genovese e archivio storico Truffle Valley Boys, filtrabili per categoria e ricerca testuale, con galleria foto live in ordine casuale)
  6. **Software** (applicazioni web open source per la didattica musicale con anteprime screenshot)
  7. **Fotografia** (221 scatti organizzati per tipologia, anteprima casuale da 9 foto con caricamento progressivo)
  8. **Contatti** (email decodificata solo lato client, link social e **CV PDF 2026** scaricabile)
- **Lightbox unificato**: tutte le immagini (banner di sezione, progetti, software, concerti e fotografia) si aprono nello stesso visualizzatore a tutto schermo.
- **Privacy**: nessun numero di telefono o indirizzo privato nel repository o nel sito pubblico; l'email è offuscata lato client via XOR in `src/lib/logic/email.ts`.

## Stack tecnologico

- **Svelte 5** (runes) + **SvelteKit 2** con `@sveltejs/adapter-static`
- **TypeScript** (`strict`, `noUncheckedIndexedAccess`)
- **Vite 6** & **Vitest 3**
- **`@fontsource/ibm-plex-mono`** (self-hosted)
- **GitHub Actions** per build, check, test e deploy su GitHub Pages

## Struttura del progetto

```text
.
├── .github/workflows/deploy.yml   # Pipeline CI/CD GitHub Pages
├── docs/                          # Documentazione di design (system, technical, UI, motion, inventario dati)
├── src/
│   ├── app.html
│   ├── routes/                    # Entry point SvelteKit prerenderizzato
│   ├── styles/                    # Token CSS, reset, tipografia, motion, utility
│   └── lib/
│       ├── types/                 # Contratti TypeScript dei contenuti
│       ├── data/                  # Dati statici separati dalle view (bio, concerti, progetti, foto, ecc.)
│       ├── logic/                 # Controller reattivi e utility pure (tema, gate, scrollspy, filtri, email, shuffle)
│       ├── components/            # Componenti UI e layout riutilizzabili
│       └── sections/              # Le 8 sezioni principali della pagina
├── static/                        # Asset statici pubblici (CNAME, favicon, og-image, immagini, video, CV PDF pubblico)
└── tests/                         # Test unitari e di integrità dati (Vitest)
```

> Le cartelle locali con sorgenti grezzi (`/foto/`, `/Concerti/`, `/cv/` contenente il CV storico del 2022) sono escluse tramite `.gitignore`.

## Sviluppo locale

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo con hot reload
npm run dev

# Esegue controllo tipi Svelte/TypeScript
npm run check

# Esegue i test Vitest
npm test

# Genera la build statica in build/
npm run build

# Visualizza in anteprima la build statica in locale
npm run preview
```

## Come aggiornare i contenuti

Tutti i contenuti sono isolati in moduli tipizzati dentro `src/lib/data/`:

- `profile.ts`: nome, ruoli, tagline e metadati principali
- `bio.ts`: testo compatto ed esteso della biografia
- `education.ts`: titoli accademici, abilitazioni e workshop
- `teaching.ts`: scuole pubbliche, scuole di musica e insegnamento privato
- `projects.ts`: progetti musicali, formazioni, discografia e video collegati
- `concerts.ts`, `nog-concerts.ts`, `tvb-concerts.ts`: archivio date concerti
- `software.ts`: progetti GitHub didattici e relativi screenshot
- `photography.ts` e `live-photos.ts`: gallerie fotografiche e banner di sezione
- `youtube.ts`: video del canale `@EmanueleValente`
- `contacts.ts`: link esterni e CV scaricabile (`static/cv/CV_Emanuele_Valente_2026.pdf`)

Dopo aver modificato un file, verifica con `npm run check && npm test && npm run build` ed effettua il push su `main`: GitHub Actions aggiornerà automaticamente il sito.

## Deploy su GitHub Pages

1. Su GitHub, apri **Settings > Pages** e imposta **Source: GitHub Actions**.
2. Il dominio personalizzato è già configurato tramite [`static/CNAME`](static/CNAME) (`emanuele.valente.my`).
3. Verifica che il record DNS `CNAME` di `emanuele.valente.my` punti a `emanuelevalentemusic.github.io`.
4. Ogni push sul branch `main` esegue automaticamente `.github/workflows/deploy.yml` (check, test, build statica e pubblicazione).

## Licenza

Tutti i diritti sui contenuti artistici, testi, fotografie e video appartengono a Emanuele Valente e ai rispettivi autori ove indicati.
