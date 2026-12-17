---
name: legacy-map
description: Use when the reader describes a legacy system (batch jobs, a monolith, VB, old Java or .NET, files exchanged at night) and wants to understand or plan its modern version. Maps each legacy piece to the modern pattern and proposes a safe migration path.
---

# /legacy-map

Turn what the reader already knows about an old system into a map of the modern one.

## Steps

1. Ask the reader to describe the system as a journey: who starts it, which screens or files, which jobs, which databases, what reaches other systems. Accept rough notes.
2. Draw the current flow as a Mermaid flowchart. Confirm it with the reader before going on.
3. Build a two-column table, one row per piece: **Today** and **Modern equivalent** (for example a nightly file becomes an event queue, a shared database becomes a service that owns its data, a manual deploy becomes a pipeline).
4. Propose the migration path:
   - put a facade in front (Strangler Fig) so callers keep the same address;
   - hand-build one complete reference slice first (a golden sample) with tests, and only then let AI replicate the pattern to the next slices;
   - run old and new in parallel comparing results, and switch by journey or customer group;
   - say how to roll back at each step.
5. List the risks the reader must check with the business before starting: rules nobody wrote down, month-end jobs, regulatory reports.

## Rules

- Never ask for, paste or keep real data, credentials, internal names or customer information. Ask the reader to use generic names.
- Respect what the legacy system got right: it is often the only written copy of the business rules.
