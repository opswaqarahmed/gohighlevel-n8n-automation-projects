# Booking Calendar & Sales Pipeline

**Estimate visits shared equally, and every deal tracked to the end.** Customers pick a time, the next estimator in turn gets the visit, and each deal moves through six agreed stages.

**Result:** 16 of 16 checks passed.

**Tools:** GoHighLevel, Google Calendar, Google Meet

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

Three estimators handle the same visits, so someone decides by hand who takes the next one. Customers need the time, a meeting link and a way to change the booking. Without agreed rules, nobody knows which jobs are quoted, signed or lost.

## What I built

A booking page gives each visit to the next estimator in turn and adds it to their Google Calendar. The customer gets an email with a Google Meet link and links to reschedule or cancel. A six-stage pipeline has one written rule for leaving each stage. Won and lost deals move to their own pipelines automatically.

![How Booking Calendar & Sales Pipeline works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Six bookings, one at a time | Two for each estimator, in the same order twice |
| Eight bookings | All appeared in the right Google Calendar |
| Reschedule and cancel links | Both worked and updated Google Calendar |
| Deal marked won | Moved to After-Care automatically |
| Deal marked lost | Moved to Lost Deals with the reason |

## What testing changed

The default confirmation email had no reschedule or cancel link. I added both and checked them in a received email.

## Not done yet

- A booking does not create a deal automatically. The test deals were added by hand.
- A clash with an existing calendar event is not tested.
- Rescheduling can change the estimator, and no reschedule email is sent yet.

## Screenshots

![Six test bookings, shared in turn between three estimators.](images/screenshot-1.webp)

*Six test bookings, shared in turn between three estimators.*

![A won deal, moved to the After-Care pipeline.](images/screenshot-2.webp)

*A won deal, moved to the After-Care pipeline.*

---

[Project page](https://opswaqarahmed.pages.dev/projects/booking-calendar-sales-pipeline/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
