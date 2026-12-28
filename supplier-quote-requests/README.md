# Supplier Quote Requests

**Supplier quote requests that never send twice.** When a site visit is done, the right suppliers get a quote request, and the CRM records who was asked.

**Result:** 7 of 7 test cases passed.

**Tools:** n8n, GoHighLevel API, JavaScript, Google Sheets, Gmail

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

After every site visit, a renovation company needs material prices before it can quote the customer. Someone picks the suppliers, writes each email and remembers to chase replies. Suppliers get missed, and a late quote can lose the job.

## What I built

One action starts it: moving the deal to Site Visit Done. The workflow finds active suppliers by trade and city, emails each one separately, then adds a note and a follow-up task to the customer's record in GoHighLevel.

![How Supplier Quote Requests works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Kitchen project | 2 emails, 1 note, 1 task |
| Same deal checked again | 0 new emails, notes or tasks |
| Project details missing | 1 task for the team, no supplier email |
| No matching supplier | 1 task for the team |
| Both supplier addresses invalid | Both marked Failed, no email sent |
| One of two addresses invalid | 1 email sent, and the note names the failed supplier |
| Full home project | 5 emails, 1 note, 1 task |

## What testing changed

I tested what happens when something is wrong: missing details, no supplier, bad email addresses. In each case a person gets a task or a clear note, so no request disappears.

## Not done yet

- I started these tests by hand. A run started by the 15-minute schedule is not tested yet.
- n8n runs on my computer. A live client would need an always-on server and a failure alert.
- Failed emails are not sent again automatically.

## Screenshots

![Full home project: five suppliers asked, listed on the customer's record.](images/screenshot-1.webp)

*Full home project: five suppliers asked, listed on the customer's record.*

![When one email fails, the note says who to contact by hand.](images/screenshot-2.webp)

*When one email fails, the note says who to contact by hand.*

![The request a supplier receives.](images/screenshot-3.webp)

*The request a supplier receives.*

## Files

| File | What it is |
| --- | --- |
| [supplier-quote-request.json](files/supplier-quote-request.json) | The full workflow |

To try it:

1. Import the `.json` file into n8n.
2. Add your own credentials to each node that needs them. None are included.
3. Replace these placeholders with your own values: `YOUR_GHL_LOCATION_ID`, `YOUR_GOOGLE_SHEET_ID`, `YOUR_PIPELINE_ID`, `YOUR_PROJECT_DETAILS_FIELD_ID`, `YOUR_PROJECT_MEASUREMENTS_FIELD_ID`, `YOUR_PROJECT_TYPE_FIELD_ID`, `YOUR_SITE_VISIT_DONE_STAGE_ID`.
4. Test with one sample record before you turn it on.

---

[Project page](https://opswaqarahmed.pages.dev/projects/supplier-quote-requests/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
