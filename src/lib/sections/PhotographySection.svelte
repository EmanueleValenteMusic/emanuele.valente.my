<script lang="ts">
	import { onMount } from 'svelte';
	import type { PhotoItem } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import { shuffleArray } from '$lib/logic/shuffle';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Lightbox, { type LightboxImage } from '$lib/components/ui/Lightbox.svelte';

	type Props = {
		photos: PhotoItem[];
		ui?: UiStrings;
	};

	const PAGE_SIZE = 9;

	let { photos, ui = itUi }: Props = $props();
	let shuffledPhotos = $state<PhotoItem[] | null>(null);
	let orderedPhotos = $derived(shuffledPhotos ?? photos);
	let activeSeries = $state<string>('all');
	let visibleCount = $state<number>(PAGE_SIZE);
	let activeIndex = $state<number | null>(null);

	onMount(() => {
		shuffledPhotos = shuffleArray(photos);
	});

	let seriesList = $derived.by(() => {
		const counts = new Map<string, number>();
		for (const p of photos) {
			counts.set(p.series, (counts.get(p.series) ?? 0) + 1);
		}
		return [...counts.entries()]
			.sort((a, b) => b[1] - a[1])
			.map(([name, count]) => ({ name, count }));
	});

	let filteredPhotos = $derived(
		activeSeries === 'all' ? orderedPhotos : orderedPhotos.filter((p) => p.series === activeSeries)
	);

	let lightboxItems = $derived<LightboxImage[]>(
		filteredPhotos.map((p) => ({
			src: p.src,
			alt: p.alt,
			label: ui.photography.seriesLabels[p.series] ?? p.series
		}))
	);

	let displayedPhotos = $derived(filteredPhotos.slice(0, visibleCount));
	let remainingCount = $derived(Math.max(0, filteredPhotos.length - displayedPhotos.length));

	function selectSeries(series: string) {
		activeSeries = series;
		visibleCount = PAGE_SIZE;
		activeIndex = null;
	}
</script>

<section id="fotografia" class="ev-section" aria-labelledby="heading-fotografia">
	<SectionHeading
		id="fotografia"
		index="07"
		title={ui.photography.title}
		meta="{filteredPhotos.length} / {photos.length} {ui.photography.shotsSuffix}"
	/>

	<div class="photo-filters" role="tablist" aria-label={ui.photography.filterAriaLabel}>
		<button
			type="button"
			role="tab"
			class={['filter-tab caps tnum', activeSeries === 'all' && 'active']}
			aria-selected={activeSeries === 'all'}
			onclick={() => selectSeries('all')}
		>
			{ui.photography.allTab} ({photos.length})
		</button>
		{#each seriesList as s (s.name)}
			<button
				type="button"
				role="tab"
				class={['filter-tab caps tnum', activeSeries === s.name && 'active']}
				aria-selected={activeSeries === s.name}
				onclick={() => selectSeries(s.name)}
			>
				{ui.photography.seriesLabels[s.name] ?? s.name} ({s.count})
			</button>
		{/each}
	</div>

	<div class="photo-grid">
		{#each displayedPhotos as photo, i (photo.id)}
			<button
				type="button"
				class="photo-card"
				onclick={() => (activeIndex = i)}
				aria-label="{ui.photography.openPhotoAria} {String(i + 1).padStart(2, '0')}"
			>
				<div class="photo-frame">
					<img
						src={photo.thumbSrc}
						alt={photo.alt}
						width={photo.width}
						height={photo.height}
						loading="lazy"
						decoding="async"
					/>
				</div>
				<span class="photo-num muted tnum">{String(i + 1).padStart(2, '0')}</span>
			</button>
		{/each}
	</div>

	{#if remainingCount > 0}
		<div class="photo-more">
			<button
				type="button"
				class="ev-btn ev-btn--inv"
				onclick={() => (visibleCount += PAGE_SIZE)}
			>
				{ui.photography.loadMorePrefix} {Math.min(PAGE_SIZE, remainingCount)}
			</button>
			<button
				type="button"
				class="ev-btn ev-btn--ghost"
				onclick={() => (visibleCount = filteredPhotos.length)}
			>
				{ui.photography.showAllPrefix} ({filteredPhotos.length})
			</button>
		</div>
	{/if}

	<Lightbox
		items={lightboxItems}
		{activeIndex}
		{ui}
		onClose={() => (activeIndex = null)}
		onSelect={(idx) => (activeIndex = idx)}
	/>
</section>

<style>
	.photo-filters {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-2);
		margin-bottom: var(--s-6);
	}

	.filter-tab {
		padding: 5px 10px;
		font-size: var(--text-xs);
		border: 1px solid var(--border);
		color: var(--ink-muted);
		transition:
			background-color var(--dur-fast) var(--ease-editorial),
			color var(--dur-fast) var(--ease-editorial),
			border-color var(--dur-fast) var(--ease-editorial);
	}

	.filter-tab:hover,
	.filter-tab:focus-visible {
		border-color: var(--accent);
		color: var(--accent);
	}

	.filter-tab.active {
		background: var(--inv-bg);
		border-color: var(--inv-bg);
		color: var(--inv-ink);
	}

	.photo-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--s-4);
	}

	@media (min-width: 720px) {
		.photo-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	.photo-card {
		display: flex;
		flex-direction: column;
		gap: 6px;
		text-align: left;
	}

	.photo-frame {
		aspect-ratio: 4 / 5;
		background: var(--bg-elevated);
		border: 1px solid var(--border);
		overflow: hidden;
	}

	.photo-frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform var(--dur-base) var(--ease-out-expo);
	}

	.photo-card:focus-visible .photo-frame img {
		transform: scale(1.03);
	}

	.photo-card:focus-visible .photo-frame {
		border-color: var(--accent);
	}

	.photo-card:focus-visible .photo-num {
		color: var(--accent);
	}

	@media (hover: hover) and (pointer: fine) {
		.photo-card:hover .photo-frame img {
			transform: scale(1.03);
		}

		.photo-card:hover .photo-frame {
			border-color: var(--accent);
		}

		.photo-card:hover .photo-num {
			color: var(--accent);
		}
	}

	.photo-num {
		font-size: var(--text-xs);
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.photo-more {
		margin-top: var(--s-8);
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-3);
	}
</style>
