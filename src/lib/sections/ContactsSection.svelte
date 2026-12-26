<script lang="ts">
	import type { ContactLink, Profile } from '$lib/types/content';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import SectionPhoto from '$lib/components/ui/SectionPhoto.svelte';
	import ProtectedEmail from '$lib/components/ui/ProtectedEmail.svelte';
	import { sectionPhotos } from '$lib/data/live-photos';

	type Props = {
		profile: Profile;
		links: ContactLink[];
	};

	let { profile, links }: Props = $props();
</script>

<section id="contatti" class="ev-section" aria-labelledby="heading-contatti">
	<SectionHeading id="contatti" index="08" title="Contatti" meta={profile.location} />

	<SectionPhoto
		src={sectionPhotos.contatti.src}
		alt={sectionPhotos.contatti.alt}
		label="Contatti"
		objectPosition="center 0%"
	/>

	<div class="contacts-grid">
		<div class="contact-card">
			<div class="block-label caps muted">Email</div>
			<ProtectedEmail />
		</div>

		<ul class="links-list dim-list">
			{#each links as item (item.id)}
				<li class="link-row dim-row">
					<span class="link-label caps muted">{item.label}</span>
					<a class="link-val" href={item.href} target="_blank" rel="noopener noreferrer">
						<span>{item.value}</span>
						<span aria-hidden="true">{item.kind === 'document' ? '↓' : '↗'}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.contacts-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--s-8);
	}

	@media (min-width: 720px) {
		.contacts-grid {
			grid-template-columns: 1fr 1fr;
			align-items: start;
		}
	}

	.contact-card {
		padding: var(--s-6);
		border: 1px solid var(--border);
		background: var(--bg-elevated);
		display: flex;
		flex-direction: column;
		gap: var(--s-3);
	}

	.block-label {
		font-size: var(--text-xs);
	}

	.links-list {
		border-top: 1px solid var(--border);
	}

	.link-row {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--s-2);
		padding-block: var(--s-3);
		border-bottom: 1px solid var(--border);
		transition: opacity var(--dur-fast) var(--ease-editorial);
	}

	.link-label {
		font-size: var(--text-xs);
	}

	.link-val {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-size: var(--text-sm);
		font-weight: 500;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.link-val:hover,
	.link-val:focus-visible {
		color: var(--accent);
	}
</style>
