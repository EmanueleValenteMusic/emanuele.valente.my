<script lang="ts">
	import type { MusicProject, YouTubeVideo } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import type { SectionPhotoAsset } from '$lib/data/live-photos';
	import { itUi } from '$lib/i18n/it/ui';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import SectionPhoto from '$lib/components/ui/SectionPhoto.svelte';
	import Accordion from '$lib/components/ui/Accordion.svelte';
	import LocalVideoPlayer from '$lib/components/ui/LocalVideoPlayer.svelte';
	import YouTubeFacade from '$lib/components/ui/YouTubeFacade.svelte';
	import Lightbox, { type LightboxImage } from '$lib/components/ui/Lightbox.svelte';

	type Props = {
		projects: MusicProject[];
		youtubeVideos: YouTubeVideo[];
		photo: SectionPhotoAsset;
		ui?: UiStrings;
	};

	let { projects, youtubeVideos, photo, ui = itUi }: Props = $props();
	let openId = $state<string | null>(null);
	let activeLightboxItem = $state<LightboxImage | null>(null);

	function openProjectImage(project: MusicProject) {
		if (!project.image) return;
		activeLightboxItem = {
			src: project.image.src,
			alt: project.image.alt,
			label: project.title,
			caption: project.image.caption
		};
	}

	function toggle(id: string) {
		openId = openId === id ? null : id;
	}

	function videosForProject(ids?: string[]): YouTubeVideo[] {
		if (!ids?.length) return [];
		return youtubeVideos.filter((v) => ids.includes(v.id));
	}
</script>

