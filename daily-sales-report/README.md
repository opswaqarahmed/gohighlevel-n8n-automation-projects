# Daily Sales Report

**The sales numbers, in the owner’s inbox every morning.** At 8 AM, the workflow reads the pipeline, works out seven numbers, saves them and emails the owner.

**Result:** 6 of 6 tests passed, including a forced failure.

**Tools:** n8n, GoHighLevel API, JavaScript, Google Sheets, Gmail

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

A renovation company needs to know where its deals stand each morning. By hand, that means opening the CRM, counting deals, adding up values and writing an email. Small errors are easy to make.

## What I built

n8n reads the GoHighLevel pipeline and counts deals by stage, won, lost, open value and new deals. It adds a row to Google Sheets and emails the summary. If any step fails, a separate workflow sends an alert.

![How Daily Sales Report works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Six sample deals | Counted correctly |
| Sheet and email | Both matched the report |
| Deal moved to won | Totals updated correctly |
| Forced failure | One alert, no wrong row and no report email |
| Scheduled run | Started on its own |

## What testing changed

I broke the workflow on purpose. The owner got an alert naming the failed step, and no wrong numbers were saved or sent.

## Not done yet

- n8n runs on my computer. If it is off, neither the report nor the alert is sent.
- The report reads up to 100 deals. A larger pipeline needs more work.

## Screenshots

![A completed run, from the CRM to the email.](images/screenshot-1.webp)

*A completed run, from the CRM to the email.*

## Files

| File | What it is |
| --- | --- |
| [daily-sales-report.json](files/daily-sales-report.json) | The full workflow |
| [error-alert.json](files/error-alert.json) | Emails the owner when the report fails |

To try it:

1. Import the `.json` file into n8n.
2. Add your own credentials to each node that needs them. None are included.
3. Replace these placeholders with your own values: `YOUR_GHL_LOCATION_ID`, `YOUR_GOOGLE_SHEET_ID`, `YOUR_PIPELINE_ID`, `owner@example.com`.
4. Test with one sample record before you turn it on.

---

[Project page](https://opswaqarahmed.pages.dev/projects/daily-sales-report/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
