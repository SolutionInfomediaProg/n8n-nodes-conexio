// Node properties, built from the catalogue.
import type { INodeProperties, INodePropertyCollection, INodePropertyOptions } from 'n8n-workflow';

import { CATALOGUE } from './catalogue';
import type { Champ, Entite } from './types';

const bas = (s: string) =>
	s
		.split(' ')
		.map((m) => (/^[A-Z]{2,}$/.test(m) ? m : m.toLowerCase()))
		.join(' ');
const un = (s: string) =>
	/^(payable settings|equipment|company info)$/.test(s) ? s : `${/^[aeiou]/.test(s) ? 'an' : 'a'} ${s}`;
const parNom = <T extends { name: string; displayName?: string }>(l: T[]): T[] =>
	[...l].sort((a, b) => (a.displayName ?? a.name).localeCompare(b.displayName ?? b.name));

export const NOMS_LISTES: Record<string, string> = {
	LigneFacture: 'Lines',
	LignesÉcriture: 'Lines',
	ListeTelephonique: 'Phone Numbers',
	ListePaiement: 'Payment Methods',
	Liste_PaiementFacture: 'Paid Invoices',
	groupeTaxeDetails: 'Taxes',
	ReceiptLines: 'Receipt Lines',
	TimeSheetLines: 'Timesheet Lines',
	ProductLines: 'Product Lines',
};
export const listesDe = (champs: Champ[]) => [
	...new Set(champs.filter((c) => c.liste).map((c) => c.liste as string)),
];
export const nomParametreListe = (liste: string) =>
	`list_${liste.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`;

const champ = (c: Champ, modifier: boolean): INodeProperties => {
	const aide = !modifier && !c.requis && c.requisPour.length ? `Required for ${c.requisPour.join(', ')}` : undefined;
	const base = { displayName: c.libelle, name: c.cle, ...(aide ? { description: aide } : {}) };
	if (c.type === 'boolean') return { ...base, type: 'boolean', default: false };
	if (c.type === 'date') return { ...base, type: 'dateTime', default: '' };
	if (c.type === 'number' || c.type === 'integer') return { ...base, type: 'number', default: 0 };
	return { ...base, type: 'string', default: '' };
};

// A line shows all its fields: a number or boolean left empty must not be sent as 0 or false.
const champLigne = (c: Champ, modifier: boolean): INodeProperties => {
	const p = champ(c, modifier);
	return p.type === 'number' || p.type === 'boolean' ? { ...p, type: 'string', default: '' } : p;
};

const champsEcriture = (e: Entite, modifier: boolean): INodeProperties[] => {
	const champs = modifier ? e.champsModifier : e.champsCreer;
	const displayOptions = { show: { resource: [e.entite], operation: [modifier ? 'update' : 'create'] } };
	const simples = champs.filter((c) => !c.liste);
	const requis = modifier ? [] : simples.filter((c) => c.requis);
	const autres = simples.filter((c) => !requis.includes(c));
	const r: INodeProperties[] = requis.map((c) => ({ ...champ(c, false), required: true, displayOptions }));
	if (autres.length) {
		r.push({
			displayName: modifier ? 'Update Fields' : 'Additional Fields',
			name: modifier ? 'updateFields' : 'additionalFields',
			type: 'collection',
			placeholder: 'Add Field',
			default: {},
			displayOptions,
			options: parNom(autres.map((c) => champ(c, modifier))),
		});
	}
	for (const liste of listesDe(champs)) {
		const groupe: INodePropertyCollection = {
			displayName: NOMS_LISTES[liste] ?? liste,
			name: 'item',
			values: champs.filter((c) => c.liste === liste).map((c) => champLigne(c, modifier)),
		};
		r.push({
			displayName: groupe.displayName,
			name: nomParametreListe(liste),
			type: 'fixedCollection',
			typeOptions: { multipleValues: true },
			placeholder: 'Add Item',
			default: {},
			displayOptions,
			options: [groupe],
		});
	}
	r.push({
		displayName: 'Other Fields (JSON)',
		name: 'otherFields',
		type: 'json',
		default: '',
		displayOptions,
		description: 'A JSON object with any other field of the record, by its Conexio name',
	});
	return r;
};

const inclure = (e: Entite): INodeProperties[] =>
	e.expand.length
		? [
				{
					displayName: 'Include',
					name: 'include',
					type: 'multiOptions',
					default: [],
					displayOptions: { show: { resource: [e.entite], operation: ['get', 'getAll'] } },
					options: parNom(e.expand.map((x) => ({ name: x.libelle, value: x.nom }))),
					description: 'Related details to return with each record, when your system provides them',
				},
			]
		: [];

