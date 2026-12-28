# Sara: Sales & Support Chatbot

**One chat assistant for buyers, planners and unhappy customers.** Sara works out who she is talking to, then books a visit, starts gentle follow-up or brings in the owner.

**Result:** 17 of 18 checks passed, 1 still running.

**Tools:** GoHighLevel Conversation AI, knowledge base, calendars and workflows

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

A renovation website gets three kinds of visitor. Some are ready to start, some are planning for later, and some have a problem with a job. When they all get the same reply, buyers wait, planners are forgotten and complaints reach the owner late.

## What I built

Sara answers from approved business information and asks one question at a time. A homeowner who is ready books a free consultation inside the chat. One who is not ready gets three planning emails. An upset one is asked for a phone number, and the owner gets an alert and a call task.

![How Sara: Sales & Support Chatbot works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Ready to book | 30-minute consultation booked in the chat |
| Not ready | Email sequence started, first email received |
| Upset | Owner got an email, a tag and a call task |
| Sends a photo | Described the kitchen and gave no quote |
| Goes silent | Two check-ins sent |

## What testing changed

In the first test, an upset homeowner reached the owner with no name or phone number. An alert is no use if nobody can call back, so Sara now asks for both first.

## Not done yet

- The second and third planning emails have not reached their send dates.
- The emails do not stop yet after a reply or a booking.
- Voice notes, and a homeowner who refuses to give a number, are not tested.

## Screenshots

![Ready to book: the visit is confirmed in the chat.](images/screenshot-1.webp)

*Ready to book: the visit is confirmed in the chat.*

![A photo: described, with no quote given.](images/screenshot-2.webp)

*A photo: described, with no quote given.*

![An upset customer: Sara asks for a number and alerts the owner.](images/screenshot-3.webp)

*An upset customer: Sara asks for a number and alerts the owner.*

---

[Project page](https://opswaqarahmed.pages.dev/projects/sara-sales-support-chatbot/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
