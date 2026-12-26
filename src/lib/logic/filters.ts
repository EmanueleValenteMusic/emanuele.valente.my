import type { ConcertCategory, ConcertItem } from '$lib/types/content';

export type ConcertFilter = 'all' | ConcertCategory;

export type ConcertYearGroup = {
	year: number;
	items: ConcertItem[];
};

export function sortConcertsDesc(items: ConcertItem[]): ConcertItem[] {
	return [...items].sort((a, b) => {
		const dateCmp = b.date.localeCompare(a.date);
		if (dateCmp !== 0) return dateCmp;
		return a.title.localeCompare(b.title, 'it');
	});
}

export function filterConcerts(
	items: ConcertItem[],
	category: ConcertFilter,
	query = ''
): ConcertItem[] {
	const normalizedQuery = query.trim().toLowerCase();
	return items.filter((item) => {
		if (category !== 'all' && item.category !== category) return false;
		if (!normalizedQuery) return true;
		const haystack = [item.title, item.venue, item.city, item.withArtists ?? '', item.note ?? '']
			.join(' ')
			.toLowerCase();
		return haystack.includes(normalizedQuery);
	});
}

export function groupConcertsByYear(items: ConcertItem[]): ConcertYearGroup[] {
	const sorted = sortConcertsDesc(items);
	const map = new Map<number, ConcertItem[]>();
	for (const item of sorted) {
		const bucket = map.get(item.year);
		if (bucket) {
			bucket.push(item);
		} else {
			map.set(item.year, [item]);
		}
	}
	return [...map.entries()]
		.sort(([a], [b]) => b - a)
		.map(([year, groupItems]) => ({ year, items: groupItems }));
}

export function formatConcertDate(date: string): string {
	const parts = date.split('-');
	if (parts.length === 3 && parts[2] && parts[1]) {
		return `${parts[2]}/${parts[1]}`;
	}
	if (parts.length === 2 && parts[1]) {
		return `${parts[1]}/${parts[0]}`;
	}
	return parts[0] ?? date;
}
