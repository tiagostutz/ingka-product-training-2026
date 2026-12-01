# Journey Map: a long-time subscriber looking for a film tonight

Persona: a 14-year heavy viewer who still opens StreamLine most evenings but rarely finds anything new worth watching. Scores are her mood at each step (5 = good, 1 = bad).

```mermaid
journey
  title Looking for a film tonight
  section In StreamLine
    Opens the app with no title in mind: 3: Viewer
    Scrolls Home rows full of near-duplicates: 2: Viewer
    Searches for a mood and gets wrong results: 1: Viewer
  section Gives up
    Closes the app after twenty minutes: 1: Viewer
    Puts on a DVD or rewatches something familiar: 2: Viewer
  section Next time
    Asks a friend or turns to a curated rival: 3: Viewer
```

| Step | What she does | What she thinks | Evidence |
|---|---|---|---|
| 1. Open | Opens StreamLine in the evening, no title in mind | "Let's find something good tonight." | UXR-01 |
| 2. Browse | Scrolls Home; "Because you watched" repeats what she has seen | "I'm not a genre, I'm a person." | UXR-02, BUG-1091 |
| 3. Search | Types a mood instead of a title; gets irrelevant results | "Search is useless unless I know the exact title." | UXR-07, BUG-1080 |
| 4. Give up | Closes the app after about twenty minutes | "15,000 titles but nothing I actually want." | UXR-01 |
| 5. Workaround | Puts on a DVD or rewatches a comfort show | "Discovering anything new feels like a chore." | UXR-01, UXR-03 |
| 6. Next time | Asks a friend, or relies on a service that picks for her | "I trust a recommendation from a friend more than the algorithm." | UXR-10, UXR-04 |

The low point is steps 3–4: real effort, nothing watched. That is where the evening, and over time the subscription, is lost.
