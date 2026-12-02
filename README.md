# Coderaft | Motion Site

A Next.js site for Coderaft with a pinned hero and scroll-driven transitions. The home page moves from the hero through capabilities, selected work, process, systems, technology, and a final call to action.

## Run locally

Install Node.js and npm, then run from the repository root:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/) and scroll from the hero to the footer to preview section transitions.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint. |
| `npm run build` | Produce the production build. |
| `npm start` | Serve the production build after building. |

## Where to make changes

- [`app/page.tsx`](app/page.tsx) sets the section order and explains why the navigation lives outside the smooth-scrolling page subtree.
- [`sections/`](sections/) contains the individual page sections.
- [`animations/`](animations/) contains motion code; [`webgl/`](webgl/) holds WebGL code. The [package manifest](package.json) lists GSAP, Three.js, and React Three Fiber.
- [`public/`](public/) holds static assets.
