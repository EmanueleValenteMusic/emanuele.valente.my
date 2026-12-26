<script lang="ts">
	import type { Profile } from '$lib/types/content';

	type Props = {
		profile: Profile;
	};

	let { profile }: Props = $props();
</script>

<footer class="site-footer muted tnum">
	<div>© 2026 {profile.fullName} · {profile.location}</div>
	<div>{profile.domain} · aggiornato {profile.lastUpdated}</div>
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
