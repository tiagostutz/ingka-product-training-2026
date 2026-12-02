# Spotlight on first mobile Home — simplified PRD

**Author:** Tiago Stutz · **Status:** Lab 2 draft for evaluation · **Target:** high-fidelity, clickable mobile web prototype

## Big picture

**Vision.** Help new viewers find a film worth their evening without turning Home into another choice they have to make.

**Press release (proposed).** New StreamLine subscribers in the Spotlight test will find a short list of films picked by editors on their first mobile Home visit. Each film comes with one line on why it might be worth their evening.

The test uses the same weekly selection and titles already on StreamLine. Continue Watching stays in its usual place. We are testing whether more visible picks help people stay subscribed, not claiming they already do.

**Why this first.** UXR-04 uses a rival's short editorial selection and reported cancelling StreamLine. Month 1 has the largest observed retention drop; Wanderers represent 41% of subscribers and had the widest observed churn gap by Spotlight exposure. The interviews don't establish segment membership, and the 22-point gap is observational. [Discovery evidence](../02-discovery/ai-synthesis.md) · [Quantitative evidence](../03-analytics/hypothesis-and-metrics.md)

**Production success.** Compare against current mobile Home: **at least +5 percentage points in Day 30 paid retention** with the 95% confidence interval above zero. The **Continue Watching resume rate** guardrail must rule out a decline of 1 point or more. First-week mobile sessions of 30+ minutes are diagnostic, not watch time or a rollout criterion.

## Details

### Three user stories

| Story | Acceptance criteria |
|---|---|
| As a new viewer, I want a short place to start so I don't have to browse the whole catalogue. | Given the treatment and a valid weekly selection, Home shows Spotlight immediately after Continue Watching and before Trending; the control has those same sections with Trending before Spotlight. A pick is openable from its title or artwork. |
| As an undecided viewer, I want to know why a film was picked so I can tell if it's worth starting. | Given a pick opened from Home, its detail screen shows the same title and editor's note as the card. Play confirms the exact selected film if available. Back returns to the same Home variant. |
| As a returning viewer with an unfinished film, I want to resume it so I don't have to find it again. | In control, treatment and missing-selection previews, Continue Watching stays in the same position, uses the same action, and opens the confirmation for the unfinished film with its saved position. |

### Three screens

| Screen | UI elements |
|---|---|
| **1. Home (entry)** | StreamLine masthead; fixed Continue Watching row with remaining time and Resume; Spotlight with two mock picks and editor notes; a static Trending shelf to make the placement difference visible. |
| **2. Film details (feature core)** | Back to Home, artwork, title, genre and runtime, synopsis, the same editorial note, Play; an inline unavailable message if the film cannot play. |
| **3. Playback confirmation (success)** | The exact title selected, confirmation of a simulated start or resume, saved position only for Resume, and Back to Home. No video plays. |

### Must-have functional rules

| ID | Priority | Observable rule |
|---|---|---|
| M1 | Must | Keep Continue Watching first in both variants, with identical card, action and layout. Move only Spotlight relative to Trending. |
| M2 | Must | Use the same two sample picks, artwork, order and editorial notes in both variants. Each title opens its own details. |
| M3 | Must | Preserve the selected title and note from Home to details. A successful Play opens confirmation for that exact title. |
| M4 | Must | Resume opens the same confirmation screen for the unfinished film with its saved timestamp. Neither route starts real playback. |
| M5 | Must | If the editorial selection is empty or unavailable, omit Spotlight and leave Continue Watching and Trending unchanged. Never insert an empty or fabricated recommendation. |
| M6 | Must | If the selected film is unavailable at Play, stay on details and show an inline message, never success. Back returns to the same Home, where another available pick can still play. |
| M7 | Must | Back or Done returns to the selected Home variant. A preview reset clears title and outcome; keyboard-only users can complete both paths. |

### Smart behaviours

| If | Then |
|---|---|
| The weekly selection is missing | Show regular Home without a Spotlight placeholder. |
| The viewer presses Play on an unavailable pick | Stay on details, show the error, and focus **Choose another film**. |
| The viewer chooses Resume | Go straight to confirmation with the saved position. |

**Technical constraints:** Local `useState` only; no external APIs, login, telemetry or persistence.

## Logistics

**Should, after V1:** Use a second editorial week to test different title lengths. One week is enough to check the placement first.

**Won't, this sprint:** AI explanations, badges, email, personalisation, new filters, new content acquisition and TV/watchlist fixes. They change the intervention or don't help check this flow.

**Edge cases and truth guard:** Missing picks and blocked playback use the recovery rules above. Fixed fictional fixtures supply all descriptions, availability and viewing history. Never invent a substitute pick or report successful playback when the selected film is unavailable.

**Decision 1 — Protect the placement test.** Keep the cards and editorial copy identical. Show Spotlight immediately after Continue Watching in the treatment; use the existing lower slot as the control concept, behind Trending. The exact current production order is unknown; the prototype represents it, it does not document it. Verify the real baseline and the available slot with engineering before implementation; if there is no isolated change that preserves Continue Watching, don't start the experiment.

**Decision 2 — Keep simulation separate from eligibility.** The preview operator can switch fixtures; a real account cannot choose its arm. Before launch, back-test a pre-assignment Wanderer rule, randomise by account at the first mobile Home visit after the first paid charge, and size for retention and the guardrail. Build planning assumes two engineers, one designer and three weeks. Readout planning assumes four weeks of enrolment and 30 days of follow-up after the last assignment, subject to volume.

### Prototype evaluation targets

These are proposed usability criteria, not results from participant testing. Use five representative viewers and start each timing from Home after the task is given.

| Task | Proposed success criterion |
|---|---|
| Find and start a Spotlight pick in the treatment | At least 4 of 5 reach the correct simulated confirmation unaided in 30 seconds. |
| Understand why the title was picked | At least 4 of 5 can explain one reason from the editorial note without prompting. |
| Resume an unfinished film | At least 4 of 5 can do it unaided in 10 seconds in each variant, without entering Spotlight. Use counterbalanced order to limit practice effects. |

Measure production retention only in the instrumented experiment. Use the prototype to find placement, comprehension and recovery problems.
