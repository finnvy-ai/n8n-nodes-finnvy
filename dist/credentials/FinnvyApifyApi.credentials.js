"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinnvyApifyApi = void 0;
class FinnvyApifyApi {
    constructor() {
        this.name = 'finnvyApifyApi';
        this.displayName = 'Finnvy Apify API';
        this.documentationUrl = 'https://apify.com/finnvy';
        this.properties = [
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
        this.authenticate = {
            type: 'generic',
            properties: {
                headers: {
                    Authorization: '=Bearer {{$credentials.apiToken}}',
                },
            },
        };
        this.test = {
            request: {
                baseURL: 'https://api.apify.com/v2',
                url: '/users/me',
                method: 'GET',
            },
        };
    }
}
exports.FinnvyApifyApi = FinnvyApifyApi;
