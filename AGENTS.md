# Project Context

## About This Project

The site for **Element 43 Consulting Limited** — an independent software engineering, cloud and AI
consultancy. It is a static single-page app deployed to GitHub Pages at
[element43.xyz](https://element43.xyz).

The design is deliberately retro: a VT323 pixel typeface, a purple-and-green palette, hard edges and offset
shadows. Keep that voice. Some of it is load-bearing fun — there is a terminal behind the backtick key, a
Konami code, and a playable Asteroids clone — and none of it is required to use the site.

There is no backend, no CMS and no runtime data fetching. Everything the site says is bundled at build time.

### Stack

| Concern         | Choice                                         |
| --------------- | ---------------------------------------------- |
| Package manager | pnpm                                           |
| Build           | Vite                                           |
| Language        | TypeScript, strict                             |
| UI              | React 19                                       |
| Styling         | styled-components                              |
| State           | zustand, slices pattern                        |
| Routing         | React Router, declarative mode                 |
| Testing         | Vitest with Testing Library, in jsdom          |
| Lint and format | ESLint, flat config, type-aware, with Prettier |
| Commits         | commitlint, conventional commits               |
| Releases        | semantic-release, from the commits on `main`   |

### Non-goals

- No UI kit. The handful of primitives in `platform/components` **is** the design system; a component library
  would flatten the retro look the site exists to have.
- No CSS-in-JS alternatives, no utility-class frameworks, no theme provider. Import the tokens directly from
  `@/platform/defaults`.
- No data fetching, no server, no analytics scripts.

## Project Structure

- Use a feature-layered approach, with each feature organised by a type.
- The special case is the `platform/` directory, which will contain platform-specific code.

```
├── src/
│   ├── <feature>/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── enums/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── providers/
│   │   ├── slices/
│   │   ├── types/
│   │   └── ...
│   ├── platform/
│   │   ├── containers/
│   │   ├── defaults/
│   │   ├── utilities/
│   │   └── ...
│   ├── main.ts          the browser entry
│   ├── prerender.ts     the build-time entry, rendering a route to markup
│   └── ...
├── scripts/
│   └── prerender.mjs    writes a document per route into dist, after the build
├── test/
│   ├── setup.ts
│   └── utilities/
└── ...
```

### Rules of the layering

- A feature owns its pages, its components and its slice. It does not reach into another feature's internals.
- Anything two features need moves to `platform/`, or to `content/` when it is site copy.
- `platform/` may not import from a feature. The one exception is the composition root — `platform/containers/App`
  wires the routes together, and `platform/utilities/createAppStore` composes the slices.
- Nothing in `src/` imports from `test/`.

### Path aliases

Two, declared in `tsconfig.json` and mirrored in `vite.config.ts` and `vitest.config.ts`. Relative imports stay
inside a single unit; anything crossing a unit boundary uses an alias.

| Alias     | Resolves to |
| --------- | ----------- |
| `@/*`     | `src/*`     |
| `@test/*` | `test/*`    |

A Vite alias key matches the key itself, or the key followed by `/`. Write the key without a trailing slash —
`'@'`, not `'@/'` — or it silently matches nothing and the build fails to resolve every import.

## Key Directories

| Directory          | Holds                                                                           |
| ------------------ | ------------------------------------------------------------------------------- |
| `src/about/`       | The about page: who the company is, how it works, and the company details.      |
| `src/clients/`     | The clients page and the client row.                                            |
| `src/assets/`      | Files the build imports rather than serves as-is. Currently the VT323 fonts.    |
| `src/contact/`     | The contact page.                                                               |
| `src/content/`     | Every piece of site copy, as typed JSON. The only source of words in the build. |
| `src/easter-eggs/` | The terminal, the Konami code, the barrel roll and the Asteroids game.          |
| `src/home/`        | The home page: the hero, the services summary and the teaser for the clients.   |
| `src/not-found/`   | The "game over" page, served for any unknown route.                             |
| `src/platform/`    | The design system, the store, the theme tokens, routing and the app containers. |
| `src/services/`    | The services page, its service cards and its engagement cards.                  |
| `src/team/`        | The team page, the member card, the skill list and the pixel-reveal avatar.     |
| `public/`          | Served verbatim: the favicon, `public/avatars` and `public/logos`.              |
| `scripts/`         | Build steps that run after Vite. Currently the pre-render.                      |
| `test/`            | The Vitest setup file and the helpers shared by the suite.                      |

### Inside `src/content/`

`data/*.json` holds the copy; `types/*.ts` describes its shape; `constants/*.ts` imports the JSON, annotates it
with the type and re-exports it in screaming snake case. Pages read the constants, never the JSON. Changing the
site's words should never mean touching a component.

| File               | Feeds                                                                               |
| ------------------ | ----------------------------------------------------------------------------------- |
| `company.json`     | The company name, tagline, headline, intro, availability, registration and socials. |
| `team.json`        | The team page: each member's avatar, bio, details and skills.                       |
| `services.json`    | The services page, and the summary list on the home page.                           |
| `clients.json`     | The clients page. An empty array also hides the teaser on the home page.            |
| `engagements.json` | The "ways to work together" cards on the services page.                             |
| `principles.json`  | The "how we work" list on the about page.                                           |

A client's `description` says who they are and `delivered` says what we built for them. Both appear on the
clients page, as a full-width row with the logo to one side.

`anonymous: true` withholds the name, the logo, the description **and** the link, leaving only the sector and
the work — a description would identify a company as surely as its name does, so it cannot be an exception.
The real values can therefore stay in the data file.

On a team member, `focus` and `freeTime` are optional and their labels are omitted when absent; everything
else is required.

### Inside `src/platform/`

| Directory     | Holds                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------ |
| `components/` | The design system.                                                                         |
| `icons/`      | One unit per icon, each a thin wrapper around `components/Svg`.                            |
| `constants/`  | Values fixed at build time: the menu, and the site name, description and URL from the env. |
| `containers/` | Components wired to the store or the router: `App`, `Shell`, `ScrollToTop`.                |
| `defaults/`   | `palette`, `typography`, `breakpoints` and the `media` helper.                             |
| `enums/`      | `AppRouteEnum`, `LogLevelEnum`.                                                            |
| `hooks/`      | `useStore`, `useMediaQuery`, `usePageTitle`, `usePrevious`.                                |
| `providers/`  | `StoreProvider` and its context.                                                           |
| `slices/`     | The application and layout slices.                                                         |
| `types/`      | Shared types, including the store's: `State`, `StateCreator`, `SliceOptions` and `Store`.  |
| `utilities/`  | Pure functions, including `createAppStore`, `createLogger` and `createCanonicalUrl`.       |

### Inside `test/`

`setup.ts` registers the jest-dom matchers and stubs `matchMedia`, which jsdom does not implement.
`utilities/` holds `renderWithProviders` and `createTestLogger`, imported as `@test/utilities`. Tests
themselves stay next to the code they cover, in `src/`.

## Standards

### TypeScript

#### Anatomy of a unit

```
platform/components/Button/
├── Button.tsx           implementation: default export, named after the directory
├── Button.test.tsx      colocated test
├── index.ts             barrel: `export { default } from './Button'` plus `export *` for each subdirectory
├── types/
│   ├── Props.ts         one type per file, default export named after the file
│   └── index.ts         `export type { default as Props } from './Props';`
└── utilities/           unit-private helpers, each subdirectory has its own barrel
    ├── createButtonVariants.ts
    └── index.ts
```

- Barrels contain re-exports only, never logic.
- Types live in the unit's `types/` directory, one per file, and are named `Props`, `HeaderProps`, `UseXState`,
  and so on. Never declare an `interface` or `type` inside an implementation file; ESLint enforces this, and
  exempts anything under a `types/` directory and any `.d.ts` file.
- Sub-directories a unit may have: `types/`, `components/` (sub-components, e.g. compound `Card.Header`, typed
  with `Component<Props>`), `utilities/`, `hooks/`, `actions/`. Nothing else goes in a unit. If two units need
  something, move it to a shared directory.
- Tests sit next to the file they test as `Name.test.ts(x)`.

#### Conventions

- Prefer `const` arrow functions with an explicit return type. Classes are for stateful models only — the
  Asteroids engine is the one place that earns them.
- Import types with `import type`, enums and values normally.
- Group imports under a lower-case comment header — `// components`, `// constants`, `// defaults`, `// hooks`,
  `// types`, `// utilities` — and sort alphabetically within a group.
- Name things in full: `createAsteroidBelt`, not `mkBelt`.
- Constants are `SCREAMING_SNAKE_CASE`; grouped default objects are `PascalCase` files exported as
  `SCREAMING_SNAKE_CASE` (see `platform/constants`).

#### Linting

`eslint.config.mjs` applies the type-aware rules (`recommendedTypeChecked`) and `eslint-plugin-react-hooks` to
`src/` and `test/` only, since those are the directories `tsconfig.json` covers; the root config files get the
untyped rules. On top of the recommended sets it enforces:

| Rule                                         | Enforces                                                       |
| -------------------------------------------- | -------------------------------------------------------------- |
| `no-restricted-syntax`                       | No `interface` or `type` declared in an implementation file.   |
| `@typescript-eslint/consistent-type-imports` | Type-only imports use `import type`.                           |
| `sort-imports`                               | Members within an import are sorted. Declaration order is not. |
| `@typescript-eslint/no-unused-vars`          | Unused values, `_`-prefixed arguments excepted.                |

Tests may use non-null assertions and declare types inline; nothing else may.

### State

- One zustand slice per concern, created by a `createXSlice(options) => StateCreator<Slice>` factory, exactly
  as in `platform/slices/createApplicationSlice`.
- A slice's `Slice` type lists `// state` first, then `// actions`.
- `createAppStore` is the only place slices are composed. The store is created once, in `App`, and shared
  through `StoreProvider`.
- Read it with `useStore((state) => state.thing)`, one selector per value. Never select an object literal.
- Side effects that outlive a component — persisting the high score, for instance — belong in the slice.

### Styling

- styled-components only. Declare the styled components above the component, alphabetically, in `const` form.
- Properties inside a rule are sorted alphabetically.
- Colours, fonts and breakpoints come from `@/platform/defaults`. Never write a hex value in a component.
- Responsive rules use the `media` helper, mobile first.
- Props that exist only for styling are transient (`$open`, `$variant`), so they do not reach the DOM.

### Motion

Motion here is pixel-art, not material. Timing functions are `steps(n)`; colour and opacity changes snap
rather than fade. Nothing eases.

| Effect           | Lives in                           | Does                                                                       |
| ---------------- | ---------------------------------- | -------------------------------------------------------------------------- |
| Marching squares | `platform/components/Button`       | Bars sweep across the button on `steps(8)`, led by a white tip.            |
| Glyph fill       | `platform/components/Svg`          | Given `pixelColor`, a hover floods the icon from the centre out.           |
| Pick-away reveal | `team/components/Avatar`           | Tiles covering a photo vanish one by one when the card scrolls in.         |
| Menu curtain     | `platform/components/MobileHeader` | Tiles assemble over the page to open the menu, and come apart to close it. |

The last two share `platform/utilities/createTiles`, which builds a grid and gives each tile a deterministic
shuffled delay. Reach for it before writing another one.

Two rules these share, and any new effect must follow:

- **The glyph fill is clipped to the icon's own path**, so a logo's counters and cut-outs stay empty. That is
  the whole reason `Svg` takes `path` as a prop rather than as a child — it needs it for the `clipPath` too.
- **Delays are deterministic**, derived from a cell's position or a fixed hash, never `Math.random`. A render
  must not reshuffle an animation, and a test must be able to assert the order.
- **An animation must never be the only thing that produces the settled state.** Declare where a thing ends
  up and let the animation cover the journey with `both`, so a tile whose animation is dropped or never
  scheduled settles correct rather than stranded. A curtain built the other way round leaves permanent holes.
- **A full-screen cover must stop catching clicks when it is closed.** The menu curtain still spans the
  viewport once its tiles are transparent, so the overlay carries `pointer-events: none` unless the menu is
  open, and the menu itself animates to `visibility: hidden` so its links leave the tab order.

`GlobalStyle` collapses animation durations under `prefers-reduced-motion`, so individual effects do not each
need to handle it.

### Testing

- Vitest with Testing Library. Query by role and accessible name; `data-testid` is a last resort.
- Render through `renderWithProviders` from `@test/utilities`, which supplies the store and a `MemoryRouter`.
- Test behaviour, not implementation: what the page shows, what a command does, what the store ends up holding.
- No snapshots. They passed by existing rather than by asserting anything.
- jsdom does not run animations, so a `forwards` fill never lands and it will not expand the `animation`
  shorthand into `animationDelay`. Assert the declared state a component is in, and test the timing against
  the utility that produces it; check the motion itself in a browser.
- `vitest.config.ts` is built from `vite.config.ts` with `mergeConfig`, so the alias, the `define`d globals and
  the React plugin cannot drift from the ones the app is built with. Add test-only settings to the override
  object, never by duplicating what Vite already declares.

### Commits

Conventional commits, enforced by commitlint on the message and on the pull request title. semantic-release
reads them to decide the next version, so the type is what ships a release. Write every commit this way
without being asked.

```
type(scope?): subject
```

| Type       | Covers                                                |
| ---------- | ----------------------------------------------------- |
| `build`    | The build system or external dependencies.            |
| `chore`    | Anything that falls under no other type.              |
| `ci`       | The CI configuration and its scripts.                 |
| `docs`     | Documentation only.                                   |
| `feat`     | A new feature.                                        |
| `fix`      | A bug fix.                                            |
| `perf`     | A change that improves performance.                   |
| `refactor` | A change that neither fixes a bug nor adds a feature. |
| `revert`   | Reverting an earlier commit.                          |
| `test`     | Adding missing tests, or correcting existing ones.    |

The scope is optional and goes in parentheses. The subject is present tense and imperative — "add", not
"added" or "adds" — starts lower case and ends without a full stop. Keep the subject line to 72 characters.

The branch and pull request conventions are in [CONTRIBUTING.md](CONTRIBUTING.md); a pull request title is
validated as a commit message, and `main` takes squash merges so its history stays 1:1 with pull requests.

## Engineering Rules

- Strict TypeScript. No `any`, no non-null assertions outside tests, no `@ts-expect-error` without a comment
  explaining what is being worked around.
- `pnpm check` must pass before a change is done. It runs the same four checks CI does.
- Add a dependency only when the alternative is materially worse. `useMediaQuery` replaced `react-responsive`
  in twenty lines; prefer that trade.
- Comments explain _why_. The code already says what.
- A heading's `level` is the document's outline and its `size` is how large it looks; `Title` takes both and
  they come apart wherever the design's scale and the outline disagree. Never under-level a heading to make
  it smaller — a skipped level is what a screen reader and a crawler both read as a broken structure. A
  section of a page is an `h2` wearing the third-level scale, which is why `Section` defaults to that.
- Accessibility is not optional: every icon-only control gets an `aria-label`, every external link gets
  `rel="noopener noreferrer"`, and motion respects `prefers-reduced-motion`.
- Never commit to git unless asked.

## Creative Rules

- The voice is dry, first person plural, and slightly self-deprecating. "We", never "I". Short sentences. No
  marketing adjectives, no "leveraging", no "synergies", no exclamation marks.
- Never invent credentials, clients, testimonials or metrics. A client goes on the site only when they have
  agreed to be named, or anonymised by sector; if a claim cannot be checked, it does not go up at all.
- A team member's bio is third person — the site is talking about them, not as them.
- The retro styling is the brand: pixel edges, offset shadows, the `>` caret, the terminal green. Resist the
  urge to round a corner.
- The easter eggs are decoration. Everything they reach must also be reachable through ordinary navigation.
- Keep the palette to purple for primary, green for accent and action, and greys for everything else.

## Commands

| Command              | Does                                                                   |
| -------------------- | ---------------------------------------------------------------------- |
| `pnpm install`       | Installs dependencies.                                                 |
| `pnpm dev`           | Starts the dev server on `PORT`, default 8080.                         |
| `pnpm start`         | An alias for `pnpm dev`.                                               |
| `pnpm build`         | Builds to `dist`, then pre-renders every route. Does not type-check.   |
| `pnpm preview`       | Serves the built bundle the way GitHub Pages does.                     |
| `pnpm check`         | Formatting check, lint, type check and tests. Run this before pushing. |
| `pnpm format`        | Rewrites files with Prettier.                                          |
| `pnpm format:check`  | Checks formatting without writing.                                     |
| `pnpm lint`          | ESLint.                                                                |
| `pnpm typecheck`     | Type-checks without emitting.                                          |
| `pnpm test`          | Runs the suite once.                                                   |
| `pnpm test:watch`    | Runs the suite in watch mode.                                          |
| `pnpm test:coverage` | Runs the suite with coverage.                                          |

## Notes

- Ask when explicitly needing to update this file.
- If the design is unclear, ask for clarification.
- Site copy is data. To change what the site says, edit `src/content/data/*.json` — not a component.
- The pages are home, services, clients, about, team, contact, and the "game over" page any unknown route
  falls to.
- Adding a page means: a feature directory with `pages/<Name>/`, a member of `AppRouteEnum`, a `<Route>` in
  `platform/containers/App`, and an entry in `platform/constants/MenuItems.ts` if it belongs in the navigation.
  The terminal picks up menu routes automatically, so it needs no change.
- Images that are referenced by the content data live in `public/` — team photos in `public/avatars`, client
  logos in `public/logos`. The data points at them relative to `public` and with no leading slash, so they
  still resolve when `VITE_BASE_URL` is not `/`.
- Never recolour a client's logo to suit the site. Most brands only publish a light mark drawn for a dark
  header; set `"logoBackground": "dark"` on the client and the card gives the mark the background it expects.
- The home page names the industries worked in, derived from the clients' sectors, so adding a client updates
  it. Nothing else lists them.
- A logo taken from elsewhere is a trademark even when its copyright is clear. Check the client has agreed to
  appear before one goes up, the same as for their name.
- An SVG with a `viewBox` but no `width`/`height` has no intrinsic size, so `width: auto` computes to zero and
  the image renders invisibly. Add both to a logo that is missing them, and change nothing else — the
  Illustrator preamble on an exported SVG often declares entities the body references.
- Environment variables are documented in `.env.example`. `.env.development` is committed and holds the dev
  defaults; a local `.env` overrides it and is not. `index.html` carries `%VITE_TITLE%` and `%VITE_DESCRIPTION%`
  placeholders, and `SITE_NAME` and `SITE_DESCRIPTION` read the same variables, so the shell and the app agree.
  Production builds get them from the `Deploy` workflow; because an unset GitHub variable arrives as an empty
  string, both the constants and the `html-env-fallbacks` plugin in `vite.config.ts` fall back to a literal.
  `VITE_SITE_URL` is read the same way, by `SITE_URL`, and is the origin every canonical URL is built from —
  set it as a GitHub variable, or the fallback literal is what ships.
- The site is pre-rendered. `pnpm build` runs three steps: the client build, an SSR build of `src/prerender.ts`
  into `.prerender/`, and `scripts/prerender.mjs`, which writes a real document per route — `dist/index.html`,
  `dist/about/index.html`, and so on — plus `dist/404.html` from the game-over route, `dist/sitemap.xml` and
  `dist/robots.txt`, `dist/site.webmanifest` and `dist/llms.txt`. GitHub Pages then serves every page with a 200 and its own copy and metadata in the
  markup, which is the only reason the site is visible to a crawler that does not run JavaScript.
  `spa-404-fallback` still seeds `404.html`; the pre-render overwrites it. Do not remove it, and do not
  reduce the build back to `vite build`.
- The sitemap, robots.txt, the manifest and llms.txt are generated, not kept in `public/`, so they are built
  from the same routes and content data the pages are and cannot fall behind a new page. `createCanonicalUrl` is the single answer to what URL
  a route lives at, and the canonical tag, `og:url` and the sitemap all go through it. Pages serves a route
  from its own directory, so that URL is the trailing-slash form — `https://element43.xyz/about/`.
- A page that should never be a search result passes `noIndex` to `Page`, as the game-over page does, and is
  left out of the sitemap. That is the only way to keep a route out of the index; everything in
  `AppRouteEnum` is otherwise pre-rendered and listed.
- Every page carries one JSON-LD graph, built by `createStructuredData` and rendered by the `StructuredData`
  component. It always holds the company, the site, the page and — away from the home page — a breadcrumb.
  A page adds its own nodes through `structuredData`, built by a utility in the feature that owns the data:
  `createPersonSchema` in `team/`, `createServiceSchema` in `services/`. The company is declared once and
  referred to everywhere else by `ORGANISATION_ID`, so a crawler reading two pages knows it is one company.
- The icons and the web app manifest are linked from `index.html` with `%VITE_BASE_URL%` in front of them,
  which the `html-env-fallbacks` plugin resolves. They must not be relative: a pre-rendered page lives at
  `/about/`, so `./favicon.png` resolves to `/about/favicon.png` and 404s on every page but the home one.
  The manifest itself is generated by `createWebManifest`, and its `scope` and `start_url` stay relative to
  the base so it is valid wherever the site is served from.
- A link to the site unfurls with `public/og-image.png`, declared by `SHARE_IMAGE` and pointed at by
  `og:image` and `twitter:image`. It is a design asset, like the favicon, rather than something the build
  generates: 1200x630, in the brand purple, with the headline set in VT323. Replace the file and the
  dimensions in `SHARE_IMAGE` together. Both tags need an absolute URL, hence `createAssetUrl` — a share card
  is built by a server that never saw the page it came from, so a relative path resolves to nothing.
- `llms.txt` is the whole site as one Markdown file, for an assistant that would rather read that than crawl
  seven pages. It is built from the content data, never written by hand, so it says exactly what the pages
  say. The anonymity rule applies to it in full, and more sharply: it is one file read whole, so a client
  who cannot be named appears there as their sector and their work alone. `anonymity.test.ts` forces an
  anonymous client through it, because the real data has none to catch a regression with.
- Structured data is held to the same rule as the copy: it may only repeat what the content data already
  says. Schema.org will happily accept a founding date, a telephone number, a street address or a review
  rating, and a plausible-looking invention is still an invention — leave a property out rather than fill
  it in. `Page` narrows its own type through `pageType` where something truer than `WebPage` exists.
- Because the build renders in Node and the bundle hydrates that markup, anything rendered must be identical
  in both. Keep browser APIs in effects, give a `useSyncExternalStore` a server snapshot the way
  `useMediaQuery` does, and never derive anything rendered from `Math.random()`, `Date.now()` or a locale —
  including at module scope, because the SSR and client bundles are separate module instances and each picks
  its own. A mismatch makes React throw the whole document away and re-render on the client, which silently
  undoes the pre-render.
- Check a pre-rendered build with `pnpm preview`, never by opening `dist/index.html`. It mirrors how Pages
  resolves `/about` to `/about/index.html`, so a deep link that 404s there will 404 in production.
- `main` is the default branch. A push to it runs `Release`, and nothing else. semantic-release decides the
  version from the commits; if it cuts one, the `Release` workflow calls `Deploy` as a reusable workflow and
  passes it the new tag, so what ships is exactly what was released rather than the commit that triggered the
  run. `Deploy` has no `push` trigger of its own.
- A commit that releases nothing deploys nothing. Only the types semantic-release versions — `feat`, `fix`,
  `perf` and `revert` — reach the site, so a copy change committed as `chore` lands on `main` and stays
  invisible. Site copy is a `feat` or a `fix`. `Deploy` also takes a `workflow_dispatch` with an optional
  `ref`, which re-deploys the current release when left blank and any past tag when given one.
