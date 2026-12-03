# Roadmap, PRD & Prototype

> **Module 4 · ★ Deliverable 4.** Repo file `04-roadmap/roadmap-prd-prototype.md` — part of your submission.
> Do the lab in the **Module 4 · Exercise 1 Guide** (linked from the Module 4 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It becomes the **Roadmap, PRD & Prototype** slide of your Module 6 final deck. (Your Module 4 · Exercise 2 PRD sprint lands in `prd-and-prototype.md`.)

## High-level product roadmap

**Decision: build the first Spotlight rail for a controlled mobile launch, not a full rollout.** Discovery gives us a reason to try a short list of editor-picked films; it does not tell us how many viewers will use it or whether they will stay subscribed. [Launch hypothesis and success metrics](../03-analytics/spotlight-first-launch-hypothesis-and-metrics.md).

| Phase | Decision |
|---|---|
| **Now** | **A1 — Spotlight Curated Rail.** Build a mobile Home rail with two playable catalogue films, short editor notes and a weekly refresh. Start with one supported market, app versions and an editorial owner. Ship assignment, events, a traffic gate and a kill switch as part of A1, not as optional follow-up work. |
| **Next** | Diagnose supply and render failures among treatment accounts first. If viewport reach is low among healthy treatment renders, test placement. If viewers see playable picks but still lack a reason to choose, test editor notes on vs off. Investigate start-to-watch drop-off only if the funnel shows it; investigate Continue Watching separately if its guardrail fails. Fix measurement or sizing before acting on an inconclusive result. Consider A3 only if viewers need a clearer signal that a title is an overlooked pick. |
| **Later** | Revisit A4–A7 when research identifies a specific gap: intent for mood entry, taste fit for a personalised queue, return visits for email, or trust for curator profiles. |
| **Cut** | No A8–A10 in this launch plan. Reopen only if new evidence ties those ideas to the problem. |

### Effort × value

Scores range from 1 (low) to 5 (high). Value is relevance to first-launch discovery; effort includes operations, dependencies and measurement. These are prioritisation judgments, not engineering estimates. No low-effort idea delivers the core test by itself.

| Backlog card | Value / effort | Decision and reason |
|---|---:|---|
| A1 · Spotlight Curated Rail | 5 / 4 | **Now, big bet.** Directly tests the problem. The rail, repeatable editorial supply and safe comparison all need to be created. |
| A2 · Why You'll Love This | 2 / 4 | **Cut as written.** Personalised AI on hover adds cost and a desktop interaction. A short human note is already part of A1; a note-off test is cheaper and answers whether it helps. |
| A3 · Hidden Gem Badge | 2 / 2 | **Next, conditional.** A small test later, not a reason to delay the rail or claim that a film is undiscovered. |
| A4 · Mood-Based Entry Point | 3 / 4 | **Later.** Could help viewers with a specific mood; requires tagging and introduces another path. |
| A5 · Personalized Spotlight Queue | 3 / 4 | **Later.** First learn whether one editorial list helps and where taste mismatches matter. |
| A6 · Spotlight Digest Email | 2 / 3 | **Later.** One interview supports curation, not email as the best StreamLine channel. Consent and delivery add work. |
| A7 · Curator Profiles | 2 / 5 | **Later.** Test whether a short note builds enough trust before creating profiles and following. |
| A8 · Watch Party | 1 / 5 | **Cut.** Social viewing does not address the first choice. |
| A9 · Advanced Filter Engine | 2 / 4 | **Cut.** Helps users narrow a catalogue, but adds choices rather than offering a few good starting points. |
| A10 · Offline Download | 1 / 5 | **Cut.** Offline viewing is not the observed discovery problem. |

### Launch gates

1. **Before building:** confirm an editorial owner, catalogue rights, current-Home event coverage and an existing experiment platform that can meet the PRD requirements. Plan against two engineers, one designer and three build weeks; validate sizing before committing. If a safe test doesn't fit, narrow the supported market or app versions, or replan rather than dropping measurement or rollback.
2. **Before enrolling:** rehearse publication, verify flags and events with no customer treatment, and agree on the minimum useful lift, guardrail tolerance, trial size and stop thresholds.
3. **Before expanding:** ramp only for operational safety; use the pre-declared qualified-discovery and Continue Watching decision at readout. Day 30 paid retention is secondary. Trial enrolment and follow-up are separate from the build estimate.

## PRD snippets

_The key elements of your simplified PRD._

The [first-launch PRD](spotlight-prd.md) defines the product and rollout controls. [Lab 2 responses](prd-and-prototype.md) record the scope and prototype status.

## Wireframes / prototype

A first-launch prototype has not been built. The [interactive roadmap](spotlight-roadmap.html) and its [screenshot](spotlight-roadmap.png) show the completed **placement study**, not this launch plan.
