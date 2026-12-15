// Aucun appel réseau : les appels du nœud sont interceptés.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const dist = (p) => require(path.join(__dirname, '..', 'dist', p));
const { Conexio } = dist('nodes/Conexio/Conexio.node.js');
const { ConexioTrigger } = dist('nodes/Conexio/ConexioTrigger.node.js');
const { ConexioApi } = dist('credentials/ConexioApi.credentials.js');
const { CATALOGUE } = dist('nodes/Conexio/catalogue.js');
const { listesDe, nomParametreListe } = dist('nodes/Conexio/proprietes.js');

const noeud = new Conexio();
const declencheur = new ConexioTrigger();

const faux = (params, repondre, plus = {}) => {
	const appels = [];
	return {
		appels,
		getInputData: () => [{ json: {} }],
		getNode: () => ({ name: 'Conexio', type: 'conexio', typeVersion: 1, parameters: {} }),
		getNodeParameter: (nom, i, defaut) => {
			const d = typeof i === 'number' ? defaut : i; // poll : (nom, defaut)
			if (nom in params) return params[nom];
			if (d === undefined) throw new Error(`paramètre absent : ${nom}`);
			return d;
		},
		continueOnFail: () => !!plus.continuer,
		getMode: () => plus.mode || 'trigger',
		getWorkflowStaticData: () => plus.memoire,
		helpers: {
			returnJsonArray: (l) => l.map((json) => ({ json })),
			httpRequestWithAuthentication: async function (cred, o) {
				assert.equal(cred, 'conexioApi');
				appels.push(o);
				assert.ok(o.returnFullResponse && o.ignoreHttpStatusErrors);
				try { return { statusCode: 200, body: await repondre(o) }; } catch (e) {
					if (!e.response) throw e;
					return { statusCode: e.response.status, body: e.response.data };
				}
			},
		},
	};
};
const executer = async (params, repondre, plus) => {
	const f = faux(params, repondre, plus);
	const [sortie] = await noeud.execute.call(f);
	return { sortie: sortie.map((x) => x.json), appels: f.appels };
};

// Reproduit l'affichage de n8n : le paramètre est-il montré, et une seule fois ?
const montre = (p, params) => Object.entries(p.displayOptions?.show ?? {}).every(([k, v]) => v.includes(params[k]));
const montres = (params) => noeud.description.properties.filter((p) => montre(p, params));

const valeur = { date: '2026-12-10T00:00:00.000-05:00', number: 12.5, integer: 3, boolean: true, string: 'x' };
const attendu = { ...valeur, date: '2026-12-10' };
const lire = (o, c) => [...(c.liste ? [c.liste, 0] : []), ...c.chemin].reduce((x, k) => x && x[k], o);
const saisir = (champs, modifier) => {
	const p = {};
	const groupe = modifier ? 'updateFields' : 'additionalFields';
	for (const c of champs) {
		if (c.liste) {
			const n = nomParametreListe(c.liste);
			p[n] = p[n] || { item: [{}] };
			p[n].item[0][c.cle] = c.type === 'string' || c.type === 'date' ? valeur[c.type] : String(valeur[c.type]);
		} else if (c.requis && !modifier) p[c.cle] = valeur[c.type];
		else (p[groupe] = p[groupe] || {})[c.cle] = valeur[c.type];
	}
	return p;
};

