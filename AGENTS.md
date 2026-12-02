# Project Context

## About This Project

The portfolio site for **Element 43 Consulting Limited** — the independent software engineering, cloud and AI
consultancy run by Kieran O'Neill. It is a static single-page app deployed to GitHub Pages at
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
│   └── ...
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
| `src/about/`       | The about page, plus its engagement and skill components.                       |
| `src/contact/`     | The contact page.                                                               |
| `src/content/`     | Every piece of site copy, as typed JSON. The only source of words in the build. |
| `src/easter-eggs/` | The terminal, the Konami code, the barrel roll and the Asteroids game.          |
| `src/home/`        | The home page, its hero and its service cards.                                  |
| `src/not-found/`   | The "game over" page, served for any unknown route.                             |
| `src/platform/`    | The design system, the store, the theme tokens, routing and the app containers. |
| `src/portfolio/`   | The portfolio page and its project card.                                        |
| `test/`            | The Vitest setup file and the helpers shared by the suite.                      |

### Inside `src/content/`

`data/*.json` holds the copy; `types/*.ts` describes its shape; `constants/*.ts` imports the JSON, annotates it
with the type and re-exports it in screaming snake case. Pages read the constants, never the JSON. Changing the
site's words should never mean touching a component.

### Inside `src/platform/`

| Directory     | Holds                                                                                     |
| ------------- | ----------------------------------------------------------------------------------------- |
| `components/` | The design system, including `components/icons/`.                                         |
| `constants/`  | Values fixed at build time: the menu, and the site name and description from the env.     |
| `containers/` | Components wired to the store or the router: `App`, `Shell`, `ScrollToTop`.               |
| `defaults/`   | `palette`, `typography`, `breakpoints` and the `media` helper.                            |
| `enums/`      | `AppRouteEnum`, `LogLevelEnum`.                                                           |
| `hooks/`      | `useStore`, `useMediaQuery`, `usePageTitle`, `usePrevious`.                               |
| `providers/`  | `StoreProvider` and its context.                                                          |
| `slices/`     | The application and layout slices.                                                        |
| `types/`      | Shared types, including the store's: `State`, `StateCreator`, `SliceOptions` and `Store`. |
| `utilities/`  | Pure functions, including `createAppStore` and `createLogger`.                            |

### Inside `test/`

`setup.ts` registers the jest-dom matchers and stubs `matchMedia`, which jsdom does not implement.
`utilities/` holds `renderWithProviders` and `createTestLogger`, imported as `@test/utilities`. Tests
themselves stay next to the code they cover, in `src/`.

## Standards

### TypeScript

#### Anatomy of a unit

```
portfolio/components/Button/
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

### Testing

- Vitest with Testing Library. Query by role and accessible name; `data-testid` is a last resort.
- Render through `renderWithProviders` from `@test/utilities`, which supplies the store and a `MemoryRouter`.
- Test behaviour, not implementation: what the page shows, what a command does, what the store ends up holding.
- No snapshots. They passed by existing rather than by asserting anything.
- `vitest.config.ts` is built from `vite.config.ts` with `mergeConfig`, so the alias, the `define`d globals and
  the React plugin cannot drift from the ones the app is built with. Add test-only settings to the override
  object, never by duplicating what Vite already declares.

### Commits

Conventional commits, enforced by commitlint on the message and on the pull request title. semantic-release
reads them to decide the next version, so the type is what ships a release. The full guide, including the
branch and pull request conventions, is in [CONTRIBUTING.md](CONTRIBUTING.md).

## Engineering Rules

- Strict TypeScript. No `any`, no non-null assertions outside tests, no `@ts-expect-error` without a comment
  explaining what is being worked around.
- `pnpm check` must pass before a change is done. It runs the same four checks CI does.
- Add a dependency only when the alternative is materially worse. `useMediaQuery` replaced `react-responsive`
  in twenty lines; prefer that trade.
- Comments explain _why_. The code already says what.
- Accessibility is not optional: every icon-only control gets an `aria-label`, every external link gets
  `rel="noopener noreferrer"`, and motion respects `prefers-reduced-motion`.
- Never commit to git unless asked.

## Creative Rules

- The voice is dry, first person, and slightly self-deprecating. Short sentences. No marketing adjectives, no
  "leveraging", no "synergies", no exclamation marks.
- Never invent credentials, clients, testimonials or metrics. Projects link to public repositories; if a claim
  cannot be checked, it does not go on the site.
- The retro styling is the brand: pixel edges, offset shadows, the `>` caret, the terminal green. Resist the
  urge to round a corner.
- The easter eggs are decoration. Everything they reach must also be reachable through ordinary navigation.
- Keep the palette to purple for primary, green for accent and action, and greys for everything else.

## Commands

| Command              | Does                                                                   |
| -------------------- | ---------------------------------------------------------------------- |
| `pnpm install`       | Installs dependencies.                                                 |
| `pnpm dev`           | Starts the dev server on `PORT`, default 8080.                         |
| `pnpm build`         | Builds to `dist`. Does not type-check; `pnpm check` does.              |
| `pnpm preview`       | Serves the built bundle.                                               |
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
- Adding a page means: a feature directory with `pages/<Name>/`, a member of `AppRouteEnum`, a `<Route>` in
  `platform/containers/App`, and an entry in `platform/constants/MenuItems.ts` if it belongs in the navigation.
  The terminal picks up menu routes automatically.
- Environment variables are documented in `.env.example`. `.env.development` is committed and holds the dev
  defaults; a local `.env` overrides it and is not. `index.html` carries `%VITE_TITLE%` and `%VITE_DESCRIPTION%`
  placeholders, and `SITE_NAME` and `SITE_DESCRIPTION` read the same variables, so the shell and the app agree.
  Production builds get them from the `Deploy` workflow; because an unset GitHub variable arrives as an empty
  string, both the constants and the `html-env-fallbacks` plugin in `vite.config.ts` fall back to a literal.
- The site is a single-page app on GitHub Pages. `dist/404.html` is a copy of `index.html`, which is what makes
  deep links work on a cold load. Do not remove the `spa-404-fallback` plugin from `vite.config.ts`.
- `main` is the default branch. `Deploy` and `Release` both run on a push to it.
