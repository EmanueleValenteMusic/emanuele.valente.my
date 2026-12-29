import type {
	BioContent,
	ContactLink,
	EducationItem,
	MusicProject,
	Profile,
	SoftwareProject,
	TeachingRole,
	WorkshopItem
} from '$lib/types/content';
import type { SectionDef } from '$lib/types/navigation';
import type { SectionPhotoAsset } from '$lib/data/live-photos';

export type Locale = 'it' | 'en';

export type SectionPhotosMap = Record<
	'biografia' | 'formazione' | 'didattica' | 'progetti' | 'contatti',
	SectionPhotoAsset
>;

export interface UiStrings {
	meta: {
		title: string;
		description: string;
		skipToContent: string;
	};
	theme: {
		toLightAria: string;
		toDarkAria: string;
		toLightTitle: string;
		toDarkTitle: string;
		toLightLabel: string;
		toDarkLabel: string;
	};
	locale: {
		buttonLabel: string;
		toggleAriaLabel: string;
		toggleTitle: string;
	};
	gate: {
		ariaLabel: string;
		enlargePortraitAria: string;
		enter: string;
		cvPdf: string;
		writeEmail: string;
	};
	nav: {
		ariaLabel: string;
		drawerAriaLabel: string;
		controlsAriaLabel: string;
		reopenCardTitle: string;
		openMenu: string;
		closeMenu: string;
		closeMenuBackdrop: string;
	};
	bio: {
		title: string;
		photoLabel: string;
		expand: string;
		collapse: string;
	};
	education: {
		title: string;
		photoLabel: string;
		degreesHeading: string;
		workshopsHeading: string;
	};
	teaching: {
		title: string;
		photoLabel: string;
		publicHeading: string;
		musicSchoolsHeading: string;
		privateHeading: string;
	};
	projects: {
		title: string;
		photoLabel: string;
		countSuffix: string;
		lineupLabel: string;
		discographyLabel: string;
		openImageAria: string;
		localVideosLabel: string;
		linkedYouTubeLabel: string;
		youtubeChannelHeading: string;
		openChannelPrefix: string;
		videoCountSuffix: string;
	};
	concerts: {
		title: string;
		photoLabel: string;
		datesCountSingular: string;
		datesCountPlural: string;
		dateSingular: string;
		datePlural: string;
		openLivePhotoAria: string;
		showAllPhotosPrefix: string;
		collapsePhotos: string;
		filterAriaLabel: string;
		categories: {
			all: string;
			jazz: string;
			bluegrass: string;
			orchestra: string;
			festival: string;
			theatre: string;
		};
		searchPlaceholder: string;
		searchAriaLabel: string;
		expandAll: string;
		collapseAll: string;
		empty: string;
		withPrefix: string;
	};
	software: {
		title: string;
		intro: string;
		openApp: string;
		sourceCode: string;
		enlargeScreenshotAria: string;
	};
	photography: {
		title: string;
		shotsSuffix: string;
		filterAriaLabel: string;
		allTab: string;
		openPhotoAria: string;
		loadMorePrefix: string;
		showAllPrefix: string;
		seriesLabels: Record<string, string>;
	};
	contacts: {
		title: string;
		photoLabel: string;
		emailHeading: string;
		showEmail: string;
		copyEmail: string;
		copiedEmail: string;
		writeEmail: string;
	};
	lightbox: {
		dialogFallback: string;
		imageLabelPrefix: string;
		closePreview: string;
		closeButton: string;
		prevPhoto: string;
		nextPhoto: string;
	};
	media: {
		enlargeImagePrefix: string;
		videoUnsupported: string;
		playYouTubePrefix: string;
	};
	footer: {
		updated: string;
		privacyPolicy: string;
	};
	privacy: {
		title: string;
		subtitle: string;
		closeAria: string;
		closeButton: string;
		updatedLabel: string;
		contactAction: string;
		sections: { heading: string; paragraphs: string[] }[];
	};
}

export interface LocaleBundle {
	locale: Locale;
	ui: UiStrings;
	profile: Profile;
	bio: BioContent;
	sections: SectionDef[];
	education: EducationItem[];
	workshops: WorkshopItem[];
	teachingRoles: TeachingRole[];
	projects: MusicProject[];
	softwareProjects: SoftwareProject[];
	contactLinks: ContactLink[];
	sectionPhotos: SectionPhotosMap;
}
