---
name: "The Repertory Programme"
description: "A printed-programme visual system for evidence-led reading."
colors:
  programme-ink: "#232849"
  ticket-amber: "#e9b65a"
  cut-red: "#963b2f"
  programme-stock: "#f8f6e8"
  muted-ink: "#505574"
  paper-rule: "#a4a59d"
  reverse-rule: "#8e92ab"
typography:
  display:
    fontFamily: 'Manrope, "Avenir Next", "Trebuchet MS", sans-serif'
    fontSize: "clamp(3.2rem, 8vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-.035em"
  headline:
    fontFamily: 'Manrope, "Avenir Next", "Trebuchet MS", sans-serif'
    fontSize: "clamp(1.9rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-.035em"
  title:
    fontFamily: 'Manrope, "Avenir Next", "Trebuchet MS", sans-serif'
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-.035em"
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "system-ui, sans-serif"
    fontSize: ".83rem"
    fontWeight: 750
    lineHeight: 1.6
    letterSpacing: ".06em"
  metric:
    fontFamily: 'Manrope, "Avenir Next", "Trebuchet MS", sans-serif'
    fontSize: "clamp(2.5rem, 6vw, 4rem)"
    fontWeight: 780
    lineHeight: 1.08
    letterSpacing: "-.04em"
rounded:
  square: "0px"
spacing:
  heading-gap: ".5rem"
  paragraph-gap: ".75rem"
  lane-inset: "1rem"
  panel-inset: "clamp(1.2rem, 3vw, 2.25rem)"
  section-rhythm: "clamp(2.25rem, 6vw, 4.5rem)"
components:
  decision-panel:
    backgroundColor: "{colors.programme-ink}"
    textColor: "{colors.programme-stock}"
    rounded: "{rounded.square}"
    padding: "{spacing.panel-inset}"
  evidence-ticket:
    backgroundColor: "{colors.ticket-amber}"
    textColor: "{colors.programme-ink}"
    rounded: "{rounded.square}"
    padding: "{spacing.panel-inset}"
  phase-navigation:
    textColor: "{colors.programme-ink}"
    padding: ".2rem 0"
  disclosure-row:
    textColor: "{colors.programme-ink}"
    padding: ".65rem 0"
  cut-disclosure:
    textColor: "{colors.cut-red}"
    typography: "{typography.headline}"
    padding: ".65rem 0"
---

# Design System: The Repertory Programme

## Overview

**Creative North Star: "The Repertory Programme"**

The surface reads like a printed repertory programme: warm stock, dense navy type, and rules that divide the page without boxing in the text. A broad headline and a pair of solid panels establish hierarchy before the page narrows into a reading column.

The rhythm alternates between generous breaks between sections and compact rows within them. Supporting evidence opens in place, keeping its relationship to the text that introduced it.

**Key Characteristics:**
- Warm stock and navy ink, with amber for evidence and red for cuts.
- Tight display type above open, readable body copy.
- Square panels, ruled sections, and native disclosures.

## Colors

The palette pairs warm paper and amber with cool ink; red is reserved for the cut list.

### Primary
- **Programme Ink:** Default text and structural rules on stock; reversed to a solid field behind the lead decision and table headings.

### Secondary
- **Ticket Amber:** A full field for the evidence ticket, and the text-selection fill with navy ink.

### Tertiary
- **Cut Red:** The cut list's section rule, heading, and marker, not its nested row copy.

### Neutral
- **Programme Stock:** The page ground and the text color on navy fields.
- **Muted Ink:** Phase numerals and inline scores; secondary information that still needs to read.
- **Paper Rule:** Fine dividers across phase navigation, disclosure rows, and table cells.
- **Reverse Rule:** A lighter divider for disclosures inside a navy panel.

**The Evidence Ticket Rule.** Put measurement in navy on amber. Separate a stacked target and guardrail with a dashed rule; when they sit side by side, use the column gap instead. Keep structural rules solid elsewhere.

## Typography

**Display Font:** Manrope (with Avenir Next, Trebuchet MS, and sans-serif fallbacks). The standalone roadmap embeds the variable WOFF2 (700–800) and includes its SIL Open Font License (OFL 1.1) in the source.

**Body Font:** system-ui (with a sans-serif fallback)

**Character:** Closely tracked, heavy headings provide the programme's voice. System sans carries longer reading, navigation, and compact metadata.

