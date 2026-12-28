import { describe, expect, it } from 'vitest';
import { getLocaleBundle } from '../src/lib/i18n';

function collectStrings(value: unknown, out: string[] = []): string[] {
	if (typeof value === 'string') {
		out.push(value);
	} else if (Array.isArray(value)) {
		for (const item of value) collectStrings(item, out);
	} else if (value && typeof value === 'object') {
		for (const v of Object.values(value)) collectStrings(v, out);
	}
	return out;
}

describe('i18n bundles', () => {
	const itBundle = getLocaleBundle('it');
	const enBundle = getLocaleBundle('en');

	it('keeps identical item IDs across IT and EN bundles', () => {
		expect(enBundle.sections.map((s) => s.id)).toEqual(itBundle.sections.map((s) => s.id));
		expect(enBundle.education.map((x) => x.id)).toEqual(itBundle.education.map((x) => x.id));
		expect(enBundle.workshops.map((x) => x.id)).toEqual(itBundle.workshops.map((x) => x.id));
		expect(enBundle.teachingRoles.map((x) => x.id)).toEqual(itBundle.teachingRoles.map((x) => x.id));
		expect(enBundle.projects.map((x) => x.id)).toEqual(itBundle.projects.map((x) => x.id));
		expect(enBundle.softwareProjects.map((x) => x.id)).toEqual(
			itBundle.softwareProjects.map((x) => x.id)
		);
		expect(enBundle.contactLinks.map((x) => x.id)).toEqual(itBundle.contactLinks.map((x) => x.id));
		expect(Object.keys(enBundle.sectionPhotos).sort()).toEqual(
			Object.keys(itBundle.sectionPhotos).sort()
		);
	});

	it('removes "di ruolo" / "tenured" wording from bio and teaching', () => {
		const itText = [...collectStrings(itBundle.bio), ...collectStrings(itBundle.teachingRoles)]
			.join(' ')
			.toLowerCase();
		const enText = [...collectStrings(enBundle.bio), ...collectStrings(enBundle.teachingRoles)]
			.join(' ')
			.toLowerCase();

		expect(itText).not.toContain('di ruolo');
		expect(enText).not.toContain('tenured');
	});

	it('contains zero em-dashes in IT and EN bundles', () => {
		for (const str of collectStrings(itBundle)) expect(str).not.toContain('—');
		for (const str of collectStrings(enBundle)) expect(str).not.toContain('—');
	});

	it('keeps relative ./ asset paths in EN bundle', () => {
		const assetPaths = [
			enBundle.profile.portraitSrc,
			enBundle.profile.cvPdfUrl,
			...enBundle.contactLinks.filter((c) => c.kind === 'document').map((c) => c.href),
			...enBundle.softwareProjects.map((s) => s.screenshot.src),
			...enBundle.projects.map((p) => p.image?.src ?? '').filter(Boolean),
			...enBundle.projects.flatMap((p) => p.localVideos?.flatMap((v) => [v.src, v.poster]) ?? []),
			...Object.values(enBundle.sectionPhotos).flatMap((p) => [p.thumbSrc, p.src])
		];
		for (const p of assetPaths) {
			expect(p.startsWith('./'), p).toBe(true);
		}
	});

	it('wires localized CV PDFs consistently in IT and EN bundles', () => {
		expect(itBundle.profile.cvPdfUrl).toBe('./cv/CV_Emanuele_Valente_2026.pdf');
		expect(enBundle.profile.cvPdfUrl).toBe('./cv/CV_Emanuele_Valente_2026_EN.pdf');
		expect(itBundle.contactLinks.find((c) => c.id === 'cl-cv')?.href).toBe(
			itBundle.profile.cvPdfUrl
		);
		expect(enBundle.contactLinks.find((c) => c.id === 'cl-cv')?.href).toBe(
			enBundle.profile.cvPdfUrl
		);
	});
});
