import { describe, expect, it } from 'vitest';
import {
	clampDragOffset,
	evaluateSwipe,
	getAdjacentIndices,
	getCarouselIndices,
	getPreloadIndices
} from '../src/lib/logic/swipe';

describe('swipe helpers', () => {
	it('detects left swipe as next and right swipe as prev', () => {
		expect(evaluateSwipe(-90, 8, 300)).toBe('next');
		expect(evaluateSwipe(90, -10, 300)).toBe('prev');
	});

	it('detects short fast flicks', () => {
		expect(evaluateSwipe(-30, 5, 180)).toBe('next');
		expect(evaluateSwipe(28, 4, 200)).toBe('prev');
		expect(evaluateSwipe(-30, 5, 420)).toBeNull();
	});

	it('ignores vertical scrolling, diagonal drags, and small jitter', () => {
		expect(evaluateSwipe(-12, 2, 120)).toBeNull();
		expect(evaluateSwipe(-20, 80, 200)).toBeNull();
		expect(evaluateSwipe(-50, 50, 200)).toBeNull();
	});

	it('clamps drag offset to stage width', () => {
		expect(clampDragOffset(-500, 360)).toBe(-360);
		expect(clampDragOffset(500, 360)).toBe(360);
		expect(clampDragOffset(120, 360)).toBe(120);
		expect(clampDragOffset(-120, 0)).toBe(-120);
	});

	it('computes wrapped adjacent indices without duplicates', () => {
		expect(getAdjacentIndices(0, 1)).toEqual([]);
		expect(getAdjacentIndices(0, 0)).toEqual([]);
		expect(getAdjacentIndices(0, 2)).toEqual([1]);
		expect(getAdjacentIndices(0, 5)).toEqual([4, 1]);
		expect(getAdjacentIndices(4, 5)).toEqual([3, 0]);
		expect(getAdjacentIndices(2, 5)).toEqual([1, 3]);
	});

	it('computes 3-slide carousel indices with wrap-around', () => {
		expect(getCarouselIndices(0, 0)).toBeNull();
		expect(getCarouselIndices(0, 1)).toBeNull();
		expect(getCarouselIndices(0, 2)).toEqual({ prev: 1, current: 0, next: 1 });
		expect(getCarouselIndices(0, 5)).toEqual({ prev: 4, current: 0, next: 1 });
		expect(getCarouselIndices(4, 5)).toEqual({ prev: 3, current: 4, next: 0 });
		expect(getCarouselIndices(2, 5)).toEqual({ prev: 1, current: 2, next: 3 });
	});

	it('computes outer preload indices (-2, +2) beyond mounted carousel slides', () => {
		expect(getPreloadIndices(0, 2)).toEqual([]);
		expect(getPreloadIndices(0, 3)).toEqual([]);
		expect(getPreloadIndices(0, 4)).toEqual([2]);
		expect(getPreloadIndices(0, 6)).toEqual([4, 2]);
		expect(getPreloadIndices(5, 6)).toEqual([3, 1]);
	});
});
