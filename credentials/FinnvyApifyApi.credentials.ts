import type {
  IAuthenticateGeneric,
  ICredentialTestRequest,
  ICredentialType,
  Icon,
  INodeProperties,
} from 'n8n-workflow';

export class FinnvyApifyApi implements ICredentialType {
  name = 'finnvyApifyApi';
  displayName = 'Finnvy Apify API';
  icon: Icon = {
    light: 'file:../nodes/Finnvy/finnvy.svg',
    dark: 'file:../nodes/Finnvy/finnvy.dark.svg',
  };
  documentationUrl = 'https://github.com/finnvy-ai/n8n-nodes-finnvy#credentials';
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
