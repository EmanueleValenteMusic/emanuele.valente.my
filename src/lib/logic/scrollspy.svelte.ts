import { browser } from '$app/environment';
import type { SectionId } from '$lib/types/navigation';

export function createScrollSpy(ids: SectionId[]) {
	let activeId = $state<SectionId>(ids[0] ?? 'biografia');

	function observe(): () => void {
		if (!browser || ids.length === 0) return () => {};

		const elements = ids
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0) return () => {};

		let rafId: number | null = null;

		const updateActive = () => {
			rafId = null;
			const marker = window.innerHeight * 0.35;
			let current = elements[0]?.id as SectionId | undefined;
			for (const el of elements) {
				if (el.getBoundingClientRect().top <= marker) {
					current = el.id as SectionId;
				}
			}
			// If scrolled to very bottom, highlight last section
			if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
				current = elements[elements.length - 1]?.id as SectionId | undefined;
			}
			if (current) {
				activeId = current;
			}
		};

		const onScroll = () => {
			if (rafId === null) {
				rafId = window.requestAnimationFrame(updateActive);
			}
		};

		updateActive();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });

		return () => {
			if (rafId !== null) window.cancelAnimationFrame(rafId);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	}

	function setActive(id: SectionId) {
		activeId = id;
	}

	return {
		get activeId() {
			return activeId;
		},
		observe,
		setActive
	};
}
