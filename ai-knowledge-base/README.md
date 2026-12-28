# AI Knowledge Base

**One text holds the company’s facts, and one click updates them.** The library behind the AI Website Receptionist. It finds the right facts by meaning, using the customer’s own words.

**Result:** 20 of 20 test questions found the right facts, after two fixes.

**Tools:** n8n, Google Gemini, Supabase (pgvector)

> I built this project myself for Elite Home Renovations, a sample company. The numbers come from my own tests.

## The problem

Homeowners ask the same questions every night. The answers sit in the owner’s head, old emails and price lists. A chatbot without these facts guesses, and a wrong price or permit promise can cost money and trust.

## What I built

The owner edits one text with 12 sections, from services to warranty, and runs one workflow. Old facts are cleared before new ones are saved, so two prices never sit side by side. A second workflow asks 20 questions and scores the results after every change.

![How AI Knowledge Base works](images/how-it-works.webp)

## Tests

| Case | What happened |
| --- | --- |
| Same text loaded twice | 10 rows both times, no duplicates |
| Text changed | Old line gone, new line found |
| 20 questions, round 1 | 18 passed |
| 20 questions, round 2 | 19 passed |
| 20 questions, round 3 | 20 passed |

## What testing changed

One question failed twice, even after I added the answer. The first piece of text mixed several topics. When each piece covered one topic, the search found it.

## Not done yet

- If the AI step fails during an update, the library stays empty until the next good run.
- There is no error alert yet.
- The fixes use wording close to the test questions, so new questions would be a stronger test.

## Screenshots

![The workflow that replaces old facts with new ones.](images/screenshot-1.webp)

*The workflow that replaces old facts with new ones.*

![The 20-question test, after a full run.](images/screenshot-2.webp)

*The 20-question test, after a full run.*

## Files

| File | What it is |
| --- | --- |
| [knowledge-base-loader.json](files/knowledge-base-loader.json) | Replaces old facts with new ones |
| [question-test.json](files/question-test.json) | The 20-question search test |
| [knowledge-text.txt](files/knowledge-text.txt) | The approved company facts |

To try it:

1. Import the `.json` file into n8n.
2. Add your own credentials to each node that needs them. None are included.
3. Test with one sample record before you turn it on.

---

[Project page](https://opswaqarahmed.pages.dev/projects/ai-knowledge-base/) · [All projects](../README.md) · [Contact](https://opswaqarahmed.pages.dev/contact/)
