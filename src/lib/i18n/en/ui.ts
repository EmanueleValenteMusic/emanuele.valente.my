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
		updated: 'updated',
		privacyPolicy: 'Privacy Policy'
	},
	privacy: {
		title: 'Privacy Policy',
		subtitle: 'Pursuant to Articles 13-14 of Regulation (EU) 2016/679 (GDPR)',
		closeAria: 'Close privacy policy',
		closeButton: '[ × CLOSE ]',
		updatedLabel: 'Last updated: December 2026',
		contactAction: 'Contact the controller via email ↗',
		sections: [
			{
				heading: '1. Data Controller',
				paragraphs: [
					'Emanuele Valente, Genoa (Italy). For any privacy-related request or to exercise your rights, you can contact the controller using the email address in the Contacts section or the button below.'
				]
			},
			{
				heading: '2. Data Processed and Purposes',
				paragraphs: [
					'Static website without profiling: this website uses no profiling cookies, no third-party analytics or tracking pixels (such as Google Analytics or ad pixels), and no web forms that store data in a database.',
					'Local technical preferences (localStorage): your browser stores locally only your light/dark theme preference (ev-theme) and language choice (ev-locale). These are strictly technical tools exempt from consent under the Italian Data Protection Authority guidelines.',
					'Navigation data (hosting): this website is hosted on GitHub Pages (GitHub, Inc.). When you visit the site, hosting servers automatically process technical connection data (such as IP address, timestamp, and browser) for security and delivery purposes (legal basis: legitimate interest, Art. 6.1.f GDPR).',
					'YouTube content: in the Projects section, video thumbnails are loaded from YouTube servers (i.ytimg.com, Google Ireland Ltd. / Google LLC); the embedded player (www.youtube-nocookie.com) is loaded only after an explicit user click on the Play button.',
					'Voluntary emails: if you choose to send an email, your email address and message content are used solely to respond to your inquiry (legal basis: pre-contractual steps or implied consent to reply).'
				]
			},
			{
				heading: '3. Data Retention',
				paragraphs: [
					'Preferences stored in localStorage remain in your browser until you clear them. Technical hosting logs follow GitHub Pages retention schedules. Any emails received are kept only for as long as needed to handle the correspondence or comply with legal obligations.'
				]
			},
			{
				heading: '4. Your Rights',
				paragraphs: [
					'At any time you may request access to, rectification or erasure of your data, restriction or objection to processing, and data portability (Articles 15-22 GDPR) by contacting the controller. You also have the right to lodge a complaint with the Italian Data Protection Authority (garanteprivacy.it) or your local EU supervisory authority.'
				]
			}
		]
	}
};