### Hierarchy
- **Display** (700, `clamp(3.2rem, 8vw, 6rem)`, 1.06): The document title.
- **Headline** (700, `clamp(1.9rem, 4vw, 3rem)`, 1.06): Decision and section headings.
- **Title** (700, 1.25rem, 1.06): Short headings within the reading column.
- **Body** (400, 1rem, 1.6): Prose, capped at 72ch generally and 62ch inside the navy panel.
- **Label** (750, .83rem, .06em tracking, uppercase): Publication identifiers in the ruled masthead; drops to .72rem at the narrow breakpoint.
- **Metric** (780, `clamp(2.5rem, 6vw, 4rem)`, 1.08): The ticket's standout number, beneath a sentence-case body-font heading.

**The Tabular Numbers Rule.** Use tabular numerals for phase numbers, scores, the featured metric, and scoring tables.

## Layout

- Center the outer frame (max 81rem), with total fluid gutters of `clamp(2rem, 11vw, 10.625rem)`. Center the reading column within it (max 57rem).
- The lead uses a 2:1 grid with a fluid gap (`clamp(.85rem, 2.7vw, 2.5rem)`); supporting notes use two equal columns (1rem row gap, 2rem column gap).
- At 42rem and below, the lead and notes grids each stack into one column. The decision stays before the ticket, but the ticket itself uses two equal columns with a .75rem gap. Phase and footer links wrap instead of scrolling.
- At 42rem and below, the document title uses `clamp(2.6rem, 11vw, 3.2rem)`. The decision panel and evidence ticket both use `1rem` padding and a `1.45` line-height for inherited text.
- Keep paragraph gaps compact (.75rem) and major section breaks generous (`clamp(2.25rem, 6vw, 4.5rem)`). Wide scoring tables scroll inside their own container.
- In print, use the full available width, preserve the lead panel colors, and tighten section margins to 1.5rem.

## Elevation & Depth

**The Tonal Layers Rule.** Keep surfaces flat and shadowless. Use solid navy and amber fields, reversed text, and rules to establish hierarchy rather than simulated lift.

## Shapes

Use square edges for the solid panels. Give rules distinct jobs: the masthead has a heavy top rule (.5rem) and a fine bottom rule (1px), section lanes start with a 2px rule, and row separators use 1px. When the ticket stacks its content, the dashed rule suggests a perforation without cutting or rounding the panel.

## Components

### Decision Panel
Navy field, stock text, square corners, and fluid panel insets. Keep its headline narrow (19ch) and separate supporting evidence from the main copy with a reverse rule above the disclosure.

### Evidence Ticket
Amber field, navy text, and the same fluid insets and square edges as the decision panel. Group the compact heading (750, 1rem/1.4), large metric, and qualifier together. Above 42rem, the guardrail sits below a dashed rule (1px). At 42rem and below, the rule disappears: the target group stays together on the left, and the guardrail is vertically centered on the right.

### Navigation
Phase navigation is a wrapping strip between fine rules: underlined links, muted inline numerals, and a minimum link height of 2.75rem. At 42rem and below, the links remain and the numerals are hidden. Footer links also wrap beneath a single solid rule. Both thicken the underline on hover; neither depends on an active tab treatment.

### Disclosure Rows
Use native `details` and `summary` to reveal support in place, without authored motion. The marker inherits text color, the summary underlines on hover, and the keyboard outline is 3px in current color with a 4px offset. Standard summaries use bold body type (700) and a minimum height of 2.75rem; a muted inline score (.84rem) can sit beside the title. The cut-list variant accents only its top rule and top-level summary; nested rows use the ordinary ink treatment.

### Scoring Table
Use a left-aligned caption and cells, a reversed navy header, and fine horizontal row dividers. Keep wide comparisons inside a horizontal scroll container instead of widening the page.

## Do's and Don'ts

### Do:
- **Do** use solid rules to separate sections and reserve the dashed rule for the stacked ticket.
- **Do** keep links underlined and preserve visible keyboard focus.
- **Do** use native disclosure markers for evidence that opens in place.

### Don't:
- **Don't** use cut red for routine scores or navigation.
- **Don't** use shadows or rounded cards to distinguish the decision and evidence panels.
- **Don't** squeeze wide scoring tables into the reading measure; scroll them within it.
