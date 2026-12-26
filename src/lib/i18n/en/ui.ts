import type { UiStrings } from '$lib/types/i18n';

export const enUi: UiStrings = {
	meta: {
		title: 'Emanuele Valente - Double Bassist, Bassist, Composer & Music Educator in Genoa',
		description:
			'Official website, portfolio and CV of Emanuele Valente: jazz, bluegrass and classical double bassist and electric bassist in Genoa, Italy, composer, music educator, The Truffle Valley Boys, and educational software.',
		skipToContent: 'Skip to content'
	},
	theme: {
		toLightAria: 'Enable light theme',
		toDarkAria: 'Enable dark theme',
		toLightTitle: 'Switch to light theme',
		toDarkTitle: 'Switch to dark theme',
		toLightLabel: 'light',
		toDarkLabel: 'dark'
	},
	locale: {
		buttonLabel: 'ITA',
		toggleAriaLabel: 'Switch to Italian',
		toggleTitle: 'Passa alla versione italiana'
	},
	gate: {
		ariaLabel: 'Business card for',
		enlargePortraitAria: 'Enlarge portrait of',
		enter: 'Enter',
		cvPdf: 'CV PDF ↗',
		writeEmail: 'Send email ↗'
	},
	nav: {
		ariaLabel: 'Section navigation',
		drawerAriaLabel: 'Section index',
		controlsAriaLabel: 'Quick controls',
		reopenCardTitle: 'Reopen business card',
		openMenu: 'Open section menu',
		closeMenu: 'Close section menu',
		closeMenuBackdrop: 'Close section menu'
	},
	bio: {
		title: 'Biography',
		photoLabel: 'Biography',
		expand: '+ Read more',
		collapse: '− Read less'
	},
	education: {
		title: 'Education',
		photoLabel: 'Education',
		degreesHeading: 'Degrees & Academic Studies',
		workshopsHeading: 'Workshops & Masterclasses'
	},
	teaching: {
		title: 'Teaching',
		photoLabel: 'Teaching',
		publicHeading: 'Public & Private Schools',
		musicSchoolsHeading: 'Music Schools & Associations',
		privateHeading: 'Private Instruction'
	},
	projects: {
		title: 'Music Projects',
		photoLabel: 'Music Projects',
		countSuffix: 'projects',
		lineupLabel: 'Lineup',
		discographyLabel: 'Discography',
		openImageAria: 'Open image:',
		localVideosLabel: 'Full videos (local archive, Primocanale 2020)',
		linkedYouTubeLabel: 'Related videos (YouTube)',
		youtubeChannelHeading: 'YouTube Channel',
		openChannelPrefix: 'Open channel',
		videoCountSuffix: 'videos'
	},
	concerts: {
		title: 'Concerts',
		photoLabel: 'Concerts',
		datesCountSingular: 'date',
		datesCountPlural: 'dates',
		dateSingular: 'date',
		datePlural: 'dates',
		openLivePhotoAria: 'Open live photo',
		showAllPhotosPrefix: '+ All live photos',
		collapsePhotos: '- Hide photos',
		filterAriaLabel: 'Filter concerts by category',
		categories: {
			all: 'All',
			jazz: 'Jazz',
			bluegrass: 'Bluegrass',
			orchestra: 'Orchestra',
			festival: 'Festival',
			theatre: 'Theatre'
		},
		searchPlaceholder: 'Search venue, city, artist...',
		searchAriaLabel: 'Search concerts',
		expandAll: 'Expand all',
		collapseAll: 'Collapse',
		empty: 'No concerts found for this search.',
		withPrefix: 'with'
	},
	software: {
		title: 'Software',
		intro:
			'Open-source web applications built for music education, running directly in the browser and hosted on GitHub Pages.',
		openApp: 'Open app ↗',
		sourceCode: 'Source code ↗',
		enlargeScreenshotAria: 'Enlarge screenshot of'
	},
	photography: {
		title: 'Photography',
		shotsSuffix: 'shots',
		filterAriaLabel: 'Filter photographs by category',
		allTab: 'All',
		openPhotoAria: 'Open photograph',
		loadMorePrefix: '+ Load more',
		showAllPrefix: 'Show all',
		seriesLabels: {
			Street: 'Street',
			Architettura: 'Architecture',
			'Scultura & Dettagli': 'Sculpture & Details',
			'Natura & Paesaggio': 'Nature & Landscape',
			Ritratti: 'Portraits',
			'Musica & Tour': 'Music & Tour'
		}
	},
	contacts: {
		title: 'Contacts',
		photoLabel: 'Contacts',
		emailHeading: 'Email',
		showEmail: 'Show',
		copyEmail: 'Copy',
		copiedEmail: 'Copied ✓',
		writeEmail: 'Write ↗'
	},
	lightbox: {
		dialogFallback: 'Image preview',
		imageLabelPrefix: 'Image:',
		closePreview: 'Close preview',
		closeButton: '[ × CLOSE ]',
		prevPhoto: 'Previous photo',
		nextPhoto: 'Next photo'
	},
	media: {
		enlargeImagePrefix: 'Enlarge image:',
		videoUnsupported: 'Your browser does not support HTML5 video playback.',
		playYouTubePrefix: 'Play YouTube video:'
	},
	footer: {
		updated: 'updated'
	}
};
