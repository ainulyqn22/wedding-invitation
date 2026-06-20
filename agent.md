# Project Rules for Agents

## Goal

Build and maintain a Vercel-ready Next.js wedding invitation website for Romeo and Juliet with a spaceship-inspired theme, smooth animations, responsive layouts, reusable components, and clear code.

## Current Event Facts

- Couple: Romeo and Juliet.
- Relationship began: December 2022.
- Wedding date: August 8, 2026.
- Date basis: seven weeks from June 20, 2026.

## Engineering Rules

- Use the existing Next.js App Router structure.
- Keep components reusable and data-driven where practical.
- Put shared invitation copy and arrays in `src/data/invitation.ts`.
- Keep page assembly in `src/app/page.tsx`.
- Keep section components under `src/components`.
- Prefer semantic HTML and accessible labels.
- Do not introduce a backend unless explicitly requested.
- Keep the RSVP form as a front-end-ready interface until a real endpoint is provided.
- Keep the project deployable to Vercel with standard `next build`.

## UI Rules

- Theme: romantic spaceship voyage.
- Make sections visually distinct and easy to scan.
- Use smooth but restrained animations.
- Keep text readable on mobile and desktop.
- Do not use a marketing-only landing page; the invitation content must be usable on the first screen.
- Avoid decorative clutter that competes with wedding details.

## Verification Rules

- Run `npm.cmd run lint` and `npm.cmd run build` after implementation when dependencies are installed.
- If dependency installation cannot run because of sandbox or network limits, report that clearly.