<section id="progetti" class="ev-section" aria-labelledby="heading-progetti">
	<SectionHeading
		id="progetti"
		index="04"
		title={ui.projects.title}
		meta="{projects.length} {ui.projects.countSuffix}"
	/>

	<SectionPhoto
		src={photo.src}
		alt={photo.alt}
		label={ui.projects.photoLabel}
		objectPosition="center 5%"
		{ui}
	/>

	<ul class="proj-list dim-list">
		{#each projects as project (project.id)}
			{@const isOpen = openId === project.id}
			{@const linkedYt = [...(project.youtubeVideos ?? []), ...videosForProject(project.youtubeIds)]}
			<li class={['proj-item dim-row', isOpen && 'is-open']}>
				<button
					type="button"
					class="proj-trigger"
					aria-expanded={isOpen}
					aria-controls="panel-{project.id}"
					onclick={() => toggle(project.id)}
				>
					<span class={['proj-idx tnum', isOpen && 'accent']}>
						<span class="idx-num">{isOpen ? '●' : project.indexLabel}</span>
						<span class="idx-arrow" aria-hidden="true">→</span>
					</span>
					<span class="proj-title-wrap">
						<span class="proj-title">{project.title}</span>
						<span class="proj-role muted">{project.role}</span>
					</span>
					<span class="proj-period tnum muted">{project.period}</span>
					<span class="proj-plus muted" aria-hidden="true">{isOpen ? '[−]' : '[+]'}</span>
				</button>

				<Accordion id="panel-{project.id}" open={isOpen}>
					<div class="proj-body">
						<div class={['proj-grid', Boolean(project.image) && 'has-media']}>
							<div class="proj-copy prose">
								<p class="proj-lead">{project.shortDescription}</p>
								{#each project.fullDescription as para}
									<p class="muted">{para}</p>
								{/each}

								{#if project.lineup?.length}
									<div class="proj-block">
										<div class="block-label caps muted">{ui.projects.lineupLabel}</div>
										<ul class="lineup-list">
											{#each project.lineup as member}
												<li>- {member}</li>
											{/each}
										</ul>
									</div>
								{/if}

								{#if project.discography?.length}
									<div class="proj-block">
										<div class="block-label caps muted">{ui.projects.discographyLabel}</div>
										<ul class="disc-list tnum">
											{#each project.discography as release (`${release.year}-${release.title}`)}
												<li>
													<span class="accent">{release.year}</span>
													<span class="disc-title">{release.title}</span>
													<span class="muted">
														{release.format}{#if release.label} · {release.label}{/if}
													</span>
												</li>
											{/each}
										</ul>
									</div>
								{/if}

								{#if project.links?.length}
									<div class="proj-links">
										{#each project.links as link (link.url)}
											<a
												class="link-inline"
												href={link.url}
												target="_blank"
												rel="noopener noreferrer"
											>
												{link.label} ↗
											</a>
										{/each}
									</div>
								{/if}
							</div>

							{#if project.image}
								<figure class="proj-figure">
									<button
										type="button"
										class="proj-img-btn"
										onclick={() => openProjectImage(project)}
										aria-label="{ui.projects.openImageAria} {project.title}"
									>
										<img
											src={project.image.src}
											alt={project.image.alt}
											class={project.image.isExternal ? 'img-bw' : undefined}
											loading="lazy"
											decoding="async"
										/>
									</button>
									{#if project.image.caption}
										<figcaption class="muted">{project.image.caption}</figcaption>
									{/if}
								</figure>
							{/if}
						</div>

						{#if project.localVideos?.length}
							<div class="proj-block">
								<div class="block-label caps muted">
									{ui.projects.localVideosLabel}
								</div>
								<div class="video-grid">
									{#each project.localVideos as lv (lv.id)}
										<LocalVideoPlayer video={lv} {ui} />
									{/each}
								</div>
							</div>
						{/if}

						{#if linkedYt.length}
							<div class="proj-block">
								<div class="block-label caps muted">{ui.projects.linkedYouTubeLabel}</div>
								<div class="video-grid">
									{#each linkedYt as yv (yv.id)}
										<YouTubeFacade video={yv} {ui} />
									{/each}
								</div>
							</div>
						{/if}
					</div>
				</Accordion>
			</li>
		{/each}
	</ul>

	<div class="yt-archive">
		<div class="yt-archive-head">
			<h3 class="sub-title caps">
				{ui.projects.youtubeChannelHeading} <span class="accent">@EmanueleValente</span>
			</h3>
			<a
				class="link-inline yt-channel-link"
				href="https://www.youtube.com/@EmanueleValente/videos"
				target="_blank"
				rel="noopener noreferrer"
			>
				{ui.projects.openChannelPrefix} ({youtubeVideos.length} {ui.projects.videoCountSuffix}) ↗
			</a>
		</div>
		<div class="video-grid">
			{#each youtubeVideos as video (video.id)}
				<YouTubeFacade {video} {ui} />
			{/each}
		</div>
	</div>
	<Lightbox
		items={activeLightboxItem ? [activeLightboxItem] : []}
		activeIndex={activeLightboxItem ? 0 : null}
		{ui}
		onClose={() => (activeLightboxItem = null)}
	/>
</section>

<style>
	.proj-list {
		border-top: 1px solid var(--border);
	}

	.proj-item {
		border-bottom: 1px solid var(--border);
		transition: opacity var(--dur-fast) var(--ease-editorial);
	}

	.proj-trigger {
		width: 100%;
		display: grid;
		grid-template-columns: 34px 1fr auto;
		align-items: baseline;
		gap: var(--s-2) var(--s-3);
		padding-block: var(--s-4);
		text-align: left;
	}

	@media (min-width: 640px) {
		.proj-trigger {
			grid-template-columns: 42px 1fr 110px 38px;
		}
	}

	.proj-idx {
		position: relative;
		font-size: var(--text-xs);
		font-weight: 500;
		color: var(--accent);
	}

	.proj-idx.accent {
		color: var(--accent);
	}

	.idx-arrow {
		display: none;
		color: var(--accent);
	}

	@media (hover: hover) and (pointer: fine) {
		.proj-trigger:hover .idx-num {
			display: none;
		}
		.proj-trigger:hover .idx-arrow {
			display: inline;
		}
		.proj-trigger:hover .proj-title {
			color: var(--accent);
		}
		.proj-trigger:hover .proj-plus {
			color: var(--accent);
		}
	}

	.proj-trigger:focus-visible .proj-title,
	.proj-trigger:focus-visible .proj-plus,
	.proj-item.is-open .proj-title,
	.proj-item.is-open .proj-plus {
		color: var(--accent);
	}

	.proj-title-wrap {
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}

	.proj-title {
		font-size: var(--text-md);
		font-weight: 500;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.proj-role {
		font-size: var(--text-xs);
	}

	.proj-period {
		display: none;
		font-size: var(--text-xs);
		text-align: right;
	}

	@media (min-width: 640px) {
		.proj-period {
			display: inline;
		}
	}

	.proj-plus {
		font-size: var(--text-xs);
		text-align: right;
		white-space: nowrap;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.proj-body {
		padding-left: 0;
		display: flex;
		flex-direction: column;
		gap: var(--s-6);
	}

	@media (min-width: 640px) {
		.proj-body {
			padding-left: 54px;
		}
	}

	.proj-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--s-6);
	}

	@media (min-width: 720px) {
		.proj-grid.has-media {
			grid-template-columns: 1fr 220px;
			align-items: start;
		}
	}

	.proj-copy {
		font-size: var(--text-sm);
		line-height: 1.7;
	}

	.proj-lead {
		color: var(--ink);
		font-weight: 500;
	}

	.proj-figure {
		border: 1px solid var(--border);
		background: var(--bg-elevated);
		transition: border-color var(--dur-fast) var(--ease-editorial);
	}

	.proj-figure:has(.proj-img-btn:hover),
	.proj-figure:has(.proj-img-btn:focus-visible) {
		border-color: var(--accent);
	}

	.proj-img-btn {
		display: block;
		width: 100%;
		cursor: zoom-in;
		overflow: hidden;
	}

	.proj-img-btn img {
		width: 100%;
		height: auto;
		transition: transform var(--dur-base) var(--ease-out-expo);
	}

	.proj-img-btn:focus-visible img {
		transform: scale(1.025);
	}

	@media (hover: hover) and (pointer: fine) {
		.proj-img-btn:hover img {
			transform: scale(1.025);
		}
	}

	.proj-figure figcaption {
		padding: 6px 8px;
		font-size: var(--text-xs);
		border-top: 1px solid var(--border);
	}

	.proj-block {
		margin-top: var(--s-4);
	}

	.block-label {
		font-size: var(--text-xs);
		margin-bottom: var(--s-2);
	}

	.lineup-list,
	.disc-list {
		font-size: var(--text-xs);
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.disc-list li {
		display: grid;
		grid-template-columns: 44px 1fr auto;
		gap: var(--s-2);
		padding-block: 3px;
		border-bottom: 1px dotted var(--border);
	}

	.disc-title {
		color: var(--ink);
	}

	.proj-links {
		margin-top: var(--s-4);
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-4);
		font-size: var(--text-xs);
	}

	.video-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--s-4);
	}

	@media (min-width: 640px) {
		.video-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.yt-archive {
		margin-top: var(--s-16);
		padding-top: var(--s-6);
		border-top: 1px dotted var(--border);
	}

	.yt-archive-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: var(--s-2);
		margin-bottom: var(--s-6);
	}

	.sub-title {
		font-size: var(--text-sm);
		font-weight: 500;
	}

	.yt-channel-link {
		font-size: var(--text-xs);
	}
</style>
