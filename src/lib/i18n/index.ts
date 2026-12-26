import type { Locale, LocaleBundle } from '$lib/types/i18n';
import { itBundle } from './it/content';
import { enBundle } from './en/content';
export { itUi } from './it/ui';
export { enUi } from './en/ui';

export const localeBundles: Record<Locale, LocaleBundle> = {
	it: itBundle,
	en: enBundle
};

export function getLocaleBundle(locale: Locale): LocaleBundle {
	return localeBundles[locale];
}
