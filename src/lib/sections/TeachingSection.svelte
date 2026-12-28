<script lang="ts">
	import type { TeachingRole } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import type { SectionPhotoAsset } from '$lib/data/live-photos';
	import { itUi } from '$lib/i18n/it/ui';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import SectionPhoto from '$lib/components/ui/SectionPhoto.svelte';
	import Tag from '$lib/components/ui/Tag.svelte';

	type Props = {
		roles: TeachingRole[];
		photo: SectionPhotoAsset;
		ui?: UiStrings;
	};

	let { roles, photo, ui = itUi }: Props = $props();

	let publicSchools = $derived(roles.filter((r) => r.category === 'public-school'));
	let musicSchools = $derived(roles.filter((r) => r.category === 'music-school'));
	let privateLessons = $derived(roles.filter((r) => r.category === 'private'));
</script>

<section id="didattica" class="ev-section" aria-labelledby="heading-didattica">
	<SectionHeading id="didattica" index="03" title={ui.teaching.title} meta="2010-2027" />

	<SectionPhoto
		src={photo.src}
		alt={photo.alt}
		label={ui.teaching.photoLabel}
		objectPosition="center 0%"
		{ui}
	/>

	<div class="sub-block">
		<h3 class="sub-title caps muted">{ui.teaching.publicHeading}</h3>
		<ul class="teach-list dim-list">
			{#each publicSchools as role (role.id)}
				<li class="teach-row dim-row">
					<span class="teach-period tnum muted">{role.period}</span>
					<div class="teach-main">
						<div class="teach-head">
							{#if role.url}
								<a class="teach-inst row-link" href={role.url} target="_blank" rel="noopener noreferrer">
									<span>{role.institution}</span>
									<span class="row-arrow" aria-hidden="true">↗</span>
								</a>
							{:else}
								<span class="teach-inst">{role.institution}</span>
							{/if}
							{#if role.badge}
								<Tag label={role.badge} variant="accent" />
							{/if}
						</div>
						<div class="teach-role muted">{role.role}</div>
						{#if role.note}
							<div class="teach-note muted">{role.note}</div>
						{/if}
					</div>
					<span class="teach-loc muted">{role.location}</span>
				</li>
			{/each}
		</ul>
	</div>

	<div class="sub-block">
		<h3 class="sub-title caps muted">{ui.teaching.musicSchoolsHeading}</h3>
		<ul class="teach-list dim-list">
			{#each musicSchools as role (role.id)}
				<li class="teach-row dim-row">
					<span class="teach-period tnum muted">{role.period}</span>
					<div class="teach-main">
						<div class="teach-head">
							{#if role.url}
								<a class="teach-inst row-link" href={role.url} target="_blank" rel="noopener noreferrer">
									<span>{role.institution}</span>
									<span class="row-arrow" aria-hidden="true">↗</span>
								</a>
							{:else}
								<span class="teach-inst">{role.institution}</span>
							{/if}
							{#if role.badge}
								<Tag label={role.badge} variant="accent" />
							{/if}
						</div>
						<div class="teach-role muted">{role.role}</div>
						{#if role.subjects?.length}
							<ul class="subject-list muted">
								{#each role.subjects as subject}
									<li>- {subject}</li>
								{/each}
							</ul>
						{/if}
					</div>
					<span class="teach-loc muted">{role.location}</span>
				</li>
			{/each}
		</ul>
	</div>

	<div class="sub-block">
		<h3 class="sub-title caps muted">{ui.teaching.privateHeading}</h3>
		{#each privateLessons as role (role.id)}
			<div class="private-box">
				<div class="private-head">
					{#if role.url}
						<a class="teach-inst row-link" href={role.url}>
							<span>{role.institution}</span>
							<span class="row-arrow" aria-hidden="true">↓</span>
						</a>
					{:else}
						<span class="teach-inst">{role.institution}</span>
					{/if}
					<span class="teach-period tnum muted">{role.period}</span>
				</div>
				{#if role.subjects?.length}
					<p class="teach-role muted">{role.subjects.join(' · ')}</p>
				{/if}
				{#if role.note}
					<p class="teach-note muted">{role.note}</p>
				{/if}
			</div>
		{/each}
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

	.teach-list {
		border-top: 1px solid var(--border);
	}

	.teach-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--s-1) var(--s-4);
		padding-block: var(--s-4);
		border-bottom: 1px solid var(--border);
		transition: opacity var(--dur-fast) var(--ease-editorial);
	}

	@media (min-width: 640px) {
		.teach-row {
			grid-template-columns: 118px 1fr auto;
			align-items: baseline;
		}

		.teach-loc {
			white-space: nowrap;
		}
	}

	.teach-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s-2);
	}

	.teach-inst {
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

	.teach-period,
	.teach-loc {
		font-size: var(--text-xs);
	}

	.teach-role,
	.teach-note,
	.subject-list {
		font-size: var(--text-sm);
		margin-top: 3px;
	}

	.subject-list {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.private-box {
		padding: var(--s-4);
		border: 1px solid var(--border);
		background: var(--bg-elevated);
	}

	.private-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--s-2);
		margin-bottom: var(--s-1);
	}
</style>
