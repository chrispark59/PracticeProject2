# TE Portfolio - Agent Instructions

Personal portfolio website inspired by Teenage Engineering's minimal aesthetic.

## Design System
- **Background:** #e5e5e5 (light gray)
- **Text:** #0f0e12 (near black)
- **Typography:** Thin/light weight, generous letter-spacing
- **Layout:** Grid-based, lots of whitespace
- **Interactions:** Subtle hovers, no heavy animations

## Commands
- `npm run dev` - Start dev server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run typecheck` - TypeScript type checking

## Project Structure
```
src/
  index.html      - Entry HTML
  main.ts         - App initialization and routing
  styles.css      - Global styles and CSS variables
  components/     - UI components (nav, project-card, modal, etc.)
  data/           - Project data
```

## Conventions
- Components export a `render*` function that returns void and modifies DOM
- Use CSS custom properties for colors/spacing
- Keep everything flat - no shadows, minimal borders
- Mobile-first responsive design
