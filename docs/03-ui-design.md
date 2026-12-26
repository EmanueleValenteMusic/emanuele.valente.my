# 03 - UI & Visual Design System

Sistema visivo derivato dall'analisi diretta dei tre siti di riferimento (`ma5a.com`, `lelism.com`, `seungmee-lee.com`), adattato a un musicista e docente con estetica estremamente minimale, tipografia monocode e supporto paritario Light / Dark.

---

## 1. Sintesi delle Reference Visive

| Reference | Cosa adottiamo | Cosa adattiamo / evitiamo |
|---|---|---|
| **`ma5a.com`** | Scala tipografica flat e compatta (`~13.5–14px`), colonna principale ariosa (`max-width: 900px`), filetti **`1px dotted`** sopra i titoli di sezione, **navigazione verticale fissa in alto a destra** con voce attiva invertita (`ink` su sfondo / sfondo su `ink`), toggle `more about me` inline, zero card/ombre. | Evitiamo i pixel-art decorativi e il banner cookie (non usiamo tracker). Sostituiamo `Verdana` con `IBM Plex Mono`. |
| **`lelism.com`** | Architettura **index-first tabulare a 3 colonne** (`01 · TITOLO · ANNO`), uso disciplinato del **MAIUSCOLO** per intestazioni ed etichette tecniche, **accordion inline** con indicatore `●`, telemetria discreta in tempo reale (orologio di Genova). | Evitiamo la densità estrema priva di respiro nei paragrafi lunghi e il masthead gigantesco full-bleed: preferiamo una lettura confortevole anche da mobile e un tono più caldo/editoriale. |
| **`seungmee-lee.com`** | **Composizione asimmetrica ancorata agli angoli** sullo schermo d'ingresso (`EntryGate`), divisori `1px` puliti, **singolo accento cromatico chirurgico** su hover/attivo, **sibling dimming** + freccia `→` sugli indici, **floating pill bar** minimale in basso a sinistra (`EV / SEZIONE · TEMA · CARD`). | Evitiamo l'inversione forzata del tema legata a una singola sotto-pagina (`/?lab`): qui il toggle Light/Dark è globale e controllato dall'utente. |

---

## 2. Identità Visiva per un Musicista & Docente

Il rigore svizzero in font monocode (`IBM Plex Mono`) crea una risonanza naturale con il mondo musicale e didattico:
- **Numeri di battuta e catalogazione**: indici `01`–`08`, anni e date allineati con `tabular-nums`.
- **Precisione e leggibilità**: la struttura a elenco senza ornamenti valorizza nomi di collaboratori, scuole, conservatori, festival e repository senza rumore visivo.
- **Calore controllato**: invece del bianco clinico puro (`#FFFFFF`), il tema Light adotta una tonalità carta avorio leggerissima (`#F7F6F2`) e un accento vermiglio/legno di contrabbasso (`#B94218`).

---

## 3. Tipografia Monocode

- **Famiglia primaria**: `'IBM Plex Mono'` (`400` Regular, `400` Italic, `500` Medium, `600` SemiBold) - self-hosted via `@fontsource/ibm-plex-mono`.
- **Fallback**: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace`.
- **Numeri tabulari**: `font-variant-numeric: tabular-nums;` attivo su indici, date, orologio, conteggi e tabelle.

| Token | Dimensione | Line-height | Tracking | Uso |
|---|---|---|---|---|
| `--text-xs` | `0.6875rem` (`11px`) | `1.3` | `0.06em` | Etichette maiuscole, metadati, badge, telemetria. |
| `--text-sm` | `0.78125rem` (`12.5px`) | `1.45` | `0.02em` | Navigazione laterale, date, tag, didascalie foto, filtri. |
| `--text-base` | `0.875rem` (`14px`) | `1.65` | `0` | Testo principale, biografia, descrizioni, righe indice. |
| `--text-md` | `0.9375rem` (`15px`) | `1.5` | `0.01em` | Titoli progetto negli indici espandibili. |
| `--text-lg` | `1.125rem` (`18px`) | `1.35` | `0.02em` | Sottotitoli interni importanti (es. anno nei gruppi concerti). |
| `--text-display` | `clamp(1.6rem, 3.6vw, 2.65rem)` | `1.1` | `-0.02em` | **Solo** per `EMANUELE VALENTE` nell'`EntryGate`. |

> [!NOTE]
> In linea con `ma5a.com` e `lelism.com`, le intestazioni delle 8 sezioni (`01 · BIOGRAFIA`, ecc.) restano volutamente compatte (`--text-sm` maiuscolo con filetto superiore `1px dotted`) invece di grandi titoli hero.

---

## 4. Palette Colori - Light & Dark

Tutti i token sono definiti in `src/styles/tokens.css` sotto `[data-theme="light"]` e `[data-theme="dark"]`.

### Light Theme (Carta avorio & inchiostro)

| Token | Valore | Contrasto su `--bg` | Uso |
|---|---|---|---|
| `--bg` | `#F7F6F2` | - | Sfondo pagina principale. |
| `--bg-elevated` | `#EFECE4` | - | FloatingBar, pill attive morbide, placeholder media. |
| `--ink` | `#111110` | `17.5 : 1` (AAA) | Testo primario, bordi attivi, titoli. |
| `--ink-muted` | `#5E5D58` | `6.1 : 1` (AA+) | Etichette, date, metadata, testi secondari. |
| `--border` | `#DAD7CE` | - | Filetti orizzontali `1px solid` e separatori righe. |
| `--border-strong` | `#111110` | - | Filetti `1px dotted` di sezione, cornici ritratto. |
| `--accent` | `#B94218` | `5.1 : 1` (AA) | Hover indici, freccia `→`, bullet attivo `●`, link focus. |
| `--inv-bg` / `--inv-ink` | `#111110` / `#F7F6F2` | `17.5 : 1` | Voce attiva `SideNav`, CTA `[ ENTRA ]`, stato copy. |

