# Happy Birthday — Interactive Website

A premium, animated birthday landing page built with **Next.js (App Router)**,
**TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## What's inside

- **Chapter 1 — `/`**: floating balloons/particles hero, a bouncing profile
  photo, staggered glassmorphism greeting cards, and an "Open the Letter" CTA.
- **Chapter 2 — `/love-letter`**: the background transitions to deep red, a
  heart is drawn live with an SVG stroke animation and settles into a
  heartbeat pulse, an envelope slides up and opens, a letter emerges and
  reveals its lines one at a time, then sticky notes scatter in and a
  confetti celebration fires.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Personalizing it

Everything you're likely to want to change — the recipient's name, age,
sender's name, greeting card text, the letter's lines, and the sticky notes —
lives in one place:

```
lib/data.ts
```

To swap in a real profile photo, drop an image into `/public` (e.g.
`profile.jpg`) and update `profileImage` in `lib/data.ts` to point at it.

## Project structure

```
app/
  layout.tsx          Root layout — loads fonts (Playfair Display, Great Vibes, Poppins)
  page.tsx            Chapter 1 — hero, cards, CTA
  globals.css          Tailwind base + glassmorphism/grain utilities
  love-letter/
    page.tsx          Chapter 2 — orchestrates the heart → envelope → letter → notes sequence
components/
  FloatingBackground.tsx   Balloons, orbs, and drifting particles (used on both chapters)
  Hero.tsx                 Title, name, and profile photo reveal
  GreetingCards.tsx        Staggered slide-in greeting cards
  OpenLetterButton.tsx     CTA that routes to /love-letter
  HeartDraw.tsx            SVG stroke-draw heart → heartbeat pulse
  Envelope.tsx             Slide-up, flap-open, letter-out envelope animation
  LetterReveal.tsx         Line-by-line letter reveal
  StickyNotes.tsx          Randomly scattered sticky notes
  ConfettiBurst.tsx        canvas-confetti celebration burst
lib/
  data.ts              All personalizable content in one file
```

## Notes

- Motion respects `prefers-reduced-motion` globally (see `globals.css`).
- All interactive elements have visible keyboard focus states.
- Fully responsive from mobile up.
