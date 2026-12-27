import { describe, expect, it } from 'vitest';
import { concerts } from '../src/lib/data/concerts';
import { contactLinks } from '../src/lib/data/contacts';
import { education, workshops } from '../src/lib/data/education';
import { concertLivePhotos, sectionPhotos } from '../src/lib/data/live-photos';
import { nogConcerts } from '../src/lib/data/nog-concerts';
import { photos } from '../src/lib/data/photography';
import { profile } from '../src/lib/data/profile';
import { projects } from '../src/lib/data/projects';
import { softwareProjects } from '../src/lib/data/software';
import { teachingRoles } from '../src/lib/data/teaching';
import { tvbConcerts } from '../src/lib/data/tvb-concerts';
import { youtubeVideos } from '../src/lib/data/youtube';
import { isValidYouTubeId } from '../src/lib/logic/youtube';

describe('data integrity', () => {
	it('keeps unique IDs across every collection', () => {
		const collections: { name: string; items: { id: string }[] }[] = [
			{ name: 'education', items: education },
			{ name: 'workshops', items: workshops },
			{ name: 'teachingRoles', items: teachingRoles },
			{ name: 'projects', items: projects },
			{ name: 'nogConcerts', items: nogConcerts },
			{ name: 'concerts', items: concerts },
			{ name: 'softwareProjects', items: softwareProjects },
			{ name: 'photos', items: photos },
			{ name: 'youtubeVideos', items: youtubeVideos }
		];
		for (const col of collections) {
			const ids = col.items.map((x) => x.id);
			expect(new Set(ids).size, `duplicate id in ${col.name}`).toBe(ids.length);
		}
	});

	it('includes A-30 certification at 2nd position and clickable links on all education/teaching items', () => {
		expect(education[1]?.id).toBe('edu-a30-paganini');
		expect(workshops.find((w) => w.id === 'ws-tetracordo')?.url).toBe(
			'https://www.tetracordojazz.org/home'
		);
		expect(teachingRoles.find((t) => t.id === 'teach-iji')?.url).toBe(
			'https://www.facebook.com/centrojazzgenova/?locale=it_IT'
		);
		for (const e of education) expect(Boolean(e.url), e.id).toBe(true);
		for (const w of workshops) expect(Boolean(w.url), w.id).toBe(true);
		for (const t of teachingRoles) expect(Boolean(t.url), t.id).toBe(true);
	});

	it('contains exactly 8 YouTube videos (3 oldest removed)', () => {
		expect(youtubeVideos.length).toBe(8);
		for (const v of youtubeVideos) {
			expect(isValidYouTubeId(v.id)).toBe(true);
		}
	});

	it('includes media on every project and screenshot on every software app', () => {
		for (const p of projects) {
			const hasMedia = Boolean(p.image?.src || p.youtubeVideos?.length || p.localVideos?.length);
			expect(hasMedia, p.id).toBe(true);
		}
		for (const s of softwareProjects) expect(Boolean(s.screenshot?.src), s.id).toBe(true);
	});

	it('includes the Truffle Valley Boys and orchestral Nuova Orchestra Genovese archives', () => {
		expect(tvbConcerts.length).toBeGreaterThanOrEqual(280);
		expect(nogConcerts.length).toBe(11);
		expect(concerts.length).toBeGreaterThanOrEqual(tvbConcerts.length + nogConcerts.length + 86);
	});

	it('contains 221 categorized photography items with thumb and full paths', () => {
		expect(photos.length).toBe(221);
		for (const p of photos) {
			expect(p.thumbSrc.startsWith('./images/photography/thumbs/')).toBe(true);
			expect(p.src.startsWith('./images/photography/full/')).toBe(true);
			expect(p.width).toBeGreaterThan(0);
			expect(p.height).toBeGreaterThan(0);
		}
	});

	it('uses relative ./ asset paths for GitHub Pages subpath compatibility', () => {
		const localPaths: string[] = [
			profile.portraitSrc,
			profile.cvPdfUrl,
			...contactLinks.filter((c) => c.kind === 'document').map((c) => c.href),
			...softwareProjects.map((s) => s.screenshot?.src ?? '').filter(Boolean),
			...projects.map((p) => p.image?.src ?? '').filter(Boolean),
			...projects.flatMap((p) => p.localVideos?.flatMap((v) => [v.src, v.poster]) ?? []),
			...Object.values(sectionPhotos).flatMap((p) => [p.thumbSrc, p.src]),
			...concertLivePhotos.flatMap((p) => [p.thumbSrc, p.src]),
			...photos.flatMap((p) => [p.thumbSrc, p.src])
		];
		for (const assetPath of localPaths) {
			expect(assetPath.startsWith('./'), `expected relative path, got: ${assetPath}`).toBe(true);
		}
	});

	it('contains 5 section photos and 28 concert live photos from foto/', () => {
		expect(Object.keys(sectionPhotos).sort()).toEqual([
			'biografia',
			'contatti',
			'didattica',
			'formazione',
			'progetti'
		]);
		expect(concertLivePhotos.length).toBe(28);
		const allIds = [
			...Object.values(sectionPhotos).map((p) => p.id),
			...concertLivePhotos.map((p) => p.id)
		];
		expect(new Set(allIds).size).toBe(33);
	});

	it('keeps concert years coherent with date strings', () => {
		for (const c of concerts) {
			expect(c.date.startsWith(String(c.year)), `${c.id}: ${c.date} vs ${c.year}`).toBe(true);
		}
	});
});
