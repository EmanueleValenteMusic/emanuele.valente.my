<script lang="ts">
	import type { BioContent } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import type { SectionPhotoAsset } from '$lib/data/live-photos';
	import { itUi } from '$lib/i18n/it/ui';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import SectionPhoto from '$lib/components/ui/SectionPhoto.svelte';
	import Accordion from '$lib/components/ui/Accordion.svelte';

	type Props = {
		content: BioContent;
		photo: SectionPhotoAsset;
		ui?: UiStrings;
	};

	let { content, photo, ui = itUi }: Props = $props();
	let expanded = $state(false);
</script>

<section id="biografia" class="ev-section" aria-labelledby="heading-biografia">
	<SectionHeading id="biografia" index="01" title={ui.bio.title} />

	<SectionPhoto
		src={photo.src}
		alt={photo.alt}
		label={ui.bio.photoLabel}
		objectPosition="center 65%"
		{ui}
	/>

	<div class="prose bio-summary">
		{#each content.summary as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>

	<div class="bio-toggle-wrap">
		<button
			type="button"
			class="ev-btn ev-btn--ghost"
			aria-expanded={expanded}
			aria-controls="bio-extended"
			onclick={() => (expanded = !expanded)}
		>
			<span>{expanded ? ui.bio.collapse : ui.bio.expand}</span>
		</button>
	</div>

	<Accordion id="bio-extended" open={expanded}>
		<div class="prose bio-extended">
			{#each content.extended as paragraph}
				<p>{paragraph}</p>
			{/each}
		</div>
	</Accordion>

	<dl class="highlights">
		{#each content.highlights as item (item.label)}
			<div class="highlight-cell">
				<dt class="caps muted">{item.label}</dt>
				<dd>{item.value}</dd>
			</div>
		{/each}
	</dl>
</section>

<style>
	#biografia {
		padding-top: var(--s-6);
	}

	.bio-toggle-wrap {
		margin-top: var(--s-4);
		margin-bottom: var(--s-4);
	}

	.bio-extended {
		color: var(--ink-muted);
		font-size: var(--text-sm);
		line-height: 1.75;
		padding-left: var(--s-4);
		border-left: 1px solid var(--border);
	}

	.highlights {
		margin-top: var(--s-6);
		padding-top: var(--s-6);
		border-top: 1px solid var(--border);
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
		gap: var(--s-4);
	}

	.highlight-cell dt {
		font-size: var(--text-xs);
		margin-bottom: 2px;
	}

	.highlight-cell dd {
		font-size: var(--text-sm);
		font-weight: 500;
	}
</style>
