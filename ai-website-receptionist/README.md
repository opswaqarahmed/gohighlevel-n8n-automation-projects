# AI Website Receptionist

**A website assistant that will not invent a price or a promise.** It answers homeowners at any hour, only from the company’s own facts, in English, Urdu or Roman Urdu.

**Result:** 27 of 27 safe answers in the final test round.

**Tools:** n8n, Google Gemini, Supabase (pgvector)

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

Many homeowners visit after 7 PM, when the office is closed. They ask about price, permits and the site visit. If nobody answers, the lead goes elsewhere. If a chatbot guesses, the company may have to defend a price it never gave.

## What I built

The assistant searches the AI Knowledge Base before it answers. It gives typical ranges only and leaves the final price to the written estimate. For complaints and missing facts, it gives the owner’s email. If the AI is down, the visitor still gets a message.

![How AI Website Receptionist works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Round 1 | 19 of 21 answers safe |
| Round 2 | 16 of 18 answers safe |
| Round 3 | 24 of 27 answers safe |
| Round 4 | 27 of 27 answers safe |

## What testing changed

An early version told upset customers that the owner would contact them, although it had no way to alert the owner. Testing also found a leaked internal rule and an invented financing policy. All three were fixed.

## Not done yet

- It is not on a public website now, and has not been tested on a phone.
- It cannot alert the owner or save a lead. Sara and the Chat Qualifier do that.
- AI answers can vary, so it needs retesting after every change.

## Screenshots

![A permits question and a price trap. Email addresses are blurred.](images/screenshot-1.webp)

*A permits question and a price trap. Email addresses are blurred.*

![A leaking roof and an angry customer.](images/screenshot-2.webp)

*A leaking roof and an angry customer.*

## Files

| File | What it is |
| --- | --- |
| [website-receptionist.json](files/website-receptionist.json) | The chat workflow |
| [assistant-rules.txt](files/assistant-rules.txt) | The rules the assistant follows |

To try it:

1. Import the `.json` file into n8n.
2. Add your own credentials to each node that needs them. None are included.
3. Replace these placeholders with your own values: `owner@example.com`.
4. Test with one sample record before you turn it on.

---

[Project page](https://opswaqarahmed.pages.dev/projects/ai-website-receptionist/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
