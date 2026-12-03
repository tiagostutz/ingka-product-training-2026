# GTM Launch Plan, StreamLine (B2C)

| Field | Value |
|---|---|
| Feature | Spotlight: two editor-picked films a week on mobile Home, each with one line on why |
| Goal | Engagement |
| Launch tier | M, Targeted |
| Status | Plan complete; owner names still to confirm before it is locked and the trial starts |

**Sources:** [Spotlight PRD](../04-roadmap/spotlight-prd.md) · [Problem hook](../01-product-thinking/problem-hook.md) · [Hypothesis and metrics](../03-analytics/hypothesis-and-metrics.md) · [Journey map](../02-discovery/journey-map.md)

## Pre-work

| Input | Answer |
|---|---|
| The feature being launched | Spotlight on mobile Home: two weekly editor picks above Trending, each with a one-line note, opening the existing film details and player. Continue Watching does not move. |
| What the M5 experiment told us | Nothing yet. The [experimentation plan](../05-experimentation/experimentation-plan.md) is not run. The evidence behind the launch is qualitative (UXR-04 used a rival's weekly picks and cancelled) and observational (Month 1 retention in Spotlight cohorts, the churn gap among exposed Wanderers). Neither isolates Spotlight. This launch **is** the experiment. |
| Persona | A film lover who still subscribes but feels StreamLine has become a warehouse: they open Home for something new and get more of the same. M3 shifted the first audience towards low-engagement viewers (Wanderers, 41% of the base), who need a reason to start a film more than film lovers do. |

## Goal & Audience

- **Goal: Engagement.** Spotlight lives inside the product and targets people who already pay and already open mobile Home. They don't need to hear that StreamLine exists; they need to start a film worth their evening instead of browsing. Awareness would be the wrong goal (no new market, no repositioning yet), and conversion doesn't apply (they are already paying). The behaviour we want is a new play, which is exactly what the PRD's primary metric measures.
- **Why now:** the 90-day funnel loses most people between browsing and a real watch (71% browse, 29% start, 11% reach 30+ minutes), and mobile 30+ minute sessions fell from 19% to 11% in six months. Spotlight uses the library we own, so the test needs no content spend.
- **Target audience:** existing paid accounts that return to mobile Home in **one supported market**, on verified app versions, split 50/50 by account. The audience is internal to the user base and defined by the experiment, not by a campaign. In the readout, look first at likely Wanderers, if a pre-assignment rule can be back-tested; treat that cut as a clue, not the decision.
- **Not the audience (yet):** cancelled or lapsed viewers, TV and web users, other markets. Spotlight can't reach people who don't open the app, and winning them back is out of scope for the first launch.

## Launch Tier

- **M, Targeted.** Honest sizing:
  - **Reach:** one market, mobile only, half the eligible accounts. Meaningful, but far from everyone.
  - **Revenue impact:** unproven. The +5 point Day 30 retention target is a proposed threshold, not a result.
  - **Risk of silence:** low for viewers (the rail explains itself on Home), high internally. If Support, Editorial and On-call aren't briefed, a missed weekly pick, an unavailable film or a rollback turns into confused tickets and a broken experiment.
- **Launch or release?** A **release to viewers, a launch for the team.** Viewers get no announcement; the rail is the message. Internally it needs full launch discipline: owners, an editorial calendar, a rehearsed off switch and a scheduled readout.
- **Why not L or XL now:** earned or paid reach would also hit the control half, who can't see Spotlight. That contaminates the comparison and creates "where is it?" complaints. Multi-channel GTM is the Phase 3 plan **if** the readout is a go.

## Channels

1. **Owned: the Spotlight rail on mobile Home (treatment arm, Phase 2).** The audience already opens Home; the rail, artwork and editor notes are the whole pitch. No banner, push or email is added, so the test measures the feature package the PRD describes and nothing else.
2. **Owned: Help Centre article and Support macros (Phase 2, reactive only).** One short "What is Spotlight?" article and replies for "where did the pick go?" and "why don't I see it?". Not promoted, not linked from Home, so control viewers aren't pulled in. It reaches viewers at the moment they ask.
3. **Earned: editor-led "This week's two films" on StreamLine social and press (Phase 3, only after a go).** The editor's voice and the weekly ritual are the story; curated rivals win on exactly that. Starts only once every account in the market sees Spotlight, so no control group is exposed.

**Paid: none in this plan.** Paid reach mostly finds people who aren't subscribers or don't open the app, and before the readout it would contaminate the test. Reconsider paid only if Phase 3 shows that Spotlight lifts retention and the business wants to use it for acquisition positioning.

## Enablement & Assets

- **Launch brief (one page) for Support, Editorial and On-call:** what Spotlight is, who sees it and who doesn't (control is intentional), what happens when a pick is unavailable or the rail is omitted, and who to call.
- **Support macros + Help Centre article:** "Why don't I see Spotlight?" (eligibility and test, without promising it), "A pick disappeared" (availability), "How do I resume?" (Continue Watching is unchanged).
- **Editorial calendar and pick-pack template:** two distinct film IDs, notes, market and effective dates per week, with rights and playability checks, covering the full trial plus the 30-day follow-up. Named backup editor.
- **Note style guide:** one line, why it's worth the evening, no spoilers, no claims we can't support. Matches the PRD's ban on invented replacements.
- **Rollback runbook:** pause enrolment, kill switch, expected rollback time, who may act, what to log.
- **Readout template and live dashboard:** primary metric, guardrail, secondary, funnel (render, exposure, open, play attempt) and supply health.
- **Phase 3 only:** editor social card template and a short screen recording of the Home-to-play flow for press and social.

## Ownership, Budget & Timeline

- **Ownership** (one person per activity; names marked _TBC_ still need confirming before the plan is locked):

  | Activity | Owner |
  |---|---|
  | Launch plan, go/no-go, readout decision | Tiago Stutz (PM) |
  | Weekly pick packs, rights checks, note quality | Editorial lead, _TBC_ (backup editor _TBC_) |
  | Feature flag, ramp, rollback, live monitoring | Engineering on-call lead, _TBC_ |
  | Baselines, event reconciliation, dashboard, readout | Analytics lead, _TBC_ |
  | Rail design, Phase 3 social assets | Product designer, _TBC_ |
  | Launch brief, macros, Help Centre article | Support lead, _TBC_ |
  | Phase 3 earned plan | Communications lead, _TBC_ |

- **Budget:** no media spend. The cost is people: two engineers, one designer and three build weeks (a planning constraint in the PRD, not a commitment), plus weekly editor time for the whole trial.
- **Resource gaps:**
  - No backup editor yet; a missed week pauses new enrolment.
  - No agreed baseline for the primary metric or Day 30 retention in this market and segment; Analytics must set them before enrolment.
  - Viewport exposure and card-level scroll diagnostics may not be supported by current tooling.
  - The Wanderer rule needs a back-test before it can be used in the readout.
- **Timeline:**
  - **Phase 1, beta (weeks 1 to 2 after build):** internal dogfood on supported devices; rehearse assignment, kill switch and rollback; agree minimum worthwhile lift and acceptable resume loss; brief Support; first four pick packs approved; small ramp in the market to check events and balance.
  - **Phase 2, launch moment (weeks 3 to 6):** ramp to the full 50/50 split and keep it stable for four weeks of enrolment. Weekly checks on supply, safety and data quality only. No decisions on early efficacy results.
  - **Phase 3, post-launch (weeks 7 to 10, then the decision):** 30 days of follow-up for the last enrollee, then the scheduled readout and decision. If go: roll out to every account in the market, start the earned channel, then plan the next market. If not: switch off cleanly and run the follow-up test the readout points to.

## Success Metrics

- **Metrics** (matched to the engagement goal):
  1. **Primary:** share of assigned accounts that watch one film on mobile for at least five active minutes within 24 hours of assignment, across all entry points, excluding titles played in the prior 90 days. Measures whether Spotlight turns a Home visit into a new watch.
  2. **Guardrail:** share of assigned accounts with an unfinished title that resume from mobile Home within 10 minutes of assignment. Proposed tolerance: rule out a decline of 1 point or more.
  3. **Secondary:** Day 30 paid retention. Proposed target: +5 points versus control. Tells us if the new watches are worth staying for.
- **Bad signal to watch for:**
  - Rail rendered but rarely in view → placement problem, not a taste problem.
  - Viewed but few pick opens → the notes or artwork don't persuade (fix the message, not the channel).
  - Many opens but few five-minute watches → wrong picks or playback issues.
  - More new watches but fewer resumes → the rail costs viewers their path back; the guardrail fails.
  - Frequent rail omissions or unavailable picks → editorial supply problem; pause enrolment.
- **Likely post-launch decision: iterate.**
  - **Double down** if the primary metric beats the agreed minimum lift, the guardrail holds and Day 30 retention moves the right way: roll out in the market, start Phase 3 earned, plan market two.
  - **Iterate** (most likely) if the primary lift is positive but exposure or note comprehension is low: run the separate follow-up on placement, notes or the number of picks, as Decision 1 in the PRD says.
  - **Pivot** if exposure and opens are healthy but there's no lift in new watches: the problem may be the picks or editorial curation itself, not visibility.
  - **Deprioritize** if the guardrail fails, or editorial supply can't be sustained at two picks a week.

| KPI | Baseline | Target | Measurement window |
|---|---|---|---|
| New-title watch: ≥5 active minutes on mobile within 24h (primary) | Control arm; pre-period value set by Analytics before enrolment | Agreed minimum worthwhile lift vs control, set before enrolment | 24h after assignment, 4 weeks of enrolment |
| Resume from mobile Home within 10 min (guardrail) | Control arm | No decline of 1 point or more vs control (lower 95% bound above −1) | 10 min after assignment, 4 weeks of enrolment |
| Day 30 paid retention (secondary) | Control arm (Full Library cohorts averaged 65.7% Month 1 retention; not the same metric) | +5 points vs control | 30 days after assignment, last enrollee included |
| Spotlight render rate (supply health) | n/a, new | Rail renders for treatment accounts on almost every eligible visit; omissions investigated weekly | Weekly during enrolment |

> **Why this plan is close to launch-ready:** the goal follows from where the feature lives (inside the app, for people who already pay), the tier is sized to a one-market test, the channels reach the audience where it already is without exposing the control group, every activity has one accountable role (names still to confirm, which is the last gate before locking the plan), the cost is surfaced as people and time, and the metrics match the engagement goal with a bad signal the PM can act on.
