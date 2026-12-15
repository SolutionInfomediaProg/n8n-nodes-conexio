import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ConexioApi implements ICredentialType {
	name = 'conexioApi';

	displayName = 'Conexio API';

	icon: Icon = { light: 'file:../icons/conexio.svg', dark: 'file:../icons/conexio.dark.svg' };

	documentationUrl =
		'https://docs.conexio.dev/?utm_source=n8n&utm_medium=connector&mtm_group=automates&mtm_placement=n8n-credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'Licence Code',
			name: 'licenceCode',
			type: 'string',
			required: true,
			default: '',
			description: 'Your Conexio licence code, shown in the Conexio portal',
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'An API key created in the Conexio portal, with the entity:read scope, and entity:write to create or update records',
		},
		{
			displayName: 'Company Code',
			name: 'companyCode',
			type: 'string',
			required: true,
			default: '',
			placeholder: 'DEFAULT',
			description: 'The code of the connection to use, shown on the Connections page of the portal',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			auth: {
				username: '={{$credentials.licenceCode}}',
				password: '={{$credentials.apiKey}}',
			},
			headers: {
				COMPANY_CODE: '={{$credentials.companyCode}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://gateway.conexio.dev/api',
			url: '/Entity/Customer',
			qs: { $top: 1 },
		},
	};
}
