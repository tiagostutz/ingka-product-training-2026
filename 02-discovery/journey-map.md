# Journey Map: a film lover drifting toward a curated rival

Persona: a film lover, still subscribed, who feels StreamLine has turned into a warehouse. The journey follows UXR-04's story, which ends in cancelling, with UXR-02's experience as a film buff who is still subscribed. Scores are his mood at each step (5 = good, 1 = bad).

## Current state: the workaround

```mermaid
journey
  title Looking for a film worth the evening
  section In StreamLine
    Opens the app looking for a good film: 3: Viewer
    Gets rows that repeat what he has seen: 2: Viewer
    Evening after evening, nothing feels worth it: 1: Viewer
  section Workaround
    Relies on a rival's two weekly picks: 4: Viewer
    Cancels StreamLine: 3: Viewer
```

| Step | What he does | What he thinks | Evidence |
|---|---|---|---|
| 1. Open | Opens StreamLine looking for a good film | "There must be something good in here." | UXR-04 |
| 2. Browse | Gets three action sequels after watching one | "I'm not a genre, I'm a person." | UXR-02, BUG-1091 |
| 3. Drift | Evening after evening, nothing feels worth it | "Volume went up, quality of my evenings went down." | UXR-04 |
| 4. Workaround | Relies on a competitor's weekly email with two hand-picked films | "I watch both." | UXR-04 |
| 5. Leave | Cancels StreamLine | "It became a warehouse." | UXR-04 |

The low point is step 3: he still pays, but the service no longer helps him choose. The rival wins with only two films a week, because each one comes with a point of view.

**Context from other participants** (the same problem, before anyone leaves): a heavy viewer scrolls for twenty minutes and puts on a DVD (UXR-01); others trust friends over the algorithm (UXR-10) or want someone to "just tell me what's good tonight" (UXR-12).

## Future state with Spotlight

Same persona, same goal: be handed a few films he can trust are worth his evening.

```mermaid
journey
  title Looking for a film worth the evening, with Spotlight
  section 1. Spot
    Sees this week's Spotlight on Home: 4: Viewer
  section 2. Choose
    Reads the editor's reasons and picks one: 4: Viewer
  section 3. Watch
    Watches the film inside StreamLine: 5: Viewer
  section 4. Stay
    Comes back next week instead of leaving: 4: Viewer
```

1. **Spot**
   - **User Action:** Opens StreamLine and sees this week's editor picks on Home → no digging needed.
   - **Internal State:** Curious → "someone with taste picked these."
   - **Pain Point Addressed:** A warehouse with no voice → a short set with a point of view.
2. **Choose**
   - **User Action:** Reads the editor's one-line reason for each film → knows why it's worth tonight.
   - **Internal State:** Understood → a person's reason, not three sequels after one film.
   - **Pain Point Addressed:** "I'm not a genre" → picks that surprise instead of repeat.
3. **Watch**
   - **User Action:** Presses play on a pick → a good evening, inside StreamLine.
   - **Internal State:** Satisfied → the quality of his evenings goes back up.
   - **Pain Point Addressed:** Needing a rival's email to choose → the same help, in-app.
4. **Stay**
   - **User Action:** Comes back next week for new picks → a reason to keep subscribing.
   - **Internal State:** Loyal again → StreamLine feels curated, not just big.
   - **Pain Point Addressed:** Drifting toward a curated rival → no reason left to switch.

**Competitive advantages over the curated rival's email**

1. **One subscription, not two:** curation comes inside the service he already pays for.
2. **Picks plus depth:** after the weekly picks, 15,000 titles remain to explore.
3. **Chosen and watched in one place:** no hop from an email to another app.

This is a hypothesis to test, not a result. It also assumes playback and the watchlist work across devices (BUG-1042, BUG-1058); otherwise a good pick is lost at stage 3.
