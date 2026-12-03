# Spotlight: first mobile launch — simplified PRD

**Author:** Tiago Stutz · **Status:** Proposed for a controlled launch

## Big picture

**Vision.** Help viewers find a film worth their evening without digging through the catalogue.

**Press release (proposed).** StreamLine is testing Spotlight, a small collection of films hand-picked by an editor. Each week, eligible mobile viewers in the test will find two films from the existing catalogue on Home, each with a short reason to watch. Viewers can open a film and play it using the usual player.

**Why now.** Discovery interviews describe repetitive recommendations and abandoned browsing. One viewer used a rival's weekly picks and reported cancelling StreamLine. That is a reason to test fewer, better-explained choices, not a claim about churn or an optimal refresh schedule. [Discovery evidence](../02-discovery/ai-synthesis.md) · [Launch hypothesis and metrics](../03-analytics/spotlight-first-launch-hypothesis-and-metrics.md)

**Who and what ships.** Existing paid accounts that return to mobile Home in one supported market, on verified app versions. Control sees normal Home without Spotlight. Treatment sees the new rail above Trending on the supported Home layout, without moving or changing Continue Watching. The first experiment tests the full feature, not placement, notes or cadence separately.

## Details

### Three user stories

| Story | Acceptance criteria |
|---|---|
| As a viewer who doesn't know what to watch, I want a few films to choose from. | Given an enrolled treatment account and a valid selection, Home shows up to two playable picks with a short reason each. Control has no Spotlight rail or placeholder. Other Home rows retain their order. |
| As an undecided viewer, I want to know why a film was picked and start it easily. | Opening a pick shows the chosen title and same editorial note. Play opens the existing player for that title. If the title is no longer available, the app explains why it can't play and Back returns to Home with the unavailable pick omitted. |
| As a returning viewer, I want to resume my unfinished film as usual. | In control, treatment and fail-safe Home, Continue Watching displays the usual card in its usual place and Resume uses the existing playback position, without going through Spotlight. |

### Three screens

| Screen | Product behaviour |
|---|---|
| **1. Mobile Home** | Control uses normal Home. Treatment adds Spotlight above Trending where supported. No empty rail or change to Continue Watching. |
| **2. Film details** | Existing title information, the editor note carried from the selected card, and the usual Play action or an explanation if unavailable. Back returns to Home. |
| **3. Playback** | The existing player opens the exact film selected. Continue Watching still opens the existing player at the saved position. A future prototype would simulate this screen, not stream video. |

### Must-have functional rules

| ID | Observable rule |
|---|---|
| M1 | Eligible accounts are assigned before the first enrolled mobile Home render, 50/50 across arms within the trial traffic. The same account keeps its arm across visits and supported devices. Unenrolled accounts and control stay on normal Home. |
| M2 | An editor publishes a versioned selection with two distinct catalogue film IDs, short notes, the supported market and an effective window. Check rights and playability before publication and at render. Refresh weekly with existing publishing tools or a small manual configuration; no new editor application. |
| M3 | Treatment inserts the accessible rail above Trending without changing Continue Watching or the order of existing rows. The title and note match from card to detail, and Play targets the correct title. |
| M4 | If one pick loses eligibility or rights, show the remaining playable pick. If none are available or the selection is invalid or expired, omit the rail. Never prolong an expired selection automatically. |
| M5 | Recheck availability at Play. If it changed after render, stay on details, show an unavailable message and let the viewer return to Home to choose a remaining pick or any usual Home option. |
| M6 | Record assignment, render or omission, viewport exposure, pick open and play attempt separately. Where applicable, attach experiment ID, variant, selection version and title ID. Both arms use the same authoritative playback and subscription feeds for outcomes; an exposure event is not required for inclusion. |
| M7 | Authorised operators can limit or pause new enrolment, and can disable Spotlight without a deploy. The kill switch overrides cached treatment and freezes enrolment without resetting assignment. Hide the rail and disable its entry points on already-open and resumed Home within the rollback target, even without navigation or connectivity; expire unverified flag state in time to meet that target. Log operator, change, reason and time. |
| M8 | The on-call team has a live or near-real-time dashboard for Home latency, playback errors, event freshness, unexpected render/omission rates and assignment balance. Rehearse flag propagation on supported clients, including foreground, resumed and offline Home. Agree alert thresholds, dashboard freshness and rollback time before enrolling customers. |

## Logistics

**MoSCoW.** **Must:** M1–M8, a named editorial owner and approved packs for the minimum test period. Use weekly publication checkpoints through the enrolment cap; pause new enrolment if the next pack isn't approved by its checkpoint and apply the interruption rules. **Should:** Have a backup editor and a repeatable checklist for rights, notes and weekly handover. **Could:** Add card-level scroll diagnostics if current tooling supports them. **Won't:** AI explanations, badges, email, personalisation, new filters, new content acquisition, TV and watchlist changes, or a new experimentation platform. Assess known playback and cross-device issues separately; the launch only promises a supported mobile flow.

**Decision 1 — Prove the launch package first.** Do not move accounts between arms as early results arrive. Investigate low viewport exposure, note comprehension, or the number of picks in separate follow-up experiments if the first test identifies a problem. Keep the two-pick weekly schedule consistent during the first trial, apart from availability failures.

**Decision 2 — Build a safe off switch, not a new platform.** Prefer existing flagging, publishing and event tools. Product owns the experiment decision, Editorial owns publication and rights checks, Engineering/On-call owns flag operation and rollback, and Analytics owns baselines, event reconciliation and the readout. Two engineers, one designer and three build weeks are a planning constraint, not a commitment. If verification or sizing fails, limit supported surface or replan; don't ship an unmeasurable rail.

**Production success.** Compare qualified discovery across all assigned accounts, protect the Continue Watching resume rate, and read Day 30 paid retention separately after it matures. Safety, data integrity or editorial supply may interrupt enrolment; early efficacy results cannot. Require an internal measurement and rollback rehearsal, a small initial ramp and a scheduled decision using the [launch metrics and eligibility rules](../03-analytics/spotlight-first-launch-hypothesis-and-metrics.md).

### Proposed prototype evaluation targets

These are not participant results. Use five representative mobile viewers once a first-launch prototype exists.

| Task | Proposed success criterion |
|---|---|
| Find and start a Spotlight film | At least 4 of 5 reach the correct simulated player unaided in 30 seconds. |
| Explain why a title was picked | At least 4 of 5 can give one reason from the note without prompting. |
| Resume an unfinished film | At least 4 of 5 resume it unaided within 10 seconds on both versions of Home. Counterbalance the order. |

The completed placement prototype remains unchanged and is not a demo of this first launch.
