// Pure functions: request bodies, filters, identifiers.
import type { IDataObject } from 'n8n-workflow';

import type { Champ, Entite } from './types';

// Conexio expects dates without a time zone: keep the local time as entered.
export const date = (v: unknown) =>
	String(v)
		.replace(/(\.\d+)?(Z|[+-]\d{2}:?\d{2})$/, '')
		.replace(/T00:00:00(\.0+)?$/, '');

const vide = (v: unknown) => v === undefined || v === null || v === '';
const estObjet = (x: unknown): x is IDataObject => !!x && typeof x === 'object' && !Array.isArray(x);

export const convertir = (v: unknown, type: string): string | number | boolean => {
	if (type === 'date') return date(v);
	if (type === 'number' || type === 'integer') return Number.isNaN(Number(v)) ? String(v) : Number(v);
	if (type === 'boolean') return typeof v === 'boolean' ? v : /^(true|1|yes|y)$/i.test(String(v));
	return String(v);
};

const poser = (objet: IDataObject, chemin: string[], valeur: string | number | boolean) => {
	let o = objet;
	for (const s of chemin.slice(0, -1)) {
		if (!estObjet(o[s])) o[s] = {};
		o = o[s] as IDataObject;
	}
	o[chemin[chemin.length - 1]] = valeur;
};

const fusionner = (a: IDataObject, b: IDataObject): IDataObject => {
	for (const [k, v] of Object.entries(b)) {
		const actuel = a[k];
		a[k] = estObjet(actuel) && estObjet(v) ? fusionner(actuel, v) : v;
	}
	return a;
};

/** saisie: { key: value }; listes: { List: [{ key: value }] }; autres: free JSON. */
export const corps = (
	champs: Champ[],
	saisie: IDataObject,
	listes: Record<string, IDataObject[]>,
	autres: unknown,
): IDataObject => {
	const r: IDataObject = {};
	for (const c of champs) {
		if (!c.liste && !vide(saisie[c.cle])) poser(r, c.chemin, convertir(saisie[c.cle], c.type));
	}
	for (const [nom, lignes] of Object.entries(listes)) {
		const enfants = champs.filter((c) => c.liste === nom);
		const l = lignes
			.map((saisieLigne) => {
				const ligne: IDataObject = {};
				for (const c of enfants) {
					if (!vide(saisieLigne[c.cle])) poser(ligne, c.chemin, convertir(saisieLigne[c.cle], c.type));
				}
				return ligne;
			})
			.filter((x) => Object.keys(x).length);
		if (l.length) r[nom] = l;
	}
	if (!vide(autres)) {
		const libre: unknown = typeof autres === 'string' ? JSON.parse(autres) : autres;
		if (!estObjet(libre)) throw new TypeError('not an object');
		fusionner(r, libre);
	}
	return r;
};

export const filtre = (champ: { nom: string; type: string }, operateur: string, valeur: unknown) => {
	if (champ.type === 'number' || champ.type === 'integer') {
		const n = Number(valeur);
		if (!Number.isFinite(n)) throw new TypeError('not a number');
		return `${champ.nom} ${operateur} ${n}`;
	}
	const v = champ.type === 'date' ? date(valeur) : String(valeur);
	return `${champ.nom} ${operateur} '${v.replace(/'/g, "''")}'`;
};

export const depuis = (champ: string, jours: number, maintenant = Date.now()) =>
	`${champ} ge '${new Date(maintenant - jours * 864e5).toISOString().slice(0, 10)}'`;

// cyrb53: short hash, not for security
const empreinte = (x: unknown) => {
	const s = JSON.stringify(x);
	let a = 0xdeadbeef;
	let b = 0x41c6ce57;
	for (let i = 0; i < s.length; i++) {
		a = Math.imul(a ^ s.charCodeAt(i), 2654435761);
		b = Math.imul(b ^ s.charCodeAt(i), 1597334677);
	}
	a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
	b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
	return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
};

export const identifiant = (entite: Entite, fiche: IDataObject) => {
	const k = ['NoUniqueSystemeSource', 'ErpInternalId', entite.cle, 'Id'].find((n) => n && !vide(fiche[n]));
	return k ? String(fiche[k]) : empreinte(fiche);
};

/** For “new or updated”: changes when the record changes. */
export const identifiantModif = (entite: Entite, fiche: IDataObject) => {
	const quand = entite.dateModif ? fiche[entite.dateModif] : undefined;
	return `${identifiant(entite, fiche)}|${vide(quand) ? empreinte(fiche) : String(quand)}`;
};
