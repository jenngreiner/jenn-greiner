# Jenn Greiner — portfolio

My portfolio site, built with Vue 3, Vuetify 3, TypeScript and Vite. It's also the
showcase for my [vuetify-design-system](https://github.com/jenngreiner/vuetify-design-system)
library ([on npm](https://www.npmjs.com/package/vuetify-design-system)): the theme switcher in
the app bar changes the theme family and light/dark mode for the whole site.

Live at **<https://jenngreiner.github.io/jenn-greiner/>**.

## Pages

- **Home**
- **Design System**: every token the site is built from (colors with contrast, type, spacing,
  shape, elevation, states, breakpoints, icons, motion, theme variables, overrides), measured
  from the live page, plus live editors for alerts and buttons
- **Playground**: a theme builder that makes a light and dark theme from one color, with
  contrast checks and copy-paste code
- **Projects** and **Contact**: built with the library's `DsProjectCard`

## Setup

You need [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (Vite 7's minimum) and npm.

```bash
git clone https://github.com/jenngreiner/jenn-greiner.git
cd jenn-greiner && npm install
```

The design system comes from npm (`vuetify-design-system` in `package.json`).

**Working on the design system at the same time:** clone it next to this repo and install it
from the folder with `npm install ../vuetify-design-system`. Changes there then reload here
too. Switch back with `npm install vuetify-design-system@latest` before committing.

## Run it

```bash
npm run dev
```

The site runs at <http://localhost:3000>.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port 3000 |
| `npm run build` | Type-check with `vue-tsc`, then build to `dist/` |
| `npm run preview` | Serve the `dist/` build locally |

## Deploy

Every push to `main` deploys to GitHub Pages
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)). The workflow builds with
`--base /jenn-greiner/` (the site lives at `/jenn-greiner/`) and copies `index.html` to
`404.html`, so links straight to a page like `/jenn-greiner/system` still load the app.
In the repo's Settings → Pages, Source must be **GitHub Actions**.

## How the design system is wired in

- `src/main.ts` installs the library with `app.use(createDesignSystem())`, which sets up
  Vuetify with the library's themes and defaults, registers the `Ds*` components, and restores
  the saved theme choice. It also imports `vuetify-design-system/styles/fonts.css` (Figtree).
- `vite.config.ts`:
  - `resolve.dedupe: ['vue', 'vuetify']` makes sure the app and the library share one copy of
    each, which matters when the library is installed from a local folder with its own
    `node_modules`. Without it you get two Vuetify instances and broken theming.
  - `vuetify({ styles: { configFile } })` points at the library's `styles/settings.scss`, which
    overrides Vuetify's SASS variables (font, corner radius, button text).
  - `server.fs.allow` includes `../vuetify-design-system` so the dev server can serve the
    library's font files when it's installed from the local folder.
