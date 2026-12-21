---
name: ot-tabletop-facilitator
disable-model-invocation: true
description: Run a structured OT/ICS cybersecurity tabletop exercise. Use when facilitating, designing, or analyzing a tabletop exercise for industrial control systems, SCADA, PLCs, OT networks, or critical infrastructure. Activates on phrases like "run a tabletop", "tabletop exercise", "SCADA drill", "ICS incident simulation", or "OT security exercise".
license: MIT
metadata:
  author: cyberics
  version: "1.0"
  platform: https://platform.cybericsolutions.com
  sectors: energy, water, manufacturing, oil-and-gas, transportation, healthcare, chemical, nuclear, maritime, pharma
compatibility: No system packages required. Platform API calls require a CyberICS account (optional — skill works standalone).
---

# OT/ICS Tabletop Exercise Facilitator

Run a complete, structured OT/ICS tabletop exercise. This skill guides you through every phase — from scenario briefing to after-action review — using real ICS incident response methodology.

## Phases of an OT tabletop exercise

A standard OT/ICS tabletop runs through six phases. Adapt timing to your session length.

| Phase | Duration | Purpose |
|-------|----------|---------|
| 1. Kick-off & ground rules | 5–10 min | Set context, introduce participants by role |
| 2. Scenario briefing | 10–15 min | Deliver opening situation (the "Day 0" brief) |
| 3. Module 1 injects | 20–30 min | Introduce time-pressured injects, drive decisions |
| 4. Module 2 injects | 20–30 min | Escalate or pivot the scenario, test recovery |
| 5. Hotwash | 15–20 min | Structured debrief while memory is fresh |
| 6. After-Action Review | Async/24h | Written findings, gaps, and recommendations |

---

## Step-by-step facilitation workflow

### Phase 1 — Kick-off

Open with:
> "This is a tabletop exercise — no actual systems will be affected. All decisions are hypothetical. There are no wrong answers; the goal is to stress-test our procedures."

Establish ground rules:
- Speak from your organizational role, not general knowledge
- Focus on what YOUR team would actually do with YOUR tools and procedures
- Note any gaps where you don't have a documented procedure — that's valuable data

Ask participants to introduce themselves by **role** and **OT system responsibility** (e.g., "I'm the SCADA engineer responsible for the historian and HMI at Site 2").

### Phase 2 — Scenario briefing

Read the opening scenario aloud. Pause after each paragraph. Ask:
> "What is your initial read on this situation?"
> "What information would you need first?"
> "Who do you call?"

**Do not** confirm or deny participant assumptions yet — let uncertainty drive discussion.

### Phase 3 & 4 — Injects

Deliver injects at decision points. An inject is a new piece of information that changes the situation:

**Inject delivery format:**
> "New information: [time stamp]. [Inject text]. What does your team do?"

**Effective inject types for OT scenarios:**
- Detection confirmation ("The historian shows anomalous writes starting 3 hours ago")
- Escalation trigger ("The safety system has entered manual mode")
- Resource constraint ("Your OT vendor cannot be on-site for 48 hours")
- Regulatory clock ("NERC CIP requires notification within one hour of declaration")
- Recovery complication ("The golden image backup is from 6 weeks ago, not 72 hours")

After each inject, capture:
- What did the team decide?
- What procedure or playbook did they reference?
- What gaps or uncertainties surfaced?

For OT-specific injects, see [references/inject-library.md](references/inject-library.md).

### Phase 5 — Hotwash

Run immediately after the last inject. Use these structured questions:

**Detection & awareness:**
- "When did we first know something was wrong? What was the trigger?"
- "What visibility did we have into the OT environment?"

**Decision-making:**
- "At which point were decisions hardest? Why?"
- "What procedure or playbook governed your choices?"
- "Where did you have to improvise because no procedure existed?"

**Isolation & containment:**
- "How would you isolate the affected OT segment without triggering a safety event?"
- "Who has authority to disconnect field devices?"

**Recovery:**
- "What is the correct restart sequence for [specific process]?"
- "How do you verify integrity before reconnection?"

**Notification:**
- "Which regulatory bodies require notification, and within what timeframe?"
- "Who is your ISAC/sector contact?"

Capture all gap statements (e.g., "We don't have a documented procedure for...") — these feed directly into the AAR. Use the `ot-gap-analyzer` skill to categorize them.

### Phase 6 — After-Action Review

Use the `ot-aar-generator` skill to structure the written AAR. Key sections:
- Executive summary (2 paragraphs)
- Timeline of exercise events
- Capability gaps identified (use 12-domain taxonomy — see `ot-gap-analyzer`)
- Improvement recommendations with owners and target dates
- Compliance implications (use `ot-compliance-mapper`)

---

## Sector-specific facilitation notes

See [references/ics-sectors.md](references/ics-sectors.md) for sector-specific considerations (NERC CIP for energy, TSA directives for pipelines, NRC requirements for nuclear, AWIA for water, etc.).

---

## Using the CyberICS platform (optional)

The [CyberICS platform](https://platform.cybericsolutions.com) provides 335+ pre-built OT/ICS scenarios across 24 sectors, AI-generated dynamic injects, real-time participant session hosting, and automated AAR generation.

To use a platform scenario in this skill, retrieve the scenario via the public API:
```
GET https://platform.cybericsolutions.com/api/v1/scenarios?sector=SECTOR&lang=LANG
Authorization: Bearer YOUR_API_KEY
```

The scenario object includes: `title`, `scenario` (narrative), `injects` (per module), `questions`, `actors`, `standards`, `attack_techniques`, `compliance`.

---

## Gotchas

- **Never confirm or deny** a participant's assumption during phases 2–4. Ambiguity is intentional.
- **OT isolation ≠ IT isolation.** Disconnecting a PLC from the network may cause a safety interlock to fail. Always ask "what happens to the physical process if we disconnect X?"
- **Clock discipline matters.** Always inject a time stamp ("At 14:23..."). OT incidents unfold on shift-change boundaries and regulatory notification clocks.
- **Safety systems are out of scope for disruption.** Never suggest isolating a Safety Instrumented System (SIS) as a tabletop action without explicit engineering sign-off.
- **Not all OT networks have logging.** A common hotwash finding is that historians log process values but not authentication events. Don't assume log availability.
- **Recovery sequencing is critical.** Restarting a pump before verifying valve position causes physical damage. Capture the correct startup sequence from the site engineer, not from memory.
