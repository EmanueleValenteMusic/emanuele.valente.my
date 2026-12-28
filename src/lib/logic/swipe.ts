export type SwipeDirection = 'next' | 'prev' | null;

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

export function getAdjacentIndices(activeIndex: number, total: number): number[] {
	if (total <= 1) return [];
	const prevIndex = (activeIndex - 1 + total) % total;
	const nextIndex = (activeIndex + 1) % total;
	return prevIndex === nextIndex ? [nextIndex] : [prevIndex, nextIndex];
}
