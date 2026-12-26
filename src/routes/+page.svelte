<script lang="ts">
	import { onMount } from 'svelte';
	import { youtubeVideos } from '$lib/data/youtube';
	import { concerts } from '$lib/data/concerts';
	import { photos } from '$lib/data/photography';
	import { sections as baseSections } from '$lib/data/sections';
	import { getLocaleBundle } from '$lib/i18n';

	import { createThemeController } from '$lib/logic/theme.svelte';
	import { createLocaleController } from '$lib/logic/locale.svelte';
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
	const localeCtrl = createLocaleController();
	const gateCtrl = createGateController();
	const scrollSpy = createScrollSpy(baseSections.map((s) => s.id));
	let bundle = $derived(getLocaleBundle(localeCtrl.current));
	const clock = createClock('Europe/Rome');

	let jsonLd = $derived.by(() => {
		const siteUrl = `https://${bundle.profile.domain}/`;
		const websiteId = `${siteUrl}#website`;
		const personId = `${siteUrl}#person`;
		const isIt = localeCtrl.current === 'it';
		return JSON.stringify({
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'WebSite',
					'@id': websiteId,
					url: siteUrl,
					name: bundle.profile.fullName,
					inLanguage: ['it-IT', 'en-US'],
					publisher: { '@id': personId }
				},
				{
					'@type': 'Person',
					'@id': personId,
					name: bundle.profile.fullName,
					givenName: 'Emanuele',
					familyName: 'Valente',
					alternateName: bundle.profile.handle,
					jobTitle: bundle.profile.roles.join(', '),
					description: bundle.ui.meta.description,
					url: siteUrl,
					mainEntityOfPage: { '@id': websiteId },
					image: `${siteUrl}${bundle.profile.portraitSrc.replace(/^\.?\//, '')}`,
					address: {
						'@type': 'PostalAddress',
						addressLocality: 'Genova',
						addressCountry: 'IT'
					},
					alumniOf: [
						{ '@type': 'CollegeOrUniversity', name: 'Conservatorio Niccolò Paganini di Genova' },
						{ '@type': 'CollegeOrUniversity', name: 'Conservatorio Lorenzo Perosi di Campobasso' }
					],
					worksFor: [
						{ '@type': 'EducationalOrganization', name: 'Istituto Comprensivo Voltri 1' },
						{ '@type': 'EducationalOrganization', name: 'Associazione Musicale Trillargento' }
					],
					memberOf: [
						{ '@type': 'MusicGroup', name: 'The Truffle Valley Boys' },
						{ '@type': 'MusicGroup', name: 'Nuova Orchestra Genovese' },
						{ '@type': 'MusicGroup', name: 'Uke Swing' }
					],
					knowsAbout: isIt
						? [
								'Contrabbasso',
								'Basso Elettrico',
								'Jazz',
								'Bluegrass',
								'Musica Classica',
								'Composizione',
								'Didattica Musicale'
							]
						: [
								'Double Bass',
								'Electric Bass',
								'Jazz',
								'Bluegrass',
								'Classical Music',
								'Composition',
								'Music Education'
							],
					sameAs: bundle.contactLinks.filter((l) => l.kind !== 'document').map((l) => l.href)
				}
			]
		});
	});

	onMount(() => {
		localeCtrl.syncDocumentLang();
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
	<title>{bundle.ui.meta.title}</title>
	<meta name="description" content={bundle.ui.meta.description} />
	<meta name="author" content={bundle.profile.fullName} />
	<link rel="canonical" href="https://{bundle.profile.domain}/" />
	<meta property="og:type" content="profile" />
	<meta property="og:site_name" content={bundle.profile.fullName} />
	<meta property="og:locale" content={localeCtrl.current === 'it' ? 'it_IT' : 'en_US'} />
	<meta property="og:locale:alternate" content={localeCtrl.current === 'it' ? 'en_US' : 'it_IT'} />
	<meta property="og:title" content={bundle.ui.meta.title} />
	<meta property="og:description" content={bundle.profile.tagline} />
	<meta property="og:url" content="https://{bundle.profile.domain}/" />
	<meta property="og:image" content="https://{bundle.profile.domain}/og-image.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={bundle.ui.meta.title} />
	<meta name="twitter:description" content={bundle.profile.tagline} />
	<meta name="twitter:image" content="https://{bundle.profile.domain}/og-image.jpg" />
	{@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>

<a class="skip-link" href="#biografia">{bundle.ui.meta.skipToContent}</a>

<EntryGate
	profile={bundle.profile}
	isOpen={gateCtrl.isOpen}
	timeText={clock.timeText}
	theme={themeCtrl.current}
	ui={bundle.ui}
	onEnter={gateCtrl.enter}
	onToggleTheme={themeCtrl.toggle}
	onToggleLocale={localeCtrl.toggle}
/>

<div
	class="site-shell"
	inert={gateCtrl.isOpen && gateCtrl.hasInitialized}
	aria-hidden={gateCtrl.isOpen && gateCtrl.hasInitialized ? true : undefined}
>
	<SideNav
		sections={bundle.sections}
		activeId={scrollSpy.activeId}
		ui={bundle.ui}
		onSelect={(id) => scrollSpy.setActive(id)}
	/>

	<main class="main-column">
		<header class="page-intro">
			<h1 class="intro-name caps">
				<span>{bundle.profile.fullName}</span>
				<span class="intro-kanji muted" lang="ja" aria-hidden="true">音楽</span>
			</h1>
			<div class="intro-sub muted">
				{bundle.profile.roles.join(' · ')} ({bundle.profile.location})
			</div>
		</header>

		<BioSection content={bundle.bio} photo={bundle.sectionPhotos.biografia} ui={bundle.ui} />
		<EducationSection
			education={bundle.education}
			workshops={bundle.workshops}
			photo={bundle.sectionPhotos.formazione}
			ui={bundle.ui}
		/>
		<TeachingSection
			roles={bundle.teachingRoles}
			photo={bundle.sectionPhotos.didattica}
			ui={bundle.ui}
		/>
		<ProjectsSection
			projects={bundle.projects}
			{youtubeVideos}
			photo={bundle.sectionPhotos.progetti}
			ui={bundle.ui}
		/>
		<ConcertsSection {concerts} ui={bundle.ui} />
		<SoftwareSection projects={bundle.softwareProjects} ui={bundle.ui} />
		<PhotographySection {photos} ui={bundle.ui} />
		<ContactsSection
			profile={bundle.profile}
			links={bundle.contactLinks}
			photo={bundle.sectionPhotos.contatti}
			ui={bundle.ui}
		/>

		<Footer profile={bundle.profile} ui={bundle.ui} />
	</main>

	{#if !gateCtrl.isOpen}
		<FloatingBar
			sections={bundle.sections}
			activeId={scrollSpy.activeId}
			theme={themeCtrl.current}
			ui={bundle.ui}
			onToggleTheme={themeCtrl.toggle}
			onToggleLocale={localeCtrl.toggle}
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
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.4em;
		font-size: clamp(1.35rem, 2.5vw, 1.85rem);
		font-weight: 600;
		line-height: 1.15;
		letter-spacing: 0.03em;
		color: var(--ink);
	}

	.intro-kanji {
		font-size: 1.18em;
		font-weight: 400;
		line-height: 1;
		letter-spacing: 0.04em;
		text-transform: none;
	}

	.intro-sub {
		font-size: var(--text-sm);
		line-height: 1.5;
	}
</style>
