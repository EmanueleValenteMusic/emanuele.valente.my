<script lang="ts">
	import type { Snippet } from 'svelte';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/400-italic.css';
	import '@fontsource/ibm-plex-mono/500.css';
	import '@fontsource/ibm-plex-mono/600.css';
	import '../styles/reset.css';
	import '../styles/tokens.css';
	import '../styles/typography.css';
	import '../styles/motion.css';
	import '../styles/utilities.css';

	let { children }: { children: Snippet } = $props();
</script>

{@render children()}
