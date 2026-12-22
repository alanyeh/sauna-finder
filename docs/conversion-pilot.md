# Sauna Finder → Komma pilot

Launch: November 30, 2026. Pilot routes: `/city/toronto`, `/city/seattle`, `/city/sf`.

The reusable WhatToBring note appears after venue four only when at least five filtered venues remain. Pilot guides suppress their bottom promotion. Other guides retain the bottom promotion linking to the Komma homepage. Header Shop and footer Shop Komma carry placement-specific tags on pilot guides only.

Since December 22, finder shop links open the Komma homepage. Pilot city and placement tags continue to identify referrals.

## Tracking

The existing GTM container initializes GA4 `G-0Y8FWMG2SP`. The shared helper queues events to that tag without adding another configuration tag. Native links navigate normally; primary, keyboard, and middle-button activations use the same measurement helper. Prerendering does not send events.

- `finder_guide_view`: `city` (toronto, seattle, sf); emitted on pilot guide mount/city change, deduplicated across React StrictMode effects.
- `finder_shop_click`: `city`, `placement` (inline, header, footer).
- Shop links: source `sauna_finder`, medium `referral`, campaign `city_guides`, content `<city>_<placement>`.

## First 28-day read

Pool the three cities from launch through the next 28 days. Use the GA property's reporting timezone consistently and record the exact deployment time when extracting the period. For whole-day reporting, use December 1–28 inclusive to avoid a partial launch day.

Primary metric: distinct sessions containing at least one `finder_shop_click` with placement `inline` and a pilot city / distinct sessions containing at least one `finder_guide_view` for a pilot city. Count a session visiting multiple cities once. Do not divide event counts or average city percentages. Report numerator, denominator, percentage, and optional city/placement breakdowns.

Use GA4 session segments (or distinct user_pseudo_id + ga_session_id in an existing BigQuery export). Event-scoped custom dimensions for `city` and `placement` may need registration in GA Admin for reporting; no GA Admin connection was available to verify or create these. Raw event parameters are sent immediately. The custom city parameter identifies the guide, not the visitor's geographic city.

No reliable pre-launch Details/Directions/Website session baseline was established. The repository and public GTM container have no dedicated venue-click event; connected Windsor accounts expose Google Ads but no GA4 account. Enhanced outbound clicks, if available in GA, do not by themselves cover internal Details clicks. The November 24 figures (174/98/96) are page views, not a click-through baseline. Do not present them as one.

## Shopify read

In Analytics reports, filter session UTM source `sauna_finder` and UTM campaign `city_guides`. Report store sessions grouped by UTM content. For attributed orders and sales, apply the corresponding Order UTM source/campaign filters and group by Order UTM content. Pool all nine pilot content values first, then break out city and placement. Record the attribution model and sales metric used, keeping both consistent on later reads.

See [Shopify analytics field reference](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/analytics-fields) and [Shopify UTM reporting](https://www.shopify.com/blog/utm-parameters).

Order attribution remains unverified: the connected store was confirmed, but an already-enabled safe test checkout was not established. No real order was placed and no payment settings were changed. When a safe test store/checkout is available, enter via a tagged link, complete a test order, and inspect its conversion details/full sessions for the source, campaign, and content. Test orders may be excluded from aggregate sales reports; check the individual order journey.

## Verification

Browser checks cover all three cities at 1440px and 390px: exactly one note after four venue cards, fifth card next, tagged header/inline/footer destinations, suppression on short filtered results, restoration after clearing filters, and ordinary CTA navigation. A nonpilot guide retains its bottom promotion and has no inline note. GA4 collect requests were intercepted during automated tests to avoid adding test events; one inline click generated exactly one shop event with city and placement.

## Toronto single-visit release

For the Toronto release on December 22, use the first 28 complete days (December 23, 2026 through January 19, 2027). Measure the percentage of Toronto guide sessions with a subsequent Toronto operator website or booking click. Report completed sessions and the reporting timezone. Directions, shop visits and booking completions are separate outcomes.

For a GA4 event export, use the query below with the property's export dataset substituted for `PROJECT.DATASET`. The day of the first qualifying guide view determines inclusion. Read the following day's events to cover visits spanning midnight. Without an event export, use GA4 session segments scoped to the Toronto guide and outbound actions, and disclose if event order cannot be enforced.

```sql
WITH events AS (
  SELECT user_pseudo_id,
    (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS session_id,
    event_date, event_timestamp, event_name
  FROM `PROJECT.DATASET.events_*`
  WHERE _TABLE_SUFFIX BETWEEN '20261223' AND '20270120'
    AND event_name IN ('finder_guide_view', 'finder_website_click', 'finder_booking_click')
    AND (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'city') = 'toronto'
    AND user_pseudo_id IS NOT NULL
), sessions AS (
  SELECT user_pseudo_id, session_id,
    MIN(IF(event_name = 'finder_guide_view' AND event_date <= '20270119', event_timestamp, NULL)) AS guide_time,
    MAX(IF(event_name IN ('finder_website_click', 'finder_booking_click'), event_timestamp, NULL)) AS outbound_time
  FROM events WHERE session_id IS NOT NULL GROUP BY user_pseudo_id, session_id
)
SELECT COUNT(*) AS guide_sessions, COUNTIF(outbound_time >= guide_time) AS outbound_sessions,
  100 * SAFE_DIVIDE(COUNTIF(outbound_time >= guide_time), COUNT(*)) AS outbound_percent
FROM sessions WHERE guide_time IS NOT NULL;
```
