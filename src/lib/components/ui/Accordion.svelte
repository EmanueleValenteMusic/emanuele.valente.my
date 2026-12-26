<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		id: string;
		open: boolean;
		children: Snippet;
	};

	let { id, open, children }: Props = $props();
</script>

<div id={id} class={['accordion-panel', open && 'open']} role="region" aria-hidden={!open}>
	<div class="accordion-inner">
		<div class="accordion-content">
			{@render children()}
		</div>
	</div>
</div>

<style>
	.accordion-content {
		padding-bottom: var(--s-6);
	}
</style>
