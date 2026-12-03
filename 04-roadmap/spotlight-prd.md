# Spotlight: first mobile launch — simplified PRD

**Author:** Tiago Stutz · **Status:** Draft · **Target:** High-fidelity, clickable mobile web prototype

## Big picture

**Vision.** Help viewers find a film worth their evening without digging through the catalogue.

**Press release (proposed).** You open StreamLine for a film tonight, but the same familiar recommendations leave you browsing instead of watching.

Spotlight gives you two films picked by an editor each week, right on mobile Home. Each comes with one line on why it might be worth your evening. Open either film and start watching, or resume the film you already started as usual.

**Why now.** Discovery interviews describe repetitive recommendations and abandoned browsing. One viewer used a rival's weekly picks and reported cancelling StreamLine. That is a reason to test fewer, better-explained choices, not a claim about churn or an optimal refresh schedule. [Discovery evidence](../02-discovery/ai-synthesis.md) · [Launch hypothesis and metrics](https://github.com/tiagostutz/ingka-product-training-2026/blob/a79e69f384f363fdaca8666a58056b64acca0ce3/03-analytics/spotlight-first-launch-hypothesis-and-metrics.md)

**Who and what ships.** Existing paid accounts that return to mobile Home in one supported market, on verified app versions. Control sees normal Home without Spotlight. Treatment sees the new rail above Trending on the supported Home layout, without moving or changing Continue Watching. Spotlight uses the existing film details and player, carrying the note from Home into details. The first experiment tests the full feature, not placement, notes or cadence separately.

**Success metrics.** In production, the primary metric is the share of all assigned accounts that watch one film on mobile for at least five active minutes within 24 hours of assignment, across all entry points. Exclude titles they played in the prior 90 days. The guardrail is the share of assigned accounts with an unfinished title that resume from mobile Home within 10 minutes of assignment. Agree the minimum worthwhile lift and acceptable resume loss before enrolment. Day 30 paid retention is secondary. The prototype measures usability, not these production outcomes.

## Details

**Core scenario.** A returning viewer opens mobile Home without a film in mind, reads a short editor note, and starts the pick. Control shows what that same viewer would see without Spotlight.

### Three user stories

| Story | Acceptance criteria |
|---|---|
| As a viewer who doesn't know what to watch, I want a few films to choose from so I can stop browsing. | With Spotlight enabled and a valid selection, Home shows two playable picks with a reason each. Control has no Spotlight rail or placeholder. Other Home rows retain their order. |
| As an undecided viewer, I want to know why a film was picked so I can decide if it's worth starting. | Opening a pick shows its title and the same editorial note. Play opens a simulated confirmation for that film. If the title is no longer available, show an explanation and let the viewer return to Home, where that pick is omitted. |
| As a returning viewer, I want to resume my unfinished film so I can pick up where I left off. | In control, treatment and fallback Home, Continue Watching stays in place. Resume opens the simulated confirmation with the saved position without going through Spotlight. |

### Three screens

| Screen | Prototype UI elements |
|---|---|
| **1. Mobile Home (entry)** | Masthead, Continue Watching card with Resume, and Trending. The treatment adds Spotlight above Trending, with artwork, titles and notes. |
| **2. Film details (feature core)** | Back to Home, title, artwork, synopsis, runtime, the same editor note and Play. Show the unavailable message here if needed. |
| **3. Playback confirmation (success)** | The exact title selected, simulated start or resume, saved position only for Resume, and Back to Home. No video plays. |

### Must-have functional rules

| ID | Observable rule |
|---|---|
| M1 | Control shows normal Home without Spotlight or a placeholder. Treatment inserts Spotlight above Trending without moving Continue Watching or reordering existing rows. |
| M2 | A valid sample selection shows exactly two distinct film cards with a short note each. Each card opens its own details with the same title and note. |
| M3 | Play on an available title opens the confirmation for that exact film. Resume opens it for the unfinished title at its saved position in both arms. |
| M4 | If one pick is unavailable before Home renders, show only the remaining playable pick. If none are available or the selection is missing or expired, omit Spotlight and leave normal Home intact. |
| M5 | If availability changes at Play, stay on details and show an unavailable message, never success. Back returns to Home without that pick; a playable alternative remains accessible. |
| M6 | Back preserves the chosen comparison arm. Keyboard-only viewers can reach the same controls and complete both play and resume; returning to Home restores focus to the originating control when it is still available, or to the remaining choices when it isn't. |
| M7 | Assessor controls outside the three-screen flow switch between control and treatment and select normal picks, one unavailable pick at render, a missing selection, or a failure at Play. Changing the arm or scenario resets to Home and clears the previous result. Switching between Mobile and Desktop keeps the current screen, arm and scenario. |

