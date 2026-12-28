import type { MusicProject } from '$lib/types/content';

export const projects: MusicProject[] = [
	{
		id: 'proj-tvb',
		indexLabel: '01',
		title: 'The Truffle Valley Boys',
		period: '2014-oggi',
		category: 'bluegrass',
		role: 'Contrabbasso',
		shortDescription:
			"Bluegrass tradizionale anni '50 eseguito attorno a un singolo microfono con strumentazione d'epoca, attivo in festival e tour europei.",
		fullDescription: [
			"Fondati nel 2014 da Matt Ringressi e Ruben Minuto, i Truffle Valley Boys sono tra le realtà più riconosciute della scena bluegrass tradizionale europea. Ogni concerto ricrea il suono autentico degli anni '40 e '50 attorno a un unico microfono a condensatore.",
			"La band vanta oltre 280 concerti in tutta Europa (Italia, UK, Irlanda, Svezia, Danimarca, Norvegia, Germania, Olanda, Belgio, Francia, Spagna, Svizzera, Slovenia) ed è inserita nella mostra permanente del Bluegrass Music Hall of Fame and Museum di Owensboro (Kentucky)."
		],
		image: {
			src: './images/projects/truffle-valley-boys.jpg',
			alt: 'Emanuele Valente al contrabbasso con The Truffle Valley Boys',
			caption: 'Archivio ufficiale: The Truffle Valley Boys',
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
			{ label: 'Archivio date', url: 'https://www.trufflevalleyboys.com/shows.html' }
		]
	},
	{
		id: 'proj-pianista',
		indexLabel: '02',
		title: "La Leggenda del Pianista sull'Oceano",
		period: '2015-oggi',
		category: 'theatre',
		role: 'Contrabbasso (Atlantic Jazz Band)',
		shortDescription:
			'Spettacolo teatrale tratto da Novecento di Alessandro Baricco, con Igor Chierici e regia di Luca Cicolella.',
		fullDescription: [
			"Allestimento teatrale-musicale dal vivo in cui l'Atlantic Jazz Band accompagna la narrazione di Igor Chierici evocando le atmosfere del transatlantico Virginian.",
			"Nel novembre 2017 va in scena in Sicilia (Teatro Mobile e Teatro ABC di Catania, Teatro Garibaldi di Giarre, Teatro Odeon di Canicattì) e nel dicembre 2017 al Teatro Sociale di Camogli. Nel 2019 partecipa al VI Fiume Festival di San Donà di Piave, al 53° Festival Teatrale di Borgio Verezzi (14 luglio), ad Acqui in Palcoscenico, al 56° Festival Internazionale di Musica da Camera di Cervo (2 agosto) e al Teatro Garbatella di Roma. Seguono repliche a Cairo Montenotte (2021), Santa Margherita Ligure (2022), Palazzo Tursi a Genova (2023), Arezzo (2024), Verdi Teatro, Santa Maria Maggiore, 10° Sea Stories Festival e Teatro Sociale di Camogli (2025), oltre all'appuntamento ai Portofino Days a Rapallo (2026)."
		],
		lineup: [
			'Igor Chierici: voce recitante',
			'Marco Vecchio: pianoforte',
			'Mario Martini: tromba',
			'Lauretta Galeno: voce',
			'Gianluca Fiorentino: chitarra',
			'Emanuele Valente: contrabbasso'
		],
		image: {
			src: './images/projects/pianista-oceano.jpg',
			alt: "La Leggenda del Pianista sull'Oceano",
			caption: "La Leggenda del Pianista sull'Oceano",
			isExternal: false
		},
		links: [
			{ label: 'Festival Borgio Verezzi', url: 'https://www.festivalverezzi.it/' },
			{ label: 'Cervo Festival', url: 'https://cervofestival.com/' }
		]
	},
	{
		id: 'proj-mila-primocanale',
		indexLabel: '03',
		title: 'Mila Ogliastro & The Trio (Primocanale)',
		period: '2020',
		category: 'jazz',
		role: 'Contrabbasso',
		shortDescription:
			'Sessione televisiva di sette brani swing e standard jazz per la trasmissione Viaggio in Liguria su Primocanale.',
		fullDescription: [
			'Registrazione televisiva integrale trasmessa da Primocanale nel dicembre 2020 con Mila Ogliastro e il trio ritmico. Tutti e sette i brani sono riproducibili su YouTube direttamente da questa pagina.'
		],
		image: {
			src: './images/projects/mila-primocanale.jpg',
			alt: 'Frame dalla sessione televisiva Primocanale di Mila Ogliastro & The Trio',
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
		title: 'Count Basie Jazz Club (Genova)',
		period: '2014-oggi',
		category: 'club',
		role: 'Contrabbassista & collaboratore didattico',
		shortDescription:
			'Collaborazione continuativa artistica e didattica con lo storico jazz club genovese.',
		fullDescription: [
			"Presenza regolare dal 2014 nelle stagioni concertistiche, nelle serate HAPPY JAZZ + jam session (anche nella Resident Band e con il Luca Terzolo Trio) e nell'International Jazz Day. Ha diviso il palco con musicisti quali Andrea Pozza, Jim Rotondi, Sandro Gibellini, Mauro Negri, Tom Kirkpatrick, Alessio Menconi e Gianluca Tagliazucchi.",
			"Ha preso parte a eventi speciali del club come la Count Basie Jazz Band in apertura a Paolo Fresu e Daniele Di Bonaventura ai Giardini Luzzati (2019), le aperture di stagione e il progetto educativo 'Il Jazz va a Scuola' presso l'IC Marassi di Genova (maggio 2021)."
		],
		image: {
			src: './images/projects/count-basie.jpg',
			alt: 'Count Basie Jazz Club, Genova',
			caption: 'Count Basie Jazz Club, Genova',
			isExternal: false
		},
		links: [
			{ label: 'countbasie.it', url: 'https://www.countbasie.it/' },
			{
				label: 'Scheda artista',
				url: 'https://www.countbasie.it/artista/668/emanuele-valente.html'
			}
		]
	},
	{
		id: 'proj-louisiana',
		indexLabel: '05',
		title: 'Louisiana Jazz Club & Dabstep Jazz Band',
		period: '2019-oggi',
		category: 'club',
		role: 'Contrabbasso',
		shortDescription:
			'Attività live nello storico jazz club di Genova e resident band con la Dabstep Jazz Band.',
		fullDescription: [
			'Nel 2019 suona al Louisiana Jazz Club con Fausto Ferraiuolo ed è resident band durante le Jam Session con la Dabstep Jazz Band.',
			'La collaborazione prosegue negli anni successivi con serate e rassegne dedicate allo swing e al jazz classico, sul palco con il gruppo Uke Swing e musicisti quali Gianluca Tagliazucchi e Anna Sini.'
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
		period: '2015-oggi',
		category: 'festival',
		role: 'Contrabbasso · Direttivo e organizzazione seminari (dal 2020)',
		shortDescription:
			"Festival, seminari internazionali ed ensemble tra Sant'Agapito e Isernia, ospitato anche a Spoleto e Vilnius. Nel direttivo dal 2020.",
		fullDescription: [
			"Partecipa a tutte le edizioni del Tetracordo tra Sant'Agapito e Isernia dal 2015 al 2026: come studente nei workshop internazionali fino al 2019 (con docenti quali Ari Roland, Chris Byars, Tom Kirkpatrick, John Mosca, Pasquale e Luigi Grasso, Yaala Ballin, Antonio Ciacca e Joe Farnsworth), e dal 2020 nel direttivo come collaboratore nella realizzazione dei seminari e assistente durante i workshop.",
			'Con il Tetracordo Ensemble ha suonato nelle edizioni molisane del festival (Piazza Celestino V, Palazzo Laurelli, Palazzo Petrecca, Chiostro di Palazzo San Francesco, Museo Nazionale di Santa Maria delle Monache, Auditorium 10 Settembre 1943), al Festival dei Due Mondi di Spoleto (Casa Menotti, 2017 e 2018) e al club Jazz Cellar 11 di Vilnius (Lituania, 2019).',
			"Nell'ambito dell'associazione ha inoltre preso parte al progetto discografico Cross Connection registrato a Parigi nel 2016 con Simone Pace, Giordano Carnevale e Giorgio Griffa, al concerto tributo We Remember Chet Baker (dicembre 2021) e al concerto di improvvisazioni La Forma della Memoria (dicembre 2026)."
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
		period: '2023-oggi',
		category: 'jazz',
		role: 'Contrabbasso',
		shortDescription:
			"Progetti vocal jazz tra Italia e Romania, culminati nel Romania Tour dell'ottobre 2026.",
		fullDescription: [
			'Collaborazione stabile dedicata al grande songbook americano e alle colonne sonore riarrangiate in chiave jazz (Movies and Beyond feat. Riccardo Zegna, A Night of Timeless Jazz feat. Andrea Pozza).',
			"Nell'ottobre 2026 il quartetto (Susanna Massetti voce, Simone Cosso chitarra, Emanuele Valente contrabbasso, Giorgio Griffa batteria) si è esibito in Romania con il supporto dell'Istituto Italiano di Cultura di Bucarest: Emil Bizga Jazz Club, Jazzbook e Johnny Răducanu International Jazz Festival di Brăila."
		],
		image: {
			src: './images/projects/susanna-massetti-romania-2026.jpg',
			alt: 'Locandina Susanna Massetti 4et Romania Tour October 2026',
			caption: 'Locandina ufficiale: Romania Tour, ottobre 2026',
			isExternal: false
		},
		lineup: [
			'Susanna Massetti: voce',
			'Simone Cosso: chitarra',
			'Emanuele Valente: contrabbasso',
			'Giorgio Griffa: batteria'
		],
		links: [
			{ label: 'Jazzbook Bucharest', url: 'https://jazzbook.ro/' },
			{ label: 'Festival Johnny Răducanu', url: 'http://johnnyraducanu.ro/' }
		]
	},
	{
		id: 'proj-uke-swing',
		indexLabel: '08',
		title: 'Uke Swing',
		period: 'Dal 2012',
		category: 'jazz',
		role: 'Ukulele basso',
		shortDescription:
			"Quartetto genovese dedicato allo swing italiano anni '40 e '50 e alla party music d'epoca, tra jazz club, rassegne ed eventi.",
		fullDescription: [
			"Nato a Genova nel 2012, Uke Swing ripropone i grandi classici dello swing italiano e internazionale degli anni '40 e '50 (Fred Buscaglione, Renato Carosone, Natalino Otto, Trio Lescano, Alberto Rabagliati, Nicola Arigliano), affiancati da brani contemporanei riletti in chiave rétro.",
			'La timbrica acustica costruita attorno a ukulele, sax, flauto, ukulele basso e batteria accompagna sia le serate nei club genovesi (Louisiana Jazz Club, Count Basie Jazz Club) sia festival, feste ed eventi privati in Liguria e nel Nord Italia.'
		],
		image: {
			src: './images/projects/uke-swing.jpg',
			alt: 'Locandina Uke Swing live al Louisiana Jazz Club di Genova',
			caption: 'Uke Swing, Louisiana Jazz Club (Genova)',
			isExternal: false
		},
		lineup: [
			'Renè Rassi: voce, ukulele',
			'Gian Marco Pietrasanta: sax, flauto',
			'Emanuele Valente: ukulele basso',
			'Saverio Malaspina: batteria'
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
		period: '2022-oggi',
		category: 'ensemble',
		role: "Contrabbasso (Orchestra d'archi & produzioni)",
		shortDescription:
			'Associazione orchestrale genovese attiva tra repertorio classico, popular music in orchestra e produzioni sinfoniche a Genova e in Liguria.',
		fullDescription: [
			"Nata nel 2022, la Nuova Orchestra Genovese riunisce musicisti del territorio e studenti del Conservatorio Niccolò Paganini in diverse formazioni (orchestra d'archi, orchestra di chitarre, quintetto di fiati e big band).",
			"Emanuele Valente suona il contrabbasso nell'orchestra d'archi (diretta dal M° Francesco Raspaolo) e nelle grandi produzioni annuali: Dialoghi in orchestra (2022), Pink Floyd Night (2023, 2026), Quadri di un'esposizione (2024) e Popular Music in Orchestra a Palazzo Ducale (2025)."
		],
		image: {
			src: './images/projects/nuova-orchestra-genovese.jpg',
			alt: 'Nuova Orchestra Genovese ETS in concerto',
			caption: 'Nuova Orchestra Genovese ETS',
			isExternal: false
		},
		links: [
			{ label: 'nuovaorchestragenovese.com', url: 'https://www.nuovaorchestragenovese.com/' },
			{
				label: 'Archivio concerti',
				url: 'https://www.nuovaorchestragenovese.com/concerti-e-spettacoli'
			}
		]
	},
	{
		id: 'proj-leader-trios',
		indexLabel: '10',
		title: 'Formazioni a proprio nome & Manouche',
		period: '2016-oggi',
		category: 'jazz',
		role: 'Contrabbasso / Leader',
		shortDescription:
			'Emanuele Valente Trio / 4et, tributo a Oscar Pettiford, Les Garçons de Belleville e Madame Belleville.',
		fullDescription: [
			'Con formazioni in trio e quartetto a proprio nome si è esibito al Count Basie Jazz Club (incluso il tributo a Oscar Pettiford nel marzo 2023) e alla rassegna Revolution Culture di Acqui Terme.',
			'Sul versante gypsy jazz / manouche ha collaborato con Les Garçons de Belleville (Eddie Lang Jazz Festival 2017) e con il quartetto Madame Belleville.'
		],
		image: {
			src: './images/projects/emanuele-leader-live.jpg',
			alt: 'Emanuele Valente dal vivo al contrabbasso',
			caption: 'Live @ La Claque, Genova',
			isExternal: false
		},
		youtubeIds: ['fNRTA2R1sXU']
	}
];
