import type { Profile } from '$lib/types/content';

export const profile: Profile = {
	fullName: 'Emanuele Valente',
	shortName: 'EV',
	handle: 'melevalente',
	roles: ['Contrabbassista', 'Bassista', 'Compositore', 'Docente'],
	location: 'Genova, Italia',
	timezone: 'Europe/Rome',
	domain: 'emanuele.valente.my',
	tagline: 'Jazz · Bluegrass · Classica · Didattica · Software',
	portraitSrc: './images/portrait/emanuele-portrait.jpg',
	portraitAlt: 'Emanuele Valente al contrabbasso dal vivo',
	lastUpdated: '2026-12-26',
	cvPdfUrl: './cv/CV_Emanuele_Valente_2026.pdf',
	quickLinks: [
		{ label: 'YT', url: 'https://www.youtube.com/@EmanueleValente' },
		{ label: 'IG', url: 'https://www.instagram.com/melevalente/' },
		{ label: 'GH', url: 'https://github.com/EmanueleValenteMusic' },
		{ label: 'FB', url: 'https://www.facebook.com/melevalente' }
	]
};
