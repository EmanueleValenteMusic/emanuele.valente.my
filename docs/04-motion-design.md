# 04 - Motion & Micro-Interaction Design

Specifiche di animazione, tempi, curve di easing, coreografie di transizione, accessibilità (`prefers-reduced-motion`) e vincoli di performance.

---

## 1. Principi di Motion

> **Pulse, Silenzio, Precisione.**

Come in una sezione ritmica jazz ben suonata, il movimento non cerca protagonismo: definisce il tempo, guida lo sguardo e lascia spazio al silenzio.
1. **Economia**: animare solo ciò che comunica un cambio di stato, gerarchia spaziale o feedback tattile.
2. **Netto, non elastico**: curve decelerate (`ease-out-expo` / `ease-editorial`), nessun bounce giocattoloso.
3. **Zero attesa forzata**: nessuna splash animation che blocchi il click su `[ ENTRA ↓ ]`.

---

## 2. Token Temporali e Curve (`src/styles/motion.css`)

```css
:root {
	--dur-instant: 90ms;
	--dur-fast: 160ms;
	--dur-base: 280ms;
	--dur-slow: 420ms;
	--dur-gate: 560ms;

	--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
	--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
	--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 3. Coreografie Specificate

### 3.1 Ingresso sul Biglietto da Visita (`EntryGate` Load)
- **Ritratto**: frame `1px solid var(--border-strong)` disegnato rapidamente + fade-in morbido dell'immagine (`opacity: 0 → 1`, `scale: 1.02 → 1`, `--dur-slow`, ritardo `60ms`).
- **Nome (`EMANUELE VALENTE`)**: reveal ordinato per linea o per-carattere leggero (richiamo discreto a `seungmee-lee.com`), `translateY(8px → 0)`, stagger `20ms`/lettera (totale `< 420ms`).
- **Metadati e CTA `[ ENTRA ↓ ]`**: immediatamente interattivi; fade-in `120ms` dopo il nome.
- **Orologio di Genova**: aggiornamento ogni secondo; i due punti `:` mantengono una presenza stabile e sobria (senza lampeggiamenti frenetici).

### 3.2 Transizione `[ ENTRA ↓ ]` (`EntryGate` → One-Page)
- **Apertura (Entra)**:
  - Il pannello `EntryGate` scorre verso l'alto come un sipario leggero (`transform: translateY(0 → -100%)`, `--dur-gate`, `--ease-editorial`) accompagnato da una lieve dissolvenza finale del contenuto interno (`opacity: 1 → 0`, `--dur-fast`).
  - Contemporaneamente la sezione `01 Biografia` sotto riceve un micro-assestamento (`translateY(14px → 0)`, `--dur-gate`).
  - Al termine della transizione: `EntryGate` diventa `hidden`/`inert` (niente layer invisibili che catturano click), scroll sbloccato, focus spostato su `01 Biografia`.
- **Riapertura (Click `card` in `FloatingBar`)**:
  - Transizione inversa pulita (`transform: translateY(-100% → 0)`, `--dur-slow`, `--ease-editorial`).

### 3.3 Hover sugli Indici (`Progetti`, `Concerti`, `Software`)
- **Ispirato a `seungmee-lee.com` e `lelism.com`**:
  - Attivabile solo sotto `@media (hover: hover) and (pointer: fine)` per non lasciare stati "incollati" su mobile/touch.
  - La riga in hover mantiene `opacity: 1`, il prefisso numerico (`01`) viene sostituito istantaneamente da `→` in `--accent`, il titolo vira a `--accent` (`--dur-fast`).
  - Le righe sorelle nella stessa lista si attenuano leggermente (`opacity: 0.44`, `--dur-fast`).

### 3.4 Accordion & Progressive Disclosure (`Biografia`, `Progetti`)
- Tecnica CSS pura basata su **CSS Grid**:
  - Chiuso: `grid-template-rows: 0fr; opacity: 0;`
  - Aperto: `grid-template-rows: 1fr; opacity: 1;`
  - Transizione: `--dur-base --ease-out-expo` (nessun salto brusco di `max-height` arbitrari).
- Indicatore: swap nitido tra `+` / `−` e bullet `●` in `--accent`.

### 3.5 Scrollspy & Reveal delle Sezioni
- **`SideNav` (desktop)**: transizione nitida dello stato invertito (`--inv-bg` / `--inv-ink`, `--dur-fast`).
- **Reveal elementi in ingresso**: `IntersectionObserver` (`threshold: 0.12`, `once: true`) con piccolo spostamento verticale (`translateY(10px → 0)` + `opacity: 0 → 1`, `--dur-base`). Le sezioni restano visibili anche se JS fallisce o tarda.

### 3.6 Cambio Tema Light / Dark
- **Cambio cromatico immediato** su `document.documentElement.dataset.theme`: nessuna animazione lenta su `background-color` di tutto il body (che causa repaint pesanti e sensazione "impastata").
- Micro-feedback dedicato sull'icona/simbolo del `ThemeToggle` (`rotate(0 → 180deg)` o swap glyph `◐` / `◑`, `--dur-fast`).

### 3.7 Lightbox Fotografia & Micro-Feedback UI
- **Lightbox**: backdrop fade-in (`--dur-fast`), crossfade/lieve `scale(0.98 → 1)` sull'immagine aperta (`--dur-base --ease-out-expo`). Cambio scatto `←`/`→` rapido (`--dur-fast`).
- **Copia Email (`CopyButton`)**: click su Email trasforma l'etichetta in `[ COPIATO ✓ ]` invertita per `1800ms`, poi ritorna dolcemente allo stato base.
- **YouTube Facade**: hover leggero sulla thumbnail (`scale: 1 → 1.015`, `--dur-base`); click sostituisce istantaneamente la facciata con l'iframe `youtube-nocookie.com`.

---

## 4. Accessibilità - `prefers-reduced-motion: reduce`

Quando il sistema operativo segnala riduzione del movimento, ogni animazione spaziale viene eliminata:

| Interazione | Comportamento Standard | `prefers-reduced-motion: reduce` |
|---|---|---|
| Load `EntryGate` | Stagger tipografico + fade/scale ritratto | Contenuto visibile subito (`opacity: 1`, `transform: none`). |
| Transizione `EntryGate` | Slide verticale `translateY(-100%)` `560ms` | Fade rapido `120ms` o toggle istantaneo. |
| Scroll anchor `SideNav` | `scroll-behavior: smooth` | `scroll-behavior: auto` (salto istantaneo). |
| Accordion | Transizione `grid-template-rows` `280ms` | Apertura/chiusura istantanea. |
| Reveal sezioni | `translateY(10px → 0)` + fade | Nessun reveal: contenuto subito a `opacity: 1`. |
| Lightbox | Fade + scale `280ms` | Fade semplice `100ms` o istantaneo. |
| Hover indici | Sibling dimming + colore `--accent` | Mantenuto (solo cambio colore/opacità, nessun movimento). |

---

## 5. Vincoli Tecnici di Performance

- Animare **esclusivamente** proprietà *composited* (`transform`, `opacity`, più `grid-template-rows` limitato agli accordion chiusi/aperti dall'utente).
- Nessun `will-change` permanente su decine di elementi (applicato eventualmente solo durante il movimento di `EntryGate`).
- Nessuna libreria esterna pesante (niente GSAP, niente Framer/Motion): CSS transitions/keyframes + Svelte 5 transitions essenziali (`fade`).
