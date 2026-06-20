# Claude Project Instructions

This project is a Next.js wedding invitation website for Romeo and Juliet.

## Required Outcome

Create a polished, responsive invitation with:

- Spaceship / interstellar visual theme.
- Clear page sections.
- Smooth animation.
- Reusable components.
- Clean, maintainable code.
- Documentation-first workflow.
- Vercel deployment compatibility.

## Fixed Content

- Couple names: Romeo and Juliet.
- They met and began their relationship in December 2022.
- Wedding date: August 8, 2026.
- The date comes from seven weeks after June 20, 2026.

## Implementation Guidance

- Use Next.js App Router and TypeScript.
- Keep content data in `src/data/invitation.ts`.
- Build sections as reusable components in `src/components`.
- Keep styling responsive and readable.
- Use motion through CSS transitions and keyframes unless a motion library is already installed.
- Do not add server-side RSVP behavior unless requested.

## Quality Bar

- The site should feel like a real wedding invitation, not a placeholder.
- The first viewport must clearly show Romeo, Juliet, the date, and the invitation action.
- Mobile layouts must not overlap or clip text.
- Animations must be smooth and non-blocking.
