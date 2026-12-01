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
