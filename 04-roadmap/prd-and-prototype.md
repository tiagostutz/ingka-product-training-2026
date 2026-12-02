# PRD & Prototype Sprint

> **Module 4 · Lab 2.** Repo file `04-roadmap/prd-and-prototype.md` — part of your submission.
> Do the lab in the **Module 4 · Exercise 2 Guide** (linked from the Module 4 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It deepens the top feature from your `roadmap-prd-prototype.md` and feeds the **Roadmap, PRD & Prototype** slide of your Module 6 deck.

## Responses

- **The "Now" feature I'm scoping (name + one-line core description):** A1 — Spotlight Curated Rail. Move the existing weekly picks higher on the first mobile Home visit for new paid subscribers likely to become Wanderers. See the [simplified PRD](spotlight-prd.md).
- **My finalized Must-Haves:** Keep Continue Watching unchanged, use the same Spotlight titles and editor notes in both placements, and let viewers open a pick and simulate playback. Handle missing picks and unavailable titles without breaking Home. Keep navigation keyboard-accessible and preview state local.
- **What I demoted from Must → Should/Won't, and why:** A second week of picks is a Should: one sample week is enough to check the flow. AI explanations, badges, email, personalisation and filters are Won't for this sprint: they add new variables to a placement test.
- **One thing my PRD makes explicit that a vague brief would have missed:** In the treatment, put Spotlight after Continue Watching and before Trending; in the control concept, reverse only Spotlight and Trending. Verify the actual production Home order before committing to that design.
- **Where the prototype revealed a gap in my PRD logic (what I updated):** Returning to Home isn't recovery if every pick leads to the same failure. The unavailable-title scenario now blocks one title, keeps the viewer on its detail screen, and lets them return and successfully choose a different film. The PRD now requires a viable retry path.
- **My shareable prototype URL:** No hosted preview on the private repository. Use the [working-flow screenshot](spotlight-prototype-flow.png) or open [`spotlight-prototype.html`](spotlight-prototype.html) from a local checkout. Select **Before PRD** or **After PRD** above the phone preview. Before is an illustrative baseline, not a verified capture of production.