### Dark Theme (Inchiostro carbone & carta morbida)

| Token | Valore | Contrasto su `--bg` | Uso |
|---|---|---|---|
| `--bg` | `#0E0E0D` | - | Sfondo pagina principale. |
| `--bg-elevated` | `#181816` | - | FloatingBar, pill, placeholder media. |
| `--ink` | `#EDEDEA` | `16.6 : 1` (AAA) | Testo primario, bordi attivi. |
| `--ink-muted` | `#94938C` | `6.2 : 1` (AA+) | Etichette, date, metadata. |
| `--border` | `#282824` | - | Filetti orizzontali `1px solid`. |
| `--border-strong` | `#EDEDEA` | - | Filetti `1px dotted` di sezione, cornici. |
| `--accent` | `#EA6A38` | `6.4 : 1` (AA+) | Hover indici, freccia `→`, bullet attivo `●`. |
| `--inv-bg` / `--inv-ink` | `#EDEDEA` / `#0E0E0D` | `16.6 : 1` | Voce attiva `SideNav`, CTA `[ ENTRA ]`. |

### Scelta di Tema
- **Singolo accento cromatico**: il colore (`--accent`) non è mai usato come sfondo decorativo di grandi aree o badge arcobaleno; compare solo per segnalare interazione, stato attivo o link chiave.
- **Border radius**: `0px` su sezioni, immagini e righe indice (rigore editoriale `ma5a` / `lelism`); `999px` **esclusivamente** sulla `FloatingBar` e sulle micro-pill di stato (richiamo `seungmee-lee`).
- **Ombre**: `none` ovunque (eccezione: leggerissima cornice `1px solid var(--border)` sulla `FloatingBar` con leggero `backdrop-filter: blur(8px)`).

---

## 5. Spaziatura, Griglia & Breakpoints

- **Scala spaziatura (base `4px`)**: `--s-1: 4px`, `--s-2: 8px`, `--s-3: 12px`, `--s-4: 16px`, `--s-6: 24px`, `--s-8: 32px`, `--s-12: 48px`, `--s-16: 64px`, `--s-24: 96px`.
- **Breakpoints**:
  - **Mobile**: `< 640px` (padding laterale `16px`, colonna singola).
  - **Tablet**: `640px – 1023px` (padding laterale `24px`, colonna singola centrata).
  - **Desktop**: `>= 1024px` (colonna principale `max-width: 820px` centrata con offset per lasciare respiro alla `SideNav` fissa a destra di `~170px`).
- **Spaziatura tra sezioni**: `padding-block: clamp(4.5rem, 10vh, 7.5rem)` - ogni sezione respira come una tavola editoriale indipendente.

---

## 6. Wireframe Architetturali (Desktop & Mobile)

### 6.1 Biglietto da Visita (`EntryGate` - `100dvh`)

**Desktop (`1440×900`)** - composizione asimmetrica ai 4 angoli + blocco centrale:
```text
+------------------------------------------------------------------------+
| EV / CARD                                    GENOVA, IT  23:14:08 CET  |
|                                                         [ ● LIGHT/DRK ]|
|                                                                        |
|                                                                        |
|                  +--------------+   EMANUELE VALENTE                   |
|                  |              |   Contrabbassista · Bassista         |
|                  |   Ritratto   |   Compositore · Docente              |
|                  |   (1:1 /     |                                      |
|                  |    4:5)      |   Jazz, Bluegrass, Didattica         |
|                  +--------------+                                      |
|                                     [   ENTRA  ↓   ]                   |
|                                                                        |
|                                                                        |
| [email protetta]                       YT ↗   IG ↗   GH ↗   FB ↗      |
+------------------------------------------------------------------------+
```

