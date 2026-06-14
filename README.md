# DualBoard

[![React](https://img.shields.io/badge/React-18-149eca?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![HTML Canvas](https://img.shields.io/badge/HTML_Canvas-Rendering-e34f26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
[![Lucide](https://img.shields.io/badge/Lucide_React-Icons-f56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)
[![PostHog](https://img.shields.io/badge/PostHog-Analytics-f54e00?style=for-the-badge&logo=posthog&logoColor=white)](https://posthog.com/)
[![npm](https://img.shields.io/badge/npm-Package_Manager-cb3837?style=for-the-badge&logo=npm&logoColor=white)](https://www.npmjs.com/)

DualBoard is a split-screen whiteboard built for face-to-face tutoring, teaching,
and visual explanation. The core idea is simple: one person draws on their side
of the screen, and the other side shows a rotated mirrored view so the person
sitting across the table can read it normally.

## What It Does

- Provides two synchronized canvas views: an editor view and a rotated student
  view.
- Supports mouse, touch, and stylus drawing.
- Includes common whiteboard tools such as pen, eraser, brush sizing, color
  selection, undo, redo, clear, and export.
- Lets the user flip which side of the screen is the active editor.
- Includes fullscreen handling for in-person tablet or laptop use.
- Provides a simple landing page, privacy policy, terms page, and feedback/help
  modal around the whiteboard experience.

## Why I Built It

When a tutor sits across from a student and writes on a tablet or shared screen,
the writing is often upside down from the student's perspective. DualBoard solves
that by keeping the instructor's drawing experience normal while automatically
rotating the mirrored view for the other person.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- HTML Canvas
- Lucide React icons
- PostHog analytics

## Key Files

- `project/src/pages/WhiteboardPage.tsx` - main whiteboard layout, feedback modal,
  canvas pairing, toolbar placement, fullscreen flow, and export action.
- `project/src/components/Canvas.tsx` - canvas rendering and interaction surface.
- `project/src/hooks/useDrawing.ts` - drawing state, tools, undo/redo, and role
  flipping logic.
- `project/src/hooks/useCanvasInteractions.ts` - pan/zoom style canvas interaction
  state.
- `project/src/components/Toolbar.tsx` - drawing controls and responsive toolbar
  behavior.

## Project Structure

```text
project/
  src/
    components/   Reusable whiteboard UI and canvas components
    hooks/        Drawing, fullscreen, and canvas interaction logic
    pages/        Landing page, whiteboard page, terms, and privacy policy
    types/        Drawing-related TypeScript types
    utils/        Export helpers
```

## Running Locally

```bash
cd project
npm install
npm run dev
```

## License

This project is licensed under the Business Source License 1.1. You may view and
review the code, but production or commercial use requires prior written
permission. See `license.md` for details.
