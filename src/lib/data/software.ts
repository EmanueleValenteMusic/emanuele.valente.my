import type { SoftwareProject } from '$lib/types/content';

export const softwareProjects: SoftwareProject[] = [
	{
		id: 'sw-variazioni',
		name: 'variazioni',
		year: 2026,
		summary:
			'Applicazione web didattica per costruire variazioni musicali tramite carte drag-and-drop, con resa su pentagramma in VexFlow, ascolto audio e schede PDF.',
		stack: ['Svelte 5', 'VexFlow', 'Vite'],
		repoUrl: 'https://github.com/EmanueleValenteMusic/variazioni',
		demoUrl: 'https://emanuelevalentemusic.github.io/variazioni/',
		status: 'active',
		screenshot: {
			src: './images/software/variazioni.jpg',
			alt: "Screenshot dell'applicazione Variazioni"
		}
	},
	{
		id: 'sw-componiamo',
		name: 'componiamo',
		year: 2026,
		summary:
			'Sequencer didattico a blocchi per sperimentare con progressioni armoniche e melodie nel browser, dotato di palette accordi, loop, BPM e metronomo.',
		stack: ['Svelte 5', 'Web Audio API', 'Vite'],
		repoUrl: 'https://github.com/EmanueleValenteMusic/componiamo',
		demoUrl: 'https://emanuelevalentemusic.github.io/componiamo/',
		status: 'active',
		screenshot: {
			src: './images/software/componiamo.jpg',
			alt: "Screenshot dell'applicazione Componiamo"
		}
	},
	{
		id: 'sw-alleniamolorecchio',
		name: 'alleniamolorecchio',
		year: 2026,
		summary:
			"Applicazione single-file per l'ear training su progressioni armoniche e riconoscimento auditivo (fork personalizzato di quiz-progressioni).",
		stack: ['TypeScript', 'Web Audio API', 'esbuild'],
		repoUrl: 'https://github.com/EmanueleValenteMusic/alleniamolorecchio',
		demoUrl: 'https://emanuelevalentemusic.github.io/alleniamolorecchio/',
		status: 'fork',
		screenshot: {
			src: './images/software/alleniamolorecchio.jpg',
			alt: "Screenshot dell'applicazione Alleniamo l'orecchio"
		}
	}
];
