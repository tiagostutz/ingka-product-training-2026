# Hypothesis & Success Metrics

> **Module 3 · ★ Deliverable 3.** Repo file `03-analytics/hypothesis-and-metrics.md` — part of your submission.
> Do the lab in the **Module 3 · Exercise Guide** (linked from the Module 3 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It feeds the **Problem, Value & Hypothesis** slide of your Module 6 final deck.

## Pre-work: qualitative baseline

| From Modules 1 and 2 | What I knew before seeing the numbers |
|---|---|
| Role | A film lover who still subscribes to StreamLine but is drifting toward a curated rival. The persona draws on UXR-04's account of leaving and UXR-02's experience as a current subscriber. |
| Goal | Find a film worth the evening without having to dig through the catalogue. |
| Friction / moment of misery | The viewer opens StreamLine to find something new and gets more of the same, like the three action sequels UXR-02 was shown after watching one action film. UXR-04 described a larger catalogue but worse evenings. |
| Current workaround | UXR-04 watches both films a curated rival emails each week and reported cancelling StreamLine. The interview does not establish when the switch began relative to cancellation. |
| Problem Hook | The [Module 1 hook](../01-product-thinking/problem-hook.md) assumed our highest-value subscribers struggle to find what's worth watching among 15,000 titles, and that some are leaving for curated rivals. |
| Value Proposition | Give discovery-minded subscribers a short weekly list of editor-picked films and one line on why each is worth watching. Use the existing library and keep the usual viewing paths intact. |

## What the three snapshots changed

### 1. Funnel: browsing doesn't reliably become watching

In the 90-day funnel, 71% of homepage visitors browse, 48% reach a title page, 29% start playing, and 11% reach a 30+ minute session. The last step loses about 62% of people who started playing (18 of 29): the biggest **relative** step loss, not the biggest drop in percentage points. The mobile share of sessions lasting 30+ minutes fell from 19% to 11% in six months, and mobile daily active users fell 21%.

**Reconciliation:** The browse-to-play gap fits the interview stories about struggling to choose, but the leak doesn't end at Play. The snapshot doesn't tell us whether people leave because the title wasn't right, playback failed, or they simply had less time. I kept discovery as the problem to test, but wouldn't count clicks or starts alone as success. Session length is not watch time.

### 2. Cohorts: the biggest retention loss is in Month 1

Month 1 retention was 68%, 66%, and 63% in the September–November Full Library cohorts, versus 74%, 77%, and 79% in the December–February Spotlight cohorts. The simple average across cohorts rose from 65.7% to 76.7% (+11 percentage points; cohort sizes aren't shown). Month 0 to Month 1 was still the largest observed drop for every cohort: 21–26 points with Spotlight versus 32–37 without it.

**Reconciliation:** UXR-04's workaround shows why a few trusted picks might make a service worth returning to. The cohort pattern is consistent with that idea, but the interview didn't describe onboarding and the before/after comparison does not isolate Spotlight from seasonality or a changing subscriber mix. This shifts the test to helping new subscribers find value before the first-month drop, not winning back people who already cancelled.

### 3. Segmentation: Wanderers are the better first audience

Wanderers are 41% of the base, average 1.1 sessions per week and $8.40 in reported monthly LTV, and have a content mix of 61% trending and 18% curated. The snapshot reports churn 22 percentage points lower among Spotlight-exposed Wanderers than among non-exposed Wanderers, versus a 14-point gap for Casual Browsers. Power Users have the highest reported LTV ($14.20) and low churn; the snapshot gives no exposure comparison for them.

**Reconciliation:** Module 1 pointed me toward Power Users, but the interviews don't identify either participant's measured segment. Wanderers' mix doesn't tell us why they watch trending titles or prove they want curation. Their size, low engagement, and larger observed churn gap make them the better audience to test first. The churn comparison has no stated window or assignment method, so the 22-point gap is a clue, not an expected lift.

**Pivot:** Keep the problem of finding something worth watching, but shift the first test from retaining high-value film enthusiasts to helping new, low-engagement viewers discover a worthwhile film early. Spotlight already exists; test making it easier to find, not launching it from scratch.

## Finalized product hypothesis

> Based on UXR-04's use of a rival's weekly picks, the Month 1 retention drop, and the larger observed churn gap among Spotlight-exposed Wanderers, I believe that surfacing Spotlight's weekly editor picks and one-line reasons on the first mobile Home visit for new paid subscribers likely to become Wanderers will help them find a film worth watching and stay subscribed. I expect at least a 5-percentage-point increase in Day 30 paid retention versus the current Home. I will protect access to Continue Watching and make a go/no-go decision after four weeks of enrolment and 30 days of follow-up for the last enrollee.

## Success metrics

| Metric | Type | Target | Why it matters |
|---|---|---|---|
| Day 30 paid retention: share of assigned accounts still on an active paid subscription without a pending cancellation 30 days after assignment | Primary (north-star) | At least +5 percentage points vs control | Tests whether easier discovery is worth staying for. |
| 30+ minute mobile session reach: share of assigned accounts with at least one such session in the first seven days | Leading indicator | Higher than control; diagnostic only | Checks for deeper engagement without treating time in the app as watch time or proof of satisfaction. |
| Continue Watching completion: share of assigned accounts with an unfinished title at assignment that resume it from mobile Home within 10 minutes of their first post-assignment Home visit (no visit counts as no resume) | Guardrail | Rule out a decline of 1 percentage point or more vs control | The new entry point shouldn't make it harder for subscribers to resume a title. |

Randomise by account at the first mobile Home visit after the first paid charge: current Home vs the same Home with the existing Spotlight selection surfaced prominently, without moving Continue Watching. Use only signals available before assignment to identify likely Wanderers; back-test that rule and size the trial for both metrics that drive the decision before starting. The 5-point lift and 1-point tolerance are proposed thresholds, not snapshot results.

**Decision rule:** Go if the retention lift is at least 5 points, its 95% confidence interval excludes zero, and the guardrail's 95% lower confidence bound is above −1 point. Otherwise, don't roll out; distinguish a failed test from an inconclusive one.
