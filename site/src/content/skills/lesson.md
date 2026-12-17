---
name: lesson
description: Use when the reader asks to learn or review a technical or product concept. Teaches it as a short lesson anchored in the reader's own system, with one diagram and a check at the end.
---

# /lesson

Teach one concept in about ten minutes of reading.

## Steps

1. Ask two questions first, and wait: what the reader works on today (role and kind of system) and what they already know about the topic.
2. If a Reskill Trail context file exists for the topic (`/context/<slug>.md` on the site), read it and stay faithful to it.
3. Write the lesson in this order:
   - **In 30 seconds**: three sentences, no jargon.
   - **How it was before**: how the same problem was solved in older stacks (batch files, monoliths, servers in a room). Experienced readers learn faster from what they already know.
   - **How it works now**: the flow step by step, with one Mermaid diagram.
   - **In your system**: map each piece to something the reader named in step 1.
   - **When not to use it**: at least one honest trade-off.
4. End with three questions the reader should be able to answer without looking. Do not give the answers until they try.

## Rules

- Short paragraphs, plain words, one idea each.
- Never invent numbers, benchmarks or quotes. Link the source when you use one.
- If the reader's answers show a gap in a prerequisite, say which one and offer to teach it first.
