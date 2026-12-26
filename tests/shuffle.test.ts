import { describe, expect, it } from 'vitest';
import { shuffleArray } from '../src/lib/logic/shuffle';

describe('shuffleArray', () => {
	it('preserves all elements without mutating the source array', () => {
		const original = [1, 2, 3, 4, 5, 6];
		const shuffled = shuffleArray(original, () => 0.3);

		expect(original).toEqual([1, 2, 3, 4, 5, 6]);
		expect(shuffled).not.toBe(original);
		expect(shuffled.sort((a, b) => a - b)).toEqual(original);
	});

	it('produces deterministic permutation with a seeded rng', () => {
		const seq = [0.1, 0.7, 0.4, 0.9, 0.2];
		let idx = 0;
		const rng = () => seq[idx++ % seq.length] ?? 0;

		const a = shuffleArray(['a', 'b', 'c', 'd', 'e'], rng);
		idx = 0;
		const b = shuffleArray(['a', 'b', 'c', 'd', 'e'], rng);

		expect(a).toEqual(b);
		expect(a).not.toEqual(['a', 'b', 'c', 'd', 'e']);
	});
});
