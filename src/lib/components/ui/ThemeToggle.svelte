<script lang="ts">
	import type { ThemeMode } from '$lib/types/theme';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';

	type Props = {
		theme: ThemeMode;
		onToggle: () => void;
		compact?: boolean;
		ui?: UiStrings;
	};

	let { theme, onToggle, compact = false, ui = itUi }: Props = $props();
</script>

<button
	type="button"
	class={['theme-toggle caps', compact && 'compact']}
	onclick={onToggle}
	aria-label={theme === 'dark' ? ui.theme.toLightAria : ui.theme.toDarkAria}
	title={theme === 'dark' ? ui.theme.toLightTitle : ui.theme.toDarkTitle}
>
	<span class={['glyph', theme === 'dark' && 'flipped']} aria-hidden="true">◐</span>
	{#if !compact}
		<span>{theme === 'dark' ? ui.theme.toLightLabel : ui.theme.toDarkLabel}</span>
	{/if}
</button>

<style>
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 8px;
		font-size: var(--text-xs);
		color: var(--ink-muted);
		border: 1px solid transparent;
		transition:
			color var(--dur-fast) var(--ease-editorial),
			border-color var(--dur-fast) var(--ease-editorial);
	}

	.theme-toggle:hover,
	.theme-toggle:focus-visible {
		color: var(--accent);
		border-color: var(--accent);
	}

	.theme-toggle.compact {
		padding: 4px 6px;
	}

	.glyph {
		display: inline-block;
		font-size: 13px;
		line-height: 1;
		transition: transform var(--dur-fast) var(--ease-editorial);
	}

	.glyph.flipped {
		transform: rotate(180deg);
	}
</style>
