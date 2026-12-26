import type { ContactLink } from '$lib/types/content';

export const contactLinks: ContactLink[] = [
	{
		id: 'cl-cv',
		label: 'Curriculum Vitae (PDF)',
		value: 'CV_Emanuele_Valente_2026.pdf',
		href: './cv/CV_Emanuele_Valente_2026.pdf',
		kind: 'document'
	},
	{
		id: 'cl-youtube',
		label: 'YouTube',
		value: '@EmanueleValente',
		href: 'https://www.youtube.com/@EmanueleValente',
		kind: 'music'
	},
	{
		id: 'cl-github',
		label: 'GitHub',
		value: 'EmanueleValenteMusic',
		href: 'https://github.com/EmanueleValenteMusic',
		kind: 'code'
	},
	{
		id: 'cl-instagram',
		label: 'Instagram',
		value: '@melevalente',
		href: 'https://www.instagram.com/melevalente/',
		kind: 'social'
	},
	{
		id: 'cl-facebook',
		label: 'Facebook',
		value: '/melevalente',
		href: 'https://www.facebook.com/melevalente',
		kind: 'social'
	},
	{
		id: 'cl-musescore',
		label: 'MuseScore',
		value: 'melevalente',
		href: 'https://musescore.com/melevalente',
		kind: 'music'
	},
	{
		id: 'cl-tvb',
		label: 'The Truffle Valley Boys',
		value: 'trufflevalleyboys.com',
		href: 'https://www.trufflevalleyboys.com/',
		kind: 'music'
	}
];
