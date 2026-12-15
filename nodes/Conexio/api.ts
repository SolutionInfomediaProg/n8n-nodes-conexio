import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestMethods,
	IPollFunctions,
} from 'n8n-workflow';
import { NodeApiError } from 'n8n-workflow';

const BASE = 'https://gateway.conexio.dev/api';
const VERSION = '1.0.0';

const MESSAGES: Record<string, string> = {
	'401': 'Conexio refused the licence code or the API key. Check them, and check that the key has not expired.',
	'403': 'This API key is not allowed to do this. Reading needs the entity:read scope, writing needs entity:write.',
	'429': 'Conexio received too many calls: wait a moment before trying again, or check the quota of your licence',
};

/**
 * The gateway can wrap the answer of the accounting system in text:
 * “... (400): { "ResultMessage": "ERREUR - the useful part" }”. Keep the useful part.
 */
const utile = (texte: string): string => {
	const m = /"ResultMessage"\s*:\s*("(?:[^"\\]|\\.)*")/.exec(texte);
	let t = texte;
	if (m) {
		try {
			t = (JSON.parse(m[1]) as string) || texte;
		} catch {
			// not valid JSON: keep the whole text
		}
	}
	return t.replace(/^\s*ERREUR\s*-\s*/i, '').trim().slice(0, 500);
};

/** What the body of an API error says, if it says something. */
const messageDuCorps = (corps: unknown): string | undefined => {
	let d = corps;
	if (typeof d === 'string') {
		try {
			d = JSON.parse(d);
		} catch {
			// plain text
		}
	}
	if (d && typeof d === 'object') {
		const o = d as IDataObject;
		d = o.error ?? o.ResultMessage ?? o.Message ?? o.message;
	}
	return typeof d === 'string' ? utile(d) || undefined : undefined;
};

export async function appeler(
	this: IExecuteFunctions | IPollFunctions,
	methode: IHttpRequestMethods,
	entite: string,
	options: { id?: string; qs?: IDataObject; body?: IDataObject; headers?: IDataObject } = {},
	itemIndex = 0,
): Promise<unknown> {
	const chemin = options.id === undefined ? '' : `/${encodeURIComponent(options.id)}`;
	// Statuses are read here: n8n would drop the text that explains what was refused.
	const reponse = (await this.helpers.httpRequestWithAuthentication.call(this, 'conexioApi', {
		method: methode,
		url: `${BASE}/Entity/${entite}${chemin}`,
		qs: options.qs,
		body: options.body,
		headers: {
			Accept: 'application/json',
			'conexio-agent': `app=n8n, ver="${VERSION}"`,
			...options.headers,
		},
		json: true,
		returnFullResponse: true,
		ignoreHttpStatusErrors: true,
	})) as { statusCode: number; body: unknown };
	if (reponse.statusCode < 400) return reponse.body;

	const duCorps = messageDuCorps(reponse.body);
	const code = String(reponse.statusCode);
	// the limit can also come back inside another status
	const message = MESSAGES[/TooManyRequests/.test(duCorps ?? '') ? '429' : code] ?? duCorps;
	throw new NodeApiError(this.getNode(), {}, { itemIndex, httpCode: code, ...(message ? { message } : {}) });
}

/** The records of a list response. A response that is not JSON is an error, never an empty list. */
export async function lister(
	this: IExecuteFunctions | IPollFunctions,
	entite: string,
	qs: IDataObject,
	itemIndex = 0,
): Promise<IDataObject[]> {
	const d = await appeler.call(this, 'GET', entite, { qs }, itemIndex);
	if (typeof d === 'string' && d.trim()) {
		throw new NodeApiError(this.getNode(), {}, { message: 'Conexio returned an unexpected response', itemIndex });
	}
	const data = (d as IDataObject | null)?.Data;
	const l = Array.isArray(d) ? d : Array.isArray(data) ? data : d ? [d] : [];
	return l.filter((x) => x && typeof x === 'object') as IDataObject[];
}

export const TAILLE_PAGE = 500;

export async function listerTout(
	this: IExecuteFunctions | IPollFunctions,
	entite: string,
	qs: IDataObject,
	maximum: number,
	itemIndex = 0,
): Promise<IDataObject[]> {
	const tous: IDataObject[] = [];
	let precedente = '';
	while (tous.length < maximum) {
		const taille = Math.min(TAILLE_PAGE, maximum - tous.length);
		const l = await lister.call(this, entite, { ...qs, $top: taille, $skip: tous.length }, itemIndex);
		// some systems do not paginate: the same page comes back, so stop
		const premiere = l.length ? JSON.stringify(l[0]) : '';
		if (!l.length || premiere === precedente) break;
		precedente = premiere;
		tous.push(...l);
		if (l.length !== taille) break;
	}
	return tous.slice(0, maximum);
}
