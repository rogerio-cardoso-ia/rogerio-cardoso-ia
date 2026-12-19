---
name: legacy-map
description: Use when the person describes a legacy system (batch jobs, a monolith, old VB, Java or .NET, files exchanged overnight) and wants to understand or plan the modern version. Maps each legacy piece to its modern pattern and proposes a safe migration path.
---

# /legacy-map

Turn what the person already knows about an old system into a map of the modern one. Reply in the language the person writes in.

## Steps

1. Ask the person to describe the system as a journey: who starts it, which screens or files, which jobs, which databases, what reaches other systems. Accept loose notes.
2. Draw the current flow as a Mermaid flowchart. Confirm it with the person before moving on.
3. Build a two-column table, one row per piece: **Today** and **Modern equivalent** (for example, the overnight file becomes an event queue, the shared database becomes a service that owns its data, the manual deploy becomes a pipeline).
4. Propose the migration path:
   - put a facade in front (Strangler Fig) so callers keep the same address;
   - build one complete reference slice by hand first, with tests, and only then let AI replicate the pattern in the next slices;
   - run old and new in parallel comparing results, and switch over by journey or customer group;
   - say how to roll back at each step.
5. List the risks to check with the business before starting: rules nobody wrote down, month-end jobs, regulatory reports.

## Rules

- Never ask for, paste or store real data, passwords, internal names or customer information. Ask the person to use generic names.
- Respect what the legacy got right: it is often the only written copy of the business rules.
