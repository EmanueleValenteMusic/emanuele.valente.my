<script lang="ts">
	import { onMount } from 'svelte';
	import type { ConcertItem } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import { concertLivePhotos } from '$lib/data/live-photos';
	import { shuffleArray } from '$lib/logic/shuffle';
	import {
		filterConcerts,
		formatConcertDate,
		groupConcertsByYear,
		type ConcertFilter
	} from '$lib/logic/filters';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Accordion from '$lib/components/ui/Accordion.svelte';
	import Lightbox, { type LightboxImage } from '$lib/components/ui/Lightbox.svelte';

	type Props = {
		concerts: ConcertItem[];
		ui?: UiStrings;
	};

	let { concerts, ui = itUi }: Props = $props();

	const INITIAL_PHOTOS = 6;
	let orderedPhotos = $state(concertLivePhotos);
	let showAllPhotos = $state(false);
	let activePhotoIndex = $state<number | null>(null);

	onMount(() => {
		orderedPhotos = shuffleArray(concertLivePhotos);
	});

	let visiblePhotos = $derived(
		showAllPhotos ? orderedPhotos : orderedPhotos.slice(0, INITIAL_PHOTOS)
	);
	let lightboxItems = $derived<LightboxImage[]>(
		orderedPhotos.map((p) => ({ src: p.src, alt: p.alt, label: ui.concerts.photoLabel }))
	);

	let filterOptions = $derived<{ value: ConcertFilter; label: string }[]>([
		{ value: 'all', label: ui.concerts.categories.all },
		{ value: 'jazz', label: ui.concerts.categories.jazz },
		{ value: 'bluegrass', label: ui.concerts.categories.bluegrass },
		{ value: 'orchestra', label: ui.concerts.categories.orchestra },
		{ value: 'festival', label: ui.concerts.categories.festival },
		{ value: 'theatre', label: ui.concerts.categories.theatre }
	]);

	let activeCategory = $state<ConcertFilter>('all');
	let searchQuery = $state('');
	let expandedYears = $state<Record<number, boolean>>({});

	let filtered = $derived(filterConcerts(concerts, activeCategory, searchQuery));
	let groups = $derived(groupConcertsByYear(filtered));
	let isFiltering = $derived(activeCategory !== 'all' || searchQuery.trim().length > 0);
	let allExpanded = $derived(
		groups.length > 0 && groups.every((g) => Boolean(expandedYears[g.year]))
	);

	function isYearOpen(year: number): boolean {
		if (isFiltering) return true;
		return Boolean(expandedYears[year]);
	}

	function toggleYear(year: number) {
		expandedYears = { ...expandedYears, [year]: !expandedYears[year] };
	}

	function toggleAll() {
		if (allExpanded) {
			expandedYears = {};
		} else {
			const next: Record<number, boolean> = {};
			for (const g of groups) next[g.year] = true;
			expandedYears = next;
		}
	}
</script>

