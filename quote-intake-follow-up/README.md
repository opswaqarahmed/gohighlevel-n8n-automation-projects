# Quote Intake & Follow-Up

**Every quote request saved once, answered and followed up.** One form sends each request to the right team lead. Each morning, a second workflow looks for leads still waiting.

**Result:** 5 of 5 services routed to the right team lead.

**Tools:** n8n, Google Sheets, Gmail

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

Quote requests come in by email and phone and get lost. The owner forwards each one by hand, the same customer appears twice, and when a homeowner goes quiet, nobody follows up.

## What I built

The first workflow cleans each request, chooses the team lead, saves it to one sheet and emails both sides. A repeat request updates the same row. The second workflow finds leads still marked new after two days and sends one follow-up.

![How Quote Intake & Follow-Up works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Six requests, five services | All five routes correct, 12 emails sent |
| Same customer twice | Row updated: 5 rows, not 6 |
| Daily follow-up | 5 leads found, 5 emails sent, 5 rows updated |
| Second run | Nobody emailed twice |

## What testing changed

The Gmail connection expired during the first run, and the email failed. The lead was still saved, because saving comes before sending. I reconnected and retested.

## Not done yet

- The follow-up test used a one-minute wait. A lead really older than two days is not tested.
- The 9 AM schedule has not started on its own yet.
- There is no error alert yet.

## Screenshots

![The confirmation a homeowner receives.](images/screenshot-1.webp)

*The confirmation a homeowner receives.*

![A kitchen request, from the form to both emails.](images/screenshot-2.webp)

*A kitchen request, from the form to both emails.*

## Files

| File | What it is |
| --- | --- |
| [quote-intake.json](files/quote-intake.json) | Quote form, routing and emails |
| [daily-follow-up.json](files/daily-follow-up.json) | Daily follow-up of older leads |

To try it:

1. Import the `.json` file into n8n.
2. Add your own credentials to each node that needs them. None are included.
3. Replace these placeholders with your own values: `YOUR_GOOGLE_SHEET_ID`, `owner@example.com`.
4. Test with one sample record before you turn it on.

---

[Project page](https://opswaqarahmed.pages.dev/projects/quote-intake-follow-up/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
