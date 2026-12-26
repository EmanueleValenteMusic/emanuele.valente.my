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
		if (activeIndex !== null) {
			const prevOverflow = document.body.style.overflow;
			document.body.style.overflow = 'hidden';
			closeBtn?.focus();
			return () => {
				document.body.style.overflow = prevOverflow;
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
		aria-label={current.label ? `${ui.lightbox.imageLabelPrefix} ${current.label}` : ui.lightbox.dialogFallback}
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

			<div class="lightbox-stage">
				<img src={current.src} alt={current.alt} />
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
		padding: var(--s-4);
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
	}

	.lightbox-stage img {
		max-height: 78dvh;
		width: auto;
		height: auto;
		object-fit: contain;
		border: 1px solid rgba(247, 246, 242, 0.2);
	}

	.lb-meta {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-2) var(--s-4);
	}

	.lb-nav {
		display: inline-flex;
		align-items: center;
		gap: var(--s-3);
		white-space: nowrap;
	}

	.lb-btn {
		color: #f7f6f2;
		padding: 4px 6px;
		font-size: var(--text-xs);
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.lb-btn:hover,
	.lb-btn:focus-visible {
		color: #ea6a38;
	}
</style>
