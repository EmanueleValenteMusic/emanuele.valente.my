import { describe, expect, it } from 'vitest';
import {
	filterConcerts,
	formatConcertDate,
	groupConcertsByYear,
	sortConcertsDesc
} from '../src/lib/logic/filters';
import type { ConcertItem } from '../src/lib/types/content';

const sample: ConcertItem[] = [
	{
		id: 'a',
		date: '2026-10-10',
		year: 2026,
		title: 'Susanna Massetti 4et',
		venue: 'Johnny Răducanu Festival',
		city: 'Brăila',
		category: 'festival'
	},
	{
		id: 'b',
		date: '2026-03-28',
		year: 2026,
		title: 'Tom Kirkpatrick 5et',
		venue: 'Count Basie',
		city: 'Genova',
		category: 'jazz'
	},
	{
		id: 'c',
		date: '2025-07-04',
		year: 2025,
		title: 'The Truffle Valley Boys',
		venue: 'Rotterdam Bluegrass Festival',
		city: 'Rotterdam',
		category: 'bluegrass'
	}
];

describe('filters', () => {
	it('sorts concerts descending by ISO date', () => {
		const sorted = sortConcertsDesc(sample);
		expect(sorted.map((c) => c.id)).toEqual(['a', 'b', 'c']);
	});

	it('filters by category and search query', () => {
		expect(filterConcerts(sample, 'jazz').map((c) => c.id)).toEqual(['b']);
		expect(filterConcerts(sample, 'all', 'rotterdam').map((c) => c.id)).toEqual(['c']);
		expect(filterConcerts(sample, 'bluegrass', 'genova')).toEqual([]);
	});

	it('groups concerts by year descending', () => {
		const groups = groupConcertsByYear(sample);
		expect(groups.map((g) => g.year)).toEqual([2026, 2025]);
		expect(groups[0]?.items.length).toBe(2);
		expect(groups[1]?.items.length).toBe(1);
	});

	it('formats full, partial, and year-only dates', () => {
		expect(formatConcertDate('2026-10-07')).toBe('07/10');
		expect(formatConcertDate('2026-09')).toBe('09/2026');
		expect(formatConcertDate('2019')).toBe('2019');
	});
});
