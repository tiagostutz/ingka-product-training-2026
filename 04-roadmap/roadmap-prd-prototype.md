# Roadmap, PRD & Prototype

> **Module 4 · ★ Deliverable 4.** Repo file `04-roadmap/roadmap-prd-prototype.md` — part of your submission.
> Do the lab in the **Module 4 · Exercise 1 Guide** (linked from the Module 4 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It becomes the **Roadmap, PRD & Prototype** slide of your Module 6 final deck. (Your Module 4 · Exercise 2 PRD sprint lands in `prd-and-prototype.md`.)

## High-level product roadmap

**Decision: build the first Spotlight rail for a controlled mobile launch, not a full rollout.** Discovery gives us a reason to try a short list of editor-picked films; it does not tell us how many viewers will use it or whether they will stay subscribed. [Launch hypothesis and success metrics](https://github.com/tiagostutz/ingka-product-training-2026/blob/a79e69f384f363fdaca8666a58056b64acca0ce3/03-analytics/spotlight-first-launch-hypothesis-and-metrics.md).

[Interactive first-launch roadmap HTML](https://github.com/tiagostutz/ingka-product-training-2026/blob/a79e69f384f363fdaca8666a58056b64acca0ce3/04-roadmap/spotlight-roadmap.html) · [Roadmap screenshot](https://github.com/tiagostutz/ingka-product-training-2026/blob/a79e69f384f363fdaca8666a58056b64acca0ce3/04-roadmap/spotlight-roadmap.png)

| Phase | Decision |
|---|---|
| **Now** | **A1 — Spotlight Curated Rail.** Build a mobile Home rail with two playable catalogue films, short editor notes and a weekly refresh. Start with one supported market, app versions and an editorial owner. Ship assignment, events, a traffic gate and a kill switch as part of A1, not as optional follow-up work. |
| **Next** | Diagnose supply and render failures among treatment accounts first. If viewport reach is low among healthy treatment renders, test placement. If viewers see playable picks but still lack a reason to choose, test editor notes on vs off. Investigate start-to-watch drop-off only if the funnel shows it; investigate Continue Watching separately if its guardrail fails. Fix measurement or sizing before acting on an inconclusive result. Consider A3 only if viewers need a clearer signal that a title is an overlooked pick. |
| **Later** | Revisit A4–A7 when research identifies a specific gap: intent for mood entry, taste fit for a personalised queue, return visits for email, or trust for curator profiles. |
| **Cut** | A2 as written (AI-personalised explanations on hover) and A8–A10. Reopen only if new evidence ties those versions to the problem. |

### Proposed first sprint

| A1 work package | What needs to be ready |
|---|---|
| **Build the rail and publish picks** | Two distinct, playable catalogue films, each with a short editor note. A named owner can refresh the picks weekly. Spotlight appears above Trending in treatment; control has normal Home without Spotlight. Continue Watching stays in place. |
| **Measure and control the launch** | Stable assignment by account; separate render and actual exposure events; a traffic gate, live safety monitoring, and a tested kill switch. Compare the share of all assigned accounts that actively watch one film on mobile for at least five minutes within 24 hours of assignment. Count all entry points and exclude films played in the past 90 days. |

### Effort × value

Starting scores come from the original shortlist. The launch scores reflect the new scope: value is relevance to first-launch discovery; effort includes operations, dependencies and measurement. Both use a scale of 1–5, with 4–5 considered high. These are prioritisation judgments, not engineering estimates. A1 moves from **quick win** to **big bet** because creating the rail, publication process and test controls is more work than repositioning a rail. No low-effort idea delivers the core test by itself.

| Backlog card | Starting V / E | Launch V / E | Quadrant | Phase and reason |
|---|---:|---:|---|---|
| A1 · Spotlight Curated Rail | 4 / 2 | 5 / 4 | Big bet | **Now.** Create the rail, repeatable editorial supply and a safe comparison. |
| A2 · Why You'll Love This | 3 / 4 | 2 / 4 | Time sinker | **Cut as written.** Test the human note if needed; don't build AI on hover. |
| A3 · Hidden Gem Badge | 3 / 2 | 2 / 2 | Fill-in | **Next, conditional.** Wait for evidence that people need a badge before adding one. |
| A4 · Mood-Based Entry Point | 3 / 4 | 3 / 4 | Time sinker | **Later.** Catalogue tagging and a new path need stronger evidence. |
| A5 · Personalized Spotlight Queue | 4 / 4 | 3 / 4 | Time sinker | **Later.** Validate a shared list before building a personal queue. |
| A6 · Spotlight Digest Email | 4 / 2 | 2 / 3 | Fill-in | **Later.** Consent and delivery add effort; demand for email is unproven. |
| A7 · Curator Profiles | 2 / 5 | 2 / 5 | Time sinker | **Later.** Test whether a short note builds enough trust before creating profiles and following. |
| A8 · Watch Party | 2 / 5 | 1 / 5 | Time sinker | **Cut.** Social viewing does not address the first choice. |
| A9 · Advanced Filter Engine | 2 / 3 | 2 / 4 | Time sinker | **Cut.** Filters help deliberate search, not choosing from a few good starting points. |
| A10 · Offline Download | 1 / 5 | 1 / 5 | Time sinker | **Cut.** Offline viewing does not address the observed choice problem. |

### Launch gates

1. **Before building:** confirm an editorial owner, catalogue rights, current-Home event coverage and an existing experiment platform that can meet the PRD requirements. Plan against two engineers, one designer and three build weeks; validate sizing before committing. If a safe test doesn't fit, narrow the supported market or app versions, or replan rather than dropping measurement or rollback.
2. **Before enrolling:** rehearse publication, verify flags and events with no customer treatment, and agree on the minimum useful lift, guardrail tolerance, trial size and stop thresholds.
3. **Before expanding:** ramp only for operational safety; use the pre-declared qualified-discovery and Continue Watching decision at readout. Day 30 paid retention is secondary. Trial enrolment and follow-up are separate from the build estimate.

## PRD snippets

_The key elements of your simplified PRD._

The [first-launch PRD](spotlight-prd.md) defines the prototype scope and production rollout controls. The [Lab 2 responses](prd-and-prototype.md) record what the build revealed.

## Wireframes / prototype

Open the [first-launch product prototype](spotlight-launch-prototype.html) locally or see the [three-screen capture](spotlight-launch-prototype-flow.png). The [completed placement study](https://github.com/tiagostutz/ingka-product-training-2026/blob/4637dc951a04d26281da3bfe9f7a7053a281dee7/04-roadmap/roadmap-prd-prototype.md) remains available in the repository history.
