# Jenn Greiner — portfolio

My portfolio site, built with Vue 3, Vuetify 3, TypeScript and Vite. It's also the
showcase for my [vuetify-design-system](https://github.com/jenngreiner/vuetify-design-system)
library: the theme switcher in the app bar changes the theme family and light/dark mode for
the whole site, and the Playground shows every theme color with its WCAG contrast rating.

## Pages

- **Home**
- **Design System**: live editors for Vuetify alerts and buttons
- **Playground**: primary/accent variations, surfaces and status colors for the current theme,
  each with a contrast badge
- **Projects** and **Contact**: built with the library's `DsProjectCard`

## Setup

You need [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (Vite 7's minimum) and npm.

The design system isn't published to npm yet. This app installs it from a folder next to
this one (`"vuetify-design-system": "file:../vuetify-design-system"` in `package.json`), so
clone both repos into the same parent folder:

```bash
git clone https://github.com/jenngreiner/vuetify-design-system.git
git clone https://github.com/jenngreiner/jenn-greiner.git
```

```
your-folder/
├── jenn-greiner/
└── vuetify-design-system/
```

Install the design system's dependencies first, then this app's:

```bash
cd vuetify-design-system && npm install && cd ..
cd jenn-greiner && npm install
```

## Run it

```bash
npm run dev
```

The site runs at <http://localhost:3000>. Changes you make in `../vuetify-design-system`
reload here too.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port 3000 |
| `npm run build` | Type-check with `vue-tsc`, then build to `dist/` |
| `npm run preview` | Serve the `dist/` build locally |

## How the design system is wired in

- `src/main.ts` installs the library with `app.use(createDesignSystem())`, which sets up
  Vuetify with the library's themes and defaults, registers the `Ds*` components, and restores
  the saved theme choice. It also imports `vuetify-design-system/styles/fonts.css` (Figtree).
- `vite.config.ts`:
  - `resolve.dedupe: ['vue', 'vuetify']` makes sure the app and the linked library share one
    copy of each. Without it you get two Vuetify instances and broken theming.
  - `vuetify({ styles: { configFile } })` points at the library's `styles/settings.scss`, which
    overrides Vuetify's SASS variables (font, corner radius, button text).
  - `server.fs.allow` includes `../vuetify-design-system` so the dev server can serve the
    library's font files.

## Known issues

- `npm run build` currently stops at the type check because of some existing type errors
  (unused loop variables, missing `vuetify/styles` types, a loosely typed alert prop).
  `npm run dev` isn't affected. Until they're fixed, `npx vite build` builds without the check.
- Below about 1000px wide, the nav links crowd the app bar.
