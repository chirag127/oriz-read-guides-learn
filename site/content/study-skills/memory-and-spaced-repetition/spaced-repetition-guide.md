---
title: "Spaced Repetition: How to Remember What You Study"
description: "How spaced repetition works, why it beats cramming, how to set up a paper Leitner box or a flashcard app, how to write good cards, and how to use it for school, entrance exams, UPSC and languages."
slug: spaced-repetition-guide
hub: learn
category: study-skills
subcategory: memory-and-spaced-repetition
tags: [spaced-repetition, flashcards, active-recall, leitner-system, anki, memory, revision, forgetting-curve]
type: supporting
tldr: "Spaced repetition means reviewing each fact just before you are likely to forget it, with gaps that grow each time you remember it. It combines the two strongest study methods, self-testing and spacing. You can run it with a paper Leitner box or a flashcard app. Keep cards small, one idea per card, written as questions, and review a little every day instead of a lot once a week."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://psycnet.apa.org/doi/10.1037/0033-2909.132.3.354
  - https://journals.sagepub.com/doi/10.1177/1529100612453266
  - https://journals.sagepub.com/doi/10.1111/j.1467-9280.2006.01693.x
  - https://docs.ankiweb.net/
---

> [!NOTE]
> **Last checked 11 December 2026**
>
> The research cited here is linked in the sources. App features change; check the app's own documentation for current settings. Written by Chirag Singhal.

## In short

- **Spaced repetition** means reviewing information at growing intervals: after a day, then a few days, then a week, then a month.
- It combines **self-testing** and **spacing**, the two methods rated highest in a large 2013 review of study techniques.
- You can do it with **paper cards in boxes** (the Leitner system) or with a **flashcard app** that schedules reviews for you.
- **Good cards are small:** one fact or idea per card, written as a question.
- **Review daily.** Fifteen to thirty minutes a day beats three hours on Sunday.

This post is part of the guide [how to study, based on evidence](../learning-science/how-to-study-evidence-based-guide.md).

## Why we forget

In the 1880s, the German psychologist Hermann Ebbinghaus tested his own memory of nonsense syllables. He found that memory falls fast in the first hours and days, then more slowly. This is the forgetting curve.

Later research confirmed the pattern for real material, from vocabulary to medical facts. It also found something useful. Each time you successfully recall a memory, it fades more slowly afterwards. So the second review can wait longer than the first, the third longer than the second, and so on.

<!-- chart: {"spec":{"type":"line","title":"Illustration: how well-timed reviews slow forgetting (not real data)","xKey":"day","series":[{"key":"none","label":"No review"},{"key":"spaced","label":"Reviews on days 1, 3, 7 and 21"}],"unit":"% remembered","data":"table"},"$table":{"text":[0]}} -->
**Illustration: how well-timed reviews slow forgetting (not real data)**

| day | none | spaced |
| --- | ---: | ---: |
| Day 0 | 100 | 100 |
| Day 1 | 45 | 95 |
| Day 3 | 35 | 92 |
| Day 7 | 28 | 90 |
| Day 14 | 22 | 85 |
| Day 21 | 18 | 90 |
| Day 30 | 15 | 86 |

The chart is a picture of the idea, not measured data. Real curves depend on the material, your prior knowledge and how well you learned it.

## What the research says

- **Spacing beats cramming.** A 2006 meta-analysis by Nicholas Cepeda and colleagues pooled hundreds of experiments. Spaced study produced better long-term memory than massed study in most comparisons.
- **Testing beats rereading.** A 2006 study by Roediger and Karpicke found that students who recalled a passage remembered much more a week later than students who reread it.
- **Both together are best.** The 2013 review by Dunlosky and colleagues gave practice testing and distributed practice its only two "high utility" ratings among ten common techniques.

Spaced repetition is simply a system that makes you do both, every day, without having to plan each review by hand.

## Option 1: The paper Leitner box

The German science writer Sebastian Leitner described this system in the 1970s. You need index cards and five boxes, or five sections in one box.

| Box | Review every | What it holds |
| --- | --- | --- |
| 1 | Day | New cards and cards you got wrong |
| 2 | 2 days | Cards you got right once |
| 3 | 4 days | Right twice in a row |
| 4 | 8 days | Right three times |
| 5 | 16 days or more | Cards you know well |

The rules:

1. New cards start in Box 1.
2. When you answer a card correctly, move it up one box.
3. When you get it wrong, move it back to Box 1.
4. Each day, review the boxes that are due.

```mermaid
flowchart LR
    N[New card] --> B1[Box 1: daily]
    B1 -->|Right| B2[Box 2: every 2 days]
    B2 -->|Right| B3[Box 3: every 4 days]
    B3 -->|Right| B4[Box 4: every 8 days]
    B4 -->|Right| B5[Box 5: every 16 days]
    B2 -->|Wrong| B1
    B3 -->|Wrong| B1
    B4 -->|Wrong| B1
    B5 -->|Wrong| B1
```

Paper boxes work well for a few hundred cards, cost almost nothing and keep you away from your phone.

