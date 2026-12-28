<script lang="ts">
	import Lightbox from '$lib/components/ui/Lightbox.svelte';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';

	type Props = {
		src: string;
		alt: string;
		label?: string;
		objectPosition?: string;
		ui?: UiStrings;
	};

	let { src, alt, label, objectPosition = 'center 25%', ui = itUi }: Props = $props();
	let open = $state(false);
</script>

<figure class="section-photo">
	<button
		type="button"
		class="photo-trigger"
		onclick={() => (open = true)}
		aria-label="{ui.media.enlargeImagePrefix} {alt}"
	>
		<img {src} {alt} style:object-position={objectPosition} loading="lazy" decoding="async" />
	</button>
</figure>

<Lightbox
	items={[{ src, alt, label }]}
	activeIndex={open ? 0 : null}
	{ui}
	onClose={() => (open = false)}
/>

<style>
	.section-photo {
		margin-bottom: var(--s-6);
	}

	.photo-trigger {
		display: block;
		width: 100%;
		aspect-ratio: 21 / 9;
		max-height: 280px;
		border: 1px solid var(--border);
		background: var(--bg-elevated);
		overflow: hidden;
		cursor: zoom-in;
		transition: border-color var(--dur-fast) var(--ease-editorial);
	}

	.photo-trigger img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform var(--dur-base) var(--ease-out-expo);
	}

	.photo-trigger:focus-visible {
		border-color: var(--accent);
	}

	.photo-trigger:focus-visible img {
		transform: scale(1.02);
	}

	@media (hover: hover) and (pointer: fine) {
		.photo-trigger:hover {
			border-color: var(--accent);
		}

		.photo-trigger:hover img {
			transform: scale(1.02);
		}
	}
</style>
