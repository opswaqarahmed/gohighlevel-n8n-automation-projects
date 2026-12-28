# Wait-for-Reply Follow-Up

**Follow-up that stops the moment the customer replies.** An offer goes out, the system waits for an answer, and it follows up only when there is none.

**Result:** 3 of 3 reply paths passed, after one fix.

**Tools:** GoHighLevel forms, workflows, tags, email and calendar

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

After an offer goes out, two things often go wrong. Nobody follows up, or the follow-ups keep coming after the homeowner has already replied. The first loses jobs. The second looks careless.

## What I built

One workflow sends the offer and waits 24 hours. A reply gets a confirmation and a booking link. Silence gets up to three follow-ups, a day apart, then one polite closing email.

![How Wait-for-Reply Follow-Up works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Replies to the offer | Confirmation sent, no follow-ups |
| Never replies | Three follow-ups, one closing email, then stopped |
| Replies after the first follow-up | Confirmation sent, the other follow-ups cancelled |

## What testing changed

The first reply test failed, because the reply came from a different email address. I found the cause, retested with the matching address and wrote down the limit.

## Not done yet

- These tests used short waits. A full 24-hour wait has not run in real time.
- A reply from a different email address is not recognised.
- A reply to an older email in the thread is not tested.

## Screenshots

![The confirmation a homeowner gets after replying. The booking link is blurred.](images/screenshot-1.webp)

*The confirmation a homeowner gets after replying. The booking link is blurred.*

---

[Project page](https://opswaqarahmed.pages.dev/projects/wait-for-reply-follow-up/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
