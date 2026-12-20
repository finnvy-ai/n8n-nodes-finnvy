"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Finnvy = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const ACTOR_SLUGS = {
    "enrichDomains": "b2b-domain-techstack-company-enricher",
    "crawlMarkdown": "website-sitemap-rag-markdown-crawler",
    "monitorNewsSentiment": "google-news-brand-sentiment-monitor",
    "monitorGovTenders": "global-procurement-tenders-monitor",
    "monitorShopifyCatalog": "shopify-store-catalog-price-monitor",
    "fetchRegulatoryFilings": "us-global-regulatory-filings-licenses-api",
    "scrapeExhibitors": "b2b-exhibitor-registry-scraper",
    "fetchHiringSignals": "apac-b2b-hiring-techstack-signals",
    "mineAppStorePain": "appstore-reviews-sentiment-pain-api",
    "convertInvoiceMarkdown": "invoice-table-markdown-mcp"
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
            "param": "crawlMarkdown__maxPages",
            "key": "maxPages",
            "kind": "number"
        },
        {
            "param": "crawlMarkdown__discoverViaSitemap",
            "key": "discoverViaSitemap",
            "kind": "boolean"
        },
        {
            "param": "crawlMarkdown__chunkMaxChars",
            "key": "chunkMaxChars",
            "kind": "number"
        },
        {
            "param": "crawlMarkdown__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "crawlMarkdown__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
        }
    ],
    "monitorNewsSentiment": [
        {
            "param": "monitorNewsSentiment__queries",
            "key": "queries",
            "kind": "stringArray"
        },
        {
            "param": "monitorNewsSentiment__sources",
            "key": "sources",
            "kind": "stringArray"
        },
        {
            "param": "monitorNewsSentiment__timeframe",
            "key": "timeframe",
            "kind": "string"
        },
        {
            "param": "monitorNewsSentiment__maxItems",
            "key": "maxItems",
            "kind": "number"
        },
        {
            "param": "monitorNewsSentiment__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "monitorNewsSentiment__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
        }
    ],
    "monitorGovTenders": [
        {
            "param": "monitorGovTenders__sources",
            "key": "sources",
            "kind": "stringArray"
        },
        {
            "param": "monitorGovTenders__keyword",
            "key": "keyword",
            "kind": "string"
        },
        {
            "param": "monitorGovTenders__daysBack",
            "key": "daysBack",
            "kind": "number"
        },
        {
            "param": "monitorGovTenders__maxItems",
            "key": "maxItems",
            "kind": "number"
        },
        {
            "param": "monitorGovTenders__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "monitorGovTenders__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
        }
    ],
    "monitorShopifyCatalog": [
        {
            "param": "monitorShopifyCatalog__storeUrls",
            "key": "storeUrls",
            "kind": "requestListSources"
        },
        {
            "param": "monitorShopifyCatalog__keyword",
            "key": "keyword",
            "kind": "string"
        },
        {
            "param": "monitorShopifyCatalog__onlyDiscounted",
            "key": "onlyDiscounted",
            "kind": "boolean"
        },
        {
            "param": "monitorShopifyCatalog__maxItems",
            "key": "maxItems",
            "kind": "number"
        },
        {
            "param": "monitorShopifyCatalog__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "monitorShopifyCatalog__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
        }
    ],
    "fetchRegulatoryFilings": [
        {
            "param": "fetchRegulatoryFilings__sources",
            "key": "sources",
            "kind": "stringArray"
        },
        {
            "param": "fetchRegulatoryFilings__keyword",
            "key": "keyword",
            "kind": "string"
        },
        {
            "param": "fetchRegulatoryFilings__daysBack",
            "key": "daysBack",
            "kind": "number"
        },
        {
            "param": "fetchRegulatoryFilings__maxItems",
            "key": "maxItems",
            "kind": "number"
        },
        {
            "param": "fetchRegulatoryFilings__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "fetchRegulatoryFilings__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
        }
    ],
    "scrapeExhibitors": [
        {
            "param": "scrapeExhibitors__startUrls",
            "key": "startUrls",
            "kind": "requestListSources"
        },
        {
            "param": "scrapeExhibitors__searchQuery",
            "key": "searchQuery",
            "kind": "string"
        },
        {
            "param": "scrapeExhibitors__maxItems",
            "key": "maxItems",
            "kind": "number"
        },
        {
            "param": "scrapeExhibitors__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "scrapeExhibitors__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
        }
    ],
    "fetchHiringSignals": [
        {
            "param": "fetchHiringSignals__sources",
            "key": "sources",
            "kind": "stringArray"
        },
        {
            "param": "fetchHiringSignals__keyword",
            "key": "keyword",
            "kind": "string"
        },
        {
            "param": "fetchHiringSignals__greenhouseBoards",
            "key": "greenhouseBoards",
            "kind": "string"
        },
        {
            "param": "fetchHiringSignals__maxItems",
            "key": "maxItems",
            "kind": "number"
        },
        {
            "param": "fetchHiringSignals__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "fetchHiringSignals__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
        }
    ],
    "mineAppStorePain": [
        {
            "param": "mineAppStorePain__apps",
            "key": "apps",
            "kind": "stringArray"
        },
        {
            "param": "mineAppStorePain__countries",
            "key": "countries",
            "kind": "stringArray"
        },
        {
            "param": "mineAppStorePain__maxRatingFilter",
            "key": "maxRatingFilter",
            "kind": "number"
        },
        {
            "param": "mineAppStorePain__maxItems",
            "key": "maxItems",
            "kind": "number"
        },
        {
            "param": "mineAppStorePain__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "mineAppStorePain__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
        }
    ],
    "convertInvoiceMarkdown": [
        {
            "param": "convertInvoiceMarkdown__startUrls",
            "key": "startUrls",
            "kind": "requestListSources"
        },
        {
            "param": "convertInvoiceMarkdown__maxItems",
            "key": "maxItems",
            "kind": "number"
        },
        {
            "param": "convertInvoiceMarkdown__onlyNewOrChanged",
            "key": "onlyNewOrChanged",
            "kind": "boolean"
        },
        {
            "param": "convertInvoiceMarkdown__enableAiEnrichment",
            "key": "enableAiEnrichment",
            "kind": "boolean"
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
                "description": "Run finnvy/b2b-domain-techstack-company-enricher ($3.50/1k PPE)",
                "action": "Enrich B2B Domains (Tech Stack, MX/SPF & RDAP)"
            },
            {
                "name": "Crawl Website to RAG Markdown (llms.txt & Sitemap)",
                "value": "crawlMarkdown",
                "description": "Run finnvy/website-sitemap-rag-markdown-crawler ($2.00/1k PPE)",
                "action": "Crawl Website to RAG Markdown (llms.txt & Sitemap)"
            },
            {
                "name": "Monitor Google News & HN Brand Sentiment",
                "value": "monitorNewsSentiment",
                "description": "Run finnvy/google-news-brand-sentiment-monitor ($2.50/1k PPE)",
                "action": "Monitor Google News & HN Brand Sentiment"
            },
            {
                "name": "Monitor Global Gov Tenders (EU TED, UK FTS, World Bank)",
                "value": "monitorGovTenders",
                "description": "Run finnvy/global-procurement-tenders-monitor ($5.00/1k PPE)",
                "action": "Monitor Global Gov Tenders (EU TED, UK FTS, World Bank)"
            },
            {
                "name": "Monitor Shopify Store Catalog & Price Drops",
                "value": "monitorShopifyCatalog",
                "description": "Run finnvy/shopify-store-catalog-price-monitor ($2.50/1k PPE)",
                "action": "Monitor Shopify Store Catalog & Price Drops"
            },
            {
                "name": "Fetch US/Global Regulatory Filings (SEC, FDA, NPI-2)",
                "value": "fetchRegulatoryFilings",
                "description": "Run finnvy/us-global-regulatory-filings-licenses-api ($5.00/1k PPE)",
                "action": "Fetch US/Global Regulatory Filings (SEC, FDA, NPI-2)"
            },
            {
                "name": "Scrape B2B Trade Show Exhibitors & GLEIF Registry",
                "value": "scrapeExhibitors",
                "description": "Run finnvy/b2b-exhibitor-registry-scraper ($5.00/1k PPE)",
                "action": "Scrape B2B Trade Show Exhibitors & GLEIF Registry"
            },
            {
                "name": "Fetch APAC B2B Hiring & Tech-Stack Signals",
                "value": "fetchHiringSignals",
                "description": "Run finnvy/apac-b2b-hiring-techstack-signals ($3.00/1k PPE)",
                "action": "Fetch APAC B2B Hiring & Tech-Stack Signals"
            },
            {
                "name": "Mine App Store 1-Star Reviews & Churn Pain",
                "value": "mineAppStorePain",
                "description": "Run finnvy/appstore-reviews-sentiment-pain-api ($2.00/1k PPE)",
                "action": "Mine App Store 1-Star Reviews & Churn Pain"
            },
            {
                "name": "Convert PDF/DOCX/XLSX Invoices to JSON & Markdown",
                "value": "convertInvoiceMarkdown",
                "description": "Run finnvy/invoice-table-markdown-mcp ($5.00/1k PPE)",
                "action": "Convert PDF/DOCX/XLSX Invoices to JSON & Markdown"
            }
        ],
        "default": "enrichDomains"
    },
    {
        "displayName": "Domains (Comma/Newline)",
        "name": "enrichDomains__domains",
        "type": "string",
        "default": "stripe.com, shopify.com, apify.com",
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "Include RDAP Age",
        "name": "enrichDomains__includeRdapAge",
        "type": "boolean",
        "default": true,
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "Max Items",
        "name": "enrichDomains__maxItems",
        "type": "number",
        "default": 20,
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "enrichDomains__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "enrichDomains__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "enrichDomains"
                ]
            }
        }
    },
    {
        "displayName": "Start URLs (Comma/Newline)",
        "name": "crawlMarkdown__startUrls",
        "type": "string",
        "default": "https://apify.com",
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Max Pages",
        "name": "crawlMarkdown__maxPages",
        "type": "number",
        "default": 10,
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Auto-Discover llms.txt & Sitemap",
        "name": "crawlMarkdown__discoverViaSitemap",
        "type": "boolean",
        "default": true,
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Chunk Max Chars",
        "name": "crawlMarkdown__chunkMaxChars",
        "type": "number",
        "default": 1200,
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "crawlMarkdown__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "crawlMarkdown__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "crawlMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Search Queries (Comma/Newline)",
        "name": "monitorNewsSentiment__queries",
        "type": "string",
        "default": "AI agents, NVIDIA",
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorNewsSentiment"
                ]
            }
        }
    },
    {
        "displayName": "Sources (Comma)",
        "name": "monitorNewsSentiment__sources",
        "type": "string",
        "default": "google_news, hacker_news",
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorNewsSentiment"
                ]
            }
        }
    },
    {
        "displayName": "Timeframe",
        "name": "monitorNewsSentiment__timeframe",
        "type": "string",
        "default": "7d",
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorNewsSentiment"
                ]
            }
        }
    },
    {
        "displayName": "Max Items",
        "name": "monitorNewsSentiment__maxItems",
        "type": "number",
        "default": 20,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorNewsSentiment"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "monitorNewsSentiment__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorNewsSentiment"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "monitorNewsSentiment__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorNewsSentiment"
                ]
            }
        }
    },
    {
        "displayName": "Sources (Comma)",
        "name": "monitorGovTenders__sources",
        "type": "string",
        "default": "eu_ted, uk_fts, world_bank",
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorGovTenders"
                ]
            }
        }
    },
    {
        "displayName": "Keyword Filter",
        "name": "monitorGovTenders__keyword",
        "type": "string",
        "default": "",
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorGovTenders"
                ]
            }
        }
    },
    {
        "displayName": "Days Back",
        "name": "monitorGovTenders__daysBack",
        "type": "number",
        "default": 14,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorGovTenders"
                ]
            }
        }
    },
    {
        "displayName": "Max Items",
        "name": "monitorGovTenders__maxItems",
        "type": "number",
        "default": 15,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorGovTenders"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "monitorGovTenders__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorGovTenders"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "monitorGovTenders__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorGovTenders"
                ]
            }
        }
    },
    {
        "displayName": "Shopify Store URLs (Comma/Newline)",
        "name": "monitorShopifyCatalog__storeUrls",
        "type": "string",
        "default": "https://www.allbirds.com",
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorShopifyCatalog"
                ]
            }
        }
    },
    {
        "displayName": "Keyword Filter",
        "name": "monitorShopifyCatalog__keyword",
        "type": "string",
        "default": "",
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorShopifyCatalog"
                ]
            }
        }
    },
    {
        "displayName": "Only Discounted",
        "name": "monitorShopifyCatalog__onlyDiscounted",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorShopifyCatalog"
                ]
            }
        }
    },
    {
        "displayName": "Max Items",
        "name": "monitorShopifyCatalog__maxItems",
        "type": "number",
        "default": 20,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorShopifyCatalog"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "monitorShopifyCatalog__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorShopifyCatalog"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "monitorShopifyCatalog__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "monitorShopifyCatalog"
                ]
            }
        }
    },
    {
        "displayName": "Sources (Comma)",
        "name": "fetchRegulatoryFilings__sources",
        "type": "string",
        "default": "sec_edgar, fda_510k, fda_recalls, us_npi_org",
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchRegulatoryFilings"
                ]
            }
        }
    },
    {
        "displayName": "Keyword",
        "name": "fetchRegulatoryFilings__keyword",
        "type": "string",
        "default": "artificial intelligence",
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchRegulatoryFilings"
                ]
            }
        }
    },
    {
        "displayName": "Days Back",
        "name": "fetchRegulatoryFilings__daysBack",
        "type": "number",
        "default": 30,
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchRegulatoryFilings"
                ]
            }
        }
    },
    {
        "displayName": "Max Items",
        "name": "fetchRegulatoryFilings__maxItems",
        "type": "number",
        "default": 16,
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchRegulatoryFilings"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "fetchRegulatoryFilings__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchRegulatoryFilings"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "fetchRegulatoryFilings__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchRegulatoryFilings"
                ]
            }
        }
    },
    {
        "displayName": "Registry / Expo URLs (Comma/Newline)",
        "name": "scrapeExhibitors__startUrls",
        "type": "string",
        "default": "https://api.gleif.org/api/v1/lei-records?page[size]=25&filter[entity.legalAddress.country]=US",
        "displayOptions": {
            "show": {
                "operation": [
                    "scrapeExhibitors"
                ]
            }
        }
    },
    {
        "displayName": "Search Query",
        "name": "scrapeExhibitors__searchQuery",
        "type": "string",
        "default": "",
        "displayOptions": {
            "show": {
                "operation": [
                    "scrapeExhibitors"
                ]
            }
        }
    },
    {
        "displayName": "Max Items",
        "name": "scrapeExhibitors__maxItems",
        "type": "number",
        "default": 10,
        "displayOptions": {
            "show": {
                "operation": [
                    "scrapeExhibitors"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "scrapeExhibitors__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "scrapeExhibitors"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "scrapeExhibitors__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "scrapeExhibitors"
                ]
            }
        }
    },
    {
        "displayName": "Sources (Comma)",
        "name": "fetchHiringSignals__sources",
        "type": "string",
        "default": "greenhouse_ats, himalayas, remotive",
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchHiringSignals"
                ]
            }
        }
    },
    {
        "displayName": "Role / Tech Keyword",
        "name": "fetchHiringSignals__keyword",
        "type": "string",
        "default": "software",
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchHiringSignals"
                ]
            }
        }
    },
    {
        "displayName": "Greenhouse Boards",
        "name": "fetchHiringSignals__greenhouseBoards",
        "type": "string",
        "default": "agoda",
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchHiringSignals"
                ]
            }
        }
    },
    {
        "displayName": "Max Items",
        "name": "fetchHiringSignals__maxItems",
        "type": "number",
        "default": 16,
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchHiringSignals"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "fetchHiringSignals__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchHiringSignals"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "fetchHiringSignals__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "fetchHiringSignals"
                ]
            }
        }
    },
    {
        "displayName": "App Names or IDs (Comma/Newline)",
        "name": "mineAppStorePain__apps",
        "type": "string",
        "default": "Notion, Slack",
        "displayOptions": {
            "show": {
                "operation": [
                    "mineAppStorePain"
                ]
            }
        }
    },
    {
        "displayName": "Country Codes (Comma)",
        "name": "mineAppStorePain__countries",
        "type": "string",
        "default": "us, th",
        "displayOptions": {
            "show": {
                "operation": [
                    "mineAppStorePain"
                ]
            }
        }
    },
    {
        "displayName": "Max Star Rating",
        "name": "mineAppStorePain__maxRatingFilter",
        "type": "number",
        "default": 5,
        "displayOptions": {
            "show": {
                "operation": [
                    "mineAppStorePain"
                ]
            }
        }
    },
    {
        "displayName": "Max Items",
        "name": "mineAppStorePain__maxItems",
        "type": "number",
        "default": 20,
        "displayOptions": {
            "show": {
                "operation": [
                    "mineAppStorePain"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "mineAppStorePain__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "mineAppStorePain"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "mineAppStorePain__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "mineAppStorePain"
                ]
            }
        }
    },
    {
        "displayName": "Document URLs (Comma/Newline)",
        "name": "convertInvoiceMarkdown__startUrls",
        "type": "string",
        "default": "https://raw.githubusercontent.com/microsoft/markitdown/main/README.md",
        "displayOptions": {
            "show": {
                "operation": [
                    "convertInvoiceMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Max Items",
        "name": "convertInvoiceMarkdown__maxItems",
        "type": "number",
        "default": 10,
        "displayOptions": {
            "show": {
                "operation": [
                    "convertInvoiceMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Delta Mode (Only New or Changed)",
        "name": "convertInvoiceMarkdown__onlyNewOrChanged",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "convertInvoiceMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "AI Enrichment Add-on (+$0.002/item)",
        "name": "convertInvoiceMarkdown__enableAiEnrichment",
        "type": "boolean",
        "default": false,
        "displayOptions": {
            "show": {
                "operation": [
                    "convertInvoiceMarkdown"
                ]
            }
        }
    },
    {
        "displayName": "Max Total Charge USD (Budget Brake)",
        "name": "maxTotalChargeUsd",
        "type": "number",
        "default": 1.0,
        "description": "Hard Apify Pay-Per-Event spend cap per execution (set 0 to omit)"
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
            displayName: 'FINNVY B2B & RAG',
            name: 'finnvy',
            icon: 'file:finnvy.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["operation"]}}',
            description: 'Zero-browser Pure-HTTP B2B Enrichment, Procurement, Regulatory & RAG Markdown Actors (10 Public FINNVY APIs on Apify)',
            defaults: {
                name: 'FINNVY B2B & RAG',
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
                const qs = { format: 'json', clean: 'true' };
                const maxCharge = Number(this.getNodeParameter('maxTotalChargeUsd', i, 1.0) || 0);
                if (maxCharge > 0) {
                    qs.maxTotalChargeUsd = String(maxCharge);
                }
                const response = await this.helpers.httpRequestWithAuthentication.call(this, 'finnvyApifyApi', {
                    method: 'POST',
                    url: 'https://api.apify.com/v2/acts/finnvy~' + actorSlug + '/run-sync-get-dataset-items',
                    qs,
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
