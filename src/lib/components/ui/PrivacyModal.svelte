<script lang="ts">
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import { decodeEmail, openMailClient } from '$lib/logic/email';

	type Props = {
		open: boolean;
		ui?: UiStrings;
		onClose: () => void;
	};

	let { open, ui = itUi, onClose }: Props = $props();
	let closeBtn = $state<HTMLButtonElement | null>(null);
	let contactEmail = $derived(open ? decodeEmail() : '');

	function handleKeydown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') {
			e.preventDefault();
			onClose();
		}
	}

	$effect(() => {
		if (open) {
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

{#if open}
	<div
		class="privacy-modal"
		role="dialog"
		aria-modal="true"
		aria-labelledby="privacy-modal-title"
	>
		<button
			type="button"
			class="privacy-backdrop"
			aria-label={ui.privacy.closeAria}
			onclick={onClose}
		></button>

		<div class="privacy-dialog">
			<header class="privacy-head">
				<div>
					<h2 id="privacy-modal-title" class="privacy-title caps">{ui.privacy.title}</h2>
					<p class="privacy-subtitle muted">{ui.privacy.subtitle}</p>
				</div>
				<button bind:this={closeBtn} type="button" class="privacy-close" onclick={onClose}>
					{ui.privacy.closeButton}
				</button>
			</header>

			<div class="privacy-body">
				{#each ui.privacy.sections as section (section.heading)}
					<section class="privacy-section">
						<h3 class="privacy-heading caps">{section.heading}</h3>
						{#each section.paragraphs as para}
							<p class="privacy-text muted">{para}</p>
						{/each}
					</section>
				{/each}
			</div>

			<footer class="privacy-foot">
				<span class="privacy-updated muted tnum">{ui.privacy.updatedLabel}</span>
				<button type="button" class="ev-btn ev-btn--ghost" onclick={openMailClient}>
					{ui.privacy.contactAction}
				</button>
				{#if contactEmail}
					<span class="privacy-email muted">{contactEmail}</span>
				{/if}
			</footer>
		</div>
	</div>
{/if}

<style>
	.privacy-modal {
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
		animation: ev-fade var(--dur-fast) var(--ease-editorial);
	}

	.privacy-backdrop {
		position: absolute;
		inset: 0;
		background: rgba(10, 10, 9, 0.72);
	}

	.privacy-dialog {
		position: relative;
		z-index: 1;
		width: min(680px, 100%);
		max-height: 88dvh;
		display: flex;
		flex-direction: column;
		border: 1px solid var(--border-strong);
		background: var(--bg);
		color: var(--ink);
	}

	.privacy-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--s-4);
		padding: var(--s-4) var(--s-6);
		border-bottom: 1px solid var(--border);
		background: var(--bg-elevated);
	}

	.privacy-title {
		font-size: var(--text-md);
		font-weight: 600;
		line-height: 1.3;
	}

	.privacy-subtitle {
		font-size: var(--text-xs);
		margin-top: 3px;
		line-height: 1.4;
	}

	.privacy-close {
		flex-shrink: 0;
		min-height: 36px;
		padding: 6px 8px;
		font-size: var(--text-xs);
		color: var(--ink-muted);
		white-space: nowrap;
		-webkit-tap-highlight-color: transparent;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.privacy-close:hover,
	.privacy-close:focus-visible {
		color: var(--accent);
	}

	.privacy-body {
		padding: var(--s-6);
		overflow-y: auto;
		overscroll-behavior: contain;
		display: flex;
		flex-direction: column;
		gap: var(--s-6);
	}

	.privacy-section {
		display: flex;
		flex-direction: column;
		gap: var(--s-2);
	}

	.privacy-heading {
		font-size: var(--text-xs);
		font-weight: 600;
		color: var(--accent);
	}

	.privacy-text {
		font-size: var(--text-sm);
		line-height: 1.65;
	}

	.privacy-foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--s-2) var(--s-4);
		padding: var(--s-4) var(--s-6);
		border-top: 1px dotted var(--border);
		background: var(--bg-elevated);
	}

	.privacy-updated,
	.privacy-email {
		font-size: var(--text-xs);
	}

	.privacy-email {
		width: 100%;
	}

	@media (max-width: 520px) {
		.privacy-head,
		.privacy-body,
		.privacy-foot {
			padding-inline: var(--s-4);
		}
	}
</style>
