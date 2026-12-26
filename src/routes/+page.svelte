<script lang="ts">
	import { onMount } from 'svelte';
	import { profile } from '$lib/data/profile';
	import { bio } from '$lib/data/bio';
	import { education, workshops } from '$lib/data/education';
	import { teachingRoles } from '$lib/data/teaching';
	import { projects } from '$lib/data/projects';
	import { youtubeVideos } from '$lib/data/youtube';
	import { concerts } from '$lib/data/concerts';
	import { softwareProjects } from '$lib/data/software';
	import { photos } from '$lib/data/photography';
	import { contactLinks } from '$lib/data/contacts';
	import { sections } from '$lib/data/sections';

	import { createThemeController } from '$lib/logic/theme.svelte';
	import { createGateController } from '$lib/logic/gate.svelte';
	import { createScrollSpy } from '$lib/logic/scrollspy.svelte';
	import { createClock } from '$lib/logic/clock.svelte';

	import EntryGate from '$lib/components/layout/EntryGate.svelte';
	import SideNav from '$lib/components/layout/SideNav.svelte';
	import FloatingBar from '$lib/components/layout/FloatingBar.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';

	import BioSection from '$lib/sections/BioSection.svelte';
	import EducationSection from '$lib/sections/EducationSection.svelte';
	import TeachingSection from '$lib/sections/TeachingSection.svelte';
	import ProjectsSection from '$lib/sections/ProjectsSection.svelte';
	import ConcertsSection from '$lib/sections/ConcertsSection.svelte';
	import SoftwareSection from '$lib/sections/SoftwareSection.svelte';
	import PhotographySection from '$lib/sections/PhotographySection.svelte';
	import ContactsSection from '$lib/sections/ContactsSection.svelte';

	const themeCtrl = createThemeController();
	const gateCtrl = createGateController();
	const scrollSpy = createScrollSpy(sections.map((s) => s.id));
	const clock = createClock(profile.timezone);

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: profile.fullName,
		alternateName: profile.handle,
		jobTitle: profile.roles.join(', '),
		url: `https://${profile.domain}/`,
		image: `https://${profile.domain}/${profile.portraitSrc.replace(/^\.?\//, '')}`,
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Genova',
			addressCountry: 'IT'
		},
		alumniOf: [
			{ '@type': 'CollegeOrUniversity', name: 'Conservatorio Niccolò Paganini di Genova' },
			{ '@type': 'CollegeOrUniversity', name: 'Conservatorio Lorenzo Perosi di Campobasso' }
		],
		sameAs: contactLinks.filter((l) => l.kind !== 'document').map((l) => l.href)
	});

	onMount(() => {
		const targetSection = gateCtrl.initFromLocation();
		const stopThemeSync = themeCtrl.syncWithSystem();
		const stopSpy = scrollSpy.observe();
		const stopClock = clock.start();

		if (targetSection) {
			scrollSpy.setActive(targetSection);
			requestAnimationFrame(() => {
				document.getElementById(targetSection)?.scrollIntoView({ behavior: 'auto' });
			});
		}

		return () => {
			stopThemeSync();
			stopSpy();
			stopClock();
		};
	});
</script>

<svelte:head>
	<title>{profile.fullName} - Contrabbassista, Bassista e Docente</title>
	<meta
		name="description"
		content="Portfolio e curriculum di Emanuele Valente: contrabbassista, bassista jazz e bluegrass, docente di musica a Genova, The Truffle Valley Boys e software didattico."
	/>
	<link rel="canonical" href="https://{profile.domain}/" />
	<meta property="og:type" content="profile" />
	<meta property="og:title" content="{profile.fullName} - Contrabbassista, Bassista e Docente" />
	<meta property="og:description" content={profile.tagline} />
	<meta property="og:url" content="https://{profile.domain}/" />
	<meta property="og:image" content="https://{profile.domain}/og-image.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="{profile.fullName} - Contrabbassista, Bassista e Docente" />
	<meta name="twitter:description" content={profile.tagline} />
	<meta name="twitter:image" content="https://{profile.domain}/og-image.jpg" />
	{@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>

<a class="skip-link" href="#biografia">Salta al contenuto</a>

<EntryGate
	{profile}
	isOpen={gateCtrl.isOpen}
	timeText={clock.timeText}
	theme={themeCtrl.current}
	onEnter={gateCtrl.enter}
	onToggleTheme={themeCtrl.toggle}
/>

<div class="site-shell" inert={gateCtrl.isOpen} aria-hidden={gateCtrl.isOpen}>
	<SideNav
		{sections}
		activeId={scrollSpy.activeId}
		onSelect={(id) => scrollSpy.setActive(id)}
	/>

	<main class="main-column">
		<header class="page-intro">
			<div class="intro-name caps">{profile.fullName}</div>
			<div class="intro-sub muted">{profile.roles.join(' · ')} ({profile.location})</div>
		</header>

		<BioSection content={bio} />
		<EducationSection {education} {workshops} />
		<TeachingSection roles={teachingRoles} />
		<ProjectsSection {projects} {youtubeVideos} />
		<ConcertsSection {concerts} />
		<SoftwareSection projects={softwareProjects} />
		<PhotographySection {photos} />
		<ContactsSection {profile} links={contactLinks} />

		<Footer {profile} />
	</main>

	{#if !gateCtrl.isOpen}
		<FloatingBar
			{sections}
			activeId={scrollSpy.activeId}
			theme={themeCtrl.current}
			onToggleTheme={themeCtrl.toggle}
			onReopenGate={gateCtrl.reopen}
			onSelect={(id) => scrollSpy.setActive(id)}
		/>
	{/if}
</div>

<style>
	.site-shell {
		position: relative;
		z-index: var(--z-content);
		min-height: 100dvh;
	}

	.main-column {
		width: min(var(--content-max), 100%);
		margin-inline: auto;
		padding-inline: var(--page-px);
	}

	@media (min-width: 1120px) {
		.main-column {
			margin-inline: max(var(--s-12), calc((100vw - var(--content-max) - var(--sidenav-w)) / 2));
		}
	}

	.page-intro {
		padding-top: var(--s-12);
		padding-bottom: var(--s-2);
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.intro-name {
		font-size: clamp(1.35rem, 2.5vw, 1.85rem);
		font-weight: 600;
		line-height: 1.15;
		letter-spacing: 0.03em;
		color: var(--ink);
	}

	.intro-sub {
		font-size: var(--text-sm);
		line-height: 1.5;
	}
</style>
