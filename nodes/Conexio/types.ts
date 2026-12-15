export interface Champ {
	cle: string;
	liste: string | null;
	chemin: string[];
	type: string;
	libelle: string;
	requis: boolean;
	requisPour: string[];
}

export interface Entite {
	entite: string;
	un: string;
	des: string;
	cle: string | null;
	lire: boolean;
	creer: boolean;
	modifier: boolean;
	enveloppe: string | null;
	upsertAcomba: boolean;
	cleDansCorps: boolean;
	dateModif: string | null;
	dateDoc: string | null;
	recherche: Array<{ nom: string; type: string; libelle: string }>;
	expand: Array<{ nom: string; libelle: string }>;
	champsCreer: Champ[];
	champsModifier: Champ[];
	sortie: Array<{ cle: string; type: string; libelle: string }>;
}