for (const e of CATALOGUE) {
	for (const operation of ['create', 'get', 'getAll', 'update']) {
		const permis = { create: e.creer, get: e.lire, getAll: e.lire, update: e.modifier }[operation];
		test(`${e.entite} ${operation} : ${permis ? 'champs affichés sans doublon' : 'non offert'}`, () => {
			const op = noeud.description.properties.find((p) => p.name === 'operation' && p.displayOptions.show.resource.includes(e.entite));
			assert.equal(op.options.some((o) => o.value === operation), permis);
			if (!permis) return;
			const noms = montres({ resource: e.entite, operation, returnAll: false }).map((p) => p.name);
			assert.equal(new Set(noms).size, noms.length, noms.join());
			if (operation === 'create' || operation === 'update') {
				const champs = operation === 'create' ? e.champsCreer : e.champsModifier;
				for (const p of Object.keys(saisir(champs, operation === 'update'))) assert.ok(noms.includes(p), `${p} n'est pas affiché`);
				for (const l of listesDe(champs)) assert.ok(noms.includes(nomParametreListe(l)));
			}
			if (operation === 'get' || operation === 'update') assert.ok(noms.includes('recordId'));
			if (operation === 'getAll') assert.ok(noms.includes('limit') && noms.includes('returnAll') && noms.includes('options'));
		});
	}
	if (e.creer) test(`créer ${e.entite} : tous les champs arrivent au bon endroit`, async () => {
		const { appels: [a] } = await executer({ resource: e.entite, operation: 'create', ...saisir(e.champsCreer, false) }, () => ({ NoUniqueSystemeSource: '9' }));
		assert.equal(a.method, 'POST');
		assert.ok(a.url.endsWith(`/api/Entity/${e.entite}`));
		const c = e.enveloppe ? a.body[e.enveloppe] : a.body;
		for (const f of e.champsCreer) assert.equal(lire(c, f), attendu[f.type], f.cle);
	});
	if (e.modifier) test(`modifier ${e.entite}`, async () => {
		const p = { resource: e.entite, operation: 'update', recordId: 'A/1 é' };
		const { appels: [a] } = await executer({ ...p, ...saisir(e.champsModifier.slice(0, 1), true) }, () => '');
		assert.equal(a.method, 'PUT');
		assert.ok(a.url.endsWith(`/Entity/${e.entite}/${encodeURIComponent('A/1 é')}`));
		await assert.rejects(executer(p, () => ''), /at least one field/);
	});
	if (e.lire) test(`lire ${e.entite}`, async () => {
		const r = await executer({ resource: e.entite, operation: 'getAll', returnAll: false, limit: 2, options: { filter: "A eq 'b'" } }, () => [{ a: 1 }, { a: 2 }, { a: 3 }]);
		assert.equal(r.sortie.length, 2);
		assert.equal(r.appels[0].qs.$filter, "A eq 'b'");
		const g = await executer({ resource: e.entite, operation: 'get', recordId: 'X1' }, () => ({ a: 1 }));
		assert.deepEqual(g.sortie, [{ a: 1 }]);
	});
	for (const [event, champ] of [['updated', e.dateModif], ['new', e.dateDoc]]) {
		const offert = declencheur.description.properties.find((p) => p.name === 'resource' && p.displayOptions.show.event.includes(event)).options.some((o) => o.value === e.entite);
		test(`déclencheur ${event} ${e.entite} : ${champ ? 'ne sort que le nouveau' : 'non offert'}`, async () => {
			assert.equal(offert, !!champ);
			if (!champ) return;
			const memoire = {};
			const params = { event, resource: e.entite, days: 7 };
			const f1 = { NoUniqueSystemeSource: '1', [champ]: '2026-12-01' };
			const f2 = { NoUniqueSystemeSource: '2', [champ]: '2026-12-02' };
			let fiches = [f1];
			const passer = () => declencheur.poll.call(faux(params, (o) => { assert.match(o.qs.$filter, new RegExp(`^${champ} ge '\\d{4}-\\d\\d-\\d\\d'$`)); return fiches; }, { memoire }));
			assert.equal(await passer(), null, 'premier passage : rien');
			assert.equal(await passer(), null);
			fiches = [f1, f2];
			assert.deepEqual((await passer())[0].map((x) => x.json), [f2]);
			assert.equal(await passer(), null);
			fiches = [{ ...f1, [champ]: '2026-12-05' }, f2];
			const r = await passer();
			if (event === 'updated') assert.equal(r[0].length, 1);
			else assert.equal(r, null);
		});
	}
}

test('lire tout : avance de page en page, et s’arrête si le système ne pagine pas', async () => {
	const p = { resource: 'Customer', operation: 'getAll', returnAll: true };
	const page = (o) => Array.from({ length: o.qs.$skip < 1000 ? 500 : 7 }, (_, i) => ({ id: o.qs.$skip + i }));
	const a = await executer(p, page);
	assert.equal(a.sortie.length, 1007);
	const b = await executer(p, () => page({ qs: { $skip: 0 } }));
	assert.equal(b.sortie.length, 500);
});

