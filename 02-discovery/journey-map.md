# Journey Map: a long-time subscriber looking for a film tonight

Persona: a 14-year heavy viewer who still opens StreamLine most evenings but rarely finds anything new worth watching. The main path is her own account (UXR-01). Scores are her mood at each step (5 = good, 1 = bad).

```mermaid
journey
  title Looking for a film tonight
  section In StreamLine
    Opens the app with no title in mind: 3: Viewer
    Scrolls the rows for twenty minutes: 2: Viewer
    Closes the app without watching anything: 1: Viewer
  section Workaround
    Picks a DVD she already owns: 2: Viewer
    Watches it, StreamLine delivered nothing: 2: Viewer
```

| Step | What she does | What she thinks | Evidence |
|---|---|---|---|
| 1. Open | Opens StreamLine in the evening, no title in mind | "Let's find something good tonight." | UXR-01 |
| 2. Scroll | Scrolls the rows for about twenty minutes | "There's 15,000 titles…" | UXR-01 |
| 3. Give up | Closes the app without watching anything | "…but nothing I actually want." | UXR-01 |
| 4. Workaround | Goes to her DVD shelf and picks something she owns | "I ended up going back to a DVD." | UXR-01 |
| 5. Watch | Watches the DVD; the subscription added nothing tonight | — | UXR-01 |

The low point is step 3: twenty minutes of effort, nothing watched.

**Context from other participants** (not her account, but the same problem):

- While scrolling, "Because you watched" offers near-duplicates of what people have already seen (UXR-02, BUG-1091).
- Searching for a mood like "slow quiet French drama" returns irrelevant results, because search only matches exact titles (UXR-07, BUG-1080).
- Others fall back on comfort rewatches (UXR-03) or friends' recommendations (UXR-10).
- Where it can end: a lapsed subscriber cancelled and now watches both films a curated competitor emails each week (UXR-04).

## Future state with Spotlight

Same persona, same goal: find a film worth her evening inside the service she already pays for.

```mermaid
journey
  title Looking for a film tonight, with Spotlight
  section 1. Spot
    Sees this week's Spotlight on Home: 4: Viewer
  section 2. Choose
    Reads the editor's reasons and picks one: 4: Viewer
  section 3. Watch
    Watches the film inside StreamLine: 5: Viewer
  section 4. Return
    Comes back next week for new picks: 4: Viewer
```

1. **Spot**
   - **User Action:** Opens StreamLine and sees this week's Spotlight on Home → no scrolling needed.
   - **Internal State:** Curious, not overwhelmed → "someone already looked for me."
   - **Pain Point Addressed:** Twenty minutes scrolling 15,000 titles → a short set, right on Home.
2. **Choose**
   - **User Action:** Reads the editor's one-line reason for each film → knows why it's worth tonight.
   - **Internal State:** Confident → trusts a person's reason over "because you watched."
   - **Pain Point Addressed:** "Nothing I actually want" → a clear reason to want one film.
3. **Watch**
   - **User Action:** Presses play on her pick → evening spent on a film, inside StreamLine.
   - **Internal State:** Relaxed → effort goes into watching, not searching.
   - **Pain Point Addressed:** Closing the app for a DVD → the library she pays for delivers.
4. **Return**
   - **User Action:** Comes back next week for new picks → a regular reason to open StreamLine.
   - **Internal State:** Looking forward to it → the subscription feels worth keeping again.
   - **Pain Point Addressed:** Discovery as a chore → a small weekly ritual she enjoys.

**Competitive advantages over the DVD workaround**

1. **New, not repeated:** her DVD shelf only replays what she owns; Spotlight brings films she hasn't seen.
2. **Seconds, not twenty minutes:** a handful of explained picks replaces endless scrolling.
3. **Value stays inside StreamLine:** the service she pays for delivers the evening, at no extra cost.

This is a hypothesis to test, not a result. It also assumes playback and the watchlist work across devices (BUG-1042, BUG-1058); otherwise a good pick is lost at stage 3.
