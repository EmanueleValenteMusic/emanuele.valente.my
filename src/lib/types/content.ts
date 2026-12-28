export type ExternalLink = {
	label: string;
	url: string;
};

export type YouTubeVideo = {
	id: string;
	title: string;
	artist?: string;
	date: string; // 'YYYY-MM-DD'
	year: number;
	duration: string;
	category: 'transcription' | 'live' | 'teaching';
	note?: string;
};

export type LocalVideo = {
	id: string;
	title: string;
	artist: string;
	year: number;
	src: string;
	poster: string;
	sourceLabel?: string;
	sourceUrl?: string;
};

export type Profile = {
	fullName: string;
	shortName: string;
	handle: string;
	roles: string[];
	location: string;
	timezone: string;
	domain: string;
	tagline: string;
	portraitSrc: string;
	portraitAlt: string;
	lastUpdated: string;
	cvPdfUrl: string;
	quickLinks: ExternalLink[];
};

export type BioContent = {
	summary: string[];
	extended: string[];
	highlights: { label: string; value: string }[];
};

export type EducationItem = {
	id: string;
	period: string;
	title: string;
	institution: string;
	location: string;
	url?: string;
	mentor?: string;
	note?: string;
};

export type WorkshopItem = {
	id: string;
	period: string;
	name: string;
	location: string;
	url?: string;
	faculty: string[];
	note?: string;
};

export type TeachingCategory = 'public-school' | 'music-school' | 'private';

export type TeachingRole = {
	id: string;
	category: TeachingCategory;
	period: string;
	role: string;
	institution: string;
	location: string;
	url?: string;
	badge?: string;
	status?: 'active' | 'past';
	subjects?: string[];
	note?: string;
};

export type DiscographyItem = {
	year: number;
	title: string;
	format: string;
	label?: string;
	url?: string;
};

export type ProjectImage = {
	src: string;
	alt: string;
	caption?: string;
	isExternal?: boolean;
};

export type MusicProject = {
	id: string;
	indexLabel: string;
	title: string;
	period: string;
	category: 'bluegrass' | 'jazz' | 'theatre' | 'club' | 'festival' | 'ensemble';
	role: string;
	shortDescription: string;
	fullDescription: string[];
	image?: ProjectImage;
	lineup?: string[];
	discography?: DiscographyItem[];
	localVideos?: LocalVideo[];
	youtubeIds?: string[];
	youtubeVideos?: YouTubeVideo[];
	links?: ExternalLink[];
};

export type ConcertCategory = 'jazz' | 'bluegrass' | 'orchestra' | 'theatre' | 'festival';

export type ConcertItem = {
	id: string;
	date: string; // 'YYYY-MM-DD' | 'YYYY-MM' | 'YYYY'
	year: number;
	title: string;
	venue: string;
	city: string;
	category: ConcertCategory;
	withArtists?: string;
	note?: string;
	sourceUrl?: string;
};

export type SoftwareProject = {
	id: string;
	name: string;
	year: number;
	summary: string;
	stack: string[];
	repoUrl: string;
	demoUrl?: string;
	status?: 'active' | 'fork' | 'archived';
	screenshot: { src: string; alt: string };
};

export type PhotoItem = {
	id: string;
	thumbSrc: string;
	src: string;
	alt: string;
	series: string;
	width: number;
	height: number;
	aspectRatio?: 'portrait' | 'landscape';
};

export type ContactLink = {
	id: string;
	label: string;
	value: string;
	href: string;
	kind: 'social' | 'music' | 'code' | 'document';
};
