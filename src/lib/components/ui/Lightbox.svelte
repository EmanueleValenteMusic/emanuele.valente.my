<script module lang="ts">
	export type LightboxImage = {
		src: string;
		alt: string;
		label?: string;
		caption?: string;
	};
</script>

<script lang="ts">
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import {
		clampDragOffset,
		evaluateSwipe,
		getCarouselIndices,
		getPreloadIndices
	} from '$lib/logic/swipe';

	type Props = {
		items: LightboxImage[];
		activeIndex: number | null;
		ui?: UiStrings;
		onClose: () => void;
		onSelect?: (index: number) => void;
	};

	type SettleTarget = 'prev' | 'next' | 'cancel';

	let { items, activeIndex, ui = itUi, onClose, onSelect }: Props = $props();

	let current = $derived(activeIndex !== null ? (items[activeIndex] ?? null) : null);
	let hasMultiple = $derived(items.length > 1 && Boolean(onSelect));
	let carousel = $derived(
		activeIndex !== null && hasMultiple ? getCarouselIndices(activeIndex, items.length) : null
	);
	let slides = $derived(
		carousel
			? [
					{ key: 'prev', item: items[carousel.prev] },
					{ key: 'current', item: items[carousel.current] },
					{ key: 'next', item: items[carousel.next] }
				]
			: []
	);

	let closeBtn = $state<HTMLButtonElement | null>(null);
	let stageEl = $state<HTMLDivElement | null>(null);
	let trackEl = $state<HTMLDivElement | null>(null);

	let dragX = $state(0);
	let settleTarget = $state<SettleTarget | null>(null);
	let stageWidth = $state(0);
	let isDragging = $state(false);
	let chromeHidden = $derived(isDragging || settleTarget !== null);

	let startX = 0;
	let startY = 0;
	let lastDy = 0;
	let startTime = 0;
	let axis: 'none' | 'x' | 'y' = 'none';
	let tracking = false;
	let settleTimer: number | null = null;

	let trackTransform = $derived.by(() => {
		if (settleTarget === 'next') return 'translate3d(-200%, 0, 0)';
		if (settleTarget === 'prev') return 'translate3d(0%, 0, 0)';
		if (settleTarget === 'cancel') return 'translate3d(-100%, 0, 0)';
		if (dragX !== 0) return `translate3d(calc(-100% + ${dragX}px), 0, 0)`;
		return 'translate3d(-100%, 0, 0)';
	});

	function isViewportZoomed(): boolean {
		return (window.visualViewport?.scale ?? 1) > 1.05;
	}

	function prefersReducedMotion(): boolean {
		return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	}

	function clearSettleTimer() {
		if (settleTimer !== null) {
			window.clearTimeout(settleTimer);
			settleTimer = null;
		}
	}

	function resetDrag() {
		tracking = false;
		axis = 'none';
		lastDy = 0;
		isDragging = false;
		dragX = 0;
	}

	function commitSettle() {
		clearSettleTimer();
		const target = settleTarget;
		settleTarget = null;
		resetDrag();
		if (activeIndex === null || !hasMultiple || !onSelect) return;
		if (target === 'next') {
			onSelect((activeIndex + 1) % items.length);
		} else if (target === 'prev') {
			onSelect((activeIndex - 1 + items.length) % items.length);
		}
	}

	function startSettle(target: SettleTarget) {
		if (activeIndex === null || !hasMultiple || !onSelect) return;
		if (settleTarget !== null) {
			commitSettle();
		}
		if (prefersReducedMotion()) {
			if (target === 'next') onSelect((activeIndex + 1) % items.length);
			else if (target === 'prev') onSelect((activeIndex - 1 + items.length) % items.length);
			resetDrag();
			return;
		}
		settleTarget = target;
		clearSettleTimer();
		settleTimer = window.setTimeout(commitSettle, 280);
	}

	function handleTrackTransitionEnd(e: TransitionEvent) {
		if (e.target !== trackEl || e.propertyName !== 'transform') return;
		if (settleTarget === null) return;
		commitSettle();
	}

	function prev() {
		if (activeIndex === null || !hasMultiple || !onSelect) return;
		startSettle('prev');
	}

	function next() {
		if (activeIndex === null || !hasMultiple || !onSelect) return;
		startSettle('next');
	}

	function handleKeydown(e: KeyboardEvent) {
		if (activeIndex === null) return;
		if (e.key === 'Escape') {
			e.preventDefault();
			onClose();
		} else if (e.key === 'ArrowLeft' && hasMultiple) {
			e.preventDefault();
			prev();
		} else if (e.key === 'ArrowRight' && hasMultiple) {
			e.preventDefault();
			next();
		}
	}

	$effect(() => {
		const el = stageEl;
		if (!el || !hasMultiple || !onSelect) return;

		const onTouchStart = (e: TouchEvent) => {
			if (e.touches.length !== 1 || isViewportZoomed()) {
				if (isDragging && dragX !== 0) startSettle('cancel');
				else resetDrag();
				return;
			}
			if (settleTarget !== null) {
				commitSettle();
			}
			const touch = e.touches[0];
			if (!touch) return;
			stageWidth = el.clientWidth || window.innerWidth;
			startX = touch.clientX;
			startY = touch.clientY;
			lastDy = 0;
			startTime = performance.now();
			axis = 'none';
			tracking = true;
			isDragging = false;
			dragX = 0;
		};

		const onTouchMove = (e: TouchEvent) => {
			if (!tracking) return;
			if (e.touches.length > 1 || isViewportZoomed()) {
				resetDrag();
				return;
			}
			const touch = e.touches[0];
			if (!touch) return;
			const dx = touch.clientX - startX;
			const dy = touch.clientY - startY;
			lastDy = dy;

			if (axis === 'none' && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
				axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
			}

			if (axis === 'x') {
				e.preventDefault();
				isDragging = true;
				dragX = clampDragOffset(dx, stageWidth);
			}
		};

		const onTouchEnd = () => {
			if (!tracking) return;
			const shouldEval = axis === 'x';
			const dx = dragX;
			const dy = lastDy;
			const durationMs = performance.now() - startTime;
			tracking = false;
			axis = 'none';
			isDragging = false;

			if (shouldEval) {
				const dir = evaluateSwipe(dx, dy, durationMs);
				if (dir === 'next') startSettle('next');
				else if (dir === 'prev') startSettle('prev');
				else if (dx !== 0) startSettle('cancel');
				else dragX = 0;
			} else {
				dragX = 0;
			}
		};

		const onTouchCancel = () => {
			if (isDragging && dragX !== 0) {
				tracking = false;
				axis = 'none';
				isDragging = false;
				startSettle('cancel');
			} else {
				resetDrag();
			}
		};

		el.addEventListener('touchstart', onTouchStart, { passive: true });
		el.addEventListener('touchmove', onTouchMove, { passive: false });
		el.addEventListener('touchend', onTouchEnd, { passive: true });
		el.addEventListener('touchcancel', onTouchCancel, { passive: true });

		return () => {
			el.removeEventListener('touchstart', onTouchStart);
			el.removeEventListener('touchmove', onTouchMove);
			el.removeEventListener('touchend', onTouchEnd);
			el.removeEventListener('touchcancel', onTouchCancel);
		};
	});

	$effect(() => {
		if (activeIndex === null || !hasMultiple) return;
		for (const idx of getPreloadIndices(activeIndex, items.length)) {
			const src = items[idx]?.src;
			if (!src) continue;
			const preloader = new Image();
			preloader.src = src;
		}
	});

	$effect(() => {
		if (activeIndex !== null) {
			const prevOverflow = document.body.style.overflow;
			document.body.style.overflow = 'hidden';
			closeBtn?.focus();
			return () => {
				document.body.style.overflow = prevOverflow;
				clearSettleTimer();
				settleTarget = null;
				resetDrag();
			};
		}
	});
