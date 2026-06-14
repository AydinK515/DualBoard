# DualBoard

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

<<<<<<< Updated upstream
=======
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

>>>>>>> Stashed changes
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
