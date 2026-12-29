export type SwipeDirection = 'next' | 'prev' | null;

export type CarouselIndices = {
	prev: number;
	current: number;
	next: number;
};

const MIN_DISTANCE_PX = 48;
const FLICK_MIN_DISTANCE_PX = 24;
const FLICK_MAX_DURATION_MS = 260;
const AXIS_LOCK_RATIO = 1.15;

export function evaluateSwipe(dx: number, dy: number, durationMs: number): SwipeDirection {
	const absX = Math.abs(dx);
	const absY = Math.abs(dy);

	if (absX <= absY * AXIS_LOCK_RATIO) {
		return null;
	}

	const isLongSwipe = absX >= MIN_DISTANCE_PX;
	const isFastFlick = absX >= FLICK_MIN_DISTANCE_PX && durationMs <= FLICK_MAX_DURATION_MS;

	if (!isLongSwipe && !isFastFlick) {
		return null;
	}

	return dx < 0 ? 'next' : 'prev';
}

export function clampDragOffset(dx: number, stageWidth: number): number {
	if (stageWidth <= 0) return dx;
	return Math.max(-stageWidth, Math.min(stageWidth, dx));
}

export function getAdjacentIndices(activeIndex: number, total: number): number[] {
	if (total <= 1) return [];
	const prevIndex = (activeIndex - 1 + total) % total;
	const nextIndex = (activeIndex + 1) % total;
	return prevIndex === nextIndex ? [nextIndex] : [prevIndex, nextIndex];
}

export function getCarouselIndices(activeIndex: number, total: number): CarouselIndices | null {
	if (total <= 1) return null;
	return {
		prev: (activeIndex - 1 + total) % total,
		current: activeIndex,
		next: (activeIndex + 1) % total
	};
}

export function getPreloadIndices(activeIndex: number, total: number): number[] {
	if (total <= 3) return [];
	const prev2 = (activeIndex - 2 + total) % total;
	const next2 = (activeIndex + 2) % total;
	return prev2 === next2 ? [next2] : [prev2, next2];
}
