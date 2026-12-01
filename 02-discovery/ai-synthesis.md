# AI Synthesis — Product Health & Insights Summary

> **Module 2 · Lab 1.** Repo file `02-discovery/ai-synthesis.md` — part of your submission.
> Do the lab in the **Module 2 · Exercise 1 Guide** (linked from the Module 2 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It feeds the **Research & Competitive Analysis** slide of your Module 6 final deck, alongside `competitive-and-journey.md`.

## Responses

- **Moment of misery / red flag #1:** UXR-04 cancelled because StreamLine "became a warehouse" and now watches both films a competitor hand-picks each week.

  > *Side note:* This is the story the whole initiative is built on. It's the only account that links poor discovery directly to cancelling, and the curated alternative visibly works for him. It's one person, so it's a signal to check, not proof.

- **Moment of misery / red flag #2:** UXR-01, a 14-year heavy viewer, scrolls for twenty minutes, closes the app without watching anything, and puts on a DVD.

  > *Side note:* It shows the same discovery failure before anyone leaves: 15,000 titles, and a loyal viewer still can't find one worth watching. It tests my first assumption, that the problem is finding, not having.

- **Moment of misery / red flag #3:** UXR-08 waits a full minute on a spinner, gets kicked back to Home, and opens YouTube. BUG-1042 matches it: Samsung Tizen 2021+ TVs, reproducible in 7 of 10 tests.

  > *Side note:* It tests the other side: even a perfect recommendation is wasted if playback fails. It's backed by a reproducible bug, not just a complaint, and it ends with the viewer on a competing app.

- **Product Health & Insights Summary (Claude's output):**

  **Executive Summary.** StreamLine is failing viewers in two places: they struggle to find something worth watching, and when they do, the technology sometimes stops them from watching it. In this sample, one viewer scrolled for twenty minutes and went back to a DVD, a former subscriber left for a service that sends two hand-picked films a week, and another gave up after a minute of buffering and opened YouTube. The only Critical issue is technical (saved titles don't sync between phone and TV), so fixing discovery alone would leave a major gap.

  > *Side note:* The real tension is between technical stability and user experience. Framing it as "can't find it" versus "can't watch it" keeps both sides visible, and each example ends in a real consequence rather than a vague "friction".

  Bug severities come from the bug reports; severities for research-only items are judgment calls.

  > *Side note:* Engineering assigned the bug severities; nobody assigned severity to the interviews. Mixing the two without saying so would make guesses look like data.

  **Discovery & trust.** There are 15,000 titles, but viewers don't trust the app to point them to something good. Recommendations repeat themselves, search only works for exact titles, there's no way to browse by mood, and autoplay trailers make browsing loud.

  > *Side note:* Everything here happens before anyone presses play, so it belongs together. "Trust" is in the name because UXR-02 and UXR-10 are about not believing the recommendations, not about missing titles.

  - **High (judgment):** Browsing ends without watching anything. UXR-01 scrolled for twenty minutes and put on a DVD.

    > *Side note:* High because the session ends with nothing watched, the worst outcome short of cancelling.

  - **High (judgment):** People stop exploring, or leave. UXR-03 rewatches the same four comfort shows because discovery "feels like a chore"; UXR-04 cancelled and now watches both films a competitor hand-picks each week.

    > *Side note:* Kept separate from the first point: these people do watch (or watch elsewhere). The pain is giving up on discovery, which is quieter but closer to churn.

  - **High:** Recommendations feel repetitive. "Because you watched" suggests near-duplicates from the same franchise (BUG-1091); UXR-02 got three action sequels and misses a human curator; UXR-10 trusts friends more than the algorithm.

    > *Side note:* The bug report and two interviews say the same thing independently, which makes this the best-supported discovery issue.

  - **Medium:** It's hard to say what you want. Search fails on descriptions like "slow quiet French drama" (BUG-1080, UXR-07); UXR-09 wants to browse by mood; three of six people in an older focus group find the choice stressful and want to be told what's good tonight (UXR-12).

    > *Side note:* Medium because people can still find things by exact title; it's frustrating, not blocking. Grouped because all three describe the same gap: no way to ask for a feeling instead of a title.

  - **Medium:** Browsing is disruptive. Trailers autoplay at full volume and can't be switched off (BUG-1077); UXR-05 muted the whole TV.

    > *Side note:* Placed under discovery, not technical, because it ruins browsing itself. Muting the whole TV is a workaround, which shows real pain beyond annoyance.

  **Cross-device continuity.** Picking something on one device and watching on another is unreliable, so a good choice can get lost before anyone presses play.

  > *Side note:* These failures sit between choosing and watching, so they don't fit cleanly into "discovery" or "playback". They deserve their own theme because they waste a discovery that already happened.

  - **Critical:** The watchlist doesn't sync between mobile and TV, with 340+ support tickets this quarter (BUG-1058). UXR-06 saved a film on the train and never found it again.

    > *Side note:* The only Critical in the data, and the only issue with a volume signal (support tickets). Tickets aren't unique users, but it's still the strongest evidence of scale.

  - **High:** Playback position isn't saved across devices, the top driver of "couldn't finish" complaints (BUG-1061). UXR-11's documentary restarted from zero, and she never finished it.

    > *Side note:* The bug report calls it the top driver of a complaint type, and the interview shows the result: a film abandoned halfway.

  **Playback & performance.** Some failures stop viewing completely, and then good discovery doesn't matter.

  > *Side note:* Separated from the rest because no amount of better recommendations fixes these. It keeps the summary honest about what discovery can't solve.

  - **High:** On Samsung Tizen 2021+ TVs, playback drops back to Home after about a minute of buffering, reproducible in 7 of 10 tests (BUG-1042). UXR-08 gave up and opened YouTube.

    > *Side note:* Limited to one TV platform, so it doesn't hit everyone, but where it happens it blocks viewing completely.

  - **Medium:** The app takes 11 seconds on average to open on older TVs (BUG-1110).

    > *Side note:* Annoying but not blocking, and there's no interview linking it to giving up or cancelling.

  **Minor Technical Debt (Low):** subtitles drift on films over 90 minutes (BUG-1099), thumbnails fail on slow connections (BUG-1104), and finished titles linger in "Continue Watching" for up to 48 hours (BUG-1121).

  > *Side note:* All rated Low in the bug reports, and none appear in the interviews. Kept to one line so they don't distract from the real issues.

- **Did the AI catch the specific moment of misery / pain point you found in Step 1?:** Yes, all three made it into the executive summary with their consequences intact: the cancellation, the DVD, the switch to YouTube. It also surfaced something I had underweighted: the only Critical bug is watchlist sync, which means a good pick saved on the phone can vanish before it's watched on the TV.

  > *Side note:* The test isn't just whether the moments appear, but whether the endings survive. "Users report discovery friction" would have technically caught them while losing what made them matter.

- **Did it smooth over a critical frustration into a generic bullet point?:** A little. The first draft put UXR-03 (rewatching comfort shows) and UXR-04 (cancelling) under "browsing ends without watching". Both are real pain, but a different one: giving up on exploring, and leaving. I split them into their own point.

  > *Side note:* Lumping them together hides the most important signal: one of them actually cancelled. If cancellation is filed as "browsing friction", the churn story disappears.

- **Did the AI try to suggest features or a roadmap despite the constraints?:** No features or roadmap. Mood browsing and human curation appear only as things users asked for. It did lean towards our own strategy, though (see leak #2).

  > *Side note:* Reporting a user's wish is fine; turning it into "we should build mood browsing" is not. The line is whether the sentence describes the user or prescribes the product.

- **Logic leak / hallucination #1:** Made-up severity. It rated research-only problems "High", on the same scale as the engineering-rated bugs, with nothing behind the rating. I kept the ratings but marked them as judgment calls.

  > *Side note:* Severity drives priority. An unmarked guess sitting next to engineering ratings would carry the same weight in a prioritization meeting without having earned it.

- **Logic leak / hallucination #2:** Confirmation bias. The first executive summary said the findings were "consistent with Spotlight's discovery concern". That's our own solution sneaking into what should be a neutral health check, so I removed it.

  > *Side note:* A health summary should describe the product, not argue for an idea. If it already agrees with Spotlight, it can't fairly test Spotlight later.
