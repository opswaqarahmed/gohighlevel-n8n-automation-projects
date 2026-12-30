# Alex: Voice AI Agent

**A voice assistant for homeowners who would rather talk.** Homeowners press a button on the website and speak with Alex in the browser. No phone number is needed.

**Status:** built and tested with two calls on 30 December 2026.

**Tools:** GoHighLevel Voice AI, knowledge base, calendar and workflows

> I built this project myself for Elite Home Renovations, a sample company.

## The problem

Many homeowners would rather talk than type. When the owner is on a job, nobody answers. New customers call another company, and customers with a problem feel ignored.

## What I built

Alex asks one question first: a new project or an existing job? New projects go to four questions and a site visit booking. Problems that Alex cannot solve go to the owner, with a task to call back the same day. Alex is set to give price ranges, never a final price.

![How Alex: Voice AI Agent works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Talk to Us page | Only Alex appears on it |
| Call window | Asks for name, phone and email |
| Both workflows | Published |
| Sales call | Booked a site visit, saved four fields, created the deal and emailed the owner |
| Support call | Answered the warranty question, emailed the owner and created a call-back task due the same day |

## What I noticed

The live chat also appeared on the voice page, so visitors would have met the wrong assistant. I hid it on that page only.

## Not done yet

- The page runs on a preview link until a domain is connected.

## Screenshots

![The Talk to Us page and call window.](images/screenshot-1.webp)

*The Talk to Us page and call window.*

![The sales workflow that opens a deal and emails the owner.](images/screenshot-2.webp)

*The sales workflow that opens a deal and emails the owner.*

![The site visit Alex booked in the test call.](images/screenshot-3.webp)

*The site visit Alex booked in the test call.*

![The email the owner received after the sales call.](images/screenshot-4.webp)

*The email the owner received after the sales call.*

![The call-back task after the support call, due the same day.](images/screenshot-5.webp)

*The call-back task after the support call, due the same day.*

## Files

| File | What it is |
| --- | --- |
| [alex-prompt.txt](files/alex-prompt.txt) | The instructions Alex follows |

---

[Project page](https://opswaqarahmed.pages.dev/projects/alex-voice-ai-agent/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
