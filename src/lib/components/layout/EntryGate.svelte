<script lang="ts">
	import type { Profile } from '$lib/types/content';
	import type { ThemeMode } from '$lib/types/theme';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import ThemeToggle from '$lib/components/ui/ThemeToggle.svelte';
	import Lightbox from '$lib/components/ui/Lightbox.svelte';
	import { openMailClient } from '$lib/logic/email';

	type Props = {
		profile: Profile;
		isOpen: boolean;
		timeText: string;
		theme: ThemeMode;
		ui?: UiStrings;
		onEnter: () => void;
		onToggleTheme: () => void;
		onToggleLocale: () => void;
	};

	let {
		profile,
		isOpen,
		timeText,
		theme,
		ui = itUi,
		onEnter,
		onToggleTheme,
		onToggleLocale
	}: Props = $props();
	let enterBtn = $state<HTMLButtonElement | null>(null);
	let portraitOpen = $state(false);

	function handleKeydown(e: KeyboardEvent) {
		if (!isOpen || portraitOpen) return;
		if (e.key === 'Enter' && document.activeElement === document.body) {
			e.preventDefault();
			onEnter();
		}
	}

	$effect(() => {
		if (isOpen) {
			const prevOverflow = document.body.style.overflow;
			document.body.style.overflow = 'hidden';
			requestAnimationFrame(() => enterBtn?.focus({ preventScroll: true }));
			return () => {
				document.body.style.overflow = prevOverflow;
			};
		}
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<div
	class={['entry-gate', !isOpen && 'closed']}
	role="dialog"
	aria-modal={isOpen}
	aria-hidden={!isOpen}
	aria-label="{ui.gate.ariaLabel} {profile.fullName}"
	inert={!isOpen}
>
	<div class="gate-top">
		<div class="gate-brand caps tnum">
			<span>{profile.shortName}</span>
			<span class="muted">/</span>
			<span class="muted">card</span>
		</div>
		<div class="gate-meta">
			<span class="gate-loc caps tnum muted">{profile.location} · {timeText}</span>
			<ThemeToggle {theme} onToggle={onToggleTheme} {ui} />
			<button
				type="button"
				class="gate-lang caps"
				onclick={onToggleLocale}
				aria-label={ui.locale.toggleAriaLabel}
				title={ui.locale.toggleTitle}
			>
				{ui.locale.buttonLabel}
			</button>
		</div>
	</div>

	<div class="gate-center">
		<figure class="portrait-frame">
			<button
				type="button"
				class="portrait-btn"
				onclick={() => (portraitOpen = true)}
				aria-label="{ui.gate.enlargePortraitAria} {profile.fullName}"
			>
				<img
					src={profile.portraitSrc}
					alt={profile.portraitAlt}
					width="450"
					height="562"
					loading="eager"
					decoding="sync"
				/>
			</button>
		</figure>

		<div class="gate-identity">
			<h1 class="gate-name">{profile.fullName}</h1>
			<p class="gate-roles">{profile.roles.join(' · ')}</p>
			<p class="gate-tagline muted">{profile.tagline}</p>

			<div class="gate-cta-row">
				<button
					bind:this={enterBtn}
					type="button"
					class="ev-btn ev-btn--inv gate-enter"
					onclick={onEnter}
				>
					<span>{ui.gate.enter}</span>
					<span aria-hidden="true">↓</span>
				</button>
				<a class="ev-btn ev-btn--ghost" href={profile.cvPdfUrl} target="_blank" rel="noopener">
					{ui.gate.cvPdf}
				</a>
			</div>
		</div>
	</div>

	<div class="gate-bottom">
		<button type="button" class="gate-mail link-inline" onclick={openMailClient}>
			{ui.gate.writeEmail}
		</button>
		<ul class="gate-links caps">
			{#each profile.quickLinks as link (link.url)}
				<li>
					<a href={link.url} target="_blank" rel="noopener noreferrer" class="gate-link">
						{link.label} <span aria-hidden="true">↗</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>

	<Lightbox
		items={[{ src: profile.portraitSrc, alt: profile.portraitAlt, label: profile.fullName }]}
		activeIndex={portraitOpen ? 0 : null}
		{ui}
		onClose={() => (portraitOpen = false)}
	/>
</div>

<style>
	.entry-gate {
		position: fixed;
		inset: 0;
		z-index: var(--z-gate);
		height: 100dvh;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: var(--s-4) var(--page-px);
		background: var(--bg);
		color: var(--ink);
		transform: translateY(0);
		transition:
			transform var(--dur-gate) var(--ease-editorial),
			visibility 0s linear 0s;
		visibility: visible;
	}

	.entry-gate::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 0;
		pointer-events: none;
		background-image: var(--grain-image);
		background-repeat: repeat;
		background-size: 160px 160px;
		opacity: var(--grain-opacity);
		mix-blend-mode: var(--grain-blend);
	}

	.entry-gate.closed {
		transform: translateY(-100%);
		visibility: hidden;
		pointer-events: none;
		transition:
			transform var(--dur-gate) var(--ease-editorial),
			visibility 0s linear var(--dur-gate);
	}

	.gate-top,
	.gate-bottom {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--s-4);
		font-size: var(--text-xs);
	}

	.gate-brand {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-weight: 500;
	}

	.gate-meta {
		display: inline-flex;
		align-items: center;
		gap: var(--s-2);
	}

	.gate-lang {
		padding: 4px 8px;
		font-size: var(--text-xs);
		font-weight: 500;
		color: var(--ink-muted);
		border: 1px solid transparent;
		transition:
			color var(--dur-fast) var(--ease-editorial),
			border-color var(--dur-fast) var(--ease-editorial);
	}

	.gate-lang:hover,
	.gate-lang:focus-visible {
		color: var(--ink);
		border-color: var(--border);
	}

	.gate-loc {
		display: none;
	}

	@media (min-width: 520px) {
		.gate-loc {
			display: inline;
		}
	}

	.gate-center {
		position: relative;
		z-index: 1;
		width: min(760px, 100%);
		margin-inline: auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--s-6);
		align-items: center;
	}

	@media (min-width: 720px) {
		.gate-center {
			grid-template-columns: 240px 1fr;
			gap: var(--s-12);
		}
	}

	.portrait-frame {
		width: min(210px, 52vw);
		aspect-ratio: 4 / 5;
		border: 1px solid var(--border-strong);
		overflow: hidden;
		background: var(--bg-elevated);
		animation: ev-portrait var(--dur-slow) var(--ease-out-expo) both;
	}

	@media (min-width: 720px) {
		.portrait-frame {
			width: 240px;
		}
	}

	.portrait-btn {
		display: block;
		width: 100%;
		height: 100%;
		cursor: zoom-in;
	}

	.portrait-btn img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 20%;
		transition: transform var(--dur-base) var(--ease-out-expo);
	}

	.portrait-btn:hover img,
	.portrait-btn:focus-visible img {
		transform: scale(1.025);
	}

	.gate-identity {
		display: flex;
		flex-direction: column;
		gap: var(--s-3);
		animation: ev-rise var(--dur-slow) var(--ease-out-expo) 60ms both;
	}

	.gate-name {
		font-size: var(--text-display);
		font-weight: 500;
		line-height: 1.08;
		letter-spacing: -0.02em;
		text-transform: uppercase;
	}

	.gate-roles {
		font-size: var(--text-base);
		color: var(--accent);
	}

	.gate-tagline {
		font-size: var(--text-sm);
		max-width: 52ch;
		text-wrap: balance;
	}

	.gate-cta-row {
		margin-top: var(--s-3);
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-3);
		align-items: center;
	}

	.gate-enter {
		padding: 10px 22px;
		font-weight: 500;
	}

	.gate-mail {
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.gate-links {
		display: inline-flex;
		flex-wrap: wrap;
		gap: var(--s-4);
	}

	.gate-link {
		color: var(--ink-muted);
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.gate-link:hover,
	.gate-link:focus-visible {
		color: var(--accent);
	}
</style>
