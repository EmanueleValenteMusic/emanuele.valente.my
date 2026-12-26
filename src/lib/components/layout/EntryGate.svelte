<script lang="ts">
	import type { Profile } from '$lib/types/content';
	import type { ThemeMode } from '$lib/types/theme';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import ThemeToggle from '$lib/components/ui/ThemeToggle.svelte';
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

	function handleKeydown(e: KeyboardEvent) {
		if (!isOpen) return;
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
	<img
		class="gate-bg"
		src={profile.portraitSrc}
		alt={profile.portraitAlt}
		width="2880"
		height="1620"
		loading="eager"
		decoding="sync"
	/>
	<div class="gate-scrim" aria-hidden="true"></div>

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
		<div class="gate-identity">
			<p class="gate-name">{profile.fullName}</p>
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
</div>

<style>
	.entry-gate {
		--bg: #000000;
		--bg-elevated: #0e0e0e;
		--ink: #f5f4f0;
		--ink-muted: #b0b0ac;
		--ink-subtle: #848480;
		--border: rgba(245, 244, 240, 0.22);
		--border-strong: rgba(245, 244, 240, 0.5);
		--accent: #f5f4f0;
		--inv-bg: #f5f4f0;
		--inv-ink: #080808;
		--grain-opacity: 0.1;
		--grain-blend: screen;

		position: fixed;
		inset: 0;
		z-index: var(--z-gate);
		height: 100dvh;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: var(--s-4) var(--page-px);
		background: #000000;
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
		z-index: 2;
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

	.gate-bg {
		position: absolute;
		top: 0;
		left: 0;
		z-index: 0;
		width: 100%;
		height: 58dvh;
		object-fit: cover;
		object-position: 74% 18%;
		pointer-events: none;
		user-select: none;
	}

	.gate-scrim {
		position: absolute;
		inset: 0;
		z-index: 1;
		pointer-events: none;
		background: linear-gradient(
			to bottom,
			rgba(0, 0, 0, 0.82) 0%,
			rgba(0, 0, 0, 0.45) 8%,
			rgba(0, 0, 0, 0) 18%,
			rgba(0, 0, 0, 0) 40%,
			rgba(0, 0, 0, 0.92) 56%,
			#000000 66%
		);
	}

	@media (min-width: 768px) {
		.gate-bg {
			inset: 0;
			height: 100%;
			object-position: 75% 28%;
		}

		.gate-scrim {
			background:
				radial-gradient(
					ellipse 48vw 62vh at 20% 50%,
					rgba(0, 0, 0, 0.72) 0%,
					rgba(0, 0, 0, 0.42) 45%,
					rgba(0, 0, 0, 0) 78%
				),
				linear-gradient(
					90deg,
					rgba(0, 0, 0, 0.92) 0%,
					rgba(0, 0, 0, 0.76) 34%,
					rgba(0, 0, 0, 0.28) 50%,
					rgba(0, 0, 0, 0) 68%
				),
				linear-gradient(
					to bottom,
					rgba(0, 0, 0, 0.82) 0%,
					rgba(0, 0, 0, 0.48) 7%,
					rgba(0, 0, 0, 0) 16%,
					rgba(0, 0, 0, 0) 88%,
					rgba(0, 0, 0, 0.65) 100%
				);
		}
	}

	.gate-top,
	.gate-bottom {
		position: relative;
		z-index: 3;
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
		z-index: 3;
		width: 100%;
		max-width: 100%;
		margin-top: auto;
		padding-bottom: var(--s-4);
	}

	@media (min-width: 768px) {
		.gate-center {
			width: min(500px, 42vw);
			max-width: none;
			margin-top: 0;
			margin-inline: 0;
			padding-bottom: 0;
			padding-left: clamp(0px, 3vw, 48px);
		}
	}

	.gate-identity {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		gap: var(--s-3);
		animation: ev-rise var(--dur-slow) var(--ease-out-expo) 60ms both;
	}

	.gate-name {
		font-size: clamp(1.75rem, 3.2vw, 2.75rem);
		font-weight: 500;
		line-height: 1.08;
		letter-spacing: -0.02em;
		text-transform: uppercase;
		text-shadow: 0 2px 16px rgba(0, 0, 0, 0.72);
	}

	.gate-roles {
		font-size: var(--text-base);
		color: var(--accent);
		text-shadow: 0 2px 16px rgba(0, 0, 0, 0.72);
	}

	.gate-tagline {
		font-size: var(--text-sm);
		max-width: 52ch;
		text-shadow: 0 2px 16px rgba(0, 0, 0, 0.72);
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

	.gate-enter:hover,
	.gate-enter:focus-visible {
		background: #ffffff;
		border-color: #ffffff;
		color: #080808;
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
