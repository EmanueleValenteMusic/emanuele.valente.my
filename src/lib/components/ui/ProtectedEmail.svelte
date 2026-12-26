<script lang="ts">
	import { copyToClipboard } from '$lib/logic/clipboard';
	import { decodeEmail, getMaskedEmailLabel, openMailClient } from '$lib/logic/email';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';

	type Props = {
		ui?: UiStrings;
	};

	let { ui = itUi }: Props = $props();

	let revealed = $state(false);
	let copied = $state(false);
	let resolvedAddress = $state('');
	let resetTimer: ReturnType<typeof setTimeout> | null = null;

	function reveal() {
		if (!revealed) {
			resolvedAddress = decodeEmail();
			revealed = true;
		}
	}

	async function handleCopy() {
		const addr = decodeEmail();
		resolvedAddress = addr;
		revealed = true;
		const ok = await copyToClipboard(addr);
		if (ok) {
			copied = true;
			if (resetTimer) clearTimeout(resetTimer);
			resetTimer = setTimeout(() => {
				copied = false;
			}, 1800);
		}
	}

	function handleOpen() {
		reveal();
		openMailClient();
	}
</script>

<div class="protected-email">
	<div class="email-display">
		{#if revealed}
			<span class="email-value" data-testid="revealed-email">{resolvedAddress}</span>
		{:else}
			<span class="email-masked muted">{getMaskedEmailLabel()}</span>
		{/if}
	</div>
	<div class="email-actions">
		{#if !revealed}
			<button type="button" class="ev-btn ev-btn--inv" onclick={reveal}>
				{ui.contacts.showEmail}
			</button>
		{/if}
		<button type="button" class="ev-btn" onclick={handleCopy}>
			{copied ? ui.contacts.copiedEmail : ui.contacts.copyEmail}
		</button>
		<button type="button" class="ev-btn ev-btn--ghost" onclick={handleOpen}>
			{ui.contacts.writeEmail}
		</button>
	</div>
</div>

<style>
	.protected-email {
		display: flex;
		flex-direction: column;
		gap: var(--s-3);
	}

	.email-display {
		font-size: var(--text-md);
		word-break: break-all;
	}

	.email-value {
		color: var(--ink);
		font-weight: 500;
	}

	.email-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-2);
	}
</style>
