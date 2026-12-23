# n8n-nodes-finnvy (v0.2.3)

Official zero-browser Pure-HTTP n8n community node for **FINNVY**'s 10 Public B2B, Regulatory, E-Commerce & AI RAG Actors on Apify (`$2.00–$5.00 / 1,000 items` Pay-Per-Event, **0 external runtime dependencies**).

> **Using n8n Cloud?** Install the official verified **`@apify/n8n-nodes-apify`** node instead and select **Run Actor** with any `finnvy/*` Actor ID using your Apify API token.
> **Using self-hosted n8n?** Install `n8n-nodes-finnvy` below for pre-typed fields, built-in `maxTotalChargeUsd` budget brake, and AI Agent tool support.

## Installation

In n8n (**Settings → Community Nodes → Install**):

```text
n8n-nodes-finnvy
```

## Supported Operations (All 10 Public Set A Actors)

| Operation | Apify Actor | PPE Rate (`/1k`) | Description |
|:--|:--|--:|:--|
| `enrichDomains` | `finnvy/b2b-domain-techstack-company-enricher` | **$3.50/1k** | Enrich B2B Domains (Tech Stack, MX/SPF & RDAP) |
| `crawlMarkdown` | `finnvy/website-sitemap-rag-markdown-crawler` | **$2.00/1k** | Crawl Website to RAG Markdown (llms.txt & Sitemap) |
| `monitorNewsSentiment` | `finnvy/google-news-brand-sentiment-monitor` | **$2.50/1k** | Monitor Google News & HN Brand Sentiment |
| `monitorGovTenders` | `finnvy/global-procurement-tenders-monitor` | **$5.00/1k** | Monitor Global Gov Tenders (EU TED, UK FTS, World Bank) |
| `monitorShopifyCatalog` | `finnvy/shopify-store-catalog-price-monitor` | **$2.50/1k** | Monitor Shopify Store Catalog & Price Drops |
| `fetchRegulatoryFilings` | `finnvy/us-global-regulatory-filings-licenses-api` | **$5.00/1k** | Fetch US/Global Regulatory Filings (SEC, FDA, NPI-2) |
| `scrapeExhibitors` | `finnvy/b2b-exhibitor-registry-scraper` | **$5.00/1k** | Scrape B2B Trade Show Exhibitors & GLEIF Registry |
| `fetchHiringSignals` | `finnvy/apac-b2b-hiring-techstack-signals` | **$3.00/1k** | Fetch APAC B2B Hiring & Tech-Stack Signals |
| `mineAppStorePain` | `finnvy/appstore-reviews-sentiment-pain-api` | **$2.00/1k** | Mine App Store 1-Star Reviews & Churn Pain |
| `convertInvoiceMarkdown` | `finnvy/invoice-table-markdown-mcp` | **$5.00/1k** | Convert PDF/DOCX/XLSX Invoices to JSON & Markdown |

## Budget Brake (`maxTotalChargeUsd`)

Every operation includes a built-in **`Max Total Charge USD`** parameter (default `$1.00`) passed directly as `?maxTotalChargeUsd=...` to Apify's synchronous dataset endpoint to cap spend automatically.

## Credentials

1. Create a **FINNVY Apify API** credential in n8n.
2. Paste your Apify API token (`https://console.apify.com/settings/integrations`).

## Links

- **Source & Issues:** https://github.com/finnvy-ai/n8n-nodes-finnvy
- **MCP & Clay Playbooks:** https://github.com/finnvy-ai/finnvy-mcp-agent-skills
- **Apify Storefront:** https://apify.com/finnvy
