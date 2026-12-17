# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output, no client framework), hosted on GitHub Pages from `CeliaLRND/splitlab-landing`, on a subdomain of hellocelia.fr (proposed: `splitlab.hellocelia.fr`). The only client script is the chibi figure, a custom element that draws on a canvas.

## Users

People who want to do the splits (front or side) and are stuck or don't know where to start: adults coming back to flexibility, dancers, martial artists, gymnasts, yoga practitioners. They arrive from a search ("how to do the splits", "splits in 30 days", "how far am I from the splits") or from the App Store listing. On this site they want to know whether the app can get them further, and whether it is trustworthy.

A second audience is Apple App Review, which needs working privacy, terms and support pages.

## Product Purpose

splitlab° is an iPhone app for the splits. One photo measures the split angle; guided, voiced sessions (5 minutes the first time, 10 after, no equipment) grow it, one degree at a time. A 4-week plan of 5 sessions a week adapts to progress; one cold measurement a week shows the degrees gained.

The site exists to (1) turn split-related searches into App Store downloads, and (2) host the pages App Store Connect requires.

## Positioning

The angle is measured, not guessed: the camera gives a number in degrees, and the plan moves it. The method is "contract, relax, measure" rather than "hold and wait". Photos never leave the phone.

## Capabilities and Constraints

- iPhone only (iOS 17+). Not yet published on the App Store (App Store ID 6830863629). The App Store button must work once it is live and say "coming soon" until then.
- Languages: French, English, German, Italian, Brazilian Portuguese. Same tone in each, written natively.
- 50 exercises drawn by the app's own figure (warm-ups, half split, low lunge, horse stance, frog, side lunge, hamstrings, supported front and middle splits, butterfly, etc.).
- Pricing (subscription group "SplitLab Pro"): yearly 29,99 € with a 7-day free trial; monthly 5,99 €, no trial.
- Privacy facts: photos and measurements stay on the phone (local SQLite); anonymous product analytics via PostHog EU (no identify, no photos, no pose data); RevenueCat handles purchases with an anonymous ID; local notifications only; no ads, no tracking. Everything can be erased in the app (Settings → Privacy). Terms: Apple's standard EULA plus subscription terms.
- Publisher: hellocelia. Contact: contact@hellocelia.fr.

## Brand Commitments

- Name written `splitlab°` in lower case; the ° is a filled orange circle, not a glyph (see the app's `src/ui/Wordmark.tsx`).
- The app's "Native" palette: iOS greys with one orange accent `#e8692a` (dark `#ff8a4c`), orange ink `#b84a14`, gradient `#e8692a → #ffa15e`.
- Titles in Unbounded ExtraBold, lower case, tight tracking; body in the system font.
- The exercise figure: a faceless chibi with a single outline, orange equipment, and an orange glow on the stretched muscle. Use the app's own drawing code; never redraw it.
- Voice: short, lower-case headlines, plain and warm ("measure your split. gain degrees.", "0 photos sent").
- Never copy wording, mascots or signature components from reference apps (Gentler Streak and others).

## Evidence on Hand

- App copy in five languages: `splits-tracker/src/i18n/*.json`.
- Animated exercise clips: `splits-tracker/assets/motion/*.bin`, drawn by `src/chibi/draw.ts`.
- App icon: `splits-tracker/assets/icon.png`.
- There are no testimonials, ratings, user counts, press or App Store screenshots yet. Do not invent any of them.

## Product Principles

1. A number, not a feeling: show the degrees.
2. Short and guided: ten minutes, a voice, no equipment.
3. Private by construction: the photo stays on the phone.
4. Honest about effort: the splits take weeks; the site never promises otherwise.
