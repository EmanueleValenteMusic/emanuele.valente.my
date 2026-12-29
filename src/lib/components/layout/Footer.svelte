<script lang="ts">
	import type { Profile } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';
	import PrivacyModal from '$lib/components/ui/PrivacyModal.svelte';

	type Props = {
		profile: Profile;
		ui?: UiStrings;
	};

	let { profile, ui = itUi }: Props = $props();
	let privacyOpen = $state(false);
</script>

<footer class="site-footer muted tnum">
	<div>© 2026 {profile.fullName} · {profile.location}</div>
	<div class="footer-right">
		<span>{profile.domain} · {ui.footer.updated} {profile.lastUpdated}</span>
		<span aria-hidden="true">·</span>
		<button type="button" class="footer-privacy" onclick={() => (privacyOpen = true)}>
			{ui.footer.privacyPolicy}
		</button>
	</div>
</footer>

<PrivacyModal open={privacyOpen} {ui} onClose={() => (privacyOpen = false)} />

<style>
	.site-footer {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--s-2) var(--s-6);
		padding-top: var(--s-6);
		padding-bottom: 84px;
		border-top: 1px dotted var(--border);
		font-size: var(--text-xs);
	}

	.footer-right {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px;
	}

	.footer-privacy {
		text-decoration: underline;
		text-underline-offset: 3px;
		color: var(--ink-muted);
		-webkit-tap-highlight-color: transparent;
		transition: color var(--dur-fast) var(--ease-editorial);
	}

	.footer-privacy:hover,
	.footer-privacy:focus-visible {
		color: var(--accent);
	}
</style>
