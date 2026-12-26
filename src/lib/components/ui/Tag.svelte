<script lang="ts">
	type Props = {
		label: string;
		variant?: 'default' | 'accent' | 'inverted';
	};

	let { label, variant = 'default' }: Props = $props();
</script>

<span class="tag tag--{variant} caps">{label}</span>

<style>
	.tag {
		display: inline-flex;
		align-items: center;
		padding: 2px 7px;
		font-size: var(--text-xs);
		line-height: 1.35;
		border: 1px solid var(--border);
		color: var(--ink-muted);
		white-space: nowrap;
	}

	.tag--accent {
		border-color: var(--accent);
		color: var(--accent);
	}

	.tag--inverted {
		border-color: var(--inv-bg);
		background: var(--inv-bg);
		color: var(--inv-ink);
	}
</style>
