# AI Lead Intake & Routing

**Enquiries sorted by what the customer means, even when a step fails.** AI reads the message and picks the service. Fixed rules set the priority, save the lead and alert the right person.

**Result:** 8 of 8 live enquiries sorted and answered correctly.

**Tools:** n8n, Google Gemini, Google Sheets, Gmail

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

Enquiries sit unsorted in one inbox. Nobody knows which ones are serious, so a 50k kitchen can wait behind a small painting job. By the time someone replies, the homeowner may have hired another company.

## What I built

A web form starts the workflow. AI reads the message, so a wrong menu choice does not send the lead to the wrong person. The lead is saved, the homeowner gets a reply, and the right estimator gets an alert within 6 to 11 seconds. Anything unclear goes to the owner.

![How AI Lead Intake & Routing works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Live enquiries | 8 of 8 sorted, saved, answered and routed |
| Sorting test | 20 of 20 correct |
| AI, sheet or email switched off | The alert still arrived in 4 of 4 tests |

## What testing changed

The first version passed every planned test. Then I switched off the AI, and the lead disappeared: no row, no reply, no alert. I rebuilt it, so a failure is reported and the lead still reaches the owner.

## Not done yet

- The form is not on a public website, and the booking link is a sample.
- There is no spam protection or check for repeat enquiries.
- If an alert email itself fails, nobody is told.

## Screenshots

![A roof leak marked “Kitchen” on the form, sent as Roofing. The email address is blurred.](images/screenshot-1.webp)

*A roof leak marked “Kitchen” on the form, sent as Roofing. The email address is blurred.*

![With the AI switched off, the owner still gets the full enquiry.](images/screenshot-2.webp)

*With the AI switched off, the owner still gets the full enquiry.*

## Files

| File | What it is |
| --- | --- |
| [lead-intake-routing.json](files/lead-intake-routing.json) | The full workflow |
| [enquiry-sorting-test.json](files/enquiry-sorting-test.json) | The 20-enquiry sorting test |

To try it:

1. Import the `.json` file into n8n.
2. Add your own credentials to each node that needs them. None are included.
3. Replace these placeholders with your own values: `YOUR_GOOGLE_SHEET_ID`, `owner@example.com`.
4. Test with one sample record before you turn it on.

---

[Project page](https://opswaqarahmed.pages.dev/projects/ai-lead-intake-routing/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
