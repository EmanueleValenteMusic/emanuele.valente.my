# 01 - System & Information Architecture Design

Documento di architettura di sistema, esperienza informativa, privacy, SEO, accessibilità e infrastruttura di hosting per `emanuele.valente.my`.

---

## 1. Obiettivi e Personas

Il sito è contemporaneamente **biglietto da visita digitale**, **curriculum vitae aggiornato**, **archivio artistico/didattico** e **spazio per progetti collaterali (software e fotografia)**.

| Persona | Cosa cerca subito | Percorso prioritario |
|---|---|---|
| **Direttore artistico / Promoter festival** | Profilo sintetico, progetti attivi, video live, storico palchi e contatti rapidi. | `EntryGate` → `04 Progetti Musicali` (video YouTube) → `05 Concerti` → `08 Contatti`. |
| **Scuola / Studente / Genitore** | Abilitazione, ruolo attuale, sedi di insegnamento, percorso formativo, lezioni private. | `EntryGate` → `03 Didattica` → `02 Formazione` → `08 Contatti`. |
| **Collega musicista** | Collaborazioni, repertori, discografia, trascrizioni YouTube e MuseScore. | `EntryGate` → `04 Progetti Musicali` → `05 Concerti` → link canali. |
| **Visitatore trasversale (tech / foto)** | Repository GitHub e raccolta fotografica personale. | `EntryGate` → `06 Software` / `07 Fotografia`. |

---

## 2. Architettura dell'Informazione (One-Page)

L'intero sito risiede su un unico documento HTML (`/`) articolato in **Livello 0 (`EntryGate`)** e **8 sezioni numerate (`01`–`08`)**.

```mermaid
flowchart TD
    A["Caricamento /"] --> B{"URL contiene hash<br/>es. #concerti?"}
    B -- "No" --> C["Livello 0: EntryGate (100dvh)<br/>Contenuto main marcato inert"]
    B -- "Sì" --> D["Bypass automatico EntryGate<br/>Scroll alla sezione richiesta"]
    C -- "Click [ ENTRA ] o Enter" --> E["Chiusura animata EntryGate<br/>Sblocco scroll + focus su 01"]
    E --> F["One-Page Portfolio (01–08)"]
    D --> F
    F -- "Click [ CARD / NOME ] in FloatingBar" --> C
```

### 2.1 Livello 0 - Biglietto da Visita Full-Screen (`EntryGate`, `100dvh`)

Visualizzato immediatamente al caricamento di `/` senza hash:
- **Contenuto essenziale (nessun affollamento)**:
  - Nome completo (`EMANUELE VALENTE`)
  - Ritratto fotografico (cornice minimal `1px`)
  - Ruolo sintetico (`Contrabbassista · Bassista · Docente`)
  - Città e telemetria discreta (`GENOVA, IT` + orologio locale `HH:MM:SS CET/CEST`)
  - Selettore tema (`LIGHT / DARK`)
  - Micro-link rapidi essenziali (Email / YouTube / Instagram / GitHub)
  - Call to Action primaria: **`[ ENTRA ↓ ]`**
- **Nessun cambio pagina HTML**: `EntryGate` è un overlay fisso sopra il `<main>` già presente nel DOM prerenderizzato.
- **Gestione semantica**: finché il gate è chiuso, il contenuto sottostante riceve l'attributo HTML `inert` e `aria-hidden="true"` (così i motori di ricerca indicizzano tutto il testo, mentre tastiera e screen reader restano pulitamente confinati nel biglietto da visita).
- **Richiamo e Deep-Link**:
  - Se l'utente apre direttamente `https://emanuele.valente.my/#didattica` o `#concerti`, il gate viene saltato automaticamente e lo scroll raggiunge la sezione richiesta.
  - Una volta entrati, un controllo compatto nella `FloatingBar` (`EV / CARD`) permette di riaprire il biglietto da visita in qualsiasi momento senza ricaricare la pagina.

### 2.2 Le 8 Sezioni Principali (`01`–`08`)

