import { browser } from '$app/environment';
import type { SectionId } from '$lib/types/navigation';

export function createScrollSpy(ids: SectionId[]) {
	let activeId = $state<SectionId>(ids[0] ?? 'biografia');
	let locked = false;
	let unlockTimer: number | null = null;
	let fallbackTimer: number | null = null;
	let latestUpdate: (() => void) | null = null;

	function clearTimers() {
		if (unlockTimer !== null) {
			window.clearTimeout(unlockTimer);
			unlockTimer = null;
		}
		if (fallbackTimer !== null) {
			window.clearTimeout(fallbackTimer);
			fallbackTimer = null;
		}
	}

	function unlock(sync = false) {
		locked = false;
		if (browser) clearTimers();
		if (sync && latestUpdate) latestUpdate();
	}

	function observe(): () => void {
		if (!browser || ids.length === 0) return () => {};

		const elements = ids
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0) return () => {};

		let rafId: number | null = null;

		const updateActive = () => {
			rafId = null;
			if (locked) return;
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

		latestUpdate = updateActive;

		const onScroll = () => {
			if (locked) {
				if (fallbackTimer !== null) {
					window.clearTimeout(fallbackTimer);
					fallbackTimer = null;
				}
				if (unlockTimer !== null) window.clearTimeout(unlockTimer);
				unlockTimer = window.setTimeout(() => unlock(false), 180);
				return;
			}
			if (rafId === null) {
				rafId = window.requestAnimationFrame(updateActive);
			}
		};

		const onScrollEnd = () => {
			if (locked) unlock(false);
		};

		const onUserScrollIntent = () => {
			if (locked) unlock(false);
		};

		updateActive();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		window.addEventListener('scrollend', onScrollEnd, { passive: true });
		window.addEventListener('wheel', onUserScrollIntent, { passive: true });
		window.addEventListener('touchstart', onUserScrollIntent, { passive: true });

		return () => {
			if (rafId !== null) window.cancelAnimationFrame(rafId);
			clearTimers();
			latestUpdate = null;
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			window.removeEventListener('scrollend', onScrollEnd);
			window.removeEventListener('wheel', onUserScrollIntent);
			window.removeEventListener('touchstart', onUserScrollIntent);
		};
	}

	function setActive(id: SectionId) {
		activeId = id;
		if (!browser) return;
		locked = true;
		clearTimers();
		fallbackTimer = window.setTimeout(() => unlock(false), 1800);
	}

	return {
		get activeId() {
			return activeId;
		},
		observe,
		setActive
	};
}
