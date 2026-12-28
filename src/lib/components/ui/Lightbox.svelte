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
	import { evaluateSwipe, getAdjacentIndices } from '$lib/logic/swipe';

	type Props = {
		items: LightboxImage[];
		activeIndex: number | null;
		ui?: UiStrings;
		onClose: () => void;
		onSelect?: (index: number) => void;
	};

	let { items, activeIndex, ui = itUi, onClose, onSelect }: Props = $props();

	let current = $derived(activeIndex !== null ? (items[activeIndex] ?? null) : null);
	let hasMultiple = $derived(items.length > 1);
	let closeBtn = $state<HTMLButtonElement | null>(null);
	let stageEl = $state<HTMLDivElement | null>(null);

	let dragX = $state(0);
	let isDragging = $state(false);

	let startX = 0;
	let startY = 0;
	let lastDy = 0;
	let startTime = 0;
	let axis: 'none' | 'x' | 'y' = 'none';
	let tracking = false;

	function isViewportZoomed(): boolean {
		return (window.visualViewport?.scale ?? 1) > 1.05;
	}

	function resetDrag() {
		tracking = false;
		axis = 'none';
		lastDy = 0;
		isDragging = false;
		dragX = 0;
	}

	function prev() {
		if (activeIndex === null || !hasMultiple || !onSelect) return;
		onSelect((activeIndex - 1 + items.length) % items.length);
	}

	function next() {
		if (activeIndex === null || !hasMultiple || !onSelect) return;
		onSelect((activeIndex + 1) % items.length);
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
				resetDrag();
				return;
			}
			const touch = e.touches[0];
			if (!touch) return;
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
				dragX = dx;
			}
		};

		const onTouchEnd = () => {
			if (!tracking) return;
			const shouldEval = axis === 'x';
			const dx = dragX;
			const dy = lastDy;
			const durationMs = performance.now() - startTime;
			resetDrag();

			if (shouldEval) {
				const dir = evaluateSwipe(dx, dy, durationMs);
				if (dir === 'next') next();
				else if (dir === 'prev') prev();
			}
		};

		const onTouchCancel = () => {
			resetDrag();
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
		for (const idx of getAdjacentIndices(activeIndex, items.length)) {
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
			<div class="lightbox-top caps tnum">
				<span>{current.label ?? ''}</span>
				<button bind:this={closeBtn} type="button" class="lb-btn" onclick={onClose}>
					{ui.lightbox.closeButton}
				</button>
			</div>

			<div bind:this={stageEl} class={['lightbox-stage', hasMultiple && 'swipeable']}>
				<img
					src={current.src}
					alt={current.alt}
					class={isDragging ? 'dragging' : undefined}
					style:transform={dragX !== 0 ? `translate3d(${dragX}px, 0, 0)` : undefined}
					draggable={false}
				/>
			</div>

			<div class="lightbox-bottom">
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
		z-index: var(--z-lightbox);
		display: grid;
		place-items: center;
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
		max-height: 94dvh;
		display: flex;
		flex-direction: column;
		gap: var(--s-3);
	}

	.lightbox-top,
	.lightbox-bottom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--s-4);
		font-size: var(--text-xs);
		color: rgba(247, 246, 242, 0.78);
	}

	.lightbox-stage {
		display: grid;
		place-items: center;
		min-height: 0;
		overflow: hidden;
	}

	.lightbox-stage.swipeable {
		touch-action: pan-y pinch-zoom;
	}

	.lightbox-stage img {
		max-height: 78dvh;
		width: auto;
		height: auto;
		object-fit: contain;
		border: 1px solid rgba(247, 246, 242, 0.2);
		user-select: none;
		-webkit-user-select: none;
		-webkit-user-drag: none;
		transition: transform 180ms var(--ease-out-expo);
	}

	.lightbox-stage img.dragging {
		transition: none;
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
