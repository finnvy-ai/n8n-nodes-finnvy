import type {
  IAuthenticateGeneric,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class FinnvyApifyApi implements ICredentialType {
  name = 'finnvyApifyApi';
  displayName = 'Finnvy Apify API';
  documentationUrl = 'https://apify.com/finnvy';
  properties: INodeProperties[] = [
    {
      displayName: 'Apify API Token',
      name: 'apiToken',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
      description: 'Your Apify API token from Apify Console -> Settings -> Integrations ($5/mo free credit included on Free plan)',
    },
  ];

  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: {
      headers: {
        Authorization: '=Bearer {{$credentials.apiToken}}',
      },
    },
  };

  test: ICredentialTestRequest = {
    request: {
      baseURL: 'https://api.apify.com/v2',
      url: '/users/me',
      method: 'GET',
    },
  };
}
