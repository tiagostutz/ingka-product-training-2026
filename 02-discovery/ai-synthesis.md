# AI Synthesis — Product Health & Insights Summary

> **Module 2 · Lab 1.** Repo file `02-discovery/ai-synthesis.md` — part of your submission.
> Do the lab in the **Module 2 · Exercise 1 Guide** (linked from the Module 2 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It feeds the **Research & Competitive Analysis** slide of your Module 6 final deck, alongside `competitive-and-journey.md`.

## Context

**Scenario A: StreamLine Spotlight.** The data is the practice set from the Module 2 · Exercise 1 Guide: 12 user-research notes and 10 bug reports, copied in the [appendix](#appendix--the-data). I used GitHub Copilot instead of Claude, with the guide's Lead PM prompt and my Module 1 work ([problem hook](../01-product-thinking/problem-hook.md), [persona sessions](../persona-sessions.md)) as background.

**What I'm trying to learn:** can discovery-focused subscribers find films worth their evening inside StreamLine, and does that make the subscription feel worth keeping?

One caveat for the whole document: this is a small practice sample. It shows what goes wrong, not how often.

## Step 1 · Assumptions & moments of misery

My assumptions, from Module 1:

1. Struggling to find something good contributes to people giving up and cancelling; it's not only about price or missing titles.
2. People want recommendations they trust and that surprise them, not more of the same.
3. Technical failures can stop people watching even after they've chosen something.

I picked the three moments below with Copilot's help before running the synthesis, so the comparison in Step 3 is less independent than the exercise intends.

- **Moment of misery / red flag #1:** UXR-01 scrolls for twenty minutes, closes the app without watching anything, and puts on a DVD instead.
- **Moment of misery / red flag #2:** UXR-04 cancelled because StreamLine "became a warehouse" and now watches both films a competitor hand-picks for them each week. It's one person, but it's exactly the story Spotlight is built on.
- **Moment of misery / red flag #3:** UXR-08 waits a full minute on a spinner, gets kicked back to Home, and opens YouTube. BUG-1042 matches: Samsung Tizen 2021+ TVs, reproducible in 7 of 10 test attempts.

## Step 2 · Prompt & synthesis

The guide's prompt, unchanged:

> Role: You are a Lead Product Manager. You have been provided with raw user interview notes and bug reports.
>
> Task: Perform a thematic synthesis of the provided data into a professional "Product Health & Insights Summary." Your goal is to transform raw, fragmented data into an executive-level overview.
>
> Instructions for Output:
> - Executive Summary: a 3-sentence summary of overall product health, focusing on the tension between technical stability and the user experience.
> - Thematic Synthesis: group all issues into logical categories (e.g., Technical Stability, Discovery/UX, Algorithmic Curation, Platform Sync). Do not use raw data tables. For each category, give a concise narrative summary, then use bullet points to list specific pain points with their severity (Critical / High / Medium / Low).
>
> Constraints:
> - Do NOT include a "Roadmap" or "Actionable Recommendations" section.
> - Synthesize recurring issues rather than listing every individual bug report.
> - Maintain a professional, objective, analytical tone.
> - Aggregate low-priority items into a single line titled "Minor Technical Debt."
>
> Input Data: the StreamLine dataset in the appendix.

I added one instruction: use the Module 1 strategy and personas as background, not as evidence.

### Product Health & Insights Summary (GitHub Copilot's output, refined in Step 3)

#### Executive Summary

StreamLine is failing viewers in two places: they struggle to find something worth watching, and when they do, the technology sometimes stops them from watching it. In this sample, one viewer scrolled for twenty minutes and went back to a DVD, a former subscriber left for a service that sends two hand-picked films a week, and another gave up after a minute of buffering and opened YouTube. The only Critical issue is technical (saved titles don't sync between phone and TV), so fixing discovery alone would leave a major gap.

#### Thematic Synthesis

Bug severities come from the bug reports. For research-only items, the severity is my call.

##### Discovery & trust

There are 15,000 titles, but viewers don't trust the app to point them to something good. Recommendations repeat themselves, search only works for exact titles, there's no way to browse by mood, and autoplay trailers make browsing loud.

- **High (my call):** Browsing ends without watching anything. UXR-01 scrolled for twenty minutes and put on a DVD.
- **High (my call):** People stop exploring, or leave. UXR-03 rewatches the same four comfort shows because discovery "feels like a chore"; UXR-04 cancelled and now watches both films a competitor hand-picks each week.
- **High:** Recommendations feel repetitive. "Because you watched" suggests near-duplicates from the same franchise (BUG-1091); UXR-02 got three action sequels and misses a human curator; UXR-10 trusts friends more than the algorithm.
- **Medium:** It's hard to say what you want. Search fails on descriptions like "slow quiet French drama" (BUG-1080, UXR-07); UXR-09 wants to browse by mood; three of six people in an older focus group find the choice stressful and want to be told what's good tonight (UXR-12).
- **Medium:** Browsing is disruptive. Trailers autoplay at full volume and can't be switched off (BUG-1077); UXR-05 muted the whole TV.

##### Cross-device continuity

Picking something on one device and watching on another is unreliable, so a good choice can get lost before anyone presses play.

- **Critical:** The watchlist doesn't sync between mobile and TV, with 340+ support tickets this quarter (BUG-1058). UXR-06 saved a film on the train and never found it again.
- **High:** Playback position isn't saved across devices, the top driver of "couldn't finish" complaints (BUG-1061). UXR-11's documentary restarted from zero, and she never finished it.

##### Playback & performance

Some failures stop viewing completely, and then good discovery doesn't matter.

- **High:** On Samsung Tizen 2021+ TVs, playback drops back to Home after about a minute of buffering, reproducible in 7 of 10 tests (BUG-1042). UXR-08 gave up and opened YouTube.
- **Medium:** The app takes 11 seconds on average to open on older TVs (BUG-1110).

**Minor Technical Debt (Low):** subtitles drift on films over 90 minutes (BUG-1099), thumbnails fail on slow connections (BUG-1104), and finished titles linger in "Continue Watching" for up to 48 hours (BUG-1121).

## Step 3 · Audit, compare & refine

The first version got the facts right. An independent review found the problems below, and I fixed them in the summary above.

- **Did the AI catch the specific moment of misery / pain point you found in Step 1?:** Yes, all three are in the summary. But since Copilot helped me pick them, this check proves less than it should.
- **Did it smooth over a critical frustration into a generic bullet point?:** A little. The first version put UXR-03 (rewatching comfort shows) and UXR-04 (cancelling) under "browsing ends without watching". Both are real pain, but a different pain: giving up on exploring, and leaving. I split them out.
- **Did the AI try to suggest features or a roadmap despite the constraints?:** No features or roadmap. But it did lean towards our own strategy (see leak #2).
- **Logic leak / hallucination #1:** Made-up severity. It rated research-only problems "High", on the same scale as the engineering-rated bugs, with nothing behind the rating. I kept the ratings but marked them as my call.
- **Logic leak / hallucination #2:** Confirmation bias. The first executive summary said the findings were "consistent with Spotlight's discovery concern". That's our own solution sneaking into what should be a neutral health check, so I removed it.

### What this means for Spotlight

My interpretation, not part of the AI output:

- **The data backs the problem, not the solution.** People do struggle to find good films, and one person left for curated picks. Nothing here shows that editors would keep people subscribed; that still needs testing.
- **The biggest risk to Spotlight is technical.** If Marta or Daniel save a Spotlight pick on their phone and it's missing on the TV (BUG-1058), the discovery is wasted. Spotlight only works if pick → save → watch works.
- **The guardrail starts from a weak baseline.** Noah and Tom & Lisa rely on "Continue watching", and lost playback positions (BUG-1061) and stale finished titles (BUG-1121) already hurt that row before Spotlight exists.

**Reflection:** The AI got the facts right, but I had to catch it grading problems without evidence and quietly cheering for our own idea.

## Appendix · the data

Practice data from the course guide, copied as given. Names that match my personas are coincidences: UXR-01's Priya is not the Documentary Hunter, and UXR-04's Tom is not the Family Default dad.

### User-research notes

- **UXR-01 · Priya, 34, heavy viewer (14 yrs):** "I open the app, scroll for like twenty minutes, and close it without watching anything. There's 15,000 titles but nothing I actually want. I ended up going back to a DVD."
- **UXR-02 · Marcus, 41, film buff:** "The 'Because you watched' row is a joke, it recommended three more action sequels because I watched one. I'm not a genre, I'm a person. I miss when a human curator would surface a hidden gem."
- **UXR-03 · Aisha, 27, casual:** "Honestly I just re-watch the same four comfort shows. Discovering anything new feels like a chore, so I don't."
- **UXR-04 · Tom, 52, lapsed subscriber:** "I cancelled last year. It became a warehouse. Volume went up, quality of my evenings went down. A competitor emails me two hand-picked films a week and I watch both."
- **UXR-05 · Dana, 30, power user:** "The autoplay trailer starts blasting before I've even read the title. I've muted my whole TV because of it. Five times in one session last night."
- **UXR-06 · Ken, 38:** "I added a film to My List on my phone on the train. Got home, opened the TV app, gone. Not there. So I never found it again."
- **UXR-07 · Lucia, 45:** "Search is useless unless I know the exact title. I typed 'slow quiet French drama' and got a Fast & Furious film. How?"
- **UXR-08 · Raj, 29:** "It froze on the loading spinner for a full minute, then kicked me to the home screen. I gave up and opened YouTube."
- **UXR-09 · Beth, 60:** "Everything on the home screen is loud and new. I want 'quiet Sunday' or 'something my book club would like'. There's no way to browse by mood."
- **UXR-10 · Sam, 33:** "I trust a recommendation from a friend more than the algorithm. The algorithm just wants me to keep scrolling, not to actually find something good."
- **UXR-11 · Nadia, 48:** "I paused a documentary at 40 minutes on my tablet. Next day on the TV it started from zero. Couldn't find where I was. Never finished it."
- **UXR-12 · Older focus group (aggregate):** "Three of six participants said the sheer number of choices made them anxious and they'd rather someone 'just tell me what's good tonight.'"

### Bug reports

- **BUG-1042 · High:** Playback drops to home screen after ~60s buffering on Smart TV app (Samsung Tizen 2021+). Repro 7/10. Users report "gave up, switched app."
- **BUG-1058 · Critical:** "My List" / watchlist does not sync between mobile and TV. Items added on one device do not appear on another. 340+ support tickets this quarter.
- **BUG-1061 · High:** Resume-playback position not saved across devices; title restarts at 0:00 on a different device. Top driver of "couldn't finish" complaints.
- **BUG-1077 · Medium:** Autoplay trailer audio plays at full volume ignoring the user's last volume setting; no way to disable autoplay in settings.
- **BUG-1080 · Medium:** Search returns irrelevant results for natural-language / descriptive queries; only exact-title matching works.
- **BUG-1091 · High:** "Because you watched" recommends near-duplicate titles from the same franchise; low diversity, users flag as "repetitive."
- **BUG-1099 · Low:** Subtitle timing drifts ~2s out of sync on titles longer than 90 min. Intermittent.
- **BUG-1104 · Low:** Cover-art thumbnails occasionally fail to load on slow connections, showing grey placeholders on the home rows.
- **BUG-1110 · Medium:** App cold-start time on older TVs averages 11s; users perceive the app as "slow to open."
- **BUG-1121 · Low:** Continue Watching row shows already-finished titles for up to 48h after completion.
