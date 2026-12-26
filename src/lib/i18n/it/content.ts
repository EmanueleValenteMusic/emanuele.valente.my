import type { LocaleBundle } from '$lib/types/i18n';
import { bio } from '$lib/data/bio';
import { contactLinks } from '$lib/data/contacts';
import { education, workshops } from '$lib/data/education';
import { sectionPhotos } from '$lib/data/live-photos';
import { profile } from '$lib/data/profile';
import { projects } from '$lib/data/projects';
import { sections } from '$lib/data/sections';
import { softwareProjects } from '$lib/data/software';
import { teachingRoles } from '$lib/data/teaching';
import { itUi } from './ui';

export const itBundle: LocaleBundle = {
	locale: 'it',
	ui: itUi,
	profile,
	bio,
	sections,
	education,
	workshops,
	teachingRoles,
	projects,
	softwareProjects,
	contactLinks,
	sectionPhotos
};
