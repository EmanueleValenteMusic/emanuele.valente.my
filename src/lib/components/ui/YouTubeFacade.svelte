<script lang="ts">
	import type { YouTubeVideo } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import {
		getYouTubeEmbedUrl,
		getYouTubeThumbnailUrl,
		getYouTubeWatchUrl
	} from '$lib/logic/youtube';

	type Props = {
		video: YouTubeVideo;
		ui?: UiStrings;
	};

	let { video, ui = itUi }: Props = $props();
	let playing = $state(false);
</script>

<article class="yt-card">
	<div class="yt-frame">
		{#if playing}
			<iframe
				src={getYouTubeEmbedUrl(video.id)}
				title={video.title}
				loading="lazy"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
				allowfullscreen
			></iframe>
		{:else}
			<button
				type="button"
				class="yt-trigger"
				onclick={() => (playing = true)}
				aria-label="{ui.media.playYouTubePrefix} {video.title}"
			>
				<img
					src={getYouTubeThumbnailUrl(video.id)}
					alt={video.title}
					loading="lazy"
					decoding="async"
					width="480"
					height="360"
				/>
				<span class="yt-overlay">
					<span class="yt-play caps">[ ▶ PLAY ]</span>
				</span>
			</button>
		{/if}
	</div>
	<div class="yt-meta">
		<div class="yt-title">{video.title}</div>
		<div class="yt-sub muted tnum">
			<span>{#if video.artist}{video.artist}{' · '}{/if}{video.year} · {video.duration}</span>
			<a
				class="link-inline"
				href={getYouTubeWatchUrl(video.id)}
				target="_blank"
				rel="noopener noreferrer"
			>
				YouTube ↗
			</a>
		</div>
	</div>
</article>

<style>
	.yt-card {
		display: flex;
		flex-direction: column;
		gap: var(--s-2);
	}

	.yt-frame {
		position: relative;
		aspect-ratio: 16 / 9;
		background: var(--bg-elevated);
		border: 1px solid var(--border);
		overflow: hidden;
	}

	.yt-frame iframe {
		width: 100%;
		height: 100%;
		border: 0;
	}

	.yt-trigger {
		position: relative;
		display: block;
		width: 100%;
		height: 100%;
	}

	.yt-trigger img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform var(--dur-base) var(--ease-out-expo);
	}

	.yt-trigger:hover img,
	.yt-trigger:focus-visible img {
		transform: scale(1.025);
	}

	.yt-overlay {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		background: rgba(14, 14, 13, 0.34);
		transition: background-color var(--dur-fast) var(--ease-editorial);
	}

	.yt-trigger:hover .yt-overlay,
	.yt-trigger:focus-visible .yt-overlay {
		background: rgba(14, 14, 13, 0.5);
	}

	.yt-play {
		padding: 6px 12px;
		background: var(--inv-bg);
		color: var(--inv-ink);
		font-size: var(--text-xs);
		font-weight: 500;
		transition:
			background-color var(--dur-fast) var(--ease-editorial),
			color var(--dur-fast) var(--ease-editorial);
	}

	.yt-trigger:hover .yt-play,
	.yt-trigger:focus-visible .yt-play {
		background: var(--accent);
		color: #ffffff;
	}

	.yt-meta {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.yt-title {
		font-size: var(--text-sm);
		line-height: 1.4;
	}

	.yt-sub {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--s-2);
		font-size: var(--text-xs);
	}
</style>
