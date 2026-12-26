import { browser } from '$app/environment';
import type { ThemeMode } from '$lib/types/theme';

const STORAGE_KEY = 'ev-theme';

function readInitialTheme(): ThemeMode {
	if (!browser) return 'light';
	const attr = document.documentElement.dataset.theme;
	if (attr === 'dark' || attr === 'light') return attr;
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored === 'dark' || stored === 'light') return stored;
	} catch {
		// Ignore storage access errors
	}
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function createThemeController() {
	let current = $state<ThemeMode>(readInitialTheme());

	function apply(mode: ThemeMode, persist = true) {
		current = mode;
		if (!browser) return;
		document.documentElement.dataset.theme = mode;
		if (persist) {
			try {
				localStorage.setItem(STORAGE_KEY, mode);
			} catch {
				// Ignore storage access errors
			}
		}
	}

	function toggle() {
		apply(current === 'dark' ? 'light' : 'dark', true);
	}

	function syncWithSystem(): () => void {
		if (!browser) return () => {};
		const mq = window.matchMedia('(prefers-color-scheme: dark)');
		const onChange = (e: MediaQueryListEvent) => {
			try {
				const stored = localStorage.getItem(STORAGE_KEY);
				if (stored === 'dark' || stored === 'light') return;
			} catch {
				// Ignore
			}
			apply(e.matches ? 'dark' : 'light', false);
		};
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	}

	return {
		get current() {
			return current;
		},
		apply,
		toggle,
		syncWithSystem
	};
}
