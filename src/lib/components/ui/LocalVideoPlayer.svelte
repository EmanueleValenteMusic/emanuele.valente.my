<script lang="ts">
	import type { LocalVideo } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';

	type Props = {
		video: LocalVideo;
		ui?: UiStrings;
	};

	let { video, ui = itUi }: Props = $props();
</script>

<article class="lv-card">
	<div class="lv-frame">
		<video controls preload="none" poster={video.poster} playsinline>
			<source src={video.src} type="video/mp4" />
			{ui.media.videoUnsupported}
		</video>
	</div>
	<div class="lv-meta">
		<div class="lv-title">{video.title}</div>
		<div class="lv-sub muted tnum">
			<span>{video.artist} · {video.year}</span>
			{#if video.sourceUrl && video.sourceLabel}
				<a class="link-inline" href={video.sourceUrl} target="_blank" rel="noopener noreferrer">
					{video.sourceLabel} ↗
				</a>
			{/if}
		</div>
	</div>
</article>

<style>
	.lv-card {
		display: flex;
		flex-direction: column;
		gap: var(--s-2);
	}

	.lv-frame {
		aspect-ratio: 16 / 9;
		background: #0e0e0d;
		border: 1px solid var(--border);
		overflow: hidden;
	}

	.lv-frame video {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.lv-meta {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.lv-title {
		font-size: var(--text-sm);
		font-weight: 500;
	}

	.lv-sub {
		display: flex;
		justify-content: space-between;
		gap: var(--s-2);
		font-size: var(--text-xs);
	}
</style>
