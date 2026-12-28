<script lang="ts">
	import type { EducationItem, WorkshopItem } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import type { SectionPhotoAsset } from '$lib/data/live-photos';
	import { itUi } from '$lib/i18n/it/ui';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import SectionPhoto from '$lib/components/ui/SectionPhoto.svelte';

	type Props = {
		education: EducationItem[];
		workshops: WorkshopItem[];
		photo: SectionPhotoAsset;
		ui?: UiStrings;
	};

	let { education, workshops, photo, ui = itUi }: Props = $props();
</script>

<section id="formazione" class="ev-section" aria-labelledby="heading-formazione">
	<SectionHeading id="formazione" index="02" title={ui.education.title} meta="2009-2026" />

	<SectionPhoto
		src={photo.src}
		alt={photo.alt}
		label={ui.education.photoLabel}
		objectPosition="center 25%"
		{ui}
	/>

	<div class="sub-block">
		<h3 class="sub-title caps muted">{ui.education.degreesHeading}</h3>
		<ul class="edu-list dim-list">
			{#each education as item (item.id)}
				<li class="edu-row dim-row">
					<span class="edu-period tnum muted">{item.period}</span>
					<div class="edu-main">
						<div class="edu-title">
							{#if item.url}
								<a class="row-link" href={item.url} target="_blank" rel="noopener noreferrer">
									<span>{item.title}</span>
									<span class="row-arrow" aria-hidden="true">↗</span>
								</a>
							{:else}
								{item.title}
							{/if}
						</div>
						<div class="edu-meta muted">
							{item.institution}{#if item.mentor} · {item.mentor}{/if}
						</div>
						{#if item.note}
							<div class="edu-note muted">{item.note}</div>
						{/if}
					</div>
					<span class="edu-loc muted">{item.location}</span>
				</li>
			{/each}
		</ul>
	</div>

	<div class="sub-block">
		<h3 class="sub-title caps muted">{ui.education.workshopsHeading}</h3>
		<ul class="edu-list dim-list">
			{#each workshops as ws (ws.id)}
				<li class="edu-row dim-row">
					<span class="edu-period tnum muted">{ws.period}</span>
					<div class="edu-main">
						<div class="edu-title">
							{#if ws.url}
								<a class="row-link" href={ws.url} target="_blank" rel="noopener noreferrer">
									<span>{ws.name}</span>
									<span class="row-arrow" aria-hidden="true">↗</span>
								</a>
							{:else}
								{ws.name}
							{/if}
						</div>
						<div class="edu-meta muted">{ws.faculty.join(', ')}</div>
						{#if ws.note}
							<div class="edu-note muted">{ws.note}</div>
						{/if}
					</div>
					<span class="edu-loc muted">{ws.location}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.sub-block + .sub-block {
		margin-top: var(--s-12);
	}

	.sub-title {
		font-size: var(--text-xs);
		font-weight: 500;
		margin-bottom: var(--s-3);
	}

	.edu-list {
		border-top: 1px solid var(--border);
	}

	.edu-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--s-1) var(--s-4);
		padding-block: var(--s-4);
		border-bottom: 1px solid var(--border);
		transition: opacity var(--dur-fast) var(--ease-editorial);
	}

	@media (min-width: 640px) {
		.edu-row {
			grid-template-columns: 118px 1fr auto;
			align-items: baseline;
		}

		.edu-loc {
			white-space: nowrap;
		}
	}

	.edu-period,
	.edu-loc {
		font-size: var(--text-xs);
	}

	.edu-title {
		font-size: var(--text-base);
		font-weight: 500;
	}

	.row-link {
		display: inline-flex;
		align-items: baseline;
		gap: 6px;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.row-link:hover,
	.row-link:focus-visible {
		color: var(--accent);
	}

	.row-arrow {
		font-size: var(--text-xs);
		color: var(--ink-muted);
	}

	.row-link:hover .row-arrow {
		color: var(--accent);
	}

	.edu-meta,
	.edu-note {
		font-size: var(--text-sm);
		margin-top: 2px;
	}
</style>
