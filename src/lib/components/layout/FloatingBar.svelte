<script lang="ts">
	import type { SectionDef, SectionId } from '$lib/types/navigation';
	import type { ThemeMode } from '$lib/types/theme';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import ThemeToggle from '$lib/components/ui/ThemeToggle.svelte';

	type Props = {
		sections: SectionDef[];
		activeId: SectionId;
		theme: ThemeMode;
		ui?: UiStrings;
		onToggleTheme: () => void;
		onToggleLocale: () => void;
		onReopenGate: () => void;
		onSelect: (id: SectionId) => void;
	};

	let {
		sections,
		activeId,
		theme,
		ui = itUi,
		onToggleTheme,
		onToggleLocale,
		onReopenGate,
		onSelect
	}: Props = $props();
	let menuOpen = $state(false);

	let activeSection = $derived(sections.find((s) => s.id === activeId) ?? sections[0]);

	function handlePick(id: SectionId) {
		onSelect(id);
		menuOpen = false;
	}
</script>

{#if menuOpen}
	<button
		type="button"
		class="drawer-backdrop"
		aria-label={ui.nav.closeMenuBackdrop}
		onclick={() => (menuOpen = false)}
	></button>
	<nav class="mobile-drawer" aria-label={ui.nav.drawerAriaLabel}>
		<ul class="drawer-list tnum">
			{#each sections as sec (sec.id)}
				<li>
					<a
						href="#{sec.id}"
						class={['drawer-link', activeId === sec.id && 'active']}
						onclick={() => handlePick(sec.id)}
					>
						<span class="accent">{sec.index}</span>
						<span>{sec.label}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>
{/if}

<div class="floating-bar tnum" role="region" aria-label={ui.nav.controlsAriaLabel}>
	<button
		type="button"
		class="bar-btn bar-home caps"
		onclick={onReopenGate}
		title={ui.nav.reopenCardTitle}
	>
		EV
	</button>
	<span class="bar-sep" aria-hidden="true">/</span>
	<span
		class="bar-current"
		title={activeSection?.label}
		aria-label={activeSection ? `${activeSection.index} ${activeSection.label}` : undefined}
	>
		{#if activeSection}
			<span class="accent">{activeSection.index}</span>
		{/if}
	</span>

	<span class="bar-sep mobile-only" aria-hidden="true">·</span>
	<button
		type="button"
		class="bar-btn bar-menu mobile-only"
		aria-expanded={menuOpen}
		aria-label={menuOpen ? ui.nav.closeMenu : ui.nav.openMenu}
		onclick={() => (menuOpen = !menuOpen)}
	>
		{#if menuOpen}
			<svg
				width="14"
				height="14"
				viewBox="0 0 14 14"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="square"
				aria-hidden="true"
			>
				<path d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5" />
			</svg>
		{:else}
			<svg
				width="14"
				height="14"
				viewBox="0 0 14 14"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="square"
				aria-hidden="true"
			>
				<path d="M1.5 3.5H12.5M1.5 7H12.5M1.5 10.5H12.5" />
			</svg>
		{/if}
	</button>

	<span class="bar-sep" aria-hidden="true">·</span>
	<ThemeToggle {theme} onToggle={onToggleTheme} compact {ui} />

	<span class="bar-sep" aria-hidden="true">·</span>
	<button
		type="button"
		class="bar-btn bar-lang caps"
		onclick={onToggleLocale}
		aria-label={ui.locale.toggleAriaLabel}
		title={ui.locale.toggleTitle}
	>
		{ui.locale.buttonLabel}
	</button>
</div>

<style>
	.floating-bar {
		position: fixed;
		left: var(--page-px);
		bottom: max(var(--s-4), env(safe-area-inset-bottom));
		z-index: var(--z-floating);
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 6px 12px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--bg-translucent);
		font-size: var(--text-xs);
		max-width: calc(100vw - var(--page-px) * 2);
	}

	@media (hover: hover) and (pointer: fine) {
		.floating-bar {
			backdrop-filter: blur(8px);
			-webkit-backdrop-filter: blur(8px);
		}
	}

	.bar-btn {
		display: inline-flex;
		align-items: center;
		padding: 4px 5px;
		color: var(--ink-muted);
		-webkit-tap-highlight-color: transparent;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.bar-btn:hover,
	.bar-btn:focus-visible {
		color: var(--accent);
	}

	.bar-home {
		color: var(--ink);
		font-weight: 600;
	}

	.bar-current {
		display: inline-flex;
		align-items: center;
		color: var(--ink);
		white-space: nowrap;
	}

	.bar-menu {
		padding: 2px;
	}

	.bar-lang {
		font-weight: 500;
		letter-spacing: 0.04em;
		padding: 2px 3px;
	}

	.bar-sep {
		color: var(--border-strong);
		opacity: 0.35;
	}

	.mobile-only {
		display: inline-flex;
	}

	@media (min-width: 1120px) {
		.mobile-only {
			display: none;
		}
	}

	.drawer-backdrop {
		position: fixed;
		inset: 0;
		z-index: calc(var(--z-drawer) - 1);
		background: rgba(14, 14, 13, 0.35);
	}

	.mobile-drawer {
		position: fixed;
		left: var(--page-px);
		bottom: calc(62px + env(safe-area-inset-bottom));
		z-index: var(--z-drawer);
		min-width: 220px;
		max-height: calc(100dvh - 100px);
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: var(--s-2);
		border: 1px solid var(--border-strong);
		background: var(--bg);
		animation: ev-rise var(--dur-fast) var(--ease-out-expo);
	}

	.drawer-list {
		display: flex;
		flex-direction: column;
	}

	.drawer-link {
		display: flex;
		gap: var(--s-3);
		padding: 8px 10px;
		font-size: var(--text-sm);
		color: var(--ink-muted);
	}

	.drawer-link.active {
		background: var(--inv-bg);
		color: var(--inv-ink);
	}

	.drawer-link.active .accent {
		color: var(--accent-on-inv);
	}
</style>