test('conditions : apostrophes doublées, nombre invalide refusé', async () => {
	const p = { resource: 'Customer', operation: 'getAll', returnAll: false, limit: 5 };
	const r = await executer({ ...p, conditions: { item: [{ field: 'NomClient', operator: 'contains', value: "L'Abbé" }, { field: 'NoClient', operator: 'eq', value: '1' }] } }, () => []);
	assert.equal(r.appels[0].qs.$filter, "NomClient contains 'L''Abbé' and NoClient eq '1'");
	const num = CATALOGUE.find((e) => e.recherche.some((x) => x.type === 'number'));
	const champ = num.recherche.find((x) => x.type === 'number').nom;
	await assert.rejects(executer({ ...p, resource: num.entite, conditions: { item: [{ field: champ, operator: 'eq', value: 'abc' }] } }, () => []), /must be one too/);
});

test('échec dans une réponse 200, et corps déballé', async () => {
	const p = { resource: 'CustomerInvoice', operation: 'create', additionalFields: { NoFacture: '1' } };
	await assert.rejects(executer(p, () => ({ ResultType: 'Error', ResultMessage: 'Client inconnu' })), /Client inconnu/);
	const r = await executer(p, () => ({ ResultType: 'Success', ResultPayload: { NoFacture: '10044', FullTransaction: { Total: 5 } } }));
	assert.deepEqual(r.sortie, [{ NoFacture: '10044', Total: 5 }]);
	assert.deepEqual(r.appels[0].body, { Facture: { NoFacture: '1' }, ReturnFullTransaction: true });
});

test('erreurs de l’API : message clair, jamais une liste vide', async () => {
	const p = { resource: 'Customer', operation: 'getAll', returnAll: false, limit: 5 };
	const lancer = (statut) => executer(p, () => { throw Object.assign(new Error('x'), { response: { status: statut, data: { error: 'agent éteint' } } }); });
	for (const [s, re] of [[401, /licence code/], [403, /entity:write/], [429, /quota/], [400, /agent éteint/], [500, /agent éteint/]]) await assert.rejects(lancer(s), re);
	await assert.rejects(executer(p, () => '<html>'), /unexpected response/);
	const r = await executer(p, () => { throw Object.assign(new Error('x'), { response: { status: 401 } }); }, { continuer: true });
	assert.match(r.sortie[0].error, /licence code/);
});

test('champs JSON invalides refusés', async () => {
	const p = { resource: 'Customer', operation: 'create', additionalFields: { NoClient: 'C1' } };
	for (const otherFields of ['{', '[1]', '3']) await assert.rejects(executer({ ...p, otherFields }, () => ({})), /valid JSON object/);
});

test('identifiants : clé masquée, en-tête de la compagnie', () => {
	const c = new ConexioApi();
	assert.equal(c.properties.find((x) => x.name === 'apiKey').typeOptions.password, true);
	assert.equal(c.authenticate.properties.headers.COMPANY_CODE, '={{$credentials.companyCode}}');
});

test('modifier ne crée jamais une fiche dans Acomba', async () => {
	for (const [resource, attendu] of [['Customer', '*'], ['Supplier', '*'], ['Product', '*'], ['SupplierProduct', '*'], ['CustomerInvoice', undefined]]) {
		const champ = CATALOGUE.find((e) => e.entite === resource).champsModifier.find((c) => !c.liste && c.type === 'string');
		const r = await executer({ resource, operation: 'update', recordId: '1', updateFields: { [champ.cle]: 'x' } }, () => '');
		assert.equal(r.appels[0].headers['If-Match'], attendu, resource);
	}
});

test('erreur emballée par la passerelle : seul le message utile reste', async () => {
	const emballer = (m) => `Erreur recu du connecteur Back-end.\n\nDétail:ERREUR - SyncEngineWorkerApiClient - ExecuteCRUDTask a échoué (400): ${JSON.stringify({ OrigRemoteTaskID: 1, ResultType: 'Error', ResultMessage: m }, null, 2)}`;
	const lancer = (data) => executer({ resource: 'Employee', operation: 'getAll', returnAll: false, limit: 1 }, () => { throw Object.assign(new Error('x'), { response: { status: 400, data } }); });
	await assert.rejects(lancer(emballer('ERREUR - l\'entité "Employee" n\'est pas offerte')), (e) => e.message === 'l\'entité "Employee" n\'est pas offerte');
	await assert.rejects(lancer('Détail:ERREUR - Erreur HTTP TooManyRequests: {"code":429}'), /too many calls/);
});