const champsDeRecherche = (e: Entite) => parNom(e.recherche.map((x) => ({ name: x.libelle, value: x.nom })));
const defautRecherche = (e: Entite) => e.recherche[0].nom;
const defautOperation = (e: Entite) => (e.lire ? 'getAll' : 'create');

const recherche = (e: Entite): INodeProperties[] =>
	e.recherche.length
		? [
				{
					displayName: 'Conditions',
					name: 'conditions',
					type: 'fixedCollection',
					typeOptions: { multipleValues: true },
					placeholder: 'Add Condition',
					default: {},
					displayOptions: { show: { resource: [e.entite], operation: ['getAll'] } },
					description:
						'Every condition must be met. The fields you can search by depend on the system connected to Conexio.',
					options: [
						{
							displayName: 'Condition',
							name: 'item',
							values: [
								{
									displayName: 'Field',
									name: 'field',
									type: 'options',
									default: defautRecherche(e),
									options: champsDeRecherche(e),
								},
								{
									displayName: 'Operator',
									name: 'operator',
									type: 'options',
									default: 'eq',
									options: [
										{ name: 'Contains', value: 'contains' },
										{ name: 'Equals', value: 'eq' },
										{ name: 'Greater Than', value: 'gt' },
										{ name: 'Greater Than or Equal', value: 'ge' },
										{ name: 'Less Than', value: 'lt' },
										{ name: 'Less Than or Equal', value: 'le' },
										{ name: 'Not Equal', value: 'ne' },
									],
								},
								{ displayName: 'Value', name: 'value', type: 'string', default: '' },
							],
						},
					],
				},
			]
		: [];

const operations = (e: Entite): INodeProperties => {
	const options: INodePropertyOptions[] = [];
	const o = bas(e.un);
	const ajouter = (name: string, value: string, action: string, description: string) =>
		options.push({ name, value, action, description });
	// In Acomba, creating a product that already exists updates it; an existing customer or supplier is refused.
	const creation = e.entite === 'Product' ? ', or update it if the product number already exists in Acomba' : '';
	if (e.creer) ajouter('Create', 'create', `Create ${o}`, `Create ${un(`new ${o}`)}${creation}`);
	if (e.lire) {
		ajouter('Get', 'get', `Get ${o}`, `Retrieve ${un(o)}`);
		ajouter('Get Many', 'getAll', `Get many ${bas(e.des)}`, `Retrieve a list of ${bas(e.des)}`);
	}
	if (e.modifier) ajouter('Update', 'update', `Update ${o}`, `Update ${un(o)}`);
	return {
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: [e.entite] } },
		options,
		default: defautOperation(e),
	};
};

const avec = (f: (e: Entite) => boolean) => CATALOGUE.filter(f).map((e) => e.entite);

export const PROPRIETES: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: parNom(CATALOGUE.map((e) => ({ name: e.un, value: e.entite }))),
		default: 'Customer',
	},
	...CATALOGUE.map(operations),
	{
		displayName: 'Identifier',
		name: 'recordId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: avec((e) => e.lire || e.modifier), operation: ['get', 'update'] } },
		description: 'The number of the record in your system, such as the customer number. In Acomba, this is not the internal identifier NoUniqueSystemeSource.',
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: { resource: avec((e) => e.lire), operation: ['getAll'] } },
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		displayOptions: { show: { resource: avec((e) => e.lire), operation: ['getAll'], returnAll: [false] } },
		description: 'Max number of results to return',
	},
	...CATALOGUE.filter((e) => e.lire).flatMap((e) => [...recherche(e), ...inclure(e)]),
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: { resource: avec((e) => e.lire), operation: ['getAll'] } },
		options: [
			{
				displayName: 'Fields',
				name: 'select',
				type: 'string',
				default: '',
				description: 'Comma-separated list of the fields to return, by their Conexio names',
			},
			{
				displayName: 'Filter',
				name: 'filter',
				type: 'string',
				default: '',
				placeholder: "NomClient contains 'Test'",
				description: 'A Conexio filter, added to the conditions above',
			},
			{
				displayName: 'Order By',
				name: 'orderBy',
				type: 'string',
				default: '',
				placeholder: 'NoClient ASC',
				description: 'A field by its Conexio name, followed by ASC or DESC',
			},
		],
	},
	...CATALOGUE.filter((e) => e.creer).flatMap((e) => champsEcriture(e, false)),
	...CATALOGUE.filter((e) => e.modifier).flatMap((e) => champsEcriture(e, true)),
];
