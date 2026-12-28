<script lang="ts">
	import type { SoftwareProject } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Tag from '$lib/components/ui/Tag.svelte';
	import Lightbox, { type LightboxImage } from '$lib/components/ui/Lightbox.svelte';

	type Props = {
		projects: SoftwareProject[];
		ui?: UiStrings;
	};

	let { projects, ui = itUi }: Props = $props();
	let activeLightboxItem = $state<LightboxImage | null>(null);

	function openScreenshot(repo: SoftwareProject) {
		activeLightboxItem = {
			src: repo.screenshot.src,
			alt: repo.screenshot.alt,
			label: repo.name
		};
	}
</script>

<section id="software" class="ev-section" aria-labelledby="heading-software">
	<SectionHeading
		id="software"
		index="06"
		title={ui.software.title}
		meta="github.com/EmanueleValenteMusic"
	/>

	<p class="sw-intro muted">{ui.software.intro}</p>

	<ul class="sw-list dim-list">
		{#each projects as repo, i (repo.id)}
			<li class="sw-row dim-row">
				<span class="sw-idx tnum accent">{String(i + 1).padStart(2, '0')}</span>
				<div class="sw-grid">
					<div class="sw-main">
						<div class="sw-head">
							<h3 class="sw-name">{repo.name}</h3>
							{#if repo.status === 'fork'}
								<Tag label="fork" />
							{/if}
							<span class="sw-year tnum muted">{repo.year}</span>
						</div>
						<p class="sw-summary muted">{repo.summary}</p>
						<div class="sw-tags">
							{#each repo.stack as tech}
								<Tag label={tech} />
							{/each}
						</div>
						<div class="sw-links">
							{#if repo.demoUrl}
								<a class="link-inline" href={repo.demoUrl} target="_blank" rel="noopener noreferrer">
									{ui.software.openApp}
								</a>
							{/if}
							<a class="link-inline" href={repo.repoUrl} target="_blank" rel="noopener noreferrer">
								{ui.software.sourceCode}
							</a>
						</div>
					</div>

					<button
						type="button"
						class="sw-shot"
						onclick={() => openScreenshot(repo)}
						aria-label="{ui.software.enlargeScreenshotAria} {repo.name}"
					>
						<img
							src={repo.screenshot.src}
							alt={repo.screenshot.alt}
							loading="lazy"
							decoding="async"
						/>
					</button>
				</div>
			</li>
		{/each}
	</ul>
	<Lightbox
		items={activeLightboxItem ? [activeLightboxItem] : []}
		activeIndex={activeLightboxItem ? 0 : null}
		{ui}
		onClose={() => (activeLightboxItem = null)}
	/>
</section>

<style>
	.sw-intro {
		max-width: 60ch;
		font-size: var(--text-sm);
		margin-bottom: var(--s-6);
	}

	.sw-list {
		border-top: 1px solid var(--border);
	}

	.sw-row {
		display: grid;
		grid-template-columns: 34px 1fr;
		gap: var(--s-3);
		padding-block: var(--s-6);
		border-bottom: 1px solid var(--border);
		transition: opacity var(--dur-fast) var(--ease-editorial);
	}

	.sw-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--s-4);
		align-items: start;
	}

	@media (min-width: 720px) {
		.sw-grid {
			grid-template-columns: 1fr 290px;
			gap: var(--s-6);
		}
	}

	.sw-idx {
		font-size: var(--text-xs);
		padding-top: 3px;
	}

	.sw-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--s-2) var(--s-3);
	}

	.sw-name {
		font-size: var(--text-md);
		font-weight: 600;
	}

	.sw-year {
		margin-left: auto;
		font-size: var(--text-xs);
	}

	.sw-summary {
		margin-top: var(--s-2);
		font-size: var(--text-sm);
		max-width: 62ch;
	}

	.sw-tags {
		margin-top: var(--s-3);
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-2);
	}

	.sw-links {
		margin-top: var(--s-3);
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-4);
		font-size: var(--text-xs);
	}

	.sw-shot {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 10;
		border: 1px solid var(--border);
		background: var(--bg-elevated);
		overflow: hidden;
		cursor: zoom-in;
		transition: border-color var(--dur-fast) var(--ease-editorial);
	}

	.sw-shot img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top center;
		transition: transform var(--dur-base) var(--ease-out-expo);
	}

	.sw-shot:focus-visible {
		border-color: var(--accent);
	}

	.sw-shot:focus-visible img {
		transform: scale(1.025);
	}

	@media (hover: hover) and (pointer: fine) {
		.sw-shot:hover {
			border-color: var(--accent);
		}

		.sw-shot:hover img {
			transform: scale(1.025);
		}
	}
</style>
