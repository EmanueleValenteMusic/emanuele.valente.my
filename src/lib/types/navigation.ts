export type SectionId =
	| 'biografia'
	| 'formazione'
	| 'didattica'
	| 'progetti'
	| 'concerti'
	| 'software'
	| 'fotografia'
	| 'contatti';

export type SectionDef = {
	id: SectionId;
	index: string;
	label: string;
	shortLabel: string;
};
