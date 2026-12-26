import type { TeachingRole } from '$lib/types/content';

export const teachingRoles: TeachingRole[] = [
	// Scuola pubblica e paritaria
	{
		id: 'teach-voltri1',
		category: 'public-school',
		period: '2025-2027',
		role: 'Docente di Musica di ruolo (A-30)',
		institution: 'IC Voltri 1',
		location: 'Genova',
		url: 'https://icvoltri1.edu.it/',
		badge: 'Di ruolo · PNRR2 2025',
		status: 'active',
		note: 'A.S. 2025/26 e 2026/27 a seguito della vincita del Concorso 2025 PNRR2.'
	},
	{
		id: 'teach-santolcese',
		category: 'public-school',
		period: '2024-2025',
		role: 'Docente di Musica',
		institution: "IC Sant'Olcese e Serra Riccò",
		location: 'Genova',
		url: 'https://www.icserrariccosantolcese.edu.it/',
		status: 'past'
	},
	{
		id: 'teach-santeodoro',
		category: 'public-school',
		period: '2023-2024',
		role: 'Docente di Musica',
		institution: 'IC San Teodoro',
		location: 'Genova',
		url: 'https://icsanteodoro.edu.it/',
		status: 'past'
	},
	{
		id: 'teach-teglia',
		category: 'public-school',
		period: '2022-2023',
		role: 'Docente di Musica',
		institution: 'IC Teglia',
		location: 'Genova',
		url: 'https://www.icteglia.edu.it/',
		status: 'past'
	},
	{
		id: 'teach-champagnat',
		category: 'public-school',
		period: '2021-2024',
		role: 'Docente di Musica',
		institution: 'Istituto Champagnat',
		location: 'Genova',
		url: 'https://www.champagnat.it/',
		status: 'past'
	},
	{
		id: 'teach-marassi',
		category: 'public-school',
		period: 'Mag 2021',
		role: 'Progetto didattico "Il Jazz va a Scuola"',
		institution: 'IC Marassi',
		location: 'Genova',
		url: 'https://www.icmarassi.edu.it/',
		status: 'past',
		note: "In collaborazione con Count Basie Jazz Club e l'associazione Il Jazz va a Scuola."
	},

	// Scuole di musica e associazioni
	{
		id: 'teach-trillargento',
		category: 'music-school',
		period: '2025-oggi',
		role: 'Docente di Basso Elettrico e Contrabbasso',
		institution: 'Trillargento',
		location: 'Genova',
		url: 'https://www.trillargento.org/',
		badge: 'Attivo',
		status: 'active',
		subjects: ['Basso Elettrico: progetto AdoBand (gruppo rock)', 'Contrabbasso: tutte le orchestre']
	},
	{
		id: 'teach-iji',
		category: 'music-school',
		period: '2021-2024',
		role: 'Insegnante di Basso Elettrico e Contrabbasso',
		institution: 'Italian Jazz Institute - Centro Jazz Genova',
		location: 'Genova',
		url: 'https://www.facebook.com/centrojazzgenova/?locale=it_IT',
		status: 'past'
	},
	{
		id: 'teach-guitarlab',
		category: 'music-school',
		period: '2020-2024',
		role: 'Insegnante di Basso Elettrico e Contrabbasso',
		institution: 'GuitarLab',
		location: 'Genova',
		url: 'https://guitarlabgenova.com/',
		status: 'past'
	},
	{
		id: 'teach-musico',
		category: 'music-school',
		period: '2016-2017',
		role: "Docente di Basso Elettrico, Contrabbasso e Musica d'Insieme",
		institution: 'Scuola di Musica Musicò',
		location: 'Genova',
		url: 'https://www.coorde.it/',
		status: 'past'
	},
	{
		id: 'teach-newborgoclub',
		category: 'music-school',
		period: '2015-2017',
		role: "Insegnante di Basso Elettrico, Contrabbasso e Musica d'Insieme",
		institution: 'Associazione New Borgo Club',
		location: 'Genova',
		url: 'https://www.countbasie.it/',
		status: 'past'
	},
	{
		id: 'teach-coastline',
		category: 'music-school',
		period: 'Mag 2015',
		role: 'Insegnante di Contrabbasso',
		institution: 'Coastline Bluegrass Music Event',
		location: 'Galles (UK)',
		url: 'https://www.trufflevalleyboys.com/',
		status: 'past'
	},
	{
		id: 'teach-scarlatti',
		category: 'music-school',
		period: '2010-2012',
		role: 'Docente a tempo indeterminato',
		institution: 'Associazione A. Scarlatti',
		location: 'Monteroduni (IS)',
		url: 'https://monteroduniallopera.it/',
		status: 'past',
		subjects: ['Basso Elettrico', 'Teoria Musicale', 'Solfeggio per bambini']
	},

	// Privato
	{
		id: 'teach-private',
		category: 'private',
		period: '2010-oggi',
		role: 'Insegnamento privato',
		institution: 'Lezioni individuali in presenza e online',
		location: 'Genova / Online',
		url: '#contatti',
		status: 'active',
		subjects: ['Basso elettrico', 'Contrabbasso', 'Teoria e armonia'],
		note: 'Inclusa la preparazione agli esami di ammissione per Licei Musicali e Conservatori.'
	}
];
