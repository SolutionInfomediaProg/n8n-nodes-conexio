import type {
	IDataObject,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IPollFunctions,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

import { lister, listerTout } from './api';
import { CATALOGUE } from './catalogue';
import { depuis, identifiant, identifiantModif } from './valeurs';

const trie = (l: Array<{ name: string; value: string }>) => l.sort((a, b) => a.name.localeCompare(b.name));

export class ConexioTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Conexio Trigger',
		name: 'conexioTrigger',
		icon: { light: 'file:../../icons/conexio.svg', dark: 'file:../../icons/conexio.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle: '={{$parameter["event"] + ": " + $parameter["resource"]}}',
		description: 'Starts the workflow when a record is created or updated',
		defaults: { name: 'Conexio Trigger' },
		polling: true,
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'conexioApi', required: true }],
		properties: [
			{
				displayName: 'Event',
				name: 'event',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'New Document', value: 'new', description: 'A new dated document, such as an invoice' },
					{ name: 'New or Updated Record', value: 'updated', description: 'A record is created or changed' },
				],
				default: 'updated',
			},
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { event: ['updated'] } },
				options: trie(CATALOGUE.filter((e) => e.dateModif).map((e) => ({ name: e.un, value: e.entite }))),
				default: 'Customer',
			},
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { event: ['new'] } },
				options: trie(CATALOGUE.filter((e) => e.dateDoc).map((e) => ({ name: e.un, value: e.entite }))),
				default: 'CustomerInvoice',
			},
			{
				displayName: 'Days to Look Back',
				name: 'days',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 60 },
				default: 7,
				description: 'How far back each check looks',
			},
		],
	};

	async poll(this: IPollFunctions): Promise<INodeExecutionData[][] | null> {
		const nom = this.getNodeParameter('resource') as string;
		const modif = this.getNodeParameter('event') === 'updated';
		const e = CATALOGUE.find((x) => x.entite === nom);
		const champ = modif ? e?.dateModif : e?.dateDoc;
		if (!e || !champ) throw new NodeOperationError(this.getNode(), `“${nom}” has no such event`);

		if (this.getMode() === 'manual') {
			const l = await lister.call(this, e.entite, { $top: 3 });
			return l.length ? [this.helpers.returnJsonArray(l)] : null;
		}

		const jours = Math.min(Math.max(Number(this.getNodeParameter('days', 7)) || 7, 1), 60);
		const fiches = await listerTout.call(this, e.entite, { $filter: depuis(champ, jours) }, 5000);
		const idDe = (f: IDataObject) => (modif ? identifiantModif(e, f) : identifiant(e, f));

		// Kept between two checks: the identifiers already seen in the window, for this event and resource.
		const memoire = this.getWorkflowStaticData('node');
		const cle = `${nom}|${modif}`;
		const premier = memoire.cle !== cle;
		const vus = new Set(premier ? [] : (memoire.vus as string[]));
		const nouvelles = fiches.filter((f) => !vus.has(idDe(f)));
		memoire.cle = cle;
		memoire.vus = [...new Set(fiches.map(idDe))];
		if (premier || !nouvelles.length) return null;
		return [this.helpers.returnJsonArray(nouvelles)];
	}
}
