"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Finnvy = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const ACTOR_SLUGS = {
    "enrichDomains": "b2b-domain-techstack-company-enricher",
    "crawlMarkdown": "website-sitemap-rag-markdown-crawler"
};
const FIELD_SPECS = {
    "enrichDomains": [
        {
            "param": "enrichDomains__domains",
            "key": "domains",
            "kind": "stringArray"
        },
        {
            "param": "enrichDomains__includeRdapAge",
            "key": "includeRdapAge",
            "kind": "boolean"
        },
        {
            "param": "enrichDomains__maxItems",
            "key": "maxItems",
            "kind": "number"
        },
        {
            "param": "enrichDomains__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "enrichDomains__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
        }
    ],
    "crawlMarkdown": [
        {
            "param": "crawlMarkdown__startUrls",
            "key": "startUrls",
            "kind": "requestListSources"
        },
        {
            "param": "crawlMarkdown__discoverViaSitemap",
            "key": "discoverViaSitemap",
            "kind": "boolean"
        },
        {
            "param": "crawlMarkdown__includePathPattern",
            "key": "includePathPattern",
            "kind": "string"
        },
        {
            "param": "crawlMarkdown__excludePathPattern",
            "key": "excludePathPattern",
            "kind": "string"
        },
        {
            "param": "crawlMarkdown__chunkMaxChars",
            "key": "chunkMaxChars",
            "kind": "number"
        },
        {
            "param": "crawlMarkdown__maxPages",
            "key": "maxPages",
            "kind": "number"
        }
    ]
};
const NODE_PROPERTIES = [
    {
        "displayName": "Operation",
        "name": "operation",
        "type": "options",
        "noDataExpression": true,
        "options": [
            {
                "name": "Enrich B2B Domains (Tech Stack, MX/SPF & RDAP)",
                "value": "enrichDomains",
                "description": "Detect website CMS/JS tech stack, Google/M365 MX & SPF records, and RDAP domain age",
                "action": "Enrich B2B Domains (Tech Stack, MX/SPF & RDAP)"
            },
            {
                "name": "Crawl Website to RAG Markdown (Sitemap & llms.txt)",
                "value": "crawlMarkdown",
                "description": "Convert websites, sitemaps, and llms.txt into clean LLM-ready Markdown chunks",
                "action": "Crawl Website to RAG Markdown (Sitemap & llms.txt)"
            }
        ],
        "default": "enrichDomains"
    },
    {
        "displayName": "Company Domains to Enrich (Comma or Newline Separated)",
        "name": "enrichDomains__domains",
        "type": "string",
        "default": "stripe.com, shopify.com, apify.com, n8n.io, hubspot.com",
        "required": false,
        "description": "List of corporate domains, URLs, or work emails (e.g., stripe.com, sales@shopify.com) for one-off enrichment or recurring weekly/daily account tech-stack drift schedules. Normalized and deduplicated automatically before billing.",
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "Include Official RDAP Domain Registration Date & Age (Years)",
        "name": "enrichDomains__includeRdapAge",
        "type": "boolean",
        "default": true,
        "description": "Query official RDAP registries to calculate exact domain registration date and domain age in years.",
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "Maximum Domains (Budget Brake)",
        "name": "enrichDomains__maxItems",
        "type": "number",
        "default": 20,
        "description": "Maximum number of domains to enrich and save in this run (acts as a strict budget brake; keep between 5-20 for fast AI agent context windows).",
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Emit Only Tech-Stack or Mail Provider Changes)",
        "name": "enrichDomains__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "description": "Delta monitoring mode for recurring Apify Schedules (recommended: daily or weekly schedule). Emits only newly detected domains or accounts whose tech stack, mail provider (MX/SPF), or HTTP status changed since the previous run for Clay/n8n/Slack sync. Keep false for full snapshots.",
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "Add-on: Deterministic ICP Fit Qualification Score (+$0.002/domain)",
        "name": "enrichDomains__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "description": "Deterministic zero-latency rule/NLP ICP qualification scoring (ENTERPRISE_FIT / MID_MARKET_FIT / SMB_FIT) based on mail stack, tech count, domain maturity, and LinkedIn verification (+$0.002 per enriched domain; no external LLM latency or hallucination).",
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "Target Website or Article URLs (Comma or Newline Separated)",
        "name": "crawlMarkdown__startUrls",
        "type": "string",
        "default": "https://apify.com",
        "required": false,
        "description": "One or more website homepages, sitemaps, or direct page URLs to crawl into RAG Markdown on a one-off run or recurring hourly, daily, or weekly knowledge-base refresh schedule.",
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Auto-Discover URLs via llms.txt, robots.txt & sitemap.xml",
        "name": "crawlMarkdown__discoverViaSitemap",
        "type": "boolean",
        "default": true,
        "description": "When enabled, checks /llms.txt, /robots.txt, and /sitemap.xml for homepage roots to discover high-value pages automatically.",
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Optional URL Path Include Regex",
        "name": "crawlMarkdown__includePathPattern",
        "type": "string",
        "default": "",
        "required": false,
        "description": "Optional regex pattern to keep only matching URLs (e.g., /blog/|/docs/|/pricing) when running recurring daily or weekly RAG documentation sync schedules.",
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Optional URL Path Exclude Regex",
        "name": "crawlMarkdown__excludePathPattern",
        "type": "string",
        "default": "",
        "required": false,
        "description": "Optional regex pattern to skip unwanted URLs (e.g., /tag/|/author/|\\.pdf$).",
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "RAG Chunk Size (Characters)",
        "name": "crawlMarkdown__chunkMaxChars",
        "type": "number",
        "default": 1200,
        "description": "Target character size per RAG chunk for vector database ingestion (Pinecone, Qdrant, Supabase).",
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Maximum Pages (Budget Brake)",
        "name": "crawlMarkdown__maxPages",
        "type": "number",
        "default": 10,
        "description": "Maximum total pages to extract and save in this run (strict Pay-Per-Event budget brake).",
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Additional Input Overrides (JSON)",
        "name": "additionalJson",
        "type": "json",
        "default": "{}",
        "description": "Optional raw JSON fields merged into the Actor input payload"
    }
];
class Finnvy {
    constructor() {
        this.description = {
            displayName: 'Finnvy B2B & RAG',
            name: 'finnvy',
            icon: 'file:finnvy.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["operation"]}}',
            description: 'Zero-browser B2B Domain Tech Stack, MX/SPF, RDAP Enricher & Website to RAG Markdown Crawler',
            defaults: {
                name: 'Finnvy B2B & RAG',
            },
            inputs: ['main'],
            outputs: ['main'],
            usableAsTool: true,
            credentials: [
                {
                    name: 'finnvyApifyApi',
                    required: true,
                },
            ],
            properties: NODE_PROPERTIES,
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        for (let i = 0; i < items.length; i++) {
            try {
                const operation = this.getNodeParameter('operation', i);
                const actorSlug = ACTOR_SLUGS[operation];
                if (!actorSlug) {
                    throw new Error('Unsupported operation: ' + operation);
                }
                const body = {};
                const specs = FIELD_SPECS[operation] || [];
                for (const spec of specs) {
                    const rawVal = this.getNodeParameter(spec.param, i);
                    if (spec.kind === 'stringArray' || spec.kind === 'requestListSources') {
                        const parts = String(rawVal || '')
                            .split(/[\n,]+/)
                            .map((s) => s.trim())
                            .filter((s) => s.length > 0);
                        if (parts.length > 0) {
                            body[spec.key] = spec.kind === 'requestListSources'
                                ? parts.map((url) => ({ url }))
                                : parts;
                        }
                    }
                    else if (spec.kind === 'boolean') {
                        body[spec.key] = Boolean(rawVal);
                    }
                    else if (spec.kind === 'number') {
                        body[spec.key] = Number(rawVal);
                    }
                    else if (rawVal !== '' && rawVal !== undefined && rawVal !== null) {
                        body[spec.key] = rawVal;
                    }
                }
                const extraRaw = this.getNodeParameter('additionalJson', i, '{}');
                if (typeof extraRaw === 'string' && extraRaw.trim() && extraRaw.trim() !== '{}') {
                    Object.assign(body, JSON.parse(extraRaw));
                }
                else if (typeof extraRaw === 'object' && extraRaw !== null) {
                    Object.assign(body, extraRaw);
                }
                const response = await this.helpers.httpRequestWithAuthentication.call(this, 'finnvyApifyApi', {
                    method: 'POST',
                    url: 'https://api.apify.com/v2/acts/finnvy~' + actorSlug + '/run-sync-get-dataset-items',
                    qs: { format: 'json', clean: 'true' },
                    body,
                    json: true,
                    timeout: 300000,
                });
                if (Array.isArray(response) && response.length > 0) {
                    for (const row of response) {
                        returnData.push({
                            json: (typeof row === 'object' && row !== null ? row : { value: row }),
                            pairedItem: { item: i },
                        });
                    }
                }
                else {
                    returnData.push({
                        json: { status: 'empty', actor: actorSlug },
                        pairedItem: { item: i },
                    });
                }
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({
                        json: { error: error instanceof Error ? error.message : String(error) },
                        pairedItem: { item: i },
                    });
                    continue;
                }
                throw new n8n_workflow_1.NodeOperationError(this.getNode(), error instanceof Error ? error : new Error(String(error)), { itemIndex: i });
            }
        }
        return [returnData];
    }
}
exports.Finnvy = Finnvy;