</script>

<svelte:window onkeydown={handleKeydown} />

{#if current && activeIndex !== null}
	<div
		class="lightbox"
		role="dialog"
		aria-modal="true"
		aria-label={current.label
			? `${ui.lightbox.imageLabelPrefix} ${current.label}`
			: ui.lightbox.dialogFallback}
	>
		<button
			type="button"
			class="lightbox-backdrop"
			aria-label={ui.lightbox.closePreview}
			onclick={onClose}
		></button>
		<div class="lightbox-inner">
			<div class={['lightbox-top caps tnum', chromeHidden && 'chrome-hidden']}>
				<span>{current.label ?? ''}</span>
				<button bind:this={closeBtn} type="button" class="lb-btn" onclick={onClose}>
					{ui.lightbox.closeButton}
				</button>
			</div>

			<div bind:this={stageEl} class={['lightbox-stage', hasMultiple && 'swipeable']}>
				{#if hasMultiple && carousel}
					<div
						bind:this={trackEl}
						class={['carousel-track', settleTarget !== null && 'settling']}
						style:transform={trackTransform}
						ontransitionend={handleTrackTransitionEnd}
					>
						{#each slides as slide (slide.key)}
							<div class="carousel-slide" aria-hidden={slide.key !== 'current'}>
								{#if slide.item}
									<img
										src={slide.item.src}
										alt={slide.key === 'current' ? slide.item.alt : ''}
										draggable={false}
									/>
								{/if}
							</div>
						{/each}
					</div>
				{:else}
					<img class="single-img" src={current.src} alt={current.alt} draggable={false} />
				{/if}
			</div>

			<div class={['lightbox-bottom', chromeHidden && 'chrome-hidden']}>
				<div class="lb-meta">
					{#if current.caption}
						<span class="lb-info">{current.caption}</span>
					{/if}
				</div>
				{#if hasMultiple}
					<div class="lb-nav tnum">
						<button type="button" class="lb-btn" onclick={prev} aria-label={ui.lightbox.prevPhoto}>
							[ ← ]
						</button>
						<span>
							{String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
						</span>
						<button type="button" class="lb-btn" onclick={next} aria-label={ui.lightbox.nextPhoto}>
							[ → ]
						</button>
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}

<style>
	.lightbox {
		position: fixed;
		inset: 0;
		height: 100dvh;
		z-index: var(--z-lightbox);
		display: flex;
		justify-content: center;
		align-items: stretch;
		overscroll-behavior: contain;
		padding: max(var(--s-4), env(safe-area-inset-top))
			max(var(--s-4), env(safe-area-inset-right))
			max(var(--s-4), env(safe-area-inset-bottom))
			max(var(--s-4), env(safe-area-inset-left));
		color: #f7f6f2;
		animation: ev-fade var(--dur-fast) var(--ease-editorial);
	}

	.lightbox-backdrop {
		position: absolute;
		inset: 0;
		background: var(--lightbox-bg);
	}

	.lightbox-inner {
		position: relative;
		z-index: 1;
		width: min(1100px, 100%);
		height: 100%;
		display: flex;
		flex-direction: column;
		gap: var(--s-3);
	}

	.lightbox-top,
	.lightbox-bottom {
		flex: 0 0 auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--s-4);
		min-height: 36px;
		font-size: var(--text-xs);
		color: rgba(247, 246, 242, 0.78);
		opacity: 1;
		transition: opacity 240ms var(--ease-editorial) 60ms;
	}

	.lightbox-top.chrome-hidden,
	.lightbox-bottom.chrome-hidden {
		opacity: 0;
		transition: opacity 100ms ease-out 0ms;
	}

	.lightbox-stage {
		position: relative;
		flex: 1 1 0;
		width: 100%;
		min-height: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.lightbox-stage.swipeable {
		touch-action: pan-y pinch-zoom;
	}

	.carousel-track {
		display: flex;
		width: 100%;
		height: 100%;
		will-change: transform;
		transition: none;
	}

	.carousel-track.settling {
		transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.carousel-slide {
		flex: 0 0 100%;
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		padding-inline: 8px;
	}

	.carousel-slide img,
	.single-img {
		max-width: 100%;
		max-height: 100%;
		width: auto;
		height: auto;
		object-fit: contain;
		border: 1px solid rgba(247, 246, 242, 0.2);
		user-select: none;
		-webkit-user-select: none;
		-webkit-user-drag: none;
	}

	.lb-meta {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-2) var(--s-4);
	}

	.lb-nav {
		display: inline-flex;
		align-items: center;
		gap: var(--s-2);
		white-space: nowrap;
	}

	.lb-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 36px;
		min-width: 36px;
		color: #f7f6f2;
		padding: 6px 10px;
		font-size: var(--text-xs);
		-webkit-tap-highlight-color: transparent;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.lb-btn:hover,
	.lb-btn:focus-visible {
		color: #ea6a38;
	}
</style>
