<script lang="ts">
	type Props = {
		id: string;
		index: string;
		title: string;
		meta?: string;
	};

	let { id, index, title, meta }: Props = $props();
</script>

<div class="section-heading">
	<h2 id="heading-{id}" tabindex="-1" class="heading-title caps tnum">
		<span class="heading-index accent">{index}</span>
		<span class="heading-sep" aria-hidden="true">·</span>
		<span>{title}</span>
	</h2>
	{#if meta}
		<span class="heading-meta muted tnum">{meta}</span>
	{/if}
</div>

<style>
	.section-heading {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--s-4);
		padding-top: var(--s-3);
		margin-bottom: var(--s-8);
		border-top: 1px dotted var(--border-strong);
	}

	.heading-title {
		display: inline-flex;
		align-items: baseline;
		gap: var(--s-2);
		font-size: var(--text-sm);
		font-weight: 500;
		line-height: 1.4;
		outline: none;
	}

	.heading-index {
		font-weight: 600;
	}

	.heading-sep {
		color: var(--ink-muted);
	}

	.heading-meta {
		font-size: var(--text-xs);
		white-space: nowrap;
	}
</style>