**Mobile (`390×844`)** - stack verticale bilanciato, CTA sempre above-the-fold:
```text
+-----------------------------------+
| GENOVA · 23:14        [ ○ DARK ]  |
|                                   |
|  +------------+                   |
|  |  Ritratto  |                   |
|  |   (4:5)    |                   |
|  +------------+                   |
|                                   |
|  EMANUELE VALENTE                 |
|  Contrabbassista · Bassista       |
|  Compositore · Docente            |
|                                   |
|  [          ENTRA  ↓          ]   |
|                                   |
|  [email protetta]                 |
|  YT ↗   IG ↗   GH ↗   FB ↗       |
+-----------------------------------+
```

### 6.2 Pagina Principale (One-Page dopo `ENTRA`)

**Desktop (`1440×900`)** - colonna editoriale + `SideNav` destra (`ma5a`) + `FloatingBar` bassa (`seungmee-lee`):
```text
+------------------------------------------------------------------------+
|  ........................................................  01 biografia |
|  01 · BIOGRAFIA                                            02 formazione|
|                                                            03 didattica |
|  Contrabbassista e bassista jazz e bluegrass attivo a      04 progetti  |
|  Genova. Unisce attività concertistica internazionale      05 concerti  |
|  e insegnamento nella scuola pubblica e musicale.          06 software  |
|                                                            07 foto      |
|  [ + Approfondisci ]                                       08 contatti  |
|                                                                        |
|  ........................................................              |
|  02 · FORMAZIONE                                                       |
|  2019   Diploma II Liv. Composizione Jazz      Genova                  |
|  2018   Diploma I Liv. Contrabbasso Jazz       Genova                  |
|  ...                                                                   |
|                                                                        |
|  ( EV / 01 biografia  ·  [ ◐ ]  ·  card )                              |
+------------------------------------------------------------------------+
```

**Mobile (`390×844`)** - header/colonna singola + barra floating inferiore compatta con toggle indice rapido:
```text
+-----------------------------------+
|  ...............................  |
|  01 · BIOGRAFIA                   |
|                                   |
|  Contrabbassista e bassista jazz  |
|  e bluegrass attivo a Genova...   |
|  [ + Approfondisci ]              |
|                                   |
|  ...............................  |
|  02 · FORMAZIONE                  |
|  2019 · Composizione Jazz (II)    |
|         Cons. N. Paganini, GE     |
|                                   |
|  ( EV / 01 · ☰ INDICE · ◐ · ↑ )  |
+-----------------------------------+
```

---

## 7. Pattern Componenti Chiave

### 7.1 Riga Indice 3 Colonne (`IndexRow`)
```text
01   THE TRUFFLE VALLEY BOYS                          2014–oggi  [+]
--------------------------------------------------------------------
```
- **Hover**: i sibling si attenuano (`opacity: 0.42`), `01` diventa `→` in `--accent`, il titolo vira a `--accent`.
- **Espanso**: `01` diventa `●` in `--accent`, `[+]` diventa `[−]`.

### 7.2 Progetto Musicale Espanso (Accordion)
```text
●    THE TRUFFLE VALLEY BOYS                          2014–oggi  [−]
     Bluegrass tradizionale anni '50 around a single microphone...
     Formazione: Ruben Minuto, Mattia Bovo, ...

     DISCOGRAFIA
     2025  10 Years On The Road!                     CD · Tenbrooks
     2023  Sing And Play Authentic Blue Grass     10" LP · Tenbrooks
     2022  Looking For An Old Fashioned Church        LP · Tenbrooks

     +----------------------------------------+
     |        [ thumbnail video ]             |
     |            [ ▶ PLAY ]                  |
     +----------------------------------------+
     trufflevalleyboys.com ↗
--------------------------------------------------------------------
```

### 7.3 Archivio Concerti con Filtri Inline
```text
[ Tutti ]  Jazz   Bluegrass   Teatro   Festival         (42 eventi)

2026
  09/2026   Susanna Massetti 4et · Count Basie     Giardini Luzzati, GE
  04/2026   Monk's Mood · Anna Sini 5et            La Claque, GE
  03/2026   Tom Kirkpatrick 5et                    Count Basie, GE
```
- Filtro attivo visualizzato in stile invertito (`--inv-bg` / `--inv-ink`).

### 7.4 Galleria Fotografia (Contact Sheet + Lightbox)
- **Griglia**: 3 colonne su desktop, 2 su tablet/mobile (`gap: 12px`), nessuna cornice decorativa spessa, caption minimale sotto lo scatto solo in desktop hover o discreta (`01 · Genova, 2024`).
- **Lightbox**: sfondo pieno `rgba(14,14,13,0.94)`, foto centrata `max-height: 82dvh`, controlli testuali monocode `[ ← ]  03 / 12  [ → ]` e `[ × CHIUDI ]`, metadati essenziali in basso (`titolo · luogo · anno · camera`).
