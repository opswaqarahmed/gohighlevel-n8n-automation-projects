# Owner & Marketing Dashboards

**Sales dashboards checked against the source, number by number.** One dashboard for the owner, one for the marketing manager, and sample data that can be loaded and removed safely.

**Result:** 58 of 58 deals matched the source sheet.

**Tools:** GoHighLevel dashboards and API, n8n, JavaScript, Google Sheets

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

A renovation company moves to a new CRM and wants a dashboard on day one. The account is empty, so every number is zero. The owner cannot see the value, and nobody can check that the figures are right.

## What I built

An n8n workflow loads 60 rows of sample leads into GoHighLevel. Two dashboards show them: one for deals, open value, money won and win rate, and one for leads and money by source. A second workflow removes the sample data without touching real contacts.

![How Owner & Marketing Dashboards works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Deals | 58 in the sheet, 58 on the dashboard |
| Open, won and lost | 33, 12 and 13 in both places |
| Win rate | 48% in both places |
| Second run | No duplicates, and two rows that had failed were completed |
| Cleanup | 58 sample contacts and 58 deals removed, and the one real contact unchanged |

## What testing changed

Two rows failed on the first run. The workflow logged each reason, carried on with the other rows, and completed both on the next run.

## Not done yet

- All sample records carry the same date, so there are no trend charts yet.
- n8n runs on my computer. A live client would need an always-on server.
- One cleanup run handles up to 100 contacts.

## Screenshots

![The owner dashboard with sample data.](images/screenshot-1.webp)

*The owner dashboard with sample data.*

![Money won and leads, by source.](images/screenshot-2.webp)

*Money won and leads, by source.*

## Files

| File | What it is |
| --- | --- |
| [sample-data-generator.json](files/sample-data-generator.json) | Creates the sample contacts and deals |

To try it:

1. Import the `.json` file into n8n.
2. Add your own credentials to each node that needs them. None are included.
3. Replace these placeholders with your own values: `YOUR_GHL_LOCATION_ID`, `YOUR_GOOGLE_SHEET_ID`.
4. Test with one sample record before you turn it on.

---

[Project page](https://opswaqarahmed.pages.dev/projects/owner-marketing-dashboards/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
