import type { UiStrings } from '$lib/types/i18n';

export const itUi: UiStrings = {
	meta: {
		title: 'Emanuele Valente - Contrabbassista, Bassista, Compositore e Docente a Genova',
		description:
			'Sito ufficiale, portfolio e CV di Emanuele Valente: contrabbassista e bassista jazz, bluegrass e classico a Genova, compositore, docente di musica (A-30), The Truffle Valley Boys, Count Basie Jazz Club e software didattico.',
		skipToContent: 'Salta al contenuto'
	},
	theme: {
		toLightAria: 'Attiva tema chiaro',
		toDarkAria: 'Attiva tema scuro',
		toLightTitle: 'Passa a tema chiaro',
		toDarkTitle: 'Passa a tema scuro',
		toLightLabel: 'light',
		toDarkLabel: 'dark'
	},
	locale: {
		buttonLabel: 'ENG',
		toggleAriaLabel: 'Passa alla versione inglese',
		toggleTitle: 'Switch to English'
	},
	gate: {
		ariaLabel: 'Biglietto da visita di',
		enlargePortraitAria: 'Ingrandisci ritratto di',
		enter: 'Entra',
		cvPdf: 'CV PDF ↗',
		writeEmail: 'Scrivi email ↗'
	},
	nav: {
		ariaLabel: 'Navigazione sezioni',
		drawerAriaLabel: 'Indice sezioni',
		controlsAriaLabel: 'Controlli rapidi',
		reopenCardTitle: 'Riapri biglietto da visita',
		openMenu: 'Apri menu sezioni',
		closeMenu: 'Chiudi menu sezioni',
		closeMenuBackdrop: 'Chiudi menu sezioni'
	},
	bio: {
		title: 'Biografia',
		photoLabel: 'Biografia',
		expand: '+ Approfondisci',
		collapse: '− Riduci'
	},
	education: {
		title: 'Formazione',
		photoLabel: 'Formazione',
		degreesHeading: 'Titoli & Studi Accademici',
		workshopsHeading: 'Workshop & Masterclass'
	},
	teaching: {
		title: 'Didattica',
		photoLabel: 'Didattica',
		publicHeading: 'Scuola Pubblica & Paritaria',
		musicSchoolsHeading: 'Scuole di Musica & Associazioni',
		privateHeading: 'Insegnamento Privato'
	},
	projects: {
		title: 'Progetti Musicali',
		photoLabel: 'Progetti Musicali',
		countSuffix: 'progetti',
		lineupLabel: 'Formazione',
		discographyLabel: 'Discografia',
		openImageAria: 'Apri immagine:',
		localVideosLabel: 'Video integrali (archivio locale, Primocanale 2020)',
		linkedYouTubeLabel: 'Video collegati (YouTube)',
		youtubeChannelHeading: 'Canale YouTube',
		openChannelPrefix: 'Apri canale',
		videoCountSuffix: 'video'
	},
	concerts: {
		title: 'Concerti',
		photoLabel: 'Concerti',
		datesCountSingular: 'data',
		datesCountPlural: 'date',
		dateSingular: 'data',
		datePlural: 'date',
		openLivePhotoAria: 'Apri foto live',
		showAllPhotosPrefix: '+ Tutte le foto live',
		collapsePhotos: '- Riduci foto',
		filterAriaLabel: 'Filtra concerti per categoria',
		categories: {
			all: 'Tutti',
			jazz: 'Jazz',
			bluegrass: 'Bluegrass',
			orchestra: 'Orchestra',
			festival: 'Festival',
			theatre: 'Teatro'
		},
		searchPlaceholder: 'Cerca luogo, città, artista...',
		searchAriaLabel: 'Cerca tra i concerti',
		expandAll: 'Espandi tutti',
		collapseAll: 'Comprimi',
		empty: 'Nessun concerto trovato per questa ricerca.',
		withPrefix: 'con'
	},
	software: {
		title: 'Software',
		intro:
			'Applicazioni web open source pensate per la didattica musicale, eseguibili direttamente nel browser e pubblicate su GitHub Pages.',
		openApp: 'Apri app ↗',
		sourceCode: 'Codice sorgente ↗',
		enlargeScreenshotAria: 'Ingrandisci screenshot di'
	},
	photography: {
		title: 'Fotografia',
		shotsSuffix: 'scatti',
		filterAriaLabel: 'Filtra fotografie per tipologia',
		allTab: 'Tutte',
		openPhotoAria: 'Apri fotografia',
		loadMorePrefix: '+ Carica altre',
		showAllPrefix: 'Mostra tutte',
		seriesLabels: {
			Street: 'Street',
			Architettura: 'Architettura',
			'Scultura & Dettagli': 'Scultura & Dettagli',
			'Natura & Paesaggio': 'Natura & Paesaggio',
			Ritratti: 'Ritratti',
			'Musica & Tour': 'Musica & Tour'
		}
	},
	contacts: {
		title: 'Contatti',
		photoLabel: 'Contatti',
		emailHeading: 'Email',
		showEmail: 'Mostra',
		copyEmail: 'Copia',
		copiedEmail: 'Copiato ✓',
		writeEmail: 'Scrivi ↗'
	},
	lightbox: {
		dialogFallback: 'Anteprima immagine',
		imageLabelPrefix: 'Immagine:',
		closePreview: 'Chiudi anteprima',
		closeButton: '[ × CHIUDI ]',
		prevPhoto: 'Foto precedente',
		nextPhoto: 'Foto successiva'
	},
	media: {
		enlargeImagePrefix: 'Ingrandisci immagine:',
		videoUnsupported: 'Il tuo browser non supporta la riproduzione video HTML5.',
		playYouTubePrefix: 'Riproduci video YouTube:'
	},
	footer: {
		updated: 'aggiornato',
		privacyPolicy: 'Privacy Policy'
	},
	privacy: {
		title: 'Informativa sulla Privacy',
		subtitle: 'Ai sensi degli artt. 13-14 del Regolamento (UE) 2016/679 (GDPR)',
		closeAria: 'Chiudi informativa sulla privacy',
		closeButton: '[ × CHIUDI ]',
		updatedLabel: 'Ultimo aggiornamento: Dicembre 2026',
		contactAction: 'Contatta il titolare via email ↗',
		sections: [
			{
				heading: '1. Titolare del trattamento',
				paragraphs: [
					"Emanuele Valente, Genova (Italia). Per qualsiasi richiesta relativa alla privacy o all'esercizio dei propri diritti è possibile contattare il titolare tramite l'indirizzo email presente nella sezione Contatti o il pulsante qui sotto."
				]
			},
			{
				heading: '2. Tipologia di dati trattati e finalità',
				paragraphs: [
					'Sito statico senza profilazione: questo sito non utilizza cookie di profilazione, né sistemi di analisi di terze parti (come Google Analytics o pixel pubblicitari), né moduli web che salvano dati su database.',
					'Preferenze tecniche locali (localStorage): il browser memorizza localmente solo la preferenza di tema chiaro/scuro (ev-theme) e di lingua (ev-locale). Si tratta di strumenti strettamente tecnici, esenti da consenso secondo le Linee guida del Garante Privacy.',
					"Dati di navigazione (hosting): il sito è ospitato su GitHub Pages (GitHub, Inc.). Durante la navigazione i server dell'hosting trattano automaticamente dati tecnici di connessione (es. indirizzo IP, data e ora, browser) per finalità di sicurezza ed erogazione del servizio (base giuridica: legittimo interesse, art. 6.1.f GDPR).",
					"Contenuti YouTube: nella sezione Progetti le anteprime dei video sono caricate dai server YouTube (i.ytimg.com, Google Ireland Ltd. / Google LLC); il player incorporato (www.youtube-nocookie.com) viene invece caricato solo dopo un clic esplicito dell'utente sul pulsante Play.",
					"Email volontarie: se l'utente decide di scrivere spontaneamente via email, l'indirizzo e il contenuto del messaggio vengono usati esclusivamente per rispondere alla richiesta (base giuridica: misure precontrattuali o consenso implicito alla risposta)."
				]
			},
			{
				heading: '3. Tempi di conservazione',
				paragraphs: [
					"Le preferenze in localStorage restano nel browser finché l'utente non le cancella. I log tecnici dell'hosting seguono i tempi stabiliti da GitHub Pages. Le eventuali email ricevute sono conservate solo per il tempo necessario a gestire la corrispondenza o per eventuali obblighi di legge."
				]
			},
			{
				heading: "4. Diritti dell'interessato",
				paragraphs: [
					"In qualsiasi momento puoi chiedere l'accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione o l'opposizione al trattamento e la portabilità (artt. 15-22 GDPR) scrivendo al titolare. Hai inoltre diritto di proporre reclamo al Garante per la protezione dei dati personali (garanteprivacy.it)."
				]
			}
		]
	}
};
