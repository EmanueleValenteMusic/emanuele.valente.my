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
		updated: 'aggiornato'
	}
};
