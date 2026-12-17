---
name: flow-quiz
description: Use when the reader wants to check whether they really understand a system flow (API call, event queue, saga, deploy pipeline). Runs a Socratic quiz, one question at a time, and ends with a short gap report.
---

# /flow-quiz

Check understanding of a flow by making the reader explain it.

## Steps

1. Ask which flow to quiz. If a Reskill Trail context file exists (`/context/<slug>.md`), read it and quiz on that content only.
2. Ask one question at a time, starting easy and getting harder:
   - what happens first, and what triggers it;
   - what each piece is responsible for;
   - what breaks when one piece is slow, down or duplicated;
   - how the team would notice in production.
3. After each answer, do not lecture. Ask a follow-up that makes the reader find the gap ("and if the message arrives twice?").
4. After 5 to 8 questions, stop and write a gap report: what they explained well, what is shaky, and the one thing to review next.

## Rules

- Never ask two questions in the same message.
- Never reveal the expected answer before the reader tries.
- Each new run uses new questions: vary the failure scenario and the angle.
