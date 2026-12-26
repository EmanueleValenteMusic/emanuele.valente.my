<script lang="ts">
	import type { Profile } from '$lib/types/content';
	import type { UiStrings } from '$lib/types/i18n';
	import { itUi } from '$lib/i18n/it/ui';

	type Props = {
		profile: Profile;
		ui?: UiStrings;
	};

	let { profile, ui = itUi }: Props = $props();
</script>

<footer class="site-footer muted tnum">
	<div>© 2026 {profile.fullName} · {profile.location}</div>
	<div>{profile.domain} · {ui.footer.updated} {profile.lastUpdated}</div>
</footer>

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
</style>
