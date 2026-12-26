<script lang="ts">
	import type { ThemeMode } from '$lib/types/theme';

	type Props = {
		theme: ThemeMode;
		onToggle: () => void;
		compact?: boolean;
	};

	let { theme, onToggle, compact = false }: Props = $props();
</script>

<button
	type="button"
	class={['theme-toggle caps', compact && 'compact']}
	onclick={onToggle}
	aria-label={theme === 'dark' ? 'Attiva tema chiaro' : 'Attiva tema scuro'}
	title={theme === 'dark' ? 'Passa a tema chiaro' : 'Passa a tema scuro'}
>
	<span class={['glyph', theme === 'dark' && 'flipped']} aria-hidden="true">◐</span>
	{#if !compact}
		<span>{theme === 'dark' ? 'light' : 'dark'}</span>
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
		color: var(--ink);
		border-color: var(--border);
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
