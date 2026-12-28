import type { ConcertItem } from '$lib/types/content';
import { nogConcerts } from './nog-concerts';
import { tvbConcerts } from './tvb-concerts';

const curatedConcerts: ConcertItem[] = [
	// 2026
	{
		id: 'c-20261227-tetracordo-isernia',
		date: '2026-12-27',
		year: 2026,
		title: 'Tetracordo Ensemble - La Forma della Memoria',
		venue: 'Auditorium 10 Settembre 1943',
		city: 'Isernia',
		category: 'jazz',
		sourceUrl: 'https://www.tetracordojazz.org/home'
	},
	{
		id: 'c-20261223-claque',
		date: '2026-12-23',
		year: 2026,
		title: 'Madame Belleville (Gypsy Jazz) - Apertura Free Shots',
		venue: 'La Claque / Teatro della Tosse',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://teatrodellatosse.it/'
	},
	{
		id: 'c-20261205-uke-swing',
		date: '2026-12-05',
		year: 2026,
		title: 'Uke Swing Live',
		venue: 'Louisiana Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Renè Rassi, Gian Marco Pietrasanta, Saverio Malaspina',
		sourceUrl: 'https://www.louisianajazzclub.it/'
	},
	{
		id: 'c-20261113-tetracordo-isernia',
		date: '2026-11-13',
		year: 2026,
		title: 'Tetracordo Festival - XIII Edizione (Premio Giuseppe Pettine)',
		venue: 'Auditorium Palazzo Vescovile / Palazzo Petrecca',
		city: 'Isernia',
		category: 'festival',
		note: '13-15 novembre 2026 · Direttivo e organizzazione',
		sourceUrl: 'https://www.tetracordojazz.org/festival-2026'
	},
	{
		id: 'c-20261010-braila',
		date: '2026-10-10',
		year: 2026,
		title: 'Susanna Massetti 4et - Romania Tour 2026',
		venue: 'Johnny Răducanu International Jazz Festival',
		city: 'Brăila, Romania',
		category: 'festival',
		withArtists: 'Susanna Massetti, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'http://johnnyraducanu.ro/'
	},
	{
		id: 'c-20261009-jazzbook',
		date: '2026-10-09',
		year: 2026,
		title: 'Susanna Massetti 4et - Romania Tour 2026',
		venue: 'Jazzbook',
		city: 'Bucharest, Romania',
		category: 'jazz',
		withArtists: 'Susanna Massetti, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://jazzbook.ro/'
	},
	{
		id: 'c-20261007-emilbizga',
		date: '2026-10-07',
		year: 2026,
		title: 'Susanna Massetti 4et - Romania Tour 2026',
		venue: 'Emil Bizga Jazz Club',
		city: 'Bucharest, Romania',
		category: 'jazz',
		withArtists: 'Susanna Massetti, Simone Cosso, Giorgio Griffa'
	},
	{
		id: 'c-20260929-luzzati',
		date: '2026-09-29',
		year: 2026,
		title: 'Susanna Massetti 4et - Singing Standards (Presentazione Stagione Count Basie 2026-2027)',
		venue: 'Giardini Luzzati',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Susanna Massetti, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://giardiniluzzati.it/'
	},
	{
		id: 'c-20260417-monks-mood',
		date: '2026-04-17',
		year: 2026,
		title: "Monk's Mood: Anna Sini 5et",
		venue: 'La Claque / Teatro della Tosse',
		city: 'Genova',
		category: 'theatre',
		withArtists: 'Anna Sini, Raffaella Tagliabue, Luca Terzolo, Mauro Avanzini, Daviano Rotella',
		sourceUrl: 'https://teatrodellatosse.it/'
	},
	{
		id: 'c-20260328-kirkpatrick',
		date: '2026-03-28',
		year: 2026,
		title: 'Tom Kirkpatrick 5et - American Songs Night',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Tom Kirkpatrick, Alberto Benicchi, Simone Cosso, Edoardo Speranza',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-20260327-pianista-rapallo',
		date: '2026-03-27',
		year: 2026,
		title: "La Leggenda del Pianista sull'Oceano (Portofino Days - International Fiction Festival)",
		venue: 'Excelsior Palace',
		city: 'Rapallo (GE)',
		category: 'theatre',
		withArtists: 'Igor Chierici, Laura Torterolo, Luca Terzolo',
		sourceUrl:
			'https://lamialiguria.it/wp-content/uploads/2026/03/2026_Portofino.Days_Programma.PORTOFINO.ITA_LOW_v4.pdf'
	},

	// 2025
	{
		id: 'c-20251231-pianista-camogli',
		date: '2025-12-31',
		year: 2025,
		title: "La Leggenda del Pianista sull'Oceano (La piazza di Primocanale)",
		venue: 'Teatro Sociale',
		city: 'Camogli (GE)',
		category: 'theatre',
		withArtists: 'Igor Chierici',
		sourceUrl:
			'https://www.primocanale.it/attualit%C3%A0/61902-capodanno-primocanale-igor-chierici-teatro-sociale-camogli-novecento-baricco.html'
	},
	{
		id: 'c-20251205-ferraiuolo',
		date: '2025-12-05',
		year: 2025,
		title: 'HAPPY JAZZ: Fausto Ferraiuolo Quartet + Jam Session Jazz',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Fausto Ferraiuolo, Simone Cosso, Giorgio Griffa',
		sourceUrl:
			'https://www.genova24.it/evento/happy-jazz-il-fausto-ferraiuolo-quartet-in-concerto-a-genova/'
	},
	{
		id: 'c-20251114-resident-band',
		date: '2025-11-14',
		year: 2025,
		title: 'HAPPY JAZZ: Resident Band + Jam Session Jazz',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Susanna Massetti, Matteo Mannino, Paolo Pezzi, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://www.genova24.it/evento/happy-jazz-concerto-e-jam-session-a-genova/'
	},
	{
		id: 'c-20250912-tetracordo-isernia',
		date: '2025-09-12',
		year: 2025,
		title: "Festival dell'Accademia Tetracordo - XII Edizione",
		venue: 'Palazzo Petrecca / Centro storico',
		city: 'Isernia',
		category: 'festival',
		note: '12-14 settembre 2025 · Direttivo e organizzazione',
		sourceUrl: 'https://www.tetracordojazz.org/home'
	},
	{
		id: 'c-20250716-pianista-chiatte',
		date: '2025-07-16',
		year: 2025,
		title: "La Leggenda del Pianista sull'Oceano (10° Sea Stories Festival, 16-18 luglio)",
		venue: 'Isola delle Chiatte, Porto Antico',
		city: 'Genova',
		category: 'theatre',
		withArtists: 'Igor Chierici, Compagnia Chierici-Cicolella',
		sourceUrl:
			'https://portoantico.it/eventi/la-leggenda-del-pianista-sulloceano-per-sea-stories-festival-a-porto-antico-estatespettacolo-2025/'
	},
	{
		id: 'c-20250528-harry-allen',
		date: '2025-05-28',
		year: 2025,
		title: 'Harry Allen Quartet - Festival Internazionale Contrasti',
		venue: 'Teatro Verdi',
		city: 'Sassari',
		category: 'festival',
		withArtists: 'Harry Allen, Simone Faedda, Bruno Brozzu',
		sourceUrl: 'https://www.motocontrario.it/'
	},
	{
		id: 'c-20250522-pianista-smm',
		date: '2025-05-22',
		year: 2025,
		title: "La Leggenda del Pianista sull'Oceano (VII Rassegna Domus in fabula)",
		venue: 'Teatro Comunale',
		city: 'Santa Maria Maggiore (VB)',
		category: 'theatre',
		withArtists: 'Igor Chierici, Compagnia Chierici-Cicolella',
		sourceUrl:
			'https://santamariamaggiore.info/eventi/spettacolo-teatrale-la-leggenda-del-pianista-sulloceano/'
	},
	{
		id: 'c-20250412-monks-mood',
		date: '2025-04-12',
		year: 2025,
		title: "Monk's Mood: Anna Sini 5et",
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'theatre',
		withArtists: 'Anna Sini, Raffaella Tagliabue, Luca Terzolo, Mauro Avanzini, Daviano Rotella',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-20250315-massetti',
		date: '2025-03-15',
		year: 2025,
		title: 'Susanna Massetti 5et feat. Andrea Pozza - A Night of Timeless Jazz',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Susanna Massetti, Andrea Pozza, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-20250124-pianista-verdi',
		date: '2025-01-24',
		year: 2025,
		title: "La Leggenda del Pianista sull'Oceano",
		venue: 'Verdi Teatro (Sestri Ponente)',
		city: 'Genova',
		category: 'theatre',
		withArtists: 'Igor Chierici, Compagnia Chierici-Cicolella',
		sourceUrl:
			'https://verditeatro.it/teatro/13-12-24-la-leggenda-del-pianista-sulloceano-igor-chierici/'
	},
	{
		id: 'c-20250116-madame',
		date: '2025-01-16',
		year: 2025,
		title: 'Madame Belleville (gypsy jazz)',
		venue: 'Ladidà Italian Brasserie & Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Enrico Pagnucci, Fabian Villavicencio, Francesco Mascardi'
	},

	// 2024
	{
		id: 'c-20241114-pianista-arezzo',
		date: '2024-11-14',
		year: 2024,
		title: "La Leggenda del Pianista sull'Oceano (Stagione Party Time)",
		venue: 'Teatro Virginian',
		city: 'Arezzo',
		category: 'theatre',
		withArtists: 'Igor Chierici, Compagnia Chierici-Cicolella',
		sourceUrl: 'https://www.lanazione.it/arezzo/cronaca/teatro-virginian-ce-il-pianista-be65d161'
	},
	{
		id: 'c-20240906-tetracordo-isernia',
		date: '2024-09-06',
		year: 2024,
		title: "Festival dell'Accademia Tetracordo - XI Edizione",
		venue: 'Chiostro Palazzo San Francesco / Biblioteca Comunale',
		city: 'Isernia',
		category: 'festival',
		withArtists: 'Tom Kirkpatrick, Tetracordo Ensemble',
		note: '6-10 settembre 2024 · Direttivo e assistente workshop',
		sourceUrl:
			'https://www.molisenetwork.net/2024/08/30/isernia-festival-dellaccademia-tetracordo-programma/'
	},
	{
		id: 'c-20240710-sarzana',
		date: '2024-07-10',
		year: 2024,
		title: 'Alberto Benicchi 4et - Sarzana in Jazz',
		venue: 'Piazza Fabrizio De André',
		city: 'Sarzana (SP)',
		category: 'festival',
		withArtists: 'Alberto Benicchi, Simone Cosso, Giorgio Griffa'
	},
	{
		id: 'c-20240612-movies',
		date: '2024-06-12',
		year: 2024,
		title: 'Movies and Beyond feat. Riccardo Zegna',
		venue: 'Osteria Rabezzana',
		city: 'Torino',
		category: 'jazz',
		withArtists: 'Susanna Massetti, Riccardo Zegna, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://www.osteriarabezzana.it/'
	},

	{
		id: 'c-20240413-broadway',
		date: '2024-04-13',
		year: 2024,
		title: 'Mila Ogliastro Quintet - A Night on Broadway',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Mila Ogliastro, Marco Borella, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-20240203-rotondi-basie',
		date: '2024-02-03',
		year: 2024,
		title: 'Jim Rotondi Italian Quartet',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Jim Rotondi, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-20240202-rotondi-sanremo',
		date: '2024-02-02',
		year: 2024,
		title: 'Jim Rotondi 4tet - 1st Bambino Jazz and Music Festival',
		venue: 'Bambino',
		city: 'Sanremo (IM)',
		category: 'festival',
		withArtists: 'Jim Rotondi, Simone Cosso, Giorgio Griffa'
	},
	{
		id: 'c-20240201-rotondi-rabezzana',
		date: '2024-02-01',
		year: 2024,
		title: 'Jim Rotondi Italian Quartet',
		venue: 'Osteria Rabezzana',
		city: 'Torino',
		category: 'jazz',
		withArtists: 'Jim Rotondi, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://www.osteriarabezzana.it/'
	},
	// 2023
	{
		id: 'c-20230907-tetracordo-isernia',
		date: '2023-09-07',
		year: 2023,
		title: 'Tetracordo Jazz & Wine Festival - X Edizione',
		venue: 'Chiostro Palazzo San Francesco / Spazio Arte Petrecca',
		city: 'Isernia',
		category: 'festival',
		withArtists: 'Ari Roland, Chris Byars Original Sextet, Stéphane Delplace',
		note: '7-10 settembre 2023 · Direttivo e assistente workshop',
		sourceUrl:
			'https://www.amolivenews.it/2023/09/06/tetracordo-jazz-workshop-festival-a-isernia-compie-dieci-anni-domani-e-fino-al-10-settembre-musica-degustazioni-e-workhop/'
	},
	{
		id: 'c-20230702-pianista-tursi',
		date: '2023-07-02',
		year: 2023,
		title: "La Leggenda del Pianista sull'Oceano (I Rolli del Mare / The Ocean Race)",
		venue: 'Palazzo Tursi',
		city: 'Genova',
		category: 'theatre',
		withArtists: 'Igor Chierici, Compagnia Chierici-Cicolella',
		sourceUrl: 'https://www.museidigenova.it/it/due-eventi-speciali-i-rolli-del-mare'
	},
	{
		id: 'c-20230430-ijd-dabstep',
		date: '2023-04-30',
		year: 2023,
		title: 'International Jazz Day - Dabstep Jazz Band',
		venue: 'Louisiana Jazz Club (rete Count Basie)',
		city: 'Genova',
		category: 'festival',
		withArtists: 'Simone Dabusti, Ludovico Cicchitelli, Francesco Negri, Matteo Pinna',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-20230427-terminus',
		date: '2023-04-27',
		year: 2023,
		title: 'Alberto Benicchi, Leo Ravera & Emanuele Valente - Jazz Night',
		venue: 'Terminus Cafè',
		city: 'La Spezia',
		category: 'jazz',
		withArtists: 'Alberto Benicchi, Leo Ravera',
		sourceUrl: 'https://www.cittadellaspezia.com/'
	},
	{
		id: 'c-20230324-pettiford',
		date: '2023-03-24',
		year: 2023,
		title: 'Emanuele Valente 4et - Tributo a Oscar Pettiford',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Zeno De Marco, Gioele Mazza, Matteo Pinna',
		sourceUrl:
			'https://www.countbasie.it/evento/2172/happy-jazz-tribute-to-oscar-pettiford-jam-session-jazz.html'
	},

	// 2022 (CV 2022 + International Jazz Day)
	{
		id: 'c-20221106-kirkpatrick-sarzana',
		date: '2022-11-06',
		year: 2022,
		title: 'Tom Kirkpatrick Quartet - Jazz ai Fondachi',
		venue: 'I Fondachi',
		city: 'Sarzana (SP)',
		category: 'jazz',
		withArtists: 'Tom Kirkpatrick, Alberto Benicchi, Giorgio Griffa',
		sourceUrl:
			'https://www.cittadellaspezia.com/2022/11/03/jazz-ai-fondachi-con-tom-kirkpatrick-469666/'
	},
	{
		id: 'c-20220908-tetracordo-isernia',
		date: '2022-09-08',
		year: 2022,
		title: 'Tetracordo International Jazz Festival 2022',
		venue: 'Chiostro Palazzo San Francesco',
		city: 'Isernia',
		category: 'festival',
		note: '8-11 settembre 2022 · Direttivo e assistente workshop',
		sourceUrl: 'https://www.innerwheel.it/club/iwc186/eventi/?anno=2022&id=38046&page=1'
	},
	{
		id: 'c-20220831-pianista-smargherita',
		date: '2022-08-31',
		year: 2022,
		title: "La Leggenda del Pianista sull'Oceano",
		venue: 'Anfiteatro Bindi',
		city: 'Santa Margherita Ligure (GE)',
		category: 'theatre',
		withArtists: 'Igor Chierici, Lauretta Grechi Galeno, Mario Martini, Gianluca Fiorentino',
		sourceUrl:
			'https://www.genova24.it/evento/igor-chierici-porta-in-scena-la-storia-de-il-pianista-sulloceano-a-santa-margherita-ligure/'
	},
	{
		id: 'c-20220828-acqui',
		date: '2022-08-28',
		year: 2022,
		title: 'Emanuele Valente Trio - Revolution Culture',
		venue: 'Revolution Culture',
		city: 'Acqui Terme (AL)',
		category: 'festival',
		withArtists: 'Luca Terzolo, Matteo Pinna'
	},
	{
		id: 'c-20220527-pozza-trio',
		date: '2022-05-27',
		year: 2022,
		title: 'Andrea Pozza Trio (Pozza / Valente / Griffa) + Jam Session Jazz',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Andrea Pozza, Giorgio Griffa',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-20220430-ijd',
		date: '2022-04-30',
		year: 2022,
		title: 'International Jazz Day - Centro Jazz Ensemble',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'festival',
		withArtists: 'Susanna Massetti, Simone Dabusti, Simone Cosso, Giorgio Griffa',
		sourceUrl:
			'https://jazzday.com/listing/international-jazz-evening-centro-jazz-ensemble-ospiti-a-sorpresa/'
	},
	{
		id: 'c-20220311-ev4et',
		date: '2022-03-11',
		year: 2022,
		title: 'Emanuele Valente 4et feat. Alberto Benicchi + Jam Session Jazz',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Alberto Benicchi, Gioele Mazza, Matteo Pinna',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-2022-menconi',
		date: '2022',
		year: 2022,
		title: 'Alessio Menconi - Chapeau Savona',
		venue: 'Tower Genova Airport',
		city: 'Genova',
		category: 'jazz'
	},

	// 2021
	{
		id: 'c-20211226-chet-baker-isernia',
		date: '2021-12-26',
		year: 2021,
		title: 'We Remember Chet Baker (40° anniversario del concerto a Isernia)',
		venue: 'Palazzo De Lellis-Petrecca / Spazio Arte Petrecca',
		city: 'Isernia',
		category: 'jazz',
		withArtists: 'Tom Kirkpatrick, Giordano Carnevale, Luca Santaniello',
		sourceUrl: 'https://www.innerwheel.it/club/iwc186/eventi/?anno=2021&id=35505&page=1'
	},
	{
		id: 'c-20210911-tetracordo-isernia',
		date: '2021-09-11',
		year: 2021,
		title: 'Tetracordo Jazz Summit - VII Edizione',
		venue: 'Chiostro Palazzo San Francesco',
		city: 'Isernia',
		category: 'festival',
		withArtists: 'Michael Supnick, Tetracordo Ensemble',
		note: 'Direttivo e assistente workshop',
		sourceUrl:
			'https://www.molisenews24.it/tetracordo-summit-chiostro-palazzo-san-francesco-11-settembre-2021-64329.html'
	},
	{
		id: 'c-20210605-pianista-cairo',
		date: '2021-06-05',
		year: 2021,
		title: "La Leggenda del Pianista sull'Oceano (doppia replica)",
		venue: 'Teatro Osvaldo Chebello',
		city: 'Cairo Montenotte (SV)',
		category: 'theatre',
		withArtists:
			'Igor Chierici, Atlantic Jazz Band (Lauretta Grechi Galeno, Mario Martini, Gianluca Fiorentino, Marco Vecchio)',
		sourceUrl:
			'https://www.ivg.it/evento/cairo-montenotte-igor-chierici-e-latlantic-jazz-band-raccontano-la-leggenda-del-pianista-sulloceano/'
	},

	// 2020 (CV 2022)
	{
		id: 'c-202012-primocanale',
		date: '2020-12-16',
		year: 2020,
		title: 'Mila Ogliastro & The Trio - Viaggio in Liguria (TV)',
		venue: 'Primocanale',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Mila Ogliastro, Simone Cosso, Giorgio Griffa',
		sourceUrl:
			'https://www.primocanale.it/archivio-news/225889-viaggio-in-liguria-con-le-bellezze-del-fai-e-dalle-22-le-note-del-jazz.html'
	},
	{
		id: 'c-20200917-pozza-pavia',
		date: '2020-09-17',
		year: 2020,
		title: 'Vittadini Jazz Festival (IV Ed.) - Dipartimento Jazz Conservatorio N. Paganini',
		venue: 'Cortile del Castello Visconteo',
		city: 'Pavia',
		category: 'festival',
		withArtists: 'Andrea Pozza, Alfred Kramer, Laura Torterolo, Andrea Di Bella',
		sourceUrl: 'https://conspv.it/'
	},
	{
		id: 'c-2020-like-someone',
		date: '2020',
		year: 2020,
		title: 'Like Someone in Love',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Nives Riggio, Fausto Ferraiuolo, Daviano Rotella',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-2020-pozza-basie',
		date: '2020',
		year: 2020,
		title: 'Andrea Pozza Quartet',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://www.countbasie.it/'
	},

	// 2019 (CV 2022)
	{
		id: 'c-20191009-pianista-garbatella',
		date: '2019-10-09',
		year: 2019,
		title: "La Leggenda del Pianista sull'Oceano (9-10 ottobre)",
		venue: 'Teatro Garbatella',
		city: 'Roma',
		category: 'theatre',
		withArtists: 'Igor Chierici, Compagnia Chierici-Cicolella',
		sourceUrl: 'https://www.rionegarbatella.it/articoli/programmazione-teatro-garbatella-2019-2020'
	},
	{
		id: 'c-20190802-cervo',
		date: '2019-08-02',
		year: 2019,
		title:
			"La Leggenda del Pianista sull'Oceano (56° Festival Internazionale di Musica da Camera di Cervo)",
		venue: 'Chiesa di San Giovanni Battista (Piazza dei Corallini)',
		city: 'Cervo (IM)',
		category: 'theatre',
		withArtists: 'Igor Chierici, Marco Vecchio, Lauretta Galeno, Gianluca Fiorentino',
		sourceUrl: 'https://cervofestival.com/'
	},
	{
		id: 'c-20190720-pianista-acqui',
		date: '2019-07-20',
		year: 2019,
		title: "La Leggenda del Pianista sull'Oceano (Acqui in Palcoscenico)",
		venue: 'Teatro Verdi (Piazza Conciliazione)',
		city: 'Acqui Terme (AL)',
		category: 'theatre',
		withArtists: 'Igor Chierici, Lauretta Grechi Galeno, Mario Martini, Gianluca Fiorentino',
		sourceUrl: 'https://www.lancorastorico.it/wp-content/uploads/2021/03/ANC20190721_28_h7T8.pdf'
	},
	{
		id: 'c-20190714-pianista-verezzi',
		date: '2019-07-14',
		year: 2019,
		title: "La Leggenda del Pianista sull'Oceano (53° Festival Teatrale di Borgio Verezzi)",
		venue: "Piazza Sant'Agostino",
		city: 'Borgio Verezzi (SV)',
		category: 'theatre',
		withArtists:
			'Igor Chierici, Atlantic Jazz Band (Lauretta Grechi Galeno, Mario Martini, Gianluca Fiorentino, Matteo Pinna, Renzo Luise Da Fano, Marco Vecchio)',
		sourceUrl:
			'https://www.festivalverezzi.it/5330/cartelloni-anni-passati/53-festival-teatrale-di-borgio-verezzi-programma-completo/'
	},
	{
		id: 'c-20190704-pianista-sandona',
		date: '2019-07-04',
		year: 2019,
		title: "La Leggenda del Pianista sull'Oceano (VI Fiume Festival)",
		venue: 'Ansa della Piave Vecchia (Chiesanuova)',
		city: 'San Donà di Piave (VE)',
		category: 'theatre',
		withArtists:
			'Igor Chierici, Lauretta Grechi Galeno, Mario Martini, Gianluca Fiorentino, Marco Vecchio',
		sourceUrl: 'https://www.museicivici.sandonadipiave.net/eventi/fiume-festival-2019'
	},
	{
		id: 'c-201907-tetracordo-isernia',
		date: '2019-07',
		year: 2019,
		title: 'Tetracordo Summit 2019 - VI Edizione',
		venue: 'Museo Nazionale di Santa Maria delle Monache',
		city: 'Isernia',
		category: 'festival',
		withArtists: 'Ari Roland, Chris Byars, Tom Kirkpatrick, Joe Farnsworth, Vahagn Hayrapetyan',
		sourceUrl: 'https://www.tetracordojazz.org/home'
	},
	{
		id: 'c-20190627-fresu',
		date: '2019-06-27',
		year: 2019,
		title:
			'Count Basie Jazz Band - Open act Paolo Fresu & Daniele Di Bonaventura (Giornata Mondiale del Rifugiato)',
		venue: 'Giardini Luzzati',
		city: 'Genova',
		category: 'festival',
		withArtists: 'Mila Ogliastro, Susanna Massetti, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://giardiniluzzati.it/'
	},
	{
		id: 'c-20190612-movies',
		date: '2019-06-12',
		year: 2019,
		title: 'Movies and Beyond feat. Riccardo Zegna',
		venue: 'Osteria Rabezzana',
		city: 'Torino',
		category: 'jazz',
		withArtists: 'Susanna Massetti, Riccardo Zegna, Simone Cosso, Giorgio Griffa',
		sourceUrl: 'https://www.osteriarabezzana.it/'
	},
	{
		id: 'c-20190315-uke-swing',
		date: '2019-03-15',
		year: 2019,
		title: 'Uke Swing Live',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Uke Swing, Daviano Rotella',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-20190207-pozza-trio',
		date: '2019-02-07',
		year: 2019,
		title: 'HAPPY JAZZ: Andrea Pozza Trio + Jam Session Jazz',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Andrea Pozza, Giorgio Griffa',
		sourceUrl: 'https://www.visitgenoa.it/it/7-febbraio-happy-jazz-con-andrea-pozza-e-jam-session'
	},
	{
		id: 'c-2019-vilnius',
		date: '2019',
		year: 2019,
		title: 'Tetracordo Ensemble',
		venue: 'Jazz Cellar 11',
		city: 'Vilnius, Lituania',
		category: 'jazz',
		sourceUrl: 'https://www.vilniusjazzclub.lt/'
	},
	{
		id: 'c-2019-ferraiuolo',
		date: '2019',
		year: 2019,
		title: 'Fausto Ferraiuolo',
		venue: 'Louisiana Jazz Club',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://www.louisianajazzclub.it/'
	},
	{
		id: 'c-2019-dabstep-res',
		date: '2019',
		year: 2019,
		title: 'Resident Band: Dabstep Jazz Band (Jam Session)',
		venue: 'Louisiana Jazz Club',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://www.louisianajazzclub.it/'
	},
	{
		id: 'c-2019-pozza-basie',
		date: '2019',
		year: 2019,
		title: 'Andrea Pozza Quartet',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://www.countbasie.it/'
	},

	// 2018 (CV 2022)
	{
		id: 'c-20180119-pianista-govi',
		date: '2018-01-19',
		year: 2018,
		title: "La Leggenda del Pianista sull'Oceano",
		venue: 'Teatro Rina e Gilberto Govi (Bolzaneto)',
		city: 'Genova',
		category: 'theatre',
		withArtists: 'Igor Chierici',
		sourceUrl:
			'https://www.mentelocale.it/genova/2134-leggenda-pianista-oceano-spettacolo-igor-chierici-teatro-govi.htm'
	},
	{
		id: 'c-2018-zegna',
		date: '2018',
		year: 2018,
		title: 'Riccardo Zegna - Chapeau Savona',
		venue: 'Osteria Rabezzana',
		city: 'Torino',
		category: 'jazz',
		sourceUrl: 'https://www.osteriarabezzana.it/'
	},
	{
		id: 'c-2018-menconi',
		date: '2018',
		year: 2018,
		title: 'Alessio Menconi - Chapeau Savona',
		venue: 'Grand Hotel Savoia',
		city: 'Genova',
		category: 'jazz'
	},
	{
		id: 'c-2018-spoleto',
		date: '2018-07-14',
		year: 2018,
		title: 'Tetracordo Jazz Summit - Festival dei Due Mondi',
		venue: 'Casa Menotti',
		city: 'Spoleto (PG)',
		category: 'festival',
		withArtists: 'Giordano Carnevale, Simone Pace, Giorgio Griffa',
		sourceUrl: 'https://www.festivaldispoleto.com/en/event/musica-da-casa-menotti-e'
	},
	{
		id: 'c-20180718-tetracordo-isernia',
		date: '2018-07-18',
		year: 2018,
		title: 'Tetracordo Molise Summit - V Edizione',
		venue: 'Palazzo Petrecca / Museo Nazionale Santa Maria delle Monache',
		city: 'Isernia',
		category: 'festival',
		withArtists: 'Ari Roland, Yaala Ballin, Stéphane Delplace',
		note: '18-22 luglio 2018',
		sourceUrl:
			'https://www.teleaesse.it/eventi/isernia-tetracordo-molise-summit-4-giorni-di-musica-concerti-workshop-e-formazione/'
	},

	// 2017 (CV 2022)
	{
		id: 'c-20171215-pianista-camogli',
		date: '2017-12-15',
		year: 2017,
		title: "La Leggenda del Pianista sull'Oceano",
		venue: 'Teatro Sociale',
		city: 'Camogli (GE)',
		category: 'theatre',
		withArtists: 'Igor Chierici',
		sourceUrl:
			'https://www.comitatogenitorirapallo.com/uploads/4/7/8/5/47856953/nuova_stagione_teatro_sociale_camogli_2017-2018.pdf'
	},
	{
		id: 'c-20170430-unesco-jazz',
		date: '2017-04-30',
		year: 2017,
		title:
			'Giornata Internazionale UNESCO del Jazz (Maratona Jazz) - Terzolo / Salcuni / Valente / Griffa Quartet',
		venue: 'Palazzo Ducale - Sala del Munizioniere',
		city: 'Genova',
		category: 'festival',
		withArtists: 'Luca Terzolo, Gianluca Salcuni, Giorgio Griffa',
		sourceUrl: 'https://www2.comune.genova.it/content/la-giornata-internazionale-unesco-del-jazz'
	},
	{
		id: 'c-20170401-gibellini-bombrini',
		date: '2017-04-01',
		year: 2017,
		title: 'Sandro Gibellini Quartet - Jazz in Wonderland (Suoni, Parole, Ritmi del Mondo)',
		venue: 'Villa Durazzo Bombrini',
		city: 'Genova',
		category: 'festival',
		withArtists: 'Sandro Gibellini, Stefano Riggi, Giorgio Griffa',
		sourceUrl: 'https://www.percornigliano.it/'
	},
	{
		id: 'c-20170325-wonderland-smargherita',
		date: '2017-03-25',
		year: 2017,
		title: 'Riggi / Gibellini Quartet - Jazz in Wonderland',
		venue: 'Circolo Arci Orchidea',
		city: 'Santa Margherita Ligure (GE)',
		category: 'jazz',
		withArtists: 'Stefano Riggi, Sandro Gibellini, Giorgio Griffa',
		sourceUrl: 'https://livesanta.it/en/itjazz-in-the-wonderland-at-the-arci-in-santa/'
	},
	{
		id: 'c-2017-sicilia',
		date: '2017-11',
		year: 2017,
		title: "La Leggenda del Pianista sull'Oceano (Tour Sicilia)",
		venue: 'Teatri Mobile / ABC (CT), Garibaldi (Giarre), Odeon (Canicattì)',
		city: 'Sicilia',
		category: 'theatre',
		withArtists:
			'Igor Chierici, Marco Vecchio, Luciano Barbarotta, Lauretta Galeno, Gianluca Fiorentino',
		sourceUrl:
			'https://www.ilfattoweb.it/2017/11/24/la-leggenda-del-pianista-sulloceano-la-volta-sicilia-applausi-commozione-la-seconda-stagione-teatro-mobile/'
	},
	{
		id: 'c-2017-pianista-arca',
		date: '2017',
		year: 2017,
		title: "La Leggenda del Pianista sull'Oceano (repliche 2017-2018)",
		venue: "Teatro dell'Arca (Marassi)",
		city: 'Genova',
		category: 'theatre',
		withArtists: 'Igor Chierici',
		sourceUrl:
			'https://www.mentelocale.it/genova/2134-leggenda-pianista-oceano-spettacolo-igor-chierici-teatro-govi.htm'
	},
	{
		id: 'c-2017-carlofelice',
		date: '2017',
		year: 2017,
		title: 'Big Band Conservatorio N. Paganini (dir. P. Leveratto)',
		venue: 'Teatro Carlo Felice',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://www.carlofelicegenova.it/'
	},
	{
		id: 'c-2017-garcons',
		date: '2017',
		year: 2017,
		title: 'Les Garçons de Belleville - Eddie Lang Jazz Festival',
		venue: 'Eddie Lang Jazz Festival',
		city: 'Monteroduni (IS)',
		category: 'festival',
		sourceUrl: 'https://www.eddielang.it/'
	},
	{
		id: 'c-2017-paganini-trio',
		date: '2017',
		year: 2017,
		title: 'Andrea Pozza, Alessio Menconi & Gianpaolo Casati',
		venue: 'Conservatorio N. Paganini',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://www.conspaganini.it/'
	},
	{
		id: 'c-2017-spoleto',
		date: '2017-07-10',
		year: 2017,
		title: 'Tetracordo Jazz Summit - Festival dei Due Mondi',
		venue: 'Casa Menotti',
		city: 'Spoleto (PG)',
		category: 'festival',
		withArtists: 'Giordano Carnevale, Simone Pace, Giorgio Griffa, Giuseppe Spedino Moffa',
		sourceUrl: 'https://www.casamenotti.it/event/concerto-tetracordo-jazz-summit/'
	},
	{
		id: 'c-20170713-tetracordo-isernia',
		date: '2017-07-13',
		year: 2017,
		title: 'Tetracordo International Music Festival - IV Edizione',
		venue: 'Centro storico',
		city: 'Isernia',
		category: 'festival',
		withArtists: 'Molise International Big Band dir. Antonio Ciacca',
		note: '13-16 luglio 2017',
		sourceUrl:
			'https://www.restoalsud.it/in-evidenza/tetracordo-international-music-festival-quattro-giorni-eventi-isernia-dal-13-al-16-luglio/'
	},
	{
		id: 'c-2017-negri',
		date: '2017',
		year: 2017,
		title: 'Mauro Negri',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://www.countbasie.it/'
	},

	// 2016 (CV 2022)
	{
		id: 'c-201607-tetracordo-isernia',
		date: '2016-07',
		year: 2016,
		title: 'Tetracordo International Jazz Festival - III Edizione (House Concerts)',
		venue: 'Palazzo Laurelli / Palazzo Petrecca',
		city: 'Isernia',
		category: 'festival',
		withArtists: 'Ari Roland, Chris Byars, Yaala Ballin, Pasquale e Luigi Grasso, Keith Balla',
		sourceUrl: 'https://www.molisenetwork.net/2016/07/16/musica-tetracordo-jazz-festival-si-parte/'
	},
	{
		id: 'c-20160312-paganini-collective',
		date: '2016-03-12',
		year: 2016,
		title: 'Paganini Collective Quartet (Suoni, Parole, Ritmi del Mondo)',
		venue: 'Villa Durazzo Bombrini',
		city: 'Genova',
		category: 'festival',
		withArtists: 'Marco Borella, Andrea Leone, Giorgio Griffa',
		sourceUrl: 'https://www.percornigliano.it/'
	},
	{
		id: 'c-2016-gaslini',
		date: '2016',
		year: 2016,
		title: 'Andrea Pozza - musiche di Giorgio Gaslini',
		venue: 'Sala Concerti Conservatorio N. Paganini',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://www.conspaganini.it/'
	},
	{
		id: 'c-2016-svg',
		date: '2016',
		year: 2016,
		title: 'Salcuni Valente Griffa Trio con H. Amesquita & T. Ghiglioni',
		venue: 'Live',
		city: 'Santa Margherita Ligure (GE)',
		category: 'jazz'
	},
	{
		id: 'c-2016-pozza-borgo',
		date: '2016',
		year: 2016,
		title: 'Andrea Pozza',
		venue: 'BorgoClub',
		city: 'Genova',
		category: 'jazz'
	},
	{
		id: 'c-2016-capurro',
		date: '2016',
		year: 2016,
		title: 'Claudio Capurro',
		venue: 'BorgoClub',
		city: 'Genova',
		category: 'jazz'
	},
	{
		id: 'c-2016-gibellini',
		date: '2016',
		year: 2016,
		title: 'Sandro Gibellini',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		sourceUrl: 'https://www.countbasie.it/'
	},

	// 2015 (CV 2022)
	{
		id: 'c-20150723-tetracordo-santagapito',
		date: '2015-07-23',
		year: 2015,
		title: 'Tetracordo Jazz Workshop & Festival - II Edizione',
		venue: "Sant'Agapito / Piazza Celestino V",
		city: "Sant'Agapito · Isernia",
		category: 'festival',
		note: '23-26 luglio 2015',
		sourceUrl:
			'https://colibrimagazine.it/cultura-e-spettacolo/a-santagapito-seminario-internazionale-sul-jazz/'
	},
	{
		id: 'c-201506-golfo-pianisti',
		date: '2015-06',
		year: 2015,
		title: 'Il Golfo dei Pianisti - Paganini Collective Trio',
		venue: 'Piazza Caprera',
		city: 'Santa Margherita Ligure (GE)',
		category: 'festival',
		withArtists: 'Marco Borella, Giorgio Griffa',
		sourceUrl:
			'https://www.primocanale.it/archivio-news/156814-il-golfo-dei-pianisti-la-prima-rassegna-jazz-che-valorizza-il-made-in-liguria.html'
	},
	{
		id: 'c-2015-zurzolo',
		date: '2015',
		year: 2015,
		title: 'Don Luigi Masterband con Marco Zurzolo',
		venue: 'Live',
		city: 'Campobasso',
		category: 'jazz'
	},
	{
		id: 'c-2015-priamar',
		date: '2015',
		year: 2015,
		title: 'Big Band Conservatori Paganini (GE) & Puccini (SP)',
		venue: 'Fortezza del Priamar',
		city: 'Savona',
		category: 'jazz',
		withArtists: 'P. Leveratto, A. Fabbri',
		sourceUrl: 'https://www.conspaganini.it/'
	},
	{
		id: 'c-2015-hamilton',
		date: '2015',
		year: 2015,
		title: 'Scott Hamilton Workshop Concert',
		venue: 'Workshop',
		city: 'Certaldo (FI)',
		category: 'jazz',
		withArtists: 'Scott Hamilton, Paolo Birro, Alfred Kramer, Stefano Riggi'
	},

	// 2014 (CV 2022)
	{
		id: 'c-20141211-salcuni',
		date: '2014-12-11',
		year: 2014,
		title: 'HAPPY JAZZ: Gianluca Salcuni Quintet + Jam Session Jazz',
		venue: 'Count Basie Jazz Club',
		city: 'Genova',
		category: 'jazz',
		withArtists: 'Gianluca Salcuni, Mario Martini, Ernesto Noce, Luca Faggioni',
		sourceUrl: 'https://www.countbasie.it/'
	},
	{
		id: 'c-2014-hamilton',
		date: '2014',
		year: 2014,
		title: 'Scott Hamilton Workshop Concert',
		venue: 'Workshop',
		city: 'Certaldo (FI)',
		category: 'jazz',
		withArtists: 'Scott Hamilton, Paolo Birro, Alfred Kramer, Stefano Riggi'
	},
	{
		id: 'c-2014-ghiglioni',
		date: '2014',
		year: 2014,
		title: 'Tiziana Ghiglioni',
		venue: 'Live',
		city: 'Condove (TO)',
		category: 'jazz'
	},
	{
		id: 'c-2014-sori',
		date: '2014',
		year: 2014,
		title: 'Sori Winter Jazz - Maiden Voyage Project',
		venue: 'Teatro del Levante',
		city: 'Sori (GE)',
		category: 'festival'
	}
];

export const concerts: ConcertItem[] = [...curatedConcerts, ...nogConcerts, ...tvbConcerts];
