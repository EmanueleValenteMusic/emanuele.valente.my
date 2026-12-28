import type { EducationItem, WorkshopItem } from '$lib/types/content';

export const education: EducationItem[] = [
	{
		id: 'edu-pnrr2',
		period: '2025',
		title: 'Vincitore Concorso PNRR2',
		institution: "Ministero dell'Istruzione e del Merito",
		location: 'Genova',
		url: 'https://www.mim.gov.it/',
		note: 'Incarico presso IC Voltri 1 (A.S. 2025/26 e 2026/27).'
	},
	{
		id: 'edu-a30-paganini',
		period: '2025',
		title: "Abilitazione all'insegnamento per la classe di Concorso A-30",
		institution: 'Conservatorio di Musica Niccolò Paganini',
		location: 'Genova',
		url: 'https://www.conspaganini.it/'
	},
	{
		id: 'edu-paganini-2',
		period: '2020',
		title: 'Diploma Accademico di 2° Livello in Composizione Jazz',
		institution: 'Conservatorio Niccolò Paganini',
		location: 'Genova',
		url: 'https://www.conspaganini.it/',
		mentor: 'M° Paolo Silvestri'
	},
	{
		id: 'edu-paganini-1',
		period: '2018',
		title: 'Diploma Accademico di 1° Livello in Contrabbasso Jazz',
		institution: 'Conservatorio Niccolò Paganini',
		location: 'Genova',
		url: 'https://www.conspaganini.it/',
		mentor: 'M° Pietro Leveratto'
	},
	{
		id: 'edu-perosi',
		period: '2010-2013',
		title: 'Frequenza corso di Contrabbasso Classico',
		institution: 'Conservatorio Lorenzo Perosi',
		location: 'Campobasso',
		url: 'https://www.conservatorioperosi.it/',
		mentor: 'M° Carlo Pelliccione'
	},
	{
		id: 'edu-maturita',
		period: '2009',
		title: 'Maturità Scientifica',
		institution: 'Liceo Scientifico (ISIS Majorana-Fascitelli)',
		location: 'Isernia',
		url: 'https://www.isismajoranafascitelli.edu.it/'
	}
];

export const workshops: WorkshopItem[] = [
	{
		id: 'ws-tetracordo',
		period: '2015-2026',
		name: 'Tetracordo',
		location: "Isernia · Sant'Agapito",
		url: 'https://www.tetracordojazz.org/home',
		faculty: [
			'Ari Roland',
			'Keith Balla',
			'Pasquale Grasso',
			'Luigi Grasso',
			'Tom Kirkpatrick',
			'Zaid Nasser',
			'Chris Byars',
			'Joe Farnsworth',
			'Antonio Ciacca',
			'Vahagn Hayrapetyan',
			'John Mosca',
			'Yaala Ballin',
			'Michael Supnick',
			'Stéphane Delplace'
		],
		note: 'Studente nelle edizioni 2015-2019; dal 2020 nel direttivo come collaboratore nella realizzazione dei seminari e assistente durante i workshop.'
	},
	{
		id: 'ws-barry-harris',
		period: '2014, 2016-2021',
		name: 'Barry Harris Workshop',
		location: 'Roma (2014) · Bologna (2016-2019) · Online (2021)',
		url: 'https://barryharris.com/',
		faculty: ['Barry Harris']
	},
	{
		id: 'ws-workingprojazz',
		period: '2014-2015',
		name: 'WorkingProJazz',
		location: 'Santa Margherita Ligure (GE)',
		url: 'https://www.comunesml.it/',
		faculty: ['Dado Moroni', 'Riccardo Zegna']
	},
	{
		id: 'ws-scott-hamilton',
		period: '2014-2015',
		name: 'Scott Hamilton Workshop',
		location: 'Certaldo (FI)',
		url: 'https://en.wikipedia.org/wiki/Scott_Hamilton_(musician)',
		faculty: ['Scott Hamilton', 'Paolo Birro', 'Alfred Kramer', 'Stefano Riggi']
	},
	{
		id: 'ws-welovejazz',
		period: '2013',
		name: 'WeLoveJazz',
		location: 'Isola del Cantone (GE)',
		url: 'https://www.countbasie.it/',
		faculty: ['Massimo Faraò', 'Aldo Zunino', 'Byron Landham']
	},
	{
		id: 'ws-eddie-lang',
		period: '2011-2013',
		name: 'Eddie Lang Jazz Festival',
		location: 'Monteroduni (IS)',
		url: 'https://www.eddielang.it/',
		faculty: ['Nicola Muresu', 'Luca Pisani']
	}
];
