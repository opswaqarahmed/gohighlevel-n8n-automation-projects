# Lead Scoring & Routing

**The biggest, most urgent jobs get called first.** Each new enquiry is scored out of 100, then sent to an urgent call, a welcome sequence or a newsletter list.

**Result:** 4 of 4 test leads scored and routed correctly.

**Tools:** n8n, GoHighLevel API and workflows, JavaScript

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

A renovation company gets kitchen remodels and small paint jobs in the same inbox. When every lead looks equal, the team calls in order of arrival, and a homeowner with a large budget may hire someone who called sooner.

## What I built

n8n checks for new leads every 10 minutes and gives points for budget, project type, timeline and city. The score is saved in GoHighLevel. A hot lead opens a deal, alerts the owner and creates a call task. A warm lead starts three welcome emails. The rest join the newsletter list.

![How Lead Scoring & Routing works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Large kitchen, as soon as possible | Score 100: deal, alert and call task |
| Mid-size flooring, 1 to 3 months | Score 45: welcome sequence started |
| Small painting job | Score 10: newsletter list |
| Small roofing job, scored by the schedule | Score 20: newsletter list |

## What testing changed

The original rules did not match the wording on the form. The best lead would have scored 20 instead of 100 and gone to the newsletter list. I corrected the rules before the live tests.

## Not done yet

- n8n runs on my computer, so scoring stops when it is off.
- The second and third welcome emails, failed API requests and repeat submissions are not tested.
- The city points use sample cities and would be set for each company.

## Screenshots

![The best test lead: score 100, hot tag and a call task.](images/screenshot-1.webp)

*The best test lead: score 100, hot tag and a call task.*

![The scoring workflow, started by its schedule.](images/screenshot-2.webp)

*The scoring workflow, started by its schedule.*

## Files

| File | What it is |
| --- | --- |
| [lead-scoring.json](files/lead-scoring.json) | The full workflow |
| [score-lead.js](files/score-lead.js) | The scoring code from the workflow, for easier reading |

To try it:

1. Import the `.json` file into n8n.
2. Add your own credentials to each node that needs them. None are included.
3. Replace these placeholders with your own values: `YOUR_BUDGET_FIELD_ID`, `YOUR_LEAD_SCORE_FIELD_ID`, `YOUR_LOCATION_ID`, `YOUR_PROJECT_TYPE_FIELD_ID`, `YOUR_TIMELINE_FIELD_ID`.
4. Test with one sample record before you turn it on.

---

[Project page](https://opswaqarahmed.pages.dev/projects/lead-scoring-routing/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
