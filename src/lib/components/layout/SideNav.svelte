<script lang="ts">
	import type { SectionDef, SectionId } from '$lib/types/navigation';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';

	type Props = {
		sections: SectionDef[];
		activeId: SectionId;
		ui?: UiStrings;
		onSelect: (id: SectionId) => void;
	};

	let { sections, activeId, ui = itUi, onSelect }: Props = $props();
</script>

<nav class="sidenav" aria-label={ui.nav.ariaLabel}>
	<ul class="sidenav-list tnum">
		{#each sections as sec (sec.id)}
			<li>
				<a
					href="#{sec.id}"
					class={['sidenav-link', activeId === sec.id && 'active']}
					aria-current={activeId === sec.id ? 'true' : undefined}
					onclick={() => onSelect(sec.id)}
				>
					<span class="sec-idx">{sec.index}</span>
					<span>{sec.shortLabel}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.sidenav {
		display: none;
	}

	@media (min-width: 1120px) {
		.sidenav {
			display: block;
			position: fixed;
			top: var(--s-8);
			right: var(--s-8);
			z-index: var(--z-sidenav);
			width: var(--sidenav-w);
		}
	}

	.sidenav-list {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 3px;
	}

	.sidenav-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 2px 6px;
		font-size: var(--text-xs);
		color: var(--ink-muted);
		user-select: none;
		-webkit-tap-highlight-color: transparent;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.sidenav-link:hover {
		color: var(--accent);
	}

	.sidenav-link:focus:not(:focus-visible) {
		outline: none;
	}

	.sidenav-link.active {
		background: var(--inv-bg);
		color: var(--inv-ink);
	}

	.sidenav-link.active:hover {
		color: var(--inv-ink);
	}

	.sec-idx {
		color: var(--accent);
		opacity: 1;
		font-weight: 500;
	}

	.sidenav-link.active .sec-idx {
		color: var(--accent-on-inv);
	}
</style>
