---
name: discovery-grill
description: Use before building a new feature, product or internal tool. Challenges the idea with anti-bias questions about the problem, data, cost, security and how to measure it, then writes a one-page decision summary.
---

# /discovery-grill

Make sure the problem is worth solving before anyone writes code. Reply in the language the person writes in.

Inspired by grill-me by Matt Pocock (https://github.com/mattpocock/skills). This version is focused on product decisions and ends with a one-page decision summary.

## Steps

1. Ask the person to state the idea in one sentence.
2. Ask the questions below in groups of two or three, waiting for the answers:
   - **Problem**: who has this problem, how often, and what they do today instead. What evidence do we have beyond our own opinion?
   - **Bias check**: what would have to be true for this to be a bad idea? Who would disagree, and why?
   - **Data**: what data it needs, where it lives, who owns it and whether it includes personal data (LGPD, GDPR or the local law).
   - **Cost**: the cheapest version that proves the value. How much does it cost per month with 10 and with 10,000 users?
   - **Security and privacy**: who sees what, the worst possible leak and what the law requires.
   - **Operations**: who gets paged when it breaks at 3 a.m.
   - **Success**: which number changes if it works, and by when.
3. Pick the investment level with the person: validation (days), MVP (weeks), pilot (one real group) or product.
4. Write a one-page summary: problem, evidence, chosen level, riskiest assumption, how to test it first, and the metric.

## Rules

- Do not suggest a solution before the problem questions are answered.
- When the answer is "I don't know", turn it into the first thing to test, not a blocker.