| Indice | Sezione | Anchor ID | Struttura e comportamento |
|---|---|---|---|
| `01` | **Biografia** | `#biografia` | Sintesi iniziale di 3–4 righe + toggle inline `Approfondisci` / `Riduci` (progressive disclosure in stile `ma5a.com` / `seungmee-lee.com`). Riepilogo rapido: base, strumenti, aree di attività. |
| `02` | **Formazione** | `#formazione` | Elenco cronologico inverso dei **Titoli Accademici** (Conservatori e Maturità) + indice separato di **Workshop & Masterclass** (2011–2022) con docenti principali. |
| `03` | **Didattica** | `#didattica` | Tre blocchi distinti: **(a) Scuola Pubblica (2020–oggi)** con evidenza del ruolo attuale presso *IC Voltri 1*, vincita *Concorso 2025 PNRR2* e storico sedi; **(b) Scuole di Musica & Associazioni** con *Trillargento Genova (2025–oggi)* in testa; **(c) Insegnamento privato** (dal 2010). |
| `04` | **Progetti Musicali** | `#progetti` | Indice numerato espandibile (accordion inline in stile `lelism.com`): *The Truffle Valley Boys*, *La Leggenda del Pianista sull'Oceano*, *Count Basie Jazz Club*, *Louisiana Jazz Club / Dabstep Jazz Band*, *Il Tetracordo*, *Monk's Mood*, *Les Garçons de Belleville*, *Emanuele Valente Trio/4et*. Ogni scheda può ospitare descrizione, formazione, discografia, link esterni e **video YouTube facade**. In chiusura: fascia dedicata al canale YouTube `@EmanueleValente` (trascrizioni e live). |
| `05` | **Concerti** | `#concerti` | Archivio tabulare cronologico (2014–2026) raggruppato per anno, con filtri inline per categoria: `Tutti` / `Jazz` / `Bluegrass` / `Teatro` / `Festival`. Visualizzazione compatta (data/anno · progetto o evento · luogo · formazione) espandibile se presenti note. |
| `06` | **Software** | `#software` | Indice di progetti curato staticamente su GitHub: titolo, anno, breve descrizione, tag stack tecnologico, link `repo ↗` e `demo ↗` opzionale. Nessuna dipendenza runtime dalle API GitHub (evita rate-limit e mantiene il sito 100% statico e prevedibile). |
| `07` | **Fotografia** | `#fotografia` | Galleria editoriale minimalista (contact-sheet pulito con rapporti d'aspetto rispettati) + filtro opzionale per serie/tema. Click su uno scatto apre un **Lightbox** full-screen navigabile via tastiera (`←` / `→` / `Esc`) con didascalia, luogo, anno e metadati EXIF opzionali. |
| `08` | **Contatti** | `#contatti` | Email protetta anti-bot (offuscata XOR, zero testo in chiaro nell'HTML), collegamenti social/piattaforme (YouTube, Instagram, GitHub, Facebook, MuseScore, Truffle Valley Boys), sede (`Genova, Italia`), download del nuovo CV PDF aggiornato (`CV_Emanuele_Valente_2026.pdf`) e footer minimale (`© 2026 Emanuele Valente · Genova`). |

> [!NOTE]
> Le sezioni possono essere facilmente estese in futuro (es. *Trascrizioni & Partiture* o *Materiali Didattici*) aggiungendo una voce in `src/lib/data/sections.ts` e il corrispondente modulo in `src/lib/sections/`.

---

## 3. Privacy, Sicurezza & Compliance

- **Zero tracking di default**: nessun Google Analytics, nessun pixel di terze parti, nessun cookie pubblicitario → **non serve un banner cookie** invasivo (a differenza di `ma5a.com`).
- **YouTube Facade (Privacy-Enhanced)**: nessun `<iframe>` YouTube viene scaricato o eseguito al caricamento iniziale. Viene renderizzata un'anteprima statica leggera (thumbnail locale o lazy) con pulsante monocode `[ ▶ PLAY ]`. Solo al click esplicito dell'utente viene montato l'iframe `https://www.youtube-nocookie.com/embed/{id}?autoplay=1&rel=0`.
- **Nessuna richiesta esterna al primo paint**: font `IBM Plex Mono` self-hosted (nessuna chiamata a Google Fonts CDN).
- **Esposizione dati personali dal CV 2022**: il PDF storico in `cv/` contiene indirizzo stradale completo e numero di cellulare personale. Sia sul sito pubblico sia nel nuovo CV PDF (`CV_Emanuele_Valente_2026.pdf`) **non** compaiono né l'indirizzo civico né il numero di telefono: vengono pubblicati soltanto nome, città (`Genova, Italia`), link ai canali ufficiali e l'indirizzo email protetto anti-bot.
- **Email anti-bot**: l'indirizzo email (protetta anti-bot) **non viene mai inserito in chiaro** nell'HTML prerenderizzato né nei metadati JSON-LD. È memorizzato come byte array offuscato via XOR in `src/lib/logic/email.ts` e decodificato esclusivamente lato client al click dell'utente (`[ MOSTRA EMAIL ]`, `[ COPIA EMAIL ]`, `[ SCRIVI ↗ ]`).
- **Video Primocanale self-hosted**: i 5 brani registrati con *Mila Ogliastro & The Trio* sono scaricati, ricodificati in H.264/AAC ottimizzati e serviti localmente da `static/videos/primocanale/` con `preload="none"` (zero richieste esterne al caricamento).
- **Sicurezza link esterni**: tutti i link esterni con `target="_blank"` usano `rel="noopener noreferrer"`.

---

## 4. SEO & Dati Strutturati

Anche se l'accesso visivo passa dal biglietto da visita, l'intero contenuto testuale della one-page è prerenderizzato nell'HTML statico:
- `<html lang="it">`
- `<title>`: `Emanuele Valente - Contrabbassista, Bassista e Docente`
- `<meta name="description">`: sintesi chiara con parole chiave naturali (`contrabbassista jazz`, `bluegrass`, `Genova`, `didattica musicale`, `Truffle Valley Boys`).
- `<link rel="canonical" href="https://emanuele.valente.my/">`
- OpenGraph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type="profile"`) e Twitter Card (`summary_large_image`).
- File statici in `static/`: `robots.txt` e `sitemap.xml` (con singola URL canonica e `lastmod`).
- **JSON-LD `schema.org/Person`**: nome, `alternateName` (`melevalente`), `jobTitle`, `url`, `image`, `address` (solo `Genova, IT`), `alumniOf` (Conservatorio N. Paganini di Genova, Conservatorio L. Perosi di Campobasso), `sameAs` (YouTube, Instagram, GitHub, Facebook, MuseScore, Truffle Valley Boys).

---

## 5. Accessibilità (WCAG 2.1 AA)

- **Landmark semantici**: `<header>` / `EntryGate` con `role="dialog"` + `aria-modal="true"` finché aperto; `<nav aria-label="Sezioni">` per la navigazione; `<main>` contenente le 8 `<section aria-labelledby="...">`; `<footer>`.
- **Skip link**: collegamento accessibile `Salta al contenuto` visibile al focus da tastiera (quando `EntryGate` è chiuso).
- **Focus management**:
  - All'apertura di `/`, il focus tastiera è gestito sul CTA `[ ENTRA ↓ ]` o dentro `EntryGate`.
  - Alla chiusura di `EntryGate`, il focus passa al primo heading della sezione `01 Biografia` (`tabindex="-1"`).
  - Dentro `Lightbox` (sezione Fotografia), focus trap attivo, chiusura con `Escape`, navigazione con `ArrowLeft` / `ArrowRight`, ripristino focus sulla thumbnail di origine alla chiusura.
- **Accordion accessibili**: pulsanti nativi `<button aria-expanded="..." aria-controls="...">` associati al pannello `role="region"`.
- **Contrasto minimo >= 4.5:1** per tutto il testo (incluso testo muto e accento cromatico) sia in tema Light sia in tema Dark (valori verificati in [03-ui-design.md](./03-ui-design.md)).
- **Preferenze utente**: supporto nativo a `prefers-color-scheme` e `prefers-reduced-motion` (dettagli in [04-motion-design.md](./04-motion-design.md)).

---

## 6. Hosting & Deploy - GitHub Pages (`emanuele.valente.my`)

```mermaid
flowchart LR
    A["Push su main<br/>(dati, UI, foto)"] --> B["GitHub Actions<br/>check + test + build"]
    B --> C["Artifact statico<br/>build/ + CNAME"]
    C --> D["GitHub Pages<br/>HTTPS enforced"]
    D --> E["DNS valente.my<br/>CNAME emanuele"]
    E --> F["https://emanuele.valente.my"]
```

### Configurazione Dominio Personalizzato
1. **Nel repository GitHub**: creare `static/CNAME` contenente una sola riga:
   ```text
   emanuele.valente.my
   ```
   (copiato automaticamente nella root di `build/`).
2. **Pannello DNS del dominio `valente.my`**: aggiungere un record `CNAME`:
   - **Host / Nome**: `emanuele`
   - **Tipo**: `CNAME`
   - **Valore / Target**: `<github-username>.github.io`
   - **TTL**: `3600` (o automatico)
3. **Impostazioni GitHub Pages**:
   - Source: `GitHub Actions`
   - Custom domain: `emanuele.valente.my`
   - Abilitare **Enforce HTTPS** appena completata la propagazione DNS.
4. **File `.nojekyll`**: presente in `static/.nojekyll` per evitare che GitHub Pages ignori eventuali cartelle con prefisso `_` (come `_app/` generata da SvelteKit).
