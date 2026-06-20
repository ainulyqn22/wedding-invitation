# Romeo and Juliet Wedding Invitation

A responsive Next.js wedding invitation for Romeo and Juliet with a spaceship-inspired visual theme, smooth section animations, and reusable UI components.

## Event Details

- Couple: Romeo and Juliet
- Relationship story: Together since December 2022
- Wedding date: August 8, 2026
- Theme: Romantic interstellar voyage

The date is calculated as seven weeks from June 20, 2026, the project creation date in the local environment.

## Product Direction

The website should feel like a polished digital invitation, not a marketing landing page. The first screen introduces the couple and the date immediately, then guides guests through the story, schedule, venue, gallery, and RSVP.

## Sections

1. Hero: space voyage invitation, couple names, date, and primary actions.
2. Mission Brief: core wedding details and countdown-style facts.
3. Love Orbit: story timeline from December 2022 to the wedding day.
4. Flight Plan: ceremony, reception, and stargazing send-off schedule.
5. Coordinates: venue-style information and practical guest notes.
6. RSVP: simple attendance form UI ready to connect to a backend later.

## Tech Stack

- Next.js App Router
- TypeScript
- React components
- CSS modules through global app styling
- Vercel-ready package scripts

## Commands

```bash
npm.cmd install
npm.cmd run dev
npm.cmd run build
```

Use `npm.cmd` on this Windows machine because PowerShell blocks `npm.ps1` by default.

## Code Organization

- `src/app`: Next.js app shell and global styling.
- `src/components`: Reusable page sections and UI building blocks.
- `src/data`: Invitation content used by components.
- `public`: Static visual assets.

## Design Notes

- Keep the UI space-themed but still readable and wedding-appropriate.
- Use responsive layout primitives for every section.
- Avoid hardcoded content inside reusable components when the data can live in `src/data`.
- Use subtle motion that supports scanning and does not block interaction.
