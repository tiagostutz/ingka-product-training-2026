# PRD & Prototype Sprint

> **Module 4 · Lab 2.** Repo file `04-roadmap/prd-and-prototype.md` — part of your submission.
> Do the lab in the **Module 4 · Exercise 2 Guide** (linked from the Module 4 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It deepens the top feature from your `roadmap-prd-prototype.md` and feeds the **Roadmap, PRD & Prototype** slide of your Module 6 deck.

## Responses

- **The "Now" feature I'm scoping (name + one-line core description):** A1 — Spotlight Curated Rail. Add two weekly editor-picked films and a short reason for each to mobile Home for the treatment group. Control stays on normal Home without Spotlight. See the [first-launch PRD](spotlight-prd.md).
- **My finalized Must-Haves:** In the prototype, show normal Home versus Home with Spotlight, open a pick and simulate playback, preserve Continue Watching, and handle missing or unavailable picks. Assignment, live measurement, traffic ramp and rollback are separate requirements for a production trial.
- **What I demoted from Must → Should/Won't, and why:** A backup editor is a Should, but named editorial ownership and enough selections for the trial are launch gates. AI explanations, badges, email, personalisation and new filters are Won't: the first test must measure the launch package without those additions.
- **One thing my PRD makes explicit that a vague brief would have missed:** If a pick fails at Play, the prototype never shows success. It stays on details, tells the viewer why they can't play it, and returns them to Home where a playable alternative is still available.
- **Where the prototype revealed a gap in my PRD logic (what I updated):** The draft didn't say whether changing the presentation mode should reset the flow. It now distinguishes changing the A/B arm or failure scenario (reset to Home) from changing the device view (keep the current screen). This lets an assessor switch to Desktop while showing a note or confirming playback without having to retrace the flow.
- **My prototype:** Open [the local interactive first-launch HTML](spotlight-launch-prototype.html) from a checkout or view the [three-screen capture](spotlight-launch-prototype-flow.png). It opens in the iPhone frame. Use **Desktop** for the wider view and **Without Spotlight / With Spotlight** to compare Home. Playback is simulated; no participant or production results are reported. The [original placement prototype](spotlight-prototype.html) is unchanged.
