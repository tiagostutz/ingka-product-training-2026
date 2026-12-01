# AI Synthesis — Product Health & Insights Summary

> **Module 2 · Lab 1.** Repo file `02-discovery/ai-synthesis.md` — part of your submission.
> Do the lab in the **Module 2 · Exercise 1 Guide** (linked from the Module 2 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It feeds the **Research & Competitive Analysis** slide of your Module 6 final deck, alongside `competitive-and-journey.md`.

## Responses

- **Moment of misery / red flag #1:** UXR-01, a 14-year heavy viewer, scrolls for twenty minutes, closes the app without watching anything, and puts on a DVD. I picked it because it's the core discovery failure in its purest form: 15,000 titles, and a loyal viewer still can't find one worth watching. It tests my first assumption, that the problem is finding, not having.
- **Moment of misery / red flag #2:** UXR-04 cancelled because StreamLine "became a warehouse" and now watches both films a competitor hand-picks each week. I picked it because it's the only account that links poor discovery directly to cancelling, and the curated alternative visibly works for them. It's one person, so it's a signal to check, not proof.
- **Moment of misery / red flag #3:** UXR-08 waits a full minute on a spinner, gets kicked back to Home, and opens YouTube. BUG-1042 matches it: Samsung Tizen 2021+ TVs, reproducible in 7 of 10 tests. I picked it to test the other side: even a perfect recommendation is wasted if playback fails, and this one is backed by a reproducible bug, not just a complaint.
- **Product Health & Insights Summary (Claude's output):**

  **Executive Summary.** StreamLine is failing viewers in two places: they struggle to find something worth watching, and when they do, the technology sometimes stops them from watching it. In this sample, one viewer scrolled for twenty minutes and went back to a DVD, a former subscriber left for a service that sends two hand-picked films a week, and another gave up after a minute of buffering and opened YouTube. The only Critical issue is technical (saved titles don't sync between phone and TV), so fixing discovery alone would leave a major gap.

  Bug severities come from the bug reports; severities for research-only items are judgment calls.

  **Discovery & trust.** There are 15,000 titles, but viewers don't trust the app to point them to something good. Recommendations repeat themselves, search only works for exact titles, there's no way to browse by mood, and autoplay trailers make browsing loud.
  - **High (judgment):** Browsing ends without watching anything. UXR-01 scrolled for twenty minutes and put on a DVD.
  - **High (judgment):** People stop exploring, or leave. UXR-03 rewatches the same four comfort shows because discovery "feels like a chore"; UXR-04 cancelled and now watches both films a competitor hand-picks each week.
  - **High:** Recommendations feel repetitive. "Because you watched" suggests near-duplicates from the same franchise (BUG-1091); UXR-02 got three action sequels and misses a human curator; UXR-10 trusts friends more than the algorithm.
  - **Medium:** It's hard to say what you want. Search fails on descriptions like "slow quiet French drama" (BUG-1080, UXR-07); UXR-09 wants to browse by mood; three of six people in an older focus group find the choice stressful and want to be told what's good tonight (UXR-12).
  - **Medium:** Browsing is disruptive. Trailers autoplay at full volume and can't be switched off (BUG-1077); UXR-05 muted the whole TV.

  **Cross-device continuity.** Picking something on one device and watching on another is unreliable, so a good choice can get lost before anyone presses play.
  - **Critical:** The watchlist doesn't sync between mobile and TV, with 340+ support tickets this quarter (BUG-1058). UXR-06 saved a film on the train and never found it again.
  - **High:** Playback position isn't saved across devices, the top driver of "couldn't finish" complaints (BUG-1061). UXR-11's documentary restarted from zero, and she never finished it.

  **Playback & performance.** Some failures stop viewing completely, and then good discovery doesn't matter.
  - **High:** On Samsung Tizen 2021+ TVs, playback drops back to Home after about a minute of buffering, reproducible in 7 of 10 tests (BUG-1042). UXR-08 gave up and opened YouTube.
  - **Medium:** The app takes 11 seconds on average to open on older TVs (BUG-1110).

  **Minor Technical Debt (Low):** subtitles drift on films over 90 minutes (BUG-1099), thumbnails fail on slow connections (BUG-1104), and finished titles linger in "Continue Watching" for up to 48 hours (BUG-1121).

- **Did the AI catch the specific moment of misery / pain point you found in Step 1?:** Yes, all three made it into the executive summary with their consequences intact: the DVD, the cancellation, the switch to YouTube. It also surfaced something I had underweighted: the only Critical bug is watchlist sync, which means a good pick saved on the phone can vanish before it's watched on the TV.
- **Did it smooth over a critical frustration into a generic bullet point?:** A little. The first draft put UXR-03 (rewatching comfort shows) and UXR-04 (cancelling) under "browsing ends without watching". Both are real pain, but a different one: giving up on exploring, and leaving. I split them into their own point.
- **Did the AI try to suggest features or a roadmap despite the constraints?:** No features or roadmap. Mood browsing and human curation appear only as things users asked for. It did lean towards our own strategy, though (see leak #2).
- **Logic leak / hallucination #1:** Made-up severity. It rated research-only problems "High", on the same scale as the engineering-rated bugs, with nothing behind the rating. I kept the ratings but marked them as judgment calls.
- **Logic leak / hallucination #2:** Confirmation bias. The first executive summary said the findings were "consistent with Spotlight's discovery concern". That's our own solution sneaking into what should be a neutral health check, so I removed it.
