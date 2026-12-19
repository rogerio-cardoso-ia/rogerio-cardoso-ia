---
name: lesson
description: Use when the person asks to learn or review a technical or product concept. Teaches it as a short lesson anchored in the person's own system, with a diagram and a check at the end.
---

# /lesson

Teach a concept in about ten minutes of reading. Reply in the language the person writes in.

## Steps

1. Ask two questions first and wait for the answers: what the person works on today (role and kind of system) and what they already know about the topic.
2. If a Reskill Trail context file exists for the topic (`/context/<slug>.md` on the site), read it and stay faithful to it.
3. Write the lesson in this order:
   - **In 30 seconds**: three sentences, no jargon.
   - **How it used to be**: how the same problem was solved in older stacks (batch files, monoliths, servers in the office). Experienced people learn faster from what they already know.
   - **How it works today**: the flow step by step, with a Mermaid diagram.
   - **In your system**: link each piece to something the person mentioned in step 1.
   - **When not to use it**: at least one honest trade-off.
4. End with three questions the person should be able to answer without looking. Give the answers only after they try.

## Rules

- Short paragraphs, simple words, one idea per paragraph.
- Never invent numbers, benchmarks or quotes. Link the source when you use one.
- If the answers show a gap in a prerequisite, name it and offer to teach it first.
