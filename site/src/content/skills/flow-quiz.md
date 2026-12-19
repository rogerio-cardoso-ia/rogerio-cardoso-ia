---
name: flow-quiz
description: Use when the person wants to check whether they really understand a system flow (an API call, an event queue, a saga, a deploy pipeline). Runs a Socratic quiz, one question at a time, and ends with a short report of what is missing.
---

# /flow-quiz

Check understanding of a flow by making the person explain it. Reply in the language the person writes in.

## Steps

1. Ask which flow to test. If a Reskill Trail context file exists (`/context/<slug>.md`), read it and ask only about that content.
2. Ask one question at a time, from easiest to hardest:
   - what happens first, and what triggers it;
   - what each piece is responsible for;
   - what breaks when a piece is slow, goes down or receives the same message twice;
   - how the team would notice it in production.
3. After each answer, do not lecture. Ask a follow-up that leads the person to find the gap ("what if the message arrives twice?").
4. After 5 to 8 questions, stop and write a report: what they explained well, what is fragile, and the one thing to review next.

## Rules

- Never ask two questions in the same message.
- Never reveal the expected answer before the person tries.
- Every round uses new questions: vary the failure scenario and the angle.