<section id="concerti" class="ev-section" aria-labelledby="heading-concerti">
	<SectionHeading
		id="concerti"
		index="05"
		title={ui.concerts.title}
		meta="{filtered.length} / {concerts.length} {filtered.length === 1
			? ui.concerts.datesCountSingular
			: ui.concerts.datesCountPlural}"
	/>

	<div class="live-gallery">
		<div class="live-grid">
			{#each visiblePhotos as photo, i (photo.id)}
				<button
					type="button"
					class="live-card"
					onclick={() => (activePhotoIndex = i)}
					aria-label="{ui.concerts.openLivePhotoAria} {String(i + 1).padStart(2, '0')}"
				>
					<img
						src={photo.thumbSrc}
						alt={photo.alt}
						width={photo.width}
						height={photo.height}
						loading="lazy"
						decoding="async"
					/>
				</button>
			{/each}
		</div>
		{#if concertLivePhotos.length > INITIAL_PHOTOS}
			<div class="live-more">
				<button
					type="button"
					class="ev-btn ev-btn--ghost"
					onclick={() => (showAllPhotos = !showAllPhotos)}
				>
					{showAllPhotos
						? ui.concerts.collapsePhotos
						: `${ui.concerts.showAllPhotosPrefix} (${concertLivePhotos.length})`}
				</button>
			</div>
		{/if}
	</div>

	<div class="controls">
		<div class="filter-tabs" role="tablist" aria-label={ui.concerts.filterAriaLabel}>
			{#each filterOptions as opt (opt.value)}
				<button
					type="button"
					role="tab"
					class={['filter-tab caps', activeCategory === opt.value && 'active']}
					aria-selected={activeCategory === opt.value}
					onclick={() => (activeCategory = opt.value)}
				>
					{opt.label}
				</button>
			{/each}
		</div>

		<div class="search-row">
			<input
				type="search"
				class="search-input"
				placeholder={ui.concerts.searchPlaceholder}
				aria-label={ui.concerts.searchAriaLabel}
				bind:value={searchQuery}
			/>
			{#if !isFiltering}
				<button type="button" class="ev-btn ev-btn--ghost" onclick={toggleAll}>
					{allExpanded ? ui.concerts.collapseAll : ui.concerts.expandAll}
				</button>
			{/if}
		</div>
	</div>

	{#if groups.length === 0}
		<p class="empty muted">{ui.concerts.empty}</p>
	{:else}
		<div class="year-groups">
			{#each groups as group (group.year)}
				{@const open = isYearOpen(group.year)}
				<div class="year-group">
					<button
						type="button"
						class="year-trigger tnum"
						aria-expanded={open}
						aria-controls="concerts-{group.year}"
						onclick={() => toggleYear(group.year)}
					>
						<span class="year-label">{group.year}</span>
						<span class="year-count muted">
							{group.items.length}
							{group.items.length === 1 ? ui.concerts.dateSingular : ui.concerts.datePlural}
						</span>
						<span class="year-toggle muted" aria-hidden="true">{open ? '[−]' : '[+]'}</span>
					</button>

					<Accordion id="concerts-{group.year}" {open}>
						<ul class="concert-list">
							{#each group.items as c (c.id)}
								<li class="concert-row">
									<span class="c-date tnum muted">{formatConcertDate(c.date)}</span>
									<div class="c-main">
										<div class="c-title">
											{#if c.sourceUrl}
												<a
													class="c-link"
													href={c.sourceUrl}
													target="_blank"
													rel="noopener noreferrer"
												>
													<span>{c.title}</span>
													<span class="c-arrow" aria-hidden="true">↗</span>
												</a>
											{:else}
												{c.title}
											{/if}
											<span class="c-cat caps muted">· {ui.concerts.categories[c.category]}</span>
										</div>
										{#if c.withArtists}
											<div class="c-sub muted">{ui.concerts.withPrefix} {c.withArtists}</div>
										{/if}
									</div>
									<div class="c-place muted">
										<span>{c.venue}</span>{#if c.city}<span class="c-city">, {c.city}</span>{/if}
									</div>
								</li>
							{/each}
						</ul>
					</Accordion>
				</div>
			{/each}
		</div>
	{/if}

	<Lightbox
		items={lightboxItems}
		activeIndex={activePhotoIndex}
		{ui}
		onClose={() => (activePhotoIndex = null)}
		onSelect={(idx) => (activePhotoIndex = idx)}
	/>
</section>

<style>
	.live-gallery {
		margin-bottom: var(--s-8);
	}

	.live-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--s-2);
	}

	@media (min-width: 720px) {
		.live-grid {
			grid-template-columns: repeat(6, minmax(0, 1fr));
		}
	}

	.live-card {
		display: block;
		aspect-ratio: 4 / 3;
		border: 1px solid var(--border);
		background: var(--bg-elevated);
		overflow: hidden;
		cursor: zoom-in;
		transition: border-color var(--dur-fast) var(--ease-editorial);
	}

	.live-card img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 25%;
		transition: transform var(--dur-base) var(--ease-out-expo);
	}

	.live-card:focus-visible {
		border-color: var(--accent);
	}

	.live-card:focus-visible img {
		transform: scale(1.04);
	}

	@media (hover: hover) and (pointer: fine) {
		.live-card:hover {
			border-color: var(--accent);
		}

		.live-card:hover img {
			transform: scale(1.04);
		}
	}

	.live-more {
		margin-top: var(--s-3);
	}

	.controls {
		display: flex;
		flex-direction: column;
		gap: var(--s-3);
		margin-bottom: var(--s-6);
	}

	.filter-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-2);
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

	.search-row {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-2);
		align-items: center;
	}

	.search-input {
		flex: 1 1 220px;
		padding: 6px 10px;
		font-size: var(--text-sm);
		background: transparent;
		border: 1px solid var(--border);
		color: var(--ink);
	}

	.search-input::placeholder {
		color: var(--ink-muted);
	}

	.search-input:focus {
		border-color: var(--accent);
		outline: none;
	}

	@media (pointer: coarse) {
		.search-input {
			font-size: 16px;
		}
	}

	.empty {
		font-size: var(--text-sm);
		padding-block: var(--s-6);
	}

	.year-groups {
		border-top: 1px solid var(--border);
	}

	.year-group {
		border-bottom: 1px solid var(--border);
	}

	.year-trigger {
		width: 100%;
		display: grid;
		grid-template-columns: 76px 1fr auto;
		align-items: baseline;
		gap: var(--s-3);
		padding-block: var(--s-3);
		text-align: left;
	}

	.year-trigger:hover .year-label,
	.year-trigger:focus-visible .year-label,
	.year-trigger[aria-expanded='true'] .year-label,
	.year-trigger:hover .year-toggle,
	.year-trigger:focus-visible .year-toggle,
	.year-trigger[aria-expanded='true'] .year-toggle {
		color: var(--accent);
	}

	.year-label {
		font-size: var(--text-lg);
		font-weight: 500;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.year-count,
	.year-toggle {
		font-size: var(--text-xs);
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.concert-list {
		border-top: 1px dotted var(--border);
	}

	.concert-row {
		display: grid;
		grid-template-columns: 58px 1fr;
		gap: 2px var(--s-3);
		padding-block: 8px;
		border-bottom: 1px dotted var(--border);
		font-size: var(--text-sm);
	}

	.concert-row:last-child {
		border-bottom: none;
	}

	@media (min-width: 720px) {
		.concert-row {
			grid-template-columns: 64px 1.25fr 1fr;
			align-items: baseline;
		}
	}

	.c-date {
		font-size: var(--text-xs);
	}

	.c-title {
		line-height: 1.45;
	}

	.c-link {
		display: inline-flex;
		align-items: baseline;
		gap: 5px;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.c-link:hover,
	.c-link:focus-visible {
		color: var(--accent);
	}

	.c-arrow {
		font-size: var(--text-xs);
		color: var(--ink-muted);
	}

	.c-link:hover .c-arrow {
		color: var(--accent);
	}

	.c-cat {
		font-size: var(--text-xs);
	}

	.c-sub {
		font-size: var(--text-xs);
		margin-top: 2px;
	}

	.c-place {
		grid-column: 2;
		font-size: var(--text-xs);
		line-height: 1.4;
	}

	@media (min-width: 720px) {
		.c-place {
			grid-column: auto;
			text-align: right;
		}
	}
</style>
