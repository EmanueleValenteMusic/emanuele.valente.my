<script lang="ts">
	import type { SectionDef, SectionId } from '$lib/types/navigation';
	import type { ThemeMode } from '$lib/types/theme';
	import ThemeToggle from '$lib/components/ui/ThemeToggle.svelte';

	type Props = {
		sections: SectionDef[];
		activeId: SectionId;
		theme: ThemeMode;
		onToggleTheme: () => void;
		onReopenGate: () => void;
		onSelect: (id: SectionId) => void;
	};

	let { sections, activeId, theme, onToggleTheme, onReopenGate, onSelect }: Props = $props();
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
		aria-label="Chiudi menu sezioni"
		onclick={() => (menuOpen = false)}
	></button>
	<nav class="mobile-drawer" aria-label="Indice sezioni">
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

<div class="floating-bar tnum" role="region" aria-label="Controlli rapidi">
	<button
		type="button"
		class="bar-btn bar-home caps"
		onclick={onReopenGate}
		title="Riapri biglietto da visita"
	>
		EV
	</button>
	<span class="bar-sep" aria-hidden="true">/</span>
	<span class="bar-current caps">
		{#if activeSection}
			<span class="accent">{activeSection.index}</span>
			<span>{activeSection.shortLabel}</span>
		{/if}
	</span>

	<span class="bar-sep mobile-only" aria-hidden="true">·</span>
	<button
		type="button"
		class="bar-btn mobile-only caps"
		aria-expanded={menuOpen}
		onclick={() => (menuOpen = !menuOpen)}
	>
		{menuOpen ? '×' : 'indice'}
	</button>

	<span class="bar-sep" aria-hidden="true">·</span>
	<ThemeToggle {theme} onToggle={onToggleTheme} compact />

	<span class="bar-sep" aria-hidden="true">·</span>
	<button
		type="button"
		class="bar-btn caps"
		onclick={onReopenGate}
		aria-label="Apri biglietto da visita"
	>
		card
	</button>
</div>

<style>
	.floating-bar {
		position: fixed;
		left: var(--page-px);
		bottom: var(--s-4);
		z-index: var(--z-floating);
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 6px 12px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--bg-translucent);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		font-size: var(--text-xs);
		max-width: calc(100vw - var(--page-px) * 2);
	}

	.bar-btn {
		color: var(--ink-muted);
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.bar-btn:hover,
	.bar-btn:focus-visible {
		color: var(--ink);
	}

	.bar-home {
		color: var(--ink);
		font-weight: 600;
	}

	.bar-current {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		color: var(--ink);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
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
		bottom: 62px;
		z-index: var(--z-drawer);
		min-width: 220px;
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
		color: inherit;
	}
</style>
