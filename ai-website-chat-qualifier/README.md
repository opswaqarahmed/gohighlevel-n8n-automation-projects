# AI Website Chat Qualifier

**A website chat that turns a visitor into a booked site visit.** It answers questions, collects six project details, books the visit and sends the owner one email with the full lead.

**Result:** 15 of 15 checks passed, after two fixes.

**Tools:** GoHighLevel Conversation AI, calendar, pipeline and workflows

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

Homeowners often look for a renovation company in the evening or at the weekend. If nobody answers, they leave, and the company never knows they visited. When an enquiry does arrive, someone still has to ask the basic questions and type the answers.

## What I built

The assistant answers from approved information, asks one question at a time and saves plain answers as CRM data. It books a 60-minute site visit in the chat, opens one deal in the pipeline and emails the owner.

![How AI Website Chat Qualifier works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Full conversation | Visit booked about three minutes after the first message |
| Project details | Every detail saved on the contact |
| Deal in the pipeline | One deal, no duplicate |
| Owner email | Received with the full lead |

## What testing changed

The first test looked fine: qualified, booked and in the pipeline. But the contact was called “Guest Visitor” and had no email. The assistant now has to collect a name and email first.

## Not done yet

- The page needs its own domain before real visitors use it.
- A homeowner who qualifies but does not book is not tested.
- It does not yet repeat all details before booking.

## Screenshots

![A test homeowner books a visit in the chat.](images/screenshot-1.webp)

*A test homeowner books a visit in the chat.*

![The email the owner receives. Addresses are blurred.](images/screenshot-2.webp)

*The email the owner receives. Addresses are blurred.*

---

[Project page](https://opswaqarahmed.pages.dev/projects/ai-website-chat-qualifier/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
