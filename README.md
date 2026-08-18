# DevPilot — Premium Home Page

A fictional AI developer-productivity SaaS landing page, built as a frontend engineering assessment.

## Stack

React 18 · Vite · Tailwind CSS · lucide-react — no other dependencies.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

## Project structure

```
src/
├── App.jsx                 # page composition
├── index.css                # Tailwind directives, focus states, reduced-motion
└── components/
    ├── Navbar.jsx           # sticky nav + responsive mobile menu
    ├── Hero.jsx              # headline, CTAs, hosts ProductPreview
    ├── ProductPreview.jsx    # mini IDE mockup (real components, not an image)
    ├── TrustStatement.jsx    # single honest statement — no fake logos/stats
    ├── Features.jsx          # 4-card feature grid
    ├── FeatureCard.jsx       # reusable card
    ├── DebugDemo.jsx         # the interactive "Fix with DevPilot" demo
    ├── WorkspacePreview.jsx  # larger 3-panel product visual
    ├── FinalCTA.jsx          # closing CTA
    └── Footer.jsx            # link columns + GitHub placeholder
```

## Design system

Defined in `tailwind.config.js` under `theme.extend`:

- **Background/surface**: `#0A0D12` / `#12161F` / `#171C26` — graphite, not pure black
- **Accent**: `#E8A33D` (warm amber, used only on primary actions + signature diff motif)
- **Semantic diff colors**: `diff-add` (`#3FC97F`) / `diff-remove` (`#E5637A`) — used only where something is actually being added/removed, e.g. inside `DebugDemo` and `WorkspacePreview`
- **Type**: Space Grotesk (display) / Inter (body) / JetBrains Mono (code) — loaded via Google Fonts in `index.html`

## Notable implementation details

- **DebugDemo transition** animates added lines with a `grid-template-rows: 0fr → 1fr` trick (not `height: auto`, which can't be transitioned), keeping the reveal smooth without a fixed pixel height.
- **Responsive strategy**: side panels (file tree, AI chat) are hidden at `sm`/`md` breakpoints rather than shrunk, so mobile keeps the primary content readable instead of cramming a scaled-down desktop layout into 390px.
- **Accessibility**: semantic landmarks (`header`, `main`, `footer`), visible custom `:focus-visible` outline, `aria-expanded`/`aria-label` on the mobile menu toggle, `role="img"` + descriptive `aria-label` on the two non-semantic product mockups, and a `prefers-reduced-motion` override in `index.css`.
- **No fabricated content**: no testimonials, no user counts, no customer logos, no unsupported claims — per the assessment brief.

## SEO

Title and meta description are set in `index.html`.