### Smart behaviours

| If | Then |
|---|---|
| An editor selection is missing, expired or has no playable films | Show normal Home with no empty Spotlight rail or substitute picks. |
| A film becomes unavailable at Play | Explain what happened on details. On return to Home, remove that film and leave the remaining pick and normal Home options available. |
| A viewer presses Resume | Use the saved time and confirm the unfinished title without routing through Spotlight. |

**Prototype constraints.** Use hard-coded fictional films, notes, availability and viewing history, with local `useState` only. No external API, login, telemetry, database, persistence or real playback. Comparison and error controls are demo fixtures, not a real experimentation console.

## Logistics

**MoSCoW / Features out.** **Must:** M1–M7 for the demo. Production requirements below are mandatory for a live trial, not demo work. **Should:** Name a backup editor for production. **Could:** Add card-level scroll diagnostics if current tooling supports them. **Won't:** AI explanations, badges, email, personalisation, filters, new content acquisition, TV and watchlist changes, or a new experimentation platform. Assess known playback and cross-device issues separately.

**Edge cases and safety.** Test an empty selection and an initially available film that fails at Play while another remains playable. Use only fixture titles and editor notes. Never invent a replacement, display a simulated success for a blocked film or label mock activity as real playback or retention.

**Decision 1 — Prove the launch package first.** Do not move accounts between arms as early results arrive. Investigate low viewport exposure, note comprehension, or the number of picks in separate follow-up experiments if the first test identifies a problem. Keep the two-pick weekly schedule consistent during the first trial, apart from availability failures.

**Decision 2 — Build a safe off switch, not a new platform.** Prefer existing flagging, publishing and event tools. Product owns the experiment decision, Editorial owns publication and rights checks, Engineering/On-call owns flag operation and rollback, and Analytics owns baselines, event reconciliation and the readout. Two engineers, one designer and three build weeks are a planning constraint, not a commitment. If verification or sizing fails, limit supported surface or replan; don't ship an unmeasurable rail.

### Proposed prototype evaluation targets

These are not participant results. Use five representative mobile viewers once a first-launch prototype exists.

| Task | Proposed success criterion |
|---|---|
| Find and start a Spotlight film | At least 4 of 5 reach the correct simulated player unaided in 30 seconds. |
| Explain why a title was picked | At least 4 of 5 can give one reason from the note without prompting. |
| Resume an unfinished film | At least 4 of 5 resume it unaided within 10 seconds on both versions of Home. Counterbalance the order. |

The completed placement prototype remains unchanged and is not a demo of this first launch.

### Production launch requirements (not prototype scope)

| Area | Gate before live traffic |
|---|---|
| Assignment and ramp | Enrol on the first eligible mobile Home request before render. Split enrolled traffic 50/50 by account, keep the same arm across visits and supported devices, and keep unenrolled viewers on normal Home. Start small and rehearse assignment and rollback first. |
| Editorial supply | Assign an editorial owner and approve packs for the minimum trial period. Publish two distinct film IDs and notes per version, with market and effective dates. Check rights and playability at publication, render and Play. Use existing tools or manual configuration; pause new enrolment if a weekly checkpoint is missed. |
| Availability and recovery | Show only playable picks; omit the rail if no picks are playable or the selection is invalid or expired. If a pick fails at Play, explain it on details, then return to Home without that pick and keep remaining picks and normal Home options available. |
| Measurement | Separate assignment, render or omission, viewport exposure, pick open and play attempt. Include experiment, variant, selection version and film IDs where applicable. Use the same authoritative playback and subscription feeds in both arms and include assigned accounts even when Spotlight never renders. |
| Rollback and live monitoring | Authorised operators can pause enrolment and kill Spotlight without a deploy or resetting assignments. Remove the rail and entry points from already-open and resumed Home within the agreed rollback time. When the client can't confirm flag state, cached treatment must expire within that same limit, including on an already-open offline screen. Log the operator, change, reason and time. Monitor latency, playback errors, render and omission rates, data freshness and assignment balance. Rehearse on supported clients and agree alert thresholds and dashboard freshness before enrolling viewers. |

Decide on expansion only at the scheduled readout. Safety, data integrity or editorial supply may interrupt enrolment; early efficacy results cannot. Follow the [launch metrics and eligibility rules](https://github.com/tiagostutz/ingka-product-training-2026/blob/a79e69f384f363fdaca8666a58056b64acca0ce3/03-analytics/spotlight-first-launch-hypothesis-and-metrics.md).
