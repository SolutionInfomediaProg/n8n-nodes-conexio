import type {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError, NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

import { appeler, listerTout } from './api';
import { CATALOGUE } from './catalogue';
import { listesDe, nomParametreListe, PROPRIETES } from './proprietes';
import type { Champ, Entite } from './types';
import { corps, filtre } from './valeurs';

function lireCorps(this: IExecuteFunctions, champs: Champ[], modifier: boolean, i: number): IDataObject {
	const saisie: IDataObject = {
		...(this.getNodeParameter(modifier ? 'updateFields' : 'additionalFields', i, {}) as IDataObject),
	};
	if (!modifier) {
		for (const c of champs) if (!c.liste && c.requis) saisie[c.cle] = this.getNodeParameter(c.cle, i) as string;
	}
	const listes: Record<string, IDataObject[]> = {};
	for (const l of listesDe(champs)) {
		listes[l] = ((this.getNodeParameter(nomParametreListe(l), i, {}) as IDataObject).item ?? []) as IDataObject[];
	}
	try {
		return corps(champs, saisie, listes, this.getNodeParameter('otherFields', i, ''));
	} catch {
		throw new NodeOperationError(this.getNode(), '“Other Fields (JSON)” must be a valid JSON object', { itemIndex: i });
	}
}

function resultat(this: IExecuteFunctions, reponse: unknown, i: number): IDataObject {
	const d = (Array.isArray(reponse) ? reponse[0] : reponse) as IDataObject | string | null | undefined;
	if (typeof d === 'string' && d.trim()) return { response: d };
	if (!d || typeof d !== 'object') return { success: true };
	// The API can answer 200 with a failure in the body.
	if (d.ResultType !== undefined && !/^(success|0)$/i.test(String(d.ResultType))) {
		const message = String(d.ResultMessage || 'The system connected to Conexio refused this record');
		throw new NodeApiError(this.getNode(), {}, { message, itemIndex: i });
	}
	const charge = d.ResultPayload as IDataObject | undefined;
	if (!charge || typeof charge !== 'object') return d;
	const { FullTransaction, ...reste } = charge;
	return { ...reste, ...((FullTransaction as IDataObject | null) ?? {}) };
}

async function creer(this: IExecuteFunctions, e: Entite, i: number): Promise<IDataObject[]> {
	const c = lireCorps.call(this, e.champsCreer, false, i);
	const options = {
		body: e.enveloppe ? { [e.enveloppe]: c, ReturnFullTransaction: true } : c,
	};
	return [resultat.call(this, await appeler.call(this, 'POST', e.entite, options, i), i)];
}

async function modifier(this: IExecuteFunctions, e: Entite, id: string, i: number): Promise<IDataObject[]> {
	const c = lireCorps.call(this, e.champsModifier, true, i);
	if (!Object.keys(c).length) {
		throw new NodeOperationError(this.getNode(), 'Fill in at least one field to update', { itemIndex: i });
	}
	if (e.cleDansCorps && e.cle && c[e.cle] === undefined) c[e.cle] = id;
	// Without this header, Acomba creates the record when the identifier is unknown.
	const headers: IDataObject = e.upsertAcomba ? { 'If-Match': '*' } : {};
	return [resultat.call(this, await appeler.call(this, 'PUT', e.entite, { id, body: c, headers }, i), i)];
}

async function chercher(this: IExecuteFunctions, e: Entite, expand: IDataObject, i: number): Promise<IDataObject[]> {
	const conditions = ((this.getNodeParameter('conditions', i, {}) as IDataObject).item ?? []) as IDataObject[];
	const options = this.getNodeParameter('options', i, {}) as IDataObject;
	const filtres = conditions.map((x) => {
		const champ = e.recherche.find((r) => r.nom === x.field) ?? { nom: String(x.field), type: 'string', libelle: '' };
		try {
			return filtre(champ, String(x.operator), x.value);
		} catch {
			const message = `“${champ.libelle}” is a number: the value to search for must be one too`;
			throw new NodeOperationError(this.getNode(), message, { itemIndex: i });
		}
	});
	if (options.filter) filtres.push(String(options.filter));
	const qs: IDataObject = {
		...expand,
		...(filtres.length ? { $filter: filtres.join(' and ') } : {}),
		...(options.select ? { $select: String(options.select).replace(/\s+/g, '') } : {}),
		...(options.orderBy ? { $orderby: options.orderBy } : {}),
	};
	const tout = this.getNodeParameter('returnAll', i) as boolean;
	const maximum = tout ? Infinity : (this.getNodeParameter('limit', i) as number);
	return await listerTout.call(this, e.entite, qs, maximum, i);
}

async function obtenir(this: IExecuteFunctions, e: Entite, id: string, expand: IDataObject, i: number): Promise<IDataObject[]> {
	const d = await appeler.call(this, 'GET', e.entite, { id, qs: expand }, i);
	const fiche = Array.isArray(d) ? (d[0] as unknown) : d;
	if (!fiche || typeof fiche !== 'object') {
		throw new NodeOperationError(this.getNode(), `${e.un} “${id}” was not found`, { itemIndex: i });
	}
	return [fiche as IDataObject];
}

async function executer(this: IExecuteFunctions, e: Entite, operation: string, i: number): Promise<IDataObject[]> {
	if (operation === 'create') return await creer.call(this, e, i);
	const inclure = (this.getNodeParameter('include', i, []) as string[]).join(',');
	const expand: IDataObject = inclure ? { $expand: inclure } : {};
	if (operation === 'getAll') return await chercher.call(this, e, expand, i);
	const id = String(this.getNodeParameter('recordId', i)).trim();
	if (!id) throw new NodeOperationError(this.getNode(), 'The identifier is empty', { itemIndex: i });
	if (operation === 'get') return await obtenir.call(this, e, id, expand, i);
	return await modifier.call(this, e, id, i);
}

export class Conexio implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Conexio',
		name: 'conexio',
		icon: { light: 'file:../../icons/conexio.svg', dark: 'file:../../icons/conexio.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Read and write records in Acomba accounting software, and other accounting and ERP systems',
		defaults: { name: 'Conexio' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'conexioApi', required: true }],
		properties: PROPRIETES,
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const sortie: INodeExecutionData[] = [];
		for (let i = 0; i < items.length; i++) {
			try {
				const nom = this.getNodeParameter('resource', i) as string;
				const e = CATALOGUE.find((x) => x.entite === nom);
				if (!e) throw new NodeOperationError(this.getNode(), `Unknown resource “${nom}”`, { itemIndex: i });
				const fiches = await executer.call(this, e, this.getNodeParameter('operation', i) as string, i);
				sortie.push(...fiches.map((json) => ({ json, pairedItem: { item: i } })));
			} catch (error) {
				if (this.continueOnFail()) {
					sortie.push({ json: { error: (error as Error).message }, pairedItem: { item: i } });
					continue;
				}
				if (error instanceof NodeApiError) throw new NodeApiError(this.getNode(), error as unknown as JsonObject);
				throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
			}
		}
		return [sortie];
	}
}
