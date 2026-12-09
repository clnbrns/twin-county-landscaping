# Analytics baselines

Raw CSV exports were not kept (they lived in a Downloads folder). These are the summaries computed from them:

- `gsc-chart-summary.md` - Search Console daily clicks/impressions/CTR/position by month, including the Apr 4 - May 29, 2026 collapse (probably the site migration) and the Jun-Aug recovery.
- `ga4-landing-pages-summary.csv` - top GA4 landing pages, Jul 24 - Oct 21, 2026. Key events are all 0 because conversion tracking was added Oct 22, 2026.

The Sep 17, 2026 GSC export (Queries / Pages / Devices / Countries) was also not saved; its findings are in `docs/seo-playbook.md`. When re-exporting around Nov 5, 2026, SAVE the new Queries.csv and Pages.csv in this folder so the next comparison does not depend on a Downloads folder.

## 2026-12-09 exports (raw CSVs kept in `2026-12-09/`)

- `gsc-*.csv` - Search Console Performance export, Web, last 12 months (Dec 8, 2025 - Dec 7, 2026): 251 clicks / 67,827 impressions. Clicks by month: Aug 47, Sep 36, Oct 18, Nov 10. Last 28 days (Nov 10 - Dec 7): 8 clicks / 3,121 impressions, vs 14 / 4,889 in the 28 days before. Impression-weighted position slipped from about 22 (Sep-Oct) to 32.5 (Nov).
- `ga4-generate-leads-overview.csv` - GA4 "Generate leads overview", Jan 1 - Dec 9, 2026 (data starts late May). 830 active users; new users by channel: Direct 576, Organic Search 183. Key events table is empty, so `generate_lead` is still not marked as a key event. Nov weekly new users jumped to 56-84 (usual 23) with almost no returning users and many data-center cities (Ashburn, Boardman, Council Bluffs), so treat that jump as likely bot traffic.
- This was a 12-month export, not the 28-day Queries/Pages export the playbook asked for; the 28-day comparison against the Sep 17 baseline is still open.
