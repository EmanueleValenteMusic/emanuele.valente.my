import { describe, expect, it } from 'vitest';
import {
	getYouTubeEmbedUrl,
	getYouTubeThumbnailUrl,
	getYouTubeWatchUrl,
	isValidYouTubeId
} from '../src/lib/logic/youtube';

describe('youtube helpers', () => {
	it('validates 11-character YouTube IDs', () => {
		expect(isValidYouTubeId('O5_s7jEYNas')).toBe(true);
		expect(isValidYouTubeId('_osWiabptmI')).toBe(true);
		expect(isValidYouTubeId('short')).toBe(false);
		expect(isValidYouTubeId('invalid!id1')).toBe(false);
	});

	it('builds privacy-enhanced embed, thumbnail, and watch URLs', () => {
		expect(getYouTubeEmbedUrl('O5_s7jEYNas')).toBe(
			'https://www.youtube-nocookie.com/embed/O5_s7jEYNas?autoplay=1&rel=0'
		);
		expect(getYouTubeThumbnailUrl('O5_s7jEYNas')).toBe(
			'https://i.ytimg.com/vi/O5_s7jEYNas/hqdefault.jpg'
		);
		expect(getYouTubeWatchUrl('O5_s7jEYNas')).toBe('https://www.youtube.com/watch?v=O5_s7jEYNas');
	});

	it('throws on invalid IDs', () => {
		expect(() => getYouTubeEmbedUrl('bad')).toThrow();
	});
});
