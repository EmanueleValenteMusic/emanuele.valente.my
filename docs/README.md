# emanuele.valente.my - Documentazione di Design

Documentazione progettuale per il sito web personale (portfolio / curriculum one-page) di **Emanuele Valente** - contrabbassista, bassista, docente di musica e sviluppatore - pubblicato come sito completamente statico su GitHub Pages al dominio `emanuele.valente.my`.

---

## Visione del Progetto

Un curriculum-archivio **estremamente minimale**, one-page a scorrimento, costruito attorno a un'estetica *index-first* con font monocode (`IBM Plex Mono`), supporto nativo a tema **Light / Dark** e cura paritaria per desktop e mobile.

Al primo caricamento, il sito mostra un **biglietto da visita a tutto schermo** (`100dvh`) con le sole informazioni essenziali e un pulsante **`[ ENTRA ↓ ]`** che apre il resto dei contenuti **senza cambiare pagina HTML**.

---

## Indice dei Documenti

| # | Documento | Contenuto |
|---|---|---|
| 01 | [01-system-design.md](./01-system-design.md) | Obiettivi, personas, architettura dell'informazione (Entry Gate + 8 sezioni), privacy/YouTube facade, SEO/JSON-LD, accessibilità WCAG 2.1 AA, hosting GitHub Pages e DNS `emanuele.valente.my`. |
| 02 | [02-technical-design.md](./02-technical-design.md) | Stack Svelte 5 + TypeScript + SvelteKit `adapter-static`, struttura modulare (`types/` · `data/` · `logic/` · `views/`), contratti dati TypeScript, workflow di aggiornamento, testing, performance budget e CI/CD GitHub Actions. |
| 03 | [03-ui-design.md](./03-ui-design.md) | Sintesi delle reference visive (`ma5a.com`, `lelism.com`, `seungmee-lee.com`), sistema tipografico monocode, palette Light/Dark con contrasti WCAG verificati, spaziatura, wireframe ASCII desktop/mobile e pattern componenti. |
| 04 | [04-motion-design.md](./04-motion-design.md) | Principi di motion, token temporali e curve, coreografie (Entry Gate, hover sugli indici, accordion, scrollspy, toggle tema, lightbox, copy-to-clipboard), supporto `prefers-reduced-motion` e vincoli di performance. |
| 05 | [05-content-and-data-inventory.md](./05-content-and-data-inventory.md) | Censimento completo dei dati raccolti dal CV 2022, dalle indicazioni utente e dalle fonti online (con badge di provenienza), bozze di copy e checklist puntuale delle informazioni mancanti da confermare prima dell'implementazione. |

---

## I 5 Pilastri Progettuali

1. **Biglietto da visita full-screen con accesso inline (`EntryGate`)**
   Identità essenziale al primo impatto (`100dvh`): nome, ritratto, professione, città + orologio locale di Genova, selettore tema e CTA `[ ENTRA ↓ ]`. Nessun cambio pagina HTML: il DOM è interamente prerenderizzato per SEO e accessibilità.
2. **Estetica *index-first* derivata dalle reference**
   - Da **`ma5a.com`**: scala tipografica flat e compatta, colonna ariosa, filetti `1px dotted`, navigazione verticale fissa con stato attivo invertito, zero ombre/card pesanti.
   - Da **`lelism.com`**: indici tabulari a 3 colonne (`01 · TITOLO · ANNO`), uso disciplinato del MAIUSCOLO, accordion inline con bullet `●`, telemetria discreta (orologio live).
   - Da **`seungmee-lee.com`**: composizione asimmetrica ancorata agli angoli sull'Entry Gate, singolo accento cromatico chirurgico, *sibling dimming* e freccia `→` su hover, micro-pill floating in basso.
3. **100% Statico - Svelte 5 + TypeScript**
   Build statico tramite SvelteKit + `@sveltejs/adapter-static`, zero runtime server, zero database, deploy automatizzato via GitHub Actions su GitHub Pages.
4. **Separazione netta `data/` · `logic/` · `views/`**
   Ogni contenuto vive in moduli TypeScript tipizzati sotto `src/lib/data/`. La logica di stato e filtraggio vive in `src/lib/logic/`. I componenti di presentazione vivono in `src/lib/components/` e `src/lib/sections/`.
5. **Aggiornabilità zero-attrito**
   Aggiungere un concerto, una scuola, un progetto, un repository GitHub o una fotografia richiede esclusivamente la modifica di un oggetto in `src/lib/data/*.ts` e un `git push` (con validazione automatica dei tipi e dei test di integrità).

---

## Roadmap del Progetto

| Fase | Stato | Obiettivo |
|---|---|---|
| **Fase 1 - Design Docs** | In corso | Redazione e revisione di questa documentazione in `docs/`. Nessun codice sorgente avviato prima dell'approvazione. |
| **Fase 2 - Dati & Asset** | Da avviare | Raccolta dati mancanti (scuole pubbliche 2020–2025, GitHub, Instagram, conferme concerti 2023–2026, foto ritratto e galleria fotografica, link diretti YouTube). |
| **Fase 3 - Implementazione** | Da avviare | Scaffolding SvelteKit statico, token CSS e tema Light/Dark, `EntryGate`, 8 sezioni, componenti UI, test unitari e di integrità dati. |
| **Fase 4 - QA & Deploy** | Da avviare | Ottimizzazione immagini (`avif`/`webp`), audit accessibilità/Lighthouse, configurazione DNS `emanuele.valente.my` e pubblicazione su GitHub Pages. |

---

## Vincolo di Fase

La cartella `cv/` contiene il curriculum originale aggiornato al 2022 (`CV_Emanuele Valente-compresso.pdf`) e non viene modificata né spostata. L'implementazione del sito inizierà soltanto dopo la revisione della documentazione in `docs/` e la raccolta dei dati essenziali elencati in [05-content-and-data-inventory.md](./05-content-and-data-inventory.md).
