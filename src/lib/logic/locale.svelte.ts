import { browser } from '$app/environment';
import type { Locale } from '$lib/types/i18n';

const STORAGE_KEY = 'ev-locale';

function readInitialLocale(): Locale {
	if (!browser) return 'it';
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored === 'en' || stored === 'it') return stored;
	} catch {
		// Ignore storage access errors
	}
	return 'it';
}

export function createLocaleController() {
	let current = $state<Locale>(readInitialLocale());

	function apply(locale: Locale, persist = true) {
		current = locale;
		if (!browser) return;
		document.documentElement.lang = locale;
		if (persist) {
			try {
				localStorage.setItem(STORAGE_KEY, locale);
			} catch {
				// Ignore storage access errors
			}
		}
	}

	function toggle() {
		apply(current === 'it' ? 'en' : 'it', true);
	}

	function syncDocumentLang() {
		if (!browser) return;
		document.documentElement.lang = current;
	}

	return {
		get current() {
			return current;
		},
		apply,
		toggle,
		syncDocumentLang
	};
}