## Option 2: A flashcard app

Apps do the scheduling for you. After each card, you rate how well you remembered it, and the app picks the next review date.

- **Anki** is free and open source on computers and Android. It has long used a scheduler based on the SM-2 algorithm. Recent versions also offer an optional newer scheduler called FSRS. Its documentation is at docs.ankiweb.net.
- **Other apps**, including the flashcards tool on this site, use similar spacing ideas.

[Make and review spaced-repetition flashcards in your browser](https://oriz.in/learning/flashcards/)<!-- tool: learning flashcards label desc -->: Study with spaced-repetition flashcards in your browser.

### Paper or app?

| | Paper Leitner box | App |
| --- | --- | --- |
| Cost | Very low | Often free |
| Best size | Up to a few hundred cards | Thousands of cards |
| Scheduling | You track it | Automatic |
| Images and audio | Hand drawn | Easy to add |
| Distraction risk | Low | Higher, if you use your phone |
| Works offline | Always | Usually |

## How to write good cards

Bad cards are the main reason people give up on spaced repetition. Follow these rules.

### Rule 1: One idea per card

Bad: "Explain the causes, course and results of the Revolt of 1857."

Better, as several cards:

- "In which year did the Revolt at Meerut begin?" → 1857
- "Which Act transferred rule from the East India Company to the Crown after the revolt?" → Government of India Act 1858

### Rule 2: Write questions, not headings

A card that says "Fundamental Rights" on the front tests nothing. A card that asks "Which Part of the Constitution contains the Fundamental Rights?" tests one clear thing.

### Rule 3: Make yourself produce the answer

Recall beats recognition. Avoid cards where the answer is a yes or no, or where the question gives the answer away.

### Rule 4: Add context for words

For vocabulary, put the word in a sentence. "The minister's statement was ___ (vague, unclear)" teaches use, not just meaning.

### Rule 5: Make cards from your own mistakes

Every wrong answer in a mock test or past paper is a ready-made card. These cards are the most valuable in your deck.

### Rule 6: Understand before you memorise

Spaced repetition makes facts stick. It does not create understanding. Learn the idea first, from a book or a teacher, then make cards.

## How much to review

Most people do best with **15 to 30 minutes a day**. Add a limited number of new cards each day, for example 10 to 20. Each new card brings future reviews, so adding 100 new cards a day soon becomes impossible to keep up with.

| New cards a day | Rough daily review load after a month |
| --- | --- |
| 5 | Light |
| 10 to 20 | Moderate, manageable for most students |
| 50 or more | Heavy; risk of falling behind |

These are rough guides. Apps show you a forecast of future reviews. Use it.

## Using it for specific goals

### School and board exams

Make cards for definitions, formulas, dates, diagrams (label them) and key reasons. Keep problem practice separate; cards are not a substitute for solving problems.

### JEE and NEET

Use cards for formulas, reactions, exceptions in chemistry, biology facts and units. Make a card for every concept error from mock tests.

### UPSC and state PSC

The syllabus is too large to revise by reading. Use cards for articles of the Constitution, committees, schemes, reports, places on the map and current affairs facts. See the [UPSC Civil Services exam guide](../../exams/upsc-and-state-psc/upsc-civil-services-exam-guide.md).

### Languages

Spaced repetition is one of the best tools for vocabulary. Add audio where you can. For Japanese kanji or other scripts, make separate cards for reading and for meaning. See the [JLPT guide for Indian learners](../../languages/language-tests/jlpt-guide-india.md) and [CEFR levels explained](../../languages/foreign-languages-for-career/cefr-levels-explained.md).

### English tests

Make cards for collocations and phrases, not single words. "make a decision", "heavy rain", "take responsibility". See [IELTS band score explained](../../english/english-tests/ielts-band-score-explained.md).

## Common problems and fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Reviews pile up | Too many new cards | Pause new cards for a week; reduce the daily limit |
| Cards feel pointless | Cards too big or too vague | Split them; rewrite as clear questions |
| You remember the card, not the idea | Memorising the card's wording | Rephrase cards; add "why" cards |
| You keep missing the same card | The card is confusing or the idea is not understood | Relearn the idea; rewrite the card |
| You skip days | Sessions too long | Set a small, fixed time each day |

## Common questions

### Is it just rote learning?

It is memorisation, but of the right kind. Facts you can recall quickly free your mind to think. Use it alongside understanding and practice, not instead of them.

### Can I share decks?

Ready-made decks save time, but cards you write yourself are usually remembered better, because writing them is part of learning. Use shared decks for things like vocabulary, and make your own for exam topics.

### What if I miss a week?

Do not try to clear everything in one day. Review a fixed amount daily until you catch up, and pause new cards.

## Read next

- [How to study, based on evidence](../learning-science/how-to-study-evidence-based-guide.md)
- [How to make a study timetable that you keep](../notes-and-planning/how-to-make-a-study-timetable.md)
- [Build a personal library system](../../books-reading/reading-methods/build-a-personal-library-system.md)
