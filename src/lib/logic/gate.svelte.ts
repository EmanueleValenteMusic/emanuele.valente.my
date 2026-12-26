import { browser } from '$app/environment';
import type { SectionId } from '$lib/types/navigation';

const VALID_SECTIONS: ReadonlySet<string> = new Set<SectionId>([
	'biografia',
	'formazione',
	'didattica',
	'progetti',
	'concerti',
	'software',
	'fotografia',
	'contatti'
]);

export function createGateController() {
	let isOpen = $state(true);
	let hasInitialized = $state(false);

	function initFromLocation(): SectionId | null {
		if (!browser) return null;
		const hash = window.location.hash.replace(/^#/, '');
		if (VALID_SECTIONS.has(hash)) {
			isOpen = false;
			hasInitialized = true;
			return hash as SectionId;
		}
		hasInitialized = true;
		return null;
	}

	function enter() {
		isOpen = false;
		if (!browser) return;
		requestAnimationFrame(() => {
			const target = document.getElementById('heading-biografia');
			target?.focus({ preventScroll: true });
		});
	}

	function reopen() {
		isOpen = true;
		if (!browser) return;
		window.scrollTo({ top: 0, behavior: 'auto' });
		if (window.location.hash) {
			history.replaceState(null, '', window.location.pathname + window.location.search);
		}
	}

	return {
		get isOpen() {
			return isOpen;
		},
		get hasInitialized() {
			return hasInitialized;
		},
		initFromLocation,
		enter,
		reopen
	};
}
