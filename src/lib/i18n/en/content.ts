import type { LocaleBundle } from '$lib/types/i18n';
import { enUi } from './ui';

export const enBundle: LocaleBundle = {
	locale: 'en',
	ui: enUi,
	profile: {
		fullName: 'Emanuele Valente',
		shortName: 'EV',
		handle: 'melevalente',
		roles: ['Double Bassist', 'Bassist', 'Composer', 'Educator'],
		location: 'Genoa, Italy',
		timezone: 'Europe/Rome',
		domain: 'emanuele.valente.my',
		tagline: 'Jazz · Bluegrass · Classical',
		portraitSrc: './images/portrait/emanuele-gate.jpg',
		portraitAlt: 'Emanuele Valente playing double bass live',
		lastUpdated: '2026-12-26',
		cvPdfUrl: './cv/CV_Emanuele_Valente_2026_EN.pdf',
		quickLinks: [
			{ label: 'YT', url: 'https://www.youtube.com/@EmanueleValente' },
			{ label: 'IG', url: 'https://www.instagram.com/melevalente/' },
			{ label: 'GH', url: 'https://github.com/EmanueleValenteMusic' },
			{ label: 'FB', url: 'https://www.facebook.com/melevalente' }
		]
	},
	bio: {
		summary: [
			'Double bassist, electric bassist, and music educator based in Genoa, Italy. Trained at the Conservatories of Campobasso and Genoa (jazz double bass and jazz composition), he combines concert and orchestral work across jazz, bluegrass, classical music, and theatre with teaching in public schools and youth orchestra programs.'
		],
		extended: [
			'Originally from Monteroduni (IS), he began studying classical double bass before earning degrees in jazz double bass and jazz composition between the L. Perosi Conservatory in Campobasso and the N. Paganini Conservatory in Genoa. He deepened his jazz language through seminars and masterclasses with international masters including Barry Harris, Ari Roland, Pasquale and Luigi Grasso, Tom Kirkpatrick, Scott Hamilton, Dado Moroni, Riccardo Zegna, and Massimo Faraò.',
			'On the jazz, swing, and bluegrass scene, he collaborates regularly with historic Genoa clubs such as Count Basie Jazz Club and Louisiana Jazz Club, sharing the stage with musicians including Andrea Pozza, Jim Rotondi (Jim Rotondi Italian Quartet), Alessio Menconi, Gianluca Tagliazucchi, Sandro Gibellini, Mauro Negri, Anna Sini, and Mila Ogliastro. He plays bass ukulele with the quartet Uke Swing (1940s and 1950s Italian swing), double bass with The Truffle Valley Boys (over 280 European concerts, an extensive discography, and inclusion in the permanent exhibition of the Bluegrass Music Hall of Fame in Owensboro, Kentucky), and performs with the Susanna Massetti 4et (Romania Tour 2026) and the Tetracordo Ensemble (Isernia, Festival dei Due Mondi in Spoleto, Vilnius).',
			"In the classical, orchestral, and theatrical fields, he plays double bass with the Nuova Orchestra Genovese ETS, taking part in string orchestra and symphonic-chamber productions in Genoa and Liguria. Since 2015 he has performed with the Atlantic Jazz Band in the stage production La Leggenda del Pianista sull'Oceano starring Igor Chierici (Borgio Verezzi Theatre Festival, Cervo Chamber Music Festival, and a tour in Sicily), while also performing gypsy jazz and manouche repertoire with groups such as Les Garçons de Belleville and Madame Belleville. In the studio, he recorded double bass for singer-songwriter Pamela Guglielmetti's album Cammino controvento (2021).",
			'Alongside his performing career, he teaches music in public schools at IC Voltri 1 in Genoa (winner of the 2025 PNRR2 public competition and certified for teaching class A-30 at the N. Paganini Conservatory), following previous positions at Istituto Champagnat and the Teglia, San Teodoro, and Serra Riccò e Sant\'Olcese comprehensive schools. He also teaches electric bass (AdoBand rock ensemble) and double bass across all youth orchestras at Trillargento, pursues photography, and builds open-source web applications for music education.'
		],
		highlights: [
			{ label: 'Base', value: 'Genoa, Italy' },
			{ label: 'Instruments', value: 'Double Bass · Electric Bass' },
			{ label: 'School', value: 'IC Voltri 1' },
			{ label: 'Music', value: 'Jazz · Bluegrass · Classical · Theatre' }
		]
	},
	sections: [
		{ id: 'biografia', index: '01', label: 'Biography', shortLabel: 'biography' },
		{ id: 'formazione', index: '02', label: 'Education', shortLabel: 'education' },
		{ id: 'didattica', index: '03', label: 'Teaching', shortLabel: 'teaching' },
		{ id: 'progetti', index: '04', label: 'Music Projects', shortLabel: 'projects' },
		{ id: 'concerti', index: '05', label: 'Concerts', shortLabel: 'concerts' },
		{ id: 'software', index: '06', label: 'Software', shortLabel: 'software' },
		{ id: 'fotografia', index: '07', label: 'Photography', shortLabel: 'photography' },
		{ id: 'contatti', index: '08', label: 'Contacts', shortLabel: 'contacts' }
	],
	education: [
		{
			id: 'edu-pnrr2',
			period: '2025',
			title: 'PNRR2 Public Competition Winner',
			institution: 'Ministry of Education and Merit (Italy)',
			location: 'Genoa',
			url: 'https://www.mim.gov.it/',
			note: 'Teaching appointment at IC Voltri 1 (2025/26 and 2026/27 school years).'
		},
		{
			id: 'edu-a30-paganini',
			period: '2025',
			title: 'Teaching Qualification (Class A-30)',
			institution: 'Niccolò Paganini Conservatory of Music',
			location: 'Genoa',
			url: 'https://www.conspaganini.it/'
		},
		{
			id: 'edu-paganini-2',
			period: '2020',
			title: 'Master of Arts (Level II Diploma) in Jazz Composition',
			institution: 'Niccolò Paganini Conservatory',
			location: 'Genoa',
			url: 'https://www.conspaganini.it/',
			mentor: 'M° Paolo Silvestri'
		},
		{
			id: 'edu-paganini-1',
			period: '2018',
			title: 'Bachelor of Arts (Level I Diploma) in Jazz Double Bass',
			institution: 'Niccolò Paganini Conservatory',
			location: 'Genoa',
			url: 'https://www.conspaganini.it/',
			mentor: 'M° Pietro Leveratto'
		},
		{
			id: 'edu-perosi',
			period: '2010-2013',
			title: 'Classical Double Bass Studies',
			institution: 'Lorenzo Perosi Conservatory',
			location: 'Campobasso',
			url: 'https://www.conservatorioperosi.it/',
			mentor: 'M° Carlo Pelliccione'
		},
		{
			id: 'edu-maturita',
			period: '2009',
			title: 'Scientific High School Diploma',
			institution: 'Liceo Scientifico (ISIS Majorana-Fascitelli)',
			location: 'Isernia',
			url: 'https://www.isismajoranafascitelli.edu.it/'
		}
	],
	workshops: [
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
			note: 'Student in the 2015-2019 editions; since 2020 board member, collaborator in organizing the seminars, and workshop assistant.'
		},
		{
			id: 'ws-barry-harris',
			period: '2014, 2016-2021',
			name: 'Barry Harris Workshop',
			location: 'Rome (2014) · Bologna (2016-2019) · Online (2021)',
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
	],
	teachingRoles: [
		{
			id: 'teach-voltri1',
			category: 'public-school',
			period: '2025-2027',
			role: 'Music Teacher (A-30)',
			institution: 'IC Voltri 1',
			location: 'Genoa',
			url: 'https://icvoltri1.edu.it/',
			badge: 'PNRR2 2025',
			status: 'active',
			note: '2025/26 and 2026/27 school years following the 2025 PNRR2 public competition.'
		},
		{
			id: 'teach-santolcese',
			category: 'public-school',
			period: '2024-2025',
			role: 'Music Teacher',
			institution: "IC Serra Riccò e Sant'Olcese",
			location: 'Genoa',
			url: 'https://www.icserrariccosantolcese.edu.it/',
			status: 'past'
		},
		{
			id: 'teach-santeodoro',
			category: 'public-school',
			period: '2023-2024',
			role: 'Music Teacher',
			institution: 'IC San Teodoro',
			location: 'Genoa',
			url: 'https://icsanteodoro.edu.it/',
			status: 'past'
		},
		{
			id: 'teach-teglia',
			category: 'public-school',
			period: '2022-2023',
			role: 'Music Teacher',
			institution: 'IC Teglia',
			location: 'Genoa',
			url: 'https://www.icteglia.edu.it/',
			status: 'past'
		},
		{
			id: 'teach-champagnat',
			category: 'public-school',
			period: '2021-2024',
			role: 'Music Teacher',
			institution: 'Istituto Champagnat',
			location: 'Genoa',
			url: 'https://www.champagnat.it/',
			status: 'past'
		},
		{
			id: 'teach-marassi',
			category: 'public-school',
			period: 'May 2021',
			role: '"Il Jazz va a Scuola" Educational Project',
			institution: 'IC Marassi',
			location: 'Genoa',
			url: 'https://www.icmarassi.edu.it/',
			status: 'past',
			note: 'In collaboration with Count Basie Jazz Club and the Il Jazz va a Scuola association.'
		},
		{
			id: 'teach-trillargento',
			category: 'music-school',
			period: '2025-present',
			role: 'Electric Bass & Double Bass Teacher',
			institution: 'Trillargento',
			location: 'Genoa',
			url: 'https://www.trillargento.org/',
			badge: 'Active',
			status: 'active',
			subjects: ['Electric Bass: AdoBand project (rock band)', 'Double Bass: all orchestras']
		},
		{
			id: 'teach-iji',
			category: 'music-school',
			period: '2021-2024',
			role: 'Electric Bass & Double Bass Teacher',
			institution: 'Italian Jazz Institute - Centro Jazz Genova',
			location: 'Genoa',
			url: 'https://www.facebook.com/centrojazzgenova/?locale=it_IT',
			status: 'past'
		},
		{
			id: 'teach-guitarlab',
			category: 'music-school',
			period: '2020-2024',
			role: 'Electric Bass & Double Bass Teacher',
			institution: 'GuitarLab',
			location: 'Genoa',
			url: 'https://guitarlabgenova.com/',
			status: 'past'
		},
		{
			id: 'teach-musico',
			category: 'music-school',
			period: '2016-2017',
			role: 'Electric Bass, Double Bass & Ensemble Teacher',
			institution: 'Scuola di Musica Musicò',
			location: 'Genoa',
			url: 'https://www.coorde.it/',
			status: 'past'
		},
		{
			id: 'teach-newborgoclub',
			category: 'music-school',
			period: '2015-2017',
			role: 'Electric Bass, Double Bass & Ensemble Teacher',
			institution: 'Associazione New Borgo Club',
			location: 'Genoa',
			url: 'https://www.countbasie.it/',
			status: 'past'
		},
		{
			id: 'teach-coastline',
			category: 'music-school',
			period: 'May 2015',
			role: 'Double Bass Instructor',
			institution: 'Coastline Bluegrass Music Event',
			location: 'Wales (UK)',
			url: 'https://www.trufflevalleyboys.com/',
			status: 'past'
		},
		{
			id: 'teach-scarlatti',
			category: 'music-school',
			period: '2010-2012',
			role: 'Permanent Music Teacher',
			institution: 'Associazione A. Scarlatti',
			location: 'Monteroduni (IS)',
			url: 'https://monteroduniallopera.it/',
			status: 'past',
			subjects: ['Electric Bass', 'Music Theory', 'Ear Training & Solfege for children']
		},
		{
			id: 'teach-private',
			category: 'private',
			period: '2010-present',
			role: 'Private instruction',
			institution: 'Individual lessons in person and online',
			location: 'Genoa / Online',
			url: '#contatti',
			status: 'active',
			subjects: ['Electric bass', 'Double bass', 'Theory and harmony'],
			note: 'Including entrance exam preparation for Music High Schools and Conservatories.'
		}
	],
	projects: [
		{
			id: 'proj-tvb',
			indexLabel: '01',
			title: 'The Truffle Valley Boys',
			period: '2014-present',
			category: 'bluegrass',
			role: 'Double bass',
			shortDescription:
				'1950s traditional bluegrass performed around a single condenser microphone with period instruments, touring festivals across Europe.',
			fullDescription: [
				'Founded in 2014 by Matt Ringressi and Ruben Minuto, The Truffle Valley Boys are among the leading exponents of traditional bluegrass in Europe. Every show recreates the authentic sound of the 1940s and 1950s gathered around a single condenser microphone.',
				'The band has performed over 280 concerts across Europe (Italy, UK, Ireland, Sweden, Denmark, Norway, Germany, Netherlands, Belgium, France, Spain, Switzerland, and Slovenia) and is featured in the permanent exhibition of the Bluegrass Music Hall of Fame and Museum in Owensboro, Kentucky.'
			],
			image: {
				src: './images/projects/truffle-valley-boys.jpg',
				alt: 'Emanuele Valente on double bass with The Truffle Valley Boys',
				caption: 'Official archive: The Truffle Valley Boys',
				isExternal: false
			},
			discography: [
				{
					year: 2026,
					title: 'Come Back To The Valley',
					format: 'LP',
					label: 'Flipsville Records (SE)'
				},
				{
					year: 2025,
					title: '10 Years Of Blue Grass!',
					format: 'CD',
					label: 'Tenbrooks Records'
				},
				{
					year: 2024,
					title: 'White Oak WO 107',
					format: '78 RPM',
					label: 'Single'
				},
				{
					year: 2023,
					title: 'Sing And Play Authentic Blue Grass',
					format: '10" LP',
					label: 'Tenbrooks Records'
				},
				{
					year: 2022,
					title: 'Looking For An Old Fashioned Church',
					format: 'LP',
					label: 'Tenbrooks Records'
				},
				{
					year: 2019,
					title: 'Tenbrooks TR-101',
					format: 'EP',
					label: 'Tenbrooks Records'
				},
				{
					year: 2019,
					title: "Pickin' Truffles",
					format: 'CD'
				},
				{
					year: 2016,
					title: 'I Like The Old Time Way',
					format: 'CD'
				},
				{
					year: 2015,
					title: 'One Thing To Tell',
					format: 'CD'
				}
			],
			youtubeVideos: [
				{
					id: '4JeEMJQaRyo',
					title: 'Truffle Valley Boys - I Hear A Choo Choo Coming',
					date: '2022-04-01',
					year: 2022,
					duration: '1:43',
					category: 'live'
				}
			],
			links: [
				{ label: 'trufflevalleyboys.com', url: 'https://www.trufflevalleyboys.com/' },
				{ label: 'Show archive', url: 'https://www.trufflevalleyboys.com/shows.html' }
			]
		},
		{
			id: 'proj-pianista',
			indexLabel: '02',
			title: "La Leggenda del Pianista sull'Oceano",
			period: '2015-present',
			category: 'theatre',
			role: 'Double bass (Atlantic Jazz Band)',
			shortDescription:
				'Theatrical adaptation of Novecento by Alessandro Baricco, starring Igor Chierici and directed by Luca Cicolella.',
			fullDescription: [
				'A live music-theatre production in which the Atlantic Jazz Band underscores Igor Chierici’s storytelling, evoking the atmosphere of the ocean liner Virginian.',
				'In November 2017 the production toured Sicily (Teatro Mobile and Teatro ABC in Catania, Teatro Garibaldi in Giarre, Teatro Odeon in Canicattì) and appeared at Teatro Sociale in Camogli in December 2017. In 2019 it was staged at the VI Fiume Festival in San Donà di Piave, the 53rd Borgio Verezzi Theatre Festival (July 14), Acqui in Palcoscenico, the 56th Cervo International Chamber Music Festival (August 2), and Teatro Garbatella in Rome. Subsequent dates include Cairo Montenotte (2021), Santa Margherita Ligure (2022), Palazzo Tursi in Genoa (2023), Arezzo (2024), Verdi Teatro, Santa Maria Maggiore, the 10th Sea Stories Festival and Teatro Sociale in Camogli (2025), as well as Portofino Days in Rapallo (2026).'
			],
			lineup: [
				'Igor Chierici: narrator',
				'Marco Vecchio: piano',
				'Mario Martini: trumpet',
				'Lauretta Galeno: vocals',
				'Gianluca Fiorentino: guitar',
				'Emanuele Valente: double bass'
			],
			image: {
				src: './images/projects/pianista-oceano.jpg',
				alt: "La Leggenda del Pianista sull'Oceano",
				caption: "La Leggenda del Pianista sull'Oceano",
				isExternal: false
			},
			links: [
				{ label: 'Borgio Verezzi Festival', url: 'https://www.festivalverezzi.it/' },
				{ label: 'Cervo Festival', url: 'https://cervofestival.com/' }
			]
		},
		{
			id: 'proj-mila-primocanale',
			indexLabel: '03',
			title: 'Mila Ogliastro & The Trio (Primocanale)',
			period: '2020',
			category: 'jazz',
			role: 'Double bass',
			shortDescription:
				'Television session featuring seven swing tunes and jazz standards recorded for Viaggio in Liguria on Primocanale.',
			fullDescription: [
				'Full TV recording broadcast by Primocanale in December 2020 featuring Mila Ogliastro and the rhythm trio. All seven tracks are playable on YouTube directly from this page.'
			],
			image: {
				src: './images/projects/mila-primocanale.jpg',
				alt: 'Still from the Primocanale TV session with Mila Ogliastro & The Trio',
				caption: 'Viaggio in Liguria, Primocanale (2020)',
				isExternal: false
			},
			youtubeVideos: [
				{
					id: '6nW9mZ1CvEE',
					title: 'Blues For Herb',
					artist: 'Mila Ogliastro & The Trio',
					date: '2020-12-17',
					year: 2020,
					duration: '3:44',
					category: 'live'
				},
				{
					id: 'CRnJssBZqHk',
					title: 'Let It Snow',
					artist: 'Mila Ogliastro & The Trio',
					date: '2020-12-17',
					year: 2020,
					duration: '2:31',
					category: 'live'
				},
				{
					id: 'vSvC5f2Jh10',
					title: 'Lover Come Back To Me',
					artist: 'Mila Ogliastro & The Trio',
					date: '2020-12-17',
					year: 2020,
					duration: '4:00',
					category: 'live'
				},
				{
					id: 'yMtdgwgfjGw',
					title: 'Teach Me Tonight',
					artist: 'Mila Ogliastro & The Trio',
					date: '2020-12-17',
					year: 2020,
					duration: '3:05',
					category: 'live'
				},
				{
					id: 'LMkXHB27juk',
					title: 'Thou Swell',
					artist: 'Mila Ogliastro & The Trio',
					date: '2020-12-17',
					year: 2020,
					duration: '3:48',
					category: 'live'
				},
				{
					id: 'AdTuIFcT-8A',
					title: 'Tricotism',
					artist: 'Mila Ogliastro & The Trio',
					date: '2020-12-17',
					year: 2020,
					duration: '4:14',
					category: 'live'
				},
				{
					id: '47_kEA6LFrU',
					title: "I've Got You Under My Skin",
					artist: 'Mila Ogliastro & The Trio',
					date: '2020-12-17',
					year: 2020,
					duration: '8:41',
					category: 'live'
				}
			]
		},
		{
			id: 'proj-count-basie',
			indexLabel: '04',
			title: 'Count Basie Jazz Club (Genoa)',
			period: '2014-present',
			category: 'club',
			role: 'Double bassist & educational collaborator',
			shortDescription:
				'Ongoing artistic and educational collaboration with Genoa’s historic jazz club.',
			fullDescription: [
				'A regular presence since 2014 across concert seasons, HAPPY JAZZ + jam sessions (including the Resident Band and Luca Terzolo Trio), and International Jazz Day. He has shared the stage with musicians including Andrea Pozza, Jim Rotondi, Sandro Gibellini, Mauro Negri, Tom Kirkpatrick, Alessio Menconi, and Gianluca Tagliazucchi.',
				"He has also taken part in special club events such as the Count Basie Jazz Band opening for Paolo Fresu and Daniele Di Bonaventura at Giardini Luzzati (2019), season openings, and the 'Il Jazz va a Scuola' educational project at IC Marassi in Genoa (May 2021)."
			],
			image: {
				src: './images/projects/count-basie.jpg',
				alt: 'Count Basie Jazz Club, Genoa',
				caption: 'Count Basie Jazz Club, Genoa',
				isExternal: false
			},
			links: [
				{ label: 'countbasie.it', url: 'https://www.countbasie.it/' },
				{
					label: 'Artist profile',
					url: 'https://www.countbasie.it/artista/668/emanuele-valente.html'
				}
			]
		},
		{
			id: 'proj-louisiana',
			indexLabel: '05',
			title: 'Louisiana Jazz Club & Dabstep Jazz Band',
			period: '2019-present',
			category: 'club',
			role: 'Double bass',
			shortDescription:
				'Live activity at Genoa’s historic jazz club and resident band with the Dabstep Jazz Band.',
			fullDescription: [
				'In 2019 he performed at the Louisiana Jazz Club with Fausto Ferraiuolo and served as resident band during the Jam Sessions with the Dabstep Jazz Band.',
				'The collaboration continued in the following years with concerts and series dedicated to swing and classic jazz alongside Uke Swing and musicians such as Gianluca Tagliazucchi and Anna Sini.'
			],
			youtubeVideos: [
				{
					id: 'c4zRfRnsmMU',
					title: 'Andrea Pozza & Mila Ogliastro 4et',
					date: '2023-02-28',
					year: 2023,
					duration: '9:09',
					category: 'live'
				}
			],
			links: [{ label: 'louisianajazzclub.it', url: 'https://www.louisianajazzclub.it/' }]
		},
		{
			id: 'proj-tetracordo',
			indexLabel: '06',
			title: 'Il Tetracordo Jazz Festival & Ensemble',
			period: '2015-present',
			category: 'festival',
			role: 'Double bass · Board member & workshop organization (since 2020)',
			shortDescription:
				"Festival, international workshops, and ensemble between Sant'Agapito and Isernia, also hosted in Spoleto and Vilnius. Board member since 2020.",
			fullDescription: [
				"Has taken part in every edition of Il Tetracordo between Sant'Agapito and Isernia from 2015 to 2026: as a student in the international workshops through 2019 (with faculty including Ari Roland, Chris Byars, Tom Kirkpatrick, John Mosca, Pasquale and Luigi Grasso, Yaala Ballin, Antonio Ciacca, and Joe Farnsworth), and since 2020 as a board member, collaborator in organizing the seminars, and workshop assistant.",
				'With the Tetracordo Ensemble he has performed across the Molise festival editions (Piazza Celestino V, Palazzo Laurelli, Palazzo Petrecca, Cloister of Palazzo San Francesco, National Museum of Santa Maria delle Monache, Auditorium 10 Settembre 1943), at the Festival dei Due Mondi in Spoleto (Casa Menotti, 2017 and 2018), and at Jazz Cellar 11 in Vilnius (Lithuania, 2019).',
				'Within the association he also took part in the Cross Connection recording project in Paris in 2016 alongside Simone Pace, Giordano Carnevale, and Giorgio Griffa, the We Remember Chet Baker tribute concert in Isernia (December 2021), and the La Forma della Memoria improvisation concert (December 2026).'
			],
			image: {
				src: './images/projects/tetracordo.jpg',
				alt: 'Il Tetracordo Jazz Festival, Isernia',
				caption: 'Il Tetracordo Jazz Festival',
				isExternal: false
			},
			links: [
				{ label: 'tetracordojazz.org', url: 'https://www.tetracordojazz.org/home' },
				{ label: 'Festival dei Due Mondi', url: 'https://www.festivaldispoleto.com/' },
				{ label: 'Jazz Cellar 11', url: 'https://www.vilniusjazzclub.lt/' }
			]
		},
		{
			id: 'proj-massetti',
			indexLabel: '07',
			title: 'Susanna Massetti 4et / 5et',
			period: '2023-present',
			category: 'jazz',
			role: 'Double bass',
			shortDescription:
				'Vocal jazz projects between Italy and Romania, culminating in the October 2026 Romania Tour.',
			fullDescription: [
				'A steady collaboration exploring the Great American Songbook and film scores rearranged in a jazz setting (Movies and Beyond feat. Riccardo Zegna, A Night of Timeless Jazz feat. Andrea Pozza).',
				'In October 2026 the quartet (Susanna Massetti vocals, Simone Cosso guitar, Emanuele Valente double bass, Giorgio Griffa drums) toured Romania with support from the Italian Cultural Institute in Bucharest: Emil Bizga Jazz Club, Jazzbook, and the Johnny Răducanu International Jazz Festival in Brăila.'
			],
			image: {
				src: './images/projects/susanna-massetti-romania-2026.jpg',
				alt: 'Poster for Susanna Massetti 4et Romania Tour October 2026',
				caption: 'Official poster: Romania Tour, October 2026',
				isExternal: false
			},
			lineup: [
				'Susanna Massetti: vocals',
				'Simone Cosso: guitar',
				'Emanuele Valente: double bass',
				'Giorgio Griffa: drums'
			],
			links: [
				{ label: 'Jazzbook Bucharest', url: 'https://jazzbook.ro/' },
				{ label: 'Johnny Răducanu Festival', url: 'http://johnnyraducanu.ro/' }
			]
		},
		{
			id: 'proj-uke-swing',
			indexLabel: '08',
			title: 'Uke Swing',
			period: 'Since 2012',
			category: 'jazz',
			role: 'Bass ukulele',
			shortDescription:
				'Genoa quartet dedicated to 1940s and 1950s Italian swing and vintage party music across jazz clubs, festivals, and events.',
			fullDescription: [
				'Founded in Genoa in 2012, Uke Swing performs classics from 1940s and 1950s Italian and international swing (Fred Buscaglione, Renato Carosone, Natalino Otto, Trio Lescano, Alberto Rabagliati, Nicola Arigliano), alongside contemporary tunes reimagined in a retro key.',
				'Built around the acoustic blend of ukulele, saxophone, flute, bass ukulele, and drums, the group brings its lively sound to historic Genoese clubs (Louisiana Jazz Club, Count Basie Jazz Club) as well as festivals, parties, and private events across Liguria and Northern Italy.'
			],
			image: {
				src: './images/projects/uke-swing.jpg',
				alt: 'Uke Swing live poster at Louisiana Jazz Club in Genoa',
				caption: 'Uke Swing, Louisiana Jazz Club (Genoa)',
				isExternal: false
			},
			lineup: [
				'Renè Rassi: vocals, ukulele',
				'Gian Marco Pietrasanta: saxophone, flute',
				'Emanuele Valente: bass ukulele',
				'Saverio Malaspina: drums'
			],
			links: [
				{
					label: 'Facebook',
					url: 'https://www.facebook.com/p/Uke-Swing-100063714871631/?locale=it_IT'
				},
				{ label: 'Instagram', url: 'https://www.instagram.com/uke_swing/' },
				{
					label: 'Matrimonio.com',
					url: 'https://www.matrimonio.com/musica-matrimonio/uke-swing--e111740'
				}
			]
		},
		{
			id: 'proj-nog',
			indexLabel: '09',
			title: 'Nuova Orchestra Genovese ETS',
			period: '2022-present',
			category: 'ensemble',
			role: 'Double bass (String Orchestra & productions)',
			shortDescription:
				'Genoa orchestral association active across classical repertoire, orchestral popular music, and symphonic productions in Liguria.',
			fullDescription: [
				'Founded in 2022, Nuova Orchestra Genovese brings together local musicians and students of the Niccolò Paganini Conservatory across multiple ensembles (string orchestra, guitar orchestra, wind quintet, and big band).',
				'Emanuele Valente plays double bass in the string orchestra (conducted by M° Francesco Raspaolo) and in major annual productions: Dialoghi in orchestra (2022), Pink Floyd Night (2023, 2026), Pictures at an Exhibition (2024), and Popular Music in Orchestra at Palazzo Ducale (2025).'
			],
			image: {
				src: './images/projects/nuova-orchestra-genovese.jpg',
				alt: 'Nuova Orchestra Genovese ETS performing live',
				caption: 'Nuova Orchestra Genovese ETS',
				isExternal: false
			},
			links: [
				{ label: 'nuovaorchestragenovese.com', url: 'https://www.nuovaorchestragenovese.com/' },
				{
					label: 'Concert archive',
					url: 'https://www.nuovaorchestragenovese.com/concerti-e-spettacoli'
				}
			]
		},
		{
			id: 'proj-leader-trios',
			indexLabel: '10',
			title: 'Bandleader Projects & Manouche',
			period: '2016-present',
			category: 'jazz',
			role: 'Double bass / Leader',
			shortDescription:
				'Emanuele Valente Trio / 4et, tribute to Oscar Pettiford, Les Garçons de Belleville, and Madame Belleville.',
			fullDescription: [
				'Leading his own trios and quartets, he has performed at the Count Basie Jazz Club (including the March 2023 tribute to Oscar Pettiford) and at the Revolution Culture series in Acqui Terme.',
				'In gypsy jazz and manouche, he has collaborated with Les Garçons de Belleville (Eddie Lang Jazz Festival 2017) and the Madame Belleville quartet.'
			],
			image: {
				src: './images/projects/emanuele-leader-live.jpg',
				alt: 'Emanuele Valente playing double bass live',
				caption: 'Live @ La Claque, Genoa',
				isExternal: false
			},
			youtubeIds: ['fNRTA2R1sXU']
		}
	],
	softwareProjects: [
		{
			id: 'sw-variazioni',
			name: 'variazioni',
			year: 2026,
			summary:
				'Educational web app for building musical variations with drag-and-drop cards, featuring VexFlow notation rendering, audio playback, and printable PDF worksheets.',
			stack: ['Svelte 5', 'VexFlow', 'Vite'],
			repoUrl: 'https://github.com/EmanueleValenteMusic/variazioni',
			demoUrl: 'https://emanuelevalentemusic.github.io/variazioni/',
			status: 'active',
			screenshot: {
				src: './images/software/variazioni.jpg',
				alt: 'Screenshot of the Variazioni web application'
			}
		},
		{
			id: 'sw-componiamo',
			name: 'componiamo',
			year: 2026,
			summary:
				'Block-based educational sequencer for experimenting with chord progressions and melodies in the browser, featuring a chord palette, loops, BPM control, and metronome.',
			stack: ['Svelte 5', 'Web Audio API', 'Vite'],
			repoUrl: 'https://github.com/EmanueleValenteMusic/componiamo',
			demoUrl: 'https://emanuelevalentemusic.github.io/componiamo/',
			status: 'active',
			screenshot: {
				src: './images/software/componiamo.jpg',
				alt: 'Screenshot of the Componiamo web application'
			}
		},
		{
			id: 'sw-alleniamolorecchio',
			name: 'alleniamolorecchio',
			year: 2026,
			summary:
				'Single-file ear-training app focused on harmonic progressions and aural recognition (custom fork of quiz-progressioni).',
			stack: ['TypeScript', 'Web Audio API', 'esbuild'],
			repoUrl: 'https://github.com/EmanueleValenteMusic/alleniamolorecchio',
			demoUrl: 'https://emanuelevalentemusic.github.io/alleniamolorecchio/',
			status: 'fork',
			screenshot: {
				src: './images/software/alleniamolorecchio.jpg',
				alt: 'Screenshot of the Alleniamo l’orecchio web application'
			}
		}
	],
	contactLinks: [
		{
			id: 'cl-cv',
			label: 'Curriculum Vitae (PDF)',
			value: 'CV_Emanuele_Valente_2026_EN.pdf',
			href: './cv/CV_Emanuele_Valente_2026_EN.pdf',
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
	],
	sectionPhotos: {
		contatti: {
			id: 'live-08',
			thumbSrc: './images/live/thumbs/live-08.jpg',
			src: './images/live/full/live-08.jpg',
			alt: 'Live profile with double bass',
			width: 1280,
			height: 854
		},
		biografia: {
			id: 'live-18',
			thumbSrc: './images/live/thumbs/live-18.jpg',
			src: './images/live/full/live-18.jpg',
			alt: 'Emanuele Valente playing double bass',
			width: 1280,
			height: 854
		},
		didattica: {
			id: 'live-20',
			thumbSrc: './images/live/thumbs/live-20.jpg',
			src: './images/live/full/live-20.jpg',
			alt: 'Emanuele Valente on stage with double bass',
			width: 1280,
			height: 854
		},
		formazione: {
			id: 'live-23',
			thumbSrc: './images/live/thumbs/live-23.jpg',
			src: './images/live/full/live-23.jpg',
			alt: 'Emanuele Valente reading music during a concert',
			width: 1280,
			height: 854
		},
		progetti: {
			id: 'live-25',
			thumbSrc: './images/live/thumbs/live-25.jpg',
			src: './images/live/full/live-25.jpg',
			alt: 'Emanuele Valente performing live on double bass in a quartet',
			width: 1280,
			height: 720
		}
	}
};
