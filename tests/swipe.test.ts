import { describe, expect, it } from 'vitest';
import { evaluateSwipe, getAdjacentIndices } from '../src/lib/logic/swipe';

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

	it('computes wrapped adjacent indices without duplicates', () => {
		expect(getAdjacentIndices(0, 1)).toEqual([]);
		expect(getAdjacentIndices(0, 0)).toEqual([]);
		expect(getAdjacentIndices(0, 2)).toEqual([1]);
		expect(getAdjacentIndices(0, 5)).toEqual([4, 1]);
		expect(getAdjacentIndices(4, 5)).toEqual([3, 0]);
		expect(getAdjacentIndices(2, 5)).toEqual([1, 3]);
	});
});
