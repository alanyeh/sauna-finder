# City search improvements — December 13, 2026

## Scope and baseline

Prioritized NYC by request, plus the six busiest city landing paths in the connected GA4 property (516817772), November 13–December 10, 2026:

| City landing path | Landing sessions | Users |
| --- | ---: | ---: |
| /city/toronto | 77 | 71 |
| /city/sf | 54 | 53 |
| /city/minneapolis | 38 | 35 |
| /city/denver | 37 | 34 |
| /city/la | 35 | 33 |
| /city/seattle | 35 | 34 |
| /city/nyc | 10 | 9 |

These are landing-page sessions, not all visits to each city page. The connected GA4 property includes the shop and finder; the available report is path-based, without a hostname filter. Counts should not be interpreted as unique visitors across cities.

Search Console property: sc-domain:sauna-finder.kommasauna.com.
NYC city page: 429 impressions, 3 clicks, 0.7% CTR, average position 29 across queries for the same period. Query report filtered to URLs containing /city/nyc: “sauna near me” had 114 impressions, 1 click, 0.88% CTR, average position 9.9. This URL-prefix filter also includes venue detail pages.

URL Inspection on December 13 confirmed all seven city pages submitted and indexed, crawl allowed, successful fetch, and matching Google/user canonicals. Inspection describes Google's last indexed version, not this deployment.

## Changes

- Specific search titles and descriptions for the seven city pages.
- Revised city introductions and FAQs: geographic scope, branch differences, visit formats, and sourced examples instead of unsupported citywide price ranges and health claims.
- Visible source links and guide-review dates, explicitly separate from individual listing verification dates.
- Internal links to named venues, with addresses below the results.
- City CollectionPage and BreadcrumbList schema linked to each venue ItemList.
- Manhattan guide with address-based selection, source links, comparison table, and automatic sitemap inclusion.
- Guide-review dates now use the actual guide metadata.

This does not complete the separate all-venue price audit or assert every listing has been freshly verified. No bulk address/geocode changes were made.

## Follow-up measurement

Compare the same seven page paths in Search Console after Google recrawls, using equal 28-day windows. Review non-brand query impressions, clicks, CTR, average position, and landing engagement. Include “sauna near me”, city + sauna, bathhouse, cold plunge, and neighborhood queries. Do not infer a causal lift from a single personalized search.

The Manhattan guide is new; inspect indexing after deployment. No manual indexing request or external outreach was performed. Source URLs and review dates are maintained with the page content in src/lib/cityContent.js and src/lib/localGuides.js.
