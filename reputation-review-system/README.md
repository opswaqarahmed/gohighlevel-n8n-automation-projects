# Reputation & Review System

**Every finished job gets a rating, and low ones reach the owner.** One day after a job is completed, the homeowner gets a short form. The answer decides what happens next.

**Result:** 12 of 13 checks passed, 1 still open.

**Tools:** GoHighLevel pipelines, forms, workflows, email and tasks

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

When a renovation is finished, the team moves on. Nobody asks the homeowner how it went, so reviews are missed and the owner hears about problems too late.

## What I built

Moving a job to Completed starts the system. The next day, the homeowner gets a rating form. A 4 or 5 gets a thank-you email with a review link. A 1, 2 or 3 alerts the owner and creates a task to call the same day.

![How Reputation & Review System works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Rating of 5 | Thank-you email sent, no alert or task |
| Rating of 2 | Owner alert and call task created, no review email |
| Form link in the email | Opened correctly, with the one-day wait skipped |
| Customer emails | Arrived in the Gmail inbox |

## What testing changed

The first form had no name or email, so the owner would not have known who to call. I added an email field that matches each rating to the right customer.

## Not done yet

- Before live use, the review link must go to every customer. Google does not allow asking only happy ones.
- The review link is a placeholder.
- Ratings of 1, 3 and 4 have not been submitted.

## Screenshots

![The rating form a homeowner sees.](images/screenshot-1.webp)

*The rating form a homeowner sees.*

---

[Project page](https://opswaqarahmed.pages.dev/projects/reputation-review-system/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
